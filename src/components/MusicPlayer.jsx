import useMusic from "../components/hooks/useMusic";
export default function MusicPlayer() {
    const {currentTrack, formatTime} = useMusic();
    return (
        <div>
            <audio />
            <div>
                <h3>{currentTrack.title}</h3>
                <p>{currentTrack.artist}</p>
            </div>

            <div>
                <span>{formatTime(currentTrack)}</span>
            </div>
        </div>
    );
}