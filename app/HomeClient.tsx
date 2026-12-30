"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Papa from "papaparse";
import * as Icons from "lucide-react";

const URL_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQTXnjxOqkKTKOmnug9Funni_Z3HM43MeSjObI8Wq2HLxdwtUsuHof1HI-HcvsouhIDkB90bGt79XbL/pub?output=csv";
import OportunityDoorLogo from "./components/OportunityDoorLogo";

const LOGO_DIGITAL = "/logo-oportunity.png";
const WHATSAPP_DIGITAL = "5532998078161";

// ============================================================
// TIPOS
// ============================================================
interface Track {
  id: string;
  title: string;
  artist: string;
  genre: string;
  audioUrl: string;
  image: string;
}

interface Countdown {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  presaveLink: string;
  buttonText: string;
  active: boolean;
  image?: string;
  imageOpacity?: string;
  imageSize?: string;      // ← TEM QUE TER ESTA LINHA
  backgroundColor?: string;
  videoUrl?: string;
  youtubeUrl?: string;  // ← ADICIONE ESTA LINHA
  imagePosition?: string;
  titleColor?: string;
  descriptionColor?: string;
  buttonTextColor?: string;
  icon?: string;
  iconColor?: string;
  showMute?: boolean;
}

interface DigitalProject {
  id: string;
  tag: string;
  titulo: string;
  desc: string;
  url: string;
  categoria?: string;
  imagem?: string;
}

// ============================================================
// COMPONENTE DE COUNTDOWN INDIVIDUAL (CORRIGIDO - SEM LOOP)
// ============================================================
const CountdownCard = ({ 
  countdown, 
  themeColor, 
  highlightColor 
}: { 
  countdown: Countdown; 
  themeColor: string; 
  highlightColor: string;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isImageHovered, setIsImageHovered] = useState(false);
  const targetDateRef = useRef(new Date(countdown.targetDate));
  
  // Configurações da planilha
  const imageOpacity = countdown.imageOpacity ? parseInt(countdown.imageOpacity) / 100 : 0.7;
  const imageSize = countdown.imageSize ? parseInt(countdown.imageSize) : 48;
  const imagePosition = countdown.imagePosition || "center";
  
  // Ícone do contador
  const getIconForCountdown = () => {
    const iconName = countdown.icon || "";
    const formattedName = iconName.charAt(0).toUpperCase() + iconName.slice(1).toLowerCase();
    const IconComponent = (Icons as any)[formattedName];
return IconComponent ? <IconComponent size={12} /> : null;  };
  
  // Cores personalizadas
  const titleColor = countdown.titleColor || "#ffffff";
  const descriptionColor = countdown.descriptionColor || "#ffffffcc";
  const buttonTextColor = countdown.buttonTextColor || "#ffffff";
  const iconColor = countdown.iconColor || themeColor;
  
  // Posicionamento da imagem
  const getObjectPosition = () => {
    const positionMap: Record<string, string> = {
      "center": "50% 50%",
      "top": "50% 0%",
      "bottom": "50% 100%",
      "left": "0% 50%",
      "right": "100% 50%",
      "top left": "0% 0%",
      "top right": "100% 0%",
      "bottom left": "0% 100%",
      "bottom right": "100% 100%"
    };
    return positionMap[imagePosition.toLowerCase()] || "50% 50%";
  };
  
  // Detecta se é imagem ou vídeo
  const isImageUrl = (url: string) => {
    if (!url) return false;
    const imageExtensions = /\.(jpg|jpeg|png|gif|webp|bmp|svg)(\?.*)?$/i;
    return imageExtensions.test(url);
  };
  
const isImage = Boolean(countdown.videoUrl && isImageUrl(countdown.videoUrl));
  const isYouTube = Boolean(countdown.videoUrl && (countdown.videoUrl.includes('youtube.com') || countdown.videoUrl.includes('youtu.be')));
  const isInstagram = Boolean(countdown.videoUrl && countdown.videoUrl.includes('instagram.com'));
  const isVideo = Boolean(countdown.videoUrl && !isImage && !isYouTube && !isInstagram);

  const getYouTubeId = (url?: string) => {
    if (!url) return '';
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([^&\s?/]+)/);
    return match ? match[1] : url;
  };

  const toggleVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (isVideoPlaying) {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    } else {
      videoRef.current.play();
      setIsVideoPlaying(true);
    }
  };

const toggleMute = (e: React.MouseEvent) => {
  e.stopPropagation();
  e.preventDefault(); // ← ADICIONE
  if (!videoRef.current) return;
  videoRef.current.muted = !videoRef.current.muted;
  setIsVideoMuted(!isVideoMuted);
};

  useEffect(() => {
    const targetDate = targetDateRef.current;
    
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        setIsExpired(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      };
    };

    const now = new Date().getTime();
    if (targetDate.getTime() - now < 0) {
      setIsExpired(true);
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleButtonClick = () => {
    if (countdown.presaveLink) {
      window.open(countdown.presaveLink, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -2 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <div 
        className="relative rounded-2xl transition-all duration-500 overflow-hidden"
style={{
  background: countdown.backgroundColor 
    ? `linear-gradient(135deg, ${countdown.backgroundColor}20, ${themeColor}10)`
    : `linear-gradient(135deg, ${themeColor}10, ${highlightColor}05)`,
  backdropFilter: "blur(20px)",
  borderColor: isHovered ? themeColor : `${themeColor}40`,
  borderWidth: "1.5px",
  borderStyle: "solid",
  boxShadow: isHovered 
    ? `0 0 30px ${themeColor}60, 0 0 60px ${themeColor}30` 
    : `0 4px 15px ${themeColor}20`,
  transition: "all 0.3s ease",
}}
      >
        {/* LINHA SUPERIOR COM GRADIENTE */}
        <div 
          className="absolute top-0 left-3 right-3 h-0.5 rounded-full transition-all duration-500 z-20"
          style={{ 
            background: `linear-gradient(to right, transparent, ${themeColor}, ${highlightColor}, transparent)`,
            opacity: isHovered ? 1 : 0.3
          }}
        />

        {/* COM MÍDIA PRINCIPAL (VÍDEO OU IMAGEM) */}
{(isVideo || isImage || isYouTube || isInstagram) && (
  <div className="relative w-full">

{/* INSTAGRAM EMBED */}
{isInstagram && (
  <div className="relative w-full" style={{ paddingBottom: '100%' }}>
    <iframe
      className="absolute inset-0 w-full h-full"
      src={`${countdown.videoUrl}embed/`}
      allowFullScreen
      scrolling="no"
      style={{ border: 'none' }}
    />
    <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
  </div>
)}

{/* YOUTUBE EMBED */}
{isYouTube && (
  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
    <iframe
      className="absolute inset-0 w-full h-full"
src={`https://www.youtube-nocookie.com/embed/${getYouTubeId(countdown.videoUrl || '')}?autoplay=1&mute=1&loop=1&playlist=${getYouTubeId(countdown.videoUrl)}&controls=1`}      allow="autoplay; encrypted-media"
      allowFullScreen
      style={{ border: 'none' }}
    />
    {/* Overlay gradiente */}
    <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
  </div>
)}

{/* VÍDEO MP4 (apenas se NÃO for YouTube) */}
{isVideo && !isYouTube && (

<video 
  ref={videoRef}
  className="w-full"
  playsInline
  muted
  loop
  autoPlay
  preload="metadata"

  style={{ 
  width: "100%", 
  objectFit: "cover",
  objectPosition: "center",
  maxHeight: "280px",
  minHeight: "220px"
}}

  onClick={toggleVideo}


                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
              >
<source src={countdown.videoUrl} type="video/mp4" />              </video>
            )}
            
            {/* IMAGEM PRINCIPAL */}
            {isImage && (
              <img 
                src={countdown.videoUrl}
                alt={countdown.title}
                className="w-full"
                style={{ 
                  width: "100%", 
                  objectFit: "cover",
                  objectPosition: getObjectPosition(),
                  maxHeight: "280px",
                  minHeight: "220px"
                }}
              />
            )}
            
            {/* GRADIENTE ESCURO NA PARTE INFERIOR */}
            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
            
            {/* CONTROLES DO VÍDEO */}
            {isVideo && (
              <>
{countdown.showMute !== false && (
  <div className="absolute top-2 left-2 z-30">
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleMute}
      className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center cursor-pointer hover:bg-black/80"
    >
      {isVideoMuted ? (
        <Icons.VolumeX size={14} className="text-white" />
      ) : (
        <Icons.Volume2 size={14} className="text-white" />
      )}
    </motion.button>
  </div>
)}

                <div 
                  className="absolute inset-0 flex items-center justify-center cursor-pointer opacity-0 group-hover/video:opacity-100 transition-opacity duration-300 z-20"
                  onClick={toggleVideo}
                >
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center border border-white/30 cursor-pointer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {isVideoPlaying ? (
                      <Icons.Pause size={18} className="text-white" />
                    ) : (
                      <Icons.Play size={18} className="text-white ml-0.5" />
                    )}
                  </motion.div>
                </div>
              </>
            )}

{/* IMAGEM PEQUENA NO CANTO SUPERIOR DIREITO - OPACIDADE CORRIGIDA */}
{countdown.image && (
  <motion.div 
    className="absolute top-3 right-3 z-20"
    animate={{ 
      opacity: isImageHovered ? 1 : imageOpacity,
      scale: isImageHovered ? 1.1 : 1
    }}
    onHoverStart={() => setIsImageHovered(true)}
    onHoverEnd={() => setIsImageHovered(false)}
    transition={{ duration: 0.2 }}
  >
    <div 
      className="overflow-hidden border-2 shadow-xl cursor-pointer rounded-lg"
      style={{ 
        width: `${imageSize}px`,
        height: `${imageSize}px`,
        borderColor: `${themeColor}40`, 
        boxShadow: `0 8px 25px -5px ${themeColor}30`,
        backgroundColor: "transparent"
      }}
    >
      <img 
        src={countdown.image} 
        alt="" 
        className="w-full h-full object-cover" 
      />
    </div>
  </motion.div>
)}

            {/* TÍTULO E DESCRIÇÃO SOBREPOSTOS */}
            <div className="absolute bottom-0 left-0 right-0 z-10 px-4 pb-3">
              <div className="flex items-center gap-2 mb-0.5">
{countdown.icon && (
  <div 
    className="w-6 h-6 rounded-full flex items-center justify-center backdrop-blur-sm bg-black/40"
    style={{ backgroundColor: `${iconColor}30` }}
  >
    <span style={{ color: iconColor }}>{getIconForCountdown()}</span>
  </div>
)}
                <h3 
                  className="text-sm font-bold drop-shadow-lg"
                  style={{ color: titleColor }}
                >
                  {countdown.title}
                </h3>
              </div>

              {countdown.description && (
                <p 
                  className="text-[11px] mb-2 leading-relaxed drop-shadow-md"
                  style={{ color: descriptionColor }}
                >
                  {countdown.description}
                </p>
              )}
            </div>
          </div>
        )}

        {/* SEM MÍDIA PRINCIPAL */}
        {!countdown.videoUrl && (
          <div className="relative z-10 px-4 py-4">
{/* IMAGEM PEQUENA - OPACIDADE CORRIGIDA */}
{countdown.image && (
  <motion.div 
    className="absolute top-2 right-2 z-30"
    animate={{ 
      opacity: isImageHovered ? 1 : imageOpacity,
      scale: isImageHovered ? 1.1 : 1
    }}
    onHoverStart={() => setIsImageHovered(true)}
    onHoverEnd={() => setIsImageHovered(false)}
    transition={{ duration: 0.2 }}
  >
    <div 
      className="overflow-hidden border-2 shadow-xl cursor-pointer rounded-lg"
      style={{ 
        width: `${imageSize}px`,
        height: `${imageSize}px`,
        borderColor: `${themeColor}40`, 
        boxShadow: `0 8px 25px -5px ${themeColor}30`,
        backgroundColor: "transparent"
      }}
    >
      <img 
        src={countdown.image} 
        alt="" 
        className="w-full h-full object-cover" 
      />
    </div>
  </motion.div>
)}

            {/* TÍTULO E DESCRIÇÃO */}
            <div className="flex items-center gap-2 mb-1">
              <div 
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${iconColor}30` }}
              >
{countdown.icon && (
  <span style={{ color: iconColor }}>{getIconForCountdown()}</span>
)}              </div>
              <h3 
                className="text-sm font-bold"
                style={{ color: titleColor }}
              >
                {countdown.title}
              </h3>
            </div>

            {countdown.description && (
              <p 
                className="text-[11px] mb-3 leading-relaxed"
                style={{ color: descriptionColor }}
              >
                {countdown.description}
              </p>
            )}
          </div>
        )}

        {/* CONTADOR E BOTÃO PRÉ-SAVE */}
        <div className="relative z-10 px-4 pb-4">
          {!isExpired ? (
            <>
              <div className="flex gap-1.5 justify-center mb-3">
                <div className="text-center">
                  <div className="backdrop-blur-sm rounded-lg px-2 py-1.5 min-w-[52px]" style={{ backgroundColor: `${themeColor}15` }}>
                    <span className="text-xl font-bold" style={{ color: themeColor }}>{String(timeLeft.days).padStart(2, '0')}</span>
                  </div>
                  <p className="text-[9px] text-white/50 mt-0.5 uppercase tracking-wider">Dias</p>
                </div>
                <div className="text-center">
                  <div className="backdrop-blur-sm rounded-lg px-2 py-1.5 min-w-[52px]" style={{ backgroundColor: `${themeColor}15` }}>
                    <span className="text-xl font-bold" style={{ color: themeColor }}>{String(timeLeft.hours).padStart(2, '0')}</span>
                  </div>
                  <p className="text-[9px] text-white/50 mt-0.5 uppercase tracking-wider">Horas</p>
                </div>
                <div className="text-center">
                  <div className="backdrop-blur-sm rounded-lg px-2 py-1.5 min-w-[52px]" style={{ backgroundColor: `${themeColor}15` }}>
                    <span className="text-xl font-bold" style={{ color: themeColor }}>{String(timeLeft.minutes).padStart(2, '0')}</span>
                  </div>
                  <p className="text-[9px] text-white/50 mt-0.5 uppercase tracking-wider">Min</p>
                </div>
                <div className="text-center">
                  <div className="backdrop-blur-sm rounded-lg px-2 py-1.5 min-w-[52px]" style={{ backgroundColor: `${themeColor}15` }}>
                    <span className="text-xl font-bold" style={{ color: themeColor }}>{String(timeLeft.seconds).padStart(2, '0')}</span>
                  </div>
                  <p className="text-[9px] text-white/50 mt-0.5 uppercase tracking-wider">Seg</p>
                </div>
              </div>
              
              {/* BOTÃO PRÉ-SAVE COM DESTAQUE */}
              {countdown.presaveLink && (
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleButtonClick}
className="w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer relative overflow-hidden group/btn"
style={{ 
  background: `linear-gradient(135deg, ${themeColor}40, ${highlightColor}30)`,
  backdropFilter: "blur(10px)",
  borderColor: `${themeColor}60`,
  borderWidth: "1px",
  borderStyle: "solid",
  boxShadow: isHovered 
    ? `0 0 25px ${themeColor}50, 0 0 50px ${themeColor}20` 
    : `0 0 10px ${themeColor}20`,
  color: buttonTextColor || "#ffffff",
  textShadow: "0 1px 1px rgba(0,0,0,0.2)",
  letterSpacing: "0.5px",
  transition: "all 0.3s ease",
}}
                >
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-45"
                    animate={isHovered ? { x: ["0%", "200%"] } : { x: "0%" }}
                    transition={{ duration: 0.8, repeat: isHovered ? Infinity : 0 }}
                    style={{ pointerEvents: "none" }}
                  />
                  <Icons.Headphones size={16} className="drop-shadow-sm" />
                  <span className="drop-shadow-sm">{countdown.buttonText || "PRÉ-SAVE JÁ"}</span>
                  <Icons.ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </motion.button>
              )}
            </>
          ) : (
            countdown.presaveLink && (
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleButtonClick}
className="w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer relative overflow-hidden group/btn"
style={{ 
  background: `linear-gradient(135deg, ${themeColor}40, ${highlightColor}30)`,
  backdropFilter: "blur(10px)",
  borderColor: `${themeColor}60`,
  borderWidth: "1px",
  borderStyle: "solid",
  boxShadow: isHovered 
    ? `0 0 25px ${themeColor}50, 0 0 50px ${themeColor}20` 
    : `0 0 10px ${themeColor}20`,
  color: buttonTextColor || "#ffffff",
  textShadow: "0 1px 1px rgba(0,0,0,0.2)",
  letterSpacing: "0.5px",
  transition: "all 0.3s ease",
}}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-45"
                  animate={isHovered ? { x: ["0%", "200%"] } : { x: "0%" }}
                  transition={{ duration: 0.8, repeat: isHovered ? Infinity : 0 }}
                  style={{ pointerEvents: "none" }}
                />
                <Icons.Headphones size={16} className="drop-shadow-sm" />
                <span className="drop-shadow-sm">{countdown.buttonText || "OUÇA AGORA"}</span>
                <Icons.ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </motion.button>
            )
          )}
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================
// MUSIC PLAYER
// ============================================================
// MUSIC PLAYER COMPACTO FLUTUANTE (COM VOLUME + TOQUE + CLARO/NOTURNO)
// ============================================================
// Escala proporcional automatica: abaixo de 686x361 em paisagem, vira miniatura exata
const computeMiniScale = () => {
  if (typeof window === "undefined") return 1;
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w > h && h <= 500) {
    const next = Math.min(1, w / 686, h / 361);
    return next < 0.99 ? next : 1;
  }
  return 1;
};

const useLandscapeMiniScale = () => {
  const [scale, setScale] = useState(computeMiniScale);

  useEffect(() => {
    const update = () => setScale(computeMiniScale());
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return scale;
};

const MusicPlayer = ({
  track,
  onClose,
  onNext,
  onPrev,
  isPlaying,
  onTogglePlay,
  currentTime,
  duration,
  onSeek,
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute,
  isLight = false,
}: any) => {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const dragOriginRef = useRef<{ startX: number; startY: number; origX: number; origY: number; rectLeft: number; rectTop: number; rectW: number; rectH: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const miniScale = useLandscapeMiniScale();

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const seekByClientX = (clientX: number) => {
    if (!progressBarRef.current || !duration) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const percent = Math.min(Math.max(0, (clientX - rect.left) / rect.width), 1);
    onSeek(percent * duration);
  };

  // Arraste da barra de progresso
  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: MouseEvent) => seekByClientX(e.clientX);
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) seekByClientX(e.touches[0].clientX);
    };
    const onUp = () => setIsDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, [isDragging, duration]);

  // Arraste livre do player (mouse + toque), limitado a tela
  useEffect(() => {
    if (!isMoving) return;
    const margin = 8;
    const onPointerMove = (e: PointerEvent) => {
      const d = dragOriginRef.current;
      if (!d) return;
      const rawDx = e.clientX - d.startX;
      const rawDy = e.clientY - d.startY;
      const minDx = margin - d.rectLeft;
      const maxDx = window.innerWidth - margin - (d.rectLeft + d.rectW);
      const minDy = margin - d.rectTop;
      const maxDy = window.innerHeight - margin - (d.rectTop + d.rectH);
      const clampedDx = Math.min(Math.max(rawDx, minDx), maxDx);
      const clampedDy = Math.min(Math.max(rawDy, minDy), maxDy);
      setOffset({ x: d.origX + clampedDx, y: d.origY + clampedDy });
    };
    const onPointerUp = () => {
      setIsMoving(false);
      dragOriginRef.current = null;
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [isMoving]);

  // Volta ao canto seguro se girar a tela ou redimensionar a janela
  useEffect(() => {
    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    const onResize = () => {
      if (Math.abs(window.innerWidth - lastW) > 80 || Math.abs(window.innerHeight - lastH) > 80) {
        setOffset({ x: 0, y: 0 });
        lastW = window.innerWidth;
        lastH = window.innerHeight;
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  const handleDragStart = (e: any) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target?.closest?.("button, input, a, [data-no-drag]")) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragOriginRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
      rectLeft: rect.left,
      rectTop: rect.top,
      rectW: rect.width,
      rectH: rect.height,
    };
    setIsMoving(true);
  };

  if (!track) return null;

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const effectiveVolume = isMuted ? 0 : volume;

  const dragGrip = (
    <span
      className={`flex items-center justify-center shrink-0 px-0.5 cursor-grab active:cursor-grabbing touch-none select-none ${
        isLight ? "text-slate-400 hover:text-slate-700" : "text-white/30 hover:text-white/70"
      }`}
      title="Arraste para mover o player"
      aria-hidden="true"
    >
      <svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor">
        <circle cx="2.5" cy="2.5" r="1.2" />
        <circle cx="7.5" cy="2.5" r="1.2" />
        <circle cx="2.5" cy="7" r="1.2" />
        <circle cx="7.5" cy="7" r="1.2" />
        <circle cx="2.5" cy="11.5" r="1.2" />
        <circle cx="7.5" cy="11.5" r="1.2" />
      </svg>
    </span>
  );

  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 60, opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-2.5 left-2.5 right-2.5 lg:left-auto lg:right-4 lg:bottom-4 landscape-curto:left-auto landscape-curto:right-3 landscape-curto:bottom-2.5 z-50 flex justify-center lg:justify-end landscape-curto:justify-end pointer-events-none"
    >
      <div
        ref={cardRef}
        onPointerDown={handleDragStart}
        style={{
          transform: miniScale < 1
            ? `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${miniScale})`
            : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transformOrigin: "bottom right",
          ...(miniScale < 1 && !minimized ? { width: 323, maxWidth: 323 } : {}),
        }}
        className={`pointer-events-auto relative overflow-hidden border backdrop-blur-xl transition-colors select-none ${
          minimized
            ? "rounded-full w-auto max-w-[290px]"
            : "rounded-2xl w-full max-w-2xl lg:w-[460px] lg:max-w-[460px] landscape-curto:w-[calc(50vw-20px)] landscape-curto:max-w-[360px]"
        } ${isMoving ? "cursor-grabbing" : "cursor-grab"} ${
          isLight
            ? "bg-white/95 border-sky-600/25 shadow-[0_14px_38px_rgba(15,23,42,0.18)]"
            : "bg-slate-950/95 border-cyan-500/30 shadow-[0_14px_40px_rgba(0,0,0,0.85)]"
        }`}
      >
        {/* Barra de progresso fina na borda superior (mouse + toque) */}
        <div
          ref={progressBarRef}
          data-no-drag="true"
          onMouseDown={(e) => {
            e.stopPropagation();
            setIsDragging(true);
            seekByClientX(e.clientX);
          }}
          onTouchStart={(e) => {
            e.stopPropagation();
            setIsDragging(true);
            if (e.touches[0]) seekByClientX(e.touches[0].clientX);
          }}
          className={`relative h-[4px] cursor-pointer group flex items-stretch ${
            isLight ? "bg-slate-900/10" : "bg-white/10"
          }`}
          title="Arraste para avançar ou voltar"
        >
          <div
            className={`h-full transition-[width] duration-100 ${
              isLight
                ? "bg-gradient-to-r from-sky-500 to-emerald-500"
                : "bg-gradient-to-r from-cyan-400 to-emerald-400"
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>

        {minimized ? (
          <div className="flex items-center gap-2 px-2.5 py-1.5">
            {dragGrip}
            {track.image ? (
              <div className="w-7 h-7 rounded-full overflow-hidden shrink-0 border border-white/10">
                <img src={track.image} alt={track.title} className="w-full h-full object-cover pointer-events-none" />
              </div>
            ) : (
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  isLight
                    ? "bg-gradient-to-br from-sky-500 to-emerald-500 text-white"
                    : "bg-gradient-to-br from-cyan-500/80 to-emerald-500/80 text-slate-950"
                }`}
              >
                <Icons.Music size={13} />
              </div>
            )}
            <p className={`text-xs font-semibold truncate max-w-[110px] ${isLight ? "text-slate-950" : "text-white"}`}>
              {track.title}
            </p>
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? "Pausar" : "Reproduzir"}
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
                isLight
                  ? "bg-gradient-to-r from-sky-600 to-emerald-600 text-white"
                  : "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950"
              }`}
            >
              {isPlaying ? <Icons.Pause size={13} /> : <Icons.Play size={13} className="ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => setMinimized(false)}
              aria-label="Expandir player"
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
                isLight ? "hover:bg-slate-900/10 text-slate-600" : "hover:bg-white/10 text-white/65"
              }`}
            >
              <Icons.ChevronUp size={14} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar player"
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
                isLight ? "hover:bg-red-500/15 text-slate-500 hover:text-red-600" : "hover:bg-red-500/20 text-white/50 hover:text-red-400"
              }`}
            >
              <Icons.X size={13} />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-2.5 landscape-curto:gap-1.5 px-2.5 sm:px-3 landscape-curto:px-2 py-2 landscape-curto:py-1.5">
            {dragGrip}
            {track.image ? (
              <div className="w-9 h-9 landscape-curto:w-7 landscape-curto:h-7 rounded-lg overflow-hidden shrink-0 border border-white/10">
                <img src={track.image} alt={track.title} className="w-full h-full object-cover pointer-events-none" />
              </div>
            ) : (
              <div
                className={`w-9 h-9 landscape-curto:w-7 landscape-curto:h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  isLight
                    ? "bg-gradient-to-br from-sky-500 to-emerald-500 text-white"
                    : "bg-gradient-to-br from-cyan-500/80 to-emerald-500/80 text-slate-950"
                }`}
              >
                <Icons.Music size={16} />
              </div>
            )}

            <div className="flex-1 min-w-0">
              <p className={`text-xs sm:text-[13px] font-semibold truncate leading-tight ${isLight ? "text-slate-950" : "text-white"}`}>
                {track.title}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <p className={`text-[11px] truncate ${isLight ? "text-slate-600" : "text-white/55"}`}>
                  {track.artist}
                </p>
                <span className={`hidden sm:inline landscape-curto:!hidden text-[10px] font-mono shrink-0 ${isLight ? "text-slate-500" : "text-white/40"}`}>
                  {formatTime(currentTime)}/{formatTime(duration)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Anterior"
                className={`w-7 h-7 landscape-curto:w-6 landscape-curto:h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isLight ? "hover:bg-slate-900/10 text-slate-700" : "hover:bg-white/10 text-white/75"
                }`}
              >
                <Icons.SkipBack size={14} />
              </button>
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? "Pausar" : "Reproduzir"}
                className={`w-8 h-8 landscape-curto:w-7 landscape-curto:h-7 rounded-full flex items-center justify-center transition-transform hover:scale-105 cursor-pointer ${
                  isLight
                    ? "bg-gradient-to-r from-sky-600 to-emerald-600 text-white"
                    : "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-[0_0_12px_rgba(0,240,255,0.35)]"
                }`}
              >
                {isPlaying ? <Icons.Pause size={15} /> : <Icons.Play size={15} className="ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Próxima"
                className={`w-7 h-7 landscape-curto:w-6 landscape-curto:h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isLight ? "hover:bg-slate-900/10 text-slate-700" : "hover:bg-white/10 text-white/75"
                }`}
              >
                <Icons.SkipForward size={14} />
              </button>
            </div>

            <div className={`flex items-center gap-1 shrink-0 pl-1 border-l ${isLight ? "border-slate-900/10" : "border-white/10"}`}>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted || effectiveVolume === 0 ? "Ativar som" : "Silenciar"}
                className={`w-7 h-7 landscape-curto:w-6 landscape-curto:h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isLight ? "hover:bg-slate-900/10 text-slate-700" : "hover:bg-white/10 text-white/75"
                }`}
              >
                {isMuted || effectiveVolume === 0 ? (
                  <Icons.VolumeX size={14} />
                ) : effectiveVolume < 0.5 ? (
                  <Icons.Volume1 size={14} />
                ) : (
                  <Icons.Volume2 size={14} />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={effectiveVolume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                aria-label="Volume"
                className={`hidden sm:block landscape-curto:!hidden w-14 h-1 rounded-full cursor-pointer ${
                  isLight ? "accent-sky-600" : "accent-cyan-400"
                }`}
              />
            </div>

            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setMinimized(true)}
                aria-label="Minimizar player"
                title="Minimizar"
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isLight ? "hover:bg-slate-900/10 text-slate-500" : "hover:bg-white/10 text-white/50"
                }`}
              >
                <Icons.ChevronDown size={14} />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar player"
                title="Fechar"
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isLight ? "hover:bg-red-500/15 text-slate-500 hover:text-red-600" : "hover:bg-red-500/20 text-white/50 hover:text-red-400"
                }`}
              >
                <Icons.X size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// ============================================================
// FILTRO HORIZONTAL COM SETAS LATERAIS, LOOP CÍCLICO & HOLD CONTÍNUO
// ============================================================
// FILTRO HORIZONTAL COM SETAS LATERAIS, LOOP CÍCLICO & HOLD CONTÍNUO
// ============================================================
const LoopFilterStrip = ({
  items,
  activeItem,
  onSelect,
  variant,
  isLight = false,
}: {
  items: string[];
  activeItem: string;
  onSelect: (item: string) => void;
  variant: "music" | "digital";
  isLight?: boolean;
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [needsLoop, setNeedsLoop] = useState(false);
  const holdRafRef = useRef<number>(0);
  const holdDirRef = useRef<-1 | 1 | 0>(0);

  useEffect(() => {
    const wrap = wrapperRef.current;
    const el = containerRef.current;
    if (!wrap || !el) return;
    let alive = true;
    const check = () => {
      if (!alive || !wrapperRef.current || !containerRef.current) return;
      const btns = Array.from(containerRef.current.children) as HTMLElement[];
      const count = Math.min(items.length, btns.length);
      if (count === 0) {
        setNeedsLoop(false);
        return;
      }
      const singleWidth =
        btns.slice(0, count).reduce((sum, b) => sum + b.offsetWidth, 0) +
        Math.max(0, count - 1) * 6 +
        8;
      setNeedsLoop(singleWidth > wrapperRef.current.clientWidth + 2);
    };
    check();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(check) : null;
    ro?.observe(wrap);
    window.addEventListener("resize", check);
    (document as any).fonts?.ready?.then?.(check);
    return () => {
      alive = false;
      ro?.disconnect();
      window.removeEventListener("resize", check);
    };
  }, [items]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !needsLoop) return;
    const getPeriod = () => {
      const btns = Array.from(el.children) as HTMLElement[];
      if (btns.length > items.length) {
        const p = btns[items.length].offsetLeft - btns[0].offsetLeft;
        if (p > 0) return p;
      }
      return el.scrollWidth / 3;
    };
    const third = getPeriod();
    if (third > 0 && el.scrollLeft < 10) el.scrollLeft = third;

    const handleScroll = () => {
      const t = getPeriod();
      if (t <= 0) return;
      if (el.scrollLeft < t * 0.25) el.scrollLeft += t;
      else if (el.scrollLeft > t * 1.75) el.scrollLeft -= t;
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("scroll", handleScroll);
      el.removeEventListener("wheel", handleWheel);
    };
  }, [needsLoop, items.length]);

  const stopHold = useCallback(() => {
    holdDirRef.current = 0;
    if (holdRafRef.current) {
      cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = 0;
    }
  }, []);

  useEffect(() => stopHold, [stopHold]);

  const startHold = (dir: -1 | 1) => {
    stopHold();
    holdDirRef.current = dir;
    const el = containerRef.current;
    if (!el) return;
    // Passo imediato ao clicar + rolagem continua enquanto segurar pressionado
    el.scrollLeft += dir * 32;
    let tick = 0;
    const step = () => {
      if (holdDirRef.current !== dir || !containerRef.current) return;
      tick++;
      if (tick > 8) {
        containerRef.current.scrollLeft += dir * 4.2;
      }
      holdRafRef.current = requestAnimationFrame(step);
    };
    holdRafRef.current = requestAnimationFrame(step);
  };

  const rendered = needsLoop ? [...items, ...items, ...items] : items;

  const arrowBtnClass =
    variant === "music"
      ? isLight
        ? "bg-sky-600/10 hover:bg-sky-600/20 border-sky-600/25 text-sky-800"
        : "bg-cyan-500/10 hover:bg-cyan-400/25 border-cyan-400/30 text-cyan-200"
      : isLight
        ? "bg-neutral-900/8 hover:bg-neutral-900/15 border-neutral-900/15 text-neutral-800"
        : "bg-white/10 hover:bg-white/20 border-white/15 text-white/80";

  return (
    <div ref={wrapperRef} className="flex items-center gap-1.5 w-full min-w-0">
      {needsLoop && (
        <button
          type="button"
          aria-label="Rolar filtros para esquerda"
          onMouseDown={() => startHold(-1)}
          onMouseUp={stopHold}
          onMouseLeave={stopHold}
          onTouchStart={() => startHold(-1)}
          onTouchEnd={stopHold}
          onTouchCancel={stopHold}
          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer select-none ${arrowBtnClass}`}
        >
          <Icons.ChevronLeft size={14} />
        </button>
      )}

      <div
        ref={containerRef}
        className="flex-1 min-w-0 flex flex-nowrap overflow-x-auto gap-1.5 py-0.5 px-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        style={
          needsLoop
            ? {
                maskImage: "linear-gradient(to right, transparent 0%, black 1.5%, black 98.5%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 1.5%, black 98.5%, transparent 100%)",
              }
            : undefined
        }
      >
        {rendered.map((item, idx) => {
          const isActive = activeItem.toLowerCase() === item.toLowerCase();
          return (
            <button
              key={`${item}-${idx}`}
              type="button"
              onClick={() => onSelect(item)}
              className={`px-3 landscape-curto:px-2.5 md:px-4 py-1 sm:py-1.5 landscape-curto:py-1 text-[10px] sm:text-[11px] landscape-curto:text-[10px] md:text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                variant === "music"
                  ? isLight
                    ? isActive
                      ? "bg-gradient-to-r from-sky-600 to-emerald-600 text-white"
                      : "bg-sky-950/10 text-slate-700 hover:bg-sky-950/18 hover:text-slate-950"
                    : isActive
                      ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950"
                      : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                  : isLight
                    ? isActive
                      ? "bg-neutral-950 text-white"
                      : "bg-neutral-900/10 text-neutral-700 hover:bg-neutral-900/20 hover:text-neutral-950"
                    : isActive
                      ? "bg-white text-black"
                      : "bg-white/5 text-white/60 hover:bg-white/15 hover:text-white"
              }`}
            >
              {item === "TODOS" ? "TODOS" : item.toUpperCase()}
            </button>
          );
        })}
      </div>

      {needsLoop && (
        <button
          type="button"
          aria-label="Rolar filtros para direita"
          onMouseDown={() => startHold(1)}
          onMouseUp={stopHold}
          onMouseLeave={stopHold}
          onTouchStart={() => startHold(1)}
          onTouchEnd={stopHold}
          onTouchCancel={stopHold}
          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer select-none ${arrowBtnClass}`}
        >
          <Icons.ChevronRight size={14} />
        </button>
      )}
    </div>
  );
};

// ============================================================
const CatalogModal = ({
  isOpen,
  onClose,
  tracks,
  onPlayTrack,
  currentTrackId,
  isPlaying,
  logoUrl,
  emailContato,
  whatsappNumero,
  isLight = false,
  onToggleTheme,
}: {
  isOpen: boolean;
  onClose: () => void;
  tracks: Track[];
  onPlayTrack: (index: number) => void;
  currentTrackId: string;
  isPlaying: boolean;
  logoUrl?: string;
  emailContato?: string;
  whatsappNumero?: string;
  isLight?: boolean;
  onToggleTheme?: () => void;
}) => {
  const miniScale = useLandscapeMiniScale();
    const [activeFilter, setActiveFilter] = useState("TODOS");
  const [copiado, setCopiado] = useState(false);
  const [selectedService, setSelectedService] = useState<number>(0);
  const [servicePaused, setServicePaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const lastWheelRef = useRef(0);

  const filters = useMemo(() => {
    const genres = new Set(tracks.map((t) => t.genre).filter(Boolean));
    return ["TODOS", ...Array.from(genres)];
  }, [tracks]);

  const filteredTracks = useMemo(() => {
    return tracks.filter((track) => {
      if (activeFilter !== "TODOS" && track.genre !== activeFilter) return false;
            return true;
    });
  }, [tracks, activeFilter]);

  const total = filteredTracks.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    if (!currentTrackId || total === 0) return;
    const found = filteredTracks.findIndex((t) => t.id === currentTrackId);
    if (found !== -1) setActiveIndex(found);
  }, [currentTrackId, filteredTracks, total]);

  const nextTrackDeck = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevTrackDeck = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isOpen) return;
    if (window.location.search !== "?musica=1") {
      window.history.pushState({ modalOpen: true }, "", "/?musica=1");
    }
    const handlePopState = () => onClose();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") nextTrackDeck();
      if (e.key === "ArrowUp") prevTrackDeck();
    };
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, nextTrackDeck, prevTrackDeck]);

  useEffect(() => {
    if (!isOpen) return;
    const el = deckRef.current;
    if (!el || total <= 1) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      e.preventDefault();
      e.stopPropagation();
      const now = Date.now();
      if (now - lastWheelRef.current < 240) return;
      lastWheelRef.current = now;
      if (e.deltaY > 0) nextTrackDeck();
      else prevTrackDeck();
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [isOpen, total, nextTrackDeck, prevTrackDeck]);

  useEffect(() => {
    if (!isOpen || servicePaused) return;
    const timer = setInterval(() => {
      setSelectedService((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(timer);
  }, [isOpen, servicePaused]);

  if (!isOpen) return null;

  const linkWhatsapp = `https://wa.me/${whatsappNumero || WHATSAPP_DIGITAL}?text=${encodeURIComponent(
    "Olá! Vi o portfólio musical da OPORTUNITY e gostaria de um orçamento para música autoral / jingle sob encomenda."
  )}`;

  const copiarEmail = () => {
    if (!emailContato) return;
    navigator.clipboard.writeText(emailContato).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    });
  };

  const servicos = [
    {
      titulo: "Jingles & Campanhas",
      desc: "Músicas marcantes para anúncios, rádio, redes sociais e lançamentos de marca.",
      Icon: Icons.Radio,
    },
    {
      titulo: "Músicas Autorais",
      desc: "Composições inéditas sob medida para artistas, duplas e projetos musicais.",
      Icon: Icons.Mic2,
    },
    {
      titulo: "Trilhas & Identidade Sonora",
      desc: "Áudio exclusivo para vídeos, reels, podcasts, aberturas e projetos digitais.",
      Icon: Icons.Sparkles,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-40 backdrop-blur-md overflow-y-auto overflow-x-hidden overscroll-contain ${isLight ? "bg-[#f0f7fc]/95" : "bg-slate-950/92"}`}
    >
      <DynamicTerrainCanvas isLight={isLight} />
      <div className={`relative z-10 min-h-dvh flex flex-col justify-center ${miniScale < 1 ? "items-center px-0 py-0" : `px-2.5 sm:px-6 py-1.5 sm:py-6 landscape-curto:py-1.5 ${currentTrackId ? "pb-24 lg:pb-6 landscape-curto:pb-14" : "pb-2 sm:pb-6"}`}`}>
        <div
          className={`relative landscape-curto:!max-w-4xl mx-auto p-3 sm:p-7 md:p-9 landscape-curto:px-4 landscape-curto:py-2.5 [@media(min-width:768px)_and_(min-height:950px)]:py-12 rounded-2xl sm:rounded-3xl ${miniScale < 1 ? "shrink-0" : "max-w-3xl md:max-w-[88vw] lg:max-w-5xl xl:max-w-[1120px] w-full"}`}
          style={{
            ...(miniScale < 1
              ? {
                  width: 666,
                  minWidth: 666,
                  maxWidth: 666,
                  transform: `scale(${miniScale})`,
                  transformOrigin: "center center",
                }
              : {}),
            background: "transparent",
            border: isLight ? "1px solid rgba(2, 132, 199, 0.22)" : "1px solid rgba(34, 211, 238, 0.22)",
            boxShadow: isLight
              ? "0 24px 60px rgba(2, 132, 199, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9)"
              : "0 30px 75px rgba(0, 0, 0, 0.82), 0 0 40px rgba(6, 182, 212, 0.08), inset 0 1px 0 rgba(34, 211, 238, 0.18)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl p-[1px]"
            style={{
              background: isLight
                ? "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, transparent 40%, transparent 65%, rgba(16,185,129,0.28) 100%)"
                : "linear-gradient(135deg, rgba(34,211,238,0.35) 0%, transparent 38%, transparent 65%, rgba(16,185,129,0.30) 100%)",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
              WebkitMaskComposite: "xor",
            }}
          />
          <div className="landscape-curto:grid landscape-curto:grid-cols-2 landscape-curto:gap-x-5 landscape-curto:items-center">
          {/* Cabeçalho (compacto em 2 linhas no celular, horizontal no PC) */}
          <div className="mb-3 sm:mb-4 min-w-0 landscape-curto:col-start-1 landscape-curto:row-start-1">
            {/* Mobile (< sm): Logo + Botoes na linha 1, Titulo em largura cheia na linha 2 */}
            <div className="flex sm:hidden items-center justify-between gap-2 mb-2">
              {logoUrl && (
                <div className={`shrink-0 ${isLight ? "bg-slate-950 px-2 py-1 rounded-lg shadow-sm" : "bg-transparent px-2 py-1 rounded-lg"}`}>
                  <img
                    src={logoUrl}
                    alt="L'A HIT Música"
                    className="h-10 w-auto object-contain"
                  />
                </div>
              )}
              <div className="flex items-center gap-1.5 shrink-0">
                {onToggleTheme && (
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={isLight ? "Ativar modo noturno" : "Ativar modo claro"}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-sky-950/8 hover:bg-sky-950/15 border-sky-950/15 text-slate-800" : "bg-white/10 hover:bg-white/20 border-white/15 text-white/80"}`}
                  >
                    {isLight ? <Icons.Moon size={15} /> : <Icons.Sun size={15} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar"
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-sky-950/8 hover:bg-sky-950/15 border-sky-950/15 text-slate-800" : "bg-white/10 hover:bg-white/20 border-white/15 text-white/80"}`}
                >
                  <Icons.X size={17} />
                </button>
              </div>
            </div>

            <div className="sm:hidden">
              <h2 className={`text-lg sm:text-xl font-semibold tracking-tight leading-tight ${isLight ? "text-slate-950" : "text-white"}`}>
                Música Autoral &amp; Jingles
              </h2>
              <p className={`text-[11px] sm:text-xs mt-0.5 leading-snug ${isLight ? "text-slate-600" : "text-white/75"}`}>
                Criação musical exclusiva para empresas, campanhas, marcas e artistas.
              </p>
            </div>

            {/* Desktop (sm+): mantem layout horizontal lado a lado */}
            <div className="hidden sm:flex justify-between items-start gap-4">
              <div className="flex items-center gap-4">
                {logoUrl && (
                  <div className={`shrink-0 transition-all ${isLight ? "bg-slate-950 px-2.5 py-1.5 rounded-xl shadow-md" : "bg-transparent px-2.5 py-1.5 rounded-xl"}`}>
                    <img
                      src={logoUrl}
                      alt="L'A HIT Música"
                      className="h-14 md:h-16 landscape-curto:h-9 w-auto object-contain drop-shadow-[0_0_16px_rgba(0,240,255,0.35)]"
                    />
                  </div>
                )}
                <div>
                  <h2 className={`text-2xl md:text-3xl landscape-curto:text-lg font-semibold tracking-tight leading-tight ${isLight ? "text-slate-950" : "text-white"}`}>
                    Música Autoral &amp; Jingles
                  </h2>
                  <p className={`text-sm md:text-base landscape-curto:text-xs mt-1 leading-snug ${isLight ? "text-slate-600" : "text-white/75"}`}>
                    Criação musical exclusiva para empresas, campanhas, marcas e artistas.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 landscape-curto:absolute landscape-curto:top-2.5 landscape-curto:right-3.5 landscape-curto:z-20">
                {onToggleTheme && (
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={isLight ? "Ativar modo noturno" : "Ativar modo claro"}
                    className={`w-9 h-9 landscape-curto:w-8 landscape-curto:h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-sky-950/8 hover:bg-sky-950/15 border-sky-950/15 text-slate-800" : "bg-white/10 hover:bg-white/20 border-white/15 text-white/80"}`}
                  >
                    {isLight ? <Icons.Moon size={16} /> : <Icons.Sun size={16} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar"
                  className={`w-10 h-10 landscape-curto:w-8 landscape-curto:h-8 rounded-full border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${isLight ? "bg-sky-950/8 hover:bg-sky-950/15 border-sky-950/15 text-slate-800" : "bg-white/10 hover:bg-white/20 border-white/15 text-white/80"}`}
                >
                  <Icons.X size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Serviços: 3 selos limpos no celular + 3 colunas completas no PC */}
          <div className={`mb-2 pb-2 sm:mb-4 sm:pb-4 landscape-curto:mb-1 landscape-curto:pb-1 border-b landscape-curto:border-b-0 ${isLight ? "border-sky-600/20" : "border-cyan-500/15"} min-w-0 landscape-curto:col-start-1 landscape-curto:row-start-2`}>
            <p className={`hidden sm:block landscape-curto:!hidden text-[10px] font-bold uppercase tracking-[0.22em] mb-3 ${isLight ? "text-slate-500" : "text-white/65"}`}>
              O que criamos
            </p>
            {/* Mobile (< sm): 3 selos clicáveis — mostra descrição ao tocar */}
            <div className="sm:hidden landscape-curto:!block">
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { label: "Jingles", idx: 0, Icon: Icons.Radio },
                  { label: "Autorais", idx: 1, Icon: Icons.Mic2 },
                  { label: "Trilhas", idx: 2, Icon: Icons.Sparkles },
                ].map(({ label, idx, Icon }) => {
                  const active = selectedService === idx;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => { setSelectedService(idx); setServicePaused(true); }}
                      className={`flex flex-col items-center justify-center gap-1 py-1.5 landscape-curto:py-1 px-1 rounded-xl text-center transition-colors cursor-pointer border ${
                        active
                          ? isLight
                            ? "bg-gradient-to-r from-sky-600 to-emerald-600 text-white border-transparent"
                            : "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 border-transparent"
                          : isLight
                            ? "bg-sky-950/[0.05] text-slate-800 border-transparent hover:bg-sky-950/[0.10]"
                            : "bg-cyan-500/[0.08] text-cyan-100 border-transparent hover:bg-cyan-500/[0.16]"
                      }`}
                    >
                      <Icon size={14} className={active ? "" : (isLight ? "text-sky-600" : "text-cyan-300")} />
                      <span className="text-[11px] font-medium leading-none">{label}</span>
                    </button>
                  );
                })}
              </div>
              {servicos[selectedService] && (
                <div
                  className={`mt-2 landscape-curto:mt-1 px-3 py-2 landscape-curto:py-1 rounded-xl text-[11px] leading-snug border min-h-[72px] landscape-curto:min-h-[62px] flex items-center ${
                    isLight
                      ? "bg-white border-sky-600/25 text-slate-700 shadow-sm"
                      : "bg-cyan-500/[0.08] border-cyan-400/25 text-cyan-50/90"
                  }`}
                >
                  <span><strong className={isLight ? "text-slate-950" : "text-white"}>{servicos[selectedService].titulo}:</strong>{" "}{servicos[selectedService].desc}</span>
                </div>
              )}
            </div>
            {/* Desktop (sm+): 3 colunas editoriais completas */}
            <div className="hidden sm:grid sm:grid-cols-3 gap-4 landscape-curto:!hidden">
              {servicos.map((item) => {
                const Icon = item.Icon;
                return (
                  <div key={item.titulo} className="flex items-start gap-2.5 select-text">
                    <Icon size={15} className={`mt-0.5 shrink-0 ${isLight ? "text-sky-600" : "text-cyan-300/85"}`} />
                    <div>
                      <h3 className={`text-xs md:text-base font-semibold ${isLight ? "text-slate-950" : "text-white"}`}>{item.titulo}</h3>
                      <p className={`text-xs md:text-sm leading-relaxed mt-0.5 ${isLight ? "text-slate-600" : "text-white/75"}`}>{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 landscape-curto:col-start-2 landscape-curto:row-start-1 landscape-curto:row-span-3 landscape-curto:pt-11">
          {/* Cabeçalho compacto do Carrossel (1 única linha colada em cima) */}
          <div className="flex items-center justify-between gap-2 mb-1.5 min-h-[26px]">
            <p className={`text-[9px] sm:text-[10px] landscape-curto:text-[9px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.22em] landscape-curto:tracking-[0.14em] flex items-center gap-1.5 whitespace-nowrap ${isLight ? "text-emerald-700" : "text-emerald-300"}`}>
              <Icons.Headphones size={12} className="hidden sm:inline landscape-curto:!hidden" /> Portfólio sonoro
            </p>

            <div className={`flex items-center gap-1 sm:gap-2 landscape-curto:gap-1 transition-opacity shrink-0 ${total > 1 ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
              <div className="hidden sm:flex landscape-curto:!hidden items-center gap-1">
                {filteredTracks.map((t, idx) => (
                  <button
                    key={t.id || idx}
                    type="button"
                    aria-label={`Ir para faixa ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === safeIndex ? (isLight ? "w-5 bg-sky-600" : "w-5 bg-cyan-300") : (isLight ? "w-1.5 bg-slate-900/20 hover:bg-sky-600/60" : "w-1.5 bg-white/25 hover:bg-cyan-300/60")
                    }`}
                  />
                ))}
              </div>
              <span className={`text-[11px] font-mono border px-1.5 sm:px-2 py-0.5 rounded-full ${isLight ? "text-sky-800 bg-sky-600/10 border-sky-600/25" : "text-cyan-200/80 bg-cyan-500/10 border-cyan-400/25"}`}>
                {String(safeIndex + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={prevTrackDeck}
                aria-label="Faixa anterior"
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-sky-600/10 hover:bg-sky-600/20 border-sky-600/30 text-sky-700 hover:text-sky-950" : "bg-cyan-500/10 hover:bg-cyan-400/25 border-cyan-400/35 text-cyan-200 hover:text-white"}`}
              >
                <Icons.ChevronUp size={15} />
              </button>
              <button
                type="button"
                onClick={nextTrackDeck}
                aria-label="Próxima faixa"
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-sky-600/10 hover:bg-sky-600/20 border-sky-600/30 text-sky-700 hover:text-sky-950" : "bg-cyan-500/10 hover:bg-cyan-400/25 border-cyan-400/35 text-cyan-200 hover:text-white"}`}
              >
                <Icons.ChevronDown size={15} />
              </button>
            </div>
          </div>

          {/* Carrossel 3D Circular Neon (altura fixa mesmo vazio -> ZERO ressalte) */}
          {total === 0 ? (
            <div className="h-[178px] sm:h-[174px] landscape-curto:h-[140px] flex flex-col items-center justify-center text-center rounded-2xl bg-slate-900/40 border border-white/10 px-6">
              <Icons.Music4 size={34} className="text-cyan-400/35 mb-2.5" />
              <p className="text-white/60 text-sm">Nenhuma faixa encontrada para esse filtro.</p>
              <p className="text-white/35 text-xs mt-1">
                Chame no WhatsApp abaixo para ouvir referências do seu estilo!
              </p>
            </div>
          ) : (
            <div
              ref={deckRef}
              className="relative h-[178px] sm:h-[174px] landscape-curto:h-[140px] flex items-center justify-center select-none touch-none"
              style={{ perspective: "1200px" }}
            >
              {filteredTracks.map((track, idx) => {
                let diff = idx - safeIndex;
                if (total > 2) {
                  if (diff > total / 2) diff -= total;
                  if (diff < -total / 2) diff += total;
                }

                const isFront = diff === 0;
                const abs = Math.abs(diff);
                const isCurrent = currentTrackId === track.id;
                const isActive = isCurrent && isPlaying;
                const originalIndex = tracks.findIndex((t) => t.id === track.id);

                const yOffset = total === 2 && diff !== 0 ? 24 : diff * 24;
                const scale = isFront ? 1 : abs === 1 ? 0.91 : 0.82;
                const opacity = isFront ? 1 : abs === 1 ? 0.65 : 0;
                const rotateX = isFront ? 0 : diff > 0 ? -6 : 6;
                const zIndex = isFront ? 30 : abs === 1 ? 20 : 10;

                return (
                  <motion.div
                    key={track.id}
                    drag={isFront && total > 1 ? "y" : false}
                    dragConstraints={{ top: 0, bottom: 0 }}
                    dragElastic={0.22}
                    onDragEnd={(_, info) => {
                      if (info.offset.y < -30 || info.velocity.y < -300) nextTrackDeck();
                      else if (info.offset.y > 30 || info.velocity.y > 300) prevTrackDeck();
                    }}
                    initial={false}
                    animate={{ y: yOffset, scale, opacity, rotateX }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    onClick={() => {
                      if (!isFront) setActiveIndex(idx);
                      else onPlayTrack(originalIndex);
                    }}
                    style={{
                      zIndex,
                      pointerEvents: abs <= 1 ? "auto" : "none",
                      transformStyle: "preserve-3d",
                    }}
                    className={`absolute w-full rounded-2xl overflow-hidden border group cursor-pointer transition-colors ${
                      isFront
                        ? isActive
                          ? isLight
                            ? "bg-white border-emerald-500/80 shadow-[0_18px_40px_rgba(5,150,105,0.18)]"
                            : "bg-gradient-to-r from-emerald-950/95 via-slate-900/95 to-cyan-950/95 border-emerald-400/70 shadow-[0_18px_45px_rgba(16,185,129,0.32)]"
                          : isLight
                            ? "bg-white border-sky-600/45 hover:border-sky-600/75 shadow-[0_18px_40px_rgba(2,132,199,0.14)]"
                            : "bg-gradient-to-r from-cyan-950/95 via-slate-900/95 to-emerald-950/95 border-cyan-400/55 hover:border-cyan-300 shadow-[0_18px_45px_rgba(0,240,255,0.16)]"
                        : isLight
                          ? "bg-slate-100 border-sky-600/20 hover:border-sky-600/45"
                          : "bg-slate-950/90 border-cyan-500/25 hover:border-cyan-400/50"
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-0 bottom-0 w-1 ${
                        isActive
                          ? "bg-gradient-to-b from-emerald-300 to-cyan-400"
                          : "bg-gradient-to-b from-cyan-400 to-emerald-400"
                      } ${isFront ? "opacity-100" : "opacity-40"}`}
                    />

                    {isFront && (
                      <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-cyan-200/10 to-transparent" />
                    )}

                    <div className="relative z-10 flex items-center gap-3.5 sm:gap-4 p-4 pl-5 landscape-curto:py-2 landscape-curto:px-3 landscape-curto:pl-3.5">
                      <div className="w-7 text-center shrink-0">
                        {isActive ? (
                          <div className="flex items-end justify-center gap-0.5 h-5">
                            {[0, 1, 2].map((bar) => (
                              <motion.span
                                key={bar}
                                animate={{ height: [4, 16, 6, 14, 4] }}
                                transition={{ duration: 0.75, repeat: Infinity, delay: bar * 0.14 }}
                                className="w-1 bg-emerald-300 rounded-full"
                              />
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs font-mono text-cyan-300/80">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        )}
                      </div>

                      {track.image ? (
                        <div className="w-14 h-14 landscape-curto:w-11 landscape-curto:h-11 rounded-xl overflow-hidden shrink-0 border border-white/15">
                          <img
                            src={track.image}
                            alt={track.title}
                            className="w-full h-full object-cover"
                            draggable={false}
                          />
                        </div>
                      ) : (
                        <div className="w-14 h-14 landscape-curto:w-11 landscape-curto:h-11 rounded-xl bg-gradient-to-br from-cyan-500/25 to-emerald-500/25 border border-cyan-400/25 flex items-center justify-center shrink-0">
                          <Icons.Music size={20} className="text-cyan-200" />
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <h4 className={`text-base landscape-curto:text-sm font-semibold truncate ${isActive ? (isLight ? "text-emerald-700" : "text-emerald-200") : (isLight ? "text-slate-950" : "text-white")}`}>
                          {track.title}
                        </h4>
                        <p className={`text-xs truncate mt-0.5 ${isLight ? "text-slate-600" : "text-white/55"}`}>
                          {track.artist}
                          {track.genre ? ` • ${track.genre}` : ""}
                        </p>
                        <span className={`inline-block text-[10px] font-medium mt-1.5 ${isLight ? "text-sky-700" : "text-cyan-300/80"}`}>
                          {isFront
                            ? isActive
                              ? "Tocando agora"
                              : "Toque para ouvir amostra"
                            : "Toque para trazer à frente"}
                        </span>
                      </div>

                      <div
                        className={`w-10 h-10 landscape-curto:w-8 landscape-curto:h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? "bg-emerald-400 text-slate-950 shadow-[0_0_18px_rgba(52,211,153,0.5)]"
                            : isFront
                              ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950"
                              : "bg-white/10 text-cyan-200"
                        }`}
                      >
                        {isActive ? <Icons.Pause size={16} /> : <Icons.Play size={16} className="ml-0.5" />}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Filtros e Busca ABAIXO do Carrossel (sem apertar e sem ressalte!) */}
          <div className="mt-1.5 space-y-1">
            <LoopFilterStrip
              items={filters}
              activeItem={activeFilter}
              onSelect={setActiveFilter}
              variant="music" isLight={isLight}
            />
          </div>

          </div>

          {/* CTA final compacto */}
          <div className={`mt-2.5 pt-3 sm:mt-4 sm:pt-4 landscape-curto:mt-1 landscape-curto:pt-1.5 border-t ${isLight ? "border-sky-600/20" : "border-cyan-500/20"} min-w-0 landscape-curto:col-start-1 landscape-curto:row-start-3`}>
            <div className="flex flex-col sm:flex-row landscape-curto:!flex-col landscape-curto:items-stretch sm:items-center justify-center gap-2 sm:gap-5 landscape-curto:gap-2">
              <div>
                <h3 className={`text-sm sm:text-base font-semibold text-center sm:text-left landscape-curto:!text-center ${isLight ? "text-slate-950" : "text-white"}`}>
                  Quer uma música ou jingle exclusivo?
                </h3>
                
              </div>
              <a
                href={linkWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 hover:brightness-110 font-bold text-[13px] sm:text-sm px-5 py-2.5 sm:py-3 landscape-curto:w-full landscape-curto:py-2.5 rounded-xl sm:rounded-2xl transition-all shrink-0 ${isLight ? "bg-gradient-to-r from-sky-600 to-emerald-600 text-white shadow-[0_10px_24px_rgba(2,132,199,0.22)]" : "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-[0_0_24px_rgba(0,240,255,0.2)]"}`}
              >
                <Icons.MessageCircle size={17} />
                <span>Solicite orçamento</span>
              </a>
            </div>
          </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================
// MODAL DE SOLUÇÕES DIGITAIS (CARROSSEL 3D ACIMA + CLASSIFICAÇÃO ABAIXO)
// ============================================================
// MODAL DE SOLUÇÕES DIGITAIS (100% PLANILHA + SEPARADOR + URL)
// ============================================================
const DigitalCatalogModal = ({
  isOpen,
  onClose,
  emailContato,
  whatsappNumero,
  projetosSheet,
  isLight = false,
  onToggleTheme,
}: {
  isOpen: boolean;
  onClose: () => void;
  emailContato: string;
  whatsappNumero: string;
  projetosSheet: DigitalProject[];
  isLight?: boolean;
  onToggleTheme?: () => void;
}) => {
  const [copiado, setCopiado] = useState(false);
  const [selectedService, setSelectedService] = useState<number>(0);
  const [servicePaused, setServicePaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState("TODOS");
  const [activeIndex, setActiveIndex] = useState(0);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const prismaRef = useRef<HTMLDivElement | null>(null);
  const lightRef = useRef<HTMLDivElement | null>(null);
  const gridLightRef = useRef<HTMLDivElement | null>(null);
  const lastWheelRef = useRef(0);

  const projetos = projetosSheet;

  const categories = useMemo(() => {
    const cats = new Set<string>();
    projetos.forEach((p) => {
      const raw = (p.categoria || p.tag?.split("•")[0] || "").trim();
      raw.split(",").forEach((part) => {
        const clean = part.trim();
        if (clean) cats.add(clean);
      });
    });
    return ["TODOS", ...Array.from(cats)];
  }, [projetos]);

  const filteredProjetos = useMemo(() => {
    if (activeCategory === "TODOS") return projetos;
    const target = activeCategory.toLowerCase();
    return projetos.filter((p) => {
      const raw = (p.categoria || p.tag?.split("•")[0] || "").trim();
      return raw
        .split(",")
        .map((c) => c.trim().toLowerCase())
        .includes(target);
    });
  }, [projetos, activeCategory]);

  const total = filteredProjetos.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  const nextProjeto = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevProjeto = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isOpen) return;
    if (window.location.search !== "?projetos=1") {
      window.history.pushState({ digitalModalOpen: true }, "", "/?projetos=1");
    }
    const handlePopState = () => onClose();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") nextProjeto();
      if (e.key === "ArrowUp") prevProjeto();
    };
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, nextProjeto, prevProjeto]);

  useEffect(() => {
    if (!isOpen) return;
    const el = deckRef.current;
    if (!el || total <= 1) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      e.preventDefault();
      e.stopPropagation();
      const now = Date.now();
      if (now - lastWheelRef.current < 240) return;
      lastWheelRef.current = now;
      if (e.deltaY > 0) nextProjeto();
      else prevProjeto();
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [isOpen, total, nextProjeto, prevProjeto]);

  useEffect(() => {
    if (!isOpen) return;
    let lastMouseTime = 0;
    let rafId = 0;
    let t = 0;

    const applyPos = (px: number, py: number) => {
      if (prismaRef.current) {
        const x = (px / 100 - 0.5) * 44;
        const y = (py / 100 - 0.5) * 44;
        prismaRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (lightRef.current) {
        lightRef.current.style.setProperty("--lx", `${px}%`);
        lightRef.current.style.setProperty("--ly", `${py}%`);
      }
      if (gridLightRef.current) {
        gridLightRef.current.style.setProperty("--lx", `${px}%`);
        gridLightRef.current.style.setProperty("--ly", `${py}%`);
      }
    };

    const onMove = (e: MouseEvent) => {
      lastMouseTime = Date.now();
      const px = (e.clientX / Math.max(window.innerWidth, 1)) * 100;
      const py = (e.clientY / Math.max(window.innerHeight, 1)) * 100;
      applyPos(px, py);
    };

    // Movimento suave automatico para celular/telas sem mouse
    const drift = () => {
      if (Date.now() - lastMouseTime > 1600) {
        t += 0.012;
        const px = 50 + Math.sin(t) * 34;
        const py = 36 + Math.sin(t * 0.7) * 24;
        applyPos(px, py);
      }
      rafId = requestAnimationFrame(drift);
    };

    window.addEventListener("mousemove", onMove);
    rafId = requestAnimationFrame(drift);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, [isOpen]);

  // Auto-rotacao dos 3 servicos no celular (para ao clicar)
  useEffect(() => {
    if (!isOpen || servicePaused) return;
    const timer = setInterval(() => {
      setSelectedService((prev) => (prev + 1) % 4);
    }, 3200);
    return () => clearInterval(timer);
  }, [isOpen, servicePaused]);

  if (!isOpen) return null;

  const linkWhatsapp = `https://wa.me/${whatsappNumero || WHATSAPP_DIGITAL}?text=${encodeURIComponent(
    "Olá! Vi a OPORTUNITY e quero um orçamento para um site, página na bio ou catálogo sob medida."
  )}`;

  const copiarEmail = () => {
    if (!emailContato) return;
    navigator.clipboard.writeText(emailContato).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    });
  };

  const solucoes = [
    {
      titulo: "Página na Bio Exclusiva",
      desc: "Página na bio com identidade própria e foco em conversão.",
      Icon: Icons.Sparkles,
    },
    {
      titulo: "Catálogo Interativo",
      desc: "Vitrine com busca, filtros, fotos, vídeo e WhatsApp direto.",
      Icon: Icons.Layers,
    },
    {
      titulo: "Gestão pelo Celular",
      desc: "Atualize textos e fotos pela planilha, sem depender de programador.",
      Icon: Icons.Smartphone,
    },
    {
      titulo: "Planilhas & Scripts",
      desc: "Planilhas inteligentes, Google Apps Script e automações sob medida.",
      Icon: Icons.Terminal,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-40 backdrop-blur-md overflow-y-auto overflow-x-hidden overscroll-contain ${isLight ? "bg-[#f3f4f6]/95" : "bg-[#050608]/95"}`}
    >
      {/* 1. Grade arquitetônica sutil (48x48 com fade radial) */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            isLight ? "linear-gradient(to right, rgba(15, 23, 42, 0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.11) 1px, transparent 1px)" : "linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(circle at 50% 45%, black 35%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 45%, black 35%, transparent 80%)",
        }}
      />

      {/* 1b. Grade iluminada onde a luz pura encosta */}
      <div
        ref={gridLightRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={
          {
            "--lx": "42%",
            "--ly": "26%",
            backgroundImage:
              isLight ? "linear-gradient(to right, rgba(15, 23, 42, 0.50) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.50) 1px, transparent 1px)" : "linear-gradient(to right, rgba(255, 255, 255, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.55) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(360px circle at var(--lx) var(--ly), black 0%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(360px circle at var(--lx) var(--ly), black 0%, transparent 72%)",
          } as React.CSSProperties
        }
      />

      {/* 1c. Luz pura interagindo com a grade */}
      <div
        ref={lightRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={
          {
            "--lx": "42%",
            "--ly": "26%",
            background:
              "radial-gradient(460px circle at var(--lx) var(--ly), rgba(255, 255, 255, 0.34), rgba(186, 230, 253, 0.16) 42%, transparent 74%)",
            mixBlendMode: isLight ? "multiply" : "screen", opacity: isLight ? 0.55 : 1,
          } as React.CSSProperties
        }
      />

      {/* 2. Luz incidente suave entrando pelo canto superior esquerdo */}
      <div
        className="fixed pointer-events-none z-0"
        style={{
          top: "-120px",
          left: "-80px",
          width: "680px",
          height: "140px",
          background: "linear-gradient(90deg, rgba(255, 250, 235, 0.18), rgba(255, 255, 255, 0.02))",
          transform: "rotate(24deg)",
          filter: "blur(42px)",
        }}
      />

      {/* 3. Prisma de cor atmosférico (sem polígono atrás do texto) */}
      <div
        ref={prismaRef}
        className="fixed pointer-events-none z-0 transition-transform duration-300 ease-out"
        style={{
          top: "12%",
          left: "16%",
          width: "85vw",
          height: "68vh",
          background:
            "conic-gradient(from 125deg at 28% 30%, transparent 0deg, rgba(255, 245, 220, 0.34) 12deg, rgba(255, 180, 95, 0.26) 24deg, rgba(255, 95, 155, 0.24) 36deg, rgba(90, 155, 255, 0.36) 48deg, rgba(65, 235, 210, 0.28) 60deg, transparent 78deg)",
          filter: "blur(50px)",
          mixBlendMode: "screen",
        }}
      />

      <div className="relative z-10 min-h-dvh px-2.5 sm:px-6 py-1.5 sm:py-6 landscape-curto:py-1.5 flex flex-col justify-center">
        <div
          className="relative max-w-2xl md:max-w-[88vw] lg:max-w-5xl xl:max-w-[1120px] landscape-curto:!max-w-4xl w-full mx-auto p-3 sm:p-7 md:p-9 landscape-curto:px-4 landscape-curto:py-2.5 [@media(min-width:768px)_and_(min-height:950px)]:py-12 rounded-2xl sm:rounded-3xl"
          style={{
            background: isLight ? "rgba(255, 255, 255, 0.78)" : "rgba(11, 13, 18, 0.64)",
            backdropFilter: "blur(12px) saturate(150%)",
            WebkitBackdropFilter: "blur(12px) saturate(150%)",
            border: isLight ? "1px solid rgba(15, 23, 42, 0.10)" : "1px solid rgba(255, 255, 255, 0.08)",
            borderTop: isLight ? "1px solid rgba(255, 255, 255, 0.9)" : "1px solid rgba(255, 245, 225, 0.32)",
            borderLeft: isLight ? "1px solid rgba(255, 255, 255, 0.8)" : "1px solid rgba(255, 245, 225, 0.22)",
            boxShadow: isLight ? "0 28px 65px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9)" : "0 35px 80px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
          }}
        >
          {/* Reflexo prismático sutil na borda oposta */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl p-[1px]"
            style={{
              background:
                "linear-gradient(135deg, rgba(255, 240, 200, 0.32) 0%, transparent 35%, transparent 65%, rgba(110, 175, 255, 0.28) 85%, rgba(220, 130, 255, 0.24) 100%)",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
              WebkitMaskComposite: "xor",
            }}
          />
          <div className="landscape-curto:grid landscape-curto:grid-cols-2 landscape-curto:gap-x-5 landscape-curto:items-center">
          {/* Cabeçalho (compacto no celular sem estourar, horizontal no PC) */}
          <div className="mb-3 sm:mb-4 min-w-0 landscape-curto:col-start-1 landscape-curto:row-start-1">
            {/* Mobile: Logo + Botoes na mesma linha, Titulo em largura cheia abaixo */}
            <div className="flex sm:hidden items-center justify-between gap-2 mb-2">
              {LOGO_DIGITAL ? (
                <div className="w-32 h-10 flex items-center shrink-0">
                  <img
                    src={isLight ? "/logo-oportunity-dark.png" : LOGO_DIGITAL}
                    alt="OPORTUNITY"
                    className="w-full h-auto select-none pointer-events-none"
                  />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Icons.Code2 size={16} className={isLight ? "text-neutral-900" : "text-white"} />
                </div>
              )}
              <div className="flex items-center gap-1.5 shrink-0">
                {onToggleTheme && (
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={isLight ? "Ativar modo noturno" : "Ativar modo claro"}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-neutral-900/5 hover:bg-neutral-900/12 border-neutral-900/12 text-neutral-800" : "bg-white/10 hover:bg-white/20 border-white/15 text-white/80"}`}
                  >
                    {isLight ? <Icons.Moon size={15} /> : <Icons.Sun size={15} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar"
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-neutral-900/5 hover:bg-neutral-900/12 border-neutral-900/12 text-neutral-800" : "bg-white/10 hover:bg-white/20 border-white/15 text-white/80"}`}
                >
                  <Icons.X size={17} />
                </button>
              </div>
            </div>

            <div className="sm:hidden">
              <h2 className={`text-lg sm:text-xl font-semibold tracking-tight leading-tight ${isLight ? "text-neutral-950" : "text-white"}`}>
                Soluções Digitais
              </h2>
              <p className={`text-[11px] sm:text-xs mt-0.5 leading-snug ${isLight ? "text-neutral-600" : "text-white/75"}`}>
                Sites, páginas na bio, catálogos, planilhas e scripts sob medida.
              </p>
            </div>

            {/* Desktop (sm+): mantem layout horizontal lado a lado */}
            <div className="hidden sm:flex justify-between items-start gap-4">
              <div className="flex items-center gap-4">
                {LOGO_DIGITAL ? (
                  <div className="w-36 md:w-40 h-12 landscape-curto:w-28 landscape-curto:h-8 flex items-center justify-center shrink-0">
                    <img
                      src={isLight ? "/logo-oportunity-dark.png" : LOGO_DIGITAL}
                      alt="OPORTUNITY"
                      className="w-full h-auto select-none pointer-events-none"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Icons.Code2 size={18} className="text-white" />
                  </div>
                )}
                <div>
                  <h2 className={`text-2xl md:text-3xl landscape-curto:text-lg font-semibold tracking-tight ${isLight ? "text-neutral-950" : "text-white"}`}>
                    Soluções Digitais
                  </h2>
                  <p className={`text-sm md:text-base landscape-curto:text-xs mt-0.5 ${isLight ? "text-neutral-600" : "text-white/75"}`}>
                    Sites, páginas na bio, catálogos, planilhas e scripts sob medida.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 landscape-curto:absolute landscape-curto:top-2.5 landscape-curto:right-3.5 landscape-curto:z-20">
                {onToggleTheme && (
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={isLight ? "Ativar modo noturno" : "Ativar modo claro"}
                    className={`w-9 h-9 landscape-curto:w-8 landscape-curto:h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-neutral-900/5 hover:bg-neutral-900/12 border-neutral-900/12 text-neutral-800" : "bg-white/10 hover:bg-white/20 border-white/15 text-white/80"}`}
                  >
                    {isLight ? <Icons.Moon size={16} /> : <Icons.Sun size={16} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar"
                  className={`w-10 h-10 landscape-curto:w-8 landscape-curto:h-8 rounded-full border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${isLight ? "bg-neutral-900/5 hover:bg-neutral-900/12 border-neutral-900/12 text-neutral-800" : "bg-white/10 hover:bg-white/20 border-white/15 text-white/80"}`}
                >
                  <Icons.X size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* O que entregamos: 3 selos limpos no celular + 3 colunas completas no PC */}
          <div className={`mb-2 pb-2 sm:mb-4 sm:pb-4 landscape-curto:mb-1 landscape-curto:pb-1 border-b landscape-curto:border-b-0 ${isLight ? "border-neutral-900/12" : "border-white/15"} min-w-0 landscape-curto:col-start-1 landscape-curto:row-start-2`}>
            <p className={`hidden sm:block landscape-curto:!hidden text-[10px] font-bold uppercase tracking-[0.22em] mb-3 ${isLight ? "text-neutral-600" : "text-white/65"}`}>
              O que fazemos
            </p>
            {/* Mobile (< sm): 3 selos clicáveis — mostra descrição ao tocar */}
            <div className="sm:hidden landscape-curto:!block">
              <div className="grid grid-cols-4 gap-1 sm:gap-1.5">
                {[
                  { label: "Bio", idx: 0, Icon: Icons.Sparkles },
                  { label: "Catálogos", idx: 1, Icon: Icons.Layers },
                  { label: "No celular", idx: 2, Icon: Icons.Smartphone },
                  { label: "Scripts", idx: 3, Icon: Icons.Terminal },
                ].map(({ label, idx, Icon }) => {
                  const active = selectedService === idx;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => { setSelectedService(idx); setServicePaused(true); }}
                      className={`flex flex-col items-center justify-center gap-1 py-1.5 landscape-curto:py-1 px-1 rounded-xl text-center transition-colors cursor-pointer border ${
                        active
                          ? isLight
                            ? "bg-neutral-950 text-white border-neutral-950"
                            : "bg-white text-black border-white"
                          : isLight
                            ? "bg-neutral-900/[0.04] text-neutral-800 border-transparent hover:bg-neutral-900/[0.08]"
                            : "bg-white/[0.05] text-white/85 border-transparent hover:bg-white/[0.10]"
                      }`}
                    >
                      <Icon size={14} />
                      <span className="text-[10px] sm:text-[11px] font-medium leading-none">{label}</span>
                    </button>
                  );
                })}
              </div>
              {solucoes[selectedService] && (
                <div
                  className={`mt-2 landscape-curto:mt-1 px-3 py-2 landscape-curto:py-1 rounded-xl text-[11px] leading-snug border min-h-[72px] landscape-curto:min-h-[62px] flex items-center ${
                    isLight
                      ? "bg-white border-neutral-900/12 text-neutral-700 shadow-sm"
                      : "bg-white/[0.06] border-white/15 text-white/80"
                  }`}
                >
                  <span><strong className={isLight ? "text-neutral-950" : "text-white"}>{solucoes[selectedService].titulo}:</strong>{" "}{solucoes[selectedService].desc}</span>
                </div>
              )}
            </div>
            {/* Desktop (sm+): 3 colunas editoriais completas */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 landscape-curto:!hidden">
              {solucoes.map((item) => {
                const Icon = item.Icon;
                return (
                  <div key={item.titulo} className="flex items-start gap-2.5 select-text">
                    <Icon size={15} className={`mt-0.5 shrink-0 ${isLight ? "text-neutral-800" : "text-white/75"}`} />
                    <div>
                      <h3 className={`text-xs md:text-base font-semibold ${isLight ? "text-neutral-950" : "text-white"}`}>{item.titulo}</h3>
                      <p className={`text-[11px] sm:text-xs md:text-sm leading-relaxed mt-0.5 ${isLight ? "text-neutral-600" : "text-white/75"}`}>{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 landscape-curto:col-start-2 landscape-curto:row-start-1 landscape-curto:row-span-3 landscape-curto:pt-11">
          {/* Cabeçalho compacto do Carrossel (1 única linha colada em cima) */}
          <div className="flex items-center justify-between gap-2 mb-1.5 min-h-[32px]">
            <p className={`text-[9px] sm:text-[10px] landscape-curto:text-[9px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.22em] landscape-curto:tracking-[0.14em] flex items-center gap-1.5 whitespace-nowrap ${isLight ? "text-neutral-600" : "text-white/70"}`}>
              <Icons.Globe size={12} className="hidden sm:inline landscape-curto:!hidden" /> Projetos no ar
            </p>

            <div className={`flex items-center gap-1 sm:gap-2 landscape-curto:gap-1 transition-opacity shrink-0 ${total > 1 ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
              <div className="hidden sm:flex landscape-curto:!hidden items-center gap-1">
                {filteredProjetos.map((proj, idx) => (
                  <button
                    key={proj.id || idx}
                    type="button"
                    aria-label={`Ir para projeto ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === safeIndex ? (isLight ? "w-5 bg-neutral-900" : "w-5 bg-white") : (isLight ? "w-1.5 bg-neutral-900/20 hover:bg-neutral-900/50" : "w-1.5 bg-white/25 hover:bg-white/50")
                    }`}
                  />
                ))}
              </div>
              <span className={`text-[11px] font-mono border px-1.5 sm:px-2 py-0.5 rounded-full ${isLight ? "text-neutral-700 bg-neutral-900/5 border-neutral-900/12" : "text-white/60 bg-white/5 border-white/15"}`}>
                {String(safeIndex + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={prevProjeto}
                aria-label="Projeto anterior"
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-neutral-900/5 hover:bg-neutral-900/12 border-neutral-900/15 text-neutral-700 hover:text-black" : "bg-white/5 hover:bg-white/15 border-white/15 text-white/75 hover:text-white"}`}
              >
                <Icons.ChevronUp size={15} />
              </button>
              <button
                type="button"
                onClick={nextProjeto}
                aria-label="Próximo projeto"
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isLight ? "bg-neutral-900/5 hover:bg-neutral-900/12 border-neutral-900/15 text-neutral-700 hover:text-black" : "bg-white/5 hover:bg-white/15 border-white/15 text-white/75 hover:text-white"}`}
              >
                <Icons.ChevronDown size={15} />
              </button>
            </div>
          </div>

          {/* Palco 3D Circular (ou estado vazio com altura fixa) */}
          {total === 0 ? (
            <div className="h-[214px] sm:h-[202px] flex flex-col items-center justify-center text-center rounded-2xl bg-neutral-950/80 border border-white/15 px-6">
              <Icons.Layers size={34} className="text-white/30 mb-2.5" />
              <p className="text-white/70 text-sm">Nenhum projeto encontrado nessa categoria.</p>
              <p className="text-white/40 text-xs mt-1">
                Selecione TODOS abaixo ou solicite um orçamento no WhatsApp!
              </p>
            </div>
          ) : (
            <div
              ref={deckRef}
              className={`relative ${total <= 1 ? "h-auto py-1" : "h-[168px] sm:h-[188px] landscape-curto:h-[144px]"} transition-[height] duration-300 flex items-center justify-center select-none touch-none my-1`}
              style={{ perspective: "1200px" }}
            >
              {filteredProjetos.map((proj, idx) => {
                let diff = idx - safeIndex;
                if (total > 2) {
                  if (diff > total / 2) diff -= total;
                  if (diff < -total / 2) diff += total;
                }

                const isFront = diff === 0;
                const abs = Math.abs(diff);

                const yOffset = total === 2 && diff !== 0 ? 24 : diff * 24;
                const scale = isFront ? 1 : abs === 1 ? 0.92 : 0.84;
                const opacity = isFront ? 1 : abs === 1 ? 0.86 : 0;
                const rotateX = isFront ? 0 : diff > 0 ? -6 : 6;
                const zIndex = isFront ? 30 : abs === 1 ? 20 : 10;

                return (
                  <motion.div
                    key={proj.id || proj.titulo}
                    drag={isFront && total > 1 ? "y" : false}
                    dragConstraints={{ top: 0, bottom: 0 }}
                    dragElastic={0.22}
                    onDragEnd={(_, info) => {
                      if (info.offset.y < -30 || info.velocity.y < -300) nextProjeto();
                      else if (info.offset.y > 30 || info.velocity.y > 300) prevProjeto();
                    }}
                    initial={false}
                    animate={{ y: yOffset, scale, opacity, rotateX }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    onClick={() => {
                      if (!isFront) setActiveIndex(idx);
                      else if (proj.url) window.open(proj.url, "_blank", "noopener,noreferrer");
                    }}
                    style={{
                      zIndex,
                      pointerEvents: abs <= 1 ? "auto" : "none",
                      transformStyle: "preserve-3d",
                    }}
                    className={`${total <= 1 ? "relative" : "absolute"} w-full rounded-2xl overflow-hidden border transition-colors cursor-pointer ${
                    isFront
                      ? isLight
                        ? "bg-white border-neutral-900/25 hover:border-neutral-900/50 shadow-[0_20px_45px_rgba(15,23,42,0.12)]"
                        : "bg-[#060608] border-white/55 hover:border-white/80 shadow-[0_24px_60px_rgba(0,0,0,1)]"
                      : isLight
                        ? "bg-neutral-100 border-neutral-900/15 hover:border-neutral-900/35"
                        : "bg-neutral-900 border-white/30 hover:border-white/55"
                  }`}
                  >
                    <div className="flex flex-col sm:flex-row">
                      {proj.imagem && (
                        <div className="w-full sm:w-44 h-28 sm:h-auto shrink-0 border-b sm:border-b-0 sm:border-r border-white/10 overflow-hidden">
                          <img
                            src={proj.imagem}
                            alt={proj.titulo}
                            className="w-full h-full object-cover"
                            draggable={false}
                          />
                        </div>
                      )}
                      <div className="px-3.5 py-2.5 sm:p-5 landscape-curto:px-3.5 landscape-curto:py-2.5 flex-1 flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                        <span className={`text-[10px] md:text-xs font-semibold uppercase tracking-widest block mb-0.5 ${isLight ? "text-neutral-500" : "text-white/60"}`}>
                          {proj.tag}
                        </span>
                        <h4 className={`text-[14px] sm:text-base md:text-lg landscape-curto:text-sm font-semibold leading-snug ${isLight ? "text-neutral-950" : "text-white"}`}>
                          {proj.titulo}
                        </h4>
                        {proj.desc && (
                          <p className={`text-[11px] sm:text-xs md:text-sm landscape-curto:text-[11px] landscape-curto:line-clamp-2 mt-1 leading-snug ${isLight ? "text-neutral-600" : "text-white/75"}`}>
                            {proj.desc}
                          </p>
                        )}
                      </div>
                        <div
                          className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isLight ? (isFront ? "bg-neutral-950 text-white" : "bg-neutral-900/10 text-neutral-700") : (isFront ? "bg-white text-black" : "bg-white/10 text-white/70")
                          }`}
                        >
                          <Icons.ArrowUpRight size={16} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Classificação dos Projetos ABAIXO do Carrossel */}
          {categories.length > 2 && (
            <div className="mt-2">
              <LoopFilterStrip
                items={categories}
                activeItem={activeCategory}
                onSelect={setActiveCategory}
                variant="digital" isLight={isLight}
              />
            </div>
          )}

          </div>

          {/* CTA com frase de conversão */}
          <div className={`mt-4 pt-3.5 sm:mt-5 sm:pt-4 landscape-curto:mt-1 landscape-curto:pt-1.5 border-t ${isLight ? "border-neutral-900/12" : "border-white/15"} min-w-0 landscape-curto:col-start-1 landscape-curto:row-start-3`}>
            <div className="flex flex-col sm:flex-row landscape-curto:!flex-col landscape-curto:items-stretch sm:items-center justify-center gap-2 sm:gap-5 landscape-curto:gap-2">
              <h3 className={`text-[13px] sm:text-base font-semibold text-center sm:text-left landscape-curto:!text-center ${isLight ? "text-neutral-950" : "text-white"}`}>
                Precisa de um site, página na bio, catálogo ou planilha?
              </h3>
              <a
                href={linkWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 font-bold text-[13px] sm:text-sm px-5 py-2.5 sm:py-3 landscape-curto:w-full landscape-curto:py-2.5 rounded-xl sm:rounded-2xl transition-colors shrink-0 ${isLight ? "bg-neutral-950 hover:bg-neutral-800 text-white" : "bg-white hover:bg-neutral-200 text-black"}`}
              >
                <Icons.MessageCircle size={17} />
                <span>Solicite orçamento</span>
              </a>
            </div>
          </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================
// EFEITO ESPECTRO DE LUZ (MODAL TECNOLÓGICO — PRETO, BRANCO & PRATA)
// ============================================================
// EFEITO ESPECTRO DE LUZ (MODAL TECNOLÓGICO — VISÍVEL E ELEGANTE)
// ============================================================
// EFEITO CRISTAL & REFRAÇÃO DE LUZ (MODAL TECNOLÓGICO — SEM ONDAS)
// ============================================================
const BackgroundEffect = ({ tipo, bgImage, themeColor, highlightColor }: { 
  // EFEITO: IMAGEM DE FUNDO (prioridade máxima)
    tipo: string; 
  bgImage?: string;
  themeColor: string;
  highlightColor: string;
}) => {
  if (bgImage && bgImage.trim() !== "") {
    return (
      <div className="fixed inset-0 -z-10">
        <img 
          src={bgImage} 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        {/* Overlay escuro para contraste e legibilidade */}
        <div className="absolute inset-0 bg-black/60" />
      </div>
    );
  }

  // EFEITO: GRADIENTE
  if (tipo === "gradiente") {
return (
  <div className="fixed inset-0 -z-10 bg-slate-900">        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/60 via-purple-900/40 to-slate-950" />
        <div className="absolute top-0 left-0 right-0 h-[50%] bg-gradient-to-b from-cyan-500/30 via-cyan-500/10 to-transparent" />
        <motion.div 
          className="absolute top-10 right-10 w-96 h-96 bg-cyan-400/30 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-10 left-10 w-64 h-64 bg-purple-500/25 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
    );
  }

  // EFEITO: ONDAS
  if (tipo === "ondas") {
    return <DynamicTerrainCanvas />;
  }

  // EFEITO: PARTÍCULAS
if (tipo === "particulas") {
  return <ParticlesBackground />;
}

 // EFEITO: ARTISTA (palco com holofotes)
if (tipo === "artista") {
  return <ArtistBackground themeColor={themeColor} highlightColor={highlightColor} />;
}

// EFEITO: CÉU ESTRELADO
if (tipo === "estrelado") {
return <StarGalaxyBackground themeColor={themeColor} highlightColor={highlightColor} />;}

  // EFEITO: PADRÃO
  return (
    <div className="fixed inset-0 -z-10 bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-transparent to-emerald-500/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
    </div>
  )
};


// ============================================================
// EFEITO DE ONDAS DINÂMICAS (ORIGINAL)
// ============================================================
// EFEITO DE ONDAS DINÂMICAS (SEM VAZAMENTO DE LOOP ENTRE TEMAS)
// ============================================================
const DynamicTerrainCanvas = ({ isLight = false }: { isLight?: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isLightRef = useRef(isLight);

  useEffect(() => {
    isLightRef.current = isLight;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [isLight]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let frame = 0;
    let rafId = 0;
    let cancelled = false;

    const lines: any[] = [];
    const gap = 35;
    const buildLines = () => {
      lines.length = 0;
      const rows = Math.ceil(height / gap) + 2;
      for (let i = 0; i < rows; i++) {
        lines.push({
          y: i * gap,
          baseY: i * gap,
          speed: 0.015 + Math.random() * 0.015,
          amplitude: 12 + Math.random() * 15,
          offset: Math.random() * Math.PI * 2,
        });
      }
    };
    buildLines();

    const animate = () => {
      if (cancelled) return;
      const light = isLightRef.current;
      const rows = lines.length || 1;

      ctx.fillStyle = light ? "rgba(240, 247, 252, 0.28)" : "rgba(2, 6, 23, 0.22)";
      ctx.fillRect(0, 0, width, height);
      ctx.lineWidth = 1.2;

      lines.forEach((line, i) => {
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, light ? "rgba(240, 247, 252, 0)" : "rgba(2, 6, 23, 0)");
        gradient.addColorStop(
          0.5,
          light
            ? `rgba(2, 132, 199, ${0.10 + (i / rows) * 0.24})`
            : `rgba(59, 130, 246, ${0.10 + (i / rows) * 0.30})`
        );
        gradient.addColorStop(1, light ? "rgba(240, 247, 252, 0)" : "rgba(2, 6, 23, 0)");

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        for (let x = 0; x <= width; x += 12) {
          const wave1 = Math.sin(x * 0.003 + frame * line.speed + line.offset) * line.amplitude;
          const wave2 = Math.cos(x * 0.008 - frame * 0.008) * (line.amplitude * 0.4);
          const y = line.baseY + wave1 + wave2;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      frame++;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      buildLines();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ width: "100vw", height: "100vh", zIndex: 0 }}
    />
  );
};

// ============================================================
const ParticlesBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: { x: number; y: number; radius: number; speedX: number; speedY: number }[] = [];
    let animationId: number;
    
    // Função para redimensionar o canvas e recriar partículas
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      
      // Recriar partículas para a nova dimensão
      particles = [];
      for (let i = 0; i < 100; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5
        });
      }
    };
    
    // Inicializar
    handleResize();
    
    // Animação
    const animate = () => {
      if (!ctx) return;
      ctx.fillStyle = "rgba(2, 6, 23, 0.1)";
      ctx.fillRect(0, 0, width, height);
      
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${Math.random() * 0.5})`;
        ctx.fill();
        
        p.x += p.speedX;
        p.y += p.speedY;
        
        // Voltar ao outro lado quando sair da tela
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    // Listeners
    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

// ============================================================
// EFEITO ARTISTA - VERSÃO ORIGINAL (QUE FUNCIONAVA)
// ============================================================
const ArtistBackground = ({ themeColor, highlightColor }: { themeColor: string; highlightColor: string }) => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    let rafId: number;
    let targetX = 50, targetY = 50, currentX = 50, currentY = 50;
    const handleMouse = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 100;
      targetY = (e.clientY / window.innerHeight) * 100;
    };
    const animate = () => {
      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;
      setMousePos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(animate);
    };
    window.addEventListener("mousemove", handleMouse);
    animate();
    return () => { window.removeEventListener("mousemove", handleMouse); cancelAnimationFrame(rafId); };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 bg-slate-950 overflow-hidden">
      
      {/* Luz ambiente suave */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-black" />
      
      {/* Holofote principal - segue mouse suavemente */}
      <div 
        className="absolute transition-all duration-300 ease-out"
        style={{
          left: `${mousePos.x}%`,
          top: `${mousePos.y}%`,
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background: `radial-gradient(circle, ${themeColor}15 0%, ${themeColor}08 30%, transparent 70%)`,
        }}
      />
      

      {/* Luzes fixas suaves nos cantos */}
      <div className="absolute top-0 left-0 w-[40%] h-[40%]"
        style={{ background: `radial-gradient(circle at 30% 30%, ${themeColor}08, transparent 70%)` }} />
      <div className="absolute bottom-0 right-0 w-[40%] h-[40%]"
        style={{ background: `radial-gradient(circle at 70% 70%, ${highlightColor}06, transparent 70%)` }} />
    </div>
  );
};


// ============================================================


// ============================================================
// CÉU ESTRELADO - COM MOUSE, PORÉM LEVE
// ============================================================
const StarGalaxyBackground = ({ themeColor, highlightColor }: { themeColor: string; highlightColor: string }) => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isMobile, setIsMobile] = useState(false);

  // Mouse tracking (mais leve)
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth),
        y: (e.clientY / window.innerHeight),
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  // Detectar mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Configurações REDUZIDAS para performance
  const bigStars = isMobile ? 10 : 15;
  const midStars = isMobile ? 20 : 30;
  const smallStars = isMobile ? 40 : 60;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      
      {/* Fundo base */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950/30 to-purple-950/10" />
      
      {/* NEBULOSA ÚNICA (sem animação) */}
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[250px] rounded-full blur-3xl opacity-25"
        style={{ background: `radial-gradient(ellipse, ${themeColor}15, transparent 80%)` }} />

      {/* VIA LÁCTEA COM PARALLAX LEVE */}
      <div 
        className="absolute inset-0 opacity-15"
        style={{
          background: `linear-gradient(135deg, transparent 35%, ${themeColor}10 45%, ${highlightColor}15 50%, ${themeColor}10 55%, transparent 65%)`,
          transform: `rotate(${15 + mousePos.x * 5}deg)`,
          transition: "transform 0.2s ease-out",
        }}
      />

      {/* ESTRELAS GRANDES (apenas 15) */}
      {useMemo(() => [...Array(bigStars)].map((_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 2 + Math.random() * 3,
        delay: Math.random() * 3,
      })), [bigStars]).map((st, i) => (
        <motion.div
          key={`big-${i}`}
          className="absolute rounded-full bg-white"
          style={{ width: 2, height: 2, left: `${st.left}%`, top: `${st.top}%`, boxShadow: "0 0 4px rgba(255,255,255,0.5)" }}
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: st.duration, repeat: Infinity, delay: st.delay }}
        />
      ))}

      {useMemo(() => [...Array(midStars)].map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        opacity: 0.3 + Math.random() * 0.4,
      })), [midStars]).map((st, i) => (
        <div key={`mid-${i}`} className="absolute rounded-full bg-white"
          style={{ width: 1, height: 1, left: `${st.left}%`, top: `${st.top}%`, opacity: st.opacity }} />
      ))}

      {useMemo(() => [...Array(smallStars)].map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        alpha: 0.1 + Math.random() * 0.2,
      })), [smallStars]).map((st, i) => (
        <div key={`small-${i}`} className="absolute rounded-full"
          style={{ width: 0.5, height: 0.5, backgroundColor: `rgba(255, 255, 255, ${st.alpha})`, left: `${st.left}%`, top: `${st.top}%` }} />
      ))}

      {/* VIGNETTE */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at ${mousePos.x * 100}% ${mousePos.y * 100}%, transparent 40%, rgba(0,0,0,0.4) 100%)` }} />
    </div>
  );
};

// ============================================================
// LOADING
// ============================================================
const LoadingSpinner = () => (
  <div className="op-page-shell min-h-screen bg-black flex items-center justify-center px-6">
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex flex-col items-center gap-6"
    >
      <img
        src={LOGO_DIGITAL || "/logo-oportunity.png"}
        alt="OPORTUNITY"
        className="w-44 sm:w-52 h-auto select-none pointer-events-none opacity-95"
      />
      <div className="w-28 h-[1.5px] bg-white/10 rounded-full overflow-hidden relative">
        <motion.div
          className="absolute inset-y-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-white/85 to-transparent"
          animate={{ x: ["-100%", "220%"] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  </div>
);

// ============================================================
// COMPONENTE DO CARD DE EMAIL (MESMO ESTILO DOS CARDS 3D)
// ============================================================
const EmailCard = ({ link, index, customDelay, themeColor, highlightColor, fontFamily, fontSize, getIcon, isLight = false }: any) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const email = link.url.replace("mailto:", "");
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: customDelay ?? index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.01, y: -2, zIndex: 10, transition: { type: "spring", stiffness: 300, damping: 20 } }}
      whileTap={{ scale: 0.98 }}
      onClick={handleCopy}
      className="relative group cursor-pointer"
      style={{ fontFamily, perspective: "1000px" }}
    >
      <div className="opd-card relative px-4 py-3 sm:p-4 min-h-[66px] landscape-curto:min-h-0 landscape-curto:px-3 landscape-curto:py-2 flex items-center rounded-2xl transition-all duration-500 overflow-hidden"
style={{
  ["--opd-wave" as string]: `${(0.95 + (customDelay ?? 0.45) * 1.9).toFixed(2)}s`,
  background: isLight ? "#ffffff" : "rgba(255, 255, 255, 0.02)",
  backdropFilter: isLight ? undefined : "blur(20px)",
  borderColor: isLight ? "rgba(15, 23, 42, 0.14)" : "rgba(255, 255, 255, 0.25)",
  borderWidth: "1px",
  borderStyle: "solid",
  boxShadow: isLight ? "0 4px 14px rgba(15, 23, 42, 0.05)" : "0 0 14px -4px rgba(255,255,255,0.16), inset 0 1px 0 0 rgba(255,255,255,0.18)",
  transition: "all 0.3s ease",
}}
      >
        {/* Spotlight */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
          style={{ background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${themeColor}10, transparent 40%)` }} />
        
        {/* Barra lateral */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 group-hover:h-3/4 transition-all duration-500 rounded-r-full"
          style={{ backgroundColor: themeColor }} />

        {/* Conteúdo */}
        <div className="relative z-10 w-full flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Ícone */}
            <motion.div whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.15 }} transition={{ duration: 0.5 }} className="relative">
              <div className="transition-all duration-300 group-hover:scale-110"
                style={{ color: isLight ? "#171717" : themeColor }}>
                {getIcon(link.icon)}
              </div>
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full -z-10" style={{ backgroundColor: `${themeColor}20` }} />
            </motion.div>

            {/* Label */}
            <div>
<span className={`${fontSize} font-medium tracking-wide transition-colors duration-300 ${isLight ? "text-neutral-900 group-hover:text-black" : "text-white/90 group-hover:text-white"}`}>
                          {link.label}
                        </span>
            </div>
          </div>

          {/* E-mail + Botão Copiar */}
          <div className="flex items-center gap-2">
            <span className={`text-xs font-mono transition-colors duration-300 landscape-curto:hidden ${isLight ? "text-neutral-700 group-hover:text-black" : "text-white/70 group-hover:text-white/95"}`}>
              {link.url.replace("mailto:", "")}
            </span>
            <motion.div whileTap={{ scale: 0.8 }} className="cursor-pointer flex-shrink-0">
              {copied ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1 bg-green-500/20 text-green-400 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] font-medium"
                >
                  <Icons.Check size={12} />
                  COPIADO
                </motion.div>
              ) : (
                <Icons.Copy 
                  size={16} 
                  className={isLight ? "text-neutral-600 group-hover:text-black transition-colors" : "text-white/55 group-hover:text-white/90 transition-colors"} 
                />
              )}
            </motion.div>
          </div>
        </div>

        {/* Linha inferior */}
        <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/0 to-transparent group-hover:via-white/20 transition-all duration-300" />
      </div>
    </motion.div>
  );
};

const hexToPercent = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return `${Math.round(r * 100)}% ${Math.round(g * 100)}% ${Math.round(b * 100)}%`;
};


const useFavicon = (url: string) => {
  useEffect(() => {
    const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    (link as HTMLLinkElement).type = 'image/png';
    (link as HTMLLinkElement).rel = 'icon';
    (link as HTMLLinkElement).href = url;
    document.head.appendChild(link);
  }, [url]);
};

// ============================================================
// CARD EXPANSÍVEL — STORYTELLING OPORTUNITY
// ============================================================
const StorytellingCard = ({ isLight = false }: { isLight?: boolean }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
      className="w-full mt-1 landscape-curto:mt-1.5"
    >

      <div
        className={`relative opd-card w-full rounded-2xl border overflow-hidden transition-colors ${isLight ? "bg-white border-neutral-900/12 hover:border-neutral-900/30 shadow-[0_4px_14px_rgba(15,23,42,0.05)]" : "bg-white/[0.02] border-white/25 hover:border-white/45 shadow-[0_0_12px_-4px_rgba(255,255,255,0.14),inset_0_1px_0_0_rgba(255,255,255,0.16)]"}`}
        style={{ backdropFilter: "blur(20px)", ["--opd-wave" as string]: "1.95s" }}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="w-full px-4 py-2 sm:py-3 landscape-curto:py-1.5 flex items-center justify-center gap-2.5 text-center cursor-pointer group"
        >
          <Icons.DoorOpen size={16} className={`transition-colors shrink-0 ${isLight ? "text-neutral-700 group-hover:text-black" : "text-white/75 group-hover:text-white"}`} />
          <span className={`text-sm font-medium tracking-wide ${isLight ? "text-neutral-900 group-hover:text-black" : "text-white/90 group-hover:text-white"}`}>
            Por trás do nome OPORTUNITY
          </span>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className={`shrink-0 ${isLight ? "text-neutral-500 group-hover:text-black" : "text-white/50 group-hover:text-white"}`}
          >
            <Icons.ChevronDown size={16} />
          </motion.div>
        </button>

        <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`} aria-hidden={!open}>
          <div className="overflow-hidden">
              <div className={`px-5 pb-5 pt-2 border-t space-y-4 text-xs leading-relaxed ${isLight ? "border-neutral-900/10 text-neutral-600" : "border-white/10 text-white/65"}`}>
                <div className="flex items-start gap-3">
                  <Icons.Compass size={15} className={`mt-0.5 shrink-0 ${isLight ? "text-neutral-700" : "text-white/75"}`} />
                  <p>
                    <strong className={isLight ? "text-neutral-950 font-semibold" : "text-white font-semibold"}>Do latim <em>ob portus</em>:</strong>{" "}
                    significa <em>“diante do porto”</em>. Na antiguidade, oportunidade era o vento favorável que guiava o navio ao destino seguro. Por isso o <strong className={isLight ? "text-neutral-950" : "text-white"}>P</strong> da nossa marca é uma porta aberta — o caminho entre uma ideia e o resultado.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Icons.Sparkles size={15} className={`mt-0.5 shrink-0 ${isLight ? "text-neutral-700" : "text-white/75"}`} />
                  <p>
                    <strong className={isLight ? "text-neutral-950 font-semibold" : "text-white font-semibold"}>Em cada projeto:</strong>{" "}
                    seja um site, um catálogo ou uma música autoral sob encomenda, criamos ferramentas que abrem portas reais — mais clientes, mais conexão e identidade própria.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Icons.Rocket size={15} className={`mt-0.5 shrink-0 ${isLight ? "text-neutral-700" : "text-white/75"}`} />
                  <p>
                    <strong className={isLight ? "text-neutral-950 font-semibold" : "text-white font-semibold"}>Além do esperado:</strong>{" "}
                    inspiração também na sonda <em>Opportunity</em> da NASA em Marte — projetada para 90 dias, superou todos os limites e operou por quase <strong className={isLight ? "text-neutral-950" : "text-white"}>15 anos</strong>. Resiliência, precisão e engenharia.
                  </p>
                </div>

                <p className={`pt-2 border-t text-[11px] italic text-center ${isLight ? "border-neutral-900/10 text-neutral-500" : "border-white/10 text-white/45"}`}>
                  Do papel ao palco, da ideia à tela.
                  <span className={`block not-italic mt-1 text-[10px] ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                    Sites, Páginas na Bio, Catálogos Interativos, Músicas Autorais &amp; Jingles sob encomenda
                  </span>
                </p>
              </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================
// COMPONENTE PRINCIPAL
// ============================================================
const EmailTile = ({ link, delay, getIcon }: any) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    const email = (link.url || "").replace(/^mailto:/i, "");
    if (!email) return;
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      title={(link.url || "").replace(/^mailto:/i, "")}
      className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white/[0.02] hover:bg-white/[0.07] border border-white/15 hover:border-white/35 transition-colors cursor-pointer min-w-[84px]"
    >
      <div className={copied ? "text-emerald-400" : "text-white/80"}>
        {copied ? <Icons.Check size={15} /> : getIcon(link.icon || "mail", "currentColor", 15)}
      </div>
      <span className={`text-[11px] font-medium tracking-wide ${copied ? "text-emerald-300" : "text-white/90"}`}>
        {copied ? "Copiado!" : link.label}
      </span>
    </motion.button>
  );
};

export default function HomeClient({ initialData }: { initialData?: any }) {
  const [links, setLinks] = useState<any[]>(initialData?.links || []);
  const [catalogTracks, setCatalogTracks] = useState<Track[]>(initialData?.catalogTracks || []);
  const [countdowns, setCountdowns] = useState<Countdown[]>(initialData?.countdowns || []);
  const [digitalProjects, setDigitalProjects] = useState<DigitalProject[]>(initialData?.digitalProjects || []);
  const [config, setConfig] = useState<any>(initialData?.config || null);
  const [loading, setLoading] = useState(!initialData?.config);
  const [logoTamanho, setLogoTamanho] = useState(initialData?.logoTamanho || "h-20");
  const [showCatalog, setShowCatalog] = useState(false);
  const [showDigitalCatalog, setShowDigitalCatalog] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const isLight = theme === "light";

  useEffect(() => {
    try {
      const saved = localStorage.getItem("oportunity_theme");
      const resolved: "dark" | "light" = saved === "light" ? "light" : "dark";
      setTheme(resolved);
      document.documentElement.dataset.theme = resolved;
    } catch {}
    const onStorage = (e: StorageEvent) => {
      if (e.key === "oportunity_theme") {
        const next: "dark" | "light" = e.newValue === "light" ? "light" : "dark";
        setTheme(next);
        document.documentElement.dataset.theme = next;
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("oportunity_theme", next);
        document.documentElement.dataset.theme = next;
      } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search);
      if (p.get("projetos") === "1") setShowDigitalCatalog(true);
      else if (p.get("musica") === "1") setShowCatalog(true);
    }
  }, []);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const fontMap: Record<string, string> = {
    padrao: "var(--font-jakarta), system-ui, sans-serif",
    elegante: "var(--font-jakarta), system-ui, sans-serif",
    moderna: "'Poppins', sans-serif",
    tecnica: "'DM Mono', monospace",
    fina: "'Montserrat', sans-serif",
    negrito: "'Bebas Neue', sans-serif",
    cursiva: "'Caveat', cursive",
    geometrica: "'Outfit', sans-serif",
    serifada: "'Merriweather', serif",
    clean: "'Manrope', sans-serif"
  };

  const getFontSize = (tamanho: string) => {
    const tamanhos: Record<string, string> = {
      xs: "text-xs", sm: "text-sm", base: "text-base",
      md: "text-md", lg: "text-lg", xl: "text-xl", "2xl": "text-2xl"
    };
    return tamanhos[tamanho] || "text-base";
  };

  const getLogoTamanho = (tipo: string) => {
    const tamanhos: Record<string, string> = {
      pequeno: "h-12", medio: "h-16", grande: "h-20",
      muito_grande: "h-24", maximo: "h-28", enorme: "h-32"
    };
    return tamanhos[tipo] || "h-20";
  };

const getIcon = (iconName: string, color?: string, size = 18) => {
  const lower = (iconName || "").trim().toLowerCase();
  if (lower === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
    );
  }
  if (lower === "instagram") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  const name = lower.charAt(0).toUpperCase() + lower.slice(1);
  const Icon = (Icons as any)[name];
  return Icon ? <Icon size={size} style={{ color: color || undefined }} /> : <Icons.ArrowUpRight size={size} style={{ color: color || undefined }} />;
};

  // Controles do Player
  const playTrack = useCallback((index: number) => {
    const track = catalogTracks[index];
    if (!track?.audioUrl) return;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setCurrentTrack(track);
    setCurrentTrackIndex(index);
    setIsPlaying(true);
    setCurrentTime(0);
    setDuration(0);
  }, [catalogTracks]);

  const nextTrack = useCallback(() => {
    if (catalogTracks.length === 0) return;
    const nextIndex = (currentTrackIndex + 1) % catalogTracks.length;
    playTrack(nextIndex);
  }, [catalogTracks.length, currentTrackIndex, playTrack]);

  const prevTrack = useCallback(() => {
    if (catalogTracks.length === 0) return;
    const prevIndex = (currentTrackIndex - 1 + catalogTracks.length) % catalogTracks.length;
    playTrack(prevIndex);
  }, [catalogTracks.length, currentTrackIndex, playTrack]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => setIsPlaying(false));
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const stopAndClosePlayer = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTrack(null);
    setCurrentTrackIndex(-1);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  const handleSeek = useCallback((time: number) => {
    if (audioRef.current && !isNaN(time)) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  
  // Efeito do áudio (recria Audio só ao trocar de faixa)
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const nextTrackRef = useRef(nextTrack);
  nextTrackRef.current = nextTrack;

  useEffect(() => {
    if (!currentTrack?.audioUrl) return;

    const audio = new Audio(currentTrack.audioUrl);
    audio.muted = isMuted;
    audio.volume = isMuted ? 0 : volume;
    audioRef.current = audio;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => nextTrackRef.current();

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleEnded);

    if (isPlayingRef.current) audio.play().catch(() => {});

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [currentTrack]);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

// Buscar dados (com abertura instantânea via cache + atualização em segundo plano)
useEffect(() => {
  const CACHE_KEY = "oportunity_cache_v1";
  if (!initialData?.config) {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.config) {
          setConfig(parsed.config);
          setLinks(parsed.links || []);
          setCatalogTracks(parsed.catalogTracks || []);
          setCountdowns(parsed.countdowns || []);
          setDigitalProjects(parsed.digitalProjects || []);
          if (parsed.logoTamanho) setLogoTamanho(parsed.logoTamanho);
          setLoading(false);
        }
      }
    } catch {}
  }

  const fetchData = async () => {
    try {
      const response = await fetch(URL_CSV);
      const text = await response.text();
      const data = Papa.parse(text, { header: true, skipEmptyLines: true }).data;

      if (data && data.length > 0) {
        const primeiraLinha = data[0] as any;
        const tamanhoCelulaA4 = (data[3] as any)?.nome_artista || "grande";
        setLogoTamanho(getLogoTamanho(tamanhoCelulaA4));

        const linksList: any[] = [];
        const catalogList: Track[] = [];
        const countdownList: Countdown[] = [];
        const digitalList: DigitalProject[] = [];
        const ordemList: string[] = [];
        const espacamentoList: string[] = [];

        data.forEach((row: any) => {
          // ORDEM DAS SEÇÕES
          if (row.ordem_secoes && row.ordem_secoes.trim() !== "") {
            const sec = row.ordem_secoes.trim().toLowerCase();
            if (["countdown", "social", "digital", "musica", "contato", "links"].includes(sec)) {
              ordemList.push(sec);
              espacamentoList.push(row.espacamento_secoes || "8");
            }
          }

          // LINKS
          if (row.label && row.label.trim() !== "" && row.url && row.url.trim() !== "") {
            linksList.push({
              label: row.label,
              url: row.url === "#catalog" ? "#" : row.url,
              icon: row.icon || "ExternalLink",
              link_png_social: row.link_png_social || "",
              tipo_link: row.tipo_link || "link",
              highlight: row.highlight === "TRUE" || row.highlight === "true",
              is_new: row.is_new === "TRUE" || row.is_new === "true",
              cor_icone: row.cor_icone || "",
              cor_fundo: row.cor_fundo || "",
              cor_borda: row.cor_borda || "",
              cor_badge_novo: row.cor_badge_novo || "",
              tamanho_icone: row.tamanho_icone || "5",
              zoom_social: row.zoom_social || "1.4",
              font_family: row.font_family || "padrao",
              font_size: row.font_size || "base"
            });
          }

          // CATÁLOGO
          if (row.catalogo_title && row.catalogo_title.trim() !== "") {
            const trackId = row.catalogo_id && row.catalogo_id.trim() !== "" 
              ? `${row.catalogo_id}_${catalogList.length}`
              : `track_${catalogList.length}`;
            catalogList.push({
              id: trackId,
              title: row.catalogo_title,
              artist: row.catalogo_artist || "Artista",
              genre: row.catalogo_genre || "",
              audioUrl: row.catalogo_audioUrl || "",
              image: row.catalogo_imagem || ""
            });
          }

// COUNTDOWNS
if (row.countdown_title && row.countdown_title.trim() !== "") {
  const active = row.countdown_active === "TRUE" || row.countdown_active === "true";
  if (active) {
    countdownList.push({
      id: row.countdown_id || `countdown_${countdownList.length + 1}`,
      title: row.countdown_title,
      description: row.countdown_description || "",
      targetDate: row.countdown_target_date,
      presaveLink: row.countdown_presave_link || "",
      buttonText: row.countdown_button_text || "",
      active: active,
      image: row.countdown_image || "",
      imageOpacity: row.countdown_image_opacity || "70",
      imageSize: row.countdown_image_size || "48",  // ← ADICIONE ESTA LINHA
      backgroundColor: row.countdown_bg_color || "",
      videoUrl: row.countdown_video_url || "",
      youtubeUrl: row.countdown_youtube_url || "",  // ← ADICIONE ESTA LINHA
      imagePosition: row.countdown_image_position || "center",
      titleColor: row.countdown_title_color || "",
      descriptionColor: row.countdown_description_color || "",
      buttonTextColor: row.countdown_button_text_color || "",
      icon: row.countdown_icon || "",
showMute: row.countdown_show_mute !== "FALSE", // TRUE por padrão      
      iconColor: row.countdown_icon_color || ""
    });
  }
}
        });


          setConfig({
nome_artista: (primeiraLinha.nome_artista || "").trim(),
bio: (primeiraLinha.bio || "").trim(),
slogan: (primeiraLinha.slogan || "").trim(),         color: primeiraLinha.color || "#06b6d4",
          color_destaque: primeiraLinha.color_destaque || "#10b981",
          cor_nome: primeiraLinha.cor_nome || "#ffffff",
          cor_bio: primeiraLinha.cor_bio || "#ffffff",
          cor_slogan: primeiraLinha.cor_slogan || "#ffffff",
titulo_countdown: (primeiraLinha.titulo_countdown || "").trim(),
cor_titulo_countdown: primeiraLinha.cor_titulo_countdown || "",
icone_countdown: (primeiraLinha.icone_countdown || "").trim(),
cor_icone_countdown: primeiraLinha.cor_icone_countdown || "",
          cor_badge_novo: primeiraLinha.cor_badge_novo || "#06b6d4",
          cor_icone_social: primeiraLinha.cor_icone_social || "#ffffff",
          cor_fundo_social: primeiraLinha.cor_fundo_social || "#0a0a0a",
          cor_borda_social: primeiraLinha.cor_borda_social || "#ffffff",
          favicon: primeiraLinha.favicon || "/favicon.png",
            titulo_aba: primeiraLinha.titulo_aba || "Linktree", // ← NOVO
          bg_image: primeiraLinha.bg_image || "",
          ordem_secoes: ordemList.join(',') || "countdown,social,links",
          espacamento_secoes: espacamentoList.join(',') || "8,8,8",
          avatar: primeiraLinha.avatar || "",
          avatar_position: primeiraLinha.avatar_position || "center",
          efeito_fundo: primeiraLinha.efeito_fundo || "padrao"
        });

        setLinks(linksList);
        setCatalogTracks(catalogList);
        const digitalRows = data
          .filter((row: any) => row.projeto_titulo && row.projeto_titulo.trim() !== "")
          .map((row: any, idx: number) => ({
            id: `proj_${idx}`,
            tag: (row.projeto_tag || "Projeto Digital").trim(),
            categoria: (row.projeto_categoria || (row.projeto_tag || "").split("•")[0] || "Geral").trim(),
            titulo: row.projeto_titulo.trim(),
            desc: (row.projeto_desc || "").trim(),
            url: (row.projeto_url || "").trim(),
            imagem: (row.projeto_imagem || "").trim(),
          }));
        setCountdowns(countdownList);
        setDigitalProjects(digitalRows);
        try {
          localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            config: {
              nome_artista: (primeiraLinha.nome_artista || "").trim(),
              bio: (primeiraLinha.bio || "").trim(),
              slogan: (primeiraLinha.slogan || "").trim(),
              color: primeiraLinha.color || "#06b6d4",
              color_destaque: primeiraLinha.color_destaque || "#10b981",
              cor_nome: primeiraLinha.cor_nome || "#ffffff",
              cor_bio: primeiraLinha.cor_bio || "#ffffff",
              cor_slogan: primeiraLinha.cor_slogan || "#ffffff",
              titulo_countdown: (primeiraLinha.titulo_countdown || "").trim(),
              cor_titulo_countdown: primeiraLinha.cor_titulo_countdown || "",
              icone_countdown: (primeiraLinha.icone_countdown || "").trim(),
              cor_icone_countdown: primeiraLinha.cor_icone_countdown || "",
              cor_badge_novo: primeiraLinha.cor_badge_novo || "#06b6d4",
              cor_icone_social: primeiraLinha.cor_icone_social || "#ffffff",
              cor_fundo_social: primeiraLinha.cor_fundo_social || "#0a0a0a",
              cor_borda_social: primeiraLinha.cor_borda_social || "#ffffff",
              favicon: primeiraLinha.favicon || "/favicon.png",
              titulo_aba: primeiraLinha.titulo_aba || "Linktree",
              bg_image: primeiraLinha.bg_image || "",
              ordem_secoes: ordemList.join(",") || "countdown,social,links",
              espacamento_secoes: espacamentoList.join(",") || "8,8,8",
              avatar: primeiraLinha.avatar || "",
              avatar_position: primeiraLinha.avatar_position || "center",
              efeito_fundo: primeiraLinha.efeito_fundo || "padrao",
            },
            links: linksList,
            catalogTracks: catalogList,
            countdowns: countdownList,
            digitalProjects: digitalRows,
            logoTamanho: getLogoTamanho(tamanhoCelulaA4),
          })
          );
        } catch {}
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              config: {
                nome_artista: (primeiraLinha.nome_artista || "").trim(),
                bio: (primeiraLinha.bio || "").trim(),
                slogan: (primeiraLinha.slogan || "").trim(),
                color: primeiraLinha.color || "#06b6d4",
                color_destaque: primeiraLinha.color_destaque || "#10b981",
                cor_nome: primeiraLinha.cor_nome || "#ffffff",
                cor_bio: primeiraLinha.cor_bio || "#ffffff",
                cor_slogan: primeiraLinha.cor_slogan || "#ffffff",
                titulo_countdown: (primeiraLinha.titulo_countdown || "").trim(),
                cor_titulo_countdown: primeiraLinha.cor_titulo_countdown || "",
                icone_countdown: (primeiraLinha.icone_countdown || "").trim(),
                cor_icone_countdown: primeiraLinha.cor_icone_countdown || "",
                cor_badge_novo: primeiraLinha.cor_badge_novo || "#06b6d4",
                cor_icone_social: primeiraLinha.cor_icone_social || "#ffffff",
                cor_fundo_social: primeiraLinha.cor_fundo_social || "#0a0a0a",
                cor_borda_social: primeiraLinha.cor_borda_social || "#ffffff",
                favicon: primeiraLinha.favicon || "/favicon.png",
                titulo_aba: primeiraLinha.titulo_aba || "Linktree",
                bg_image: primeiraLinha.bg_image || "",
                ordem_secoes: ordemList.join(",") || "countdown,social,links",
                espacamento_secoes: espacamentoList.join(",") || "8,8,8",
                avatar: primeiraLinha.avatar || "",
                avatar_position: primeiraLinha.avatar_position || "center",
                efeito_fundo: primeiraLinha.efeito_fundo || "padrao",
              },
              links: linksList,
              catalogTracks: catalogList,
              countdowns: countdownList,
              digitalProjects: digitalRows,
              logoTamanho: getLogoTamanho(tamanhoCelulaA4),
            })
          );
        } catch {}
      }
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);


// Título da aba fixo em app/layout.tsx (OPORTUNITY | Tecnologia & Música)


  // Favicon oficial OPORTUNITY configurado em app/layout.tsx (claro e escuro)


  if (loading) return <LoadingSpinner />;
  if (!config) return null;

  

  const themeColor = config.color || "#06b6d4";
  const highlightColor = config.color_destaque || "#10b981";
  const activeCountdowns = countdowns.filter(c => c.active);
  const socialLinks = links.filter(link => link.link_png_social);
const normalLinks = links.filter(link => !link.link_png_social);

  return (
    <div className={`op-page-shell min-h-screen relative transition-colors duration-300 ${isLight ? "text-neutral-900 bg-[#f5f6f8]" : "text-white bg-black"}`}>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isLight ? "Ativar modo noturno" : "Ativar modo claro"}
        title={isLight ? "Modo noturno" : "Modo claro"}
        className={`fixed top-4 right-4 z-30 w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md ${
          isLight
            ? "bg-white/85 hover:bg-white text-neutral-800 border-neutral-900/15 shadow-sm"
            : "bg-white/10 hover:bg-white/20 text-white/85 border-white/15"
        }`}
      >
        {isLight ? <Icons.Moon size={16} /> : <Icons.Sun size={16} />}
      </button>
      {/* Fundo preto neutro na Home (ondas azuis movidas para o modal musical) */}
      <div className={`op-page-backdrop fixed inset-0 pointer-events-none -z-10 transition-colors duration-300 ${isLight ? "bg-[#f5f6f8]" : "bg-black"}`} />
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[480px] h-[240px] rounded-full blur-3xl pointer-events-none -z-10 opacity-15"
        style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.18), transparent 70%)" }}
      />
      <div className={`relative z-10 flex flex-col items-center justify-center min-h-screen px-5 py-2 sm:py-4 landscape-curto:py-1.5 [@media(min-height:900px)]:py-10 landscape-curto:max-w-3xl max-w-md md:max-w-lg lg:max-w-xl mx-auto ${currentTrack ? "pb-36" : "pb-3 sm:pb-4 landscape-curto:pb-1 [@media(min-height:900px)]:pb-6"}`}>
        {/* Avatar */}
        {config.avatar && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="mb-6">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 shadow-[0_0_30px_rgba(0,240,255,0.3)]" style={{ borderColor: themeColor }}>
              <img src={config.avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        )}

        {/* Nome neutro principal (logo musical vai dentro de Alguns Lançamentos) */}
        <div className="text-center mb-2.5 sm:mb-3 landscape-curto:mb-1">
          {config.nome_artista && (
            config.nome_artista.startsWith("http") ? (
              <>
                <h1 className="sr-only">OPORTUNITY</h1>
                <div className="w-full max-w-[235px] sm:max-w-[280px] md:max-w-[280px] lg:max-w-[295px] landscape-curto:max-w-[140px] mx-auto -my-3 sm:-my-2 md:-my-2 lg:-my-2 landscape-curto:-my-2 flex items-center justify-center">
                  <OportunityDoorLogo isLight={isLight} />
                </div>
              </>
            ) : (
              <h1 className="text-3xl font-bold tracking-tighter" style={{ color: config.cor_nome }}>
                {config.nome_artista}
              </h1>
            )
          )}
        </div>

        {/* Bio */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.09, ease: [0.22, 1, 0.36, 1] }} className="text-center mb-4 sm:mb-5 landscape-curto:mb-2">
{config.bio && <p className="text-sm tracking-wide" style={{ color: isLight ? "#171717" : (config.cor_bio || themeColor) }}>{config.bio}</p>}          {config.slogan && (
<p className="text-[10px] tracking-[0.2em] uppercase mt-1.5 font-semibold" style={{ color: isLight ? "#525252" : (config.cor_slogan || themeColor) }}>{config.slogan}</p>          )}
        </motion.div>

{/* SEÇÕES NA ORDEM DA PLANILHA */}
{config.ordem_secoes && config.espacamento_secoes && (
  (() => {
    const secoes = config.ordem_secoes.split(",").map((x: string) => x.trim().toLowerCase()).filter(Boolean);
    const espacamentos = config.espacamento_secoes.split(",");
    const isEmailLink = (l: any) => l.url?.toLowerCase().startsWith("mailto:");
    const isWhatsappLink = (l: any) => /wa\.me\/|whatsapp\.com|api\.whatsapp/i.test(l.url || "") || (l.label || "").toLowerCase().includes("whatsapp");
    const isInstagramLink = (l: any) => /instagram\.com/i.test(l.url || "") || (l.label || "").toLowerCase().includes("instagram");
    const musicLinks = normalLinks.filter((l) => !isEmailLink(l) && !isWhatsappLink(l) && !isInstagramLink(l));
    const contactLinks = normalLinks.filter((l) => isEmailLink(l) || isWhatsappLink(l) || isInstagramLink(l));

    const easeOut = [0.22, 1, 0.36, 1] as const;

    const renderMusica = (margem: string, baseDelay: number) => {
      if (musicLinks.length === 0) return null;
      return (
        <motion.div
          key="musica"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: baseDelay, ease: easeOut }}
          className="w-full space-y-2"
          style={{ marginBottom: margem }}
        >

          {musicLinks.map((link, index) => {
            const isHighlight = link.highlight === true;
            const isCatalog = link.label === "Catálogo" || link.url === "#";
            const isNew = link.is_new === true;
            const isComingSoon = link.url === "#" && !isCatalog;
            return (
              <motion.div
                key={`music-${index}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: baseDelay + 0.04 + index * 0.05, ease: easeOut }}
                whileHover={{ scale: 1.02, y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (isCatalog) setShowCatalog(true);
                  else if (link.url && !isComingSoon) window.open(link.url, "_blank", "noopener,noreferrer");
                }}
                className="relative group cursor-pointer"
                style={{ fontFamily: fontMap.padrao }}
              >
                <div
                  className={`opd-card relative px-4 py-3 sm:p-4 min-h-[66px] landscape-curto:min-h-0 landscape-curto:py-2 flex items-center rounded-2xl transition-all duration-300 overflow-hidden border ${
                    isLight ? "bg-white hover:bg-neutral-50 border-neutral-900/15 hover:border-neutral-900/35 shadow-[0_4px_14px_rgba(15,23,42,0.05)]" : (isHighlight || isCatalog ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/25 hover:border-white/50 shadow-[0_0_14px_-4px_rgba(255,255,255,0.16),inset_0_1px_0_0_rgba(255,255,255,0.18)]" : "bg-white/[0.02] hover:bg-white/[0.06] border-white/25 hover:border-white/45 shadow-[0_0_14px_-4px_rgba(255,255,255,0.14),inset_0_1px_0_0_rgba(255,255,255,0.16)]")
                  }`}
                  style={{ backdropFilter: isLight ? undefined : "blur(20px)", ["--opd-wave" as string]: `${(0.95 + (baseDelay + 0.04 + index * 0.05) * 1.9).toFixed(2)}s` }}
                >
                  <div className="relative z-10 w-full flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`transition-all duration-300 group-hover:scale-110 ${isLight ? "text-neutral-800 group-hover:text-black" : "text-white/80 group-hover:text-white"}`}>
                        {getIcon(link.icon, "currentColor")}
                      </div>
                      <div>
                        <span className={`text-base font-medium tracking-wide transition-colors block ${isLight ? "text-neutral-900 group-hover:text-black" : "text-white/95 group-hover:text-white"}`}>
                          {isCatalog ? "Música Autoral & Jingles" : link.label}
                        </span>
                        {isCatalog && (
                          <span className={`text-xs block ${isLight ? "text-neutral-600" : "text-white/65"}`}>Composições e Jingles sob medida</span>
                        )}
                      </div>
                    </div>
                    {!isCatalog && !isComingSoon && <Icons.ArrowUpRight size={18} className={`transition-colors ${isLight ? "text-neutral-400 group-hover:text-black" : "text-white/35 group-hover:text-white"}`} />}
                    {isCatalog && <Icons.Music4 size={18} className={`transition-colors ${isLight ? "text-neutral-500 group-hover:text-black" : "text-white/45 group-hover:text-white"}`} />}
                    {isComingSoon && <Icons.Lock size={16} className="text-white/20" />}
                  </div>
                  {isNew && !isHighlight && (
                    <span className="absolute top-2 right-2 px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] font-bold bg-white text-black">NOVO</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      );
    };

    const renderDigital = (margem: string, baseDelay: number) => (
      <motion.div
        key="digital"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: baseDelay, ease: easeOut }}
        className="w-full space-y-2"
        style={{ marginBottom: margem }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: baseDelay + 0.04, ease: easeOut }}
          whileHover={{ scale: 1.02, y: -3 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowDigitalCatalog(true)}
          className="relative group cursor-pointer"
          style={{ fontFamily: fontMap.padrao }}
        >
          <div
            className={`opd-card relative px-4 py-3 sm:p-4 min-h-[66px] landscape-curto:min-h-0 landscape-curto:py-2 flex items-center rounded-2xl transition-all duration-300 overflow-hidden border ${isLight ? "bg-white hover:bg-neutral-50 border-neutral-900/20 hover:border-neutral-900/45 shadow-[0_8px_22px_rgba(15,23,42,0.06)]" : "bg-white/[0.06] hover:bg-white/[0.10] border-white/30 hover:border-white/60 shadow-[0_0_16px_-4px_rgba(255,255,255,0.20),inset_0_1px_0_0_rgba(255,255,255,0.22)]"}`}
            style={{
              backdropFilter: isLight ? undefined : "blur(20px)",
              ["--opd-wave" as string]: `${(0.95 + (baseDelay + 0.04) * 1.9).toFixed(2)}s`,
            }}
          >
            <div className="relative z-10 w-full flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={isLight ? "text-neutral-900" : "text-white"}>
                  <Icons.Code2 size={18} />
                </div>
                <div>
                  <span className={`text-base font-semibold tracking-wide block ${isLight ? "text-neutral-950" : "text-white"}`}>Soluções Digitais</span>
                  <span className={`text-xs block ${isLight ? "text-neutral-600" : "text-white/70"}`}>Sites, Páginas na bio &amp; Catálogos</span>
                </div>
              </div>
              <Icons.Layers size={18} className={`transition-colors ${isLight ? "text-neutral-500 group-hover:text-black" : "text-white/60 group-hover:text-white"}`} />
            </div>
          </div>
        </motion.div>
      </motion.div>
    );

    const renderContato = (margem: string, baseDelay: number) => {
      if (contactLinks.length === 0) return null;
      return (
        <motion.div
          key="contato"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: baseDelay, ease: easeOut }}
          className="w-full space-y-2 sm:space-y-2.5 landscape-curto:col-span-2 landscape-curto:!mb-0"
          style={{ marginBottom: margem }}
        >

          <div className="space-y-2 sm:space-y-2.5 landscape-curto:space-y-0 landscape-curto:grid landscape-curto:grid-cols-3 landscape-curto:gap-2">
          {contactLinks.map((link, index) => {
            const itemDelay = baseDelay + 0.04 + index * 0.05;
            if (isEmailLink(link)) {
              return (
                <EmailCard
                  key={`email-${index}`}
                  link={link}
                  index={index}
                  customDelay={itemDelay}
                  themeColor="#ffffff"
                  highlightColor="#e5e7eb"
                  fontFamily={fontMap.padrao}
                  fontSize="text-base"
                  getIcon={(name: string) => getIcon(name, "currentColor", 18)}
                  isLight={isLight}
                />
              );
            }
            const iconName = isWhatsappLink(link) ? "whatsapp" : isInstagramLink(link) ? "instagram" : (link.icon || "ExternalLink");
            return (
              <motion.a
                key={`contact-${index}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: itemDelay, ease: easeOut }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`opd-card relative group flex items-center px-4 py-3 sm:p-4 min-h-[66px] landscape-curto:min-h-0 landscape-curto:px-3 landscape-curto:py-2 rounded-2xl overflow-hidden transition-colors duration-300 border ${isLight ? "bg-white hover:bg-neutral-50 border-neutral-900/14 hover:border-neutral-900/35 shadow-[0_4px_14px_rgba(15,23,42,0.05)]" : "bg-white/[0.02] hover:bg-white/[0.06] border-white/25 hover:border-white/45 shadow-[0_0_14px_-4px_rgba(255,255,255,0.16),inset_0_1px_0_0_rgba(255,255,255,0.18)]"}`}
                style={{ backdropFilter: isLight ? undefined : "blur(20px)", ["--opd-wave" as string]: `${(0.95 + itemDelay * 1.9).toFixed(2)}s` }}
              >
                <div className="w-full flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`transition-colors ${isLight ? "text-neutral-800 group-hover:text-black" : "text-white/80 group-hover:text-white"}`}>
                      {getIcon(iconName, "currentColor", 18)}
                    </div>
                    <span className={`text-base font-medium tracking-wide ${isLight ? "text-neutral-900 group-hover:text-black" : "text-white/95 group-hover:text-white"}`}>
                      {isWhatsappLink(link) ? "WhatsApp" : link.label}
                    </span>
                  </div>
                  <Icons.ArrowUpRight size={18} className={`transition-colors ${isLight ? "text-neutral-400 group-hover:text-black" : "text-white/40 group-hover:text-white"}`} />
                </div>
              </motion.a>
            );
          })}
          </div>
        </motion.div>
      );
    };

    let slot = 0;
    const elementos = secoes.map((secaoTrim: string, i: number) => {
      const margem = `${Math.min(Number(espacamentos[i]) || 5, 5) * 3}px`;

      if (secaoTrim === "countdown") {
        if (activeCountdowns.length === 0) return null;
        const baseDelay = 0.15 + slot++ * 0.08;
        return (
          <motion.div key="countdown" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: baseDelay, ease: easeOut }}
            className="w-full" style={{ marginBottom: margem }}>
            <div className="flex items-center justify-center gap-2 mb-4">
              {config.icone_countdown && getIcon(config.icone_countdown, config.cor_icone_countdown)}
              <h2 className="text-sm font-medium uppercase tracking-wider" style={{ color: config.cor_titulo_countdown || "#ffffff" }}>
                {config.titulo_countdown || "Próximos Lançamentos"}
              </h2>
            </div>
            <div className="space-y-4">
              {activeCountdowns.map((cd) => (
                <CountdownCard key={cd.id} countdown={cd} themeColor={themeColor} highlightColor={highlightColor} />
              ))}
            </div>
          </motion.div>
        );
      }

      if (secaoTrim === "social") {
        if (socialLinks.length === 0) return null;
        const baseDelay = 0.15 + slot++ * 0.08;
        return (
          <motion.div key="social" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: baseDelay, ease: easeOut }}
            className="w-full" style={{ marginBottom: margem }}>
            <div className="flex justify-center gap-4 flex-wrap py-2">
              {socialLinks.map((link, index) => (
                <motion.a key={`social-${index}`} href={link.url} target="_blank" rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: baseDelay + index * 0.04, ease: easeOut }}
                  whileHover={{ y: -4, scale: parseFloat(link.zoom_social || "1.2"), zIndex: 50 }}
                  className="flex flex-col items-center gap-1.5 group relative" style={{ width: "70px", zIndex: 1 }}
                >
                  <div className="relative rounded-full backdrop-blur-sm border flex items-center justify-center transition-all duration-300"
                    style={{
                      width: `${link.tamanho_icone ? parseInt(link.tamanho_icone) + 28 : 48}px`,
                      height: `${link.tamanho_icone ? parseInt(link.tamanho_icone) + 28 : 48}px`,
                      background: `linear-gradient(135deg, ${link.cor_fundo || themeColor}20, ${link.cor_fundo || highlightColor}10)`,
                      borderColor: link.cor_borda ? `${link.cor_borda}60` : `${themeColor}50`,
                      borderWidth: "1.5px",
                      boxShadow: `0 0 15px ${link.cor_icone || themeColor}30`,
                    }}
                  >
                    <div className="relative z-10" style={{ color: link.cor_icone ? `${link.cor_icone}90` : (config.cor_icone_social || "#ffffff") }}>
                      {link.link_png_social ? (
                        <img src={link.link_png_social} alt={link.label} className="object-contain"
                          style={{ width: `${link.tamanho_icone || 20}px`, height: `${link.tamanho_icone || 20}px` }} />
                      ) : getIcon(link.icon)}
                    </div>
                  </div>
                  {link.label && (
                    <span className="text-[9px] font-medium tracking-wide"
                      style={{ color: link.cor_icone ? `${link.cor_icone}80` : "rgba(255,255,255,0.6)" }}>
                      {link.label}
                    </span>
                  )}
                </motion.a>
              ))}
            </div>
          </motion.div>
        );
      }

      if (secaoTrim === "digital") return renderDigital(margem, 0.15 + slot++ * 0.08);
      if (secaoTrim === "musica") return musicLinks.length > 0 ? renderMusica(margem, 0.15 + slot++ * 0.08) : null;
      if (secaoTrim === "contato") return contactLinks.length > 0 ? renderContato(margem, 0.15 + slot++ * 0.08) : null;

      if (secaoTrim === "links") {
        const d1 = 0.15 + slot++ * 0.08;
        const d2 = 0.15 + slot++ * 0.08;
        const d3 = 0.15 + slot++ * 0.08;
        return (
          <div key="links" className="w-full space-y-7" style={{ marginBottom: margem }}>
            {renderMusica("0px", d1)}
            {renderDigital("0px", d2)}
            {renderContato("0px", d3)}
          </div>
        );
      }

      return null;
    });

    return <div className="w-full flex flex-col landscape-curto:grid landscape-curto:grid-cols-2 landscape-curto:gap-x-4 landscape-curto:gap-y-2 landscape-curto:items-start">{elementos}</div>;
  })()
)}

        <StorytellingCard isLight={isLight} />

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2.5 pt-1 sm:mt-4 sm:pt-2 landscape-curto:mt-1 landscape-curto:pt-0.5 text-center"
        >
          <span className={`text-[8px] sm:text-[9px] landscape-curto:text-[7.5px] tracking-[0.22em] sm:tracking-[0.24em] uppercase font-medium select-none ${isLight ? "text-neutral-500" : "text-white/40"}`}>
            DEVELOPED BY OPORTUNITY
          </span>
        </motion.footer>
      </div>

      {/* Player de Música */}
      <AnimatePresence>
        {currentTrack && (
          <MusicPlayer
            track={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onClose={stopAndClosePlayer}
            onNext={nextTrack}
            onPrev={prevTrack}
            volume={volume}
            isMuted={isMuted}
            isLight={isLight}
            onTogglePlay={togglePlay}
            onSeek={handleSeek}
            onVolumeChange={(v: number) => {
              const next = Math.min(Math.max(0, v), 1);
              setVolume(next);
              if (next > 0 && isMuted) setIsMuted(false);
              if (audioRef.current) {
                audioRef.current.volume = next;
                if (next > 0) audioRef.current.muted = false;
              }
            }}
            onToggleMute={() => {
              const next = !isMuted;
              const restoredVol = !next && volume === 0 ? 0.85 : volume;
              setIsMuted(next);
              if (!next && volume === 0) setVolume(0.85);
              if (audioRef.current) {
                audioRef.current.muted = next;
                audioRef.current.volume = next ? 0 : restoredVol;
              }
            }}
          />
        )}
      </AnimatePresence>

      {/* Catálogo Modal */}
      <AnimatePresence>
        {showCatalog && (
          <CatalogModal
            isOpen={showCatalog}
            onClose={() => {
              setShowCatalog(false);
              stopAndClosePlayer();
              if (typeof window !== "undefined" && window.location.search === "?musica=1") {
                window.history.replaceState(null, "", "/");
              }
            }}
            tracks={catalogTracks}
            onPlayTrack={playTrack}
            currentTrackId={currentTrack?.id || ""}
            isPlaying={isPlaying}
            logoUrl={config.nome_artista?.startsWith("http") ? config.nome_artista : ""}
            emailContato={(links.find((l) => l.url?.startsWith("mailto:"))?.url || "").replace(/^mailto:/i, "").trim()}
            whatsappNumero={((links.find((l) => /wa\.me\/\d+/i.test(l.url || ""))?.url || "").match(/wa\.me\/(\d+)/i) || [])[1] || WHATSAPP_DIGITAL}
            isLight={isLight}
            onToggleTheme={toggleTheme}
          />
        )}
      </AnimatePresence>

      {/* Modal Projetos Digitais */}
      <AnimatePresence>
        {showDigitalCatalog && (
          <DigitalCatalogModal
            isOpen={showDigitalCatalog}
            onClose={() => {
              setShowDigitalCatalog(false);
              if (typeof window !== "undefined" && window.location.search === "?projetos=1") {
                window.history.replaceState(null, "", "/");
              }
            }}
            emailContato={(links.find((l) => l.url?.startsWith("mailto:"))?.url || "").replace(/^mailto:/i, "").trim()}
            whatsappNumero={((links.find((l) => /wa\.me\/\d+/i.test(l.url || ""))?.url || "").match(/wa\.me\/(\d+)/i) || [])[1] || WHATSAPP_DIGITAL}
          projetosSheet={digitalProjects}
        isLight={isLight}
        onToggleTheme={toggleTheme}
        />
        )}
      </AnimatePresence>
    </div>
  );
}


