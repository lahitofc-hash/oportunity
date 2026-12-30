"use client";

import { useState, useEffect, useCallback, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, Code2, Copy, DoorOpen, Layers, Mail, Moon, Music, RotateCcw, Sun } from "lucide-react";
import "./preview.css";

const InstagramIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const WhatsappIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

export default function PreviewClient() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIsOpen(false);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const raf = requestAnimationFrame(() => { timer = setTimeout(() => setIsOpen(true), 140); });
    return () => { cancelAnimationFrame(raf); if (timer) clearTimeout(timer); };
  }, [replayKey]);

  const handleReplay = useCallback(() => { setAboutOpen(false); setReplayKey((k) => k + 1); }, []);
  const handleSpotMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);
  const handleSpotLeave = useCallback((e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--mx", "-400px");
    e.currentTarget.style.setProperty("--my", "-400px");
  }, []);
  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText("contato@oportunity.com")?.catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, []);

  const logoSrc = isLight ? "/logo-oportunity-dark.png" : "/logo-oportunity.png";

  return (
    <div className={`pv-root ${isOpen ? "pv-open" : ""} ${isLight ? "pv-light" : ""}`}>
      <div className="pv-topbar">
        <div className="pv-topbar-group">
          <Link href="/" className="pv-pill-btn"><ArrowLeft size={14} /><span>Home</span></Link>
          <button type="button" onClick={handleReplay} className="pv-pill-btn"><RotateCcw size={13} /><span>Replay</span></button>
        </div>
        <div className="pv-topbar-group">
          <button type="button" onClick={() => setIsLight((v) => !v)} aria-label={isLight ? "Ativar modo escuro" : "Ativar modo claro"} className="pv-pill-btn pv-icon-btn">
            {isLight ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>
      </div>

      <main key={replayKey} className="pv-main">
        <header className="pv-header">
          <div className="pv-logo-stage">
            <img src={logoSrc} alt="" aria-hidden="true" className="pv-logo-sizer" />
            <div className="pv-beam" aria-hidden="true">
              <span className="pv-dust pv-d1" /><span className="pv-dust pv-d2" /><span className="pv-dust pv-d3" />
              <span className="pv-dust pv-d4" /><span className="pv-dust pv-d5" /><span className="pv-dust pv-d6" />
            </div>
            <img src={logoSrc} alt="" aria-hidden="true" className="pv-logo-slice pv-slice-shadow" />
            <img src={logoSrc} alt="OPORTUNITY" className="pv-logo-slice pv-slice-frame" />
            <div className="pv-door-leaf" aria-hidden="true"><span className="pv-door-handle" /></div>
            <div className="pv-op-mask" aria-hidden="true"><img src={logoSrc} alt="" className="pv-logo-slice pv-slice-op" /></div>
            <div className="pv-ort-mask" aria-hidden="true"><img src={logoSrc} alt="" className="pv-logo-slice pv-slice-ort" /></div>
          </div>
          <p className="pv-bio pv-reveal" style={{ ["--pv-delay" as string]: "0.62s" }}>Transformando ideias em realidade.</p>
          <p className="pv-slogan pv-reveal" style={{ ["--pv-delay" as string]: "0.70s" }}>TECNOLOGIA • MÚSICA • CRIAÇÃO</p>
        </header>

        <div className="pv-sections">
          <div className="pv-grid-2">
            <div className="pv-reveal" style={{ ["--pv-delay" as string]: "0.76s" }}>
              <span className="pv-label">Soluções Digitais<span className="pv-label-line" /></span>
              <Link href="/?projetos=1" className="pv-card" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner">
                  <div className="pv-card-left"><Code2 size={18} className="pv-card-icon" /><div><span className="pv-card-title">Soluções Digitais</span><span className="pv-card-sub">Sites, Páginas na bio &amp; Catálogos</span></div></div>
                  <Layers size={16} className="pv-card-right" />
                </div>
              </Link>
            </div>
            <div className="pv-reveal" style={{ ["--pv-delay" as string]: "0.84s" }}>
              <span className="pv-label">Música &amp; Composições<span className="pv-label-line" /></span>
              <Link href="/" className="pv-card" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner">
                  <div className="pv-card-left"><Music size={18} className="pv-card-icon" /><div><span className="pv-card-title">Música Autoral &amp; Jingles</span><span className="pv-card-sub">Composições e Jingles sob medida</span></div></div>
                  <Music size={16} className="pv-card-right" />
                </div>
              </Link>
            </div>
          </div>

          <div className="pv-reveal" style={{ ["--pv-delay" as string]: "0.92s" }}>
            <span className="pv-label">Contato<span className="pv-label-line" /></span>
            <div className="pv-grid-3">
              <div className="pv-card pv-card-sm" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner"><div className="pv-card-left"><span className="pv-card-icon"><InstagramIcon /></span><span className="pv-card-title">Instagram</span></div><ArrowUpRight size={15} className="pv-card-right" /></div>
              </div>
              <div className="pv-card pv-card-sm" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner"><div className="pv-card-left"><span className="pv-card-icon"><WhatsappIcon /></span><span className="pv-card-title">WhatsApp</span></div><ArrowUpRight size={15} className="pv-card-right" /></div>
              </div>
              <button type="button" onClick={handleCopyEmail} className="pv-card pv-card-sm" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner"><div className="pv-card-left"><Mail size={16} className="pv-card-icon" /><span className="pv-card-title">{copied ? "Copiado!" : "Email"}</span></div>{copied ? <Check size={15} className="pv-card-right" /> : <Copy size={15} className="pv-card-right" />}</div>
              </button>
            </div>
          </div>

          <div className="pv-reveal" style={{ ["--pv-delay" as string]: "1.00s" }}>
            <span className="pv-label pv-hide-land">Nossa Essência<span className="pv-label-line" /></span>
            <div className="pv-card pv-card-sm" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
              <div className="pv-acc-wrap">
                <button type="button" onClick={() => setAboutOpen((v) => !v)} className="pv-card-inner" style={{ width: "100%", border: 0, backgroundColor: "transparent", color: "inherit", cursor: "pointer", justifyContent: "center" }}>
                  <DoorOpen size={15} className="pv-card-icon" />
                  <span className="pv-card-title" style={{ fontSize: 13 }}>Por trás do nome OPORTUNITY</span>
                  <ChevronDown size={15} className="pv-card-right" style={{ transform: aboutOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s ease" }} />
                </button>
                <div className={`pv-accordion-body ${aboutOpen ? "open" : ""}`}>
                  <div className="pv-accordion-inner">
                    Do latim <em>ob portus</em> — diante do porto, o vento favorável. A porta no <strong>P</strong> simboliza o momento de atravessar da ideia para a realidade.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="pv-footer pv-reveal" style={{ ["--pv-delay" as string]: "1.08s" }}>DEVELOPED BY OPORTUNITY</footer>
      </main>
    </div>
  );
}
