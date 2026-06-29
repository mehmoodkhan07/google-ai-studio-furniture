import { motion } from 'motion/react';
import { ARCanvas } from '../three/ARCanvas';
import { SceneWrapper } from '../ui/SceneWrapper';
import { useConfigStore } from '../../stores/configStore';

interface ARSceneProps {
  onNext: () => void;
  onPrev: () => void;
}

export function ARScene({ onNext, onPrev }: ARSceneProps) {
  const { fabric, woodFinish, widthCm } = useConfigStore();

  return (
    <SceneWrapper theme="dark" className="min-h-screen p-6 md:p-12 lg:p-16 flex flex-col justify-between">
      
      {/* Upper header */}
      <div className="flex justify-between items-center border-b-2 border-[#fafaf9] pb-6">
        <div>
          <span className="text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black">
            AR Blueprint Mapping
          </span>
          <h2 className="text-3xl font-display font-black text-[#fafaf9] uppercase tracking-tighter mt-1">
            Spatial Projection Simulated
          </h2>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono font-black text-[#ea580c] uppercase tracking-widest">
            Scale: 1:1 Actual size
          </span>
        </div>
      </div>

      {/* Spatial Immersive Canvas Container */}
      <div className="my-6">
        <ARCanvas
          fabricColorHex={fabric.colorHex}
          woodColorHex={woodFinish.colorHex}
          widthCm={widthCm}
        />
      </div>

      {/* Footer Nav & Descriptions */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center border-t-2 border-[#fafaf9] pt-6">
        <div className="space-y-1">
          <p className="font-display font-black text-lg text-[#fafaf9] uppercase tracking-tight">
            "Place it in your home before it's made."
          </p>
          <p className="font-sans font-semibold text-[10px] text-[#787878] uppercase tracking-widest">
            Dynamic floor shadow projection & ambient light matching applied.
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onPrev}
            className="text-xs uppercase tracking-[0.25em] font-black text-[#787878] hover:text-[#fafaf9] transition-colors py-3 px-4 focus:outline-none"
          >
            ← Modify Spec
          </button>
          
          <button
            onClick={onNext}
            className="flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase"
          >
            <span>Proceed to Collaboration</span>
            <span className="text-sm font-black">→</span>
          </button>
        </div>
      </div>

    </SceneWrapper>
  );
}
