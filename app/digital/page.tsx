/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Music,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

const CONFIG_DIGITAL = {
  marca: "L✦A HIT",
  selo: "DIGITAL STUDIO",
  headline: "Transformando ideias em ativos digitais.",
  subheadline:
    "Linktrees profissionais, catálogos interativos e mini-sites sob medida — rápidos, elegantes e fáceis de atualizar direto pelo celular.",
  whatsapp: "5532998078161",
  whatsappMensagem:
    "Olá! Vim pela página digital da L'A HIT e quero um orçamento para um site/catálogo sob medida.",
  email: "seu-email@exemplo.com", // <-- TROQUE pelo seu e-mail comercial real
  logo: "/image_2ee558fe-removebg-preview.png",
  servicos: [
    {
      icone: "Sparkles",
      titulo: "Linktree Profissional",
      desc: "Página exclusiva na bio com identidade própria, botões inteligentes e foco total em conversão.",
    },
    {
      icone: "Layers",
      titulo: "Catálogo Interativo",
      desc: "Vitrine para imóveis, produtos ou obras com busca, filtros, galeria de fotos, vídeo e WhatsApp direto.",
    },
    {
      icone: "Smartphone",
      titulo: "Gestão Simples pelo Celular",
      desc: "Edite textos, preços e fotos em segundos sem depender de programador nem pagar mensalidade de plataforma.",
    },
  ],
  projetos: [
    {
      tag: "Imobiliário • Solo",
      titulo: "Site & Catálogo para Corretor",
      desc: "Catálogo filtrável com galeria de fotos, player de YouTube embutido, SEO completo e WhatsApp direto em cada imóvel.",
      url: "https://corretor-solo-whitelabel.vercel.app",
    },
    {
      tag: "Imobiliário • Equipe",
      titulo: "Sistema Multi-Corretores White Label",
      desc: "Catálogo compartilhado com link, perfil e WhatsApp individuais para cada corretor da imobiliária.",
      url: "", // <-- Cole aqui a URL do site da imobiliária se quiser mostrar como case público
    },
  ],
};

const icones: Record<string, React.ElementType> = {
  Sparkles,
  Layers,
  Smartphone,
};

export default function DigitalPage() {
  const [copiado, setCopiado] = useState(false);
  const [logoErro, setLogoErro] = useState(false);

  const linkWhatsapp = `https://wa.me/${CONFIG_DIGITAL.whatsapp}?text=${encodeURIComponent(
    CONFIG_DIGITAL.whatsappMensagem
  )}`;

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG_DIGITAL.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      /* noop */
    }
  };

  const projetosPublicos = CONFIG_DIGITAL.projetos.filter((p) => p.url.trim() !== "");

  return (
    <div className="min-h-screen bg-[#020617] text-white relative overflow-x-hidden">
      {/* Atmosfera visual fiel à marca L'A HIT */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full blur-[120px] opacity-20"
          style={{ background: "radial-gradient(circle, #00F0FF 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full blur-[130px] opacity-15"
          style={{ background: "radial-gradient(circle, #DFFF00 0%, transparent 70%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-5 py-8 sm:py-12">
        {/* Topo */}
        <div className="flex items-center justify-between gap-3 mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#00F0FF] bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-full transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Música & Links</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-[#00F0FF] bg-[#00F0FF]/10 border border-[#00F0FF]/25 px-3 py-1.5 rounded-full">
            <Code2 className="w-3.5 h-3.5" />
            {CONFIG_DIGITAL.selo}
          </span>
        </div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center mb-5">
            {CONFIG_DIGITAL.logo && !logoErro ? (
              <img
                src={CONFIG_DIGITAL.logo}
                alt={CONFIG_DIGITAL.marca}
                onError={() => setLogoErro(true)}
                className="h-16 sm:h-20 w-auto object-contain drop-shadow-[0_0_24px_rgba(0,240,255,0.35)]"
              />
            ) : (
              <span className="text-3xl font-black tracking-tight">
                L<span className="text-[#DFFF00]">✦</span>A{" "}
                <span className="text-[#00F0FF]">HIT</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
            Transformando ideias em{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#DFFF00]">
              ativos digitais.
            </span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            {CONFIG_DIGITAL.subheadline}
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={linkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#DFFF00] hover:bg-[#e8ff47] text-[#020617] font-extrabold text-sm px-6 py-3.5 rounded-2xl shadow-[0_0_30px_rgba(223,255,0,0.3)] transition transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Solicitar orçamento</span>
            </a>

            <button
              type="button"
              onClick={copiarEmail}
              className={`inline-flex items-center justify-center gap-2 text-sm font-bold px-6 py-3.5 rounded-2xl border transition cursor-pointer ${
                copiado
                  ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                  : "bg-white/5 hover:bg-white/10 border-white/15 text-white"
              }`}
            >
              {copiado ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>E-mail copiado!</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 text-[#00F0FF]" />
                  <span>Copiar e-mail</span>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Diferenciais rápidos */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          {CONFIG_DIGITAL.servicos.map((s) => {
            const Icon = icones[s.icone] || Zap;
            return (
              <div
                key={s.titulo}
                className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#00F0FF]/35 p-4 backdrop-blur-sm transition"
              >
                <div className="w-9 h-9 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/20 flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4 text-[#00F0FF]" />
                </div>
                <h2 className="text-sm font-bold text-white mb-1">{s.titulo}</h2>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Projetos no ar */}
        {projetosPublicos.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-4 h-4 text-[#DFFF00]" />
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                Projetos no ar
              </h2>
            </div>

            <div className="space-y-3">
              {projetosPublicos.map((proj) => (
                <a
                  key={proj.titulo}
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#00F0FF]/45 p-5 transition"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#DFFF00] bg-[#DFFF00]/10 border border-[#DFFF00]/20 px-2.5 py-0.5 rounded-full mb-2">
                        {proj.tag}
                      </span>
                      <h3 className="text-base font-bold text-white group-hover:text-[#00F0FF] transition">
                        {proj.titulo}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {proj.desc}
                      </p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-white/5 group-hover:bg-[#00F0FF] group-hover:text-[#020617] flex items-center justify-center shrink-0 transition">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Rodapé */}
        <footer className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-[#00F0FF] transition"
          >
            <Music className="w-3.5 h-3.5" />
            <span>Ver catálogo musical</span>
          </Link>
          <span className="tracking-[0.2em] uppercase">
            © {new Date().getFullYear()} L✦A HIT
          </span>
        </footer>
      </div>
    </div>
  );
}