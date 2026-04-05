"use client";

// ─────────────────────────────────────────────
//  YouTubeEmbed
//  A visually hidden YouTube player.
//  It listens to `currentTrack` changes and
//  plays/pauses via the YouTube IFrame API.
//
//  react-youtube docs:
//  https://www.npmjs.com/package/react-youtube
// ─────────────────────────────────────────────

import { useEffect, useRef } from "react";
import YouTube, { YouTubeEvent, YouTubePlayer } from "react-youtube";
import { usePlayer } from "@/context/PlayerContext";

// ── Put your YouTube Data API key here ────────
// (only needed if you want to fetch video metadata;
//  plain playback works without it)
const YT_API_KEY = "AIzaSyA3q_nC59BVh9-ol_KU4t624pHT6w6dCrg";

export default function YouTubeEmbed() {
  const {
    currentTrack,
    isPlaying,
    volume,
    playerRef,
    next,
    setProgress,
    setDuration,
    setIsPlaying,
  } = usePlayer();

  // Interval ref for progress polling
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // ── Called when the iframe is ready ───────────
  const onReady = (event: YouTubeEvent) => {
    playerRef.current = event.target;
    playerRef.current.setVolume(volume);
    playerRef.current.unMute();
    if (isPlaying) {
      playerRef.current.playVideo();
    }
  };

  // ── Called when player state changes ──────────
  // YT states: -1 unstarted | 0 ended | 1 playing | 2 paused | 3 buffering | 5 cued
  const onStateChange = (event: YouTubeEvent) => {
    const state = event.data;

    if (state === 1) {
      // Playing — start polling progress
      setIsPlaying(true);
      setDuration(event.target.getDuration());
      startProgressPolling(event.target);
    } else if (state === 2) {
      // Paused
      setIsPlaying(false);
      stopProgressPolling();
    } else if (state === 0) {
      // Ended — auto-advance to next
      setIsPlaying(false);
      stopProgressPolling();
      next();
    }
  };

  // ── Poll current time every second ────────────
  const startProgressPolling = (player: YouTubePlayer) => {
    stopProgressPolling();
    intervalRef.current = setInterval(() => {
      const current = player.getCurrentTime();
      const total = player.getDuration();
      if (total > 0) {
        setProgress((current / total) * 100);
      }
    }, 1000);
  };

  const stopProgressPolling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  // ── When track changes — player auto-loads via videoId prop ──
  // When isPlaying changes externally (togglePlay) — manually call API
  useEffect(() => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.playVideo();
    } else {
      playerRef.current.pauseVideo();
    }
  }, [isPlaying]); // eslint-disable-line

  // ── Sync volume ───────────────────────────────
  useEffect(() => {
    if (playerRef.current) {
      playerRef.current.setVolume(volume);
    }
  }, [volume]); // eslint-disable-line

  // ── Cleanup interval on unmount ───────────────
  useEffect(() => () => stopProgressPolling(), []);

  if (!currentTrack) return null;

  return (
    // Hide visually but keep in DOM so audio keeps playing
    <div
      style={{ position: "fixed", bottom: -9999, left: -9999, opacity: 0 }}
      aria-hidden="true"
    >
      <YouTube
        key={currentTrack.id}          // key change forces reload on track switch
        videoId={currentTrack.id}
        onReady={onReady}
        onStateChange={onStateChange}
        opts={{
          height: "200",
          width: "300",
          playerVars: {
            // autoplay: 1,              // start playing immediately
            controls: 0,              // hide YT controls (we have our own)
            disablekb: 1,
            modestbranding: 1,
            rel: 0,                   // don't show related videos
          },
        }}
      />
    </div>
  );
}
