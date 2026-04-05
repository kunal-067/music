// ─────────────────────────────────────────────
//  Static seed data — playlists & songs
//  Replace YouTube IDs with actual video IDs
//  Thumbnail format: https://img.youtube.com/vi/{ID}/mqdefault.jpg
// ─────────────────────────────────────────────

import { Playlist } from "@/types";

export const playlists: Playlist[] = [
  {
    id: "romantic-hindi",
    name: "Dil Ki Baatein",
    description: "Soft romantic Hindi songs for quiet evenings",
    coverEmoji: "🌹",
    tracks: [
      {
        id: "Umqb9KENgmk",
        title: "Tum Hi Ho",
        artist: "Arijit Singh",
        thumbnail: "https://img.youtube.com/vi/Umqb9KENgmk/mqdefault.jpg",
        duration: "4:22",
      },
      {
        id: "zlt38OOqwDc",
        title: "Raabta",
        artist: "Arijit Singh",
        thumbnail: "https://img.youtube.com/vi/KAV_OhFMVmc/mqdefault.jpg",
        duration: "4:10",
      },
      {
        id: "Qdz5n1Xe5Qo",
        title: "Tera Ban Jaunga",
        artist: "Akhil Sachdeva, Tulsi Kumar",
        thumbnail: "https://img.youtube.com/vi/1Sj9lGHMGng/mqdefault.jpg",
        duration: "3:52",
      },
      {
        id: "BddP6PYo2gs",
        title: "Kesariya",
        artist: "Arijit Singh",
        thumbnail: "https://img.youtube.com/vi/BddP6PYo2gs/mqdefault.jpg",
        duration: "4:34",
      },
      {
        id: "ODu7OyAqK-Q",
        title: "Pehla Nasha",
        artist: "Udit Narayan, Sadhana Sargam",
        thumbnail: "https://img.youtube.com/vi/V_gQdBR1cXM/mqdefault.jpg",
        duration: "5:14",
      },
    ],
  },
  {
    id: "bollywood-beats",
    name: "Bollywood Beats",
    description: "Feel-good Bollywood hits to brighten your day",
    coverEmoji: "✨",
    tracks: [
      {
        id: "chaiyya-chaiyya",
        title: "Chaiyya Chaiyya",
        artist: "Sukhwinder Singh",
        thumbnail: "https://img.youtube.com/vi/5yYJMoJlMB8/mqdefault.jpg",
        duration: "6:51",
      },
      {
        id: "badtameez-dil",
        title: "Badtameez Dil",
        artist: "Benny Dayal",
        thumbnail: "https://img.youtube.com/vi/II2EO3Nw4m0/mqdefault.jpg",
        duration: "3:42",
      },
      {
        id: "london-thumakda",
        title: "London Thumakda",
        artist: "Labh Janjua, Sonu Kakkar",
        thumbnail: "https://img.youtube.com/vi/gadgNQaFxhI/mqdefault.jpg",
        duration: "3:41",
      },
      {
        id: "gallan-goodiyaan",
        title: "Gallan Goodiyaan",
        artist: "Various Artists",
        thumbnail: "https://img.youtube.com/vi/yRBKVBJCIoA/mqdefault.jpg",
        duration: "4:15",
      },
    ],
  },
  {
    id: "indie-love",
    name: "Indie & Sufi",
    description: "Soulful indie & Sufi melodies",
    coverEmoji: "🌙",
    tracks: [
      {
        id: "ik-vaari-aa",
        title: "Ik Vaari Aa",
        artist: "Arijit Singh",
        thumbnail: "https://img.youtube.com/vi/4fh7FbhCkKE/mqdefault.jpg",
        duration: "4:02",
      },
      {
        id: "kun-faya-kun",
        title: "Kun Faya Kun",
        artist: "A.R. Rahman, Javed Ali",
        thumbnail: "https://img.youtube.com/vi/T94PHkuydcw/mqdefault.jpg",
        duration: "7:52",
      },
      {
        id: "bulleya",
        title: "Bulleya",
        artist: "Amit Mishra",
        thumbnail: "https://img.youtube.com/vi/cYOB941gyXI/mqdefault.jpg",
        duration: "5:18",
      },
      {
        id: "roobaroo",
        title: "Roobaroo",
        artist: "Naresh Iyer",
        thumbnail: "https://img.youtube.com/vi/XSeGCzMH-0U/mqdefault.jpg",
        duration: "5:00",
      },
    ],
  },
];

// ── Helper: find a playlist by id ──────────────
export const getPlaylistById = (id: string) =>
  playlists.find((p) => p.id === id) ?? null;

// ── Helper: flatten all tracks ─────────────────
export const getAllTracks = (): import("@/types").Track[] =>
  playlists.flatMap((p) => p.tracks);
