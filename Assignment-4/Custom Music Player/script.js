// DOM Elements
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const playlistEl = document.getElementById('playlist');
const albumArt = document.getElementById('album-art');


const tracks = [
  {
    title: "Indian Breeze",
    artist: "Royalty Free",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://via.placeholder.com/150/FF5733/fff?text=Track+1"
  },
  {
    title: "Desi Vibes",
    artist: "Royalty Free",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://via.placeholder.com/150/33FF57/fff?text=Track+2"
  },
  {
    title: "Bollywood Style",
    artist: "Royalty Free",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://via.placeholder.com/150/3357FF/fff?text=Track+3"
  }
];

let currentTrackIndex = 0;


tracks.forEach((track, index) => {
  const li = document.createElement('li');
  li.textContent = `${track.title} - ${track.artist}`;
  li.addEventListener('click', () => {
    loadTrack(index);
    playTrack();
  });
  playlistEl.appendChild(li);
});

function loadTrack(index) {
  const track = tracks[index];
  audio.src = track.src;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  albumArt.src = track.cover;

  document.querySelectorAll('#playlist li').forEach((li, i) => {
    li.classList.toggle('active', i === index);
  });
}

function playTrack() {
  audio.play();
  playBtn.textContent = '⏸';
  albumArt.classList.add('playing');
}

function pauseTrack() {
  audio.pause();
  playBtn.textContent = '▶';
  albumArt.classList.remove('playing');
}

playBtn.addEventListener('click', () => {
  if (audio.paused) playTrack();
  else pauseTrack();
});


prevBtn.addEventListener('click', () => {
  currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrackIndex);
  playTrack();
});

nextBtn.addEventListener('click', () => {
  currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
  loadTrack(currentTrackIndex);
  playTrack();
});


audio.addEventListener('timeupdate', () => {
  const { currentTime, duration } = audio;
  progress.value = (currentTime / duration) * 100 || 0;
  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
});


progress.addEventListener('input', () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

function formatTime(time) {
  if (isNaN(time)) return '0:00';
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
}

loadTrack(currentTrackIndex);
