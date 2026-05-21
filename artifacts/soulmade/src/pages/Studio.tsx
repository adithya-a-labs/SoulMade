import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Upload, Clock, LogOut, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

export default function Studio() {
  const [, navigate] = useLocation();
  const { user, artist, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !user) navigate("/login");
  }, [user, loading, navigate]);

  async function handleSignOut() {
    await signOut();
    navigate("/");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#E8317A] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user || !artist) return null;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#E8317A]/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#1A3FBB]/8 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-start justify-between mb-12">
            <div>
              <span className="font-hand text-2xl text-[#E8317A] block mb-1">your studio.</span>
              <h1 className="font-serif text-5xl lg:text-6xl font-black text-foreground leading-none">
                {artist.name}.
              </h1>
              <p className="font-sans text-sm text-foreground/50 mt-2">{user.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 font-sans text-sm text-foreground/40 hover:text-[#E8317A] transition-colors mt-2"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </div>

          {artist.approved ? (
            <ApprovedState />
          ) : (
            <PendingState />
          )}
        </motion.div>
      </div>
    </div>
  );
}

function PendingState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
    >
      <div className="relative bg-[#F0C040]/20 border border-[#F0C040]/50 p-8 rotate-[-0.5deg] shadow-sm">
        <div className="absolute -top-3 left-8 w-20 h-5 bg-[#F0C040]/60 border border-[#F0C040]/30 -rotate-1 shadow-sm" />
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[#F0C040]/40 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Clock className="w-5 h-5 text-foreground/60" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
              Your application is under review.
            </h2>
            <p className="font-sans text-sm text-foreground/65 leading-relaxed max-w-md">
              The SoulMade team reviews each artist personally. We'll be in touch once your profile is approved. This usually takes a short while.
            </p>
            <p className="font-sans text-xs text-foreground/40 mt-4 italic">
              Made with patience. Worth the wait.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-6">
        <Link
          href="/gallery"
          className="font-sans text-sm text-foreground/50 hover:text-foreground transition-colors flex items-center gap-1.5 group"
        >
          Explore the gallery
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <Link
          href="/artists"
          className="font-sans text-sm text-foreground/50 hover:text-foreground transition-colors"
        >
          Meet other artists
        </Link>
      </div>
    </motion.div>
  );
}

function ApprovedState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="space-y-6"
    >
      <div className="inline-block bg-[#7A8C3E]/15 border border-[#7A8C3E]/30 px-5 py-2">
        <p className="font-sans text-sm font-semibold text-[#7A8C3E] tracking-wide uppercase text-xs">
          ✓ Approved Artist
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/upload"
          className="group relative bg-card p-6 pb-8 border border-border/60 shadow-md hover:shadow-xl transition-shadow block rotate-[-0.5deg] hover:rotate-0"
        >
          <div className="absolute -top-2 left-6 w-12 h-4 bg-[#E8317A]/40 border border-[#E8317A]/20 shadow-sm -rotate-1" />
          <div className="w-12 h-12 rounded-full bg-[#E8317A]/10 flex items-center justify-center mb-4 group-hover:bg-[#E8317A]/20 transition-colors">
            <Upload className="w-5 h-5 text-[#E8317A]" />
          </div>
          <h3 className="font-serif text-xl font-bold text-foreground mb-1 group-hover:text-[#E8317A] transition-colors">
            Upload artwork
          </h3>
          <p className="font-sans text-sm text-foreground/55">
            Share a new painting with the world.
          </p>
        </Link>

        <Link
          href="/gallery"
          className="group relative bg-card p-6 pb-8 border border-border/60 shadow-md hover:shadow-xl transition-shadow block rotate-[0.5deg] hover:rotate-0"
        >
          <div className="absolute -top-2 right-6 w-14 h-4 bg-[#1A3FBB]/30 border border-[#1A3FBB]/15 shadow-sm rotate-1" />
          <div className="w-12 h-12 rounded-full bg-[#1A3FBB]/10 flex items-center justify-center mb-4 group-hover:bg-[#1A3FBB]/20 transition-colors">
            <ArrowRight className="w-5 h-5 text-[#1A3FBB]" />
          </div>
          <h3 className="font-serif text-xl font-bold text-foreground mb-1 group-hover:text-[#1A3FBB] transition-colors">
            View gallery
          </h3>
          <p className="font-sans text-sm text-foreground/55">
            See all artworks on SoulMade.
          </p>
        </Link>
      </div>

      <div className="pt-2">
        <p className="font-serif text-base italic text-foreground/40">
          Made slowly. Shared honestly.
        </p>
      </div>
    </motion.div>
  );
}
