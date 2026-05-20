import { useState } from "react";
import { Link } from "wouter";
import { SiInstagram, SiX } from "react-icons/si";
import { ArtistApplicationModal } from "@/components/ui/ArtistApplicationModal";

export function Footer() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <ArtistApplicationModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <footer className="bg-[#2D2D2D] text-[#FDFAF4] relative overflow-hidden pt-20 pb-10">
        <div className="absolute top-0 left-0 w-full h-4 bg-repeat-x opacity-20" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 10%22 preserveAspectRatio=%22none%22%3E%3Cpath d=%22M0,5 Q10,0 20,5 T40,5 T60,5 T80,5 T100,5%22 fill=%22none%22 stroke=%22%23FDFAF4%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E')", backgroundSize: "40px 10px" }} />

        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl blob-primary" />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl blob-primary" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-4xl font-bold tracking-tight inline-block mb-4">
              <span className="text-white">Soul</span>
              <span className="text-primary">Made</span>
              <span className="text-primary">.</span>
            </Link>
            <p className="font-sans text-[#FDFAF4]/70 max-w-md leading-relaxed mb-6">
              A hidden corner of the internet for discovering emerging painters. Real art, real stories, no algorithms. Just the beauty of a brush meeting canvas.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors hover:rotate-12 transform">
                <SiInstagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors hover:-rotate-12 transform">
                <SiX className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Explore links */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6 text-white squiggly-underline inline-block pb-1">Explore</h4>
            <ul className="space-y-3 font-sans text-[#FDFAF4]/70">
              <li><Link href="/gallery" className="hover:text-primary hover:translate-x-2 transform inline-block transition-all">All Artworks</Link></li>
              <li><Link href="/artists" className="hover:text-primary hover:translate-x-2 transform inline-block transition-all">Our Artists</Link></li>
              <li><Link href="/gallery" className="hover:text-primary hover:translate-x-2 transform inline-block transition-all">New Arrivals</Link></li>
              <li><Link href="/gallery" className="hover:text-primary hover:translate-x-2 transform inline-block transition-all">Collections</Link></li>
            </ul>
          </div>

          {/* Community links */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6 text-white squiggly-underline inline-block pb-1">Community</h4>
            <ul className="space-y-3 font-sans text-[#FDFAF4]/70">
              <li><a href="#" className="hover:text-tertiary hover:translate-x-2 transform inline-block transition-all">About Us</a></li>
              <li>
                <button
                  onClick={() => setModalOpen(true)}
                  className="hover:text-tertiary hover:translate-x-2 transform inline-block transition-all text-left"
                >
                  Join as an Artist
                </button>
              </li>
              <li><a href="#" className="hover:text-tertiary hover:translate-x-2 transform inline-block transition-all">Journal</a></li>
              <li><a href="#" className="hover:text-tertiary hover:translate-x-2 transform inline-block transition-all">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center relative z-10">
          <p className="font-sans text-sm text-[#FDFAF4]/50 mb-4 md:mb-0">
            © {new Date().getFullYear()} SoulMade. Art made with soul.
          </p>
          <div className="font-hand text-xl text-primary transform rotate-[-2deg]">
            Support living artists!
          </div>
        </div>
      </footer>
    </>
  );
}
