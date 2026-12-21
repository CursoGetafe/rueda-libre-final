const botonMenu = document.querySelector(".nav__toggle");

if (botonMenu) {
  const mediaEscritorio = window.matchMedia("(width > 62rem)");
  const actualizarMenu = (abrir) => {
    botonMenu.setAttribute("aria-expanded", String(abrir));
    botonMenu.setAttribute(
      "aria-label",
      abrir ? "Cerrar menú de navegación" : "Abrir menú de navegación",
    );
  };
  botonMenu.addEventListener("click", () => {
    const estaAbierto = botonMenu.getAttribute("aria-expanded") === "true";
    actualizarMenu(!estaAbierto);
  });

  document.addEventListener("keydown", (evento) => {
    if (
      evento.key === "Escape" &&
      botonMenu.getAttribute("aria-expanded") === "true"
    ) {
      actualizarMenu(false);
      botonMenu.focus();
    }
  });

  mediaEscritorio.addEventListener("change", (evento) => {
    if (evento.matches) {
      actualizarMenu(false);
    }
  });

  document.addEventListener("click", (evento) => {
    if (
      botonMenu.getAttribute("aria-expanded") === "true" &&
      !evento.target.closest(".header")
    ) {
      actualizarMenu(false);
    }
  });

  const menuPprincipal = document.querySelector("#menu-principal");
  if (menuPprincipal) {
    menuPprincipal.addEventListener("click", (evento) => {
      if (evento.target.closest(".nav__link")) {
        actualizarMenu(false);
      }
    });
  }
}
