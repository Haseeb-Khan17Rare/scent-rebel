import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#FDFDFD] flex items-center justify-center overflow-hidden pt-20">
      
      {/* 1. ARCHITECTURAL GRID LINES (Subtle Pro Detail) */}
      <div className="absolute left-[5%] top-0 bottom-0 w-[1px] bg-black/[0.03] hidden lg:block" />
      <div className="absolute right-[5%] top-0 bottom-0 w-[1px] bg-black/[0.03] hidden lg:block" />

      <div className="max-w-[1500px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 relative px-6 lg:px-20 items-center">
        
        {/* 2. TYPOGRAPHY LAYER (Left/Center) */}
        <div className="lg:col-span-9 z-20">
          <div className="overflow-hidden mb-6">
             <p className="text-[10px] font-black tracking-[0.8em] uppercase text-red-600 animate-pulse">
               [ Signature Series / 2026 ]
             </p>
          </div>
          
          <h1 className="text-[13vw] font-[1000] leading-[0.75] text-black uppercase tracking-tighter mix-blend-multiply">
            SCENT <br />
            <span className="ml-[12vw] text-gray-200 lg:text-gray-100 italic transition-colors duration-700 hover:text-red-600 cursor-default">
              REBEL<span className="text-red-600 not-italic">.</span>
            </span>
          </h1>

          {/* Action Area - Overlapping the "Rebel" line */}
          <div className="mt-10 lg:ml-[15vw] space-y-8">
            <p className="text-xs font-bold text-gray-500 max-w-[320px] leading-relaxed uppercase tracking-wider">
              Breaking the Rules of Traditional Perfumery. <br />
              Rare Essences for the Fearless.
            </p>
            
            <div className="flex items-center gap-12">
              <button className="bg-black text-white px-12 py-5 text-[11px] font-black uppercase tracking-[4px] hover:bg-red-600 transition-all duration-500 shadow-2xl">
                Shop Now
              </button>
              <div className="hidden sm:block">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[5px] block border-b border-gray-200 pb-1">
                  Limited Drop
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. THE IMAGE (Right - Overlapping Text) */}
        <div className="lg:col-span-3 mt-16 lg:mt-0 relative lg:-ml-20">
          <div className="relative group w-full max-w-[420px] mx-auto">
            
            {/* The Framing Box */}
            <div className="relative z-20 overflow-hidden aspect-[3/4] border-[12px] border-black shadow-[30px_30px_0px_0px_rgba(220,38,38,1)] transition-all duration-700 group-hover:shadow-[15px_15px_0px_0px_rgba(0,0,0,1)]">
              <img 
                src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                alt="Product"
              />
            </div>
            
            {/* Vertical Ghost Branding */}
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 rotate-90 z-10">
                <p className="text-[9px] font-black uppercase tracking-[12px] text-black/10 whitespace-nowrap">
                    Fragrance House // 2026
                </p>
            </div>
          </div>
        </div>

      </div>

      {/* 4. FOOTER ELEMENTS (Completes the 'Perfect' look) */}
      <div className="absolute bottom-10 w-full px-[5%] flex justify-between items-end opacity-40">
        <div className="flex gap-10">
          <span className="text-[9px] font-bold uppercase tracking-widest">01 / 04</span>
          <span className="text-[9px] font-bold uppercase tracking-widest hidden md:block">Volume: 100ml</span>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-[9px] font-black uppercase tracking-[5px]">Scroll</span>
          <div className="w-16 h-[1px] bg-black"></div>
        </div>
      </div>

    </section>
  );
};

export default Hero;