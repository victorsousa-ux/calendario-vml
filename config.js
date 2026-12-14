// config.js - Configurações centrais do sistema
const SUPABASE_URL = "https://dordchzijkxggdfhcmfa.supabase.co"; 
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ZhSlgfhBPnNFgd7w9Xuzxw_dHPj7cXO";

// Inicializa o cliente do Supabase
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

// Controle do Tema (Claro / Escuro)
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

// Carrega o tema salvo
let temaSalvo = "dark";
try { 
  temaSalvo = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark"; 
} catch (_) {}
aplicarTema(temaSalvo);
