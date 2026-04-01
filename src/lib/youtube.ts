// ─────────────────────────────────────────────
//  lib/youtube.ts
//  Helper that calls the YouTube Data API v3
//  search endpoint and maps results to Track[].
//
//  API Docs:
//  https://developers.google.com/youtube/v3/docs/search/list
//
//  ⚠️  IMPORTANT — fill in your API key below
//  Get one at: https://console.cloud.google.com
//  Enable "YouTube Data API v3" for your project
// ─────────────────────────────────────────────

import { Track } from "@/types";

// ── 👇 Put your YouTube Data API v3 key here ──
export const YOUTUBE_API_KEY = process.env.API_KEY || "AIzaSyA3q_nC59BVh9-ol_KU4t624pHT6w6dCrg";

// ── YouTube API base URL ───────────────────────
const YT_BASE = "https://www.googleapis.com/youtube/v3";

// ─────────────────────────────────────────────
//  searchYouTube
//  Searches YouTube for videos matching `query`.
//  Returns up to `maxResults` Track objects.
// ─────────────────────────────────────────────
export async function searchYouTube(
  query: string,
  maxResults: number = 12
): Promise<Track[]> {
  if (!YOUTUBE_API_KEY) {
    throw new Error(
      "YouTube API key is missing. Add it to src/lib/youtube.ts"
    );
  }

  // Build the search URL
  const params = new URLSearchParams({
    part: "snippet",
    q: query,
    type: "video",           // only videos, not playlists/channels
    videoCategoryId: "10",   // category 10 = Music 🎵
    maxResults: String(maxResults),
    key: YOUTUBE_API_KEY,
  });

  const res = await fetch(`${YT_BASE}/search?${params}`);

  if (!res.ok) {
    // YouTube returns error details as JSON
    const err = await res.json().catch(() => ({}));
    const msg = err?.error?.message ?? `HTTP ${res.status}`;
    throw new Error(`YouTube API error: ${msg}`);
  }

  const data = await res.json();

  // ── Map API response items → Track[] ──────────
  // Each item looks like:
  // {
  //   id: { videoId: "abc123" },
  //   snippet: {
  //     title: "...",
  //     channelTitle: "...",
  //     thumbnails: { medium: { url: "..." } }
  //   }
  // }
  const tracks: Track[] = (data.items ?? [])
    .filter((item: any) => item?.id?.videoId)   // skip items without a videoId
    .map((item: any): Track => ({
      id:        item.id.videoId,
      title:     decodeHtmlEntities(item.snippet.title),
      artist:    item.snippet.channelTitle,
      thumbnail: item.snippet.thumbnails?.medium?.url ??
                 `https://img.youtube.com/vi/${item.id.videoId}/mqdefault.jpg`,
    }));

  return tracks;
}

// ─────────────────────────────────────────────
//  Utility: decode HTML entities in titles
//  YouTube API returns things like "Don&#39;t"
// ─────────────────────────────────────────────
function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g,  "&")
    .replace(/&lt;/g,   "<")
    .replace(/&gt;/g,   ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g,  "'")
    .replace(/&apos;/g, "'");
}
