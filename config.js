// config.js - Configurações Centrais e Globais do Sistema

const SUPABASE_URL = "https://dordchzijkxggdfhcmfa.supabase.co"; 
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ZhSlgfhBPnNFgd7w9Xuzxw_dHPj7cXO";

// 1. Inicialização Global do Supabase
if (window.supabase) {
  window.db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  window.sb = window.db;
}

// 2. Controle de Tema Global (Claro / Escuro)
const THEME_KEY = "martech-tema";

function aplicarTema(tema) {
  document.documentElement.dataset.theme = tema;
  const btn = document.getElementById("btn-tema");
  if (btn) btn.textContent = tema === "light" ? "☀️ Claro" : "🌙 Escuro";
  try { 
    localStorage.setItem(THEME_KEY, tema); 
  } catch (_) {}
}

function alternarTema() {
  const atual = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  aplicarTema(atual);
}

let temaSalvo = "dark";
try { 
  temaSalvo = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark"; 
} catch (_) {}
aplicarTema(temaSalvo);

// 3. Tabela Oficial de Cores e Estilos Padrão (DEFAULT_LAYOUT)
window.DEFAULT_LAYOUT = {
  crm: {
    verticais: {
      "CARS": { color: "#333333", estilo: "BOLD", bg: "#D9D9D9" },
      "FCSD": { color: "#333333", estilo: "BOLD", bg: "#D9D9D9" },
      "FORD PRO": { color: "#333333", estilo: "BOLD", bg: "#D9D9D9" }
    },
    canais: {
      "E-mail": { color: "#FFFFFF", estilo: "BOLD", bg: "#1257b8" },
      "WhatsApp": { color: "#FFFFFF", estilo: "BOLD", bg: "#157a38" },
      "Push": { color: "#FFFFFF", estilo: "BOLD", bg: "#e08a1e" },
      "Inapp": { color: "#FFFFFF", estilo: "BOLD", bg: "#0b8a93" },
      "SMS": { color: "#FFFFFF", estilo: "BOLD", bg: "#8e44ad" }
    },
    status: {
      "MANTEVE": { color: "#6ee7a0", estilo: "BOLD", bg: "#123524" },
      "REMARCADO": { color: "#d8b4fe", estilo: "BOLD", bg: "#2c1d4a" },
      "CANCELADO": { color: "#d6d6de", estilo: "BOLD", bg: "#2a2a31" },
      "EM APROVAÇÃO": { color: "#a5d8ff", estilo: "BOLD", bg: "#0d2b45" }
    }
  },
  evento: {
    categorias: {
      "Racing": { color: "#FFFFFF", estilo: "BOLD", bg: "#b00020" },
      "Agro": { color: "#FFFFFF", estilo: "BOLD", bg: "#2e7d32" },
      "Lançamento": { color: "#FFFFFF", estilo: "BOLD", bg: "#6a1b9a" },
      "Ford PRO": { color: "#FFFFFF", estilo: "BOLD", bg: "#0d47a1" }
    },
    status: {
      "Confirmado": { color: "#FFFFFF", estilo: "BOLD", bg: "#157a38" },
      "Cancelado": { color: "#FFFFFF", estilo: "BOLD", bg: "#555555" },
      "Aguardando Liberação": { color: "#FFFFFF", estilo: "BOLD", bg: "#7a5b00" }
    }
  },
  site: {
    status: {
      "Em análise": { color: "#FFFFFF", estilo: "BOLD", bg: "#4a4a4a" },
      "Ajuste": { color: "#FFFFFF", estilo: "BOLD", bg: "#d32f2f" },
      "Desenvolvimento": { color: "#FFFFFF", estilo: "BOLD", bg: "#1565c0" },
      "Validação": { color: "#15151a", estilo: "BOLD", bg: "#fdd835" },
      "Em deploy": { color: "#15151a", estilo: "BOLD", bg: "#9ccc65" },
      "Aguardando Materiais": { color: "#15151a", estilo: "BOLD", bg: "#d0d0d0" },
      "Fila Pubhub": { color: "#FFFFFF", estilo: "BOLD", bg: "#7b1fa2" },
      "Publicado": { color: "#FFFFFF", estilo: "BOLD", bg: "#1b5e20" },
      "Assets em adaptação": { color: "#FFFFFF", estilo: "BOLD", bg: "#ef6c00" }
    },
    prioridade: {
      "Alta": { color: "#FFFFFF", estilo: "BOLD", bg: "#d32f2f" },
      "Média": { color: "#15151a", estilo: "BOLD", bg: "#f9a825" },
      "Baixa": { color: "#FFFFFF", estilo: "BOLD", bg: "#2e7d32" }
    },
    sites: {
      "Site Institucional": { color: "#FFFFFF", estilo: "BOLD", bg: "#1257b8" },
      "Ford GO": { color: "#FFFFFF", estilo: "BOLD", bg: "#c05a00" },
      "Ofertas Ford": { color: "#FFFFFF", estilo: "BOLD", bg: "#157a38" },
      "Portal Ford (DAM)": { color: "#FFFFFF", estilo: "BOLD", bg: "#8e44ad" },
      "Caminhões": { color: "#FFFFFF", estilo: "BOLD", bg: "#0b8a93" },
      "Displays": { color: "#FFFFFF", estilo: "BOLD", bg: "#b00020" }
    },
    categorias: {
      "Lançamento": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Migração de stack": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Recall": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "New Feature": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Integração": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Alteração de Imagens": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Implementação": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Correção": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Ofertas": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Alteração de textos": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Textos + Imagens": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Ficha Técnica/Ebook": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Upload": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Campanha": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Nova página": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" },
      "Desativação": { color: "#FFFFFF", estilo: "BOLD", bg: "#757575" }
    }
  }
};

// 4. Leitura com Deep-Merge das Configurações Salvas
window.obterLayoutConfig = function() {
  const base = JSON.parse(JSON.stringify(window.DEFAULT_LAYOUT));
  try {
    const s = localStorage.getItem("martech_user_layout");
    if (s) {
      const p = JSON.parse(s);
      if (p && typeof p === "object") {
        ["crm", "evento", "site"].forEach(area => {
          if (p[area]) {
            Object.keys(p[area]).forEach(secao => {
              if (base[area] && base[area][secao] && p[area][secao]) {
                Object.keys(p[area][secao]).forEach(chave => {
                  base[area][secao][chave] = Object.assign({}, base[area][secao][chave] || {}, p[area][secao][chave]);
                });
              } else if (base[area] && p[area][secao]) {
                base[area][secao] = p[area][secao];
              }
            });
          }
        });
      }
    }
  } catch (_) {}
  return base;
};

window.LAYOUT_CONFIG = window.obterLayoutConfig();
