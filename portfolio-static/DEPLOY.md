# Deploy: Vercel + Namecheap HTTPS

Static one-page portfolio (generated from site-src/, see the end of this file).
Root Directory on Vercel = portfolio-static

1. Push whole repo to GitHub (existing repo srinivasan-portfolio is fine)
2. vercel.com → Add New → Project → Import srinivasan-portfolio
   - Framework Preset: Other
   - Root Directory: portfolio-static   ← IMPORTANT
   - Build/Output/Install commands: empty
3. Deploy → test *.vercel.app URL
4. Settings → Domains → add srinivasand.com + www.srinivasand.com
5. Namecheap → Advanced DNS: delete old Azure records, add
   A     @    76.76.21.21
   CNAME www  cname.vercel-dns.com
6. HTTPS automatic (Let's Encrypt). Verify: https://srinivasand.com

The site is one page, index.html, generated from site-src/ (repo root):
- Edit text, projects, experience or CV links in site-src/content.mjs
  (t('English', 'Français') holds both languages).
- Run:  node site-src/build.mjs   (Node 18+, no packages needed)
- Styles: css/main.css · Behaviour: js/main.js
- Old URLs /about, /experience, /projects redirect to sections (vercel.json).
