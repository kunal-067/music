"use client";

// ─────────────────────────────────────────────
//  QueueDrawer
//  Slides in from the right showing the
//  upcoming tracks in the queue.
// ─────────────────────────────────────────────

import { X, Trash2, GripVertical } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function QueueDrawer({ open, onClose }: Props) {
  const { queue, currentTrack, removeFromQueue, clearQueue, playTrack } =
    usePlayer();

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="queue-backdrop"
          onClick={onClose}
        />
      )}

      {/* Drawer panel */}
      <div className={`queue-drawer ${open ? "queue-drawer--open" : ""}`}>
        {/* Header */}
        <div className="queue-header">
          <h2 className="queue-title">Up Next</h2>
          <div className="queue-header-actions">
            {queue.length > 0 && (
              <button
                className="ctrl-btn"
                onClick={clearQueue}
                title="Clear queue"
              >
                <Trash2 size={15} />
              </button>
            )}
            <button className="ctrl-btn" onClick={onClose}>
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Now playing pill */}
        {currentTrack && (
          <div className="queue-now-playing">
            <span className="queue-np-label">Now Playing</span>
            <div className="queue-item queue-item--active">
              <img
                src={currentTrack.thumbnail}
                alt={currentTrack.title}
                className="queue-thumb"
              />
              <div className="queue-item-meta">
                <span className="queue-item-title">{currentTrack.title}</span>
                <span className="queue-item-artist">{currentTrack.artist}</span>
              </div>
            </div>
          </div>
        )}

        {/* Queue list */}
        <div className="queue-list">
          {queue.length === 0 ? (
            <p className="queue-empty">Queue is empty — add songs!</p>
          ) : (
            queue.map((track, i) => (
              <div key={`${track.id}-${i}`} className="queue-item">
                <GripVertical size={14} className="queue-drag-icon" />
                <img
                  src={track.thumbnail}
                  alt={track.title}
                  className="queue-thumb"
                  onClick={() => playTrack(track)}
                  style={{ cursor: "pointer" }}
                />
                <div
                  className="queue-item-meta"
                  onClick={() => playTrack(track)}
                  style={{ cursor: "pointer" }}
                >
                  <span className="queue-item-title">{track.title}</span>
                  <span className="queue-item-artist">{track.artist}</span>
                </div>
                <button
                  className="ctrl-btn"
                  onClick={() => removeFromQueue(i)}
                  title="Remove"
                >
                  <X size={13} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
