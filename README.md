# Rahul Sherikar — Developer Portfolio

Personal portfolio website built with React.js, Vite, Tailwind CSS, Framer Motion, Lucide React, and EmailJS.

## Running Locally

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Contact Form (EmailJS) Setup

The contact form includes client-side validation and an email-client (`mailto:`) fallback when EmailJS is not configured. To enable direct email delivery:

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Create a service, email template, and public key at [EmailJS](https://www.emailjs.com/).
3. Set the following variables in `.env`:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

## Deployment

### Netlify
1. Push this repository to GitHub.
2. Create a new site from Git in Netlify with build command `npm run build` and publish directory `dist`.
3. Add your `VITE_EMAILJS_*` environment variables in Site Settings if using EmailJS.

### Vercel
1. Import the GitHub repository in Vercel (Vite preset is auto-detected).
2. Add your `VITE_EMAILJS_*` environment variables in Project Settings.
3. Deploy.
