import { useState, useRef, ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle, AlertCircle, Loader2, Instagram } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Props {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  instagram: string;
  bio: string;
}

const EMPTY: FormState = { name: "", email: "", instagram: "", bio: "" };

export function ArtistApplicationModal({ open, onClose }: Props) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  function handleClose() {
    if (status === "loading") return;
    setForm(EMPTY);
    setImageFile(null);
    setImagePreview(null);
    setStatus("idle");
    setErrorMsg("");
    onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.bio) {
      setErrorMsg("Please fill in Name, Email and Bio.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");

    try {
      let avatarUrl: string | null = null;

      if (imageFile) {
        const ext = imageFile.name.split(".").pop();
        const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error: uploadErr } = await supabase.storage
          .from("artist-profiles")
          .upload(path, imageFile, { upsert: false });

        if (uploadErr) throw new Error(`Image upload failed: ${uploadErr.message}`);

        const { data: urlData } = supabase.storage
          .from("artist-profiles")
          .getPublicUrl(path);
        avatarUrl = urlData.publicUrl;
      }

      const { error: insertErr } = await supabase.from("artists").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        instagram: form.instagram.trim() || null,
        bio: form.bio.trim(),
        profile_image: avatarUrl,
      });

      if (insertErr) throw new Error(`Could not save application: ${insertErr.message}`);

      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#FDFAF4] border border-[#D4C9B0] shadow-2xl">
              {/* Tape strip top-center */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#F0C040]/70 border border-[#F0C040]/40 rotate-[-1deg] z-20 shadow-sm" />

              {/* Tape corner right */}
              <div className="absolute -top-2 -right-2 w-16 h-5 bg-white/70 border border-black/10 rotate-[12deg] z-20 shadow-sm" />

              {/* Close button */}
              <button
                onClick={handleClose}
                disabled={status === "loading"}
                className="absolute top-4 right-4 z-30 text-foreground/40 hover:text-[#E8317A] transition-colors disabled:opacity-30"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 pt-10">
                {status === "success" ? (
                  <SuccessState onClose={handleClose} />
                ) : (
                  <>
                    {/* Header */}
                    <div className="mb-6">
                      <p className="font-hand text-2xl text-[#E8317A] mb-1">you paint, we'll handle the rest</p>
                      <h2 className="font-serif text-4xl font-black text-foreground leading-tight">
                        Apply as an<br />
                        <span className="squiggly-underline italic">Artist.</span>
                      </h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name */}
                      <FormField label="Your Name *">
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="e.g. Meera Patel"
                          required
                          className={inputCls}
                        />
                      </FormField>

                      {/* Email */}
                      <FormField label="Email Address *">
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required
                          className={inputCls}
                        />
                      </FormField>

                      {/* Instagram */}
                      <FormField label="Instagram Handle">
                        <div className="relative">
                          <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                          <input
                            name="instagram"
                            value={form.instagram}
                            onChange={handleChange}
                            placeholder="@yourhandle"
                            className={`${inputCls} pl-9`}
                          />
                        </div>
                      </FormField>

                      {/* Bio */}
                      <FormField label="About your work *">
                        <textarea
                          name="bio"
                          value={form.bio}
                          onChange={handleChange}
                          placeholder="Tell us about your style, medium, and what drives you to paint..."
                          required
                          rows={4}
                          className={`${inputCls} resize-none`}
                        />
                      </FormField>

                      {/* Profile Image */}
                      <FormField label="Profile Photo">
                        <div
                          onClick={() => fileRef.current?.click()}
                          className="relative border-2 border-dashed border-[#D4C9B0] hover:border-[#E8317A] transition-colors cursor-pointer bg-white/50 group"
                        >
                          {imagePreview ? (
                            <div className="flex items-center gap-4 p-3">
                              <img
                                src={imagePreview}
                                alt="Preview"
                                className="w-16 h-16 object-cover border border-border shadow-sm"
                              />
                              <div>
                                <p className="font-sans text-sm font-medium text-foreground">{imageFile?.name}</p>
                                <p className="font-sans text-xs text-foreground/50 mt-0.5">Click to change</p>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center py-8 gap-2">
                              <div className="w-12 h-12 rounded-full bg-[#E8317A]/10 flex items-center justify-center group-hover:bg-[#E8317A]/20 transition-colors">
                                <Upload className="w-5 h-5 text-[#E8317A]" />
                              </div>
                              <p className="font-sans text-sm text-foreground/60">Click to upload a photo of yourself</p>
                              <p className="font-sans text-xs text-foreground/40">JPG, PNG, WEBP — max 5MB</p>
                            </div>
                          )}
                          <input
                            ref={fileRef}
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="hidden"
                          />
                        </div>
                      </FormField>

                      {/* Error */}
                      {status === "error" && (
                        <div className="flex items-start gap-2 bg-[#E8317A]/10 border border-[#E8317A]/30 px-4 py-3">
                          <AlertCircle className="w-4 h-4 text-[#E8317A] mt-0.5 flex-shrink-0" />
                          <p className="font-sans text-sm text-[#E8317A]">{errorMsg}</p>
                        </div>
                      )}

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full flex items-center justify-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-8 py-4 text-base hover:bg-[#E8317A] transition-colors shadow-md disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting your application...
                          </>
                        ) : (
                          "Send My Application"
                        )}
                      </button>

                      <p className="font-sans text-xs text-center text-foreground/40 pt-1">
                        We review every application personally. You'll hear from us within 3–5 days.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

function SuccessState({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center py-8"
    >
      {/* Confetti-style doodle star */}
      <div className="relative mb-6">
        <svg className="absolute -top-4 -left-8 w-8 h-8 text-[#F0C040] opacity-80" viewBox="0 0 50 50" fill="currentColor">
          <path d="M25,2 L31,18 L48,18 L35,29 L39,46 L25,36 L11,46 L15,29 L2,18 L19,18 Z" />
        </svg>
        <div className="w-20 h-20 rounded-full bg-[#E8317A]/10 flex items-center justify-center border-2 border-[#E8317A]/20">
          <CheckCircle className="w-10 h-10 text-[#E8317A]" />
        </div>
        <svg className="absolute -bottom-3 -right-6 w-6 h-6 text-[#1A3FBB] opacity-70" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M25,5 L25,45 M5,25 L45,25" />
        </svg>
      </div>

      <div className="inline-block bg-[#F0C040]/30 px-4 py-2 rotate-[-1deg] border border-[#F0C040]/40 mb-5 shadow-sm">
        <p className="font-hand text-lg text-foreground">Application received!</p>
      </div>

      <h3 className="font-serif text-3xl font-bold text-foreground mb-3">
        You're on the waitlist.
      </h3>
      <p className="font-sans text-base text-foreground/70 max-w-xs leading-relaxed mb-8">
        We review every application personally. Expect a message from us within 3–5 days. Keep painting!
      </p>
      <button
        onClick={onClose}
        className="inline-flex items-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-8 py-3 hover:bg-[#E8317A] transition-colors shadow-md"
      >
        Back to SoulMade
      </button>
    </motion.div>
  );
}

const inputCls =
  "w-full font-sans text-sm text-foreground bg-white border border-[#D4C9B0] px-3 py-3 outline-none focus:border-[#E8317A] focus:ring-1 focus:ring-[#E8317A]/30 transition-colors placeholder:text-foreground/30";
