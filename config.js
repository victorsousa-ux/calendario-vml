// config.js - Configurações Centrais e Globais do Sistema

const SUPABASE_URL = "https://dordchzijkxggdfhcmfa.supabase.co"; 
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ZhSlgfhBPnNFgd7w9Xuzxw_dHPj7cXO";

// 1. Inicialização Global Segura (acessível por qualquer tela)
if (window.supabase) {
  window.db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  window.sb = window.db; // Garante compatibilidade se algum script chamar 'sb'
} else {
  console.error("Aviso: A biblioteca do Supabase ainda não foi carregada no HTML.");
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

// Aplica o tema salvo assim que carregar
let temaSalvo = "dark";
try { 
  temaSalvo = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark"; 
} catch (_) {}
aplicarTema(temaSalvo);
