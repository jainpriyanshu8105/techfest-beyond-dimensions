import { useState } from 'react';
import {
  Sparkles,
  MousePointer,
  Box,
  CircleDot,
  Radio,
  Zap,
  Activity,
  Maximize2,
  RefreshCw,
  Layers,
} from 'lucide-react';
import { TouchFutureScene } from './3d/TouchFutureScene';
import { GeometryType, ThemeConfig } from '../types';
import { soundEngine } from '../utils/audio';

interface InteractiveObjectProps {
  theme: ThemeConfig;
}

export function InteractiveObject({ theme }: InteractiveObjectProps) {
  const [geometry, setGeometry] = useState<GeometryType>('torus');
  const [wireframe, setWireframe] = useState(false);
  const [glowIntensity, setGlowIntensity] = useState(1.4);
  const [rotationSpeed, setRotationSpeed] = useState(1.0);
  const [meshStats, setMeshStats] = useState({
    vertices: 1600,
    faces: 3200,
    rotationX: 45,
    rotationY: 90,
  });

  const geometries: { id: GeometryType; label: string; icon: typeof Box }[] = [
    { id: 'core', label: 'Quantum Core', icon: CircleDot },
    { id: 'torus', label: 'Torus Knot', icon: Radio },
    { id: 'icosahedron', label: 'Cyber Icosahedron', icon: Layers },
    { id: 'hypercube', label: 'Hypercube', icon: Box },
  ];

  return (
    <section
      id="interactive"
      className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive 3D Laboratory</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
          TOUCH THE FUTURE
        </h2>
        <p className="mt-4 text-sm sm:text-base text-slate-400">
          Click and drag directly on the 3D viewport to freely orbit the camera. Hover to illuminate the photon field, and switch geometric topologies in real-time.
        </p>
      </div>

      {/* Main 3D Interactive Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl bg-[#090d18]/90 border border-cyan-500/30 p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.15)] relative overflow-hidden backdrop-blur-md">
        {/* Glow ambient accent */}
        <div
          className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full blur-[120px] opacity-25 pointer-events-none"
          style={{ backgroundColor: theme.primary }}
        />

        {/* 3D Canvas Stage (Col 8) */}
        <div className="lg:col-span-8 h-[400px] sm:h-[480px] lg:h-[540px] rounded-2xl bg-gradient-to-b from-[#060913] via-[#040711] to-[#020308] border border-slate-800 relative overflow-hidden flex items-center justify-center">
          <TouchFutureScene
            geometry={geometry}
            wireframe={wireframe}
            color={theme.threeColor}
            glowIntensity={glowIntensity}
            rotationSpeed={rotationSpeed}
            onMeshStats={setMeshStats}
          />

          {/* Interactive Instructions Overlay */}
          <div className="absolute top-4 left-4 flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/80 backdrop-blur-md text-[11px] font-mono text-cyan-300 pointer-events-none">
            <MousePointer className="w-3.5 h-3.5 animate-pulse" />
            <span>Drag to Orbit • Click to Shockwave Pulse</span>
          </div>

          {/* Real-time Telemetry Card */}
          <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-slate-950/85 border border-slate-800 backdrop-blur-md text-xs font-mono text-slate-300 space-y-1">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-[11px] mb-1">
              <Activity className="w-3.5 h-3.5" />
              <span>LIVE MESH STATS</span>
            </div>
            <div className="flex space-x-4 text-[11px]">
              <div>
                Verts: <span className="text-white font-bold">{meshStats.vertices}</span>
              </div>
              <div>
                Faces: <span className="text-white font-bold">{meshStats.faces}</span>
              </div>
              <div>
                Rot: <span className="text-cyan-300">{meshStats.rotationY}°</span>
              </div>
            </div>
          </div>
        </div>

        {/* Control Sidebar (Col 4) */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Maximize2 className="w-4 h-4 text-cyan-400" />
                Mesh Parameters
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                WebGL 2.0
              </span>
            </div>

            {/* Geometry Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                Select 3D Geometry
              </label>
              <div className="grid grid-cols-2 gap-2">
                {geometries.map((g) => {
                  const Icon = g.icon;
                  const isSelected = geometry === g.id;
                  return (
                    <button
                      key={g.id}
                      onClick={() => {
                        soundEngine.playHover();
                        setGeometry(g.id);
                      }}
                      className={`flex items-center space-x-2 p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                        isSelected
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm'
                          : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{g.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wireframe Mode Toggle */}
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white">Wireframe Shading</div>
                <div className="text-[11px] text-slate-400">Expose polygon triangulation</div>
              </div>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setWireframe(!wireframe);
                }}
                className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${
                  wireframe ? 'bg-cyan-500' : 'bg-slate-800'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    wireframe ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Glow Intensity Slider */}
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-300">Emissive Glow</span>
                <span className="font-mono text-cyan-400 font-bold">
                  {(glowIntensity * 100).toFixed(0)}%
                </span>
              </div>
              <input
                type="range"
                min="0.2"
                max="3.0"
                step="0.1"
                value={glowIntensity}
                onChange={(e) => setGlowIntensity(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Rotation Speed Slider */}
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-300">Kinematic Spin Speed</span>
                <span className="font-mono text-cyan-400 font-bold">
                  {rotationSpeed.toFixed(1)}x
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="3.0"
                step="0.1"
                value={rotationSpeed}
                onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>
          </div>

          {/* Quick Action Button */}
          <button
            onClick={() => {
              soundEngine.playPulse();
              // Reset to standard defaults
              setGeometry('torus');
              setWireframe(false);
              setGlowIntensity(1.4);
              setRotationSpeed(1.0);
            }}
            className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors border border-slate-700"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Laboratory Defaults</span>
          </button>
        </div>
      </div>
    </section>
  );
}
