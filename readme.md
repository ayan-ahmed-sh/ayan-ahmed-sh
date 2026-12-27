# Portfolio Website

A professional, minimal portfolio built with plain HTML, CSS, and vanilla JavaScript.  
No frameworks. No build step. Open `index.html` and it works.

---

## File Structure

```
portfolio/
├── index.html          ← Main HTML shell (semantic, SEO-friendly)
├── css/
│   └── styles.css      ← All styles (theme tokens, layout, animations)
├── js/
│   ├── data.js         ← ✏️  ALL YOUR CONTENT LIVES HERE
│   └── main.js         ← Rendering engine & interactions
├── assets/             ← Add your images here
│   └── avatar.jpg      ← Your profile photo (optional)
└── README.md
```

---

## ✏️ How to Edit Content

**Open `js/data.js`** — everything is in one place:

| Section | What to change |
|---|---|
| `personal` | Name, title, tagline, email, location, resume URL |
| `social` | GitHub, LinkedIn, Twitter, Dribbble URLs |
| `about` | Bio paragraphs, stats (years, projects, clients) |
| `skills` | Skill categories and items |
| `projects` | Title, description, tags, links, category, featured flag |
| `projectFilters` | Filter button labels/values |
| `timeline` | Work experience and education entries |
| `contact` | Section heading and sub-text |

### Add Your Photo

1. Drop your photo into the `assets/` folder as `avatar.jpg`
2. In `data.js`, set: `avatar: "assets/avatar.jpg"`
3. In `main.js`, find `renderAbout()` and replace the `.avatar-initials` div with:
   ```html
   <img src="${personal.avatar}" alt="${personal.name}" style="width:100%;height:100%;object-fit:cover;">
   ```

---

## 🚀 Deploy to GitHub Pages

1. Push this folder to a GitHub repo
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)` folder
4. Your site will be live at `https://yourusername.github.io/repo-name`

### Other Free Hosts

| Host | How |
|---|---|
| **Netlify** | Drag the folder to [app.netlify.com/drop](https://app.netlify.com/drop) |
| **Vercel** | `npx vercel` in this folder |
| **Cloudflare Pages** | Connect GitHub repo in the dashboard |

---

## 🎨 Customising the Theme

Edit CSS variables at the top of `css/styles.css`:

```css
:root {
  --accent: #c8602a;   /* Change the orange accent colour */
  --bg:     #f5f2ed;   /* Light mode background */
  ...
}
[data-theme="dark"] {
  --accent: #e07840;   /* Dark mode accent */
  ...
}
```

Change fonts by swapping the Google Fonts import URL and the `--font-display` / `--font-body` variables.

---

## 📬 Making the Contact Form Work

The form currently shows a simulated success message. To receive real emails:

**Option A — Formspree (free):**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your endpoint URL
3. In `main.js`, replace the `await new Promise(...)` line with:
   ```js
   await fetch('https://formspree.io/f/YOUR_ID', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(Object.fromEntries(new FormData(form)))
   });
   ```

**Option B — Netlify Forms:**
Add `data-netlify="true"` to the `<form>` element after deploying to Netlify.

---

## ⚡ Performance Notes

- Zero JS frameworks, zero CSS frameworks
- Fonts loaded asynchronously via `<link rel="preconnect">`
- Scroll animations use `IntersectionObserver` (no scroll event listeners)
- Theme stored in `localStorage` — no FOUC
- Respects `prefers-reduced-motion` for accessibility
