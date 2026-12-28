import Papa from "papaparse";
import HomeClient from "./HomeClient";

export const revalidate = 120;

const URL_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQTXnjxOqkKTKOmnug9Funni_Z3HM43MeSjObI8Wq2HLxdwtUsuHof1HI-HcvsouhIDkB90bGt79XbL/pub?output=csv";

const getLogoTamanho = (tipo: string) => {
  const tamanhos: Record<string, string> = {
    pequeno: "h-12",
    medio: "h-16",
    grande: "h-20",
    muito_grande: "h-24",
    maximo: "h-28",
    enorme: "h-32",
  };
  return tamanhos[tipo] || "h-20";
};

async function getInitialData() {
  try {
    const response = await fetch(URL_CSV, { next: { revalidate: 120 } });
    if (!response.ok) return null;
    const text = await response.text();
    const data = Papa.parse(text, { header: true, skipEmptyLines: true }).data as any[];
    if (!data || data.length === 0) return null;

    const primeiraLinha = data[0] || {};
    const tamanhoCelulaA4 = data[3]?.nome_artista || "grande";

    const linksList: any[] = [];
    const catalogList: any[] = [];
    const countdownList: any[] = [];
    const ordemList: string[] = [];
    const espacamentoList: string[] = [];

    data.forEach((row: any) => {
      if (row.ordem_secoes && row.ordem_secoes.trim() !== "") {
        const sec = row.ordem_secoes.trim().toLowerCase();
        if (["countdown", "social", "digital", "musica", "contato", "links"].includes(sec)) {
          ordemList.push(sec);
          espacamentoList.push(row.espacamento_secoes || "8");
        }
      }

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
          font_size: row.font_size || "base",
        });
      }

      if (row.catalogo_title && row.catalogo_title.trim() !== "") {
        const trackId =
          row.catalogo_id && row.catalogo_id.trim() !== ""
            ? `${row.catalogo_id}_${catalogList.length}`
            : `track_${catalogList.length}`;
        catalogList.push({
          id: trackId,
          title: row.catalogo_title,
          artist: row.catalogo_artist || "Artista",
          genre: row.catalogo_genre || "",
          audioUrl: row.catalogo_audioUrl || "",
          image: row.catalogo_imagem || "",
        });
      }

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
            active,
            image: row.countdown_image || "",
            imageOpacity: row.countdown_image_opacity || "70",
            imageSize: row.countdown_image_size || "48",
            backgroundColor: row.countdown_bg_color || "",
            videoUrl: row.countdown_video_url || "",
            youtubeUrl: row.countdown_youtube_url || "",
            imagePosition: row.countdown_image_position || "center",
            titleColor: row.countdown_title_color || "",
            descriptionColor: row.countdown_description_color || "",
            buttonTextColor: row.countdown_button_text_color || "",
            icon: row.countdown_icon || "",
            showMute: row.countdown_show_mute !== "FALSE",
            iconColor: row.countdown_icon_color || "",
          });
        }
      }
    });

    const digitalProjects = data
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

    const config = {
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
    };

    return {
      config,
      links: linksList,
      catalogTracks: catalogList,
      countdowns: countdownList,
      digitalProjects,
      logoTamanho: getLogoTamanho(tamanhoCelulaA4),
    };
  } catch {
    return null;
  }
}

export default async function Page() {
  const initialData = await getInitialData();
  return <HomeClient initialData={initialData} />;
}
