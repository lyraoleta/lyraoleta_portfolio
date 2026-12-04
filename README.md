# Lyra Oleta — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS

```bash
npm install
npm run dev     # http://localhost:3000
npm run typecheck
npm run build
```

## Updating content
- Text and links: `data/portfolio.ts`
- Photo: replace `public/lyra-oleta.jpg`
- Work thumbnails: add an image to `public/work/`, then set `image: "/work/name.jpg"` on the project
- Social profiles: edit `links.social`
- Booking link: set `links.booking`, and update the "How do we start?" FAQ answer
- Testimonials: replace the placeholders with real, permitted quotes and remove `placeholder`

## Deploy on Vercel
1. Sign in at vercel.com with GitHub.
2. Add New → Project, then import `lyraoleta_portfolio`.
3. Keep the detected Next.js settings and click Deploy.
