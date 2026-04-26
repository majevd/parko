import React, { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ShoppingBag, Globe } from "lucide-react";
import { SiTiktok, SiInstagram, SiWhatsapp } from "react-icons/si";

import avatarImg from "@/assets/parko-logo.jpeg";

const queryClient = new QueryClient();

const WHATSAPP_NUMBER = "+966592919935";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, "")}`;

const CONTENT = {
  ar: {
    langLabel: "English",
    langDir: "rtl",
    name: "باركو",
    handle: "@parko.sa",
    bio: "باركو يوفر لك حلول ذكية لحماية موقف سيارتك، بحاجز إلكتروني عملي، مع ضمان سنتين وتركيب مجاني داخل الرياض.",
    location: "الرياض، المملكة العربية السعودية",
    storeLabel: "المتجر",
    storeTitle: "تسوّق الآن",
    websiteLabel: "الموقع",
    websiteTitle: "زيارة الموقع",
    supportLabel: "الدعم الفني",
    supportSub: "تواصل معنا عبر واتساب",
    footer: "© 2025 باركو — جميع الحقوق محفوظة"
  },
  en: {
    langLabel: "العربية",
    langDir: "ltr",
    name: "Parko",
    handle: "@parko.sa",
    bio: "Parko offers smart solutions to protect your parking spot with a practical electronic barrier — backed by a 2-year warranty and free installation in Riyadh.",
    location: "Riyadh, Saudi Arabia",
    storeLabel: "STORE",
    storeTitle: "Shop Now",
    websiteLabel: "WEBSITE",
    websiteTitle: "Visit Website",
    supportLabel: "Customer Support",
    supportSub: "Chat with us on WhatsApp",
    footer: "© 2025 Parko — All Rights Reserved"
  }
};

const BRAND_BLUE = "#1e3fea";

const SOCIALS = [
  {
    icon: SiTiktok,
    href: "https://www.tiktok.com/@parko.sa",
    bgHover: "hover:bg-blue-50"
  },
  {
    icon: SiInstagram,
    href: "https://www.instagram.com/parko.sa",
    bgHover: "hover:bg-blue-50"
  }
];

function Home() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const content = CONTENT[lang];

  useEffect(() => {
    document.documentElement.dir = content.langDir;
    document.documentElement.lang = lang;
  }, [lang, content.langDir]);

  const toggleLang = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } }
  };

  return (
    <div className="min-h-[100dvh] w-full relative overflow-hidden bg-white flex flex-col items-center pb-10" style={{ background: `linear-gradient(to bottom, ${BRAND_BLUE} 0%, ${BRAND_BLUE} 380px, #ffffff 380px, #ffffff 100%)` }}>

      {/* Blue Section (full-width, rounded bottom only) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full flex flex-col items-center px-5 pt-6 pb-12 rounded-b-[2.5rem] relative"
        style={{ backgroundColor: BRAND_BLUE }}
      >
        {/* Top Bar */}
        <div className="w-full max-w-md flex justify-between items-center z-10 mb-6">
          <button
            onClick={toggleLang}
            className="bg-white/15 hover:bg-white/25 transition-colors backdrop-blur-md text-white text-sm font-medium px-4 py-1.5 rounded-full"
          >
            {content.langLabel}
          </button>
          <div className="text-white font-extrabold text-2xl tracking-tight" style={{ fontFamily: "'Tajawal', 'Inter', sans-serif" }}>
            باركو
          </div>
        </div>

        {/* Avatar */}
        <motion.div variants={itemVariants} className="mb-4 mt-2">
          <div className="w-28 h-28 rounded-3xl p-1.5 bg-white/15 backdrop-blur-sm shadow-xl">
            <img
              src={avatarImg}
              alt="Parko"
              className="w-full h-full rounded-2xl object-cover"
            />
          </div>
        </motion.div>

        {/* Name & Handle */}
        <motion.div variants={itemVariants} className="text-center mb-3">
          <h1 className="text-3xl font-extrabold text-white mb-1">
            {content.name}
          </h1>
          <p className="text-blue-100/90 font-medium text-sm" dir="ltr">{content.handle}</p>
        </motion.div>

        {/* Bio */}
        <motion.p variants={itemVariants} className="text-center text-white/90 text-sm md:text-[15px] max-w-[320px] mb-5 leading-relaxed">
          {content.bio}
        </motion.p>

        {/* Location */}
        <motion.div variants={itemVariants} className="flex items-center gap-1.5 text-white/85 text-xs mb-6">
          <MapPin className="w-3.5 h-3.5" />
          <span>{content.location}</span>
        </motion.div>

      </motion.div>

      {/* Floating Social Badges (overlap blue + white) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-md flex justify-center gap-3 -mt-7 z-20 relative"
      >
        {SOCIALS.map((social, idx) => (
          <motion.a
            key={idx}
            variants={itemVariants}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-[52px] h-[52px] bg-white rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${social.bgHover}`}
          >
            <social.icon className="w-6 h-6" style={{ color: BRAND_BLUE }} />
          </motion.a>
        ))}
      </motion.div>

      {/* White Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-md flex flex-col items-center mt-6 px-1"
      >
        {/* Link Cards */}
        <motion.div variants={itemVariants} className="w-full grid grid-cols-2 gap-3 mb-4">
          {/* Store Card */}
          <a
            href="https://www.parko.sa"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col items-start justify-between bg-[#e8f5ee] rounded-[1.75rem] p-5 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden h-36"
          >
            <div className="relative z-10 w-9 h-9 bg-emerald-500 rounded-full flex items-center justify-center shadow-sm text-white self-end">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div className="relative z-10 mt-auto text-start w-full">
              <div className="text-[10px] font-bold text-emerald-700/80 uppercase tracking-widest mb-1">
                {content.storeLabel}
              </div>
              <div className="text-base font-bold text-gray-900 leading-tight">
                {content.storeTitle}
              </div>
            </div>
          </a>

          {/* Website Card */}
          <a
            href="https://www.parko.sa"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col items-start justify-between bg-gradient-to-br from-[#7c4dff] to-[#9d5cff] rounded-[1.75rem] p-5 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden h-36"
          >
            <div className="relative z-10 w-9 h-9 bg-white/25 backdrop-blur-sm rounded-full flex items-center justify-center text-white self-end">
              <Globe className="w-4 h-4" />
            </div>
            <div className="relative z-10 mt-auto text-start w-full">
              <div className="text-[10px] font-bold text-white/85 uppercase tracking-widest mb-1">
                {content.websiteLabel}
              </div>
              <div className="text-base font-bold text-white leading-tight">
                {content.websiteTitle}
              </div>
            </div>
          </a>
        </motion.div>

        {/* WhatsApp Support Button */}
        <motion.a
          variants={itemVariants}
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center gap-4 bg-gradient-to-br from-[#25d366] to-[#1ebe5a] rounded-[1.75rem] p-4 shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5 mb-8"
        >
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white shrink-0">
            <SiWhatsapp className="w-6 h-6" />
          </div>
          <div className="flex-1 text-start">
            <div className="text-white font-bold text-base leading-tight">{content.supportLabel}</div>
            <div className="text-white/85 text-xs mt-0.5" dir="ltr">{WHATSAPP_NUMBER}</div>
          </div>
        </motion.a>

        {/* Footer */}
        <motion.div variants={itemVariants} className="text-center text-xs text-gray-400 font-medium">
          {content.footer}
        </motion.div>
      </motion.div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
