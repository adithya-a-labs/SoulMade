import { useState } from "react";
import { motion } from "framer-motion";
import { ArtworkCard } from "@/components/ui/ArtworkCard";
import { useArtworks } from "@/hooks/use-artworks";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const styles = ["All", "Impressionism", "Abstract", "Floral", "Portraits"];
const mediums = ["All", "Oil on Canvas", "Acrylic on Canvas", "Oil on Board", "Acrylic & Charcoal"];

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

export default function Gallery() {
  const [activeStyle, setActiveStyle] = useState("All");
  const [activeMedium, setActiveMedium] = useState("All");
  const { artworks, loading, error } = useArtworks();

  const filtered = artworks.filter((p) => {
    const styleMatch = activeStyle === "All" || p.style === activeStyle;
    const mediumMatch = activeMedium === "All" || p.medium === activeMedium;
    return styleMatch && mediumMatch;
  });

  const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString();
  const newArrivals = artworks.filter((p) => (p as any).created_at >= threeDaysAgo);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#E8317A]/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-[#1A3FBB]/10 rounded-full blur-[60px] pointer-events-none" />
        <motion.svg
          className="absolute top-10 left-10 w-12 h-12 text-[#F0C040] opacity-60"
          viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
          animate={{ rotate: [0, 12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M25,5 L25,45 M5,25 L45,25 M12,12 L38,38 M38,12 L12,38" />
        </motion.svg>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          >
            <span className="font-hand text-2xl text-[#E8317A] block mb-2">browse originals</span>
            <h1 className="font-serif text-6xl lg:text-7xl font-black text-foreground leading-none">
              The <span className="squiggly-underline italic">Gallery</span>
            </h1>
            <p className="font-sans text-lg text-foreground/60 mt-4 max-w-xl">
              Every painting here is an original. No prints, no reproductions. Just art made by human hands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 pb-8 sticky top-20 z-40 bg-background/90 backdrop-blur-md border-b border-dashed border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 py-4">
            <span className="font-sans text-xs uppercase tracking-widest text-foreground/50 self-center mr-2 hidden md:block">Style:</span>
            {styles.map((style) => (
              <motion.button
                key={style}
                data-testid={`filter-style-${style.toLowerCase().replace(/\s/g, "-")}`}
                onClick={() => setActiveStyle(style)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className={`font-sans text-sm font-medium px-5 py-2 border transition-all duration-200 ${
                  activeStyle === style
                    ? "bg-foreground text-[#FDFAF4] border-foreground"
                    : "bg-transparent text-foreground border-border hover:border-foreground"
                }`}
              >
                {style}
              </motion.button>
            ))}
            <div className="w-px h-8 bg-border self-center mx-2 hidden md:block" />
            <span className="font-sans text-xs uppercase tracking-widest text-foreground/50 self-center mr-2 hidden md:block">Medium:</span>
            {mediums.slice(0, 3).map((medium) => (
              <motion.button
                key={medium}
                data-testid={`filter-medium-${medium.toLowerCase().replace(/\s/g, "-")}`}
                onClick={() => setActiveMedium(medium)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className={`font-sans text-sm font-medium px-5 py-2 border transition-all duration-200 hidden md:block ${
                  activeMedium === medium
                    ? "bg-[#E8317A] text-white border-[#E8317A]"
                    : "bg-transparent text-foreground border-border hover:border-[#E8317A]"
                }`}
              >
                {medium}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {error && (
            <div className="text-center py-16">
              <p className="font-hand text-2xl text-[#E8317A]/70">Could not load artworks.</p>
              <p className="font-sans text-sm text-foreground/50 mt-2">{error}</p>
            </div>
          )}

          {!error && loading && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10">
              {Array.from({ length: 8 }).map((_, i) => <ArtworkSkeleton key={i} index={i} />)}
            </div>
          )}

          {!error && !loading && filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-32"
            >
              <p className="font-hand text-3xl text-foreground/40">
                {artworks.length === 0 ? "No artworks yet — check back soon." : "No paintings found..."}
              </p>
              {artworks.length > 0 && (
                <button
                  onClick={() => { setActiveStyle("All"); setActiveMedium("All"); }}
                  className="mt-6 font-sans text-sm text-[#E8317A] underline hover:no-underline transition-all"
                >
                  Clear filters
                </button>
              )}
            </motion.div>
          )}

          {!error && !loading && filtered.length > 0 && (
            <motion.div
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10"
              data-testid="gallery-grid"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06 } },
              }}
            >
              {filtered.map((artwork, i) => (
                <ArtworkCard key={artwork.id} artwork={artwork} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* New Arrivals */}
      {(loading || newArrivals.length > 0) && (
        <section className="py-20 px-6 bg-[#FDFAF4]">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="flex items-end justify-between mb-10"
            >
              <div>
                <span className="font-hand text-xl text-[#1A3FBB]">just landed</span>
                <h2 className="font-serif text-4xl font-bold text-foreground mt-1">New Arrivals</h2>
              </div>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => <ArtworkSkeleton key={i} index={i} />)
                : newArrivals.map((artwork, i) => (
                    <ArtworkCard key={artwork.id} artwork={artwork} index={i} />
                  ))
              }
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
