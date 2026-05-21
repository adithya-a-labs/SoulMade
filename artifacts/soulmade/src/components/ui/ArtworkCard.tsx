import { motion } from "framer-motion";
import { Link } from "wouter";
import { LazyImage } from "@/components/ui/LazyImage";

interface ArtworkCardProps {
  artwork: {
    id: string;
    title: string;
    medium?: string;
    artistName?: string;
    price?: string;
    style?: string;
    imageUrl: string;
    isNew?: boolean;
  };
  index: number;
}

const ROTATIONS = [
  "rotate-[-3deg]",
  "rotate-[-2deg]",
  "rotate-[-1deg]",
  "rotate-[1deg]",
  "rotate-[2deg]",
  "rotate-[3deg]",
];

const TAPE_COLORS = [
  "bg-yellow-200/60 border-yellow-300/30",
  "bg-pink-200/60 border-pink-300/30",
  "bg-blue-200/60 border-blue-300/30",
  "bg-white/60 border-white/30",
];

export function ArtworkCard({ artwork, index }: ArtworkCardProps) {
  const rotation = ROTATIONS[index % ROTATIONS.length];
  const tapeColor = TAPE_COLORS[index % TAPE_COLORS.length];

  return (
    /* Outer wrapper: always visible, slides up from y on mount with stagger delay */
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.42),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
      data-testid={`artwork-card-${artwork.id}`}
    >
      <Link href="/gallery" className="block">
        {/* Inner polaroid: handles hover lift */}
        <motion.div
          className={`bg-card p-4 pb-6 shadow-md border border-border/60 ${rotation} relative cursor-pointer`}
          whileHover={{
            rotate: 0,
            y: -8,
            scale: 1.025,
            boxShadow: "0 20px 40px -12px rgba(0,0,0,0.18)",
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Tape corners */}
          <div
            className={`absolute -top-3 -right-3 w-16 h-5 rotate-12 z-20 shadow-sm border ${tapeColor}`}
          />
          <div
            className={`absolute -bottom-3 -left-3 w-14 h-5 -rotate-12 z-20 shadow-sm border ${tapeColor}`}
          />

          {artwork.isNew && (
            <div className="absolute -top-4 -left-4 z-30 font-hand text-xl bg-primary text-white px-3 py-1 rotate-[-10deg] shadow-lg rounded-sm border border-black/10">
              New!
            </div>
          )}

          {/* Image */}
          <div className="overflow-hidden mb-4 relative aspect-[3/4] bg-muted">
            {artwork.imageUrl ? (
              <LazyImage
                src={artwork.imageUrl}
                alt={artwork.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-out"
              />
            ) : (
              <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-border/20">
                <span className="font-hand text-foreground/30 text-sm">No image</span>
              </div>
            )}
            <div className="absolute inset-0 shadow-[inset_0_0_15px_rgba(0,0,0,0.1)] pointer-events-none" />
          </div>

          {/* Text */}
          <div className="flex flex-col items-center text-center px-2">
            <h3 className="font-serif text-xl font-bold text-foreground mb-1 leading-tight group-hover:text-[#1A3FBB] transition-colors duration-300">
              {artwork.title}
            </h3>
            {artwork.artistName && (
              <p className="font-sans text-xs text-foreground/60 mb-3 tracking-widest uppercase">
                {artwork.artistName}
              </p>
            )}
            <div className="w-8 h-px bg-border mb-3 group-hover:w-16 group-hover:bg-[#E8317A]/40 transition-all duration-300" />
            <div className="flex justify-between items-center w-full mt-2">
              <span className="font-sans text-sm italic text-foreground/70">
                {artwork.medium}
              </span>
              {artwork.price && (
                <span
                  className="font-hand text-2xl font-bold text-primary"
                  data-testid={`artwork-price-${artwork.id}`}
                >
                  {artwork.price}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
