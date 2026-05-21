import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2, MapPin, User, Mail, Phone } from "lucide-react";
import { Link } from "wouter";
import { useArtwork } from "@/hooks/use-artworks";
import { LazyImage } from "@/components/ui/LazyImage";

interface BuyerForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

const empty: BuyerForm = { name: "", email: "", phone: "", address: "", city: "", pincode: "" };

type Stage = "form" | "processing" | "done";

export default function Checkout() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { artwork, loading, error } = useArtwork(id);

  const [form, setForm] = useState<BuyerForm>(empty);
  const [errors, setErrors] = useState<Partial<BuyerForm>>({});
  const [stage, setStage] = useState<Stage>("form");

  function update(field: keyof BuyerForm, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: "" }));
  }

  function validate(): boolean {
    const e: Partial<BuyerForm> = {};
    if (!form.name.trim()) e.name = "Your name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "A valid email is required";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10) e.phone = "A valid phone number is required";
    if (!form.address.trim()) e.address = "Delivery address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.pincode.trim() || form.pincode.replace(/\D/g, "").length < 6) e.pincode = "A valid pincode is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleProceed() {
    if (!validate()) return;
    setStage("processing");
    // Simulate payment gateway processing
    await new Promise((r) => setTimeout(r, 2200));
    // Navigate to confirmation with order data
    const ref = `SM-${Date.now().toString(36).toUpperCase()}`;
    navigate(`/order-confirmed?ref=${ref}&artworkId=${id}&artworkTitle=${encodeURIComponent(artwork?.title ?? "")}&buyer=${encodeURIComponent(form.name)}`);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFAF4] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#E8317A] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (error || !artwork) {
    return (
      <div className="min-h-screen bg-[#FDFAF4] flex items-center justify-center px-6">
        <div className="text-center">
          <p className="font-hand text-3xl text-foreground/30 mb-4">This artwork couldn't be found.</p>
          <Link href="/gallery" className="font-sans text-sm text-[#E8317A] underline">← Back to Gallery</Link>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {stage === "processing" ? (
        <motion.div
          key="processing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="min-h-screen bg-foreground flex items-center justify-center px-6"
        >
          <div className="text-center max-w-sm">
            <Loader2 className="w-10 h-10 text-[#E8317A] animate-spin mx-auto mb-8" />
            <p className="font-hand text-4xl text-[#FDFAF4] mb-3">Securing your piece…</p>
            <p className="font-sans text-sm text-white/40 leading-relaxed">
              We're confirming your acquisition.<br />This will only take a moment.
            </p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="min-h-screen bg-[#FDFAF4]"
        >
          {/* Header */}
          <div className="border-b border-dashed border-border bg-[#FDFAF4]">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
              <Link
                href={`/artwork/${artwork.id}`}
                className="inline-flex items-center gap-2 font-sans text-xs text-foreground/40 hover:text-foreground transition-colors uppercase tracking-widest"
              >
                <ArrowLeft className="w-3 h-3" />
                Back
              </Link>
              <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
                <span className="text-foreground">Soul</span><span className="text-[#E8317A]">Made</span><span className="text-[#E8317A]">.</span>
              </Link>
              <div className="flex items-center gap-2 font-sans text-xs text-foreground/30 uppercase tracking-widest">
                <span className="text-[#E8317A] font-semibold text-foreground/70">Acquisition</span>
                <span>/</span>
                <span>Payment</span>
                <span>/</span>
                <span>Confirmed</span>
              </div>
            </div>
          </div>

          {/* Intro */}
          <div className="max-w-6xl mx-auto px-6 pt-10 pb-2">
            <p className="font-hand text-2xl text-[#E8317A]">you are acquiring</p>
          </div>

          {/* Content */}
          <div className="max-w-6xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">

            {/* LEFT — Artwork summary (sticky) */}
            <div className="lg:col-span-2 lg:sticky lg:top-8">
              <div className="relative">
                <div className="absolute -top-2 left-8 w-20 h-5 bg-[#F0C040]/60 border border-[#F0C040]/30 -rotate-1 z-10" />
                <div className="bg-card p-3 pb-12 shadow-lg border border-border rotate-[-1.5deg]">
                  {artwork.imageUrl ? (
                    <div className="relative w-full aspect-[3/4] overflow-hidden">
                      <LazyImage src={artwork.imageUrl} alt={artwork.title} eager className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-full aspect-[3/4] bg-border/20" />
                  )}
                </div>
              </div>

              {/* Artwork details */}
              <div className="mt-8 space-y-4">
                <h2 className="font-serif text-3xl font-bold text-foreground leading-tight">{artwork.title}</h2>
                {artwork.artistName && (
                  <p className="font-sans text-xs uppercase tracking-[0.2em] text-foreground/40">{artwork.artistName}</p>
                )}
                <div className="h-px bg-border" />
                <div className="space-y-2 text-sm font-sans">
                  {artwork.medium && (
                    <div className="flex justify-between">
                      <span className="text-foreground/40">Medium</span>
                      <span className="text-foreground/70">{artwork.medium}</span>
                    </div>
                  )}
                  {artwork.dimensions && (
                    <div className="flex justify-between">
                      <span className="text-foreground/40">Dimensions</span>
                      <span className="text-foreground/70">{artwork.dimensions}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-foreground/40">Shipping</span>
                    <span className="text-[#7A8C3E] font-medium">Free</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-dashed border-border">
                    <span className="text-foreground font-semibold">Total</span>
                    <span className="font-hand text-2xl text-foreground font-bold">{artwork.price}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 border border-dashed border-[#7A8C3E]/40 bg-[#7A8C3E]/5">
                <p className="font-hand text-base text-[#7A8C3E]">
                  "This work leaves the artist's hands<br />and enters your world. Thank you."
                </p>
              </div>
            </div>

            {/* RIGHT — Buyer form */}
            <div className="lg:col-span-3">
              {/* Section: Your details */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                  <User className="w-4 h-4 text-foreground/30" />
                  <h3 className="font-sans text-xs uppercase tracking-widest text-foreground/50">Your Details</h3>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <div className="space-y-5">
                  <Field
                    label="Full Name"
                    placeholder="As you'd like it on the certificate"
                    value={form.name}
                    error={errors.name}
                    onChange={(v) => update("name", v)}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field
                      label="Email"
                      type="email"
                      placeholder="For your order confirmation"
                      value={form.email}
                      error={errors.email}
                      onChange={(v) => update("email", v)}
                    />
                    <Field
                      label="Phone"
                      type="tel"
                      placeholder="For delivery coordination"
                      value={form.phone}
                      error={errors.phone}
                      onChange={(v) => update("phone", v)}
                    />
                  </div>
                </div>
              </div>

              {/* Section: Delivery */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-4 h-4 text-foreground/30" />
                  <h3 className="font-sans text-xs uppercase tracking-widest text-foreground/50">Where shall we send your artwork?</h3>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <div className="space-y-5">
                  <Field
                    label="Street Address"
                    placeholder="Flat / House no., Street, Locality"
                    value={form.address}
                    error={errors.address}
                    onChange={(v) => update("address", v)}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field
                      label="City"
                      placeholder="Your city"
                      value={form.city}
                      error={errors.city}
                      onChange={(v) => update("city", v)}
                    />
                    <Field
                      label="Pincode"
                      placeholder="6-digit pincode"
                      value={form.pincode}
                      error={errors.pincode}
                      onChange={(v) => update("pincode", v)}
                    />
                  </div>
                </div>
              </div>

              {/* Order summary box */}
              <div className="bg-white border border-border p-6 mb-8">
                <p className="font-sans text-xs uppercase tracking-widest text-foreground/40 mb-5">Order Summary</p>
                <div className="space-y-3 font-sans text-sm">
                  <div className="flex justify-between">
                    <span className="text-foreground/60 italic">{artwork.title}</span>
                    <span className="text-foreground/80">{artwork.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Packaging & shipping</span>
                    <span className="text-[#7A8C3E] font-medium">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Certificate of authenticity</span>
                    <span className="text-[#7A8C3E] font-medium">Included</span>
                  </div>
                  <div className="h-px bg-border my-1" />
                  <div className="flex justify-between font-semibold text-base">
                    <span className="text-foreground">Total due today</span>
                    <span className="font-hand text-2xl text-foreground">{artwork.price}</span>
                  </div>
                </div>
              </div>

              {/* Payment note */}
              <p className="font-hand text-base text-foreground/30 mb-6 text-center">
                Payment via Razorpay — UPI, Cards, Net Banking accepted.
              </p>

              {/* CTA */}
              <button
                onClick={handleProceed}
                data-testid="btn-proceed-payment"
                className="w-full flex items-center justify-center gap-3 bg-foreground text-[#FDFAF4] font-sans font-semibold px-8 py-5 text-base hover:bg-[#E8317A] transition-colors duration-200 shadow-md group"
              >
                Proceed to Payment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <p className="font-sans text-xs text-foreground/30 text-center mt-5 leading-relaxed">
                By proceeding, you agree to SoulMade's terms. Your payment is secure.<br />
                This is a one-of-a-kind work — once acquired, it belongs only to you.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface FieldProps {
  label: string;
  placeholder?: string;
  value: string;
  error?: string;
  type?: string;
  onChange: (v: string) => void;
}

function Field({ label, placeholder, value, error, type = "text", onChange }: FieldProps) {
  return (
    <div>
      <label className="block font-sans text-xs uppercase tracking-widest text-foreground/50 mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-white border px-4 py-3 font-sans text-sm text-foreground placeholder:text-foreground/25 outline-none transition-colors ${
          error
            ? "border-[#E8317A] focus:border-[#E8317A]"
            : "border-border focus:border-foreground"
        }`}
      />
      {error && (
        <p className="font-sans text-xs text-[#E8317A] mt-1.5">{error}</p>
      )}
    </div>
  );
}
