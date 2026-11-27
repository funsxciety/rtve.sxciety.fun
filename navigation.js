"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const main = document.getElementById("main");
  const home = document.getElementById("home-view");
  const activity = document.getElementById("activity-view");
  const practice = document.getElementById("selection-view");
  const openPractice = document.getElementById("go-play");
  const openHome = document.getElementById("go-home");
  const links = Array.from(document.querySelectorAll(".workspace-link"));
  const routes = {
    resumen: home,
    practica: practice,
    actividad: activity,
    progreso: document.getElementById("progress-view"),
    ajustes: document.getElementById("settings-view")
  };
  let moving = false;

  function currentRoute() {
    const route = location.hash.slice(1);
    return Object.hasOwn(routes, route) ? route : "resumen";
  }

  function render(focus = true) {
    if (document.getElementById("game-dialog").open) return;
    const route = currentRoute();
    moving = true;
    // Route through the quiz controls to keep the engine's view and selection in sync.
    if (route === "practica" && practice.hidden) openPractice.click();
    if (route !== "practica" && !practice.hidden) openHome.click();
    moving = false;
    for (const [name, view] of Object.entries(routes)) view.hidden = name !== route;
    for (const link of links) {
      if (link.hash === "#" + route) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    if (route === "progreso") routes.progreso.dispatchEvent(new Event("view-enter"));
    main.scrollTop = 0;
    if (focus && !document.querySelector("dialog[open]")) {
      routes[route].querySelector("h1").focus({ preventScroll: true });
    }
  }

  function navigate(route) {
    if (moving) return;
    if (route !== currentRoute()) history.pushState(null, "", "#" + route);
    render();
  }

  openHome.addEventListener("click", () => navigate("resumen"));
  openPractice.addEventListener("click", () => navigate("practica"));
  window.addEventListener("hashchange", () => render());
  document.getElementById("game-dialog").addEventListener("close", () => render());
  render(false);
});
