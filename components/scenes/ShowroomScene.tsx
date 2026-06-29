import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SceneWrapper } from '../ui/SceneWrapper';
import { useConfigStore } from '../../stores/configStore';

interface ShowroomSceneProps {
  onNext: () => void;
  onPrev: () => void;
}

export function ShowroomScene({ onNext, onPrev }: ShowroomSceneProps) {
  const { savedConfigId, fabric, woodFinish, widthCm, productSlug } = useConfigStore();
  const [qrSvg, setQrSvg] = useState<string>('');
  const [qrUrl, setQrUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrCreateQR = async () => {
      setLoading(true);
      try {
        let configId = savedConfigId;

        // If there's no stored configuration, register one instantly
        if (!configId) {
          const res = await fetch('/api/configurations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              productSlug,
              fabric,
              woodFinish,
              widthCm,
              source: 'showroom-qr',
            }),
          });
          const data = await res.json();
          if (data.success) {
            configId = data.data.configId;
          }
        }

        if (!configId) {
          throw new Error('Could not persist configuration for QR generation');
        }

        // Now call generate QR
        const qrRes = await fetch('/api/qr/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            configId,
            showroomId: 'london-marylebone',
          }),
        });
        const qrData = await qrRes.json();
        if (qrData.success) {
          setQrSvg(qrData.data.qrSvg);
          setQrUrl(qrData.data.qrUrl);
        }
      } catch (err) {
        console.error('Failed to prepare showroom QR link:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrCreateQR();
  }, [savedConfigId]);

  return (
    <SceneWrapper theme="light" className="min-h-screen grid grid-cols-1 lg:grid-cols-[55vw_45vw] overflow-hidden relative">
      
      {/* Left Column: Showroom Interior Image */}
      <div className="relative h-[35vh] lg:h-screen bg-neutral-200 overflow-hidden select-none">
        <motion.div
          initial={{ scale: 1, filter: 'grayscale(15%) sepia(8%)' }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 5, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          {/* Beautiful Unsplash architectural showroom interior */}
          <img
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200"
            alt="Novelle Couture Showroom Marylebone"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0C0B09]/10" />
        </motion.div>
      </div>

      {/* COLUMN SEPARATOR */}
      <div className="hidden lg:block w-[1px] bg-[#1a1a1a] h-full absolute left-[55vw] top-0" />

      {/* Right Column: QR Scan Console */}
      <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16 bg-[#fafaf9] overflow-y-auto h-auto lg:h-screen">
        
        {/* Header Block */}
        <div>
          <span className="text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase block font-black">
            SHOWROOM COLLECTION 2026
          </span>
          <div className="w-12 h-[2px] bg-[#ea580c] my-3" />
          <h2 className="font-display font-black text-3xl text-[#1a1a1a] uppercase tracking-tighter">
            Seamless Showroom Link
          </h2>
          <p className="font-sans font-semibold text-[11px] text-[#787878] uppercase tracking-widest mt-1">
            Marylebone Flagship · London
          </p>
        </div>

        {/* QR Scan Centerpiece */}
        <div className="flex flex-col items-center justify-center py-6">
          {loading ? (
            <div className="w-[220px] h-[220px] border-2 border-dashed border-[#1a1a1a] flex items-center justify-center">
              <span className="font-display font-black text-[10px] uppercase tracking-[0.2em] text-[#ea580c] animate-pulse">
                Engraving Vector QR...
              </span>
            </div>
          ) : (
            <div className="space-y-4 flex flex-col items-center">
              {/* QR Container */}
              <div 
                className="w-[220px] h-[220px] bg-white p-3 border-2 border-[#1a1a1a] rounded-[2px] transition-transform hover:scale-[1.02] duration-300"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
              
              <span className="text-[11px] font-sans font-semibold text-[#787878] tracking-widest uppercase text-center max-w-[240px]">
                Scan with your phone camera to transfer this custom configuration instantly.
              </span>
            </div>
          )}
        </div>

        {/* Brand quotes */}
        <div className="space-y-4 pt-6 border-t-2 border-[#1a1a1a]">
          <p className="font-display font-black text-lg text-[#1a1a1a] uppercase tracking-tight">
            "The showroom journey continues beyond the showroom."
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <button
              onClick={onPrev}
              className="text-xs uppercase tracking-[0.25em] font-black text-[#787878] hover:text-[#1a1a1a] font-sans focus:outline-none"
            >
              ← Back to Collab
            </button>
            
            <button
              onClick={onNext}
              className="flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase"
            >
              <span>Proceed to Architect Board</span>
              <span className="text-sm font-black">→</span>
            </button>
          </div>
        </div>

      </div>

    </SceneWrapper>
  );
}
