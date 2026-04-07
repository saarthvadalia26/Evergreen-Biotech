# 🌿 Evergreen Biotech

Modern, responsive website for **Evergreen Biotech** — showcasing sustainable biotechnology solutions across healthcare, agriculture, industry, and environmental conservation.

**🔗 Live site:** [saarthvadalia26.github.io/Evergreen-Biotech](https://saarthvadalia26.github.io/Evergreen-Biotech/)

---

## ✨ Features

- **Multi-page layout** — Home, About, Services, Research, Sustainability, Contact, Privacy, Terms
- **Fully responsive** — works on mobile, tablet, and desktop
- **Smooth UX** — animated nav, scroll-reveal sections, hamburger menu, back-to-top button
- **Reusable partials** — single source of truth for nav and footer, loaded via `fetch()`
- **Working contact form** — AJAX submission via [Formspree](https://formspree.io)
- **Accessible** — keyboard-navigable menu, ARIA labels, `prefers-reduced-motion` support
- **SEO-ready** — meta descriptions and Open Graph tags on every page

---

## 🛠 Tech Stack

- **HTML5** — semantic markup
- **CSS3** — Grid, Flexbox, custom animations, backdrop filters
- **Vanilla JavaScript** — no frameworks, no build step
- **Font Awesome** — icons (CDN)
- **Formspree** — contact form backend

---

## 📁 Project Structure

```
Evergreen-Biotech/
├── index.html
├── about.html
├── services.html
├── research.html
├── sustainability.html
├── contact.html
├── privacy.html
├── terms.html
├── partials/
│   ├── nav.html        # shared navigation
│   └── footer.html     # shared footer
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── favicon.jpg
```

---

## 🚀 Run Locally

Because the site loads `nav.html` and `footer.html` via `fetch()`, you need to serve it over HTTP — opening `index.html` directly won't work.

**Option 1 — Python (built into most systems):**
```bash
cd Evergreen-Biotech
python -m http.server 8000
```
Then open http://localhost:8000

**Option 2 — VS Code Live Server extension:**
Right-click `index.html` → **"Open with Live Server"**

**Option 3 — Node:**
```bash
npx serve
```

---

## 📬 Contact

📍 Gandhinagar, Gujarat, India
📞 +91 95740 96334
✉️ info@evergreenbiotech.in

---

## 📄 License

© 2026 Evergreen Biotech. All rights reserved.
