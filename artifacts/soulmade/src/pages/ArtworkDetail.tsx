import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Package, Brush } from "lucide-react";
import { useArtwork } from "@/hooks/use-artworks";
import { LazyImage } from "@/components/ui/LazyImage";

export default function ArtworkDetail() {
  const { id } = useParams<{ id: string }>();
  const { artwork, loading, error } = useArtwork(id);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFAF4] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#E8317A] border-t-transparent animate-spin mx-auto mb-4" />
          <p className="font-hand text-xl text-foreground/40">Loading artwork…</p>
        </div>
      </div>
    );
  }

  if (error || !artwork) {
    return (
      <div className="min-h-screen bg-[#FDFAF4] flex items-center justify-center px-6">
        <div className="text-center">
          <p className="font-hand text-3xl text-foreground/30 mb-4">This artwork couldn't be found.</p>
          <Link href="/gallery" className="font-sans text-sm text-[#E8317A] underline">
            ← Back to Gallery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#FDFAF4]"
    >
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 font-sans text-xs text-foreground/50 hover:text-foreground transition-colors uppercase tracking-widest"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Gallery
        </Link>
      </div>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — Artwork image */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:sticky lg:top-28"
          >
            <div className="relative inline-block w-full">
              {/* Tape strip */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#F0C040]/60 border border-[#F0C040]/30 -rotate-1 z-10" />

              <div className="bg-card p-4 pb-16 shadow-xl border border-border rotate-[-1deg] relative">
                {artwork.imageUrl ? (
                  <div className="relative w-full aspect-[3/4] overflow-hidden">
                    <LazyImage
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      eager
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-[3/4] bg-border/20 flex items-center justify-center">
                    <Brush className="w-12 h-12 text-foreground/20" />
                  </div>
                )}
                {/* Caption area */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-hand text-lg text-foreground/60">{artwork.medium}</p>
                </div>
              </div>

              {/* Floating price tag */}
              <div className="absolute -bottom-5 -right-4 bg-foreground text-[#FDFAF4] font-hand text-2xl px-6 py-3 rotate-[3deg] shadow-lg">
                {artwork.price}
              </div>
            </div>

            {/* Dimensions pill */}
            {artwork.dimensions && (
              <div className="mt-10 inline-flex items-center gap-2 border border-dashed border-border px-5 py-2.5">
                <span className="font-sans text-xs uppercase tracking-widest text-foreground/40">Dimensions</span>
                <span className="font-sans text-sm text-foreground/70">{artwork.dimensions}</span>
              </div>
            )}
          </motion.div>

          {/* Right — Artwork info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pt-4 lg:pt-12"
          >
            {/* Artist */}
            {artwork.artistName && (
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-[#E8317A]" />
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-foreground/50">
                  {artwork.artistName}
                </span>
              </div>
            )}

            {/* Title */}
            <h1 className="font-serif text-5xl lg:text-6xl font-black text-foreground leading-tight mb-6">
              {artwork.title}
            </h1>

            {/* Medium */}
            <p className="font-sans text-sm text-foreground/50 mb-8 uppercase tracking-widest">
              {artwork.medium}
              {artwork.style ? ` · ${artwork.style}` : ""}
            </p>

            {/* Divider */}
            <div className="h-px bg-border mb-8" />

            {/* Description */}
            {artwork.description ? (
              <p className="font-serif text-lg text-foreground/75 leading-relaxed mb-10 italic">
                "{artwork.description}"
              </p>
            ) : (
              <p className="font-serif text-lg text-foreground/40 leading-relaxed mb-10 italic">
                "An original work — singular, unrepeatable."
              </p>
            )}

            {/* What you get */}
            <div className="bg-white border border-border/60 p-6 mb-10 space-y-3">
              <p className="font-sans text-xs uppercase tracking-widest text-foreground/40 mb-4">What you receive</p>
              {[
                "Original, one-of-a-kind artwork",
                "Hand-packed with care by the artist",
                "Certificate of authenticity",
                "Free shipping across India",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#7A8C3E] mt-1.5 flex-shrink-0" />
                  <span className="font-sans text-sm text-foreground/70">{item}</span>
                </div>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-10">
              <span className="font-hand text-5xl text-foreground font-bold">{artwork.price}</span>
              <span className="font-sans text-xs text-foreground/40 uppercase tracking-widest">incl. all taxes</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/checkout/${artwork.id}`}
                data-testid="btn-acquire"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-8 py-4 text-base hover:bg-[#E8317A] transition-colors duration-200 shadow-md"
              >
                Acquire Artwork
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/checkout/${artwork.id}`}
                data-testid="btn-collect"
                className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-foreground text-foreground font-sans font-semibold px-8 py-4 text-base hover:bg-foreground hover:text-[#FDFAF4] transition-colors duration-200"
              >
                <Package className="w-4 h-4" />
                Collect This Piece
              </Link>
            </div>

            {/* Trust line */}
            <p className="font-hand text-base text-foreground/35 mt-6 text-center">
              Every piece leaves the artist's hands. Every purchase keeps art alive.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
