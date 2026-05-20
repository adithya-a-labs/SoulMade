import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, CheckCircle, XCircle, Loader } from "lucide-react";
import { ArtworkCard } from "@/components/ui/ArtworkCard";
import { ArtistProfile } from "@/components/ui/ArtistProfile";
import { paintings, artists } from "@/data/mock";
import heroImg from "@assets/image_1779294054089.png";
import { supabase } from "@/lib/supabase";

const collections = [
  { name: "Impressionism", count: 42, color: "bg-[#F0C040]/30 border-[#F0C040]/50" },
  { name: "Abstract", count: 68, color: "bg-[#E8317A]/20 border-[#E8317A]/40" },
  { name: "Floral", count: 31, color: "bg-[#7A8C3E]/20 border-[#7A8C3E]/40" },
  { name: "Portraits", count: 27, color: "bg-[#1A3FBB]/20 border-[#1A3FBB]/40" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Home() {
  const [artworks, setArtworks] = useState<{ title: string }[] | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArtworks() {
      const { data, error } = await supabase.from("artworks").select("title");
      if (error) {
        console.error("[Supabase] artworks fetch error:", error);
        setFetchError(error.message);
      } else {
        console.log("[Supabase] artworks rows:", data);
        setArtworks(data);
      }
      setLoading(false);
    }
    fetchArtworks();
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center pt-12 pb-24 px-6">
        {/* Background paint-splash blobs */}
        <div className="absolute top-10 right-0 w-[480px] h-[480px] bg-[#1A3FBB]/10 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[360px] h-[360px] bg-[#E8317A]/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-[#F0C040]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Doodle stars */}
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
          {/* Left: Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            {/* Sticky note */}
            <motion.div
              variants={itemVariants}
              className="absolute -top-12 -left-4 bg-[#F0C040]/80 px-4 py-3 shadow-md font-hand text-lg rotate-[-4deg] border border-[#F0C040] z-10 hidden lg:block"
            >
              Discover emerging artists!
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="font-hand text-2xl text-[#E8317A] mb-3 tracking-wide"
            >
              — a hidden gallery
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-serif text-6xl lg:text-8xl font-black text-foreground leading-none mb-6"
            >
              Art made<br />
              with{" "}
              <span className="text-[#E8317A] squiggly-underline italic">soul.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-sans text-lg text-foreground/70 mb-10 max-w-md leading-relaxed"
            >
              Discover original paintings from emerging artists across India.
              Every piece tells a story. Every purchase supports a real creator.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-14">
              <Link
                href="/gallery"
                data-testid="button-explore-gallery"
                className="inline-flex items-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-8 py-4 text-base hover:bg-[#E8317A] transition-colors duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                Explore Gallery
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/artists"
                data-testid="button-meet-artists"
                className="inline-flex items-center gap-2 border-2 border-foreground text-foreground font-sans font-semibold px-8 py-4 text-base hover:bg-foreground hover:text-[#FDFAF4] transition-colors duration-200"
              >
                Meet the Artists
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="flex gap-10 border-t border-dashed border-border pt-8">
              {[
                { value: "120+", label: "Emerging Artists" },
                { value: "850+", label: "Original Paintings" },
                { value: "25+", label: "Countries" },
              ].map((stat) => (
                <div key={stat.label} className="text-center" data-testid={`stat-${stat.label.toLowerCase().replace(/\s/g, "-")}`}>
                  <div className="font-serif text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="font-sans text-xs text-foreground/60 mt-1 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Featured Artwork Collage */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            {/* Main artwork – tacked to board */}
            <div className="relative w-[340px] lg:w-[400px]">
              {/* Tape strip */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-white/50 border border-black/10 -rotate-3 z-20 shadow-sm backdrop-blur-sm" />
              <div className="bg-card p-4 pb-14 shadow-2xl border border-border rotate-[3deg] relative">
                <img
                  src={heroImg}
                  alt="Featured artwork"
                  className="w-full aspect-[3/4] object-cover object-center"
                />
                <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.08)] pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-hand text-xl text-foreground/80">Featured Collection</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-8 bg-[#1A3FBB] text-white font-sans text-xs font-semibold px-5 py-3 rotate-[8deg] shadow-lg uppercase tracking-wider">
                Support Young Artists
              </div>

              {/* Small doodle heart */}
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
            {paintings.map((painting, i) => (
              <ArtworkCard key={painting.id} artwork={painting} index={i} />
            ))}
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
        {/* Paint splash blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8317A]/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1A3FBB]/8 rounded-full blur-[80px] pointer-events-none" />

        {/* Decorative wavy line */}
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
            {artists.map((artist, i) => (
              <ArtistProfile key={artist.id} artist={artist} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── ARTIST SPOTLIGHT ─── */}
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
            {/* Left: Studio images collage */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px]"
            >
              {/* Main studio image */}
              <div className="absolute left-0 top-0 w-[75%] tape-top-center">
                <div className="bg-card p-3 pb-10 shadow-xl border border-border rotate-[-2deg]">
                  <img
                    src={artists[2].avatarUrl}
                    alt="Artist in studio"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
              {/* Artist portrait - polaroid */}
              <div className="absolute right-0 bottom-0 w-[45%]">
                <div className="bg-white p-2 pb-8 shadow-2xl border border-border/40 rotate-[4deg]">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-white/60 border border-black/5 rotate-[-1deg] z-20 shadow-sm" />
                  <img
                    src={artists[2].avatarUrl}
                    alt={artists[2].name}
                    className="w-full aspect-[3/4] object-cover grayscale-[15%]"
                  />
                </div>
              </div>
              {/* Sticky note */}
              <div className="absolute top-1/2 right-4 bg-[#F0C040]/90 px-3 py-2 shadow-md font-hand text-lg rotate-[6deg] border border-[#F0C040] z-20 w-32 text-center">
                Real stories.<br />Real studios.<br />Real people.
              </div>
              {/* Doodle */}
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
              {/* Blue doodle star */}
              <svg className="absolute -top-8 -right-4 w-10 h-10 text-[#1A3FBB]" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <path d="M25,5 L25,45 M5,25 L45,25" />
                <path d="M12,12 L38,38 M38,12 L12,38" />
              </svg>

              <div className="mb-3 flex items-center gap-3">
                <span className="font-sans text-xs uppercase tracking-widest text-foreground/50">Back to artists</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <h3 className="font-serif text-6xl font-bold text-foreground mb-2">{artists[2].name}</h3>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-[#E8317A]" />
                <span className="font-sans text-sm text-foreground/60">{artists[2].location}, India</span>
              </div>

              <p className="font-serif text-lg text-foreground/80 leading-relaxed mb-8 italic">
                "{artists[2].bio} She works in layers — building up texture with a palette knife, then pulling back with her fingertips. Each canvas takes weeks. She never uses references."
              </p>

              <blockquote className="border-l-4 border-[#E8317A] pl-6 mb-10">
                <p className="font-serif text-2xl font-semibold text-foreground leading-snug">
                  "I don't paint what I see. I paint what I can't stop feeling."
                </p>
              </blockquote>

              <div className="flex items-center gap-2 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F0C040] text-[#F0C040]" />
                ))}
                <span className="font-sans text-sm text-foreground/60 ml-2">47 artworks sold</span>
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

      {/* ─── COLLECTIONS ─── */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <span className="font-hand text-xl text-[#E8317A] block mb-1">explore by style</span>
              <h2 className="font-serif text-5xl font-bold text-foreground">Collections</h2>
            </div>
            <Link
              href="/gallery"
              data-testid="link-all-collections"
              className="hidden md:inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground border-b-2 border-foreground hover:text-[#E8317A] hover:border-[#E8317A] transition-colors pb-0.5"
            >
              View all collections <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {collections.map((col, i) => {
              const painting = paintings[i];
              return (
                <motion.div
                  key={col.name}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Link
                    href="/gallery"
                    data-testid={`link-collection-${col.name.toLowerCase()}`}
                    className="block group"
                  >
                    <div className={`relative overflow-hidden border ${col.color} group-hover:scale-[1.02] transition-transform duration-300`}>
                      {/* Tape */}
                      <div className={`absolute -top-3 ${i % 2 === 0 ? "left-4" : "right-4"} w-16 h-5 bg-white/50 border border-black/10 ${i % 2 === 0 ? "rotate-[-3deg]" : "rotate-[3deg]"} z-10 shadow-sm`} />
                      <div className="aspect-square bg-background/50 overflow-hidden">
                        <img
                          src={painting.imageUrl}
                          alt={col.name}
                          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                      </div>
                      <div className="p-4 bg-card/80">
                        <h3 className="font-serif text-xl font-bold text-foreground">{col.name}</h3>
                        <p className="font-sans text-sm text-foreground/60 mt-1">{col.count} artworks</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── MISSION / ABOUT ─── */}
      <section className="py-32 px-6 relative overflow-hidden">
        {/* Full width colored background with paint feel */}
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
            {/* Handwritten note card */}
            <div className="inline-block bg-[#FDFAF4] px-8 py-6 rotate-[-1deg] shadow-2xl mb-12 border border-[#D4C9B0]">
              <p className="font-hand text-4xl text-foreground">We believe every painting carries a story.</p>
              {/* Squiggly underline via svg */}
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
              <a
                href="#"
                data-testid="button-join-as-artist"
                className="inline-flex items-center gap-2 border-2 border-white text-white font-sans font-semibold px-8 py-4 hover:bg-white hover:text-foreground transition-colors"
              >
                Join as an Artist
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── SUPABASE CONNECTION TEST ─── */}
      <section
        data-testid="supabase-test-section"
        className="py-12 px-6 bg-[#FDFAF4] border-t-2 border-dashed border-border"
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-hand text-2xl text-foreground">Supabase connection test</span>
            <div className="h-px flex-1 bg-border" />
            {loading && <Loader className="w-4 h-4 text-foreground/40 animate-spin" />}
            {!loading && !fetchError && <CheckCircle className="w-5 h-5 text-[#7A8C3E]" />}
            {!loading && fetchError && <XCircle className="w-5 h-5 text-[#E8317A]" />}
          </div>

          {loading && (
            <p className="font-sans text-sm text-foreground/50 italic">Fetching from artworks table…</p>
          )}

          {!loading && fetchError && (
            <div
              data-testid="supabase-test-error"
              className="bg-[#E8317A]/10 border border-[#E8317A]/30 px-5 py-4 font-sans text-sm text-foreground/80"
            >
              <span className="font-semibold text-[#E8317A]">Error: </span>{fetchError}
            </div>
          )}

          {!loading && !fetchError && artworks && (
            <div data-testid="supabase-test-results">
              {artworks.length === 0 ? (
                <p className="font-sans text-sm text-foreground/50 italic">
                  Connected — artworks table is empty.
                </p>
              ) : (
                <ul className="space-y-2">
                  {artworks.map((row, i) => (
                    <li
                      key={i}
                      data-testid={`supabase-artwork-title-${i}`}
                      className="flex items-center gap-3 font-serif text-lg text-foreground"
                    >
                      <span className="font-hand text-[#E8317A] text-xl">{i + 1}.</span>
                      {row.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
