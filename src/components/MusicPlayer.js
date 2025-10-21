import { useEffect, useState } from 'react';
import styles from '@/styles/MusicPlayer.module.css';
import { FaPlay, FaPause } from 'react-icons/fa';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState(null);

  useEffect(() => {
    const bgm = document.getElementById('bgm');
    setAudio(bgm);

    const handleEnded = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    if (bgm) {
      // Update status awal
      if (!bgm.paused) {
        setIsPlaying(true);
      }

      // Event listener buat sync status
      bgm.addEventListener('ended', handleEnded);
      bgm.addEventListener('play', handlePlay);
      bgm.addEventListener('pause', handlePause);
    }

    return () => {
      if (bgm) {
        bgm.removeEventListener('ended', handleEnded);
        bgm.removeEventListener('play', handlePlay);
        bgm.removeEventListener('pause', handlePause);
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch((err) => {
        console.log('Autoplay error:', err);
      });
    } else {
      audio.pause();
    }
  };

  return (
    <div className={styles.musicPlayer}>
      <button onClick={toggleMusic}>
        {isPlaying ? <FaPause /> : <FaPlay />}
      </button>
    </div>
  );
}
