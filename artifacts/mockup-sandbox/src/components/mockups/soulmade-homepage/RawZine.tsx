import React from "react";

export function RawZine() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Playfair+Display:ital,wght@0,700;1,700&family=Kalam:wght@400;700&display=swap');
        
        .font-courier { font-family: 'Courier Prime', monospace; }
        .font-playfair { font-family: 'Playfair Display', serif; }
        .font-kalam { font-family: 'Kalam', cursive; }
        
        .bg-zine { background-color: #F5F0E8; }
        .bg-pink { background-color: #E8317A; }
        .bg-cobalt { background-color: #1A3FBB; }
        .bg-mustard { background-color: #F0C040; }
        
        .text-pink { color: #E8317A; }
        .text-cobalt { color: #1A3FBB; }
        .text-mustard { color: #F0C040; }
        
        .shadow-hard { box-shadow: 4px 4px 0px 0px rgba(0,0,0,1); }
        .shadow-hard-hover:hover { box-shadow: 2px 2px 0px 0px rgba(0,0,0,1); transform: translate(2px, 2px); }
        
        .torn-edge {
          clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 98% 95%, 95% 100%, 92% 92%, 89% 100%, 86% 94%, 82% 100%, 78% 90%, 75% 100%, 72% 95%, 68% 100%, 65% 91%, 62% 100%, 58% 95%, 55% 100%, 52% 90%, 48% 100%, 45% 93%, 42% 100%, 38% 96%, 35% 100%, 32% 92%, 28% 100%, 25% 94%, 22% 100%, 18% 90%, 15% 100%, 12% 95%, 8% 100%, 5% 91%, 2% 100%, 0% 95%);
        }
        
        .grain-bg {
          position: relative;
        }
        .grain-bg::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          opacity: 0.4;
          pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          z-index: 50;
        }
      `}</style>

      <div className="min-h-screen bg-zine text-black font-courier grain-bg overflow-hidden relative selection:bg-pink selection:text-white">
        
        {/* Navigation / Header */}
        <header className="p-6 flex justify-between items-center border-b-4 border-black relative z-10">
          <div className="font-playfair font-bold text-3xl tracking-tighter uppercase transform -rotate-2">
            SoulMade<span className="text-pink">.</span>
          </div>
          <nav className="hidden md:flex gap-6 font-bold text-lg">
            <a href="#" className="hover:text-cobalt hover:underline decoration-4 underline-offset-4 decoration-pink transform hover:-rotate-2 transition-transform">Artists</a>
            <a href="#" className="hover:text-cobalt hover:underline decoration-4 underline-offset-4 decoration-mustard transform hover:rotate-2 transition-transform">Gallery</a>
            <a href="#" className="hover:text-cobalt hover:underline decoration-4 underline-offset-4 decoration-pink transform hover:-rotate-1 transition-transform">Manifesto</a>
          </nav>
          <button className="border-4 border-black px-4 py-2 font-bold uppercase shadow-hard shadow-hard-hover bg-mustard transition-all">
            Join Rebellion
          </button>
        </header>

        {/* Hero Section */}
        <section className="relative px-6 py-12 md:py-24 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 z-10">
          <div className="w-full md:w-3/5 space-y-8 relative z-20">
            <div className="inline-block border-2 border-black px-3 py-1 bg-black text-white font-bold tracking-widest uppercase text-sm transform -rotate-3 mb-4 shadow-hard">
              Indie Art Market
            </div>
            
            <h1 className="font-playfair text-6xl md:text-8xl lg:text-9xl font-bold leading-none tracking-tight">
              Art made with <span className="relative inline-block">soul<span className="text-pink">.</span>
                <svg className="absolute w-full h-8 -bottom-4 left-0 text-mustard" viewBox="0 0 200 20" preserveAspectRatio="none">
                  <path d="M0,10 Q50,20 100,10 T200,10" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            
            <p className="text-xl md:text-3xl font-bold max-w-2xl leading-snug border-l-8 border-pink pl-6 py-2 bg-white/50 mix-blend-multiply">
              Original paintings. No prints. No algorithms. Just art made by human hands across India.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-4">
              <button className="border-4 border-black bg-pink text-white px-8 py-4 font-bold text-xl uppercase shadow-hard shadow-hard-hover transition-all transform hover:-rotate-1">
                Browse Originals
              </button>
              <button className="border-4 border-black bg-white px-8 py-4 font-bold text-xl uppercase shadow-hard shadow-hard-hover transition-all transform hover:rotate-1">
                Meet the Artists
              </button>
            </div>
            
            {/* Decorative arrow */}
            <svg className="absolute -bottom-16 right-10 w-24 h-24 text-cobalt transform rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </div>
          
          <div className="w-full md:w-2/5 relative mt-12 md:mt-0">
            {/* Polaroid frame */}
            <div className="bg-white p-4 pb-16 border-4 border-black shadow-hard transform rotate-3 relative z-10 transition-transform hover:rotate-1 duration-300">
              {/* Tape */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-white/80 border border-gray-300 transform -rotate-2 opacity-90 mix-blend-multiply flex items-center justify-center">
                <div className="w-full h-[1px] bg-gray-200"></div>
              </div>
              
              <div className="w-full aspect-[4/5] bg-mustard border-2 border-black relative overflow-hidden flex flex-col items-center justify-center text-center p-6">
                <div className="w-full h-full bg-cobalt/20 absolute inset-0 mix-blend-multiply"></div>
                <div className="relative z-10 text-black border-4 border-black p-4 bg-white/90 transform -rotate-6 shadow-hard">
                   <span className="font-playfair font-bold text-2xl block">Real Art</span>
                   <span className="font-kalam text-xl">Not AI</span>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 font-kalam text-xl text-black/80">
                Studio Visit, '98
              </div>
            </div>
            
            {/* Sticky note */}
            <div className="absolute -bottom-8 -left-8 bg-pink border-2 border-black p-4 w-40 h-40 transform -rotate-12 shadow-hard z-20 flex items-center justify-center text-center">
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-yellow-200/80 border border-gray-300 transform rotate-3"></div>
               <span className="font-kalam text-white text-2xl font-bold leading-tight">Support living artists!</span>
            </div>
          </div>
        </section>

        {/* Section divider */}
        <div className="w-full h-16 bg-black torn-edge relative z-20 -mb-8"></div>

        {/* Featured Works */}
        <section className="relative px-6 py-24 bg-cobalt z-10 text-white border-t-8 border-black">
           {/* Decorative star */}
           <div className="absolute top-12 right-12 text-mustard text-6xl font-bold">*</div>
           
           <div className="max-w-7xl mx-auto relative z-10">
              <h2 className="text-center font-bold text-2xl md:text-4xl mb-16 tracking-widest text-mustard">
                ─── FRESH FROM THE STUDIO ───
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 lg:gap-8">
                {[
                  { title: "Midnight Solitude", price: "₹12,500", rotation: "-3deg", bg: "bg-pink" },
                  { title: "Urban Decay", price: "₹8,000", rotation: "2deg", bg: "bg-mustard" },
                  { title: "Summer Fields", price: "₹15,200", rotation: "-1deg", bg: "bg-white" },
                  { title: "Abstract Thoughts", price: "₹9,500", rotation: "4deg", bg: "bg-zine" }
                ].map((item, i) => (
                  <div 
                    key={i} 
                    className="bg-white text-black p-3 border-4 border-black shadow-hard group cursor-pointer transition-transform duration-200"
                    style={{ transform: `rotate(${item.rotation})` }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = "rotate(0deg) scale(1.05)"}
                    onMouseLeave={(e) => e.currentTarget.style.transform = `rotate(${item.rotation})`}
                  >
                    <div className={`w-full aspect-square ${item.bg} border-2 border-black mb-4 relative overflow-hidden`}>
                       {/* Placeholder pattern */}
                       <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 10px)' }}></div>
                    </div>
                    <div className="flex flex-col space-y-2 px-2 pb-2">
                      <h3 className="font-kalam font-bold text-2xl leading-tight border-b-2 border-black/20 pb-2">{item.title}</h3>
                      <div className="flex justify-between items-end pt-1">
                        <span className="font-bold text-lg">{item.price}</span>
                        <span className="bg-black text-white px-2 py-1 text-xs font-bold uppercase group-hover:bg-pink transition-colors">Buy</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </section>

        {/* Section divider */}
        <div className="w-full h-16 bg-cobalt border-b-8 border-black torn-edge relative z-20 rotate-180 -mt-8 mb-12"></div>

        {/* Mission / Manifesto strip */}
        <section className="relative px-6 py-20 max-w-7xl mx-auto z-10">
          <div className="bg-mustard border-8 border-black p-8 md:p-16 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative">
            {/* Screws/corners */}
            <div className="absolute top-4 left-4 w-4 h-4 rounded-full bg-black"></div>
            <div className="absolute top-4 right-4 w-4 h-4 rounded-full bg-black"></div>
            <div className="absolute bottom-4 left-4 w-4 h-4 rounded-full bg-black"></div>
            <div className="absolute bottom-4 right-4 w-4 h-4 rounded-full bg-black"></div>
            
            <h2 className="font-playfair italic font-bold text-4xl md:text-6xl text-center mb-12 max-w-4xl mx-auto leading-tight">
              Every painting carries a <span className="text-pink underline decoration-8 underline-offset-8">story</span>.
            </h2>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 font-bold text-2xl md:text-3xl border-t-4 border-dashed border-black pt-12">
              <div className="flex flex-col items-center group">
                <span className="text-5xl md:text-6xl text-black mb-2 font-playfair group-hover:scale-110 transition-transform">850+</span>
                <span className="bg-black text-white px-4 py-1 transform -rotate-2">Originals</span>
              </div>
              <div className="hidden md:block w-4 h-4 bg-pink transform rotate-45"></div>
              <div className="flex flex-col items-center group">
                <span className="text-5xl md:text-6xl text-black mb-2 font-playfair group-hover:scale-110 transition-transform">25+</span>
                <span className="bg-black text-white px-4 py-1 transform rotate-2">Artists</span>
              </div>
              <div className="hidden md:block w-4 h-4 bg-pink transform rotate-45"></div>
              <div className="flex flex-col items-center group">
                <span className="text-5xl md:text-6xl text-pink mb-2 font-playfair group-hover:scale-110 transition-transform">0</span>
                <span className="bg-black text-white px-4 py-1 transform -rotate-1">Prints</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t-8 border-black bg-white p-8 md:p-12 relative z-10 mt-12">
           <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="font-playfair font-bold text-4xl uppercase">
                SoulMade<span className="text-pink">.</span>
              </div>
              <div className="text-center md:text-right font-bold space-y-2">
                <p>Support Independent Art.</p>
                <p className="text-sm text-gray-500">© 1998 - Forever</p>
              </div>
           </div>
        </footer>

      </div>
    </>
  );
}
