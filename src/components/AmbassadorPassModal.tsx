import { useState } from 'react';
import { X, Sparkles, Check, Download, ShieldCheck, QrCode } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface AmbassadorPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  color: string;
}

export function AmbassadorPassModal({
  isOpen,
  onClose,
  color,
}: AmbassadorPassModalProps) {
  const [name, setName] = useState('Alex Rivera');
  const [college, setCollege] = useState('IIT Bombay');
  const [passId] = useState(`TF-2026-${Math.floor(100000 + Math.random() * 900000)}`);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    soundEngine.playClick();
    setCopied(true);
    navigator.clipboard?.writeText(
      `Techfest 2026 Ambassador Pass: ${name} (${college}) ID: ${passId}`
    );
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-[#090d16] border border-cyan-500/30 rounded-2xl p-6 shadow-2xl text-slate-100 overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 relative z-10">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold tracking-wider text-white">
              Techfest 3D Digital Access Pass
            </h2>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Inputs */}
        <div className="my-5 space-y-3 relative z-10">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Ambassador Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-900/80 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              College / Institute
            </label>
            <input
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-900/80 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
              placeholder="e.g. IIT Bombay"
            />
          </div>
        </div>

        {/* Holographic 3D Digital Pass Card */}
        <div className="relative z-10 p-5 rounded-2xl bg-gradient-to-br from-slate-900/90 via-[#0b1329]/90 to-slate-950 border border-cyan-500/40 shadow-xl overflow-hidden group transition-all duration-300">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-bold">
                TECHFEST IIT BOMBAY
              </div>
              <div className="text-base font-extrabold text-white mt-0.5 tracking-wide">
                COLLEGE AMBASSADOR
              </div>
            </div>
            <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>

          <div className="mt-5 space-y-1">
            <div className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300">
              {name || 'Participant Name'}
            </div>
            <div className="text-xs text-slate-400 font-medium">
              {college || 'University Institution'}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
            <div className="font-mono text-xs text-cyan-400/90 tracking-wider">
              {passId}
            </div>
            <div className="flex items-center space-x-1.5 text-xs text-slate-400 bg-slate-800/50 px-2.5 py-1 rounded-lg">
              <QrCode className="w-3.5 h-3.5 text-cyan-400" />
              <span>3D-VERIFIED</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-end space-x-3 relative z-10">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-400" />
                <span>Copied Pass Details!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Copy Pass Info</span>
              </>
            )}
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-cyan-500/20"
          >
            Confirm & Enter Techfest
          </button>
        </div>
      </div>
    </div>
  );
}
