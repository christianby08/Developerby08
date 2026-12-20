/* ==========================================================
   Portafolio · Christian Delgadillo
   Índice: 1 Ayudas · 2 Navegación · 3 Pestañas · 4 Ventana
           5 Tema · 6 Visor de imágenes · 7 Copiar correo · 8 Inicio
   ========================================================== */
(function () {
  "use strict";

  /* 1. AYUDAS */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];
  const win = $("#win");

  /* 2. NAVEGACIÓN: muestra una sección y marca el botón activo */
  function go(page, tab) {
    const section = $("#p-" + page) || $("#p-inicio");
    page = section.id.slice(2);

    $$(".page").forEach((p) => p.classList.toggle("on", p === section));
    $$(".sidebar [data-go], .dock [data-go]").forEach((b) => {
      const on = b.dataset.go === page;
      b.classList.toggle("on", on);
      if (on) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });

    $("#winTitle").textContent = section.dataset.title;
    $(".content").scrollTop = 0;
    win.classList.remove("closed");
    if (page === "proyectos") setTab(tab || currentTab);
    try { history.replaceState(null, "", "#" + page); } catch (e) { /* sin historial */ }
  }

  /* 3. PESTAÑAS de proyectos */
  let currentTab = "brisk";
  function setTab(name) {
    currentTab = name;
    $$("[data-tabbtn]").forEach((b) => {
      const on = b.dataset.tabbtn === name;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on);
    });
    $$(".tabpanel").forEach((p) => { p.hidden = p.id !== "t-" + name; });
  }

  /* 4. VENTANA: rojo/amarillo cierran, verde agranda */
  $("#winClose").addEventListener("click", () => win.classList.add("closed"));
  $("#winClose2").addEventListener("click", () => win.classList.add("closed"));
  $("#winMax").addEventListener("click", () => win.classList.toggle("max"));

  /* 5. TEMA claro / oscuro */
  const root = document.documentElement;
  const themeBtn = $("#themeBtn");

  function setTheme(theme, save) {
    root.dataset.theme = theme;
    // El botón muestra el modo al que vas a cambiar
    themeBtn.querySelector("span").textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
    themeBtn.querySelector("use").setAttribute("href", theme === "dark" ? "#i-sun" : "#i-moon");
    if (save) { try { localStorage.setItem("tema", theme); } catch (e) { /* sin almacenamiento */ } }
  }
  themeBtn.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
  });

  /* 6. VISOR DE IMÁGENES (evidencias) */
  const box = $("#lightbox");
  function openImage(btn) {
    box.querySelector("img").src = btn.querySelector("img").src;
    box.querySelector("img").alt = btn.querySelector("img").alt;
    box.querySelector("p").textContent = btn.dataset.cap;
    if (box.showModal) box.showModal(); else box.setAttribute("open", "");
  }
  function closeImage() {
    if (box.close) box.close(); else box.removeAttribute("open");
  }
  box.addEventListener("click", (e) => { if (e.target === box) closeImage(); });
  $(".lb-close").addEventListener("click", closeImage);

  /* 7. COPIAR CORREO */
  function copyText(btn) {
    const done = () => {
      const old = btn.textContent;
      btn.textContent = "¡Copiado!";
      setTimeout(() => { btn.textContent = old; }, 1500);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(btn.dataset.copy).then(done, () => {});
    }
  }

  /* Un solo "escuchador" para todos los clics de la página */
  document.addEventListener("click", (e) => {
    const goBtn = e.target.closest("[data-go]");
    if (goBtn) return go(goBtn.dataset.go, goBtn.dataset.tab);

    const tabBtn = e.target.closest("[data-tabbtn]");
    if (tabBtn) return setTab(tabBtn.dataset.tabbtn);

    const imgBtn = e.target.closest(".evid button");
    if (imgBtn) return openImage(imgBtn);

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) return copyText(copyBtn);
  });

  /* 8. INICIO */
  let saved = null;
  try { saved = localStorage.getItem("tema"); } catch (e) { /* sin almacenamiento */ }
  setTheme(saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  go(location.hash.slice(1) || "inicio");
})();
