# Rahul's Portfolio Website

A modern, premium portfolio website for a freelance web developer based in Lucknow, UP.

## Features

- 🎨 Dark theme with electric blue/purple gradients
- ✨ Smooth scroll animations with Framer Motion
- 💎 Glassmorphism UI cards
- 📱 Mobile-first responsive design
- ⚡ Built with React + Vite + Tailwind CSS
- 🚀 Deploy-ready for GitHub Pages or Vercel

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will auto-detect Vite and deploy

### Deploy to GitHub Pages

1. Update `vite.config.js` base to your repo name: `base: '/your-repo-name/'`
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Run: `npm run deploy`

## Customization

### Update WhatsApp Number

Edit `src/components/WhatsAppButton.jsx` and replace `91XXXXXXXXXX` with your actual WhatsApp number.

### Update Email

Edit `src/components/Contact.jsx` and replace `rahul@example.com` with your actual email.

### Add Real Project Links

Edit `src/components/Portfolio.jsx` and add actual project URLs to the "View Site" buttons.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Modern ES6+ JavaScript

## License

MIT
