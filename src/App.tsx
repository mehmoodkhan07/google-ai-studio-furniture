import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { OpeningScene } from '../components/scenes/OpeningScene';
import { ProductScene } from '../components/scenes/ProductScene';
import { ConfigureScene } from '../components/scenes/ConfigureScene';
import { ARScene } from '../components/scenes/ARScene';
import { CollaborationScene } from '../components/scenes/CollaborationScene';
import { ShowroomScene } from '../components/scenes/ShowroomScene';
import { ArchitectScene } from '../components/scenes/ArchitectScene';
import { ClosingScene } from '../components/scenes/ClosingScene';
import { useConfigStore } from '../stores/configStore';
import { AdminPanel } from '../components/AdminPanel';
import { Lock } from 'lucide-react';

const SCENES = [
  { name: 'Opening', label: '01' },
  { name: 'Product Reveal', label: '02' },
  { name: 'Bespoke Editor', label: '03' },
  { name: 'Spatial AR', label: '04' },
  { name: 'Co-creation Thread', label: '05' },
  { name: 'Showroom QR', label: '06' },
  { name: 'Architect Board', label: '07' },
  { name: 'Couture Outlook', label: '08' },
];

const VOICEOVER_TRACKS: Record<number, string> = {
  1: '“The Meridian Collection. Bespoke seating, designed to order.”',
  2: '“Every detail adjustable. Every choice reflected instantly.”',
  3: '“Place it in your home before it’s made.”',
  4: '“Share the experience. Decide together.”',
  5: '“The showroom journey continues beyond the showroom.”',
  6: '“For design professionals — a faster path to the final decision.”',
};

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [routeData, setRouteData] = useState<any>({});
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const { 
    setFabric, 
    setWoodFinish, 
    setWidth, 
    setSavedConfigId,
    fetchAdminSettings,
    fetchProductData 
  } = useConfigStore();
  const [deepLinkStatus, setDeepLinkStatus] = useState('');

  // Fetch admin configurations and product details on startup
  useEffect(() => {
    fetchAdminSettings();
    fetchProductData();
  }, []);

  // Handle deep-linking routers on boot
  useEffect(() => {
    const path = window.location.pathname;
    
    if (path.startsWith('/share/')) {
      const shareId = path.split('/share/')[1];
      if (shareId) {
        setRouteData({ shareId });
        setActiveIndex(4); // Scene 5 is index 4
        setDeepLinkStatus('Synchronizing co-creation share spec...');
        setTimeout(() => setDeepLinkStatus(''), 3000);
      }
    } else if (path.startsWith('/architect/')) {
      const sessionId = path.split('/architect/')[1];
      if (sessionId) {
        setRouteData({ sessionId });
        setActiveIndex(6); // Scene 7 is index 6
        setDeepLinkStatus('Retrieving architectural specification board...');
        setTimeout(() => setDeepLinkStatus(''), 3000);
      }
    } else if (path.startsWith('/showroom/scan/')) {
      const qrToken = path.split('/showroom/scan/')[1];
      if (qrToken) {
        setDeepLinkStatus('Syncing bespoke config from Showroom scan...');
        fetch(`/api/qr/${qrToken}`)
          .then((res) => res.json())
          .then((res) => {
            if (res.success && res.data.configuration) {
              const c = res.data.configuration;
              setFabric(c.fabric);
              setWoodFinish(c.woodFinish);
              setWidth(c.widthCm);
              setSavedConfigId(c.configId);
              setActiveIndex(2); // Redirect straight to bespoke editor
            }
          })
          .catch((err) => console.error('Failed to resolve QR token:', err))
          .finally(() => {
            setTimeout(() => setDeepLinkStatus(''), 2000);
          });
      }
    }
  }, []);

  const handleNext = () => {
    if (activeIndex < SCENES.length - 1) {
      setActiveIndex(activeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const handleJumpToScene = (index: number, extraData?: any) => {
    if (extraData) {
      setRouteData(extraData);
    }
    setActiveIndex(index);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col justify-between selection:bg-[#C4A882] selection:text-white">
      
      {/* Dynamic Deep Link Notification */}
      <AnimatePresence>
        {deepLinkStatus && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-4 inset-x-4 max-w-md mx-auto bg-neutral-900 text-white py-3 px-5 rounded-[4px] border border-neutral-800 text-xs text-center font-sans tracking-wider uppercase z-50 shadow-xl"
          >
            {deepLinkStatus}
          </motion.div>
        )}
      </AnimatePresence>

      {/* MASTER SCENE CONTAINER WITH FADES */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          {activeIndex === 0 && (
            <OpeningScene key="scene-0" onNext={handleNext} />
          )}
          {activeIndex === 1 && (
            <ProductScene key="scene-1" onNext={handleNext} />
          )}
          {activeIndex === 2 && (
            <ConfigureScene
              key="scene-2"
              onNext={handleNext}
              onJumpToScene={handleJumpToScene}
            />
          )}
          {activeIndex === 3 && (
            <ARScene key="scene-3" onNext={handleNext} onPrev={handlePrev} />
          )}
          {activeIndex === 4 && (
            <CollaborationScene
              key="scene-4"
              shareId={routeData.shareId}
              onNext={handleNext}
              onPrev={handlePrev}
            />
          )}
          {activeIndex === 5 && (
            <ShowroomScene key="scene-5" onNext={handleNext} onPrev={handlePrev} />
          )}
          {activeIndex === 6 && (
            <ArchitectScene
              key="scene-6"
              sessionId={routeData.sessionId}
              onNext={handleNext}
              onPrev={handlePrev}
            />
          )}
          {activeIndex === 7 && (
            <ClosingScene
              key="scene-7"
              onRestart={() => setActiveIndex(0)}
            />
          )}
        </AnimatePresence>
      </div>

      {/* FLOATING CURATOR CAPTIONS BAR */}
      {VOICEOVER_TRACKS[activeIndex] && (
        <div className="fixed bottom-24 inset-x-6 flex justify-center pointer-events-none z-40">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.85, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.8 }}
            className="bg-neutral-950/80 backdrop-blur-md text-white text-center text-xs md:text-sm font-serif-garamond italic px-6 py-2.5 rounded-full border border-neutral-800 pointer-events-auto"
          >
            {VOICEOVER_TRACKS[activeIndex]}
          </motion.div>
        </div>
      )}

      {/* TRANSIT HUD & SCENE NAVIGATOR FOR CLIENT PITCHES */}
      <div className="bg-[#FAF8F4] border-t border-neutral-200 py-3 px-6 flex flex-wrap justify-between items-center gap-4 z-40 relative">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A1916]" />
          <span className="text-[10px] uppercase font-sans tracking-[0.15em] text-neutral-400">
            Novelle Pilot Pitch Console
          </span>
          <span className="text-neutral-300">|</span>
          <button
            onClick={() => setIsAdminOpen(true)}
            className="text-[10px] uppercase font-mono tracking-wider text-[#ea580c] hover:underline flex items-center gap-1 cursor-pointer focus:outline-none"
          >
            <Lock className="w-3 h-3" />
            Admin Console
          </button>
        </div>

        {/* Scene skip list */}
        <div className="flex gap-2.5 md:gap-4 overflow-x-auto py-1">
          {SCENES.map((scene, idx) => (
            <button
              key={idx}
              onClick={() => handleJumpToScene(idx)}
              className="flex items-center gap-1.5 group focus:outline-none"
            >
              <span
                className={`text-[11px] font-sans transition-all duration-300 ${
                  activeIndex === idx
                    ? 'text-neutral-900 font-bold underline underline-offset-4'
                    : 'text-neutral-400 group-hover:text-neutral-700'
                }`}
              >
                {scene.label}
              </span>
              <span className="text-[10px] text-neutral-400 hidden md:inline opacity-0 group-hover:opacity-100 transition-opacity">
                {scene.name}
              </span>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className="text-[10px] uppercase tracking-wider text-neutral-400 hover:text-neutral-800 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            Prev
          </button>
          <span className="text-neutral-300">/</span>
          <button
            onClick={handleNext}
            disabled={activeIndex === SCENES.length - 1}
            className="text-[10px] uppercase tracking-wider text-neutral-400 hover:text-neutral-800 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            Next
          </button>
        </div>
      </div>

      <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />

    </div>
  );
}
