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

const OpPaths = () => (
  <>
    <g transform="translate(-165.05,-189.06) scale(0.7179,0.7215)"><path d="M303.34,459.70C323.64,450.41 331.50,425.72 320.97,404.30C317.44,397.12 311.32,391.28 303.12,387.29C298.15,384.86 296.34,384.54 287.48,384.52C278.21,384.50 276.97,384.74 270.97,387.69C254.79,395.66 246.23,412.05 249.02,429.68C251.54,445.59 260.39,456.36 274.91,461.17C282.97,463.84 295.74,463.18 303.34,459.70ZM281.50,448.07C276.99,446.98 274.61,445.46 271.01,441.36C266.45,436.17 264.88,431.79 264.88,424.33C264.88,415.20 267.21,408.98 272.45,404.15C290.50,387.51 315.86,407.34 308.57,432.40C305.01,444.64 293.91,451.07 281.50,448.07Z" /></g>
    <g transform="translate(-167.03,-186.00) scale(0.7241,0.7143)"><path d="M352.50,449.38L352.50,437.27L364.13,436.73C377.53,436.12 382.56,434.41 388.26,428.55C397.83,418.69 396.93,400.86 386.41,392.19C379.61,386.58 374.66,385.53 355.00,385.51L337.50,385.50L337.24,422.50C337.09,442.84 337.20,460.08 337.47,460.79C337.83,461.73 339.98,462.01 345.24,461.79L352.50,461.50L352.50,449.38ZM353.00,412.00C353.00,405.95 352.89,400.66 352.75,400.25C352.35,399.04 366.18,398.77 370.06,399.92C375.39,401.49 378.20,405.05 378.77,410.94C379.22,415.62 379.02,416.18 375.72,419.48L372.20,423.00L362.60,423.00L353.00,423.00L353.00,412.00Z" /></g>
  </>
);

const OPathOnly = () => (
    <g transform="translate(-14.87,-184.20) scale(0.7051,0.7089)"><path d="M303.34,459.70C323.64,450.41 331.50,425.72 320.97,404.30C317.44,397.12 311.32,391.28 303.12,387.29C298.15,384.86 296.34,384.54 287.48,384.52C278.21,384.50 276.97,384.74 270.97,387.69C254.79,395.66 246.23,412.05 249.02,429.68C251.54,445.59 260.39,456.36 274.91,461.17C282.97,463.84 295.74,463.18 303.34,459.70ZM281.50,448.07C276.99,446.98 274.61,445.46 271.01,441.36C266.45,436.17 264.88,431.79 264.88,424.33C264.88,415.20 267.21,408.98 272.45,404.15C290.50,387.51 315.86,407.34 308.57,432.40C305.01,444.64 293.91,451.07 281.50,448.07Z" /></g>
);

const OrtunityPaths = () => (
  <>
    <OPathOnly />
    <g transform="translate(-173.00,-186.00) scale(0.7333,0.7143)"><path d="M555.00,448.95L555.00,435.90L560.64,436.20L566.27,436.50L574.39,449.25L582.50,462.00L591.31,462.00C598.10,462.00 599.94,461.71 599.35,460.75C598.93,460.06 594.80,453.71 590.18,446.63C583.64,436.63 582.07,433.57 583.13,432.90C583.88,432.42 584.82,432.02 585.22,432.02C585.61,432.01 587.55,430.58 589.52,428.84C600.73,419.00 600.08,400.22 588.22,391.30C581.88,386.52 578.29,385.80 558.25,385.27L540.00,384.78L540.00,423.39L540.00,462.00L547.50,462.00L555.00,462.00L555.00,448.95ZM555.22,411.34L555.50,399.50L562.50,399.18C571.30,398.79 576.14,400.19 579.43,404.09C583.28,408.68 582.98,413.96 578.58,418.76L575.16,422.50L565.05,422.84L554.93,423.19L555.22,411.34Z" /></g>
    <g transform="translate(-165.67,-186.00) scale(0.7213,0.7143)"><path d="M642.76,430.25L643.03,399.00L654.01,399.00L665.00,399.00L665.00,391.99L665.00,384.97L634.75,385.24L604.50,385.50L604.50,392.25L604.50,398.99L615.75,399.00L627.00,399.00L627.00,429.83C627.00,446.79 627.32,460.98 627.71,461.37C628.09,461.76 631.58,461.95 635.46,461.79L642.50,461.50L642.76,430.25Z" /></g>
    <g transform="translate(-164.16,-187.41) scale(0.7188,0.7179)"><path d="M720.22,461.05C725.99,459.30 732.20,453.98 735.50,447.96L738.50,442.50L738.82,413.70L739.14,384.91L731.82,385.20L724.50,385.50L724.00,411.50C723.54,435.18 723.32,437.80 721.50,440.90C718.71,445.63 715.29,447.88 709.75,448.63C703.05,449.54 696.79,447.00 693.79,442.18C691.58,438.62 691.49,437.62 691.19,411.71L690.88,384.92L683.19,385.21L675.50,385.50L675.50,412.50C675.50,436.59 675.70,440.03 677.39,444.40C680.66,452.87 686.86,458.47 696.50,461.66C701.07,463.17 714.39,462.83 720.22,461.05Z" /></g>
    <g transform="translate(-167.20,-186.00) scale(0.7231,0.7143)"><path d="M768.50,437.25C768.50,423.91 768.79,413.00 769.13,413.00C769.48,413.00 770.57,414.24 771.54,415.75C772.52,417.26 780.29,428.31 788.81,440.29L804.30,462.08L811.40,461.79L818.50,461.50L818.50,423.50L818.50,385.50L811.00,385.50L803.50,385.50L803.00,409.97L802.50,434.43L792.92,420.97C787.65,413.56 779.85,402.44 775.59,396.25L767.85,385.00L760.92,385.00L754.00,385.00L754.00,423.54L754.00,462.09L761.25,461.79L768.50,461.50L768.50,437.25Z" /></g>
    <g transform="translate(-190.50,-186.00) scale(0.7500,0.7143)"><path d="M849.50,423.50L849.50,385.50L841.75,385.21L834.00,384.92L834.00,423.50L834.00,462.08L841.75,461.79L849.50,461.50L849.50,423.50Z" /></g>
    <g transform="translate(-180.43,-186.00) scale(0.7377,0.7143)"><path d="M898.76,430.25L899.03,399.00L910.01,399.00L921.00,399.00L921.00,392.00L921.00,385.00L891.08,385.00L861.16,385.00L860.83,392.00L860.50,399.00L871.75,399.00L883.00,399.00L883.00,429.83C883.00,446.79 883.32,460.98 883.71,461.37C884.09,461.76 887.58,461.95 891.46,461.79L898.50,461.50L898.76,430.25Z" /></g>
    <g transform="translate(-176.93,-186.00) scale(0.7324,0.7143)"><path d="M970.00,447.31L970.00,432.96L984.00,409.82C991.70,397.10 998.00,386.29 998.00,385.81C998.00,385.32 994.10,385.05 989.34,385.21L980.67,385.50L972.09,401.23C967.36,409.88 963.19,416.96 962.81,416.98C962.43,416.99 958.65,410.81 954.40,403.25C950.16,395.69 946.07,388.49 945.32,387.25C944.07,385.20 943.20,385.00 935.37,385.00C927.69,385.00 926.86,385.18 927.44,386.71C927.80,387.64 934.15,398.44 941.55,410.71L955.00,433.00L955.00,446.93C955.00,462.81 954.35,461.82 964.75,461.71L970.00,461.66L970.00,447.31Z" /></g>
  </>
);

export default function PreviewClient() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("oportunity_theme");
      const nextLight = saved === "light";
      setIsLight(nextLight);
      document.documentElement.dataset.theme = nextLight ? "light" : "dark";
    } catch {}
    const onStorage = (e: StorageEvent) => {
      if (e.key === "oportunity_theme") {
        const nextLight = e.newValue === "light";
        setIsLight(nextLight);
        document.documentElement.dataset.theme = nextLight ? "light" : "dark";
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsLight((prev) => {
      const next = !prev;
      const val = next ? "light" : "dark";
      try {
        localStorage.setItem("oportunity_theme", val);
        document.documentElement.dataset.theme = val;
      } catch {}
      return next;
    });
  }, []);
  const [replayKey, setReplayKey] = useState(0);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [copied, setCopied] = useState(false);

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

  return (
    <div className={`pv-root ${isLight ? "pv-light" : ""}`}>
      <div className="pv-topbar">
        <div className="pv-topbar-group">
          <Link href="/" className="pv-pill-btn"><ArrowLeft size={14} /><span>Home</span></Link>
          <button type="button" onClick={handleReplay} className="pv-pill-btn"><RotateCcw size={13} /><span>Replay</span></button>
        </div>
        <div className="pv-topbar-group">
          <button type="button" onClick={handleToggleTheme} aria-label={isLight ? "Ativar modo escuro" : "Ativar modo claro"} className="pv-pill-btn pv-icon-btn">
            {isLight ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>
      </div>

      <main key={replayKey} className="pv-main">
        <header className="pv-header">
          <div className="pv-logo-stage">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 566 218" className="pv-logo-svg" role="img" aria-label="OPORTUNITY">
              <defs>
                <linearGradient id="gradiente-feixe" gradientUnits="userSpaceOnUse" x1="156" y1="164" x2="347" y2="207">
                  <stop offset="0%" style={{ stopColor: "var(--pv-beam-a)" }} />
                  <stop offset="52%" style={{ stopColor: "var(--pv-beam-b)" }} />
                  <stop offset="100%" style={{ stopColor: "var(--pv-beam-c)" }} />
                </linearGradient>
                <clipPath id="clip-esquerda"><rect x="0" y="0" width="125" height="218" /></clipPath>
                <clipPath id="clip-dentro"><polygon points="155.4,51.3 194.1,59.8 194.1,169.9 155.4,183.1" /></clipPath>
                <clipPath id="clip-direita"><rect x="199.9" y="0" width="366.1" height="218" /></clipPath>
                <mask id="mask-encaixe-o" maskUnits="userSpaceOnUse" x="0" y="0" width="566" height="218">
                  <rect x="0" y="0" width="566" height="218" fill="white" />
                  <g className="pv-mask-o" fill="black" stroke="black" strokeWidth="8" strokeLinejoin="round"><OPathOnly /></g>
                </mask>
              </defs>

              <polygon id="interior-porta" fill="#57504a" points="152,52 198,63 198,175 152,186" />
              <g id="folha-porta">
                <polygon fill="#8a8a8a" points="152,52 198,63 198,175 152,186">
                  <animate attributeName="points" dur="2.8s" repeatCount="1" fill="freeze" keyTimes="0;0.08;0.30;1" values="152,52 198,63 198,175 152,186;152,52 198,63 198,175 152,186;160,68 194,61 194,173 160,167;160,68 194,61 194,173 160,167" />
                </polygon>
                <polygon className="pv-borda-porta" fill="#d9d9d9" points="154,54 157,55 157,183 154,184">
                  <animate attributeName="points" dur="2.8s" repeatCount="1" fill="freeze" keyTimes="0;0.08;0.30;1" values="154,54 157,55 157,183 154,184;154,54 157,55 157,183 154,184;160,68 161,68 161,167 160,167;160,68 161,68 161,167 160,167" />
                </polygon>
              </g>
              <g className="pv-op-pass" fill="#ffffff" fillRule="evenodd"><OpPaths /></g>
              <polygon points="132,20 151,38 151,180 132,182" style={{ fill: "var(--pv-bg)" }} />
              <g id="moldura-p" mask="url(#mask-encaixe-o)" fill="#ffffff" fillRule="evenodd">
                <path d="M137.9,186.8 L155.4,183.1 L155.4,164.4 L155.4,51.3 L194.1,59.8 L194.1,169.9 L199.9,170.9 L199.9,109.1 C210,102 218,90 220,76 C220,58 210,42 196.4,35.2 L129.3,13 L125,15.4 L125,186.6 L129.2,188.5 Z M134,179.4 L134,23 L196.5,41.3 C210,50 217,63 216.4,76.6 C215,92 208,102 199.9,107.8 L199.9,54.8 L149,42.2 L149,176.9 Z" />
              </g>

              <g id="feixe"><polygon fill="url(#gradiente-feixe)" points="156,164 347,207 191,207 156,188" /></g>
              <g className="pv-ort-in" fill="#ffffff" fillRule="evenodd"><OrtunityPaths /></g>

              </svg>
            <img
              src={isLight ? "/logo-oportunity-dark.png" : "/logo-oportunity.png"}
              alt=""
              aria-hidden="true"
              className="pv-logo-final-png"
            />
          </div>
          <p className="pv-bio pv-reveal" style={{ ["--pv-delay" as string]: "1.05s" }}>Transformando ideias em realidade.</p>
          <p className="pv-slogan pv-reveal" style={{ ["--pv-delay" as string]: "1.12s" }}>TECNOLOGIA • MÚSICA • CRIAÇÃO</p>
        </header>

        <div className="pv-sections">
          <div className="pv-grid-2">
            <div className="pv-reveal" style={{ ["--pv-delay" as string]: "1.19s" }}>
              <span className="pv-label">Soluções Digitais<span className="pv-label-line" /></span>
              <Link href="/?projetos=1" className="pv-card" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner">
                  <div className="pv-card-left"><Code2 size={18} className="pv-card-icon" /><div><span className="pv-card-title">Soluções Digitais</span><span className="pv-card-sub">Sites, Páginas na bio &amp; Catálogos</span></div></div>
                  <Layers size={16} className="pv-card-right" />
                </div>
              </Link>
            </div>
            <div className="pv-reveal" style={{ ["--pv-delay" as string]: "1.26s" }}>
              <span className="pv-label">Música &amp; Composições<span className="pv-label-line" /></span>
              <Link href="/" className="pv-card" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner">
                  <div className="pv-card-left"><Music size={18} className="pv-card-icon" /><div><span className="pv-card-title">Música Autoral &amp; Jingles</span><span className="pv-card-sub">Composições e Jingles sob medida</span></div></div>
                  <Music size={16} className="pv-card-right" />
                </div>
              </Link>
            </div>
          </div>

          <div className="pv-reveal" style={{ ["--pv-delay" as string]: "1.33s" }}>
            <span className="pv-label">Contato<span className="pv-label-line" /></span>
            <div className="pv-grid-3">
              <div className="pv-card" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner"><div className="pv-card-left"><span className="pv-card-icon"><InstagramIcon /></span><span className="pv-card-title">Instagram</span></div><ArrowUpRight size={15} className="pv-card-right" /></div>
              </div>
              <div className="pv-card" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner"><div className="pv-card-left"><span className="pv-card-icon"><WhatsappIcon /></span><span className="pv-card-title">WhatsApp</span></div><ArrowUpRight size={15} className="pv-card-right" /></div>
              </div>
              <button type="button" onClick={handleCopyEmail} className="pv-card" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
                <div className="pv-card-inner"><div className="pv-card-left"><Mail size={18} className="pv-card-icon" /><span className="pv-card-title">{copied ? "Copiado!" : "Email"}</span></div>{copied ? <Check size={15} className="pv-card-right" /> : <Copy size={15} className="pv-card-right" />}</div>
              </button>
            </div>
          </div>

          <div className="pv-reveal" style={{ ["--pv-delay" as string]: "1.40s" }}>
            <span className="pv-label pv-hide-land">Nossa Essência<span className="pv-label-line" /></span>
            <div className="pv-card pv-card-sm" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
              <div className="pv-acc-wrap">
                <button type="button" onClick={() => setAboutOpen((v) => !v)} className="pv-card-inner" style={{ width: "100%", border: 0, backgroundColor: "transparent", color: "inherit", cursor: "pointer", justifyContent: "center" }}>
                  <DoorOpen size={15} className="pv-card-icon" />
                  <span className="pv-card-title" style={{ fontSize: 13 }}>Por trás do nome OPORTUNITY</span>
                  <ChevronDown size={15} className="pv-card-right" style={{ transform: aboutOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s ease" }} />
                </button>
                <div className={`pv-accordion-body ${aboutOpen ? "open" : ""}`}>
                  <div className="pv-accordion-inner pv-story-body">
                    <div className="pv-story-item">
                      <strong className="pv-story-h">1. Do latim <em>ob portus</em></strong>
                      <p>Significa <em>&ldquo;diante do porto&rdquo;</em>. Na antiguidade, oportunidade era o vento favor&aacute;vel que guiava o navio ao destino seguro. Por isso o <strong>P</strong> da nossa marca &eacute; uma porta aberta &mdash; o caminho entre uma ideia e o resultado.</p>
                    </div>
                    <div className="pv-story-item">
                      <strong className="pv-story-h">2. Em cada projeto</strong>
                      <p>Seja um site, um cat&aacute;logo ou uma m&uacute;sica autoral sob encomenda, criamos ferramentas que abrem portas reais &mdash; mais clientes, mais conex&atilde;o e identidade pr&oacute;pria.</p>
                    </div>
                    <div className="pv-story-item">
                      <strong className="pv-story-h">3. Al&eacute;m do esperado</strong>
                      <p>Inspira&ccedil;&atilde;o tamb&eacute;m na sonda <em>Opportunity</em> da NASA em Marte &mdash; projetada para 90 dias, superou todos os limites e operou por quase <strong>15 anos</strong>. Resili&ecirc;ncia, precis&atilde;o e engenharia.</p>
                    </div>
                    <p className="pv-story-footer">
                      Do papel ao palco, da ideia &agrave; tela.
                      <span style={{ display: "block", fontStyle: "normal", marginTop: 4, fontSize: 10 }}>
                        Sites, P&aacute;ginas na Bio, Cat&aacute;logos Interativos, M&uacute;sicas Autorais &amp; Jingles sob encomenda
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="pv-footer pv-reveal" style={{ ["--pv-delay" as string]: "1.48s" }}>DEVELOPED BY OPORTUNITY</footer>
      </main>
    </div>
  );
}
