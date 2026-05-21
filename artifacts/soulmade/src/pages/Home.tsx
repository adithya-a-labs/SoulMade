import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, User } from "lucide-react";
import { ArtworkCard } from "@/components/ui/ArtworkCard";
import { ArtistProfile } from "@/components/ui/ArtistProfile";
import { LazyImage } from "@/components/ui/LazyImage";
import { useArtworks } from "@/hooks/use-artworks";
import { useArtists } from "@/hooks/use-artists";
import { ArtistApplicationModal } from "@/components/ui/ArtistApplicationModal";
import heroImg from "@assets/image_1779294054089.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function ArtworkSkeleton({ index }: { index: number }) {
  const rotations = ["rotate-[-3deg]", "rotate-[-2deg]", "rotate-[-1deg]", "rotate-[1deg]", "rotate-[2deg]", "rotate-[3deg]"];
  return (
    <div className={`bg-card p-4 pb-6 shadow-md border border-border/60 ${rotations[index % rotations.length]} animate-pulse`}>
      <div className="aspect-[3/4] bg-border/30 mb-4" />
      <div className="h-4 bg-border/30 rounded mb-2 mx-4" />
      <div className="h-3 bg-border/20 rounded mx-8" />
    </div>
  );
}

function ArtistProfileSkeleton({ index }: { index: number }) {
  const rotation = index % 2 === 0 ? "rotate-[-2deg]" : "rotate-[2deg]";
  return (
    <div className={`polaroid ${rotation} animate-pulse`}>
      <div className="aspect-square w-full bg-border/30 mb-4" />
      <div className="h-5 bg-border/30 rounded mb-2" />
      <div className="h-3 bg-border/20 rounded w-2/3" />
    </div>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const { artworks, loading: artworksLoading } = useArtworks();
  const { artists, loading: artistsLoading } = useArtists();

  const studioArtworks = artworks.slice(0, 6);
  const featuredArtworks = artworks.slice(0, 4);
  const featuredArtists = artists.slice(0, 4);
  const spotlight = artists[0] ?? null;

  return (
    <div className="overflow-x-hidden">
      <ArtistApplicationModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center pt-12 pb-24 px-6">
        <div className="absolute top-10 right-0 w-[480px] h-[480px] bg-[#1A3FBB]/10 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[360px] h-[360px] bg-[#E8317A]/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-[#F0C040]/15 rounded-full blur-3xl pointer-events-none" />

        <svg className="absolute top-24 left-12 w-10 h-10 text-[#1A3FBB] opacity-70" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M25,5 L25,45 M5,25 L45,25 M12,12 L38,38 M38,12 L12,38" />
        </svg>
        <svg className="absolute bottom-32 right-16 w-8 h-8 text-[#E8317A] opacity-60" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M25,5 C35,15 45,15 45,25 C45,35 35,45 25,45 C15,45 5,35 5,25 C5,15 15,5 25,5" />
          <path d="M25,5 C15,15 5,15 5,25 C5,35 15,45 25,45" />
        </svg>
        <svg className="absolute top-1/2 right-8 w-6 h-6 text-[#F0C040] opacity-80" viewBox="0 0 50 50" fill="currentColor">
          <path d="M25,2 L31,18 L48,18 L35,29 L39,46 L25,36 L11,46 L15,29 L2,18 L19,18 Z" />
        </svg>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative">
            <motion.div
              variants={itemVariants}
              className="absolute -top-12 -left-4 bg-[#F0C040]/80 px-4 py-3 shadow-md font-hand text-lg rotate-[-4deg] border border-[#F0C040] z-10 hidden lg:block"
            >
              Discover emerging artists!
            </motion.div>

            <motion.p variants={itemVariants} className="font-hand text-2xl text-[#E8317A] mb-3 tracking-wide">
              — a hidden gallery
            </motion.p>

            <motion.h1 variants={itemVariants} className="font-serif text-6xl lg:text-8xl font-black text-foreground leading-none mb-6">
              Art made<br />
              with{" "}
              <span className="text-[#E8317A] squiggly-underline italic">soul.</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="font-sans text-lg text-foreground/70 mb-10 max-w-md leading-relaxed">
              Discover original paintings from emerging artists across India.
              Every piece tells a story. Every purchase supports a real creator.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-14">
              <Link
                href="/gallery"
                data-testid="button-explore-gallery"
                className="inline-flex items-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-8 py-4 text-base hover:bg-[#E8317A] transition-colors duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                Explore Gallery <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/artists"
                data-testid="button-meet-artists"
                className="inline-flex items-center gap-2 border-2 border-foreground text-foreground font-sans font-semibold px-8 py-4 text-base hover:bg-foreground hover:text-[#FDFAF4] transition-colors duration-200"
              >
                Meet the Artists
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-dashed border-border pt-8">
              {[
                "Made slowly.",
                "Shared honestly.",
                "Collected meaningfully.",
              ].map((phrase, i) => (
                <span key={phrase} className="flex items-center gap-8">
                  <p className="font-serif text-lg italic text-foreground/75 leading-none tracking-wide">
                    {phrase}
                  </p>
                  {i < 2 && (
                    <span className="w-1 h-1 rounded-full bg-[#E8317A]/50 flex-shrink-0" />
                  )}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-[340px] lg:w-[400px]">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-white/50 border border-black/10 -rotate-3 z-20 shadow-sm backdrop-blur-sm" />
              <div className="bg-card p-4 pb-14 shadow-2xl border border-border rotate-[3deg] relative">
                <div className="relative w-full aspect-[3/4] overflow-hidden">
                  <LazyImage src={heroImg} alt="Featured artwork" eager className="absolute inset-0 w-full h-full object-cover object-center" />
                </div>
                <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.08)] pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-hand text-xl text-foreground/80">Featured Collection</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-8 bg-[#1A3FBB] text-white font-sans text-xs font-semibold px-5 py-3 rotate-[8deg] shadow-lg uppercase tracking-wider">
                Support Young Artists
              </div>
              <svg className="absolute -left-8 bottom-24 w-10 h-10 text-[#E8317A]" viewBox="0 0 50 50" fill="currentColor" opacity="0.7">
                <path d="M25,42 C25,42 5,28 5,16 C5,9 10,5 17,5 C21,5 24,8 25,9 C26,8 29,5 33,5 C40,5 45,9 45,16 C45,28 25,42 25,42 Z" />
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FRESH FROM THE STUDIO ─── */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-[#FDFAF4]/60 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-end justify-between mb-14"
          >
            <div>
              <span className="font-hand text-xl text-[#E8317A] block mb-1">just dropped</span>
              <h2 className="font-serif text-5xl font-bold text-foreground">
                Fresh from the <span className="squiggly-underline">Studio</span>
              </h2>
            </div>
            <Link
              href="/gallery"
              data-testid="link-see-all-works"
              className="hidden md:inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground border-b-2 border-foreground hover:text-[#E8317A] hover:border-[#E8317A] transition-colors pb-0.5"
            >
              See all works <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
            {artworksLoading
              ? Array.from({ length: 6 }).map((_, i) => <ArtworkSkeleton key={i} index={i} />)
              : studioArtworks.length > 0
                ? studioArtworks.map((artwork, i) => <ArtworkCard key={artwork.id} artwork={artwork} index={i} />)
                : (
                  <div className="col-span-6 py-16 text-center">
                    <p className="font-hand text-2xl text-foreground/40">No artworks yet — check back soon.</p>
                  </div>
                )
            }
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link href="/gallery" className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground border-b-2 border-foreground">
              See all works <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FEATURED ARTISTS ─── */}
      <section className="py-24 px-6 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8317A]/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1A3FBB]/8 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-3 overflow-hidden opacity-30">
          <svg viewBox="0 0 1440 12" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,6 Q180,0 360,6 T720,6 T1080,6 T1440,6" fill="none" stroke="#E8317A" strokeWidth="3" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-end justify-between mb-14"
          >
            <div>
              <span className="font-hand text-xl text-[#7A8C3E] block mb-1">the people behind the paintings</span>
              <h2 className="font-serif text-5xl font-bold text-foreground">
                Our <span className="squiggly-underline italic">Artists</span>
              </h2>
            </div>
            <Link
              href="/artists"
              data-testid="link-all-artists"
              className="hidden md:inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground border-b-2 border-foreground hover:text-[#E8317A] hover:border-[#E8317A] transition-colors pb-0.5"
            >
              All artists <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {artistsLoading
              ? Array.from({ length: 4 }).map((_, i) => <ArtistProfileSkeleton key={i} index={i} />)
              : featuredArtists.length > 0
                ? featuredArtists.map((artist, i) => <ArtistProfile key={artist.id} artist={artist} index={i} />)
                : (
                  <div className="col-span-4 py-12 text-center">
                    <p className="font-hand text-2xl text-foreground/30">Artists coming soon.</p>
                  </div>
                )
            }
          </div>
        </div>
      </section>

      {/* ─── ARTIST SPOTLIGHT ─── */}
      {spotlight && (
        <section className="py-24 px-6 bg-[#FDFAF4] relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-center"
            >
              <span className="font-hand text-xl text-[#1A3FBB]">artist of the month</span>
              <h2 className="font-serif text-5xl font-bold text-foreground mt-1">
                Artist <span className="squiggly-underline">Spotlight</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left: Collage */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative h-[500px]"
              >
                <div className="absolute left-0 top-0 w-[75%] tape-top-center">
                  <div className="bg-card p-3 pb-10 shadow-xl border border-border rotate-[-2deg]">
                    {spotlight.profile_image ? (
                      <div className="relative w-full aspect-[4/3] overflow-hidden">
                        <LazyImage src={spotlight.profile_image} alt="Artist in studio" className="absolute inset-0 w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-full aspect-[4/3] bg-border/20 flex items-center justify-center">
                        <User className="w-12 h-12 text-foreground/20" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="absolute right-0 bottom-0 w-[45%]">
                  <div className="bg-white p-2 pb-8 shadow-2xl border border-border/40 rotate-[4deg]">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-white/60 border border-black/5 rotate-[-1deg] z-20 shadow-sm" />
                    {spotlight.profile_image ? (
                      <div className="relative w-full aspect-[3/4] overflow-hidden">
                        <LazyImage src={spotlight.profile_image} alt={spotlight.name} className="absolute inset-0 w-full h-full object-cover grayscale-[15%]" />
                      </div>
                    ) : (
                      <div className="w-full aspect-[3/4] bg-border/20 flex items-center justify-center">
                        <User className="w-10 h-10 text-foreground/20" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="absolute top-1/2 right-4 bg-[#F0C040]/90 px-3 py-2 shadow-md font-hand text-lg rotate-[6deg] border border-[#F0C040] z-20 w-32 text-center">
                  Real stories.<br />Real studios.<br />Real people.
                </div>
                <svg className="absolute bottom-8 left-4 w-12 h-12 text-[#E8317A] opacity-60 rotate-12 z-20" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
                  <path d="M30,10 C40,10 50,20 50,30 C50,40 40,50 30,50 C20,50 10,40 10,30 C10,20 20,10 30,10 Z" />
                  <path d="M22,30 C22,26 25,23 30,23 C35,23 38,26 38,30" />
                  <circle cx="22" cy="30" r="2" fill="currentColor" />
                  <circle cx="38" cy="30" r="2" fill="currentColor" />
                </svg>
              </motion.div>

              {/* Right: Story */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="relative"
              >
                <svg className="absolute -top-8 -right-4 w-10 h-10 text-[#1A3FBB]" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <path d="M25,5 L25,45 M5,25 L45,25" />
                  <path d="M12,12 L38,38 M38,12 L12,38" />
                </svg>
                <div className="mb-3 flex items-center gap-3">
                  <span className="font-sans text-xs uppercase tracking-widest text-foreground/50">featured artist</span>
                  <div className="h-px flex-1 bg-border" />
                </div>
                <h3 className="font-serif text-6xl font-bold text-foreground mb-2">{spotlight.name}</h3>
                {spotlight.instagram && (
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-2 h-2 rounded-full bg-[#E8317A]" />
                    <span className="font-sans text-sm text-foreground/60">{spotlight.instagram}</span>
                  </div>
                )}
                {spotlight.bio && (
                  <p className="font-serif text-lg text-foreground/80 leading-relaxed mb-8 italic">
                    "{spotlight.bio}"
                  </p>
                )}
                <blockquote className="border-l-4 border-[#E8317A] pl-6 mb-10">
                  <p className="font-serif text-2xl font-semibold text-foreground leading-snug">
                    "I don't paint what I see. I paint what I can't stop feeling."
                  </p>
                </blockquote>
                <div className="flex items-center gap-2 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F0C040] text-[#F0C040]" />
                  ))}
                </div>
                <Link
                  href="/artists"
                  data-testid="link-view-full-profile"
                  className="inline-flex items-center gap-2 font-sans font-semibold text-base text-foreground border-b-2 border-foreground hover:text-[#E8317A] hover:border-[#E8317A] transition-colors pb-1"
                >
                  View full profile <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* ─── FEATURED ─── */}
      <section className="py-24 px-6 bg-background relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#F0C040]/12 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-14"
          >
            <div>
              <span className="font-hand text-xl text-[#E8317A] block mb-1">hand-picked for you</span>
              <h2 className="font-serif text-5xl font-bold text-foreground">Featured</h2>
            </div>
            <Link
              href="/gallery"
              data-testid="link-all-collections"
              className="hidden md:inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground border-b-2 border-foreground hover:text-[#E8317A] hover:border-[#E8317A] transition-colors pb-0.5"
            >
              View all works <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {artworksLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10">
              {Array.from({ length: 4 }).map((_, i) => {
                const rotations = ["-rotate-[2deg]", "rotate-[1deg]", "-rotate-[1deg]", "rotate-[3deg]"];
                return (
                  <div key={i} className={`${rotations[i]} animate-pulse`}>
                    <div className="bg-card p-2 pb-10 shadow-md border border-border/60">
                      <div className="aspect-[3/4] bg-border/30" />
                      <div className="mt-3 mx-1 space-y-2">
                        <div className="h-4 bg-border/30 rounded w-3/4" />
                        <div className="h-3 bg-border/20 rounded w-1/2" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : featuredArtworks.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-hand text-2xl text-foreground/30">Works being curated — check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10">
              {featuredArtworks.map((artwork, i) => {
                const rotations = ["-rotate-[2deg]", "rotate-[1.5deg]", "-rotate-[1deg]", "rotate-[2.5deg]"];
                const tapeColors = [
                  "bg-[#F0C040]/70 border-[#F0C040]/40",
                  "bg-white/70 border-black/10",
                  "bg-[#E8317A]/20 border-[#E8317A]/20",
                  "bg-[#1A3FBB]/15 border-[#1A3FBB]/15",
                ];
                const tapePositions = ["left-1/2 -translate-x-1/2", "right-4", "left-6", "left-1/2 -translate-x-1/2"];
                return (
                  <motion.div
                    key={artwork.id}
                    initial={{ opacity: 0, scale: 0.93, y: 12 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.1 }}
                    className="relative group"
                  >
                    <Link href="/gallery" data-testid={`link-featured-${artwork.id}`} className="block">
                      <div className={`relative ${rotations[i]} group-hover:rotate-0 group-hover:scale-[1.02] transition-all duration-300`}>
                        {/* Tape strip */}
                        <div className={`absolute -top-3 ${tapePositions[i]} w-14 h-5 ${tapeColors[i]} border z-10 shadow-sm`} />
                        <div className="bg-card p-2 pb-10 shadow-lg border border-border/50 group-hover:shadow-xl transition-shadow duration-300">
                          {artwork.imageUrl ? (
                            <div className="relative w-full aspect-[3/4] overflow-hidden">
                              <LazyImage
                                src={artwork.imageUrl}
                                alt={artwork.title}
                                className="absolute inset-0 w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-500"
                              />
                            </div>
                          ) : (
                            <div className="w-full aspect-[3/4] bg-border/20" />
                          )}
                          <div className="mt-3 px-1">
                            <p className="font-hand text-xl text-foreground leading-tight">{artwork.title}</p>
                            {artwork.artistName && (
                              <p className="font-sans text-xs text-foreground/50 mt-0.5 tracking-wide">{artwork.artistName}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ─── MISSION / ABOUT ─── */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#1A3FBB]" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }} />
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#E8317A]/30 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="inline-block bg-[#FDFAF4] px-8 py-6 rotate-[-1deg] shadow-2xl mb-12 border border-[#D4C9B0]">
              <p className="font-hand text-4xl text-foreground">We believe every painting carries a story.</p>
              <svg viewBox="0 0 400 12" className="w-full mt-1" preserveAspectRatio="none">
                <path d="M0,6 Q50,0 100,6 T200,6 T300,6 T400,6" fill="none" stroke="#E8317A" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <p className="font-serif text-2xl text-white/90 leading-relaxed mb-8 max-w-2xl mx-auto">
              SoulMade started with one simple belief: that emerging artists deserve a platform that feels as human as their work.
            </p>
            <p className="font-sans text-white/70 text-lg leading-relaxed mb-12 max-w-xl mx-auto">
              No algorithms. No corporate aesthetics. Just original paintings, real artists, and the people who love what they make.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                href="/gallery"
                data-testid="button-explore-artworks"
                className="inline-flex items-center gap-2 bg-[#E8317A] text-white font-sans font-semibold px-8 py-4 hover:bg-[#F0C040] hover:text-foreground transition-colors shadow-lg"
              >
                Explore Artworks <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/upload"
                data-testid="button-join-as-artist"
                className="inline-flex items-center gap-2 border-2 border-white text-white font-sans font-semibold px-8 py-4 hover:bg-white hover:text-foreground transition-colors"
              >
                Submit Your Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
