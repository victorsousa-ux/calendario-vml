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

// 2. Tabela Oficial de Defaults de Cores
window.DEFAULT_LAYOUT = {
  crm: {
    verticais: {
      "CARS": { bg: "#D9D9D9", color: "#333333" },
      "FCSD": { bg: "#D9D9D9", color: "#333333" },
      "FORD PRO": { bg: "#D9D9D9", color: "#333333" }
    },
    canais: {
      "E-mail": { bg: "#1257b8", color: "#FFFFFF" },
      "WhatsApp": { bg: "#157a38", color: "#FFFFFF" },
      "Push": { bg: "#e08a1e", color: "#FFFFFF" },
      "Inapp": { bg: "#0b8a93", color: "#FFFFFF" },
      "SMS": { bg: "#8e44ad", color: "#FFFFFF" }
    },
    status: {
      "MANTEVE": { darkBg: "#123524", darkColor: "#6ee7a0" },
      "REMARCADO": { darkBg: "#2c1d4a", darkColor: "#d8b4fe" },
      "CANCELADO": { darkBg: "#2a2a31", darkColor: "#d6d6de" },
      "EM APROVAÇÃO": { darkBg: "#0d2b45", darkColor: "#a5d8ff" }
    }
  },
  evento: {
    categorias: {
      "Racing": { bg: "#b00020", color: "#FFFFFF" },
      "Agro": { bg: "#2e7d32", color: "#FFFFFF" },
      "Lançamento": { bg: "#6a1b9a", color: "#FFFFFF" },
      "Ford PRO": { bg: "#0d47a1", color: "#FFFFFF" }
    },
    status: {
      "Confirmado": { bg: "#157a38", color: "#FFFFFF" },
      "Cancelado": { bg: "#555555", color: "#FFFFFF" },
      "Aguardando Liberação": { bg: "#7a5b00", color: "#FFFFFF" }
    }
  },
  site: {
    status: {
      "Em análise": { bg: "#4a4a4a", color: "#FFFFFF" },
      "Ajuste": { bg: "#d32f2f", color: "#FFFFFF" },
      "Desenvolvimento": { bg: "#1565c0", color: "#FFFFFF" },
      "Validação": { bg: "#fdd835", color: "#15151a" },
      "Em deploy": { bg: "#9ccc65", color: "#15151a" },
      "Aguardando Materiais": { bg: "#d0d0d0", color: "#15151a" },
      "Fila Pubhub": { bg: "#7b1fa2", color: "#FFFFFF" },
      "Publicado": { bg: "#1b5e20", color: "#FFFFFF" },
      "Assets em adaptação": { bg: "#ef6c00", color: "#FFFFFF" }
    },
    prioridade: {
      "Alta": { bg: "#d32f2f", color: "#FFFFFF" },
      "Média": { bg: "#f9a825", color: "#15151a" },
      "Baixa": { bg: "#2e7d32", color: "#FFFFFF" }
    },
    categorias: {
      "Lançamento": { bg: "#757575", color: "#FFFFFF" },
      "Migração de stack": { bg: "#757575", color: "#FFFFFF" },
      "Recall": { bg: "#757575", color: "#FFFFFF" },
      "New Feature": { bg: "#757575", color: "#FFFFFF" },
      "Integração": { bg: "#757575", color: "#FFFFFF" },
      "Alteração de Imagens": { bg: "#757575", color: "#FFFFFF" },
      "Implementação": { bg: "#757575", color: "#FFFFFF" },
      "Correção": { bg: "#757575", color: "#FFFFFF" },
      "Ofertas": { bg: "#757575", color: "#FFFFFF" },
      "Alteração de textos": { bg: "#757575", color: "#FFFFFF" },
      "Textos + Imagens": { bg: "#757575", color: "#FFFFFF" },
      "Ficha Técnica/Ebook": { bg: "#757575", color: "#FFFFFF" },
      "Upload": { bg: "#757575", color: "#FFFFFF" },
      "Campanha": { bg: "#757575", color: "#FFFFFF" },
      "Nova página": { bg: "#757575", color: "#FFFFFF" },
      "Desativação": { bg: "#757575", color: "#FFFFFF" }
    }
  }
};

window.obterLayoutConfig = function() {
  try {
    const s = localStorage.getItem("martech_user_layout");
    if (s) {
      const p = JSON.parse(s);
      if (p && p.crm && p.evento && p.site) return p;
    }
  } catch (_) {}
  return JSON.parse(JSON.stringify(window.DEFAULT_LAYOUT));
};

window.LAYOUT_CONFIG = window.obterLayoutConfig();
