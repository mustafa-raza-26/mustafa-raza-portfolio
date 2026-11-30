# Mustafa Raza – Portfolio (React + Vite + Tailwind + Firebase + Cloudinary)

## 1. Install & run
```bash
npm install
cp .env.example .env     # fill in the values below
npm run dev
```

## 2. Firebase
1. Create a project → add a **Web app** → copy the config into `.env`.
2. **Authentication → Sign-in method → Email/Password → enable.** Then add ONE user (your admin email + password) under *Authentication → Users*. Do not build a sign-up page.
3. **Firestore Database → create** (production mode).
4. Open `firestore.rules`, replace `YOUR_ADMIN_EMAIL@example.com` with your admin email, and paste the rules into *Firestore → Rules → Publish*.
5. First time you load the site, Firestore may ask for composite indexes only if you add extra filters – the current queries need none.

## 3. Cloudinary
Settings → Upload → **Add upload preset** → Signing mode: **Unsigned**. Put your cloud name and preset name in `.env`.

## 4. Edit your details
`src/config.js` → WhatsApp number (e.g. `923001234567`), email, social links.
`index.html` + `public/robots.txt` + `public/sitemap.xml` → replace `YOUR-DOMAIN.com` and social URLs.

## 5. Deploy (Vercel or Netlify)
Add the same `VITE_*` variables in the host's Environment Variables. SPA rewrites are already included (`vercel.json`, `public/_redirects`). Admin lives at `/admin`.

## 6. Getting "Mustafa Raza" to show on top of Google/Bing/Edge/Opera/Firefox
Meta tags, Open Graph and JSON-LD are already in `index.html`, but no one can guarantee a #1 rank. What actually moves you up:
- Use a custom domain (e.g. `mustafaraza.dev`) and put it in every `YOUR-DOMAIN.com` spot.
- Verify the site in **Google Search Console** and **Bing Webmaster Tools** (Edge/Opera/Firefox mostly use Google/Bing/DuckDuckGo results), submit `sitemap.xml`, and request indexing.
- Link to the site from your GitHub, LinkedIn, YouTube, Instagram and Facebook profiles with the name "Mustafa Raza".
- Add `public/og-image.png` (1200×630).
