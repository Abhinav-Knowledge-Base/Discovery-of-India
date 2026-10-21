# Discovery of India — Interactive Web Platform

The official publication-grade static website for **Discovery of India**, compiling all 216 documentary episodes across 18 seasons into a zero-latency, responsive web reading experience.

---

## 🌐 Live Deployment

* **Live Site:** [https://abhinav-knowledge-base.github.io/Discovery-of-India/](https://abhinav-knowledge-base.github.io/Discovery-of-India/)
* **Featured Episode (The Edicts Speak):** [https://abhinav-knowledge-base.github.io/Discovery-of-India/episodes/season-05/ep-55-the-edicts-speak/](https://abhinav-knowledge-base.github.io/Discovery-of-India/episodes/season-05/ep-55-the-edicts-speak/)
* **Viewing Paths & 18-Episode Sampler:** [https://abhinav-knowledge-base.github.io/Discovery-of-India/paths/](https://abhinav-knowledge-base.github.io/Discovery-of-India/paths/)
* **Timeline & Historical Map:** [https://abhinav-knowledge-base.github.io/Discovery-of-India/timeline/](https://abhinav-knowledge-base.github.io/Discovery-of-India/timeline/)
* **Archival Index:** [https://abhinav-knowledge-base.github.io/Discovery-of-India/archive/](https://abhinav-knowledge-base.github.io/Discovery-of-India/archive/)

---

## 🚀 Key Features

1. **All 216 Canonical Episodes Dynamic Generation:**
   - Automatically parses all 216 markdown chapters from the root repository into styled reading pages.
   - Live scroll-progress reading bar, sticky Table of Contents, subcontinental logline badges, and baton navigation.
2. **Instant Client-Side Search:**
   - Press <kbd>Ctrl</kbd> + <kbd>K</kbd> anywhere on the site to search all 216 episodes instantly.
3. **Curated 18-Episode Sampler:**
   - One episode per season chosen for methodology and evidence as much as coverage.
4. **Timeline & Spatial Coordinates:**
   - Synchronizes regional histories across Gandhara, Bengal, Tamilakam, Kashmir, and Maharashtra without centralizing Delhi.
5. **Zero Hosting Cost:**
   - 100% static compilation deployed to GitHub Pages via automated GitHub Actions workflow (`.github/workflows/deploy.yml`).

---

## 🛠️ Technology Stack

- **Framework:** [Astro](https://astro.build/) (Static Site Generation)
- **Styling:** Bespoke Vanilla CSS (Temple Granite, Midnight Indigo, and Royal Saffron design system, responsive layout, custom typography)
- **Deployment:** GitHub Actions $\rightarrow$ GitHub Pages

---

## 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production (outputs to ./dist)
npm run build

# 4. Preview production build locally
npm run preview
```
