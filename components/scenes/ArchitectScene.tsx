import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductViewer } from '../three/ProductViewer';
import { SceneWrapper } from '../ui/SceneWrapper';

interface ArchitectSceneProps {
  sessionId?: string;
  onNext: () => void;
  onPrev: () => void;
}

const ARCHITECT_FABRICS = [
  { id: 'ivory-linen', name: 'Ivory Linen', colorHex: '#D9CFC0' },
  { id: 'cloud-grey', name: 'Cloud Grey', colorHex: '#B4B2AD' },
  { id: 'moss-linen', name: 'Moss Linen', colorHex: '#4A4F3C' },
  { id: 'charcoal-boucle', name: 'Charcoal Boucle', colorHex: '#3A3835' },
];

const ARCHITECT_WOODS = [
  { id: 'natural-oak', name: 'Natural Oak', colorHex: '#C4A882' },
  { id: 'smoked-oak', name: 'Smoked Oak', colorHex: '#8A7563' },
  { id: 'american-walnut', name: 'American Walnut', colorHex: '#7A5C3D' },
];

export function ArchitectScene({ sessionId = 'default_arch_session', onNext, onPrev }: ArchitectSceneProps) {
  const [session, setSession] = useState<any>(null);
  const [currentConfig, setCurrentConfig] = useState({
    fabricId: 'ivory-linen',
    fabricName: 'Ivory Linen',
    fabricColorHex: '#D9CFC0',
    woodFinishId: 'natural-oak',
    woodFinishName: 'Natural Oak',
    woodFinishColorHex: '#C4A882',
    widthCm: 248,
  });

  const [activeSessionId, setActiveSessionId] = useState(sessionId);
  const [showFabricDropdown, setShowFabricDropdown] = useState(false);
  const [showWoodDropdown, setShowWoodDropdown] = useState(false);
  const [clientPulse, setClientPulse] = useState('Live'); // 'Live' or 'Sending...'
  const [status, setStatus] = useState<'active' | 'finalised'>('active');

  // Load session from API
  useEffect(() => {
    if (activeSessionId && activeSessionId !== 'default_arch_session') {
      fetch(`/api/architect/${activeSessionId}`)
        .then((res) => res.json())
        .then((res) => {
          if (res.success && res.data) {
            setSession(res.data);
            setCurrentConfig(res.data.currentConfig);
            setStatus(res.data.status);
          }
        })
        .catch((err) => console.error('Failed to load architect session:', err));
    }
  }, [activeSessionId]);

  // Initial Session Creator if not initialized
  useEffect(() => {
    if (activeSessionId === 'default_arch_session') {
      // Auto create a real persistent session behind the scenes so the database is seeded and verified!
      fetch('/api/architect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          architectName: 'Studio Hans',
          architectEmail: 'hans@studiohans.com',
          clientName: 'Novelle Marylebone Client',
          clientEmail: 'marylebone@client.com',
          productSlug: 'meridian-sofa',
          config: currentConfig,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          if (res.success && res.data) {
            setActiveSessionId(res.data.sessionId);
          }
        })
        .catch((err) => console.error('Failed to auto-provision architect pilot:', err));
    }
  }, []);

  const handleUpdateConfig = async (fields: any) => {
    if (status === 'finalised') return;

    const newConfig = { ...currentConfig, ...fields };
    setCurrentConfig(newConfig);
    setClientPulse('Sending...');

    // Call API to persist changes
    try {
      const res = await fetch(`/api/architect/${activeSessionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newConfig,
          changedBy: 'architect',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setTimeout(() => setClientPulse('Live'), 600);
      }
    } catch (err) {
      console.error('Failed to sync architect selection:', err);
      setClientPulse('Live');
    }
  };

  const handleFinalise = async () => {
    if (status === 'finalised') return;

    try {
      const res = await fetch(`/api/architect/${activeSessionId}/finalise`, {
        method: 'POST',
      });
      const data = await res.json();
      if (data.success) {
        setStatus('finalised');
      }
    } catch (err) {
      console.error('Failed to finalise architect blueprint specs:', err);
    }
  };

  return (
    <SceneWrapper theme="light" className="min-h-screen p-6 md:p-12 lg:p-16 flex flex-col justify-between bg-[#fafaf9]">
      
      {/* Editorial top section */}
      <div className="flex justify-between items-center border-b-2 border-[#1a1a1a] pb-6">
        <div>
          <span className="text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase block font-black">
            ARCHITECT & DESIGN PROFESSIONAL MODULE
          </span>
          <h2 className="text-3xl font-display font-black text-[#1a1a1a] uppercase tracking-tighter mt-1">
            The Meridian · Specifications Board
          </h2>
        </div>
        <div className="flex items-center gap-3">
          {/* Pulsing locator */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c] animate-pulse" />
            <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#1a1a1a]">
              Sync Status: <strong className="font-black text-[#ea580c]">{clientPulse}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Workspace splits */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 lg:gap-16 my-8 items-center">
        
        {/* Left: Auto orbiting couch 3D blueprint */}
        <div>
          <div className="w-full h-[280px] md:h-[400px]">
            <ProductViewer
              fabricColorHex={currentConfig.fabricColorHex}
              woodColorHex={currentConfig.woodFinishColorHex}
              widthCm={currentConfig.widthCm}
            />
          </div>
          <p className="text-[11px] font-sans font-semibold text-[#787878] mt-3 uppercase tracking-widest text-center">
            Active session orbit rotation: 0.003 rad/frame. ContactShadows applied.
          </p>
        </div>

        {/* Right: Architectural Selection Controls (No native dropdowns!) */}
        <div className="space-y-6">
          <div className="bg-[#fafaf9] border-2 border-[#1a1a1a] p-6 rounded-[2px] space-y-6 relative">
            
            {/* Fabric Section */}
            <div className="space-y-2 relative">
              <span className="block text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black">
                FABRIC SPECIFICATION
              </span>
              
              {/* Custom underline dropdown selector */}
              <button
                disabled={status === 'finalised'}
                onClick={() => setShowFabricDropdown(!showFabricDropdown)}
                className="w-full text-left font-display font-black text-sm uppercase tracking-wider border-b-2 border-[#1a1a1a] pb-2 text-[#1a1a1a] hover:border-[#ea580c] transition-colors focus:outline-none flex justify-between items-center"
              >
                <span>{currentConfig.fabricName}</span>
                <span className="text-xs text-[#ea580c] font-black">▼</span>
              </button>

              <AnimatePresence>
                {showFabricDropdown && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="absolute left-0 right-0 bg-white border-2 border-[#1a1a1a] shadow-lg z-30 mt-1 rounded-[2px] overflow-hidden"
                  >
                    {ARCHITECT_FABRICS.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => {
                          handleUpdateConfig({
                            fabricId: f.id,
                            fabricName: f.name,
                            fabricColorHex: f.colorHex,
                          });
                          setShowFabricDropdown(false);
                        }}
                        className="w-full text-left text-xs px-4 py-3 hover:bg-neutral-50 transition-colors font-display font-black uppercase tracking-wider border-b border-neutral-100 last:border-none"
                      >
                        {f.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Timber leg Finish Section */}
            <div className="space-y-2 relative">
              <span className="block text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black">
                WOOD LEGS SPECIFICATION
              </span>
              
              {/* Underline Selector */}
              <button
                disabled={status === 'finalised'}
                onClick={() => setShowWoodDropdown(!showWoodDropdown)}
                className="w-full text-left font-display font-black text-sm uppercase tracking-wider border-b-2 border-[#1a1a1a] pb-2 text-[#1a1a1a] hover:border-[#ea580c] transition-colors focus:outline-none flex justify-between items-center"
              >
                <span>{currentConfig.woodFinishName}</span>
                <span className="text-xs text-[#ea580c] font-black">▼</span>
              </button>

              <AnimatePresence>
                {showWoodDropdown && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="absolute left-0 right-0 bg-white border-2 border-[#1a1a1a] shadow-lg z-30 mt-1 rounded-[2px] overflow-hidden"
                  >
                    {ARCHITECT_WOODS.map((w) => (
                      <button
                        key={w.id}
                        onClick={() => {
                          handleUpdateConfig({
                            woodFinishId: w.id,
                            woodFinishName: w.name,
                            woodFinishColorHex: w.colorHex,
                          });
                          setShowWoodDropdown(false);
                        }}
                        className="w-full text-left text-xs px-4 py-3 hover:bg-neutral-50 transition-colors font-display font-black uppercase tracking-wider border-b border-neutral-100 last:border-none"
                      >
                        {w.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Width Slider Option */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black">
                <span>SPECIFIED WIDTH</span>
                <span className="text-[#1a1a1a] font-black font-mono text-base">{currentConfig.widthCm} CM</span>
              </div>
              <input
                type="range"
                min="180"
                max="320"
                disabled={status === 'finalised'}
                value={currentConfig.widthCm}
                onChange={(e) => handleUpdateConfig({ widthCm: parseInt(e.target.value, 10) })}
                className="w-full mt-2 cursor-ew-resize accent-[#ea580c]"
              />
            </div>

            {/* Actions Block */}
            <div className="pt-4">
              {status === 'finalised' ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-emerald-600">
                    <span className="text-sm font-black">✓</span>
                    <span className="font-display font-black text-base uppercase tracking-tight text-emerald-600">SPECIFICATION LOCKED</span>
                  </div>
                  <div className="h-[2px] bg-[#1a1a1a] w-full" />
                  <p className="text-[11px] text-[#787878] font-sans font-semibold uppercase tracking-wider leading-relaxed">
                    The specification is locked and has been forwarded directly to the Novelle showroom concierge for ordering.
                  </p>
                </div>
              ) : (
                <button
                  onClick={handleFinalise}
                  className="w-full bg-[#1a1a1a] hover:bg-black text-white px-6 py-3.5 rounded-[2px] font-display font-black text-xs tracking-[0.2em] uppercase text-center transition-colors focus:outline-none"
                >
                  LOCK SPECIFICATION & ORDER
                </button>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Footer Nav Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center border-t-2 border-[#1a1a1a] pt-6">
        <div>
          <span className="text-[10px] font-sans font-semibold text-[#787878] uppercase tracking-widest">
            Showroom: London Marylebone · Client: Marylebone Private Client
          </span>
        </div>
        
        <div className="flex gap-4">
          <button
            onClick={onPrev}
            className="text-xs uppercase tracking-[0.25em] font-black text-[#787878] hover:text-[#1a1a1a] transition-colors py-3 focus:outline-none"
          >
            ← Back to Showroom
          </button>
          
          <button
            onClick={onNext}
            className="flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase"
          >
            <span>Proceed to Closing</span>
            <span className="text-sm font-black">→</span>
          </button>
        </div>
      </div>

    </SceneWrapper>
  );
}
