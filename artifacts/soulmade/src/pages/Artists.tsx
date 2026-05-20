import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { artists } from "@/data/mock";
import { ArtistApplicationModal } from "@/components/ui/ArtistApplicationModal";

export default function Artists() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <ArtistApplicationModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Header */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-[#1A3FBB]/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-56 h-56 bg-[#E8317A]/10 rounded-full blur-[60px] pointer-events-none" />

        <svg className="absolute top-12 right-16 w-10 h-10 text-[#E8317A] opacity-60" viewBox="0 0 50 50" fill="currentColor">
          <path d="M25,2 L31,18 L48,18 L35,29 L39,46 L25,36 L11,46 L15,29 L2,18 L19,18 Z" />
        </svg>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {artists.map((artist, i) => (
              <motion.div
                key={artist.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                data-testid={`artist-card-${artist.id}`}
              >
                <div className="group relative bg-card border border-border p-8 hover:shadow-xl transition-shadow duration-300">
                  {/* Tape corner */}
                  <div className={`absolute -top-3 ${i % 2 === 0 ? "-right-3" : "-left-3"} w-16 h-5 bg-white/60 border border-black/10 ${i % 2 === 0 ? "rotate-[10deg]" : "rotate-[-10deg]"} shadow-sm`} />

                  <div className="flex gap-8 items-start">
                    {/* Avatar — polaroid style */}
                    <div className={`flex-shrink-0 relative ${i % 2 === 0 ? "rotate-[-2deg]" : "rotate-[2deg]"} group-hover:rotate-0 transition-transform duration-300`}>
                      <div className="bg-white p-2 pb-7 shadow-lg border border-border/60 w-28">
                        <img
                          src={artist.avatarUrl}
                          alt={artist.name}
                          className="w-full aspect-[4/5] object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                        />
                      </div>
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-4 bg-[#F0C040]/70 border border-[#F0C040]/30 rotate-2 shadow-sm" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h2 className="font-serif text-3xl font-bold text-foreground mb-1 group-hover:text-[#E8317A] transition-colors">
                        {artist.name}
                      </h2>
                      <div className="flex items-center gap-1 text-sm text-foreground/50 mb-4">
                        <MapPin className="w-3.5 h-3.5 text-[#E8317A]" />
                        <span className="font-sans uppercase tracking-wider text-xs">{artist.location}, India</span>
                      </div>
                      <div className="inline-block bg-[#1A3FBB]/10 text-[#1A3FBB] font-sans text-xs font-semibold px-3 py-1 border border-[#1A3FBB]/20 mb-4 uppercase tracking-wide">
                        {artist.specialty}
                      </div>
                      <p className="font-serif text-base text-foreground/75 leading-relaxed italic mb-6">
                        "{artist.bio}"
                      </p>
                      <Link
                        href="/gallery"
                        data-testid={`link-artist-profile-${artist.id}`}
                        className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground border-b-2 border-foreground hover:text-[#E8317A] hover:border-[#E8317A] transition-colors pb-0.5"
                      >
                        View artworks <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — Join as Artist */}
      <section className="py-24 px-6 bg-[#F0C040]/20 relative overflow-hidden">
        <div className="absolute -top-10 -left-10 w-48 h-48 bg-[#E8317A]/15 rounded-full blur-3xl" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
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
            <button
              onClick={() => setModalOpen(true)}
              data-testid="button-apply-as-artist"
              className="inline-flex items-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-10 py-4 text-base hover:bg-[#E8317A] transition-colors shadow-md"
            >
              Apply as an Artist <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
