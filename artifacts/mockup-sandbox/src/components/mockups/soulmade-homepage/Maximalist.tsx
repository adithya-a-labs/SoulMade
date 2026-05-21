import React from "react";

export function Maximalist() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Kalam:wght@400;700&family=DM+Sans:wght@400;700&display=swap');
        
        .font-display { font-family: 'Bebas Neue', sans-serif; }
        .font-hand { font-family: 'Kalam', cursive; }
        .font-body { font-family: 'DM Sans', sans-serif; }
        
        .bg-cream { background-color: #F7F5F0; }
        .bg-cobalt { background-color: #1A3FBB; }
        .bg-pink { background-color: #E8317A; }
        .bg-mustard { background-color: #F0C040; }
        .bg-olive { background-color: #6B705C; }
        
        .text-cream { color: #F7F5F0; }
        .text-cobalt { color: #1A3FBB; }
        .text-pink { color: #E8317A; }
        .text-mustard { color: #F0C040; }
        .text-olive { color: #6B705C; }

        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 20s linear infinite;
        }

        /* SVG Blob shapes */
        .blob {
          position: absolute;
          z-index: 0;
          opacity: 0.3;
          pointer-events: none;
        }

        .polaroid {
          background: white;
          padding: 12px 12px 48px 12px;
          box-shadow: 8px 8px 0px rgba(0,0,0,0.2), 0 0 20px rgba(0,0,0,0.1);
          border: 1px solid #ddd;
        }
      `}</style>

      <div className="overflow-hidden w-full font-body text-gray-900 bg-cream">
        
        {/* HERO SECTION */}
        <section className="relative min-h-[800px] bg-cream flex flex-col overflow-hidden pb-32">
          {/* Ticker */}
          <div className="bg-cobalt text-mustard font-display text-2xl py-2 overflow-hidden whitespace-nowrap z-50 border-b-4 border-black border-dashed">
            <div className="animate-marquee">
              ORIGINAL ART • HAND-PAINTED • INDIE ARTISTS • NO PRINTS • ORIGINAL ART • HAND-PAINTED • INDIE ARTISTS • NO PRINTS • ORIGINAL ART • HAND-PAINTED • INDIE ARTISTS • NO PRINTS • ORIGINAL ART • HAND-PAINTED • INDIE ARTISTS • NO PRINTS • 
            </div>
          </div>

          <div className="relative flex-grow flex items-center justify-center p-8 z-10">
            {/* Background Blob */}
            <svg className="blob text-pink top-10 left-10 w-96 h-96" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="currentColor" d="M47.7,-57.2C59.4,-45.3,64.8,-27.1,65.8,-9.5C66.8,8.2,63.4,25.3,53.2,38.5C43,51.8,26,61.2,6.4,62.8C-13.3,64.5,-35.6,58.3,-50.2,44.7C-64.8,31,-71.7,9.9,-68.2,-9.5C-64.6,-28.9,-50.7,-46.6,-35.2,-57.4C-19.6,-68.3,-2.4,-72.3,13.7,-68.5C29.8,-64.7,45.9,-53.2,47.7,-57.2Z" transform="translate(100 100)" />
            </svg>
            <svg className="blob text-mustard bottom-20 right-10 w-[500px] h-[500px]" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="currentColor" d="M60.4,-47.9C74.6,-30.3,80.1,-6.6,73.5,13.4C66.8,33.4,48.1,49.8,27.1,58.5C6,67.3,-17.3,68.4,-36.8,59.3C-56.3,50.2,-72.1,30.8,-76,-8.8C-79.8,-48.5,-51.7,-88.3,-26.4,-94.1C-1.1,-100,21.5,-72.1,39.1,-52.3L60.4,-47.9Z" transform="translate(100 100)" />
            </svg>

            {/* Main Typography */}
            <div className="absolute left-10 md:left-24 top-32 z-20 mix-blend-multiply">
              <h1 className="font-display leading-[0.8] text-black">
                <div className="text-[120px] md:text-[200px] tracking-tight">ART/</div>
                <div className="text-[80px] md:text-[140px] text-pink -mt-4 rotate-2">MADE WITH</div>
                <div className="text-[150px] md:text-[250px] -mt-8 -ml-4">SOUL.</div>
              </h1>
            </div>

            {/* Overlapping Polaroids */}
            <div className="absolute right-10 md:right-32 top-48 z-30">
              <div className="polaroid w-64 md:w-80 rotate-[12deg] z-10">
                <div className="w-full h-64 md:h-80 bg-olive flex items-center justify-center">
                  <span className="text-white font-display text-4xl opacity-50">#1</span>
                </div>
              </div>
              <div className="polaroid w-56 md:w-72 -rotate-[8deg] absolute top-20 -left-32 z-20">
                <div className="w-full h-56 md:h-72 bg-cobalt flex items-center justify-center">
                  <span className="text-white font-display text-4xl opacity-50">#2</span>
                </div>
              </div>
              <div className="polaroid w-48 md:w-64 rotate-[25deg] absolute top-48 right-10 z-30">
                <div className="w-full h-48 md:h-64 bg-pink flex items-center justify-center">
                  <span className="text-white font-display text-4xl opacity-50">#3</span>
                </div>
              </div>
            </div>

            {/* Badges & Stamps */}
            <div className="absolute bottom-10 left-20 z-40 rotate-[-15deg]">
              <div className="w-40 h-40 rounded-full border-8 border-black border-dashed flex items-center justify-center bg-mustard text-black font-display text-3xl text-center leading-none p-4 transform hover:rotate-180 transition-transform duration-700">
                100%<br/>ORIGINAL
              </div>
            </div>

            <div className="absolute top-20 right-1/2 z-40 rotate-[5deg] border-4 border-pink p-2 inline-block">
              <div className="border-2 border-pink border-dashed p-1">
                <span className="font-display text-pink text-3xl tracking-[0.2em]">EST. 2024 — INDIA</span>
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute top-1/2 left-1/2 text-8xl text-black font-display font-bold">*</div>
            <div className="absolute bottom-32 right-1/4 text-6xl text-olive font-display font-bold">+</div>
          </div>
        </section>

        {/* FEATURED WORKS SECTION */}
        <section className="relative min-h-[900px] bg-cobalt py-24 px-8 overflow-hidden z-20 -mt-10 border-t-8 border-black">
          {/* Splatters */}
          <svg className="blob text-mustard top-0 right-0 w-[600px] h-[600px]" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M49.6,-63.3C63.2,-52.1,72.4,-35.1,75.3,-17.3C78.1,0.5,74.5,19.2,65.2,35.1C55.9,51,40.9,64.2,23.3,71.1C5.7,78,-14.5,78.5,-31.6,71.6C-48.8,64.7,-62.8,50.3,-71.4,33.5C-80,16.7,-83.1,-2.5,-78.2,-19.9C-73.3,-37.2,-60.4,-52.6,-45.1,-63.5C-29.8,-74.4,-12.1,-80.7,3.5,-84.9C19.1,-89.1,35.9,-74.6,49.6,-63.3Z" transform="translate(100 100)" />
          </svg>
          <svg className="blob text-pink bottom-0 left-0 w-[500px] h-[500px] opacity-40" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M38.8,-55.5C51.6,-45.5,64.1,-36.4,70.5,-23.5C77,-10.6,77.5,6.1,71.2,20.1C64.9,34.1,51.8,45.4,38.1,53.8C24.4,62.2,10.2,67.6,-3.6,72.1C-17.5,76.5,-35,79.9,-48.9,72.5C-62.8,65.1,-73.2,46.9,-77.7,28C-82.2,9,-80.9,-10.7,-73,-26.6C-65.1,-42.6,-50.7,-54.9,-36.1,-64C-21.5,-73.1,-6.8,-79,5.7,-86C18.1,-93,30.5,-101.1,38.8,-55.5Z" transform="translate(100 100)" />
          </svg>

          <h2 className="text-white font-display text-[100px] md:text-[150px] leading-none mb-20 -rotate-3 relative z-10 border-b-8 border-pink inline-block pb-4">
            FRESH WORKS
          </h2>

          <div className="relative h-[600px] max-w-6xl mx-auto z-20">
            {/* Card 1 */}
            <div className="absolute left-0 top-10 polaroid w-72 md:w-80 -rotate-[5deg] hover:rotate-0 transition-transform duration-300 z-10 cursor-pointer">
              <div className="w-full h-64 md:h-80 bg-pink"></div>
              <div className="mt-4 flex flex-col gap-1">
                <span className="font-hand text-2xl text-black">Neon Dreams #04</span>
                <span className="font-display text-3xl text-mustard drop-shadow-md">$450</span>
              </div>
            </div>
            {/* Card 2 */}
            <div className="absolute left-1/4 top-32 polaroid w-72 md:w-80 rotate-[15deg] hover:rotate-[5deg] transition-transform duration-300 z-30 cursor-pointer">
              <div className="w-full h-64 md:h-80 bg-cream"></div>
              <div className="mt-4 flex flex-col gap-1">
                <span className="font-hand text-2xl text-black">Midnight Study</span>
                <span className="font-display text-3xl text-mustard drop-shadow-md">$850</span>
              </div>
            </div>
            {/* Card 3 */}
            <div className="absolute right-1/4 top-0 polaroid w-72 md:w-80 -rotate-[12deg] hover:-rotate-[2deg] transition-transform duration-300 z-20 cursor-pointer">
              <div className="w-full h-64 md:h-80 bg-mustard"></div>
              <div className="mt-4 flex flex-col gap-1">
                <span className="font-hand text-2xl text-black">Yellow Phase</span>
                <span className="font-display text-3xl text-mustard drop-shadow-md">$320</span>
              </div>
            </div>
            {/* Card 4 */}
            <div className="absolute right-0 top-40 polaroid w-72 md:w-80 rotate-[8deg] hover:rotate-[0deg] transition-transform duration-300 z-40 cursor-pointer">
              <div className="w-full h-64 md:h-80 bg-olive"></div>
              <div className="mt-4 flex flex-col gap-1">
                <span className="font-hand text-2xl text-black">Botanical Chaos</span>
                <span className="font-display text-3xl text-mustard drop-shadow-md">$600</span>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION STRIP SECTION */}
        <section className="relative min-h-[600px] bg-mustard py-32 px-8 flex flex-col items-center justify-center text-center overflow-hidden z-30 -mt-8 border-y-8 border-black shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_black_2px,_transparent_2px)] bg-[size:20px_20px]"></div>
          
          <div className="relative z-10 w-full max-w-5xl">
            <h2 className="font-display text-black leading-[0.85] text-[100px] md:text-[180px] uppercase">
              <span className="block hover:-translate-y-2 transition-transform cursor-default">NO ALGORITHMS.</span>
              <span className="block text-pink rotate-2 hover:-translate-y-2 transition-transform cursor-default">JUST ART.</span>
            </h2>
            <p className="mt-12 font-hand text-3xl md:text-5xl text-black max-w-3xl mx-auto leading-tight bg-white p-4 -rotate-1 border-4 border-black inline-block">
              Every painting is an original. Every artist is a human.
            </p>
          </div>

          {/* Big stamp decoration */}
          <div className="absolute right-10 bottom-10 z-0">
            <div className="w-64 h-64 rounded-full border-[16px] border-black border-double flex items-center justify-center rotate-[25deg] opacity-40">
              <span className="font-display text-5xl text-black text-center leading-none">
                HUMAN<br/>MADE
              </span>
            </div>
          </div>
        </section>

        {/* ARTISTS SECTION */}
        <section className="relative min-h-[800px] bg-pink py-24 px-8 overflow-hidden z-10">
          {/* Decorative stars */}
          <div className="absolute top-20 left-20 text-mustard font-display text-8xl rotate-45">*</div>
          <div className="absolute top-40 right-40 text-cobalt font-display text-[120px] -rotate-12">*</div>
          <div className="absolute bottom-40 left-1/3 text-white font-display text-9xl rotate-90">*</div>

          <h2 className="text-white font-display text-[120px] md:text-[180px] leading-none text-center mb-32 relative z-10 mix-blend-overlay">
            THE ARTISTS
          </h2>

          <div className="flex flex-wrap justify-center gap-16 md:gap-32 relative z-20">
            {/* Artist 1 */}
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-mustard border-8 border-black overflow-hidden relative transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                <div className="absolute inset-0 bg-cobalt mix-blend-color-burn opacity-0 group-hover:opacity-50 transition-opacity"></div>
              </div>
              <span className="mt-6 font-hand text-4xl text-white bg-black px-4 py-2 -rotate-3 group-hover:rotate-0 transition-transform">Maya R.</span>
            </div>
            
            {/* Artist 2 */}
            <div className="flex flex-col items-center group cursor-pointer mt-0 md:mt-32">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-olive border-8 border-white overflow-hidden relative transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12">
              </div>
              <span className="mt-6 font-hand text-4xl text-black bg-mustard px-4 py-2 rotate-2 group-hover:rotate-0 transition-transform">Studio Kith</span>
            </div>

            {/* Artist 3 */}
            <div className="flex flex-col items-center group cursor-pointer mt-0 md:-mt-16">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-cream border-8 border-cobalt border-dashed overflow-hidden relative transition-transform duration-500 group-hover:scale-110 group-hover:rotate-45">
              </div>
              <span className="mt-6 font-hand text-4xl text-white bg-cobalt px-4 py-2 -rotate-6 group-hover:rotate-0 transition-transform">Elena M.</span>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
