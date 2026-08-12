"use client";

import { useState, useEffect, useRef, MouseEvent as ReactMouseEvent } from "react";

// Local playlist data. Drop your MP3 files into the `public/audio/` folder and update this array!
const LOCAL_PLAYLIST = [
  {
    title: "Nagin Dance",
    artist: "Bajatey Raho",
    src: "/audio/Nagin Dance_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2e/b5/66/2eb5667f-8777-e770-cf06-7de2c0585dd3/196871086158.jpg/600x600bb.jpg"
  },
  {
    title: "Ainvayi Ainvayi",
    artist: "Band Baaja Baaraat",
    src: "/audio/Ainvayi Ainvayi_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d9/aa/b4/d9aab481-1333-7f89-8be6-0b9261db4e07/849486012813_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Dupatta Tera Nau Rang Da",
    artist: "Partner",
    src: "/audio/Dupatta Tera Nau Rang Da_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music18/v4/1c/19/79/1c197964-2718-ed49-f31a-13fc71739f95/8902894836487_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Laung Da Lashkara",
    artist: "Patiala House",
    src: "/audio/Laung Da Lashkara_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music18/v4/df/7a/a8/df7aa86f-b39c-1502-b129-3dc98ca15704/8902894690607_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Lolly Pop Lageli",
    artist: "Pawan Singh",
    src: "/audio/Lolly Pop Lageli_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b4/35/9e/b4359e91-98fe-5110-3042-9e1dc422cd95/0784027232391.jpg/600x600bb.jpg"
  },
  {
    title: "Mehndi Laga Ke Rakhna",
    artist: "DDLJ",
    src: "/audio/Mehndi Laga Ke Rakhna_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/46/58/97/465897ed-fe10-e218-4cac-02c69ca36ad0/191773207717.jpg/600x600bb.jpg"
  },
  {
    title: "Oh Ho Ho Ho (Remix)",
    artist: "Sukhbir",
    src: "/audio/Oh Ho Ho Ho (Remix)_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/bd/25/9a/bd259a04-aee2-9b60-0631-a7de4e3cfa4a/8902894358989_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Sadi Gali",
    artist: "Tanu Weds Manu",
    src: "/audio/Sadi Gali_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1a/5f/48/1a5f4834-59b0-c7c8-d8fd-995b1c5e5e60/8902894694032_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Tainu Leke",
    artist: "Salaam-E-Ishq",
    src: "/audio/Tainu Leke (From _Salaam-E-Ishq_)_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b1/6a/cc/b16accb9-8890-a3ad-6206-add2f69dfee8/8902894602082_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Amplifier",
    artist: "Imran Khan",
    src: "/audio/Amplifier_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2e/b5/66/2eb5667f-8777-e770-cf06-7de2c0585dd3/196871086158.jpg/600x600bb.jpg"
  },
  {
    title: "Dilli Se Hu Bc",
    artist: "Unknown",
    src: "/audio/Dilli Se Hu Bc_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music18/v4/df/7a/a8/df7aa86f-b39c-1502-b129-3dc98ca15704/8902894690607_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Gud Naal Ishq Mitha",
    artist: "Bally Sagoo",
    src: "/audio/Gud Naal Ishq Mitha_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/46/58/97/465897ed-fe10-e218-4cac-02c69ca36ad0/191773207717.jpg/600x600bb.jpg"
  },
  {
    title: "Hook Raja Ji",
    artist: "Unknown",
    src: "/audio/Hook Raja Ji_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d9/aa/b4/d9aab481-1333-7f89-8be6-0b9261db4e07/849486012813_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Kudmayi",
    artist: "Unknown",
    src: "/audio/Kudmayi_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music18/v4/1c/19/79/1c197964-2718-ed49-f31a-13fc71739f95/8902894836487_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Lak 28 Kudi Da",
    artist: "Diljit Dosanjh",
    src: "/audio/Lak 28 Kudi Da_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b4/35/9e/b4359e91-98fe-5110-3042-9e1dc422cd95/0784027232391.jpg/600x600bb.jpg"
  },
  {
    title: "Patiala Peg",
    artist: "Diljit Dosanjh",
    src: "/audio/Patiala Peg_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/bd/25/9a/bd259a04-aee2-9b60-0631-a7de4e3cfa4a/8902894358989_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Patola",
    artist: "Guru Randhawa",
    src: "/audio/Patola (From _Blackmail_)_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1a/5f/48/1a5f4834-59b0-c7c8-d8fd-995b1c5e5e60/8902894694032_cover.jpg/600x600bb.jpg"
  },
  {
    title: "Saj Ke Sawar Ke",
    artist: "Unknown",
    src: "/audio/Saj Ke Sawar Ke_spotdown.org.mp3",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b1/6a/cc/b16accb9-8890-a3ad-6206-add2f69dfee8/8902894602082_cover.jpg/600x600bb.jpg"
  }
];

export default function Home() {
  const [timeStr, setTimeStr] = useState("12:00 am");
  const [onlineCount, setOnlineCount] = useState(108);
  
  // Audio state
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true); // Attempt to play immediately
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.9);

  const currentSong = LOCAL_PLAYLIST[currentSongIndex];

  // Set default volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Clock effect
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      const ampm = hours >= 12 ? "pm" : "am";
      
      hours = hours % 12;
      hours = hours ? hours : 12;
      const mins = minutes < 10 ? "0" + minutes : minutes;
      
      setTimeStr(`${hours}:${mins} ${ampm}`);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Online users effect
  useEffect(() => {
    const updateOnlineUsers = () => {
      setOnlineCount((prev) => {
        const change = Math.floor(Math.random() * 5) - 2;
        let newCount = prev + change;
        if (newCount < 50) newCount = 50;
        return newCount;
      });
    };

    const interval = setInterval(updateOnlineUsers, 8000);
    return () => clearInterval(interval);
  }, []);

  // Audio effect to play when song changes or on mount
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.log("Auto-play prevented by browser:", err);
        setIsPlaying(false); // Update UI if autoplay is blocked
      });
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [currentSongIndex, isPlaying]);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? "0" + sec : sec}`;
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => console.log("Play prevented", err));
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || duration === 0) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const progressWidth = rect.width;
    
    const clickedPercent = clickX / progressWidth;
    const newTime = clickedPercent * duration;
    
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % LOCAL_PLAYLIST.length);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + LOCAL_PLAYLIST.length) % LOCAL_PLAYLIST.length);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      <div className="background-container">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/chatgpt_image.png" alt="Wedding Background" className="bg-image" />
      </div>

      <nav className="top-nav">
        <div className="nav-left">
          <span id="clock">{timeStr}</span>
        </div>
        <div className="nav-center">
          <span className="online-indicator"></span>
          <span className="online-count">{onlineCount} online</span>
        </div>
        <div className="nav-right">
          <a href="https://open.spotify.com/playlist/0NYRRgCZ9808rQEwRPtdOB?si=3-rpGnJ0TwOs3ezrb3fBLg" target="_blank" rel="noopener noreferrer" className="social-link"><i className="fa-brands fa-spotify"></i> Spotify</a>
        </div>
      </nav>

      <div className="center-title">
        <h1 className="hindi-title">बारात</h1>
        <h2 className="english-title">Baaraati DJ</h2>
      </div>

      <div className="player-container">
        <div className="player-content">
          <div className="album-art">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={currentSong.cover} 
              alt="Album Art" 
              className={isPlaying ? "playing" : ""} 
            />
          </div>
          
          <div className="song-info">
            <h3 className="song-title">{currentSong.title}</h3>
            <p className="song-artist">{currentSong.artist}</p>
            
            <div className="progress-container">
              <span id="current-time">{formatTime(currentTime)}</span>
              <div className="progress-bar-wrapper" id="progress-area" onClick={handleProgressClick}>
                <div className="progress-bar" id="progress-bar" style={{ width: `${progressPercent}%` }}></div>
              </div>
              <span id="duration">{formatTime(duration)}</span>
            </div>
          </div>

          <div className="controls">
            <button className="control-btn" id="prev-btn" onClick={handlePrev}>
              <i className="fa-solid fa-backward-step"></i>
            </button>
            <button className="control-btn play-btn" id="play-pause-btn" onClick={togglePlay}>
              <i className={`fa-solid ${isPlaying ? "fa-pause" : "fa-play"}`} id="play-icon"></i>
            </button>
            <button className="control-btn" id="next-btn" onClick={handleNext}>
              <i className="fa-solid fa-forward-step"></i>
            </button>
            <div className="volume-control" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '15px' }}>
              <i className={`fa-solid ${volume === 0 ? 'fa-volume-xmark' : volume < 0.5 ? 'fa-volume-low' : 'fa-volume-high'}`} style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.7)' }}></i>
              <input 
                type="range" 
                min="0" max="1" step="0.01" 
                value={volume} 
                onChange={handleVolumeChange} 
                style={{ width: '70px', accentColor: '#fce205', cursor: 'pointer', height: '4px' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Invisible audio element to handle playback */}
      <audio 
        ref={audioRef}
        src={currentSong.src}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={handleNext}
      />
    </>
  );
}
