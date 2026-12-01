<div align="center">

# ⚡ ASE Club NMIT — About Page

### Re-search. Build. Innovate. One codebase at a time!

🌐 [Deployed Link](https://ase-about-page.vercel.app/) • 📘 [GitHub-Repo Link](https://github.com/moksh-k-ux/ASE-PROJECT-1.git)

A sleek, interactive About Us page for the **Advanced Software Engineering (ASE)** student club at **Nitte Meenakshi Institute of Technology (NMIT), Bengaluru**—featuring a dark-and-amber wireframe grid, floating glass pill navigation, and a cursor-tracking X-ray inversion lens.

</div>

---

## 📘 About the Project

**ASE Club NMIT — About Page** is a lightweight, zero-dependency, browser-based project crafted with pure **HTML**, **CSS**, and **JavaScript**. Designed around a futuristic dark-and-amber (`#FFB800`) aesthetic, it showcases the club's core philosophy, flagship events (Code Conspiracy, I-Solve, VibeCraft, and Recruitment drives), and domain teams in a fast, data-driven layout.

---

## ✨ Key Highlights

- **🔍 Enigma-Style Cursor X-Ray Lens:** A smooth `requestAnimationFrame` circular inversion lens (`mix-blend-mode: difference`) that tracks your cursor and inverts the giant slanted `ASE` display typography and wireframe grid underneath.
- **📐 Dual-Layer Amber Wireframe Grid:** Orthogonal and `-8deg` tilted blueprint grids (`#FFB800`) layered across a deep obsidian background (`#0A0A0B`).
- **💊 Floating Glass Pill Navbar:** Capsule-style navigation with backdrop blur, scroll progress bar, active amber pill indicator, and responsive mobile drawer.
- **🎴 Interactive Card Spotlights & 3D Tilt:** Pointer-tracked radial glow borders and subtle 3D perspective tilt across value cards, "Why Join" cards, and team domain cards.
- **🎪 Auto-Rotating Events Showcase & Lightbox:** Interactive tabbed event explorer (pauses on hover) with quick facts, automatic fallback posters, and a full-screen click-to-enlarge lightbox.
- **📊 Data-Driven Stats & Team Roster:** Automatically calculates total featured events, domains, and core members with scroll-triggered count-up animations.

---

## 🗂️ Project Structure

```text
├── about.html                  # Semantic page layout & sections
├── about.css                   # Dark/amber theme, wireframe grids, pill nav & animations
├── about.js                    # Events & team data store, DOM rendering, lens & tilt logic
└── images/
    ├── events/
    │   ├── code-conspiracy.png
    │   ├── i-solve.png
    │   ├── vibecraft.png
    │   └── recruitment.png
    └── team/
        └── <first-last>.jpg    # Auto-slugified member photos (falls back to initials)
