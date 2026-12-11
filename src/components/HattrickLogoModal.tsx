import React, { useState } from "react";
import { Download, X, Eye, Image as ImageIcon, Tv } from "lucide-react";
import fayyoHeroBannerImg from "../assets/images/fayyo_hero_final_trio_1797003680755.jpg";
import { FayyoStandaloneLogo, FAYYO_LOGO_SRC } from "./HattrickLogo";
import BunaLogo from "./BunaLogo";

interface HattrickLogoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HattrickLogoModal: React.FC<HattrickLogoModalProps> = ({ isOpen, onClose }) => {
  const [activeView, setActiveView] = useState<"hero_banner" | "official_logo" | "full_lockup">("official_logo");

  if (!isOpen) return null;

  const handleDownloadAsset = (url: string, filename: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#111111] border border-amber-500/30 rounded-3xl shadow-[0_0_80px_rgba(212,175,55,0.2)] overflow-hidden my-auto">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-[#161616]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <div>
              <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
                FAYYO CAFÉ Brand Asset Suite
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  Official Assets
                </span>
              </h2>
              <p className="text-xs text-stone-400">
                Hawassa, Ethiopia • Café & Sports Lounge Corporate Identity
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-full hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-stone-800 bg-[#141414] text-xs overflow-x-auto">
          <button
            onClick={() => setActiveView("official_logo")}
            className={`px-3 py-2 rounded-t-lg font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeView === "official_logo"
                ? "bg-[#1f1f1f] text-amber-300 border-t-2 border-amber-400"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <ImageIcon size={14} />
            <span>Official Standalone Logo (3000×3000 PNG)</span>
          </button>

          <button
            onClick={() => setActiveView("full_lockup")}
            className={`px-3 py-2 rounded-t-lg font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeView === "full_lockup"
                ? "bg-[#1f1f1f] text-amber-300 border-t-2 border-amber-400"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <Eye size={14} />
            <span>Header Horizontal Lockup</span>
          </button>

          <button
            onClick={() => setActiveView("hero_banner")}
            className={`px-3 py-2 rounded-t-lg font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeView === "hero_banner"
                ? "bg-[#1f1f1f] text-cyan-300 border-t-2 border-cyan-400"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <Tv size={14} className="text-cyan-400" />
            <span>Realistic Hero Banner (1376×768)</span>
          </button>
        </div>

        {/* Modal Main Content */}
        <div className="p-6 flex flex-col gap-6">
          {/* Main Visual Display Canvas */}
          <div
            className={`w-full rounded-2xl overflow-hidden border-2 border-stone-800 flex items-center justify-center p-6 sm:p-10 transition-colors duration-300 min-h-[320px] ${
              activeView === "hero_banner" ? "bg-[#050b14]" : "bg-[#1a3e29]"
            }`}
          >
            {activeView === "official_logo" && (
              <div className="flex flex-col items-center gap-4">
                <FayyoStandaloneLogo theme="dark" className="h-64 sm:h-72" alt="Fayyo Café Official Logo" />
                <span className="text-[11px] font-mono text-amber-300 font-bold">
                  Official Standalone Transparent PNG (Pure White Text) • 3000×3000 High Resolution
                </span>
              </div>
            )}

            {activeView === "full_lockup" && (
              <div className="flex flex-col items-center gap-4">
                <BunaLogo size="lg" theme="dark" variant="horizontal" />
                <span className="text-[11px] font-mono text-amber-300 font-bold">
                  Top Navigation Header Lockup Preview
                </span>
              </div>
            )}

            {activeView === "hero_banner" && (
              <div className="w-full flex flex-col items-center">
                <img
                  src={fayyoHeroBannerImg}
                  alt="Fayyo Café Realistic Matchday Hero Graphic"
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[460px] object-contain rounded-xl shadow-2xl border border-cyan-500/30"
                />
                <span className="text-[11px] font-mono text-cyan-400 mt-2 font-bold">
                  Official 16:9 Cinematic Digital Artwork (1376×768)
                </span>
              </div>
            )}
          </div>

          {/* Action Buttons Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => handleDownloadAsset(FAYYO_LOGO_SRC, "fayyo-cafe-logo-white-text.png")}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs transition-colors shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Official Logo PNG (White Text)</span>
            </button>

            <button
              onClick={() => handleDownloadAsset(fayyoHeroBannerImg, "fayyo-cafe-dstv-hero-banner.jpg")}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-stone-950 font-black text-xs transition-colors shadow-lg shadow-cyan-500/25 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download 1376×768 Hero Banner</span>
            </button>
          </div>

          {/* Guidelines & Spec Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-stone-300">
            <div className="p-4 rounded-xl bg-[#161616] border border-stone-800">
              <h4 className="font-bold text-white mb-1.5 text-sm flex items-center gap-1.5">
                <span className="text-amber-400">☕</span> Standalone Brand Mark
              </h4>
              <p className="text-stone-400 leading-relaxed">
                Preserved in its original standalone layout featuring the traditional Ethiopian ceramic coffee cup, rising golden steam, and pure white (#FFFFFF) Fayyo Cafe lettering.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#161616] border border-stone-800">
              <h4 className="font-bold text-white mb-1.5 text-sm flex items-center gap-1.5">
                <span className="text-cyan-400">⚽</span> Photorealistic Matchday Action
              </h4>
              <p className="text-stone-400 leading-relaxed">
                Cinematic night stadium sports photography featuring Bukayo Saka, Bruno Fernandes, and Erling Haaland in action under stadium floodlights.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#161616] border border-stone-800">
              <h4 className="font-bold text-white mb-1.5 text-sm flex items-center gap-1.5">
                <span className="text-amber-400">📍</span> Hawassa, Ethiopia
              </h4>
              <p className="text-stone-400 leading-relaxed">
                Clean, high-contrast brand identity pairing pure white (#FFFFFF) logo typography with deep Ethiopian highland forest-green backgrounds across every screen.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HattrickLogoModal;
