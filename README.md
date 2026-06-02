# Estudio Contable Ontivero — Landing Page

Sitio estático profesional (HTML + CSS + JS puro, sin frameworks ni build step).
Listo para subir a **Vercel**, **GitHub Pages** o **hosting tradicional**.

## Estructura
```
ontivero-contador/
├── index.html      ← estructura y SEO
├── style.css       ← estilos (paleta de la marca)
├── script.js       ← interacciones, animaciones, formulario
└── img/
    ├── logo.png     ← LOGO (reemplazar por el oficial)
    └── favicon.png  ← ícono de pestaña
```

## 👉 Reemplazar el logo
1. Guardá el logo oficial como **`img/logo.png`** (mismo nombre, formato PNG con fondo transparente recomendado).
2. Opcional: reemplazá también `img/favicon.png` (cuadrado, 64×64 o 128×128).

> El logo se usa en: header, hero, sección "Nosotros" y footer. No hay que tocar el código: solo reemplazar el archivo. El que está ahora es un placeholder.

## 👉 Conectar el formulario (elegí una opción)
El formulario hoy **valida** y, si está todo OK, **abre WhatsApp** con los datos prearmados. Para recibir también por email:

- **Formspree:** en `index.html`, al `<form id="contactForm">` agregá
  `action="https://formspree.io/f/TU_ID" method="POST"` y en `script.js` borrá la línea `e.preventDefault();`.
- **Netlify Forms:** agregá `name="contacto" data-netlify="true"` al `<form>` (Netlify lo detecta al desplegar).
- **EmailJS:** incluí el SDK y usá `emailjs.sendForm()` dentro del listener.

Las instrucciones detalladas están comentadas dentro de `script.js`.

## Datos del negocio (dónde editarlos)
- **WhatsApp:** número `5491158809679` (en `index.html` y en la constante `WHATSAPP_NUMBER` de `script.js`).
- **Instagram:** `https://www.instagram.com/estudioontivero`.
- **Dirección / Mapa:** Gral. Las Heras 464, Ituzaingó (iframe de Google Maps en la sección Mapa).
- **Testimonios:** editá texto, nombre y rubro en el bloque `#testimonios` de `index.html`.

## Probar localmente
```powershell
python -m http.server 5500 --directory ontivero-contador
```
Luego abrí http://localhost:5500

## SEO incluido
- Meta title, description y keywords.
- Open Graph + Twitter Card.
- Schema.org `AccountingService` (LocalBusiness) con dirección, horarios y redes.
- Favicon, idioma `es`, canonical, mobile-first y diseño responsive.
