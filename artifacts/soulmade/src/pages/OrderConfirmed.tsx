import { motion } from "framer-motion";
import { Link, useSearch } from "wouter";
import { ArrowRight, Heart, Package, Mail } from "lucide-react";

function parseQuery(search: string): Record<string, string> {
  const q = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const result: Record<string, string> = {};
  q.forEach((v, k) => { result[k] = v; });
  return result;
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

export default function OrderConfirmed() {
  const search = useSearch();
  const params = parseQuery(search);
  const ref = params.ref ?? "SM-XXXXXX";
  const artworkTitle = params.artworkTitle ? decodeURIComponent(params.artworkTitle) : "Your artwork";
  const buyer = params.buyer ? decodeURIComponent(params.buyer) : "";

  return (
    <div className="min-h-screen bg-foreground flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Decorative accents */}
      <div className="absolute top-16 right-16 opacity-15">
        <svg className="w-16 h-16 text-[#F0C040]" viewBox="0 0 50 50" fill="currentColor">
          <path d="M25,2 L31,18 L48,18 L35,29 L39,46 L25,36 L11,46 L15,29 L2,18 L19,18 Z" />
        </svg>
      </div>
      <div className="absolute bottom-20 left-12 opacity-15">
        <svg className="w-12 h-12 text-[#E8317A]" viewBox="0 0 50 50" fill="currentColor">
          <path d="M25,42 C25,42 5,28 5,16 C5,9 10,5 17,5 C21,5 24,8 25,9 C26,8 29,5 33,5 C40,5 45,9 45,16 C45,28 25,42 25,42 Z" />
        </svg>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="max-w-lg w-full text-center relative z-10"
      >
        {/* Heart */}
        <motion.div variants={item} className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 border-2 border-[#E8317A]/40 rounded-full">
            <Heart className="w-7 h-7 text-[#E8317A] fill-[#E8317A]" />
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div variants={item}>
          <p className="font-hand text-xl text-[#E8317A] mb-2">it's official</p>
          <h1 className="font-serif text-5xl lg:text-6xl font-black text-[#FDFAF4] leading-tight mb-3">
            Your artwork<br />is going home.
          </h1>
          {buyer && (
            <p className="font-hand text-2xl text-white/40 mb-2">to {buyer}</p>
          )}
        </motion.div>

        {/* Divider */}
        <motion.div variants={item} className="h-px bg-white/10 my-8" />

        {/* Acquired artwork */}
        <motion.div
          variants={item}
          className="bg-white/5 border border-white/10 px-6 py-5 mb-6 -rotate-[0.5deg]"
        >
          <p className="font-sans text-xs uppercase tracking-widest text-white/30 mb-1">Acquired</p>
          <p className="font-serif text-xl text-[#FDFAF4] font-bold italic">"{artworkTitle}"</p>
        </motion.div>

        {/* Order reference */}
        <motion.div variants={item} className="mb-8">
          <p className="font-sans text-xs uppercase tracking-widest text-white/30 mb-2">Order Reference</p>
          <p className="font-hand text-2xl text-[#F0C040]">{ref}</p>
          <p className="font-sans text-xs text-white/20 mt-1">Save this — you'll need it for tracking.</p>
        </motion.div>

        {/* What happens next */}
        <motion.div variants={item} className="text-left space-y-4 mb-10">
          <p className="font-sans text-xs uppercase tracking-widest text-white/30 text-center mb-4">What happens next</p>
          {[
            { Icon: Mail, title: "Confirmation email", detail: "You'll receive an order confirmation within minutes." },
            { Icon: Package, title: "Packed with care", detail: "The artist personally wraps and ships your piece." },
            { Icon: Heart, title: "Arrives at your door", detail: "Delivered within 5–7 working days, safely and with love." },
          ].map(({ Icon, title, detail }) => (
            <div key={title} className="flex gap-4">
              <div className="flex-shrink-0 mt-0.5 text-[#E8317A]/60">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="font-sans text-sm font-semibold text-white/70">{title}</p>
                <p className="font-sans text-xs text-white/35 leading-relaxed">{detail}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/gallery"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#E8317A] text-white font-sans font-semibold px-8 py-4 hover:bg-[#F0C040] hover:text-foreground transition-colors duration-200"
          >
            Explore More Works
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="flex-1 inline-flex items-center justify-center gap-2 border border-white/20 text-white/60 font-sans font-semibold px-8 py-4 hover:border-white/40 hover:text-white transition-colors duration-200"
          >
            Back to Home
          </Link>
        </motion.div>

        <motion.p variants={item} className="font-hand text-base text-white/20 mt-8">
          Thank you for believing in art made with soul.
        </motion.p>
      </motion.div>
    </div>
  );
}
