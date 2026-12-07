# Shubham Jain — Portfolio Website

A complete, responsive, asset-ready one-page portfolio website for **Shubham Jain** (Radio Jockey, VJ, Anchor, Content Creator, Writer, Actor), built with **React**, **TypeScript**, and **Vite**.

## 1. Getting Started in VS Code

1. Open the `shubham-jain-portfolio` folder in VS Code.
2. Install dependencies:

```bash
npm install
```

3. Start the local development server:

```bash
npm run dev
```

4. Other useful scripts:

```bash
npm run typecheck   # Run TypeScript type checking
npm run build       # Typecheck and create production build in dist/
npm run preview     # Preview the production build locally
```

---

## 2. Project Structure & `public/` Folder Paths

All local media assets are placed inside `public/` and referenced in `src/data/portfolio.ts` using **root-relative paths** (starting with `/`).

```text
shubham-jain-portfolio/
├── public/
│   ├── images/              # Profile photo -> /images/profile.jpg
│   ├── videos/
│   │   ├── youtube/         # Optional local YouTube backups
│   │   ├── brands/          # Brand videos -> /videos/brands/brand-video-01.mp4
│   │   ├── instagram/       # Instagram video -> /videos/instagram/instagram-video-01.mp4
│   │   └── radio/           # Radio video clips -> /videos/radio/clip-01.mp4
│   ├── audio/
│   │   └── radio/           # Radio MP3 airchecks -> /audio/radio/show-01.mp3
│   ├── thumbnails/
│   │   ├── brands/          # Brand thumbnails -> /thumbnails/brands/brand-video-01.jpg
│   │   └── instagram/       # Instagram thumbnail -> /thumbnails/instagram/instagram-video-01.jpg
│   └── icons/               # Optional custom icons / favicon
└── src/
    ├── components/
    ├── data/
    │   └── portfolio.ts     # Central content & asset configuration file
    ├── App.tsx
    ├── main.tsx
    └── index.css
```

> **Note on Empty Folders:** Some file transfer tools or Git workflows do not preserve empty folders automatically. If any folder inside `public/` is missing after copying the project, recreate them in PowerShell:
>
> ```powershell
> mkdir public\images, public\videos\youtube, public\videos\brands, public\videos\instagram, public\videos\radio, public\audio\radio, public\thumbnails\brands, public\thumbnails\instagram, public\icons -Force
> ```

---

## 3. How to Add Your Assets (No Component Edits Required)

### A. Profile Photograph

1. Copy your portrait image into `public/images/profile.jpg`.
2. Ensure `profile.image` in `src/data/portfolio.ts` is set to `"/images/profile.jpg"` (already configured by default).
3. Refresh the site. Until the file exists, a designed monogram placeholder (`SJ`) displays automatically without any broken image icon.

---

### B. Example: Adding a Brand Video

1. Copy your video and optional thumbnail into `public/`:
   - `public/videos/brands/brand-video-01.mp4`
   - `public/thumbnails/brands/brand-video-01.jpg`
2. Open `src/data/portfolio.ts` and update the corresponding entry in `brandVideos`:

```ts
{
  id: "brand-01",
  brand: "Acme Audio",
  title: "Festive Campaign Launch Film",
  description: "Anchored and scripted a 60-second digital commercial.",
  src: "/videos/brands/brand-video-01.mp4",
  thumbnail: "/thumbnails/brands/brand-video-01.jpg",
  externalUrl: "https://example.com/campaign" // optional
}
```

3. Save the file. The card automatically updates with the brand label, thumbnail, play overlay, **Watch Video** button (opening a responsive HTML5 video modal), and optional external link.

---

### C. Example: Configuring the Instagram Video

1. Copy your vertical (9:16) Reel video and optional thumbnail into `public/`:
   - `public/videos/instagram/instagram-video-01.mp4`
   - `public/thumbnails/instagram/instagram-video-01.jpg`
2. Open `src/data/portfolio.ts` and update `instagramVideo`:

```ts
instagramVideo: {
  title: "Behind the Mic: Studio Session",
  src: "/videos/instagram/instagram-video-01.mp4",
  thumbnail: "/thumbnails/instagram/instagram-video-01.jpg",
  externalUrl: "https://www.instagram.com/reel/YOUR_REEL_ID/",
  description: "Quick behind-the-scenes look from the morning broadcast.",
},
```

3. Save the file. The vertical 9:16 card automatically enables inline playback and reveals the **View on Instagram** button.

---

### D. Example: Adding a Radio Recording (Audio or Video)

1. Copy your MP3 audio file or video clip into `public/`:
   - Audio: `public/audio/radio/radio-city-morning.mp3`
   - Video: `public/videos/radio/red-fm-studio-clip.mp4`
2. Open `src/data/portfolio.ts` and add entries to `radioAudio` or `radioVideos`:

```ts
radioAudio: [
  {
    id: "radio-audio-01",
    title: "Morning Drive Show Segment",
    station: "Radio City Rajasthan",
    language: "Hindi",
    src: "/audio/radio/radio-city-morning.mp3",
    description: "On-air caller interaction and storytelling segment.",
  },
],

radioVideos: [
  {
    id: "radio-video-01",
    title: "Studio Live Session",
    station: "RED FM Uttar Pradesh",
    language: "Hindi",
    src: "/videos/radio/red-fm-studio-clip.mp4",
    description: "In-studio broadcast highlight.",
  },
],
```

---

### E. Configuring Social Profile Links

Update `social` in `src/data/portfolio.ts`:

```ts
social: {
  instagramUrl: "https://www.instagram.com/your-handle/",
  linkedinUrl: "https://www.linkedin.com/in/your-handle/",
},
```

While empty, both buttons remain visibly disabled so there are no broken or invented links.

---

## 4. Configuring Contact Form Email Delivery

By default, `contact.formEndpoint` in `src/data/portfolio.ts` is `""`. The form validates required fields and email format, never fakes a "sent" confirmation when unconfigured, and offers an **Open Draft in Email App** fallback addressed to `Sjain5339@gmail.com`.

To enable real one-click submission from the website without exposing private API keys in frontend code:

### Option 1: Formspree (Recommended for Static Hosting)

1. Create a form at [https://formspree.io](https://formspree.io) linked to `Sjain5339@gmail.com`.
2. Copy your public Formspree endpoint (e.g., `https://formspree.io/f/yourFormId`).
3. Paste it into `src/data/portfolio.ts`:

```ts
contact: {
  heading: "Let's Create Something Together",
  phone: "7385110619",
  email: "Sjain5339@gmail.com",
  formEndpoint: "https://formspree.io/f/yourFormId",
  ...
}
```

### Option 2: Custom Server-Side Email Endpoint

If deploying with your own backend (Node/Express, Next.js API route, Cloudflare Worker, or Vercel Serverless Function):

1. Keep your SMTP password or email provider API key (Resend, SendGrid, Postmark, Nodemailer) strictly in **server-side environment variables** — never in `src/`.
2. Expose a `POST` JSON endpoint accepting `{ name, email, company, collaborationType, message }` and returning `200 OK` on success.
3. Set `contact.formEndpoint` in `src/data/portfolio.ts` to that endpoint URL.
"# Portfolio_Site_Shubham" 
