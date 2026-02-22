# Portfolio — Mahmudul Hasan

A sleek, dark-themed developer portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## ✨ Features

- **Dark editorial aesthetic** — Cormorant Garamond display font, DM Mono for code, Outfit for body text
- **Animated hero** with typewriter role cycler
- **Sticky navigation** with scroll transparency effect
- **Projects showcase** with hover interactions and color accents
- **Skills section** with animated progress bars
- **Contact form** with client-side validation
- **Fully responsive** across all screen sizes
- **Noise texture overlay** for depth
- **Custom scrollbar** styling

## 🗂 Structure

```
portfolio/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main page (assembles sections)
│   └── globals.css      # Global styles, custom fonts, animations
├── components/
│   ├── Navbar.tsx       # Sticky nav with mobile hamburger
│   ├── Hero.tsx         # Hero with typewriter effect
│   ├── About.tsx        # About section with stats
│   ├── Work.tsx         # Projects list with hover effects
│   ├── Skills.tsx       # Skill bars + tool tags
│   ├── Contact.tsx      # Contact form
│   └── Footer.tsx       # Footer
├── tailwind.config.ts   # Custom colors, fonts, animations
└── package.json
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 🎨 Customization

### Personal Info
Edit these files to add your info:
- `components/Hero.tsx` — Name, roles, tagline
- `components/About.tsx` — Bio, stats, social links
- `components/Work.tsx` — Projects array
- `components/Skills.tsx` — Skill groups and levels
- `components/Contact.tsx` — Contact details
- `app/layout.tsx` — Page title and meta description

### Colors
Edit `tailwind.config.ts` and `app/globals.css` to change the color palette.

### Font
Change Google Fonts imports in `app/globals.css` to use different typefaces.

## 📦 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts** (Cormorant Garamond, DM Mono, Outfit)

## 📝 Adding a Real Contact Form

Replace the form handler in `Contact.tsx` with a service like:
- **Resend** — `npm install resend`
- **EmailJS** — Client-side email
- **Formspree** — No-backend form service
- **Next.js API Route** — Custom `/api/contact` endpoint
