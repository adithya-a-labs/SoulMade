import React from 'react';

export function StudioJournal() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400;1,600&family=DM+Sans:ital,wght@0,400;0,500;1,400&family=Kalam:wght@300;400&display=swap');

        .bg-ruled {
          background-color: #F5F0E8;
          background-image: repeating-linear-gradient(transparent, transparent 31px, rgba(26, 26, 26, 0.05) 31px, rgba(26, 26, 26, 0.05) 32px);
          background-position: 0 10px;
        }
        
        .bg-watercolor {
          background-color: #F5F0E8;
          background-image: radial-gradient(circle at 50% 50%, rgba(212, 113, 74, 0.05) 0%, transparent 60%),
                            radial-gradient(circle at 80% 20%, rgba(122, 140, 62, 0.05) 0%, transparent 50%);
        }
        
        .font-serif-cormorant {
          font-family: 'Cormorant Garamond', serif;
        }
        
        .font-sans-dm {
          font-family: 'DM Sans', sans-serif;
        }
        
        .font-handwriting {
          font-family: 'Kalam', cursive;
        }

        .text-ink { color: #1A1A1A; }
        .text-terracotta { color: #D4714A; }
        .text-olive { color: #7A8C3E; }
        
        .border-ink { border-color: #1A1A1A; }
        .bg-ink { background-color: #1A1A1A; }

        .brush-divider {
          width: 100%;
          height: 12px;
          background-image: url("data:image/svg+xml,%3Csvg preserveAspectRatio='none' viewBox='0 0 100 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 6Q 25 2 50 6T 100 6' stroke='%23D4714A' stroke-width='2' stroke-linecap='round' stroke-opacity='0.4'/%3E%3C/svg%3E");
          background-size: 100% 100%;
          background-repeat: no-repeat;
        }
      `}</style>

      <div className="min-h-screen bg-ruled text-ink font-sans-dm overflow-hidden selection:bg-[#D4714A] selection:text-white pb-24">
        {/* Navigation / Header */}
        <header className="px-6 md:px-12 py-8 flex justify-between items-center relative z-10">
          <div className="font-serif-cormorant text-2xl font-semibold tracking-wide">SoulMade.</div>
          <nav className="hidden md:flex gap-8 items-center text-sm font-medium tracking-wide uppercase">
            <a href="#" className="hover:text-terracotta transition-colors">Gallery</a>
            <a href="#" className="hover:text-terracotta transition-colors">Artists</a>
            <a href="#" className="hover:text-terracotta transition-colors">Journal</a>
            <a href="#" className="border-b border-ink pb-0.5 hover:border-terracotta hover:text-terracotta transition-colors">Sign In</a>
          </nav>
        </header>

        {/* Page Number Detail */}
        <div className="absolute top-12 right-6 font-handwriting text-sm opacity-50 rotate-3">p. 01</div>

        {/* Hero Section */}
        <section className="relative px-6 md:px-12 pt-16 pb-32 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="md:col-span-5 relative z-10">
              <span className="font-handwriting text-terracotta text-lg -rotate-2 inline-block mb-6 relative">
                <svg className="absolute -left-4 -top-2 w-4 h-4 text-terracotta opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 22l20 0L12 2z"/></svg>
                A curated gallery of original Indian paintings
              </span>
              <h1 className="font-serif-cormorant text-6xl md:text-7xl leading-[1.1] mb-8">
                <span className="font-light italic block">Art that</span>
                <span className="font-semibold block ml-8">lives with you.</span>
              </h1>
              <p className="text-lg leading-relaxed mb-10 max-w-md opacity-80">
                Every work is an original. Every artist is a real person. We believe in art made slowly, by hand.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <button className="text-lg font-serif-cormorant font-semibold border-b border-ink pb-1 hover:text-terracotta hover:border-terracotta transition-all flex items-center gap-2 group">
                  Explore the Gallery
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </button>
                <a href="#" className="font-serif-cormorant italic text-lg opacity-60 hover:opacity-100 hover:text-olive transition-colors underline decoration-1 underline-offset-4">
                  Read artist stories
                </a>
              </div>
            </div>

            {/* Right Side - Sketchbook Spread */}
            <div className="md:col-span-7 relative min-h-[500px] mt-12 md:mt-0">
              {/* Botanical Sketch SVG */}
              <svg className="absolute top-0 right-10 w-24 h-24 text-olive opacity-40 rotate-12" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
                <path d="M50 90 Q 50 40 50 10 M50 60 Q 30 50 20 20 M50 70 Q 70 50 80 30 M30 75 Q 40 65 50 60" />
                <circle cx="20" cy="20" r="2" fill="currentColor"/>
                <circle cx="80" cy="30" r="2" fill="currentColor"/>
                <circle cx="50" cy="10" r="2" fill="currentColor"/>
              </svg>

              {/* Artwork Placeholder 1 */}
              <div className="absolute top-10 left-10 w-64 md:w-80 aspect-[3/4] bg-[#FDFBF7] shadow-xl p-4 -rotate-3 transition-transform hover:-rotate-1 z-10">
                <div className="w-full h-full bg-[#E8E1D5] flex items-center justify-center">
                  <span className="font-serif-cormorant italic text-ink/30">Artwork 1</span>
                </div>
                <div className="mt-3 text-center">
                  <p className="font-handwriting text-sm text-ink/70">"Monsoon Memories"</p>
                  <p className="text-[10px] uppercase tracking-widest text-ink/50 mt-1">oil on canvas, 2024</p>
                </div>
              </div>

              {/* Artwork Placeholder 2 */}
              <div className="absolute top-32 right-0 w-56 md:w-72 aspect-square bg-[#FDFBF7] shadow-2xl p-4 rotate-6 transition-transform hover:rotate-3 z-20">
                <div className="w-full h-full bg-[#DCD5C9] flex items-center justify-center">
                  <span className="font-serif-cormorant italic text-ink/30">Artwork 2</span>
                </div>
                <div className="mt-3 text-center">
                  <p className="font-handwriting text-sm text-ink/70">"Terracotta Sun"</p>
                  <p className="text-[10px] uppercase tracking-widest text-ink/50 mt-1">mixed media, 2023</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="brush-divider opacity-60"></div>
        </div>

        {/* Featured Works Section */}
        <section className="px-6 md:px-12 py-20 relative bg-watercolor">
          <div className="absolute top-1/2 left-4 font-handwriting text-sm opacity-50 -rotate-90 origin-left">p. 02 - Gallery</div>
          
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 md:pl-24">
              <h2 className="text-sm font-semibold tracking-[0.2em] uppercase mb-4">Recent Works</h2>
              <span className="font-handwriting text-olive text-xl rotate-2 inline-block">
                from the studios of our artists...
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-12 md:gap-8 items-center justify-items-center">
              {/* Card 1 */}
              <div className="w-full max-w-sm bg-[#FDFBF7] p-6 shadow-lg -rotate-2 transform transition hover:scale-105">
                <div className="aspect-[4/5] bg-[#E2DACB] mb-4 flex items-center justify-center">
                  <span className="font-serif-cormorant italic text-ink/30">Placeholder</span>
                </div>
                <p className="font-serif-cormorant font-semibold text-lg">Morning Light</p>
                <p className="font-handwriting text-sm text-terracotta mt-1">by Ananya Sharma</p>
              </div>

              {/* Card 2 */}
              <div className="w-full max-w-sm bg-[#FDFBF7] p-6 shadow-xl rotate-1 transform transition hover:scale-105 md:-translate-y-8">
                <div className="aspect-square bg-[#D5CFC1] mb-4 flex items-center justify-center">
                  <span className="font-serif-cormorant italic text-ink/30">Placeholder</span>
                </div>
                <p className="font-serif-cormorant font-semibold text-lg">Urban Stillness</p>
                <p className="font-handwriting text-sm text-terracotta mt-1">by Rahul Varma</p>
              </div>

              {/* Card 3 */}
              <div className="w-full max-w-sm bg-[#FDFBF7] p-6 shadow-md rotate-3 transform transition hover:scale-105">
                <div className="aspect-[3/4] bg-[#E8E1D5] mb-4 flex items-center justify-center">
                  <span className="font-serif-cormorant italic text-ink/30">Placeholder</span>
                </div>
                <p className="font-serif-cormorant font-semibold text-lg">Valley Whisper</p>
                <p className="font-handwriting text-sm text-terracotta mt-1">by Priya Das</p>
              </div>
            </div>
          </div>
        </section>

        {/* Artist Spotlight */}
        <section className="px-6 md:px-12 py-24 max-w-6xl mx-auto border-t border-ink/10 mt-12 relative">
           <div className="absolute right-12 top-24 font-handwriting text-sm opacity-50 rotate-6">Artist Note</div>
           
           <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="flex flex-col items-center">
                <div className="w-64 h-64 rounded-full bg-[#DCD5C9] overflow-hidden flex items-center justify-center shadow-inner relative">
                  <div className="absolute inset-0 bg-ink/5 mix-blend-multiply"></div>
                  <span className="font-serif-cormorant italic text-ink/30 text-xl">Portrait</span>
                </div>
                <div className="mt-6 text-center">
                  <span className="font-handwriting text-2xl block mb-1">Meera Joshi</span>
                  <span className="text-xs uppercase tracking-widest opacity-60">Mumbai, India</span>
                </div>
             </div>

             <div className="relative">
                <svg className="absolute -left-8 -top-8 w-16 h-16 text-terracotta opacity-20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <blockquote className="font-serif-cormorant text-4xl italic leading-tight mb-8 relative z-10">
                  "I don't paint subjects. I paint the quiet moments between breaths, when the world holds still."
                </blockquote>
                <p className="text-lg opacity-80 mb-8 leading-relaxed">
                  Working primarily in oils and natural pigments, Meera creates large-scale atmospheric pieces that explore memory and landscape. Her studio in the bustling heart of Mumbai serves as a sanctuary where time moves at a different pace.
                </p>
                <button className="font-serif-cormorant font-semibold border-b border-ink/30 pb-1 hover:border-ink transition-colors flex items-center gap-2 group">
                  View full profile
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </button>
             </div>
           </div>
        </section>

      </div>
    </>
  );
}
