import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useConfigStore } from '../../stores/configStore';
import { ProductViewer } from '../three/ProductViewer';
import { MaterialSwatch } from '../ui/MaterialSwatch';
import { SceneWrapper } from '../ui/SceneWrapper';

interface ConfigureSceneProps {
  onNext: () => void;
  onJumpToScene: (index: number, extraData?: any) => void;
}

const FABRICS = [
  { id: 'ivory-linen',      name: 'Ivory Linen',      colorHex: '#D9CFC0' },
  { id: 'cloud-grey',       name: 'Cloud Grey',       colorHex: '#B4B2AD' },
  { id: 'moss-linen',       name: 'Moss Linen',       colorHex: '#4A4F3C' },
  { id: 'charcoal-boucle',  name: 'Charcoal Boucle',  colorHex: '#3A3835' },
  { id: 'terracotta',       name: 'Terracotta',       colorHex: '#8B5E4A' },
];

const WOOD_FINISHES = [
  { id: 'natural-oak',      name: 'Natural Oak',      colorHex: '#C4A882' },
  { id: 'smoked-oak',       name: 'Smoked Oak',       colorHex: '#8A7563' },
  { id: 'american-walnut',  name: 'American Walnut',  colorHex: '#7A5C3D' },
];

export function ConfigureScene({ onNext, onJumpToScene }: ConfigureSceneProps) {
  const {
    productSlug,
    fabric,
    woodFinish,
    widthCm,
    savedConfigId,
    setFabric,
    setWoodFinish,
    setWidth,
    setSavedConfigId,
    productData,
  } = useConfigStore();

  const fabricsList = productData?.fabrics || FABRICS;
  const woodFinishesList = productData?.woodFinishes || WOOD_FINISHES;

  const [saving, setSaving] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [copyStatus, setCopyStatus] = useState('Copy Link');

  // Automatically save to DB when config changes (Debounced slightly, or direct on CTA clicks to be fully reliable)
  const persistConfiguration = async (): Promise<string | null> => {
    setSaving(true);
    try {
      const res = await fetch('/api/configurations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug,
          fabric,
          woodFinish,
          widthCm,
          source: 'web',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSavedConfigId(data.data.configId);
        return data.data.configId;
      }
    } catch (err) {
      console.error('Failed to persist custom configuration:', err);
    } finally {
      setSaving(false);
    }
    return null;
  };

  const handleARProceed = async () => {
    const configId = await persistConfiguration();
    if (configId) {
      onNext();
    }
  };

  const handleShare = async () => {
    let configId = savedConfigId;
    if (!configId) {
      configId = await persistConfiguration();
    }
    if (!configId) return;

    setSaving(true);
    try {
      const res = await fetch('/api/collaborate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          configId,
          initiatorName: 'Client Co-creator',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setShareUrl(data.data.shareUrl);
        setShowShareModal(true);
      }
    } catch (err) {
      console.error('Failed to create collaboration session:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopyStatus('Copied!');
    setTimeout(() => setCopyStatus('Copy Link'), 2000);
  };

  return (
    <SceneWrapper theme="light" className="min-h-screen p-6 md:p-12 lg:p-16 flex flex-col justify-between">
      
      {/* Header Bar */}
      <div className="flex justify-between items-center border-b-2 border-[#1a1a1a] pb-6">
        <div>
          <span className="text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black">
            Couture Studio // Live Editor
          </span>
          <h2 className="text-3xl font-display font-black text-[#1a1a1a] uppercase tracking-tighter mt-1">
            The Meridian Bespoke Editor
          </h2>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono font-black text-[#1a1a1a] uppercase tracking-widest">
            MODEL: M-2026
          </span>
        </div>
      </div>

      {/* Main Interactive Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 lg:gap-12 items-center my-8">
        
        {/* Left column: Realistic Auto-Rotating 3D Canvas */}
        <div className="flex flex-col gap-3">
          <div className="w-full h-[280px] md:h-[400px]">
            <ProductViewer
              fabricColorHex={fabric.colorHex}
              woodColorHex={woodFinish.colorHex}
              widthCm={widthCm}
            />
          </div>
          <div className="flex justify-between text-[11px] font-sans font-semibold text-[#787878] uppercase tracking-wider">
            <span>Dimensions: {widthCm}W × 102D × 71H cm</span>
            <span className="italic text-[#ea580c]">Orbit Activated · Drag to rotate</span>
          </div>
        </div>

        {/* Right column: bespoke control interface */}
        <div className="space-y-6">
          
          {/* Upholstery Fabrics Selection */}
          <div className="space-y-3">
            <span className="block text-[11px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black">
              01 // CURATED FABRICS
            </span>
            <div className="flex flex-wrap gap-4 pt-1">
              {fabricsList.map((f: any) => (
                <MaterialSwatch
                  key={f.id}
                  id={f.id}
                  name={f.name}
                  colorHex={f.colorHex}
                  type="fabric"
                  isSelected={fabric.id === f.id}
                  onClick={() => setFabric(f)}
                />
              ))}
            </div>
          </div>

          <div className="h-[2px] bg-[#1a1a1a]" />

          {/* Solid Wood Finish Selection */}
          <div className="space-y-3">
            <span className="block text-[11px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black">
              02 // TIMBER LEG FINISH
            </span>
            <div className="flex gap-6 pt-1">
              {woodFinishesList.map((w: any) => (
                <MaterialSwatch
                  key={w.id}
                  id={w.id}
                  name={w.name}
                  colorHex={w.colorHex}
                  type="wood"
                  isSelected={woodFinish.id === w.id}
                  onClick={() => setWoodFinish(w)}
                />
              ))}
            </div>
          </div>

          <div className="h-[2px] bg-[#1a1a1a]" />

          {/* Width Slider Option */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[11px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black">
              <span>03 // WIDTH SPECIFICATION</span>
              <span className="text-[#1a1a1a] font-black font-mono text-base">{widthCm} CM</span>
            </div>
            <div className="pt-2">
              <input
                type="range"
                min="180"
                max="320"
                value={widthCm}
                onChange={(e) => setWidth(parseInt(e.target.value, 10))}
                className="w-full cursor-ew-resize accent-[#ea580c]"
              />
              <div className="flex justify-between text-[10px] text-[#787878] mt-1 font-mono font-bold uppercase tracking-wider">
                <span>Min: 180cm</span>
                <span>Default: 248cm</span>
                <span>Max: 320cm</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* FOOTER CTA ZONE */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center border-t-2 border-[#1a1a1a] pt-6">
        <div>
          <button
            onClick={handleShare}
            disabled={saving}
            className="text-xs uppercase tracking-[0.25em] font-black text-[#1a1a1a] hover:text-[#ea580c] transition-colors py-2 px-3 focus:outline-none"
          >
            {saving ? 'SAVING SPEC...' : 'SHARE THIS CONFIGURATION →'}
          </button>
        </div>
        
        <div>
          <button
            onClick={handleARProceed}
            disabled={saving}
            className="flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase"
          >
            <span>PROCEED TO SPATIAL AR</span>
            <span className="text-sm">→</span>
          </button>
        </div>
      </div>

      {/* Share Link Modal Overlay */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#1a1a1a]/85 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ ease: [0.25, 0.1, 0, 1] }}
              className="bg-[#fafaf9] max-w-md w-full p-6 md:p-8 rounded-[2px] border-2 border-[#1a1a1a] shadow-xl"
            >
              <h3 className="font-display font-black text-2xl uppercase tracking-tighter text-[#1a1a1a] mb-2">
                BESPOKE COLLABORATION
              </h3>
              <p className="text-xs text-[#4a4a4a] mb-6 font-sans font-semibold leading-relaxed">
                A custom sharing token has been created. Send this link to your partner or client. Any material configuration updates sync in real time.
              </p>
              
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="bg-white text-[#1a1a1a] text-xs px-3 py-2.5 rounded-[2px] border border-[#1a1a1a] flex-1 font-mono focus:outline-none font-bold"
                />
                <button
                  onClick={handleCopyLink}
                  className="bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs px-4 py-2 rounded-[2px] hover:bg-black transition-colors font-display font-black uppercase tracking-wider"
                >
                  {copyStatus}
                </button>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-[#1a1a1a]">
                <button
                  onClick={() => {
                    const shareId = shareUrl.split('/').pop();
                    onJumpToScene(4, { shareId }); // Scene 5 is index 4
                  }}
                  className="text-xs font-display font-black uppercase tracking-wider text-[#ea580c] hover:underline"
                >
                  Launch Live Session View →
                </button>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="text-xs uppercase tracking-widest text-[#787878] hover:text-[#1a1a1a] font-black"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </SceneWrapper>
  );
}
