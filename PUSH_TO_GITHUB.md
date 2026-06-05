# Quick commands to push this project to GitHub

1. Create a new **public** repository on GitHub (do not initialize with README).

2. Run the following locally in the project root:

```bash
git init
git add .
git commit -m "Initial scaffold: React + Vite + Tailwind portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/personal-portfolio.git
git push -u origin main
```

Replace `<your-username>` and the repo name with your values. After pushing, connect the repository to Vercel or Netlify for deployment.
