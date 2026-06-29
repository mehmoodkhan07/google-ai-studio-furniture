import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NovelleRenderer } from './NovelleRenderer';
import { SofaModel } from './SofaModel';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useConfigStore } from '../../stores/configStore';
import { 
  Move, 
  RotateCw, 
  RotateCcw, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight, 
  RefreshCw, 
  Keyboard, 
  MousePointerClick 
} from 'lucide-react';

interface ARCanvasProps {
  fabricColorHex: string;
  woodColorHex: string;
  widthCm?: number;
}

interface InteractiveSofaProps {
  fabricColorHex: string;
  woodColorHex: string;
  widthCm: number;
  targetPosition: [number, number, number];
  setTargetPosition: React.Dispatch<React.SetStateAction<[number, number, number]>>;
  targetRotation: number;
  setTargetRotation: React.Dispatch<React.SetStateAction<number>>;
  stage: 'intro' | 'scanning' | 'placed';
}

function InteractiveSofa({
  fabricColorHex,
  woodColorHex,
  widthCm,
  targetPosition,
  setTargetPosition,
  targetRotation,
  setTargetRotation,
  stage
}: InteractiveSofaProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [isDragging, setIsDragging] = useState(false);
  const { raycaster, camera, pointer } = useThree();

  // Smoothly lerp towards target position and rotation in the animation frame
  useFrame((state, delta) => {
    if (groupRef.current && stage === 'placed') {
      // Smooth position lerp
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPosition[0], 0.15);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPosition[1], 0.15);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetPosition[2], 0.15);

      // Smooth rotation lerp
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation, 0.15);
    }
  });

  return (
    <group>
      {/* 
        Broad ground plane for clicking/dragging on the floor. 
        Matches the visual ground level in the empty background image.
      */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.85, 0]}
        onPointerDown={(e) => {
          if (stage !== 'placed') return;
          e.stopPropagation();
          // Move target position to the clicked point on the floor
          setTargetPosition([e.point.x, -0.65, e.point.z]);
        }}
      >
        <planeGeometry args={[150, 150]} />
        <meshBasicMaterial transparent opacity={0.0} depthWrite={false} />
      </mesh>

      {/* Main Sofa Mesh group with direct dragging support */}
      <group
        ref={groupRef}
        position={[0, -0.65, -0.4]} // resting floor position
        onPointerDown={(e) => {
          if (stage !== 'placed') return;
          e.stopPropagation();
          setIsDragging(true);
          // Capture pointer for smooth dragging even off-mesh
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerUp={(e) => {
          if (stage !== 'placed') return;
          e.stopPropagation();
          setIsDragging(false);
          (e.target as HTMLElement).releasePointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (isDragging && stage === 'placed') {
            e.stopPropagation();
            // Project raycast onto the floor plane at y = -0.65 using camera and pointer
            raycaster.setFromCamera(pointer, camera);
            const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.65);
            const intersectVec = new THREE.Vector3();
            raycaster.ray.intersectPlane(floorPlane, intersectVec);
            
            // Constrain movement area to keep it within view bounds
            const constrainedX = THREE.MathUtils.clamp(intersectVec.x, -2.5, 2.5);
            const constrainedZ = THREE.MathUtils.clamp(intersectVec.z, -2.0, 1.0);
            
            setTargetPosition([constrainedX, -0.65, constrainedZ]);
          }
        }}
      >
        <SofaModel
          fabricColorHex={fabricColorHex}
          woodColorHex={woodColorHex}
          widthCm={widthCm}
          autoRotate={false} // Interactive control active
        />
      </group>
    </group>
  );
}

export function ARCanvas({ fabricColorHex, woodColorHex, widthCm = 248 }: ARCanvasProps) {
  const { adminSettings } = useConfigStore();
  const arBgUrl = adminSettings?.arBgUrl || 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200';

  const [stage, setStage] = useState<'intro' | 'scanning' | 'placed'>('intro');
  const [targetPosition, setTargetPosition] = useState<[number, number, number]>([0, -0.65, -0.4]);
  const [targetRotation, setTargetRotation] = useState<number>(0.2); // slight initial angle looks best
  const containerRef = useRef<HTMLDivElement>(null);

  // Keyboard and step sizes
  const STEP = 0.12; // translation distance in meters (12cm)
  const ROT_STEP = 0.25; // rotation step in radians

  useEffect(() => {
    // Stage sequence simulated loading
    const timer1 = setTimeout(() => {
      setStage('scanning');
    }, 1200);

    const timer2 = setTimeout(() => {
      setStage('placed');
    }, 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Keyboard Translation & Rotation Handler
  useEffect(() => {
    if (stage !== 'placed') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      // Avoid scrolling on arrow press
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(e.key)) {
        e.preventDefault();
      }

      switch (key) {
        // Translations
        case 'arrowleft':
        case 'a':
          setTargetPosition((prev) => [Math.max(prev[0] - STEP, -2.5), prev[1], prev[2]]);
          break;
        case 'arrowright':
        case 'd':
          setTargetPosition((prev) => [Math.min(prev[0] + STEP, 2.5), prev[1], prev[2]]);
          break;
        case 'arrowup':
        case 'w':
          setTargetPosition((prev) => [prev[0], prev[1], Math.max(prev[2] - STEP, -2.0)]);
          break;
        case 'arrowdown':
        case 's':
          setTargetPosition((prev) => [prev[0], prev[1], Math.min(prev[2] + STEP, 1.0)]);
          break;

        // Rotations
        case 'q':
          setTargetRotation((prev) => prev - ROT_STEP);
          break;
        case 'e':
          setTargetRotation((prev) => prev + ROT_STEP);
          break;

        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [stage]);

  // On-screen Button Actions
  const handleMove = (direction: 'up' | 'down' | 'left' | 'right') => {
    switch (direction) {
      case 'left':
        setTargetPosition((prev) => [Math.max(prev[0] - STEP, -2.5), prev[1], prev[2]]);
        break;
      case 'right':
        setTargetPosition((prev) => [Math.min(prev[0] + STEP, 2.5), prev[1], prev[2]]);
        break;
      case 'up':
        setTargetPosition((prev) => [prev[0], prev[1], Math.max(prev[2] - STEP, -2.0)]);
        break;
      case 'down':
        setTargetPosition((prev) => [prev[0], prev[1], Math.min(prev[2] + STEP, 1.0)]);
        break;
    }
  };

  const handleRotate = (dir: 'left' | 'right') => {
    setTargetRotation((prev) => prev + (dir === 'left' ? -ROT_STEP : ROT_STEP));
  };

  const handleReset = () => {
    setTargetPosition([0, -0.65, -0.4]);
    setTargetRotation(0.2);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[60vh] md:h-[75vh] overflow-hidden bg-neutral-900 border-2 border-[#1a1a1a] rounded-[2px]"
    >
      {/* Spacious Empty Parquet Room Background for placing couch on floor */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{
          backgroundImage: `url('${arBgUrl}')`,
          filter: 'brightness(0.9) contrast(1.02)'
        }}
      />

      {/* AR Scanning Grid overlay */}
      {stage === 'scanning' && (
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: '100%' }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-x-0 h-[4px] bg-[#ea580c] shadow-[0_0_20px_#ea580c] z-10"
        />
      )}

      {/* Grid Mesh Effect during scan */}
      {stage === 'scanning' && (
        <div className="absolute inset-0 bg-[linear-gradient(rgba(234,88,12,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(234,88,12,0.1)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      )}

      {/* Dynamic Floor Shadow beneath couch */}
      {stage === 'placed' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.8, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            transform: `translate(-50%, 0) translate(${targetPosition[0] * 120}px, ${targetPosition[2] * 40}px) scale(${1 - targetPosition[2] * 0.15})`
          }}
          className="absolute bottom-[24%] left-1/2 w-[65%] h-[40px] bg-black/45 rounded-[50%] blur-xl pointer-events-none z-10 transition-transform duration-300"
        />
      )}

      {/* 3D Canvas Overlay containing model & floor click detection */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={stage === 'placed' ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.25, 0.1, 0, 1] }}
        className="absolute inset-0 z-20"
      >
        <NovelleRenderer mode="ar" transparent={true}>
          <InteractiveSofa
            fabricColorHex={fabricColorHex}
            woodColorHex={woodColorHex}
            widthCm={widthCm}
            targetPosition={targetPosition}
            setTargetPosition={setTargetPosition}
            targetRotation={targetRotation}
            setTargetRotation={setTargetRotation}
            stage={stage}
          />
        </NovelleRenderer>
      </motion.div>

      {/* ON-SCREEN PREMIUM CONTROL PAD (HUD) */}
      <AnimatePresence>
        {stage === 'placed' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute bottom-4 left-4 z-30 bg-[#1a1a1a]/95 text-white p-4 rounded-[2px] border-2 border-[#ea580c] shadow-2xl flex flex-col gap-4 max-w-[280px] backdrop-blur-md"
          >
            <div>
              <span className="text-[9px] font-display tracking-[0.2em] text-[#ea580c] uppercase font-black block">
                SPATIAL CONSOLE
              </span>
              <span className="text-[11px] font-sans font-bold text-neutral-300 uppercase tracking-wider block mt-0.5">
                Model Position & Orientation
              </span>
            </div>

            {/* Translation Arrows Compass */}
            <div className="flex flex-col items-center gap-1">
              <button 
                onClick={() => handleMove('up')}
                title="Move sofa forward"
                className="p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded transition-colors active:scale-95"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <div className="flex gap-4">
                <button 
                  onClick={() => handleMove('left')}
                  title="Move sofa left"
                  className="p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded transition-colors active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleReset}
                  title="Reset to center"
                  className="p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-[#ea580c] hover:text-white rounded transition-colors active:scale-95 flex items-center justify-center"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleMove('right')}
                  title="Move sofa right"
                  className="p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded transition-colors active:scale-95"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={() => handleMove('down')}
                title="Move sofa backward"
                className="p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded transition-colors active:scale-95"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

            {/* Rotations and Offsets */}
            <div className="flex justify-between items-center pt-2 border-t border-neutral-800 text-[10px] font-mono">
              <span className="text-neutral-400 font-bold">X: {(targetPosition[0] * 100).toFixed(0)}cm</span>
              <span className="text-neutral-400 font-bold">Z: {(targetPosition[2] * 100).toFixed(0)}cm</span>
              <span className="text-neutral-400 font-bold">Angle: {((targetRotation * 180) / Math.PI).toFixed(0)}°</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleRotate('left')}
                className="flex items-center justify-center gap-1.5 py-1.5 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded text-[10px] font-display font-black uppercase tracking-wider transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Rotate L
              </button>
              <button
                onClick={() => handleRotate('right')}
                className="flex items-center justify-center gap-1.5 py-1.5 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded text-[10px] font-display font-black uppercase tracking-wider transition-colors"
              >
                <RotateCw className="w-3 h-3" />
                Rotate R
              </button>
            </div>

            {/* Micro Interaction Tooltips */}
            <div className="pt-2 border-t border-neutral-800 text-[9px] text-neutral-400 space-y-1 font-sans font-semibold uppercase tracking-wider">
              <div className="flex items-center gap-1.5">
                <MousePointerClick className="w-3 h-3 text-[#ea580c]" />
                <span>Click floor to place, or drag model</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Keyboard className="w-3 h-3 text-[#ea580c]" />
                <span>Keys: WASD / Arrows, Q/E to rotate</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay AR Guidance text */}
      <div className="absolute bottom-6 inset-x-0 flex flex-col items-center justify-center pointer-events-none z-30">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.95, y: 0 }}
          transition={{ delay: 1.5 }}
          className="bg-[#1a1a1a]/95 px-5 py-2.5 rounded-[2px] border-2 border-[#ea580c] shadow-2xl backdrop-blur-md max-w-[90%] text-center"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#fafaf9] font-display font-black">
            {stage === 'intro' && 'Initializing Spatial Blueprint Camera...'}
            {stage === 'scanning' && 'Analyzing Floor Plane & Dimensions...'}
            {stage === 'placed' && '✓ Spacial Blueprint Grounded · Freespace Floor Active'}
          </span>
        </motion.div>
      </div>

      {/* Simulated Scanner Reticle */}
      {stage !== 'placed' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-24 h-24 border-2 border-dashed border-[#ea580c]/50 rounded-full animate-spin duration-1000" />
          <div className="w-16 h-16 border-2 border-[#ea580c]/40 rounded-full animate-ping duration-1000 absolute" />
          <div className="w-4 h-4 border-2 border-[#ea580c] rounded-full bg-[#ea580c]/20" />
        </div>
      )}
    </div>
  );
}
