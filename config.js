// config.js - Configurações Centrais e Globais do Sistema

const SUPABASE_URL = "https://dordchzijkxggdfhcmfa.supabase.co"; 
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ZhSlgfhBPnNFgd7w9Xuzxw_dHPj7cXO";

if (window.supabase) {
  window.db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  window.sb = window.db;
}

// 1. Controle de Tema
const THEME_KEY = "martech-tema";
function aplicarTema(tema) {
  document.documentElement.dataset.theme = tema;
  const btn = document.getElementById("btn-tema");
  if (btn) btn.textContent = tema === "light" ? "☀️ Claro" : "🌙 Escuro";
  try { localStorage.setItem(THEME_KEY, tema); } catch (_) {}
}
function alternarTema() {
  const atual = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  aplicarTema(atual);
}
let temaSalvo = "dark";
try { temaSalvo = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark"; } catch (_) {}
aplicarTema(temaSalvo);

// 2. CONFIGURAÇÕES DEFAULT DE LAYOUT (TABELA OFICIAL)
const DEFAULT_LAYOUT = {
  crm: {
    verticais: {
      "CARS": { bg: "#D9D9D9", color: "#333333", bold: true },
      "FCSD": { bg: "#D9D9D9", color: "#333333", bold: true },
      "FORD PRO": { bg: "#D9D9D9", color: "#333333", bold: true }
    },
    canais: {
      "E-mail": { bg: "#1257b8", color: "#FFFFFF", bold: true },
      "WhatsApp": { bg: "#157a38", color: "#FFFFFF", bold: true },
      "Push": { bg: "#e08a1e", color: "#FFFFFF", bold: true },
      "Inapp": { bg: "#0b8a93", color: "#FFFFFF", bold: true },
      "SMS": { bg: "#8e44ad", color: "#FFFFFF", bold: true }
    },
    status: {
      "MANTEVE": { darkBg: "#123524", darkColor: "#6ee7a0", lightBg: "#d9f2e2", lightColor: "#157a38", bold: true },
      "REMARCADO": { darkBg: "#2c1d4a", darkColor: "#d8b4fe", lightBg: "#ece1fa", lightColor: "#5b2c9f", bold: true },
      "CANCELADO": { darkBg: "#2a2a31", darkColor: "#d6d6de", lightBg: "#e3e3e3", lightColor: "#444444", bold: true },
      "EM APROVAÇÃO": { darkBg: "#0d2b45", darkColor: "#a5d8ff", lightBg: "#1257b8", lightColor: "#FFFFFF", bold: true }
    }
  },
  evento: {
    categorias: {
      "Racing": { bg: "#b00020", color: "#FFFFFF", bold: true },
      "Agro": { bg: "#2e7d32", color: "#FFFFFF", bold: true },
      "Lançamento": { bg: "#6a1b9a", color: "#FFFFFF", bold: true },
      "Ford PRO": { bg: "#0d47a1", color: "#FFFFFF", bold: true }
    },
    status: {
      "Confirmado": { bg: "#157a38", color: "#FFFFFF", bold: true },
      "Cancelado": { bg: "#555555", color: "#FFFFFF", bold: true },
      "Aguardando Liberação": { bg: "#7a5b00", color: "#FFFFFF", bold: true }
    }
  },
  site: {
    status: {
      "Em análise": { bg: "#4a4a4a", color: "#FFFFFF", bold: true },
      "Ajuste": { bg: "#d32f2f", color: "#FFFFFF", bold: true },
      "Desenvolvimento": { bg: "#1565c0", color: "#FFFFFF", bold: true },
      "Validação": { bg: "#fdd835", color: "#15151a", bold: true },
      "Em deploy": { bg: "#9ccc65", color: "#15151a", bold: true },
      "Aguardando Materiais": { bg: "#d0d0d0", color: "#15151a", bold: true },
      "Fila Pubhub": { bg: "#7b1fa2", color: "#FFFFFF", bold: true },
      "Publicado": { bg: "#1b5e20", color: "#FFFFFF", bold: true },
      "Assets em adaptação": { bg: "#ef6c00", color: "#FFFFFF", bold: true }
    },
    prioridade: {
      "Alta": { bg: "#d32f2f", color: "#FFFFFF", bold: true },
      "Média": { bg: "#f9a825", color: "#15151a", bold: true },
      "Baixa": { bg: "#2e7d32", color: "#FFFFFF", bold: true }
    },
    sites: {
      "Site institucional": { bg: "#1257b8", color: "#FFFFFF", bold: true },
      "Ford GO": { bg: "#c05a00", color: "#FFFFFF", bold: true },
      "Ofertas Ford": { bg: "#157a38", color: "#FFFFFF", bold: true },
      "Portal Ford (DAM)": { bg: "#8e44ad", color: "#FFFFFF", bold: true },
      "Caminhões": { bg: "#0b8a93", color: "#FFFFFF", bold: true },
      "Displays": { bg: "#b00020", color: "#FFFFFF", bold: true }
    },
    categorias: {
      "Lançamento": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Migração de stack": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Recall": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "New Feature": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Integração": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Alteração de Imagens": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Implementação": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Correção": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Ofertas": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Alteração de textos": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Textos + Imagens": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Ficha Técnica/Ebook": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Upload": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Campanha": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Nova página": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true },
      "Desativação": { bg: "#757575", darkColor: "#FFFFFF", lightColor: "#15151a", bold: true }
    }
  }
};

// Recupera ou inicializa a personalização de cores
function carregarLayoutConfig() {
  try {
    const salvo = localStorage.getItem("martech_user_layout");
    if (salvo) return JSON.parse(salvo);
  } catch (_) {}
  return JSON.parse(JSON.stringify(DEFAULT_LAYOUT));
}

window.LAYOUT_CONFIG = carregarLayoutConfig();
