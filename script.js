/* ====================================================
   ESTUDIO CONTABLE ONTIVERO — script.js
   ==================================================== */
(function () {
  "use strict";

  /* ---------- Año dinámico en footer ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header con sombra al hacer scroll ---------- */
  var header = document.getElementById("header");
  function onScroll() {
    if (window.scrollY > 20) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menú móvil ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* ---------- Scroll suave (refuerzo para navegadores sin soporte CSS) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = this.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  /* ---------- Animaciones al entrar en viewport ---------- */
  var animated = document.querySelectorAll("[data-animate]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    animated.forEach(function (el) { io.observe(el); });
  } else {
    animated.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ====================================================
     FORMULARIO DE CONTACTO
     ----------------------------------------------------
     Por ahora NO envía a ningún backend: valida y, como
     fallback, abre WhatsApp con el mensaje prearmado.

     👉 PARA CONECTARLO LUEGO (elegí UNA opción):

     A) FORMSPREE — agregar al <form> en index.html:
          action="https://formspree.io/f/TU_ID"  method="POST"
        y BORRAR el preventDefault de abajo (dejar el submit nativo).

     B) NETLIFY FORMS — agregar al <form>:
          name="contacto" data-netlify="true"
        (Netlify lo detecta solo al desplegar).

     C) EMAILJS — incluir el SDK y usar emailjs.sendForm()
        dentro del listener (reemplazando el bloque WhatsApp).
     ==================================================== */
  var WHATSAPP_NUMBER = "5491158809679"; // 👈 número del estudio (sin + ni espacios)
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");

  function setError(field, on) {
    field.closest(".form__field").classList.toggle("is-error", on);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // 👈 quitar si usás Formspree/Netlify nativo

      var nombre = form.nombre;
      var email = form.email;
      var mensaje = form.mensaje;
      var ok = true;

      [nombre, email, mensaje].forEach(function (f) {
        var empty = !f.value.trim();
        setError(f, empty);
        if (empty) ok = false;
      });

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk) { setError(email, true); ok = false; }

      if (!ok) {
        note.textContent = "Por favor completá los campos obligatorios correctamente.";
        note.className = "form__note is-bad";
        return;
      }

      // Fallback sin backend: abrir WhatsApp con el mensaje armado
      var texto =
        "Hola Estudio Ontivero, quiero solicitar asesoramiento.%0A%0A" +
        "*Nombre:* " + encodeURIComponent(form.nombre.value) + "%0A" +
        "*Empresa:* " + encodeURIComponent(form.empresa.value || "-") + "%0A" +
        "*Email:* " + encodeURIComponent(form.email.value) + "%0A" +
        "*Teléfono:* " + encodeURIComponent(form.telefono.value || "-") + "%0A" +
        "*Mensaje:* " + encodeURIComponent(form.mensaje.value);

      window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + texto, "_blank");

      note.textContent = "¡Gracias! Te estamos redirigiendo a WhatsApp para enviar tu consulta.";
      note.className = "form__note is-ok";
      form.reset();
    });
  }
})();
