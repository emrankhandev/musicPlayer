import useMusic from "./hooks/useMusic";

export default function AllSongs() {
  const { allSongs, handlePlaySong, currentTrack, currentTrackIndex } = useMusic();
  return (
    <div>
      <h2>All Songs({allSongs.length})</h2>
      {allSongs.map((song, key) => (
        <div key={key}
          onClick={() => handlePlaySong(song, key)}
          className={`song-card ${currentTrackIndex === key ? "active" : ""}`}
        >
          <div>
            <h3>{song.title}</h3>
            <h3>{song.artist}</h3>
            <span>{song.duration}</span>
          </div>

          <div>
            {currentTrackIndex === key ? "⏸️" : "▶️"}
          </div>
        </div>
      ))}
    </div>
  )
}

