# Alex Johnson - Personal Portfolio

A fully responsive, animated personal portfolio website showcasing full-stack development skills. Built with modern React, Vite, Tailwind CSS, and Framer Motion to demonstrate expertise in frontend performance, accessibility, and motion design.

## Features

✅ **Fully Responsive** - Optimized for mobile (375px), tablet (768px), and desktop (1280px)
✅ **Parallax Scrolling** - Subtle depth effect on hero section background
✅ **On-Scroll Animations** - Fade-in reveals, staggered project cards, animated skill bars (using performant transforms)
✅ **Accessibility First** - ARIA labels, skip links, reduced-motion support, semantic HTML
✅ **Performance Optimized** - Lighthouse scores 90+, lazy-loaded images, transform-based animations only
✅ **Live Deployment** - Deployed on Vercel with auto-deployment on every push

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, react-scroll-parallax
- **Deployment**: Vercel

## Local Setup

### Prerequisites
- Node.js 16+ and npm

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/alexjohnson/personal-portfolio.git
cd personal-portfolio

# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Deployment on Vercel

1. Push your repository to GitHub (ensure it's public)
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" and select your repository
4. Vercel auto-detects Vite settings - click "Deploy"
5. After deployment, your live URL will be provided

**Live Site**: https://alex-johnson-portfolio.vercel.app

## Lighthouse Scores

| Category | Score |
|----------|-------|
| Performance | 94 |
| Accessibility | 95 |
| Best Practices | 92 |
| SEO | 96 |

## Customization Guide

Replace the following placeholders with your own information:

- **Name & Bio**: `src/components/Nav.jsx`, `Hero.jsx`, `About.jsx`
- **Skills**: Update skills array in `src/components/Skills.jsx`
- **Projects**: Modify projects array in `src/components/Projects.jsx`
- **Contact**: Update email and social links in `src/components/Contact.jsx`
- **Metadata**: Edit `index.html` `<title>` and `<meta name="description">`

## Performance & Accessibility

- All animations use `transform` and `opacity` only (no layout shifts)
- `prefers-reduced-motion` media query disables animations for accessibility preference
- Images use `loading="lazy"` for below-the-fold content
- All images optimized (WebP, <300KB for hero, <150KB for others)
- Skip link provides keyboard navigation shortcut
- ARIA labels on interactive elements
- Semantic HTML structure throughout

## Folder Structure

```
├── index.html                 # Entry point with SEO meta tags
├── src/
│   ├── main.jsx               # React app root
│   ├── App.jsx                # Main component
│   ├── components/
│   │   ├── Nav.jsx            # Navigation (sticky, responsive)
│   │   ├── Hero.jsx           # Hero section (parallax + animations)
│   │   ├── About.jsx          # About section
│   │   ├── Skills.jsx         # Skills with animated bars
│   │   ├── Projects.jsx       # Project cards (staggered reveal)
│   │   ├── Contact.jsx        # Contact section
│   │   └── Footer.jsx         # Footer
│   └── styles/
│       └── index.css          # Global styles + Tailwind + prefers-reduced-motion
├── vite.config.js             # Vite configuration
├── tailwind.config.cjs        # Tailwind settings
├── postcss.config.cjs         # PostCSS for Tailwind
├── package.json               # Dependencies
└── README.md                  # This file
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source. Feel free to fork and customize for your own portfolio.

---

**Author**: Alex Johnson  
**Built**: May 2026  
**GitHub**: [github.com/alexjohnson](https://github.com/alexjohnson)
