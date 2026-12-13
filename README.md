# IRONCORE Fitness

A premium, fully responsive one-page website for a fictional high-end gym, built as a frontend portfolio project.

## Tech stack
- HTML5, CSS3 (custom properties, Grid, Flexbox, `clip-path`, `backdrop-filter`)
- Vanilla JavaScript (ES6+, component functions that render from a data file)
- [GSAP 3](https://gsap.com/) + ScrollTrigger: hero intro, parallax, scroll reveals, counters
- [Lucide](https://lucide.dev/) icons
- Google Fonts: Anton (display) and Manrope (body)
- Unsplash photography, served at the right size for each slot

## Run it
1. Open the folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.
   (Opening `index.html` directly in a browser also works.)

You need an internet connection, because fonts, libraries and photos load from CDNs.

## Structure
```
ironcore-fitness/
├── index.html      # Page markup and section shells
├── netlify.toml    # Netlify deploy config (static, no build step)
├── css/style.css   # Design tokens, components, responsive rules
└── js/
    ├── data.js     # Content: programs, trainers, plans, gallery, reviews
    └── main.js     # Rendering, interactions, animations
```

## Features
- Animated preloader that waits for the hero image and fonts (never longer than 4 s)
- Sticky glass navigation that hides as you scroll down, highlights the active section and opens a full-screen mobile menu
- Hero with staggered headline reveal, parallax and animated counters
- Asymmetric program grid with hover reveals (always expanded on touch screens)
- Trainer cards that go from grayscale to colour, with glass social bars
- Pricing with a monthly/yearly toggle (prices animate), a highlighted plan, and selectable cards. "Join Membership" fills in the contact form for you.
- Bento-style gallery with a keyboard-accessible lightbox (Esc and the arrow keys)
- Testimonial slider using native scroll-snap, with buttons and arrow keys
- Contact form with live validation, a loading state and a success message
- Newsletter validation, a live "open now" status, and a back-to-top button with a scroll-progress ring
- Fallback images if a photo fails, full support for `prefers-reduced-motion`, and content that stays visible if GSAP doesn't load

## Deployment
Hosted on **Netlify** as a static site with continuous deployment from GitHub.

| Setting | Value |
|---|---|
| Build command | _none_ |
| Publish directory | `.` (repository root) |
| Environment variables | _none required_ |

Every push to `main` triggers a new production deploy automatically. Security and cache headers are defined in `netlify.toml`.

## Customising
- **Colours and fonts:** edit `:root` at the top of `css/style.css`.
- **Content:** edit the arrays in `js/data.js`. The cards update automatically.
- **Real form submissions:** replace the simulated `setTimeout` in `main.js` (look for "Simulated request") with Formspree, EmailJS or your own API.

> IRONCORE is a concept brand. All names, reviews and contact details are fictional.
