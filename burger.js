// Menú hamburguesa: el JS solo alterna la clase `menu-open` en el <body>
// y actualiza atributos de accesibilidad. Toda la animación la hace el CSS.
(function () {
    "use strict";

    // Botón hamburguesa y menú de navegación.
    var toggle = document.getElementById("nav-icon");
    var nav = document.getElementById("primary-navigation");

    // Si falta cualquiera de los dos, no hay nada que hacer.
    if (!toggle || !nav) return;

    // Todos los enlaces del menú (para cerrarlo al hacer clic en uno).
    var links = nav.querySelectorAll("a");

    // Pantalla grande: a partir de 601px.
    var desktopQuery = window.matchMedia("(min-width: 601px)");

    // Devuelve true si el menú está abierto.
    function isOpen() {
        return document.body.classList.contains("menu-open");
    }

    // Abre (open = true) o cierra (open = false) el menú.
    function setOpen(open) {
        document.body.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    // Cierra el menú solo si estaba abierto.
    function closeMenu() {
        if (isOpen()) setOpen(false);
    }

    // Clic en el botón: abre o cierra.
    toggle.addEventListener("click", function () {
        setOpen(!isOpen());
    });

    // Clic en cualquier enlace del menú: cerrarlo.
    links.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // Tecla Escape: cierra el menú.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });

    // Al pasar a pantalla grande con el menú abierto, cerrarlo.
    if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", function (event) {
            if (event.matches) closeMenu();
        });
    } else {
        desktopQuery.addListener(function (event) {
            if (event.matches) closeMenu();
        });
    }
})();