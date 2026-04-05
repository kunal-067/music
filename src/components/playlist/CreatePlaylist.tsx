"use client";

// ─────────────────────────────────────────────
//  CreatePlaylistCard  (everything in one file)
//
//  Renders a "+" card that sits in the playlist
//  grid.  Clicking it opens a modal where you
//  can fill in:
//    • Playlist name  (required)
//    • Description    (optional)
//    • Cover emoji    (pick from a palette)
//
//  On confirm → calls onCreated(newPlaylist)
//  so the parent can add it to its list.
//
//  Usage in page.tsx:
//    <CreatePlaylistCard onCreated={(pl) => setPlaylists(prev => [...prev, pl])} />
// ─────────────────────────────────────────────

import { useState, useRef, useEffect } from "react";
import { Plus, X, Music2, Check } from "lucide-react";
import { Playlist } from "@/types";

// ── Emoji palette the user can pick from ──────
const EMOJI_OPTIONS = [
  "🎵", "🎶", "🎸", "🎹", "🎺", "🎻", "🥁",
  "🌹", "💖", "🌙", "✨", "🔥", "❄️", "🌊",
  "🎭", "🎪", "🎠", "🌸", "🍂", "☀️", "🌈",
];

// ── Generate a unique-enough id for the playlist
const makeId = (name: string) =>
  `${name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;

interface Props {
  /** Called with the newly created playlist so the parent can add it to state */
  onCreated: (playlist: Playlist) => void;
  size?: 'sm' | 'md'; // for future use if we want different sizes of the card
}

export default function CreatePlaylistCard({ onCreated, size='sm' }: Props) {
  // ── Modal open/closed ─────────────────────────
  const [open, setOpen] = useState(false);

  // ── Form fields ───────────────────────────────
  const [name, setName]           = useState("");
  const [description, setDesc]    = useState("");
  const [emoji, setEmoji]         = useState("🎵");
  const [nameError, setNameError] = useState(false); // shake on empty submit

  const nameInputRef = useRef<HTMLInputElement>(null);

  // Focus the name input when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => nameInputRef.current?.focus(), 80);
    }
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []); // eslint-disable-line

  // ── Reset form & close ────────────────────────
  const handleClose = () => {
    setOpen(false);
    setName("");
    setDesc("");
    setEmoji("🎵");
    setNameError(false);
  };

  // ── Submit ────────────────────────────────────
  const handleCreate = () => {
    if (!name.trim()) {
      // Shake the input to indicate error
      setNameError(true);
      nameInputRef.current?.focus();
      setTimeout(() => setNameError(false), 600);
      return;
    }

    const newPlaylist: Playlist = {
      id:          makeId(name.trim()),
      name:        name.trim(),
      description: description.trim() || undefined,
      coverEmoji:  emoji,
      tracks:      [],   // starts empty — user adds songs later
    };

    onCreated(newPlaylist);
    handleClose();
  };

  return (
    <>
      {/* ── "+" Card in the grid ──────────────── */}
      <div
        className={`${size=='md' && "create-playlist-card"} flex flex-col gap-1 justify-center items-center cursor-pointer `}
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setOpen(true)}
        title="Create new playlist"
      >
        <div className="create-playlist-icon" 
        style={size=='sm'?({width:'40px', height:'40px'}):{}}
        >
          <Plus size={28} strokeWidth={1.5} />
        </div>
        {/* <span className="create-playlist-label">New Playlist</span> */}
      </div>

      {/* ── Modal overlay ────────────────────── */}
      {open && (
        <div className="cpc-overlay" onClick={handleClose}>
          <div
            className="cpc-modal"
            onClick={(e) => e.stopPropagation()}  // don't close when clicking inside
            role="dialog"
            aria-modal="true"
            aria-label="Create new playlist"
          >
            {/* Modal header */}
            <div className="cpc-header">
              <div className="cpc-header-icon">
                <Music2 size={16} />
              </div>
              <h2 className="cpc-title">New Playlist</h2>
              <button className="cpc-close" onClick={handleClose} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            {/* ── Emoji preview + picker ─────────── */}
            <div className="cpc-cover-preview">
              <span className="cpc-cover-emoji">{emoji}</span>
            </div>

            <div className="cpc-emoji-grid">
              {EMOJI_OPTIONS.map((e) => (
                <button
                  key={e}
                  className={`cpc-emoji-btn ${emoji === e ? "cpc-emoji-btn--active" : ""}`}
                  onClick={() => setEmoji(e)}
                  title={e}
                >
                  {e}
                  {emoji === e && (
                    <span className="cpc-emoji-check">
                      <Check size={9} strokeWidth={3} />
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* ── Name field ────────────────────── */}
            <div className="cpc-field">
              <label className="cpc-label" htmlFor="pl-name">
                Playlist Name <span className="cpc-required">*</span>
              </label>
              <input
                id="pl-name"
                ref={nameInputRef}
                type="text"
                className={`cpc-input ${nameError ? "cpc-input--error" : ""}`}
                placeholder="e.g. Rainy Day Vibes"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                maxLength={50}
              />
              {nameError && (
                <span className="cpc-error-msg">Please give your playlist a name</span>
              )}
            </div>

            {/* ── Description field ─────────────── */}
            <div className="cpc-field">
              <label className="cpc-label" htmlFor="pl-desc">
                Description <span className="cpc-optional">(optional)</span>
              </label>
              <textarea
                id="pl-desc"
                className="cpc-textarea"
                placeholder="What's the vibe? e.g. Soft Hindi songs for late nights"
                value={description}
                onChange={(e) => setDesc(e.target.value)}
                maxLength={120}
                rows={2}
              />
              <span className="cpc-char-count">{description.length}/120</span>
            </div>

            {/* ── Actions ───────────────────────── */}
            <div className="cpc-actions">
              <button className="cpc-cancel" onClick={handleClose}>
                Cancel
              </button>
              <button className="cpc-create" onClick={handleCreate}>
                <Plus size={15} />
                Create Playlist
              </button>
            </div>
          </div>
        </div>
      )}
      
    </>
  );
}