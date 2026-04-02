import MusicPlayer from "./components/MusicPlayer";
import { BrowserRouter, Routes, Route } from "react-router";
import AllSongs from "./components/AllSongs";
import PlayList from "./components/PlayList";

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <main>
          <div>
            <MusicPlayer />
          </div>
          <div>
            <Routes>
              <Route path="/" element={<AllSongs />} />
              <Route path="/playlist" element={<PlayList />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}