import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SceneWrapper } from '../ui/SceneWrapper';
import { NovelleDivider } from '../ui/NovelleDivider';

interface ProductSceneProps {
  onNext: () => void;
}

export function ProductScene({ onNext }: ProductSceneProps) {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products/meridian-sofa')
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setProduct(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching product specs:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-[#FAF8F4] flex items-center justify-center">
        <span className="font-sans font-light text-xs tracking-[0.2em] uppercase animate-pulse text-[#A09C95]">
          Curating Gallery Details...
        </span>
      </div>
    );
  }

  const p = product || {
    name: 'The Meridian',
    collection: 'Meridian Collection',
    tagline: 'Bespoke seating, designed to order.',
    startingPrice: 12400,
    dimensions: { widthDefault: 248, depthCm: 102, heightCm: 71 },
    materials: { cushioning: 'Feather-down cushioning', upholstery: 'Italian linen upholstery', legs: 'Solid American walnut legs' }
  };

  return (
    <SceneWrapper theme="light" className="min-h-screen grid grid-cols-1 lg:grid-cols-[65vw_35vw] overflow-hidden relative">
      
      {/* Rotated Vertical Brand Navigation rail */}
      <div className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-left items-center gap-2 pointer-events-none z-10">
        <span className="text-[11px] font-display tracking-[0.3em] font-black uppercase text-[#1a1a1a] whitespace-nowrap">
          NOVELLE HOME COUTURE
        </span>
      </div>

      {/* LEFT COLUMN: HERO IMAGE BLEED */}
      <div className="relative h-[45vh] lg:h-screen bg-neutral-200 overflow-hidden select-none">
        <motion.div
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.25, 0.1, 0, 1] }}
          className="absolute inset-0"
        >
          {/* Beautiful real architectural photo of a sofa */}
          <img
            src={(p.images && p.images[0]) ? p.images[0] : "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1400"}
            alt="The Meridian Sofa"
            className="w-full h-full object-cover"
          />
          {/* Dark neutral ambient tone matching couture styles */}
          <div className="absolute inset-0 bg-[#1a1a1a]/5 mix-blend-multiply" />
        </motion.div>
      </div>

      {/* COLUMN SEPARATOR */}
      <div className="hidden lg:block w-[1px] bg-[#1a1a1a] h-full absolute left-[65vw] top-0" />

      {/* RIGHT COLUMN: EDITORIAL CONTENT */}
      <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16 bg-[#fafaf9] overflow-y-auto h-auto lg:h-screen">
        
        {/* Section A: Identity */}
        <div className="pt-4 lg:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="space-y-1"
          >
            <p className="font-display font-black text-[11px] tracking-[0.3em] text-[#ea580c] uppercase">
              NOVELLE
            </p>
            <div className="w-12 h-[2px] bg-[#ea580c] my-3" />
            <h2 className="font-display font-black text-[50px] leading-[0.85] uppercase tracking-tighter text-[#1a1a1a]">
              THE
            </h2>
            <h2 className="font-display font-black text-[65px] leading-[0.85] uppercase tracking-tighter text-[#ea580c]">
              MERIDIAN
            </h2>
            <p className="font-sans font-semibold text-[12px] tracking-widest text-[#787878] uppercase pt-4">
              Bespoke · Designed to Order
            </p>
          </motion.div>

          <NovelleDivider delay={0.6} />

          {/* Section B: Spec Grid */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 border-y border-[#1a1a1a] my-6"
          >
            <div className="space-y-2">
              <span className="block font-display font-bold text-[10px] tracking-[0.2em] text-[#ea580c] uppercase">
                DIMENSIONS (CM)
              </span>
              <p className="font-display font-black text-2xl tracking-tighter text-[#1a1a1a]">
                W {p.dimensions.widthDefault} · D {p.dimensions.depthCm} · H {p.dimensions.heightCm}
              </p>
            </div>
            
            <div className="space-y-2">
              <span className="block font-display font-bold text-[10px] tracking-[0.2em] text-[#ea580c] uppercase">
                CURATED MATERIALS
              </span>
              <ul className="font-sans font-medium text-xs tracking-wide leading-relaxed text-[#242424] space-y-1 list-disc pl-4">
                <li>{p.materials.cushioning}</li>
                <li>{p.materials.upholstery}</li>
                <li>{p.materials.legs}</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Section C: CTA Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="pt-8 border-t border-[#1a1a1a]"
        >
          <button
            onClick={onNext}
            className="group w-full flex justify-between items-center bg-[#ea580c] hover:bg-[#c2410c] text-[#fafaf9] py-4 px-6 rounded-[2px] transition-all duration-300 shadow-sm font-display font-black text-[13px] tracking-[0.25em] uppercase"
          >
            <span>Explore Customisation</span>
            <span className="text-sm transform group-hover:translate-x-1.5 transition-transform duration-300">
              →
            </span>
          </button>
          
          <div className="flex justify-between items-center mt-3">
            <span className="font-display font-black text-lg text-[#1a1a1a] tracking-tight">
              From £{p.startingPrice.toLocaleString()}
            </span>
            <span className="font-mono text-[10px] text-[#787878]">
              {p.currency || 'GBP'} · Bespoke Order
            </span>
          </div>
        </motion.div>

      </div>
    </SceneWrapper>
  );
}
