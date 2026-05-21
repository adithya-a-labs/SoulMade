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

export function ArtworkCard({ artwork, index }: ArtworkCardProps) {
  const rotations = ["rotate-[-3deg]", "rotate-[-2deg]", "rotate-[-1deg]", "rotate-[1deg]", "rotate-[2deg]", "rotate-[3deg]"];
  const randomRotation = rotations[index % rotations.length];

  const tapeColors = [
    "bg-yellow-200/60 border-yellow-300/30",
    "bg-pink-200/60 border-pink-300/30",
    "bg-blue-200/60 border-blue-300/30",
    "bg-white/60 border-white/30",
  ];
  const tapeColor = tapeColors[index % tapeColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.5) }}
      className="group relative"
      data-testid={`artwork-card-${artwork.id}`}
    >
      <Link href="/gallery" className="block">
        <div className={`bg-card p-4 pb-6 shadow-md border border-border/60 ${randomRotation} hover:rotate-0 transition-transform duration-300 relative`}>

          {/* Tape corners */}
          <div className="absolute -top-3 -right-3 w-16 h-5 rotate-12 z-20 shadow-sm backdrop-blur-sm transform transition-transform group-hover:rotate-6">
            <div className={`w-full h-full ${tapeColor}`} />
          </div>
          <div className="absolute -bottom-3 -left-3 w-14 h-5 -rotate-12 z-20 shadow-sm backdrop-blur-sm transform transition-transform group-hover:-rotate-6">
            <div className={`w-full h-full ${tapeColor}`} />
          </div>

          {/* New badge */}
          {artwork.isNew && (
            <div className="absolute -top-4 -left-4 z-30 font-hand text-xl bg-primary text-white px-3 py-1 rotate-[-10deg] shadow-lg rounded-sm border border-black/10">
              New!
            </div>
          )}

          <div className="overflow-hidden mb-4 relative aspect-[3/4] bg-muted">
            {artwork.imageUrl ? (
              <LazyImage
                src={artwork.imageUrl}
                alt={artwork.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-border/20">
                <span className="font-hand text-foreground/30 text-sm">No image</span>
              </div>
            )}
            <div className="absolute inset-0 shadow-[inset_0_0_15px_rgba(0,0,0,0.1)] pointer-events-none" />
          </div>

          <div className="flex flex-col items-center text-center px-2">
            <h3 className="font-serif text-xl font-bold text-foreground mb-1 leading-tight group-hover:text-secondary transition-colors">
              {artwork.title}
            </h3>
            {artwork.artistName && (
              <p className="font-sans text-xs text-foreground/60 mb-3 tracking-widest uppercase">
                {artwork.artistName}
              </p>
            )}

            <div className="w-8 h-px bg-border mb-3" />

            <div className="flex justify-between items-center w-full mt-2">
              <span className="font-sans text-sm italic text-foreground/70">
                {artwork.medium}
              </span>
              {artwork.price && (
                <span className="font-hand text-2xl font-bold text-primary" data-testid={`artwork-price-${artwork.id}`}>
                  {artwork.price}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
