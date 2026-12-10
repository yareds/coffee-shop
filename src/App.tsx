import React, { useState, useEffect } from "react";
import { 
  Coffee, MapPin, Compass, Sparkles, Award, Users, ShieldAlert,
  Clock, Flame, RefreshCw, Star, Info, Bell, MessageSquare, Check, HelpCircle,
  User, ShieldCheck, LogIn, LogOut, Key, ChevronDown, Menu, X, Trophy, QrCode
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import MatchDayPrize from "./components/MatchDayPrize";
import EthiopianMap from "./components/EthiopianMap";
import BrewTimer from "./components/BrewTimer";
import AromaExplorer from "./components/AromaExplorer";
import CommunityWall from "./components/CommunityWall";
import RouletteGame from "./components/RouletteGame";
import CustomerLoyalty from "./components/CustomerLoyalty";
import CoffeeCupSVG from "./components/CoffeeCupSVG";
import LoginModal from "./components/LoginModal";
import OwnerDashboard from "./components/OwnerDashboard";
import BunaLogo from "./components/BunaLogo";
import HattrickLogoModal from "./components/HattrickLogoModal";
import HattrickHeroBanner from "./components/HattrickHeroBanner";
import PredictionQRCodePage from "./components/PredictionQRCodePage";
import { LoyaltyProfile, AuthUser } from "./types";
import { auth } from "./lib/firebase";
import { onAuthStateChanged, signOut as fbSignOut } from "firebase/auth";

// Helper to get or generate client-side unique device ID
const getDeviceId = () => {
  let id = localStorage.getItem("buna_device_id");
  if (!id) {
    id = "buna_device_" + Math.random().toString(36).substring(2, 15);
    localStorage.setItem("buna_device_id", id);
  }
  return id;
};

interface NavMenuItem {
  id: string;
  icon: string;
  label: string;
  shortLabel: string;
  desc: string;
  badge?: string;
  adminOnly?: boolean;
}

const ALL_MENU_CONFIG: NavMenuItem[] = [
  {
    id: "prize",
    icon: "⚽",
    label: "Match Day Prize",
    shortLabel: "Prize Game",
    desc: "Weekly 3-leg prediction challenge & Buna rewards",
    badge: "Matchday",
  },
  {
    id: "map",
    icon: "🗺",
    label: "Interactive Origin Map",
    shortLabel: "Origin Map",
    desc: "Explore Ethiopian coffee terroirs & regions",
  },
  {
    id: "sensory",
    icon: "🎯",
    label: "Aroma & Brew Guide",
    shortLabel: "Brew Guide",
    desc: "Sensory tasting wheels, ratios & brew timers",
  },
  {
    id: "loyalty",
    icon: "📜",
    label: "Loyalty & Passport",
    shortLabel: "Passport",
    desc: "Digital stamps, beans & origin badges",
  },
  {
    id: "wall",
    icon: "✍",
    label: "Community Wall",
    shortLabel: "Wall",
    desc: "Stories, recipes & community feedback",
  },
  {
    id: "qrcode",
    icon: "📱",
    label: "Prediction QR Code",
    shortLabel: "QR Code",
    desc: "In-store scan code for matchday prediction slip",
    badge: "Scanner",
  },
  {
    id: "owner",
    icon: "👑",
    label: "Admin Operations",
    shortLabel: "Admin",
    desc: "Store controls, inventory & dashboard",
    badge: "Staff",
    adminOnly: true,
  },
];

const INITIAL_LOYALTY: LoyaltyProfile = {
  points: 0,
  level: 'Bronze',
  streak: 1,
  beansCount: 0,
  stampsCount: 0,
  passportStamps: [],
  unlockedBadges: [],
  referralCode: "BUNA-EXPLORER",
  referralsCount: 0,
  signedUp: false,
  hasSpunWheel: false,
  customerName: "Guest",
  customerEmail: "",
  rafflePrize: "",
  hasCollectedPrize: false
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      if (hash === "qrcode" || hash === "qr") return "qrcode";
      if (["prize", "map", "sensory", "loyalty", "wall", "owner"].includes(hash)) return hash;
    }
    return "prize";
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [loyalty, setLoyalty] = useState<LoyaltyProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [promotions, setPromotions] = useState<any[]>([]);

  // Auth & Login State: Default to Guest (Do NOT automatically sign in admin user!)
  const [authUser, setAuthUser] = useState<AuthUser>(() => {
    const saved = localStorage.getItem("buna_auth_user");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.email) {
          if (parsed.role === 'admin' && !localStorage.getItem("buna_admin_token")) {
            parsed.role = 'user';
          }
          if (parsed.role === 'user' || parsed.role === 'admin') return parsed;
        }
      } catch (e) {}
    }
    return { role: 'guest', name: 'Guest Explorer' };
  });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);

  // Toast notification state
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Load user loyalty profile and promo banner items
  const loadProfileAndPromos = async (currentUser?: AuthUser) => {
    const user = currentUser !== undefined ? currentUser : authUser;

    fetch("/api/promotions")
      .then(res => res.json())
      .then(data => {
        if (data && data.promotions) {
          setPromotions(data.promotions);
        }
      })
      .catch(e => console.error(e));

    // Guests: DO NOT fetch /api/loyalty (guests cannot earn, spend or read profiles, and GET must never create a profile)
    if (!user || user.role === 'guest') {
      setLoyalty(INITIAL_LOYALTY);
      setLoading(false);
      return;
    }

    try {
      const token = await auth.currentUser?.getIdToken();
      if (!token) {
        setLoyalty(INITIAL_LOYALTY);
        setLoading(false);
        return;
      }

      const res = await fetch("/api/loyalty", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setLoyalty(data);
      } else {
        setLoyalty(INITIAL_LOYALTY);
      }
    } catch (e) {
      console.error(e);
      setLoyalty(INITIAL_LOYALTY);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfileAndPromos(authUser);
  }, [authUser?.email, authUser?.role]);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        const email = (fbUser.email || "").toLowerCase().trim();
        const configuredAdminEmail = (((import.meta as any).env?.VITE_ADMIN_EMAIL as string) || "yared.abegaz@gmail.com").toLowerCase().trim();
        let isAdmin = false;
        let serverError: string | null = null;

        try {
          const idToken = await fbUser.getIdToken();
          const adminRes = await fetch("/api/owner/google-auth", {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${idToken}`
            }
          });
          const adminData = await adminRes.json().catch(() => null);
          if (adminRes.ok && adminData?.isAdmin === true && adminData?.token) {
            isAdmin = true;
            localStorage.setItem("buna_admin_token", adminData.token);
          } else {
            localStorage.removeItem("buna_admin_token");
            if (adminData?.error) {
              serverError = adminData.error;
            } else if (!adminRes.ok) {
              serverError = `Server returned status ${adminRes.status}`;
            }
          }
        } catch (e: any) {
          console.warn("Admin token sync error:", e);
          localStorage.removeItem("buna_admin_token");
          serverError = e?.message || "Failed to contact authorization server";
        }

        // If the signed-in email equals VITE_ADMIN_EMAIL but the server did not grant admin, show a toast with the server's error (display only, never authorization)
        if (!isAdmin && email === configuredAdminEmail) {
          triggerToast(`Admin access not granted: ${serverError || "Account not authorized by server."}`);
        }

        const targetUsername = fbUser.displayName || (email ? email.split("@")[0] : "Coffee Explorer");

        const u: AuthUser = {
          role: isAdmin ? 'admin' : 'user',
          name: targetUsername,
          email: fbUser.email || targetUsername
        };
        setAuthUser(u);
        localStorage.setItem("buna_auth_user", JSON.stringify(u));
        if (isAdmin) {
          setActiveTab("owner");
        }
      } else {
        // Not authenticated via Firebase: remain as Guest Explorer
        const guest: AuthUser = { role: 'guest', name: 'Guest Explorer' };
        setAuthUser(guest);
        localStorage.removeItem("buna_auth_user");
        localStorage.removeItem("buna_admin_token");
        localStorage.removeItem("buna_admin_pin");
      }
    });
    return () => unsubscribe();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 4500);
  };

  // Called when drink ordered successfully
  const handleDrinkOrdered = (points: number, customMessage?: string) => {
    loadProfileAndPromos();
    triggerToast(customMessage || `☕ Order Placed! Earned +${points} points & 1 Virtual Bean!`);
  };

  // Called when profile saved or coupon claimed
  const handleLoyaltySync = (updatedLoyalty: LoyaltyProfile, message: string) => {
    setLoyalty(updatedLoyalty);
    triggerToast(message);
  };

  const handleStampPassport = async (regionName: string) => {
    if (!authUser || authUser.role === 'guest') {
      setIsLoginModalOpen(true);
      return;
    }
    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) {
        setIsLoginModalOpen(true);
        return;
      }
      const response = await fetch("/api/ethiopia/stamp", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${idToken}`
        },
        body: JSON.stringify({ regionName })
      });
      const data = await response.json();
      if (data.success && data.loyalty) {
        setLoyalty(data.loyalty);
        triggerToast(`🇪🇹 Passport stamped for ${regionName}! (+50 points)`);
      } else if (data.error) {
        triggerToast(data.error);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const selectRegionOnMap = (regionName: string) => {
    setActiveTab("map");
    // The map component has internal scrolling anchors or hooks
    setTimeout(() => {
      const mapEl = document.getElementById("interactive-origin-map");
      if (mapEl) {
        mapEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  const handleLoginSuccess = (user: AuthUser, messageMsg: string, updatedLoyalty?: LoyaltyProfile) => {
    setAuthUser(user);
    localStorage.setItem("buna_auth_user", JSON.stringify(user));
    if (user.role === 'admin') {
      setActiveTab("owner");
    }
    if (updatedLoyalty) {
      setLoyalty(updatedLoyalty);
    } else {
      loadProfileAndPromos(user);
    }
    triggerToast(messageMsg);
  };

  const handleLogout = () => {
    fbSignOut(auth).catch(() => {});
    const guest: AuthUser = { role: 'guest', name: 'Guest Explorer' };
    setAuthUser(guest);
    localStorage.removeItem("buna_auth_user");
    localStorage.removeItem("buna_admin_token");
    localStorage.removeItem("buna_admin_pin");
    if (activeTab === "owner") {
      setActiveTab("prize");
    }
    loadProfileAndPromos(guest);
    triggerToast("Signed out successfully. Now browsing as Guest.");
  };

  useEffect(() => {
    const handleHash = () => {
      if (typeof window === "undefined") return;
      const hash = window.location.hash.replace("#", "");
      if (hash === "qrcode" || hash === "qr") {
        setActiveTab("qrcode");
      } else if (hash === "prize" || hash === "") {
        setActiveTab("prize");
      } else if (["map", "sensory", "loyalty", "wall", "owner"].includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleTabClick = (tabKey: string) => {
    setActiveTab(tabKey);
    if (typeof window !== "undefined") {
      if (tabKey === "qrcode") {
        window.location.hash = "qrcode";
      } else if (tabKey === "prize") {
        if (window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname);
        }
      } else {
        window.location.hash = tabKey;
      }
    }
    setTimeout(() => {
      const el = document.getElementById(`tab-${tabKey}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }, 40);
  };

  const availableMenuItems = ALL_MENU_CONFIG.filter(
    (item) => !item.adminOnly || authUser.role === 'admin'
  );
  const currentMenuItem =
    availableMenuItems.find((item) => item.id === activeTab) || availableMenuItems[0];
  const TAB_KEYS = availableMenuItems.map((item) => item.id);

  const handleNavKeyDown = (e: React.KeyboardEvent) => {
    const currentIndex = TAB_KEYS.indexOf(activeTab);
    if (currentIndex === -1) return;

    let newIndex = currentIndex;
    if (e.key === "ArrowRight") {
      newIndex = (currentIndex + 1) % TAB_KEYS.length;
    } else if (e.key === "ArrowLeft") {
      newIndex = (currentIndex - 1 + TAB_KEYS.length) % TAB_KEYS.length;
    } else if (e.key === "Home") {
      newIndex = 0;
    } else if (e.key === "End") {
      newIndex = TAB_KEYS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    const nextTab = TAB_KEYS[newIndex];
    handleTabClick(nextTab);
    setTimeout(() => {
      const el = document.getElementById(`tab-${nextTab}`);
      if (el) el.focus();
    }, 0);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#122b1c] text-white font-sans selection:bg-[#2d824d] selection:text-white">
      
      {/* UNIFIED STICKY TOP NAVIGATION BANNER (Header + Menu Tabs) */}
      <div className="sticky top-0 z-50 w-full shadow-[0_8px_28px_rgba(0,0,0,0.34)]">
      {/* 1. TOP BRAND HEADER */}
      <header className="bg-[#1a3e29]/95 backdrop-blur-xl border-b border-[#295a3d] px-3 min-[400px]:px-3.5 sm:px-5 lg:px-6 py-2.5 sm:py-3 lg:py-3.5 w-full">
        <div className="max-w-7xl mx-auto w-full">
          {/* Row 1: Prominent Brand Lockup + Primary Controls */}
          <div className="flex items-center justify-between gap-2 sm:gap-4 w-full min-w-0">
            {/* Prominent Official Fayyo Café Brand Lockup */}
            <div className="min-w-0 shrink-0 py-0.5">
              <BunaLogo size="md" onClick={() => setActiveTab("prize")} />
            </div>

            {/* RIGHT CONTROLS */}
            <div className="flex items-center justify-end gap-1.5 sm:gap-2.5 min-w-0 shrink-0">
              {/* Mobile "All Menus" trigger button right in header */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-[#224e38] hover:bg-[#295a3d] border border-[#295a3d] text-stone-100 text-xs font-medium transition-all shadow-sm cursor-pointer shrink-0 whitespace-nowrap"
                aria-label="Open all menus"
              >
                <Menu size={14} className="text-[#42bd6c] shrink-0" />
                <span className="text-[11px] font-semibold">Menus</span>
              </button>

              {/* DESKTOP / TABLET (md+) LOGGED-IN CONTROLS */}
              {authUser.role === 'admin' && (
                <div className="hidden md:flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => setIsLogoModalOpen(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 border border-amber-500/50 text-amber-300 text-xs font-semibold transition-all shadow-sm cursor-pointer shrink-0 whitespace-nowrap"
                    title="Admin: View & Download Official Fayyo Café Brand Assets"
                  >
                    <Sparkles size={13} className="text-amber-400 animate-pulse shrink-0" />
                    <span>Logo Asset</span>
                  </button>

                  <div className="px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-600/30 text-amber-400 text-xs font-medium flex items-center gap-1.5 shadow-sm max-w-[140px] lg:max-w-[215px] min-w-0">
                    <span className="text-sm shrink-0">👑</span>
                    <span className="hidden lg:inline text-stone-400 font-normal shrink-0">Admin:</span>
                    <span className="text-white font-semibold font-mono text-xs truncate">{authUser.name}</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    title="Sign Out"
                    className="px-3 py-1.5 rounded-full bg-[#224e38] hover:bg-red-500/20 border border-[#3a7a54] hover:border-red-400/50 text-stone-100 hover:text-red-200 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap shadow-sm"
                  >
                    <LogOut size={13} className="shrink-0" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}

              {authUser.role === 'user' && (
                <div className="hidden md:flex items-center gap-2 min-w-0">
                  <div className="px-3.5 py-1.5 rounded-full bg-[#122b1c] border border-[#295a3d] text-stone-200 text-xs font-medium flex items-center gap-2 shadow-sm max-w-[175px] lg:max-w-[240px] min-w-0">
                    <div className="w-2 h-2 rounded-full bg-[#42bd6c] shrink-0" />
                    <span className="text-white font-semibold font-mono text-xs truncate">
                      {authUser.name || authUser.email || "Explorer"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    title="Sign Out"
                    className="px-3 py-1.5 rounded-full bg-[#224e38] hover:bg-red-500/20 border border-[#3a7a54] hover:border-red-400/50 text-stone-100 hover:text-red-200 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap shadow-sm"
                  >
                    <LogOut size={13} className="shrink-0" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}

              {/* GUEST SIGN IN BUTTON (sm+ inline; < sm uses dedicated mobile strip below so logo stays large & uncrowded) */}
              {authUser.role === 'guest' && (
                <button
                  id="header-google-signin"
                  type="button"
                  onClick={() => setIsLoginModalOpen(true)}
                  className="hidden sm:inline-flex px-4 py-2 rounded-full bg-white hover:bg-stone-100 text-stone-900 font-bold text-xs transition-all items-center gap-2 shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Sign in with Google</span>
                </button>
              )}
            </div>
          </div>

          {/* Row 2 (< sm, Guest): Dedicated Mobile Sign-In Strip so Row 1 showcases the full-size Fayyo Café logo */}
          {authUser.role === 'guest' && (
            <div className="sm:hidden flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[#295a3d]/75 w-full min-w-0">
              <span className="text-[11px] font-medium text-stone-300 truncate">
                ☕ Specialty Coffee &amp; Matchday Lounge
              </span>
              <button
                id="header-google-signin-mobile"
                type="button"
                onClick={() => setIsLoginModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-stone-100 text-stone-900 font-bold text-[11px] transition-all shadow-sm active:scale-[0.98] cursor-pointer shrink-0 whitespace-nowrap"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Sign in with Google</span>
              </button>
            </div>
          )}

          {/* Row 2 (Mobile & Compact Screens < md): Dedicated Account & Sign Out Bar */}
          {(authUser.role === 'admin' || authUser.role === 'user') && (
            <div className="md:hidden flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[#295a3d]/75 w-full min-w-0">
              {/* Left: Truncated User or Admin Identity Badge */}
              <div className="min-w-0 flex-1 flex items-center">
                {authUser.role === 'admin' ? (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-600/35 text-amber-300 text-xs font-medium max-w-full min-w-0">
                    <span className="text-xs shrink-0">👑</span>
                    <span className="text-amber-300/90 text-[11px] font-semibold shrink-0">Admin</span>
                    <span className="text-stone-500 shrink-0">•</span>
                    <span className="text-white font-semibold font-mono text-[11px] truncate">
                      {authUser.name}
                    </span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#122b1c] border border-[#295a3d] text-stone-200 text-xs font-medium max-w-full min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#42bd6c] shrink-0" />
                    <span className="text-white font-semibold font-mono text-[11px] truncate">
                      {authUser.name || authUser.email || "Explorer"}
                    </span>
                  </div>
                )}
              </div>

              {/* Right: Admin Brand Asset Button (if Admin) + Always-Visible Sign Out Button */}
              <div className="flex items-center gap-1.5 shrink-0">
                {authUser.role === 'admin' && (
                  <button
                    type="button"
                    onClick={() => setIsLogoModalOpen(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 hover:bg-black/80 border border-amber-500/50 text-amber-300 text-[11px] font-semibold transition-all shadow-sm cursor-pointer shrink-0 whitespace-nowrap"
                    title="Admin: View & Download Official Fayyo Café Brand Assets"
                  >
                    <Sparkles size={12} className="text-amber-400 shrink-0" />
                    <span>Assets</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign Out"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#224e38] hover:bg-red-500/20 active:bg-red-500/25 border border-[#3a7a54] hover:border-red-400/50 text-stone-100 hover:text-red-200 text-[11px] font-semibold transition-all cursor-pointer shrink-0 whitespace-nowrap shadow-sm"
                >
                  <LogOut size={12} className="shrink-0" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* 2. MAIN NAVIGATION TAB BAR (Horizontal swipeable on mobile, full bar on md+) */}
      <nav aria-label="Main Application Navigation" className="relative bg-[#122b1c]/95 border-b border-[#295a3d] backdrop-blur-xl py-2 px-1.5 sm:py-2.5 sm:px-4 w-full overflow-hidden">
        {/* Mobile scroll indicator fade gradients */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-[#122b1c] to-transparent lg:hidden z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-[#122b1c] to-transparent lg:hidden z-10" />
        
        <div 
          role="tablist" 
          aria-label="Navigation Tabs"
          onKeyDown={handleNavKeyDown}
          className="max-w-7xl mx-auto flex flex-nowrap lg:flex-wrap gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none justify-start items-center scroll-smooth touch-pan-x px-1 w-full"
        >
          {availableMenuItems.map((item) => {
            const isActive = activeTab === item.id;
            const isAdminItem = item.id === 'owner';
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleTabClick(item.id)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-[#42bd6c] cursor-pointer ${
                  isActive 
                    ? (isAdminItem
                        ? "bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/30" 
                        : "bg-gradient-to-r from-[#2d824d] to-[#42bd6c] text-white font-bold shadow-md shadow-[#2d824d]/30")
                    : (isAdminItem
                        ? "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-600/30"
                        : "bg-[#1a3e29] text-stone-300 hover:text-white hover:bg-[#224e38] border border-[#295a3d]")
                }`}
              >
                <span>{item.icon}</span>
                <span className="sm:hidden">{item.shortLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
                {item.badge && (
                  <span className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] rounded-full bg-amber-400 text-stone-950 font-extrabold uppercase">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
      </div>

      {/* 2c. MOBILE EXPANDABLE SHEET / BOTTOM DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md">
            <div 
              className="absolute inset-0" 
              onClick={() => setIsMobileMenuOpen(false)} 
              aria-hidden="true"
            />
            
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-lg bg-[#122b1c] border-t sm:border border-[#295a3d] rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl text-stone-100 max-h-[85vh] flex flex-col overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Menu Sheet"
            >
              {/* Sheet Drag Indicator */}
              <div className="w-12 h-1.5 bg-[#295a3d] rounded-full mx-auto mb-3 sm:hidden" />

              {/* Sheet Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-[#295a3d] mb-3">
                <BunaLogo
                  size="sm"
                  showTagline={true}
                  onClick={() => {
                    handleTabClick("prize");
                    setIsMobileMenuOpen(false);
                  }}
                />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full bg-[#1a3e29] hover:bg-[#224e38] border border-[#295a3d] flex items-center justify-center text-stone-300 hover:text-white transition-colors cursor-pointer shrink-0"
                  aria-label="Close menu sheet"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Menu Items List */}
              <div className="overflow-y-auto space-y-2 py-1 pr-1 overscroll-contain">
                {availableMenuItems.map((item) => {
                  const isActive = activeTab === item.id;
                  const isAdminItem = item.id === 'owner';
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        handleTabClick(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3.5 p-3 rounded-2xl text-left transition-all cursor-pointer border ${
                        isActive
                          ? isAdminItem
                            ? "bg-amber-500/15 border-amber-500 shadow-md shadow-amber-500/10 text-white"
                            : "bg-[#1a3e29] border-[#42bd6c] shadow-md shadow-[#42bd6c]/10 text-white"
                          : "bg-[#163523]/70 hover:bg-[#1a3e29] border-[#295a3d] text-stone-300"
                      }`}
                    >
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 border ${
                        isActive 
                          ? isAdminItem
                            ? "bg-amber-500 text-stone-950 border-amber-400 font-bold"
                            : "bg-[#2d824d] text-white border-[#42bd6c]"
                          : "bg-[#1a3e29] border-[#295a3d]"
                      }`}>
                        {item.icon}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold truncate ${isActive ? "text-white" : "text-stone-200"}`}>
                            {item.label}
                          </span>
                          {item.badge && (
                            <span className="px-1.5 py-0.5 text-[9px] rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-stone-400 leading-tight truncate mt-0.5">
                          {item.desc}
                        </p>
                      </div>

                      {isActive ? (
                        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 border ${
                          isAdminItem
                            ? "bg-amber-500/20 border-amber-500/40 text-amber-400"
                            : "bg-[#42bd6c]/20 border-[#42bd6c]/40 text-[#42bd6c]"
                        }`}>
                          <Check size={12} />
                          <span>Active</span>
                        </div>
                      ) : (
                        <div className="text-stone-500 shrink-0">
                          <ChevronDown size={16} className="-rotate-90" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Account & Sign Out Action in Mobile Drawer */}
              {(authUser.role === 'admin' || authUser.role === 'user') && (
                <div className="mt-3 pt-3 border-t border-[#295a3d] flex items-center justify-between gap-2 min-w-0">
                  <div className="flex items-center gap-2 min-w-0">
                    {authUser.role === 'admin' ? (
                      <span className="text-sm shrink-0">👑</span>
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-[#42bd6c] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">
                        {authUser.name || authUser.email || "Explorer"}
                      </p>
                      <p className="text-[10px] text-stone-400 capitalize">
                        {authUser.role === 'admin' ? "Administrator" : "Signed-in Member"}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#224e38] hover:bg-red-500/20 border border-[#3a7a54] hover:border-red-400/50 text-stone-100 hover:text-red-200 text-xs font-semibold transition-all cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <LogOut size={13} className="shrink-0" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}

              {/* Sheet Footer */}
              <div className="mt-3 pt-3 border-t border-[#295a3d] flex items-center justify-between text-[11px] text-stone-400">
                <span>Traditional Ethiopian Ceremonial Roast</span>
                <span className="font-mono text-[#42bd6c]">100% Arabica</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. DYNAMIC FLOATING NOTIFICATION TOAST */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-28 inset-x-0 mx-auto max-w-md bg-[#1a3e29] border border-[#295a3d] text-[#42bd6c] rounded-2xl px-5 py-3.5 shadow-2xl z-50 flex items-center justify-between gap-3 text-xs font-mono font-bold"
          >
            <span>{toastMsg}</span>
            <button onClick={() => setToastMsg(null)} className="text-[#42bd6c] hover:text-white shrink-0">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. REDESIGNED HERO SECTION (COFFEE + SOCCER MATCH DAY EXPERIENCE) */}
      {activeTab === "prize" && (
        <section className="relative overflow-hidden bg-gradient-to-b from-[#1a3e29] via-[#122b1c] to-[#122b1c] border-b border-[#295a3d] py-5 sm:py-10 lg:py-16 px-2.5 sm:px-6 md:px-8 w-full max-w-full">
          
          {/* Subtle Pitch-line & Ball Geometric Seam SVG Motifs (CSS/SVG only - NO copyrighted crests/logos) */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Center Circle & Halfway Line Motif */}
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-[#42bd6c]/10" />
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full border border-[#42bd6c]/15" />
            <div className="absolute top-0 right-[250px] w-px h-full bg-[#42bd6c]/10" />
            
            {/* Penalty Box Arc Motif */}
            <div className="absolute -left-16 -top-16 w-64 h-64 rounded-full border border-[#2d824d]/20" />
            
            {/* Subtle Warm Spotlight Effects */}
            <div className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-[#2d824d]/20 blur-[120px]" />
            <div className="absolute top-1/2 -right-32 w-[600px] h-[600px] rounded-full bg-[#42bd6c]/10 blur-[140px]" />
          </div>

          <div className="relative max-w-7xl mx-auto z-10 w-full">
            
            {/* MODERN ENERGETIC HERO BANNER GRAPHIC: DSTV + COFFEE x HATTRICK CAFE */}
            <HattrickHeroBanner
              isAdmin={authUser.role === 'admin'}
              isLoggedIn={authUser.role !== 'guest' && Boolean(auth.currentUser)}
              onPredictClick={() => {
                if (!authUser || authUser.role === 'guest' || !auth.currentUser) {
                  setIsLoginModalOpen(true);
                } else {
                  handleTabClick("prize");
                  setTimeout(() => {
                    const el = document.getElementById("active-prediction-slip");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 80);
                }
              }}
              onExploreMapClick={() => handleTabClick("map")}
              onOpenLogoModal={() => setIsLogoModalOpen(true)}
            />

          </div>
        </section>
      )}

      {/* 5. INTERACTIVE CONTENTS CONTAINER */}
      <main className="max-w-7xl mx-auto px-2.5 sm:px-4 py-5 sm:py-8 w-full max-w-full overflow-hidden">
        <AnimatePresence mode="wait">
          
          {/* TAB: MATCH DAY PREDICTION PRIZE */}
          {activeTab === "prize" && (
            <motion.div
              key="prize"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-8"
            >
              <MatchDayPrize
                authUser={authUser}
                onOpenLogin={() => setIsLoginModalOpen(true)}
              />
            </motion.div>
          )}

          {/* TAB: INTERACTIVE MAP */}
          {activeTab === "map" && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-8"
              id="interactive-origin-map"
            >
              <div className="flex flex-col gap-1.5 max-w-3xl">
                <h3 className="text-2xl font-bold font-display text-white">Ethiopian Coffee Region Map</h3>
                <p className="text-xs text-stone-400">Click on historical microclimates and estates to explore elevation parameters, tasting notes, and farmer heritage. Stamp your passport by sampling their beans!</p>
              </div>
              <EthiopianMap onStampPassport={handleStampPassport} stampedRegions={loyalty?.passportStamps || []} />
            </motion.div>
          )}

          {/* TAB: AROMA & BREW GUIDE */}
          {activeTab === "sensory" && (
            <motion.div
              key="sensory"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-8"
            >
              <div className="bg-[#1a3e29] p-6 rounded-2xl border border-[#295a3d] mb-1">
                <h3 className="text-2xl font-bold text-white tracking-tight mb-2">Aromatic & Brew Exploration</h3>
                <p className="text-xs text-stone-300">
                  Explore traditional aromas of the finest Ethiopian specialty coffees and master perfect brewing times.
                </p>
              </div>
              <AromaExplorer onSelectRegion={selectRegionOnMap} />
              <BrewTimer />
            </motion.div>
          )}

          {/* TAB: LOYALTY & PASSPORT */}
          {activeTab === "loyalty" && loyalty && (
            <motion.div
              key="loyalty"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-8"
            >
              <CustomerLoyalty loyalty={loyalty} onRedeemReward={handleLoyaltySync} />
              <RouletteGame loyalty={loyalty} onBeanRolled={handleLoyaltySync} />
            </motion.div>
          )}

          {/* TAB: COMMUNITY WALL */}
          {activeTab === "wall" && (
            <motion.div
              key="wall"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-8"
            >
              <CommunityWall 
                authUser={authUser}
                onOpenLogin={() => setIsLoginModalOpen(true)}
              />
            </motion.div>
          )}

          {/* TAB: OWNER DASHBOARD (ADMIN ONLY) */}
          {activeTab === "owner" && authUser.role === 'admin' && (
            <motion.div
              key="owner"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-8"
            >
              <OwnerDashboard />
            </motion.div>
          )}

          {/* TAB: PREDICTION QR CODE PAGE */}
          {activeTab === "qrcode" && (
            <motion.div
              key="qrcode"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <PredictionQRCodePage
                onBack={() => {
                  handleTabClick("prize");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 6. IMMERSIVE CULTURAL & MATCH DAY FOOTER */}
      <footer className="bg-[#0e2217] border-t border-[#295a3d] py-14 px-4 text-center mt-12 text-xs text-stone-300">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
          <BunaLogo
            size="lg"
            variant="vertical"
            onClick={() => {
              handleTabClick("prize");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
          <p className="font-sans italic text-[#42bd6c] font-light tracking-wide mt-1">"Buna dabo naw" — Coffee is our bread.</p>
          <p className="max-w-md mx-auto leading-relaxed text-stone-300">
            Fayyo Café celebrates the ancient coffee heritage of Ethiopia alongside weekend matchday culture. Inspired by the highlands of Kaffa, Sidamo, and Yirgacheffe.
          </p>
          <p className="text-[11px] text-stone-400 font-mono">
            Fayyo Café is not affiliated with the Premier League or any football club.
          </p>

          {/* Quick Footer Links Including Labeled "QR Code" */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 my-2 pt-3 border-t border-[#295a3d]/50 text-xs">
            <button
              type="button"
              onClick={() => { handleTabClick("prize"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
            >
              Match Day Challenge
            </button>
            <span className="text-stone-600 hidden sm:inline">•</span>
            <button
              type="button"
              onClick={() => { handleTabClick("map"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
            >
              Origin Map
            </button>
            <span className="text-stone-600 hidden sm:inline">•</span>
            <button
              type="button"
              onClick={() => { handleTabClick("sensory"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
            >
              Brew Guide
            </button>
            <span className="text-stone-600 hidden sm:inline">•</span>
            <button
              type="button"
              onClick={() => { handleTabClick("loyalty"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
            >
              Passport
            </button>
            <span className="text-stone-600 hidden sm:inline">•</span>
            
            {/* Dedicated "QR Code" Link as requested */}
            <button
              type="button"
              onClick={() => { 
                handleTabClick("qrcode"); 
                window.scrollTo({ top: 0, behavior: "smooth" }); 
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#122b1c] hover:bg-[#1a3e29] border border-amber-500/60 text-amber-300 hover:text-amber-200 font-bold transition-all shadow-sm cursor-pointer"
              title="Open Customer Prediction Slip QR Code"
            >
              <QrCode size={13} className="text-amber-400" />
              <span>QR Code</span>
            </button>
          </div>

          <div className="flex justify-center gap-4 text-[10px] font-mono uppercase tracking-widest mt-2 text-[#42bd6c]">
            <span>Coffee & Soccer Edition</span>
            <span>•</span>
            <span>Loyalty Version 3.0</span>
            <span>•</span>
            <span>All Rights Reserved</span>
          </div>
        </div>
      </footer>

      {/* GOOGLE SIGN IN MODAL */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        deviceId={getDeviceId()}
      />

      {/* HATTRICK CAFE OFFICIAL LOGO & VECTOR ASSET MODAL - ADMIN ONLY */}
      {authUser.role === 'admin' && (
        <HattrickLogoModal
          isOpen={isLogoModalOpen}
          onClose={() => setIsLogoModalOpen(false)}
        />
      )}

    </div>
  );
}
