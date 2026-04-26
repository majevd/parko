import React, { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ShoppingBag, Globe } from "lucide-react";
import { SiTiktok, SiInstagram } from "react-icons/si";

import avatarImg from "@/assets/avatar.png";

const queryClient = new QueryClient();

const CONTENT = {
  ar: {
    langLabel: "English",
    langDir: "rtl",
    name: "Parko",
    arabicName: "باركو",
    handle: "@parko.sa",
    bio: "علامة سعودية عصرية تقدم تجربة تسوق مميزة بأسلوب يعكس الذوق والجودة.",
    location: "الرياض، المملكة العربية السعودية",
    storeLabel: "المتجر",
    storeTitle: "تسوّق الآن",
    websiteLabel: "الموقع",
    websiteTitle: "زيارة الموقع",
    footer: "© 2025 Parko — جميع الحقوق محفوظة"
  },
  en: {
    langLabel: "العربية",
    langDir: "ltr",
    name: "Parko",
    arabicName: "Parko",
    handle: "@parko.sa",
    bio: "A modern Saudi lifestyle brand offering a distinctive shopping experience.",
    location: "Riyadh, Saudi Arabia",
    storeLabel: "STORE",
    storeTitle: "Shop Now",
    websiteLabel: "WEBSITE",
    websiteTitle: "Visit Website",
    footer: "© 2025 Parko — All Rights Reserved"
  }
};

const SOCIALS = [
  {
    icon: SiTiktok,
    href: "https://www.tiktok.com/@parko.sa",
    colors: "text-black",
    bgHover: "hover:bg-gray-100"
  },
  {
    icon: SiInstagram,
    href: "https://www.instagram.com/parko.sa",
    colors: "text-pink-600",
    bgHover: "hover:bg-pink-50"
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
    <div className="min-h-[100dvh] w-full relative overflow-hidden bg-gradient-to-b from-[#1a36e0] to-[#f8f9ff] flex flex-col items-center pt-8 pb-12 px-4 sm:px-6">
      
      {/* Top Bar */}
      <div className="w-full max-w-md flex justify-between items-center z-10 mb-8">
        <button 
          onClick={toggleLang}
          className="bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-md text-white text-sm font-medium px-4 py-1.5 rounded-full"
        >
          {content.langLabel}
        </button>
        <div className="text-white font-bold text-xl tracking-wide uppercase">
          PARKO
        </div>
      </div>

      {/* Main Content */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-md flex flex-col items-center z-10"
      >
        {/* Avatar */}
        <motion.div variants={itemVariants} className="mb-4">
          <div className="w-28 h-28 rounded-full p-1 bg-white/20 backdrop-blur-sm shadow-xl">
            <img 
              src={avatarImg} 
              alt="Parko Avatar" 
              className="w-full h-full rounded-full object-cover bg-white"
            />
          </div>
        </motion.div>

        {/* Name & Handle */}
        <motion.div variants={itemVariants} className="text-center mb-4">
          <h1 className="text-3xl font-bold text-white mb-1 flex items-center justify-center gap-2">
            <span>{content.arabicName}</span>
            {lang === "ar" && <span className="text-2xl font-semibold opacity-90">{content.name}</span>}
          </h1>
          <p className="text-blue-100 font-medium" dir="ltr">{content.handle}</p>
        </motion.div>

        {/* Bio */}
        <motion.p variants={itemVariants} className="text-center text-white/90 text-sm md:text-base max-w-[300px] mb-4 leading-relaxed">
          {content.bio}
        </motion.p>

        {/* Location */}
        <motion.div variants={itemVariants} className="flex items-center gap-1.5 text-white/80 text-sm mb-8 bg-black/10 px-3 py-1 rounded-full backdrop-blur-sm">
          <MapPin className="w-4 h-4" />
          <span>{content.location}</span>
        </motion.div>

        {/* Social Badges */}
        <motion.div variants={itemVariants} className="flex gap-4 mb-10">
          {SOCIALS.map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${social.bgHover}`}
            >
              <social.icon className={`w-7 h-7 ${social.colors}`} />
            </a>
          ))}
        </motion.div>

        {/* Link Cards */}
        <motion.div variants={itemVariants} className="w-full grid grid-cols-2 gap-4 mb-12">
          {/* Store Card */}
          <a 
            href="https://www.parko.sa" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative flex flex-col items-start justify-between bg-[#e6f4ec] rounded-[2rem] p-5 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden h-40"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center shadow-sm text-white mb-auto">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="relative z-10 mt-auto text-start">
              <div className="text-[11px] font-bold text-emerald-700/80 uppercase tracking-widest mb-1">
                {content.storeLabel}
              </div>
              <div className="text-lg font-bold text-gray-900 leading-tight">
                {content.storeTitle}
              </div>
            </div>
          </a>

          {/* Website Card */}
          <a 
            href="https://www.parko.sa" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative flex flex-col items-start justify-between bg-gradient-to-br from-[#7c4dff] to-[#9d5cff] rounded-[2rem] p-5 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden h-40"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 w-10 h-10 bg-white/25 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm text-white mb-auto">
              <Globe className="w-5 h-5" />
            </div>
            <div className="relative z-10 mt-auto text-start">
              <div className="text-[11px] font-bold text-white/80 uppercase tracking-widest mb-1">
                {content.websiteLabel}
              </div>
              <div className="text-lg font-bold text-white leading-tight">
                {content.websiteTitle}
              </div>
            </div>
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div variants={itemVariants} className="text-center text-sm text-gray-500/80 font-medium">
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
