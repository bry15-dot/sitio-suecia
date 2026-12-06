/* - Mensaje personalizado cambia segun la hora */
function mostrarSaludo() {
  const saludo = document.getElementById("saludo");

  if (!saludo) return;

  const hora = new Date().getHours();
  let mensaje;

  if (hora >= 8 && hora < 12) {
    mensaje = "Buenos días. Pensando en salir de viaje a suecia ¿Eh?.";
  } else if (hora >= 12 && hora < 17) {
    mensaje = "Buenas tardes. Estas a tiempo de descubrir todas las maravillas que tenemos para ti!.";
  } else {
    mensaje = "Buenas noches. Es un buen momento para dormir soñando en tu proximo viaje...";
  }

  saludo.textContent = mensaje;
}

/* - Menu desplegable */
function activarMenuDesplegable() {
  const items = document.querySelectorAll(".has-submenu");

  items.forEach(function (item) {
    const enlace = item.querySelector("a");
    let estabaAbierto = false;

    function abrir() {
      item.classList.add("abierto");
      enlace.setAttribute("aria-expanded", "true");
    }

    function cerrar() {
      item.classList.remove("abierto");
      enlace.setAttribute("aria-expanded", "false");
    }

    item.addEventListener("mouseover", abrir);
    item.addEventListener("mouseout", function (e) {
      if (!item.contains(e.relatedTarget)) cerrar();
    });

    item.addEventListener("focusin", abrir);
    item.addEventListener("focusout", function (e) {
      if (!item.contains(e.relatedTarget)) cerrar();
    });

    item.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        cerrar();
        enlace.focus();
      }
    });

    enlace.addEventListener("pointerdown", function () {
      estabaAbierto = item.classList.contains("abierto");
    });
    enlace.addEventListener("click", function (e) {
      const sinMouse = window.matchMedia("(hover: none)").matches;
      if (sinMouse && !estabaAbierto) {
        e.preventDefault();
        abrir();
      }
    });

    document.addEventListener("click", function (e) {
      if (!item.contains(e.target)) cerrar();
    });
  });
}

activarMenuDesplegable();

/* - Slider de imagenes */
function activarSlider() {
  const slider = document.querySelector(".slider");

  if (!slider) return;

  const pista = slider.querySelector(".slider-pista");
  const slides = slider.querySelectorAll(".slide");
  const puntos = slider.querySelectorAll(".punto");

  let actual = 0;
  let temporizador = null;

  function mostrar(indice) {
    actual = (indice + slides.length) % slides.length;
    pista.style.transform = "translateX(-" + (actual * 100) + "%)";

    puntos.forEach(function (punto, i) {
      punto.classList.toggle("activo", i === actual);
      if (i === actual) {
        punto.setAttribute("aria-current", "true");
      } else {
        punto.removeAttribute("aria-current");
      }
    });

    slides.forEach(function (slide, i) {
      slide.setAttribute("aria-hidden", i === actual ? "false" : "true");
    });
  }

  function siguiente() {
    mostrar(actual + 1);
  }

  function iniciar() {
    if (temporizador === null) {
      temporizador = setInterval(siguiente, 4000);
    }
  }

  function detener() {
    clearInterval(temporizador);
    temporizador = null;
  }

  function reanudar() {
  const encima = slider.matches(":hover");
  const conFoco = slider.contains(document.activeElement);
  if (!encima && !conFoco) iniciar();
}
  puntos.forEach(function (punto, i) {
    punto.addEventListener("click", function () {
      mostrar(i);
    });
  });

  slider.addEventListener("mouseenter", detener);
  slider.addEventListener("mouseleave", reanudar);
  slider.addEventListener("focusin", detener);
  slider.addEventListener("focusout", reanudar);

  mostrar(0);
  iniciar();
}

activarSlider();
mostrarSaludo();