import { useEffect, useState } from "react";

const songs = [
  {
    id: 1,
    title: "Breaching",
    artist: "Pedro",
    url: `/songs/${encodeURIComponent("Breaching.wav")}`,
    duration: 0,
  },
  {
    id: 2,
    title: "Forgotten Memories",
    artist: "Pedro",
    url: `/songs/${encodeURIComponent("Forgotten Memories.wav")}`,
    duration: 0,
  },
  {
    id: 3,
    title: "Glacier Blue",
    artist: "Pedro",
    url: `/songs/${encodeURIComponent("Glacier Blue.wav")}`,
    duration: 0,
  },
  {
    id: 4,
    title: "In Love",
    artist: "Pedro",
    url: `/songs/${encodeURIComponent("In Love.wav")}`,
    duration: 0,
  },
  {
    id: 5,
    title: "Keep You Away",
    artist: "Pedro",
    url: `/songs/${encodeURIComponent("Keep You Away.wav")}`,
    duration: 0,
  },
  {
    id: 6,
    title: "Lemon Balm",
    artist: "Pedro",
    url: `/songs/${encodeURIComponent("Lemon Balm.wav")}`,
    duration: 0,
  },
  {
    id: 7,
    title: "Momentary Bliss",
    artist: "Pedro",
    url: `/songs/${encodeURIComponent("Momentary Bliss.wav")}`,
    duration: 0,
  },
  {
    id: 8,
    title: "nothing you really want",
    artist: "Pedro",
    url: `/songs/${encodeURIComponent("nothing you really want.wav")}`,
    duration: 0,
  },
];

export default function useMusic() {
  const [allSongs, setSongs] = useState(songs);
  const [currentTrack, setCurrentTrack] = useState(songs[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0)
  
  const handlePlaySong = (song, index) => {
    setCurrentTrack(song);
    setCurrentTrackIndex(index)
  }

  const formatTime = (time) => {
    if(isNaN(time) || time === undefined) return "00:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes} : ${seconds.toString().padStart(2, "0")}`; 
  }
  return { allSongs, handlePlaySong, currentTrack, currentTrackIndex, formatTime };
}

