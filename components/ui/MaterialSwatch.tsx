interface MaterialSwatchProps {
  id: string;
  name: string;
  colorHex: string;
  type: 'fabric' | 'wood';
  isSelected: boolean;
  onClick: () => void;
}

export function MaterialSwatch({ id, name, colorHex, type, isSelected, onClick }: MaterialSwatchProps) {
  if (type === 'fabric') {
    return (
      <button
        onClick={onClick}
        type="button"
        className="flex flex-col items-center group focus:outline-none"
        id={`swatch-fabric-${id}`}
      >
        <div
          className="w-[72px] h-[72px] relative transition-all duration-300"
          style={{
            backgroundColor: colorHex,
            borderRadius: '2px',
            outline: isSelected ? '1.5px solid var(--c-ink)' : '0px solid transparent',
            outlineOffset: isSelected ? '3px' : '0px',
          }}
        >
          {/* Subtle textured overlay */}
          <div className="absolute inset-0 bg-white/5 opacity-40 mix-blend-overlay pointer-events-none" />
        </div>
        <span className="text-[11px] text-neutral-500 mt-2 font-sans tracking-wide transition-colors group-hover:text-neutral-900">
          {name}
        </span>
      </button>
    );
  }

  // Wood
  return (
    <button
      onClick={onClick}
      type="button"
      className="flex flex-col items-center group focus:outline-none"
      id={`swatch-wood-${id}`}
    >
      <div
        className="w-[52px] h-[52px] relative transition-all duration-300"
        style={{
          backgroundColor: colorHex,
          borderRadius: '50%',
          outline: isSelected ? '1.5px solid var(--c-ink)' : '0px solid transparent',
          outlineOffset: isSelected ? '3px' : '0px',
        }}
      >
        {/* Wood ring detail */}
        <div className="absolute inset-2 border border-black/10 rounded-full opacity-40" />
      </div>
      <span className="text-[11px] text-neutral-500 mt-2 font-sans tracking-wide transition-colors group-hover:text-neutral-900">
        {name}
      </span>
    </button>
  );
}
