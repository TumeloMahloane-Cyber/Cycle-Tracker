//js theme
// js theme
const THEME_KEY = "herloop_theme";

function applyTheme(mode) {
  document.documentElement.dataset.theme = mode;
}

export function inittheme() {
  const mode = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(mode);
}

export function toggleTheme() {
  const currentMode = document.documentElement.dataset.theme || "light";
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}
