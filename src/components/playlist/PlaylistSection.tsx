'use client'
import { useContext, useEffect, useState } from 'react';
import { playlists as initialPlaylists } from '@/data/playlists';
import PlaylistCard from './PlaylistCard';
import { useRouter } from 'next/navigation';
import type { Playlist } from '@/types';
import CreatePlaylistCard from './CreatePlaylist';
import { PlayerProvider, usePlayer } from '@/context/PlayerContext';


const PlaylistSection = () => {
  const route = useRouter();
  const { playlists, setPlaylists } = usePlayer();

  const createPlaylist = (playlist: Playlist) => {
    setPlaylists([playlist, ...playlists]);
  }

  const openPlaylist = (playlist: Playlist) => {
    const playlistId = playlist.id;
    route.push(`/playlist/${playlistId}`);
  };


  return (
    <section className="home-section" >
      <div className="flex justify-between items-center" style={{ marginBottom: '12px' }}>
        <h2 className="section-title flex items-center mb-0" style={{ marginBottom: '0px' }}>Playlists</h2>
        <CreatePlaylistCard onCreated={createPlaylist} />
      </div>

      <div className="playlist-grid">
        {playlists.map((pl) => (
          <PlaylistCard
            key={pl.id}
            playlist={pl}
            onSelect={openPlaylist}
          />
        ))}
      </div>
    </section>
  )
}

export default PlaylistSection