const root = document.documentElement;
const menu = document.getElementById("menu-overlay");
const toast = document.getElementById("toast");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
const motionPreference = localStorage.getItem("portfolio-motion");
let themeMode = localStorage.getItem("portfolio-theme") ?? "light";
let menuOpener = null;
let menuScrollY = 0;
let toastTimer;
let themeTransitionTimer;

function setTheme(mode, animate = true) {
  themeMode = mode;
  const prefersDark = colorScheme.matches;
  root.dataset.theme = mode === "system" ? (prefersDark ? "dark" : "light") : mode;
  root.dataset.themeMode = mode;
  localStorage.setItem("portfolio-theme", mode);
  if (animate && !reducedMotion.matches && !root.classList.contains("reduce-motion")) {
    clearTimeout(themeTransitionTimer);
    root.classList.add("theme-transitioning");
    themeTransitionTimer = setTimeout(() => root.classList.remove("theme-transitioning"), 520);
  }
}

function setMotion(enabled) {
  root.classList.toggle("reduce-motion", !enabled);
  localStorage.setItem("portfolio-motion", String(enabled));
}

function announce(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

function closeMenu() {
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  menuOpener?.setAttribute("aria-expanded", "false");
  menuOpener?.focus({ preventScroll: true });
  menuOpener = null;
  root.classList.remove("menu-open");
  root.style.removeProperty("--menu-scroll-y");
  window.scrollTo(0, menuScrollY);
}

setTheme(themeMode, false);
setMotion(motionPreference === null ? !reducedMotion.matches : motionPreference === "true");

document.addEventListener("click", async (event) => {
  if (!(event.target instanceof Element)) return;
  if (event.target === menu) { closeMenu(); return; }
  const control = event.target.closest("[data-action]");
  if (!control) return;

  switch (control.dataset.action) {
    case "open-menu":
      if (menu && menu.hidden) {
        menuOpener = control;
        control.setAttribute("aria-expanded", "true");
        menuScrollY = window.scrollY;
        root.style.setProperty("--menu-scroll-y", `-${menuScrollY}px`);
        root.classList.add("menu-open");
        menu.hidden = false;
        menu.querySelector(".icon-button")?.focus();
      }
      break;
    case "close-menu":
      closeMenu();
      break;
    case "toggle-theme":
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
      break;
    case "set-theme":
      if (control.dataset.setTheme) setTheme(control.dataset.setTheme);
      break;
    case "toggle-motion":
      if (control instanceof HTMLInputElement) setMotion(control.checked);
      break;
    case "copy":
      if (control.dataset.copyText) {
        try {
          await navigator.clipboard.writeText(control.dataset.copyText);
          announce("Copied to clipboard");
        } catch {
          announce("Copy unavailable — please select the text");
        }
      }
      break;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

document.addEventListener("submit", (event) => {
  if (!(event.target instanceof HTMLFormElement) || event.target.id !== "contact-form") return;
  event.preventDefault();
  const values = new FormData(event.target);
  const name = String(values.get("name") ?? "");
  const email = String(values.get("email") ?? "");
  const message = String(values.get("message") ?? "");
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  window.location.href = `mailto:rytchiemacharia@gmail.com?subject=${subject}&body=${body}`;
});

colorScheme.addEventListener("change", () => {
  if (themeMode === "system") setTheme("system");
});

reducedMotion.addEventListener("change", () => {
  if (motionPreference === null) setMotion(!reducedMotion.matches);
});
