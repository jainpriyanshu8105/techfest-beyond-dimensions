import { useState } from 'react';
import {
  BookOpen,
  Code2,
  Box,
  Layers,
  MousePointer,
  RotateCw,
  Sliders,
  Terminal,
  X,
  Sparkles,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface LearningGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface GuideTopic {
  id: string;
  title: string;
  category: string;
  icon: typeof Box;
  summary: string;
  explanation: string;
  codeSnippet?: string;
  tips: string[];
}

const GUIDE_TOPICS: GuideTopic[] = [
  {
    id: 'threejs',
    title: '1. What is Three.js?',
    category: 'Core Concept',
    icon: Box,
    summary: 'The industry-standard JavaScript library for rendering 3D graphics in the browser using WebGL.',
    explanation:
      'Three.js is a powerful JavaScript 3D engine that sits on top of WebGL. Directly writing WebGL requires hundreds of lines of complex shader and matrix math just to draw a single triangle. Three.js gives you intuitive abstractions like Scenes, Cameras, Lights, Geometries, and Materials so you can render high-performance 3D graphics with standard JavaScript.',
    codeSnippet: `// Standard Three.js workflow:
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });

// Mesh = Geometry (shape) + Material (appearance)
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x38bdf8 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);`,
    tips: [
      'Three.js uses hardware GPU acceleration via WebGL/WebGPU.',
      'Everything you see in 3D exists inside a 3D coordinate system (X: left/right, Y: up/down, Z: forward/back).',
    ],
  },
  {
    id: 'r3f',
    title: '2. What React Three Fiber (R3F) Does',
    category: 'React Integration',
    icon: Layers,
    summary: 'A declarative React renderer for Three.js, turning 3D objects into standard reusable React components.',
    explanation:
      'React Three Fiber (R3F) is NOT a wrapper with performance overhead—it is a true React reconciler that compiles JSX directly into Three.js objects! Instead of manually calling `scene.add(mesh)` and managing imperatively created objects, you write clean, declarative JSX like `<mesh><boxGeometry /><meshStandardMaterial /></mesh>`. When React props update, R3F instantly updates the underlying 3D scene.',
    codeSnippet: `// In R3F, 3D meshes look just like React components:
function My3DCube() {
  return (
    <mesh position={[0, 1, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#38bdf8" emissive="#0284c7" />
    </mesh>
  );
}`,
    tips: [
      'Every Three.js class (e.g. THREE.Mesh) becomes a lowercase JSX tag (`<mesh>`).',
      'Props map directly to Three.js properties: `position={[x, y, z]}`, `scale={1.5}`.',
    ],
  },
  {
    id: 'canvas',
    title: '3. What <Canvas> Does',
    category: 'Architecture',
    icon: Code2,
    summary: 'The gateway component where the 3D WebGL context, camera, and render loop live.',
    explanation:
      'The `<Canvas>` component is the root container provided by `@react-three/fiber`. It automatically creates the HTML5 `<canvas>` DOM element, sets up the WebGLRenderer, positions the camera, and boots a continuous 60fps render loop (`requestAnimationFrame`). All 3D objects must live inside `<Canvas>`.',
    codeSnippet: `<Canvas
  camera={{ position: [0, 0, 5], fov: 45 }}
  dpr={[1, 2]} // Crisp rendering on high-DPI retina displays
  gl={{ antialias: true, alpha: true }} // Transparent background
>
  <ambientLight intensity={0.5} />
  <pointLight position={[10, 10, 10]} intensity={1.5} color="#38bdf8" />
  <My3DObject />
</Canvas>`,
    tips: [
      'Normal HTML elements (<div>, <button>) cannot go directly inside Canvas unless using `<Html>` from `@react-three/drei`.',
      'The Canvas automatically resizes when its parent CSS container changes size.',
    ],
  },
  {
    id: 'creation',
    title: '4. How 3D Objects are Created',
    category: '3D Math & Geometry',
    icon: Sparkles,
    summary: 'A 3D Object is a <mesh> constructed from a Geometry (vertices) and a Material (shading/color).',
    explanation:
      'In 3D computer graphics, every visible solid object is called a Mesh. A Mesh requires two distinct ingredients:\n1. Geometry: The mathematical wireframe structure made of vertices (points) and triangles.\n2. Material: The visual shader skin defining color, metallic reflection, roughness, emissive glow, and wireframe mode.',
    codeSnippet: `<mesh scale={1.2}>
  {/* 1. The Shape (args: [radius, detail]) */}
  <icosahedronGeometry args={[1.2, 2]} />

  {/* 2. The Visual Skin */}
  <meshStandardMaterial
    color="#38bdf8"
    emissive="#0284c7"
    emissiveIntensity={1.5}
    metalness={0.9}
    roughness={0.2}
  />
</mesh>`,
    tips: [
      'Use `meshStandardMaterial` for realistic lighting calculations.',
      'Use `emissiveIntensity` to create vivid neon and sci-fi glowing effects.',
    ],
  },
  {
    id: 'rotation',
    title: '5. How Rotation Works',
    category: 'Animation',
    icon: RotateCw,
    summary: 'Frame-by-frame updates inside the `useFrame` hook using delta time.',
    explanation:
      'To animate 3D objects smoothly, R3F provides the `useFrame((state, delta) => {})` hook. It executes on every single frame before rendering. By attaching a React `useRef` to a mesh and adding `delta * speed` to `mesh.rotation.y`, the object spins continuously and independent of computer framerate.',
    codeSnippet: `const meshRef = useRef<THREE.Mesh>(null);

useFrame((state, delta) => {
  if (meshRef.current) {
    // delta is the exact seconds elapsed between frames (~0.016s at 60fps)
    meshRef.current.rotation.y += delta * 0.5; // Spins on Y-axis
    meshRef.current.rotation.x += delta * 0.2; // Tilts on X-axis
  }
});`,
    tips: [
      'Always multiply by `delta` so animation speed is consistent across 60Hz, 120Hz, or 144Hz monitors.',
      'Rotations in Three.js are measured in Radians (`Math.PI` = 180 degrees, `Math.PI * 2` = 360 degrees).',
    ],
  },
  {
    id: 'mouse',
    title: '6. How Mouse Interaction Works',
    category: 'Interactivity',
    icon: MousePointer,
    summary: 'Raycasting and pointer tracking mapped to 3D rotation and events.',
    explanation:
      'Three.js uses a technique called Raycasting. When you hover over or click a 3D mesh, R3F fires familiar React synthetic events (`onPointerOver`, `onPointerOut`, `onClick`). For smooth cursor tilting, we read `state.pointer.x` (-1 to +1) inside `useFrame` and use linear interpolation (`THREE.MathUtils.lerp`) to gently tilt the 3D model toward your cursor.',
    codeSnippet: `useFrame((state, delta) => {
  // state.pointer has normalized coordinates: X from -1 to 1, Y from -1 to 1
  const targetX = (state.pointer.x * Math.PI) / 4;
  const targetY = (-state.pointer.y * Math.PI) / 4;

  if (groupRef.current) {
    // Lerp provides silky-smooth damping lag
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetX,
      delta * 3
    );
  }
});

return (
  <mesh
    onPointerOver={() => setHovered(true)}
    onPointerOut={() => setHovered(false)}
    onClick={() => setPulse(1)}
  />
);`,
    tips: [
      'Linear interpolation (`lerp`) eliminates jittery mouse movements.',
      'React Three Fiber handles Raycaster ray calculations behind the scenes.',
    ],
  },
  {
    id: 'scroll',
    title: '7. How Scroll Animation Works',
    category: 'Scroll Experience',
    icon: Sliders,
    summary: 'Linking window scroll percentage (0% to 100%) to 3D transformations.',
    explanation:
      'In our Techfest app, as the user scrolls down the page, we calculate the scroll progress percentage (`scrollProgress` between 0.0 and 1.0). We pass this value into our 3D component. Inside `useFrame`, we calculate target rotations and camera depths from this progress, causing the 3D object to morph, spin, and re-orient in real-time as you scroll.',
    codeSnippet: `// 1. Calculate scroll progress in React:
const progress = window.scrollY / (documentHeight - windowHeight);

// 2. Drive 3D transformations from progress:
useFrame((state, delta) => {
  const targetRotation = scrollProgress * Math.PI * 4; // 2 full spins
  mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetRotation, delta * 4);

  // Camera zooms in as you scroll
  state.camera.position.z = 5.5 - scrollProgress * 1.5;
});`,
    tips: [
      'You can also control mesh scale to create seamless morphing between different 3D shapes on scroll.',
      'Check out the "Scroll-Based 3D Section" on this page for a live interactive demo.',
    ],
  },
  {
    id: 'communication',
    title: '8. How Components Communicate',
    category: 'Architecture',
    icon: Layers,
    summary: 'Standard React Props and State seamlessly pass data into the 3D Canvas.',
    explanation:
      'Because R3F components are standard React components, they share state via props, hooks, and context just like HTML elements. In our app, selecting a new neon theme color in the Navbar updates React state in `App.tsx`, which immediately flows into `<HeroScene color={theme.threeColor} />` and re-shades the 3D materials in real-time.',
    codeSnippet: `// In App.tsx:
const [theme, setTheme] = useState(CYAN_THEME);

return (
  <>
    <Navbar onSelectTheme={setTheme} />
    <HeroScene color={theme.threeColor} emissive={theme.threeEmissive} />
  </>
);`,
    tips: [
      'Keep heavy animation state (like continuous rotation) in `useRef` or `useFrame` to prevent unnecessary React re-renders.',
      'Pass discrete UI triggers (color, wireframe toggle, active geometry) via React props.',
    ],
  },
  {
    id: 'running',
    title: '9. How to Run & Build the Project',
    category: 'Developer Workflow',
    icon: Terminal,
    summary: 'Run the Vite development server or build an optimized static production bundle.',
    explanation:
      'This project is built on Vite and React. You can clone the project, install dependencies, and run it locally with standard npm commands.',
    codeSnippet: `# 1. Install dependencies
npm install

# 2. Run local development server (with instant fast reload)
npm run dev

# 3. Build for production (outputs optimized static files to /dist)
npm run build

# 4. Preview the production build
npm run preview`,
    tips: [
      'Port 3000 is used by default in this environment.',
      'Production build produces optimized WebGL shaders and minified bundle code.',
    ],
  },
  {
    id: 'customizing',
    title: '10. How to Modify the 3D Objects',
    category: 'Hands-on Practice',
    icon: Code2,
    summary: 'Quick guide to customizing geometries, glow colors, speeds, and lights.',
    explanation:
      'You can easily customize any 3D object in this project by editing the geometry or material properties in `/src/components/3d/` files.',
    codeSnippet: `// Experiment 1: Change to a Torus Knot (Donut braid)
<torusKnotGeometry args={[1.0, 0.3, 100, 16]} />

// Experiment 2: Turn on Neon Wireframe
<meshStandardMaterial
  color="#22c55e"
  emissive="#16a34a"
  emissiveIntensity={2.0}
  wireframe={true}
/>

// Experiment 3: Increase Orbit Speed
useFrame((state, delta) => {
  meshRef.current.rotation.y += delta * 1.5; // Faster spin!
});`,
    tips: [
      'Try mixing different geometries inside a single `<group>` for intricate futuristic sci-fi artifacts.',
      'Adjust `<ambientLight>` and `<pointLight>` to change the mood from cyberpunk dark to high-contrast sci-fi.',
    ],
  },
];

export function LearningGuideModal({ isOpen, onClose }: LearningGuideModalProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('threejs');

  if (!isOpen) return null;

  const currentTopic =
    GUIDE_TOPICS.find((t) => t.id === selectedTopicId) || GUIDE_TOPICS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-5xl h-[85vh] bg-[#090d16] border border-cyan-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0c121e]">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
                Techfest 3D Web Development Learning Guide
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Beginner Friendly
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Master Three.js, React Three Fiber, WebGL Math & 3D Interactivity
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Close Guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - 2 Columns */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Sidebar Topics */}
          <div className="w-full md:w-80 border-r border-slate-800 bg-[#070a11] overflow-y-auto p-3 space-y-1">
            <div className="px-3 py-2 text-[11px] font-bold text-cyan-400/80 uppercase tracking-wider">
              Core 3D Topics
            </div>
            {GUIDE_TOPICS.map((topic) => {
              const isSelected = topic.id === selectedTopicId;
              const Icon = topic.icon;
              return (
                <button
                  key={topic.id}
                  onClick={() => {
                    soundEngine.playHover();
                    setSelectedTopicId(topic.id);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs transition-all ${
                    isSelected
                      ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-semibold shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-cyan-400' : 'text-slate-500'
                      }`}
                    />
                    <span className="truncate">{topic.title}</span>
                  </div>
                  {isSelected && <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto p-6 bg-[#090d16] space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {currentTopic.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-wide">
                {currentTopic.title}
              </h3>
              <p className="text-sm text-cyan-300/90 mt-1 font-medium">
                {currentTopic.summary}
              </p>
            </div>

            {/* Explanation */}
            <div className="bg-[#0f172a]/60 border border-slate-800 rounded-xl p-4 text-sm text-slate-300 leading-relaxed whitespace-pre-line">
              {currentTopic.explanation}
            </div>

            {/* Code Snippet */}
            {currentTopic.codeSnippet && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono flex items-center gap-1.5 text-cyan-400">
                    <Code2 className="w-3.5 h-3.5" /> Example Code
                  </span>
                  <span className="text-[11px] text-slate-500">TypeScript / JSX</span>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#030712] p-4 font-mono text-xs text-cyan-200 leading-relaxed overflow-x-auto">
                  <pre>{currentTopic.codeSnippet}</pre>
                </div>
              </div>
            )}

            {/* Key Tips */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Key Takeaways & Pro Tips
              </h4>
              <div className="grid gap-2">
                {currentTopic.tips.map((tip, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-2.5 p-3 rounded-lg bg-cyan-950/20 border border-cyan-800/30 text-xs text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-[#070a11] flex items-center justify-between text-xs text-slate-400">
          <span>Techfest IIT Bombay — Task 2: Build in 3D</span>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors"
          >
            Got It! Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
