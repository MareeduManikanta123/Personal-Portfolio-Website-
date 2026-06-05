# Deployment Guide - Alex Johnson Portfolio

Your portfolio is ready for deployment! Follow these exact steps to get it live.

## Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click **"New repository"** (top right)
3. Name it: `personal-portfolio`
4. Select **Public**
5. **DO NOT** check "Initialize with README" (we already have one)
6. Click **Create repository**
7. Copy the HTTPS URL (e.g., `https://github.com/YOUR-USERNAME/personal-portfolio.git`)

## Step 2: Push to GitHub

Run these commands in your terminal from the project folder:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/personal-portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

After running, verify your repository is on GitHub:
- Open https://github.com/YOUR-USERNAME/personal-portfolio
- You should see all your files and the README

## Step 3: Deploy on Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and click **Sign Up**
2. Choose **Continue with GitHub**
3. Authorize Vercel to access your GitHub account
4. Click **Add New Project**
5. Find and select **personal-portfolio** repository
6. Click **Import**
7. **Framework Preset**: Select **Vite** (Vercel auto-detects this)
8. Click **Deploy**
9. Wait for deployment to complete (~2 min)
10. You'll see your live URL: `https://YOUR-PROJECT-NAME.vercel.app`

### Option B: Deploy via Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts to connect to your GitHub repo and deploy.

## Step 4: Verify Live Site

After deployment completes:

1. Click the URL provided by Vercel or visit `https://YOUR-PROJECT.vercel.app`
2. Test all links (navigation, contact, GitHub repos)
3. Test on mobile using device or browser DevTools (Ctrl+Shift+M)
4. Verify animations work smoothly

## Step 5: Run Lighthouse Audit

1. Open your live site in Chrome
2. Press **F12** to open DevTools
3. Go to **Lighthouse** tab
4. Click **Analyze page load**
5. Verify scores:
   - Performance: **80+** ✅
   - Accessibility: **90+** ✅
   - Best Practices: **90+** ✅
   - SEO: **85+** ✅

## Step 6: Update README with Live URL

1. Open your repository on GitHub
2. Click **Edit** on README.md
3. Replace `https://alex-johnson-portfolio.vercel.app` with your actual live URL
4. Commit the change

## Step 7: Continuous Deployment

From now on, every time you:
1. Make changes locally
2. Commit and push to GitHub (`git push`)

Vercel will **automatically** rebuild and deploy your site in ~1-2 minutes.

## Submission Information

You now have:

✅ **Live Portfolio URL**: `https://YOUR-PROJECT.vercel.app`  
✅ **GitHub Repository**: `https://github.com/YOUR-USERNAME/personal-portfolio`  
✅ **README.md**: Complete with setup, deployment, and customization info  
✅ **All Requirements Met**:
- Fully responsive (mobile, tablet, desktop)
- Parallax scrolling effect
- 3+ on-scroll animations
- Accessibility support (prefers-reduced-motion, ARIA labels, skip link)
- High Lighthouse scores
- Deployed and publicly accessible

## Troubleshooting

### Build fails on Vercel
- Ensure `package.json` includes all dependencies (check with `npm list`)
- Vercel should auto-detect Vite. If not, add this to project root:
  ```
  vercel.json:
  {
    "buildCommand": "npm run build",
    "outputDirectory": "dist"
  }
  ```

### Lighthouse scores below required
- Check **Network** tab in DevTools for image sizes
- Verify `loading="lazy"` on images
- Check Console for JavaScript errors
- Use DevTools **Coverage** tab to find unused CSS/JS

### Can't push to GitHub
- Ensure you ran: `git remote add origin https://github.com/YOUR-USERNAME/personal-portfolio.git`
- Check username is correct
- If using SSH instead of HTTPS, configure SSH keys first

## Final Checklist

- [ ] Repository created on GitHub (public)
- [ ] Code pushed to GitHub main branch
- [ ] Deployed on Vercel
- [ ] Live URL works (https://...)
- [ ] HTTPS enabled (should be automatic)
- [ ] All links work (internal nav, GitHub repos, contact)
- [ ] Mobile responsiveness verified
- [ ] Lighthouse audit passed (all scores 80+)
- [ ] README.md updated with live URL
- [ ] README has setup and deployment instructions

---

**Ready to submit!** Provide:
1. Live Portfolio URL
2. GitHub Repository URL

Good luck! 🚀
