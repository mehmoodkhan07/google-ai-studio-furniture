import { NovelleRenderer } from './NovelleRenderer';
import { SofaModel } from './SofaModel';

interface ProductViewerProps {
  fabricColorHex: string;
  woodColorHex: string;
  widthCm?: number;
}

export function ProductViewer({ fabricColorHex, woodColorHex, widthCm = 248 }: ProductViewerProps) {
  return (
    <div className="w-full h-full min-h-[220px] md:min-h-[280px] bg-neutral-100 rounded border border-neutral-200 overflow-hidden relative">
      {/* Decorative corners for editorial blueprints */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-neutral-400" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-neutral-400" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-neutral-400" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-neutral-400" />
      
      <NovelleRenderer mode="product" transparent={true}>
        <SofaModel
          fabricColorHex={fabricColorHex}
          woodColorHex={woodColorHex}
          widthCm={widthCm}
          autoRotate={true}
          rotateSpeed={0.0015}
        />
      </NovelleRenderer>
      
      <div className="absolute bottom-2 left-4 pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.15em] text-neutral-500 font-mono">
          3D Interactive Engine Active
        </span>
      </div>
    </div>
  );
}
