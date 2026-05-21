import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, User } from "lucide-react";
import { Link } from "wouter";
import { useArtists } from "@/hooks/use-artists";
import { ArtistApplicationModal } from "@/components/ui/ArtistApplicationModal";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

function ArtistSkeleton() {
  return (
    <div className="group relative bg-card border border-border p-8 animate-pulse">
      <div className="flex gap-8 items-start">
        <div className="flex-shrink-0 w-28 bg-border/30 aspect-[4/5]" />
        <div className="flex-1 space-y-3">
          <div className="h-6 bg-border/30 rounded w-2/3" />
          <div className="h-3 bg-border/20 rounded w-1/3" />
          <div className="h-3 bg-border/20 rounded w-full" />
          <div className="h-3 bg-border/20 rounded w-4/5" />
        </div>
      </div>
    </div>
  );
}

export default function Artists() {
  const [modalOpen, setModalOpen] = useState(false);
  const { artists, loading, error } = useArtists();

  return (
    <div className="min-h-screen bg-background" style={{ overflowX: "clip" }}>
      <ArtistApplicationModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Header */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-[#1A3FBB]/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-56 h-56 bg-[#E8317A]/10 rounded-full blur-[60px] pointer-events-none" />
        <motion.svg
          className="absolute top-12 right-16 w-10 h-10 text-[#E8317A] opacity-60"
          viewBox="0 0 50 50" fill="currentColor"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <path d="M25,2 L31,18 L48,18 L35,29 L39,46 L25,36 L11,46 L15,29 L2,18 L19,18 Z" />
        </motion.svg>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          >
            <span className="font-hand text-2xl text-[#1A3FBB] block mb-2">the people</span>
            <h1 className="font-serif text-6xl lg:text-7xl font-black text-foreground leading-none">
              Our <span className="squiggly-underline italic">Artists</span>
            </h1>
            <p className="font-sans text-lg text-foreground/60 mt-4 max-w-xl">
              These are real people with studios, stories, and canvases. Discover the humans behind the art.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Artists Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {error && (
            <div className="text-center py-20">
              <p className="font-hand text-2xl text-[#E8317A]/60">Could not load artists.</p>
            </div>
          )}

          {!error && loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
              {Array.from({ length: 4 }).map((_, i) => <ArtistSkeleton key={i} />)}
            </div>
          )}

          {!error && !loading && artists.length === 0 && (
            <div className="text-center py-32">
              <p className="font-hand text-3xl text-foreground/30">No artists yet — check back soon.</p>
            </div>
          )}

          {!error && !loading && artists.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
              {artists.map((artist, i) => (
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.09, ease: EASE_OUT_EXPO }}
                  data-testid={`artist-card-${artist.id}`}
                >
                  <motion.div
                    className="group relative bg-card border border-border p-8 cursor-pointer"
                    whileHover={{
                      y: -5,
                      boxShadow: "0 20px 48px -12px rgba(0,0,0,0.14)",
                    }}
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  >
                    {/* Tape corner */}
                    <div className={`absolute -top-3 ${i % 2 === 0 ? "-right-3" : "-left-3"} w-16 h-5 bg-white/60 border border-black/10 ${i % 2 === 0 ? "rotate-[10deg]" : "rotate-[-10deg]"} shadow-sm`} />

                    <div className="flex gap-8 items-start">
                      {/* Avatar — polaroid style */}
                      <motion.div
                        className={`flex-shrink-0 relative ${i % 2 === 0 ? "rotate-[-2deg]" : "rotate-[2deg]"}`}
                        whileHover={{ rotate: 0, scale: 1.04 }}
                        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      >
                        <div className="bg-white p-2 pb-7 shadow-lg border border-border/60 w-28">
                          {artist.profile_image ? (
                            <img
                              src={artist.profile_image}
                              alt={artist.name}
                              className="w-full aspect-[4/5] object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                            />
                          ) : (
                            <div className="w-full aspect-[4/5] bg-border/20 flex items-center justify-center">
                              <User className="w-8 h-8 text-foreground/20" />
                            </div>
                          )}
                        </div>
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-4 bg-[#F0C040]/70 border border-[#F0C040]/30 rotate-2 shadow-sm" />
                      </motion.div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h2 className="font-serif text-3xl font-bold text-foreground mb-1 transition-colors duration-300 group-hover:text-[#E8317A]">
                          {artist.name}
                        </h2>
                        {artist.instagram && (
                          <p className="font-sans text-xs text-foreground/50 mb-4 tracking-wide">
                            {artist.instagram}
                          </p>
                        )}
                        {artist.bio && (
                          <p className="font-serif text-base text-foreground/75 leading-relaxed italic mb-6">
                            "{artist.bio}"
                          </p>
                        )}
                        <motion.div whileHover={{ x: 3 }} transition={{ duration: 0.18 }}>
                          <Link
                            href="/gallery"
                            data-testid={`link-artist-profile-${artist.id}`}
                            className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground border-b-2 border-foreground hover:text-[#E8317A] hover:border-[#E8317A] transition-colors duration-200 pb-0.5 group/link"
                          >
                            View artworks
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                          </Link>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA — Join as Artist */}
      <section className="py-24 px-6 bg-[#F0C040]/20 relative overflow-hidden">
        <div className="absolute -top-10 -left-10 w-48 h-48 bg-[#E8317A]/15 rounded-full blur-3xl" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          >
            <div className="inline-block bg-white px-6 py-4 shadow-lg rotate-[-2deg] border border-border mb-8">
              <p className="font-hand text-2xl text-foreground">Are you a painter?</p>
            </div>
            <h2 className="font-serif text-5xl font-bold text-foreground mb-6">
              Show your work to the world.
            </h2>
            <p className="font-sans text-lg text-foreground/70 mb-10 leading-relaxed">
              SoulMade is a home for emerging painters. No gallery fees, no gatekeepers. Just your art and the people who need to find it.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                onClick={() => setModalOpen(true)}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.22 }}
                data-testid="button-apply-as-artist"
                className="inline-flex items-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-10 py-4 text-base hover:bg-[#E8317A] transition-colors duration-200 shadow-md"
              >
                Apply as an Artist <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
                <Link
                  href="/upload"
                  data-testid="link-upload-artwork"
                  className="inline-flex items-center gap-2 border-2 border-foreground text-foreground font-sans font-semibold px-10 py-4 text-base hover:bg-foreground hover:text-[#FDFAF4] transition-colors duration-200"
                >
                  Upload an Artwork
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
