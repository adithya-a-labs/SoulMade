import { useState, useRef, ChangeEvent, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, CheckCircle, AlertCircle, Loader2, Image as ImageIcon, ArrowRight, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { supabase } from "@/lib/supabase";

interface Artist {
  id: string;
  name: string;
  instagram: string | null;
}

interface FormState {
  artistId: string;
  title: string;
  description: string;
  price: string;
  medium: string;
  dimensions: string;
}

const EMPTY: FormState = {
  artistId: "",
  title: "",
  description: "",
  price: "",
  medium: "",
  dimensions: "",
};

const inputCls =
  "w-full font-sans text-sm text-foreground bg-white border border-[#D4C9B0] px-3 py-3 outline-none focus:border-[#E8317A] focus:ring-1 focus:ring-[#E8317A]/30 transition-colors placeholder:text-foreground/30";

function FormField({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-1.5">
        {label}
      </label>
      {children}
      {hint && <p className="font-sans text-xs text-foreground/35 mt-1">{hint}</p>}
    </div>
  );
}

export default function ArtworkUpload() {
  const [, navigate] = useLocation();
  const [artists, setArtists] = useState<Artist[]>([]);
  const [artistsLoading, setArtistsLoading] = useState(true);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [status, setStatus] = useState<"idle" | "uploading" | "saving" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [uploadedArtworkId, setUploadedArtworkId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadArtists() {
      const { data, error } = await supabase
        .from("artists")
        .select("id, name, instagram")
        .eq("approved", true)
        .order("name", { ascending: true });

      if (!error && data) {
        setArtists(data as Artist[]);
      }
      setArtistsLoading(false);
    }
    loadArtists();
  }, []);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleImageFile(file: File) {
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleImageFile(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) handleImageFile(file);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
  }

  function clearImage() {
    setImageFile(null);
    setImagePreview(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  function validate(): string | null {
    if (!form.artistId) return "Please select an artist.";
    if (!imageFile) return "Please upload an artwork image.";
    if (!form.title.trim()) return "Please enter a title for the artwork.";
    if (!form.price.trim()) return "Please enter a price.";
    const priceNum = parseFloat(form.price.replace(/[^0-9.]/g, ""));
    if (isNaN(priceNum) || priceNum <= 0) return "Please enter a valid price (numbers only).";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      setStatus("error");
      return;
    }

    setStatus("uploading");
    setErrorMsg("");
    setUploadProgress(0);

    try {
      // 1. Upload image to Supabase Storage
      const ext = imageFile!.name.split(".").pop() ?? "jpg";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("artworks")
        .upload(path, imageFile!, {
          upsert: false,
          contentType: imageFile!.type,
        });

      if (uploadErr) throw new Error(`Image upload failed: ${uploadErr.message}`);

      setUploadProgress(75);

      // 2. Get public URL
      const { data: urlData } = supabase.storage
        .from("artworks")
        .getPublicUrl(path);

      const imageUrl = urlData.publicUrl;

      setStatus("saving");
      setUploadProgress(90);

      // 3. Find selected artist name
      const selectedArtist = artists.find((a) => a.id === form.artistId);

      // 4. Insert into artworks table
      const priceNum = parseFloat(form.price.replace(/[^0-9.]/g, ""));
      const { data: inserted, error: insertErr } = await supabase
        .from("artworks")
        .insert({
          artist_id: form.artistId,
          artist_name: selectedArtist?.name ?? "",
          title: form.title.trim(),
          description: form.description.trim() || null,
          price: priceNum,
          medium: form.medium.trim() || null,
          dimensions: form.dimensions.trim() || null,
          image_url: imageUrl,
          is_new: true,
        })
        .select("id")
        .single();

      if (insertErr) throw new Error(`Could not save artwork: ${insertErr.message}`);

      setUploadProgress(100);
      setUploadedArtworkId(inserted?.id ?? null);
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  function resetForm() {
    setForm(EMPTY);
    setImageFile(null);
    setImagePreview(null);
    setUploadProgress(0);
    setStatus("idle");
    setErrorMsg("");
    setUploadedArtworkId(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  const isSubmitting = status === "uploading" || status === "saving";

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E8317A]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#1A3FBB]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 py-16 relative z-10">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="font-hand text-2xl text-[#E8317A] block mb-2">share your work</span>
          <h1 className="font-serif text-6xl lg:text-7xl font-black text-foreground leading-none">
            Upload an <span className="squiggly-underline italic">Artwork.</span>
          </h1>
          <p className="font-sans text-lg text-foreground/60 mt-4 max-w-lg leading-relaxed">
            Your painting deserves to be seen. Fill in the details below and we'll make it live immediately.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <SuccessState onUploadAnother={resetForm} onViewGallery={() => navigate("/gallery")} />
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                {/* LEFT — Image upload */}
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <p className="font-sans text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-3">
                      Artwork Image *
                    </p>

                    {imagePreview ? (
                      /* Polaroid preview */
                      <div className="relative inline-block">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#F0C040]/70 border border-[#F0C040]/40 rotate-[-1deg] z-20 shadow-sm" />
                        <div className="relative bg-white p-3 pb-10 shadow-2xl border border-border/60 rotate-[-1deg] hover:rotate-0 transition-transform duration-300">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-full max-h-80 object-contain"
                          />
                          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                            <p className="font-hand text-base text-foreground/60 truncate max-w-[80%]">
                              {form.title || "untitled"}
                            </p>
                            <button
                              type="button"
                              onClick={clearImage}
                              className="text-foreground/30 hover:text-[#E8317A] transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => fileRef.current?.click()}
                          className="mt-4 w-full font-sans text-xs text-foreground/50 border border-dashed border-border hover:border-[#E8317A] hover:text-[#E8317A] transition-colors py-2 text-center"
                        >
                          Replace image
                        </button>
                      </div>
                    ) : (
                      /* Drop zone */
                      <div
                        ref={dropRef}
                        onClick={() => fileRef.current?.click()}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        className="relative border-2 border-dashed border-[#D4C9B0] hover:border-[#E8317A] transition-colors cursor-pointer bg-white/40 group min-h-[320px] flex flex-col items-center justify-center gap-4"
                      >
                        <div className="absolute -top-2 left-6 w-16 h-5 bg-[#F0C040]/60 border border-[#F0C040]/30 rotate-[-3deg] shadow-sm" />
                        <div className="w-16 h-16 rounded-full bg-[#E8317A]/10 flex items-center justify-center group-hover:bg-[#E8317A]/20 transition-colors">
                          <ImageIcon className="w-7 h-7 text-[#E8317A]" />
                        </div>
                        <div className="text-center">
                          <p className="font-serif text-lg text-foreground/70 font-semibold">Drop your painting here</p>
                          <p className="font-sans text-sm text-foreground/45 mt-1">or click to browse</p>
                          <p className="font-sans text-xs text-foreground/30 mt-2">JPG, PNG, WEBP — max 20MB</p>
                        </div>
                      </div>
                    )}

                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </motion.div>

                  {/* Upload progress bar */}
                  {isSubmitting && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-sans text-xs text-foreground/50">
                          {status === "uploading" ? "Uploading image…" : "Saving artwork…"}
                        </p>
                        <p className="font-sans text-xs font-semibold text-[#E8317A]">{uploadProgress}%</p>
                      </div>
                      <div className="h-1.5 bg-border/40 w-full">
                        <motion.div
                          className="h-full bg-[#E8317A]"
                          initial={{ width: "0%" }}
                          animate={{ width: `${uploadProgress}%` }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Decorative note */}
                  <div className="hidden lg:block">
                    <div className="inline-block bg-[#F0C040]/25 border border-[#F0C040]/40 px-5 py-4 rotate-[1deg] shadow-sm mt-4">
                      <p className="font-hand text-lg text-foreground/70 leading-snug">
                        Every uploaded work goes live<br />immediately on SoulMade.
                      </p>
                    </div>
                  </div>
                </div>

                {/* RIGHT — Form fields */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="space-y-5"
                >
                  {/* Artist selector */}
                  <FormField label="Artist *" hint="Only approved artists are shown.">
                    {artistsLoading ? (
                      <div className="w-full border border-[#D4C9B0] bg-white px-3 py-3 flex items-center gap-2 text-foreground/40">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="font-sans text-sm">Loading artists…</span>
                      </div>
                    ) : artists.length === 0 ? (
                      <div className="w-full border border-[#E8317A]/30 bg-[#E8317A]/5 px-3 py-3">
                        <p className="font-sans text-sm text-[#E8317A]">
                          No approved artists yet.{" "}
                          <Link href="/admin/artists" className="underline">
                            Approve artists first.
                          </Link>
                        </p>
                      </div>
                    ) : (
                      <select
                        name="artistId"
                        value={form.artistId}
                        onChange={handleChange}
                        required
                        className={`${inputCls} cursor-pointer`}
                      >
                        <option value="">Select an artist…</option>
                        {artists.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.name}{a.instagram ? ` (${a.instagram})` : ""}
                          </option>
                        ))}
                      </select>
                    )}
                  </FormField>

                  {/* Title */}
                  <FormField label="Artwork Title *">
                    <input
                      name="title"
                      value={form.title}
                      onChange={handleChange}
                      placeholder="e.g. Monsoon Memory"
                      required
                      className={inputCls}
                    />
                  </FormField>

                  {/* Description */}
                  <FormField label="Description">
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      placeholder="What inspired this piece? What emotions does it carry?"
                      rows={4}
                      className={`${inputCls} resize-none`}
                    />
                  </FormField>

                  {/* Price */}
                  <FormField label="Price (₹) *" hint="Enter the amount in Indian Rupees, numbers only.">
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 font-sans text-sm font-semibold text-foreground/50">₹</span>
                      <input
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        placeholder="e.g. 12000"
                        type="text"
                        inputMode="numeric"
                        required
                        className={`${inputCls} pl-7`}
                      />
                    </div>
                  </FormField>

                  {/* Medium */}
                  <FormField label="Medium">
                    <input
                      name="medium"
                      value={form.medium}
                      onChange={handleChange}
                      placeholder="e.g. Oil on Canvas, Watercolour, Acrylic…"
                      className={inputCls}
                    />
                  </FormField>

                  {/* Dimensions */}
                  <FormField label="Dimensions">
                    <input
                      name="dimensions"
                      value={form.dimensions}
                      onChange={handleChange}
                      placeholder="e.g. 24 × 36 in, 60 × 90 cm…"
                      className={inputCls}
                    />
                  </FormField>

                  {/* Error banner */}
                  <AnimatePresence>
                    {status === "error" && errorMsg && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-start gap-2 bg-[#E8317A]/10 border border-[#E8317A]/30 px-4 py-3"
                      >
                        <AlertCircle className="w-4 h-4 text-[#E8317A] mt-0.5 flex-shrink-0" />
                        <p className="font-sans text-sm text-[#E8317A]">{errorMsg}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting || artists.length === 0}
                    className="w-full flex items-center justify-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-8 py-4 text-base hover:bg-[#E8317A] transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                  >
                    {status === "uploading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Uploading image…
                      </>
                    ) : status === "saving" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving artwork…
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        Publish Artwork
                      </>
                    )}
                  </button>

                  <p className="font-sans text-xs text-center text-foreground/35 pt-1">
                    Your artwork will appear live across SoulMade immediately after upload.
                  </p>
                </motion.div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SuccessState({
  onUploadAnother,
  onViewGallery,
}: {
  onUploadAnother: () => void;
  onViewGallery: () => void;
}) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center text-center py-16"
    >
      {/* Icon cluster */}
      <div className="relative mb-8">
        <svg className="absolute -top-6 -left-10 w-10 h-10 text-[#F0C040] opacity-80" viewBox="0 0 50 50" fill="currentColor">
          <path d="M25,2 L31,18 L48,18 L35,29 L39,46 L25,36 L11,46 L15,29 L2,18 L19,18 Z" />
        </svg>
        <div className="w-24 h-24 rounded-full bg-[#E8317A]/10 flex items-center justify-center border-2 border-[#E8317A]/20">
          <CheckCircle className="w-12 h-12 text-[#E8317A]" />
        </div>
        <svg className="absolute -bottom-4 -right-8 w-8 h-8 text-[#1A3FBB] opacity-60" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M25,5 L25,45 M5,25 L45,25" />
        </svg>
      </div>

      <div className="inline-block bg-[#F0C040]/30 border border-[#F0C040]/50 px-6 py-3 rotate-[-1deg] shadow-sm mb-6">
        <p className="font-hand text-2xl text-foreground">It's live!</p>
      </div>

      <h2 className="font-serif text-5xl font-black text-foreground mb-4 leading-tight">
        Your artwork is<br />
        <span className="squiggly-underline italic">on SoulMade.</span>
      </h2>

      <p className="font-sans text-lg text-foreground/65 max-w-sm leading-relaxed mb-10">
        It's now visible across the gallery and featured sections. The world can discover it.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={onViewGallery}
          className="inline-flex items-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-8 py-4 hover:bg-[#E8317A] transition-colors shadow-md"
        >
          See it in the Gallery <ArrowRight className="w-4 h-4" />
        </button>
        <button
          onClick={onUploadAnother}
          className="inline-flex items-center gap-2 border-2 border-foreground text-foreground font-sans font-semibold px-8 py-4 hover:bg-foreground hover:text-[#FDFAF4] transition-colors"
        >
          Upload another
        </button>
      </div>
    </motion.div>
  );
}
