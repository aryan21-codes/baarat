// Clock Functionality
function updateClock() {
    const clockElement = document.getElementById('clock');
    const now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    const strTime = hours + ':' + minutes + ' ' + ampm;
    clockElement.innerText = strTime;
}

setInterval(updateClock, 1000);
updateClock();

// Fake online user count variation
function updateOnlineUsers() {
    const countElement = document.querySelector('.online-count');
    let currentCount = parseInt(countElement.innerText);
    
    // Randomly add or subtract 1-3 users
    const change = Math.floor(Math.random() * 5) - 2;
    currentCount += change;
    
    if (currentCount < 50) currentCount = 50; // minimum limit
    
    countElement.innerText = currentCount + ' online';
}

setInterval(updateOnlineUsers, 8000);

// Music Player Logic (Mocked functionality since we don't have actual audio files right now)
const playPauseBtn = document.getElementById('play-pause-btn');
const playIcon = document.getElementById('play-icon');
const progressBar = document.getElementById('progress-bar');
const progressArea = document.getElementById('progress-area');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const albumArtImg = document.querySelector('.album-art img');

let isPlaying = false;
let progressInterval;
let currentSeconds = 0;
const totalDurationSeconds = 3 * 60 + 45; // Mock duration: 3:45

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' + sec : sec}`;
}

function playSong() {
    isPlaying = true;
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');
    albumArtImg.classList.add('playing');
    
    progressInterval = setInterval(() => {
        currentSeconds++;
        if (currentSeconds >= totalDurationSeconds) {
            currentSeconds = 0; // loop back to start
        }
        updateProgressBar();
    }, 1000);
}

function pauseSong() {
    isPlaying = false;
    playIcon.classList.add('fa-play');
    playIcon.classList.remove('fa-pause');
    albumArtImg.classList.remove('playing');
    clearInterval(progressInterval);
}

playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

function updateProgressBar() {
    const progressPercent = (currentSeconds / totalDurationSeconds) * 100;
    progressBar.style.width = `${progressPercent}%`;
    currentTimeEl.innerText = formatTime(currentSeconds);
}

// Click on progress bar to seek
progressArea.addEventListener('click', (e) => {
    const progressWidth = progressArea.clientWidth;
    const clickX = e.offsetX;
    
    const clickedPercent = (clickX / progressWidth);
    currentSeconds = clickedPercent * totalDurationSeconds;
    
    updateProgressBar();
});

// Mock next/prev buttons to reset for now
document.getElementById('next-btn').addEventListener('click', () => {
    currentSeconds = 0;
    updateProgressBar();
    if (!isPlaying) playSong();
});

document.getElementById('prev-btn').addEventListener('click', () => {
    currentSeconds = 0;
    updateProgressBar();
});
