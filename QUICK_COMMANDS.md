# Quick Commands - Copy & Paste

## Local Development

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # Production build
npm run preview      # Preview production build locally
```

## GitHub Setup (One-time)

Replace `YOUR-USERNAME` and `REPO-NAME` with your values:

```bash
# View git status
git status

# Push to GitHub
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/personal-portfolio.git
git push -u origin main

# View remote
git remote -v

# After making changes locally
git add .
git commit -m "Update portfolio content"
git push origin main
```

## Vercel Deployment

### Via CLI:
```bash
npm install -g vercel
cd "m:\GPP_work\GPP\Personal Portfolio Website with Modern UI and Animations____"
vercel
```

### Via Dashboard:
1. Go to vercel.com
2. Sign up with GitHub
3. Select repository
4. Click Deploy
5. Done! Live URL provided

## Lighthouse Audit

1. Open live site in Chrome
2. Press F12 → Lighthouse tab
3. Click "Analyze page load"
4. Target scores: 80+ all categories

## Files to Know

```
src/components/
  ├── Nav.jsx              ← Update name/links
  ├── Hero.jsx             ← Update title/bio
  ├── About.jsx            ← Update about text/image
  ├── Skills.jsx           ← Update skill list
  ├── Projects.jsx         ← Update projects + repos
  └── Contact.jsx          ← Update email/socials

index.html                ← Update <title> and <meta>
src/styles/index.css      ← Global styles (includes prefers-reduced-motion)
README.md                 ← Update with live URL after deployment
```

## Final Verification

- [ ] `npm run build` succeeds
- [ ] Live site loads (https://your-site.vercel.app)
- [ ] Mobile responsive (use DevTools Ctrl+Shift+M)
- [ ] All links work
- [ ] Lighthouse: 80+ Performance, 90+ Accessibility, 90+ Best Practices, 85+ SEO
- [ ] Console has no errors
- [ ] Animations smooth (check Rendering tab if janky)
