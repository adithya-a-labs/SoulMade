import { motion } from "framer-motion";
import { User } from "lucide-react";
import { LazyImage } from "@/components/ui/LazyImage";

interface ArtistProfileProps {
  artist: {
    id: string;
    name: string;
    bio: string | null;
    instagram: string | null;
    profile_image: string | null;
  };
  index: number;
}

export function ArtistProfile({ artist, index }: ArtistProfileProps) {
  const isEven = index % 2 === 0;
  const baseRotation = isEven ? -2 : 2;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 16 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.12, 0.5),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative group"
    >
      <motion.div
        className="polaroid flex flex-col relative"
        initial={{ rotate: baseRotation }}
        whileHover={{
          rotate: 0,
          y: -10,
          scale: 1.03,
          boxShadow: "0 24px 48px -12px rgba(0,0,0,0.2)",
          zIndex: 10,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotate: baseRotation }}
      >
        {/* Tape */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-[#F5F0E8]/80 border border-black/5 -rotate-2 z-20 shadow-sm" />

        <div className="aspect-square w-full bg-muted overflow-hidden mb-4 relative">
          {artist.profile_image ? (
            <LazyImage
              src={artist.profile_image}
              alt={artist.name}
              className="absolute inset-0 w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-600 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-border/20">
              <User className="w-10 h-10 text-foreground/20" />
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-hand text-3xl font-bold text-foreground mb-1 transition-colors duration-300 group-hover:text-[#E8317A]">
              {artist.name}
            </h3>
            {artist.instagram && (
              <p className="font-sans text-xs text-foreground/50 mb-3 tracking-wide">
                {artist.instagram}
              </p>
            )}
          </div>
          {artist.bio && (
            <p className="font-serif text-sm text-foreground/80 italic leading-relaxed">
              "{artist.bio}"
            </p>
          )}
        </div>
      </motion.div>

      {/* Decorative doodles */}
      {index === 0 && (
        <svg
          className="absolute -bottom-8 -right-8 w-16 h-16 text-primary -rotate-12 z-20 opacity-70 pointer-events-none"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        >
          <path d="M20,50 Q40,10 60,50 T90,30" />
          <circle cx="90" cy="30" r="5" fill="currentColor" />
        </svg>
      )}
      {index === 3 && (
        <svg
          className="absolute -top-6 -left-6 w-12 h-12 text-tertiary rotate-45 z-20 opacity-70 pointer-events-none"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <path d="M50,10 L50,90 M10,50 L90,50 M25,25 L75,75 M25,75 L75,25" />
        </svg>
      )}
    </motion.div>
  );
}
