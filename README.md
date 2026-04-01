# 🎵 Sidhanshi Music

A warm, personal music player app built with Next.js 14, Tailwind v4, and the YouTube IFrame API.

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Add your YouTube Data API key
# Open: src/components/player/YouTubeEmbed.tsx
# Find:  const YT_API_KEY = "YOUR_YOUTUBE_API_KEY_HERE"
# Replace with your actual key from Google Cloud Console

# 3. Update song YouTube IDs
# Open: src/data/playlists.ts
# Replace each track's `id` field with a real YouTube video ID
# e.g.  id: "Umqb9KENgmk"  (the part after ?v= in the URL)

# 4. Run the dev server
npm run dev
```

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx          ← Root layout, providers, fonts
│   ├── page.tsx            ← Home page (all views here for now)
│   └── globals.css         ← All styles
│
├── components/
│   ├── player/
│   │   ├── YouTubeEmbed.tsx  ← Hidden YT player
│   │   ├── PlayerBar.tsx     ← Bottom sticky controls
│   │   └── QueueDrawer.tsx   ← Slide-in queue panel
│   ├── playlist/
│   │   ├── PlaylistCard.tsx  ← Grid card
│   │   └── PlaylistDetail.tsx← Track list view
│   ├── track/
│   │   └── TrackItem.tsx     ← Single song row
│   └── ui/
│       └── slider.tsx        ← shadcn Slider
│
├── context/
│   └── PlayerContext.tsx   ← All player state + controls
│
├── data/
│   └── playlists.ts        ← Your song data (edit this!)
│
├── lib/
│   └── utils.ts            ← cn() helper
│
└── types/
    └── index.ts            ← TypeScript interfaces
```

---

## How to Add Songs

Edit `src/data/playlists.ts`. Each track needs:

```ts
{
  id: "YOUTUBE_VIDEO_ID",   // e.g. "dQw4w9WgXcQ"
  title: "Song Name",
  artist: "Artist Name",
  thumbnail: `https://img.youtube.com/vi/YOUTUBE_VIDEO_ID/mqdefault.jpg`,
  duration: "3:45",         // optional display string
}
```

---

Made with ♡ for Sidhanshi
