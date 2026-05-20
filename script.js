/* -------------------------------------------------------------
   Vibify JS - Premium Neon Music Player Functionality
   ------------------------------------------------------------- */

// Song Database
const songs = [
  {
    id: 1,
    title: "Where I Stand (feat. Anahita Skye)",
    artist: "Blue Deer",
    album: "Blue Horizon",
    localSrc: "Where I Stand (feat. Anahita Skye) - Blue Deer.mp3",
    urlSrc: "https://res.cloudinary.com/djwxfpyqw/video/upload/v1779269376/Where_I_Stand_feat._Anahita_Skye_-_Blue_Deer_mzmkra.mp3",
    gradient: "linear-gradient(135deg, #00ff66, #00f0ff)",
    glowColor: "rgba(0, 255, 102, 0.4)",
    themeColor: "#00ff66",
    secondaryColor: "#00f0ff",
    bio: "Blue Deer is known for ethereal synth spaces combined with stunning vocals. 'Where I Stand' captures the pinnacle of modern neon-lit synthesizer work with Skye's emotional range.",
    liked: false
  },
  {
    id: 2,
    title: "After All This Time",
    artist: "Patrick Jordan Patrikios",
    album: "Aether Drift",
    localSrc: "After all this time - Patrick Jordan Patrikios.mp3",
    urlSrc: "https://res.cloudinary.com/djwxfpyqw/video/upload/q_auto/f_auto/v1779269372/After_all_this_time_-_Patrick_Jordan_Patrikios_wdvwvu.mp3",
    gradient: "linear-gradient(135deg, #bd00ff, #ff007f)",
    glowColor: "rgba(189, 0, 255, 0.4)",
    themeColor: "#bd00ff",
    secondaryColor: "#ff007f",
    bio: "Patrick Jordan Patrikios delivers cinematic and ambient synth compositions that drift between vaporwave and progressive chillout. A staple of late-night cyberpunk runs.",
    liked: false
  },
  {
    id: 3,
    title: "Time of Your Life",
    artist: "Patrick Jordan Patrikios",
    album: "Time Traveler",
    localSrc: "Time of your life - Patrick Jordan Patrikios.mp3",
    urlSrc: "https://res.cloudinary.com/djwxfpyqw/video/upload/q_auto/f_auto/v1779269371/Time_of_your_life_-_Patrick_Jordan_Patrikios_gt0yjc.mp3",
    gradient: "linear-gradient(135deg, #ffb700, #ff3c00)",
    glowColor: "rgba(255, 183, 0, 0.4)",
    themeColor: "#ffb700",
    secondaryColor: "#ff3c00",
    bio: "Patrick Jordan Patrikios returns with a faster-paced retro anthem, blending positive arpeggiator patterns with classic drum machine punch.",
    liked: false
  },
  {
    id: 4,
    title: "Back To The Start",
    artist: "Patrick Jordan Patrikios",
    album: "Reboot Cycle",
    localSrc: "Back To The Start - Patrick Jordan Patrikios.mp3",
    urlSrc: "https://res.cloudinary.com/djwxfpyqw/video/upload/q_auto/f_auto/v1779269369/Back_To_The_Start_-_Patrick_Jordan_Patrikios_rlrjhe.mp3",
    gradient: "linear-gradient(135deg, #00e5ff, #0040ff)",
    glowColor: "rgba(0, 229, 255, 0.4)",
    themeColor: "#00e5ff",
    secondaryColor: "#0040ff",
    bio: "A driving, high-energy progressive house/synth track. Captures feelings of restoration, digital loops, and start-up protocols.",
    liked: false
  }
];

// Playback State variables
let currentTrackIndex = 0;
let isPlaying = false;
let isMuted = false;
let isShuffle = false;
let isRepeat = 0; // 0 = off, 1 = repeat playlist, 2 = repeat single track
let volume = 0.8;
let playbackQueue = [...Array(songs.length).keys()];
let activePlaylistId = "all";

// DOM Elements
const audio = document.getElementById("main-audio");
const playPauseBtn = document.getElementById("play-pause-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const shuffleBtn = document.getElementById("shuffle-btn");
const repeatBtn = document.getElementById("repeat-btn");
const progressTimeline = document.getElementById("progress-timeline");
const progressBarFill = document.getElementById("progress-bar-fill");
const progressHandle = document.getElementById("progress-handle");
const currentTimeDisplay = document.getElementById("current-time-display");
const totalDurationDisplay = document.getElementById("total-duration-display");

// Track display info (Player bar)
const playerSongTitle = document.getElementById("player-song-title-span");
const playerSongArtist = document.getElementById("player-song-artist");
const playerArtThumbnail = document.getElementById("player-art-thumbnail");
const playerHeartBtn = document.getElementById("player-heart-btn");
const miniEqAnim = document.getElementById("mini-eq-anim");

// Detail panel elements
const nowPlayingPanel = document.getElementById("now-playing-panel");
const closePanelBtn = document.getElementById("close-panel-btn");
const visualizerToggleBtn = document.getElementById("visualizer-toggle-btn");
const panelTrackTitle = document.getElementById("panel-track-title");
const panelTrackArtist = document.getElementById("panel-track-artist");
const panelTrackArt = document.getElementById("panel-track-art");
const panelRecordVinyl = document.getElementById("panel-record-vinyl");
const panelLikeBtn = document.getElementById("panel-like-btn");
const panelArtistCover = document.getElementById("panel-artist-cover");
const panelArtistBio = document.getElementById("panel-artist-bio");
const waveformVisualizer = document.getElementById("waveform-visualizer");

// Navigation, tabs and views
const navLinks = document.querySelectorAll(".sidebar-menu li");
const contentViews = document.querySelectorAll(".content-view");
const sidebar = document.getElementById("sidebar");
const sidebarMobileToggle = document.getElementById("sidebar-mobile-toggle");
const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
const mainContent = document.getElementById("app-container"); // Wrapper grid

// Dynamic backdrop / loaders
const glowBackdrop = document.getElementById("glow-backdrop");
const loaderOverlay = document.getElementById("loader-overlay");

// Search components
const searchInput = document.getElementById("search-input");
const searchClearBtn = document.getElementById("search-clear");
const searchResultsGrid = document.getElementById("search-results-grid");
const searchResultsWrapper = document.getElementById("search-results-wrapper");
const genreGrid = document.getElementById("genre-grid");

// Volume components
const volumeTimeline = document.getElementById("volume-timeline");
const volumeBarFill = document.getElementById("volume-bar-fill");
const volumeHandle = document.getElementById("volume-handle");
const muteBtn = document.getElementById("mute-btn");

// Hero Banner components
const heroSongTitle = document.getElementById("hero-song-title");
const heroSongArtist = document.getElementById("hero-song-artist");
const heroPlayAction = document.getElementById("hero-play-action");
const heroSaveAction = document.getElementById("hero-save-action");
const heroArtGradient = document.getElementById("hero-art-gradient");

// Mini-player components
const miniPlayer = document.getElementById("mini-player");
const playerFloatBtn = document.getElementById("player-float-btn");
const miniCloseBtn = document.getElementById("mini-close-btn");
const miniPlayBtn = document.getElementById("mini-play");
const miniPrevBtn = document.getElementById("mini-prev");
const miniNextBtn = document.getElementById("mini-next");
const miniSongTitle = document.getElementById("mini-song-title");
const miniSongArtist = document.getElementById("mini-song-artist");
const miniVinyl = document.getElementById("mini-vinyl");
const miniProgressFill = document.getElementById("mini-progress-fill");

// -------------------------------------------------------------
// App Initialization
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // Hide loading screen after 1.5 seconds to give dynamic impact
  setTimeout(() => {
    loaderOverlay.classList.add("fade-out");
  }, 1500);

  // Retrieve cached preferences from localStorage
  loadSettingsFromStorage();

  // Initialize display lists
  renderAllViews();

  // Set up audio source
  loadTrack(currentTrackIndex, false);

  // Start Background Visuals
  initBackgroundParticles();

  // Bind Event Listeners
  registerEventListeners();
});

// Load preferences
function loadSettingsFromStorage() {
  const cachedTrack = localStorage.getItem("vibify_track_idx");
  const cachedVolume = localStorage.getItem("vibify_volume");
  const cachedMute = localStorage.getItem("vibify_muted");
  const cachedShuffle = localStorage.getItem("vibify_shuffle");
  const cachedRepeat = localStorage.getItem("vibify_repeat");
  const cachedLikes = localStorage.getItem("vibify_likes");

  if (cachedTrack !== null) {
    currentTrackIndex = parseInt(cachedTrack);
    if (currentTrackIndex >= songs.length) currentTrackIndex = 0;
  }
  if (cachedVolume !== null) {
    volume = parseFloat(cachedVolume);
    audio.volume = volume;
  }
  if (cachedMute !== null) {
    isMuted = cachedMute === "true";
    audio.muted = isMuted;
  }
  if (cachedShuffle !== null) {
    isShuffle = cachedShuffle === "true";
    if (isShuffle) {
      shuffleBtn.classList.add("btn-active");
      generateShuffleQueue();
    }
  }
  if (cachedRepeat !== null) {
    isRepeat = parseInt(cachedRepeat);
    updateRepeatButtonUI();
  }

  // Load Liked Songs state
  if (cachedLikes !== null) {
    try {
      const likedIds = JSON.parse(cachedLikes);
      songs.forEach(s => {
        s.liked = likedIds.includes(s.id);
      });
    } catch(e) {
      console.error("Failed to parse liked cache");
    }
  }
}

// Write settings to Local Storage
function saveSettingsToStorage() {
  localStorage.setItem("vibify_track_idx", currentTrackIndex);
  localStorage.setItem("vibify_volume", volume);
  localStorage.setItem("vibify_muted", isMuted);
  localStorage.setItem("vibify_shuffle", isShuffle);
  localStorage.setItem("vibify_repeat", isRepeat);

  const likedIds = songs.filter(s => s.liked).map(s => s.id);
  localStorage.setItem("vibify_likes", JSON.stringify(likedIds));
}

// -------------------------------------------------------------
// Playback Core Engine
// -------------------------------------------------------------
function loadTrack(index, autoPlay = true) {
  currentTrackIndex = index;
  const track = songs[currentTrackIndex];

  // Try loading local file path first. Since we are running in the exact same directory, this resolves locally.
  // Add fallback handler if relative path fails (e.g. if opened on raw file protocol without resource access)
  audio.src = track.localSrc;

  // Track metadata / titles
  playerSongTitle.innerText = track.title;
  playerSongArtist.innerText = track.artist;
  playerArtThumbnail.style.background = track.gradient;
  
  // Update Detail Panel Details
  panelTrackTitle.innerText = track.title;
  panelTrackArtist.innerText = track.artist;
  panelTrackArt.style.background = track.gradient;
  panelArtistCover.style.background = track.gradient;
  panelArtistBio.innerText = track.bio;

  // Update Mini Player
  miniSongTitle.innerText = track.title;
  miniSongArtist.innerText = track.artist;

  // Toggle favorite icon based on cached state
  updateLikedIconUI();

  // Dynamic Neon Background Glow
  updateThemeColors(track);

  // Highlighting active tracks in all UI menus
  updateActiveSongHighlight();

  // Reset Progress timeline
  progressBarFill.style.width = "0%";
  progressHandle.style.left = "0%";
  miniProgressFill.style.width = "0%";
  currentTimeDisplay.innerText = "0:00";
  totalDurationDisplay.innerText = "0:00";

  audio.load();

  if (autoPlay) {
    playTrack();
  }
}

// Audio Error Handling: If local file path gets blocked or fails, fall back to URL
audio.addEventListener("error", (e) => {
  const currentTrack = songs[currentTrackIndex];
  if (audio.src.includes(encodeURIComponent(currentTrack.localSrc)) || audio.src.endsWith(currentTrack.localSrc)) {
    console.warn(`Local file not found or CORS blocked: ${currentTrack.localSrc}. Falling back to Cloudinary URL...`);
    audio.src = currentTrack.urlSrc;
    audio.load();
    if (isPlaying) {
      audio.play().catch(err => console.error("Cloudinary fallback play failed:", err));
    }
  }
});

function playTrack() {
  isPlaying = true;
  audio.play()
    .then(() => {
      // Toggle play buttons icon
      playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      miniPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      miniPlayBtn.classList.remove("play-active");
      
      // Animations activation
      miniEqAnim.classList.add("eq-active");
      panelRecordVinyl.classList.add("playing-vinyl");
      miniVinyl.classList.add("playing-vinyl");
      waveformVisualizer.classList.add("visualizer-animating");
    })
    .catch(err => {
      console.warn("Playback paused/blocked by browser gesture policies:", err);
      pauseTrack();
    });
}

function pauseTrack() {
  isPlaying = false;
  audio.pause();
  
  playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  miniPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  miniPlayBtn.classList.add("play-active");

  // Deactivate animations
  miniEqAnim.classList.remove("eq-active");
  panelRecordVinyl.classList.remove("playing-vinyl");
  miniVinyl.classList.remove("playing-vinyl");
  waveformVisualizer.classList.remove("visualizer-animating");
}

function togglePlayPause() {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
}

// Next Song
function nextTrack() {
  if (isShuffle) {
    let qIdx = playbackQueue.indexOf(currentTrackIndex);
    if (qIdx === -1 || qIdx === playbackQueue.length - 1) {
      currentTrackIndex = playbackQueue[0];
    } else {
      currentTrackIndex = playbackQueue[qIdx + 1];
    }
  } else {
    currentTrackIndex++;
    if (currentTrackIndex >= songs.length) {
      currentTrackIndex = 0;
    }
  }
  loadTrack(currentTrackIndex, true);
  saveSettingsToStorage();
}

// Previous Song
function prevTrack() {
  if (audio.currentTime > 4) {
    // Restart active song if played past 4 seconds
    audio.currentTime = 0;
  } else {
    if (isShuffle) {
      let qIdx = playbackQueue.indexOf(currentTrackIndex);
      if (qIdx === -1 || qIdx === 0) {
        currentTrackIndex = playbackQueue[playbackQueue.length - 1];
      } else {
        currentTrackIndex = playbackQueue[qIdx - 1];
      }
    } else {
      currentTrackIndex--;
      if (currentTrackIndex < 0) {
        currentTrackIndex = songs.length - 1;
      }
    }
    loadTrack(currentTrackIndex, true);
    saveSettingsToStorage();
  }
}

// Shuffle State Toggle
function toggleShuffle() {
  isShuffle = !isShuffle;
  if (isShuffle) {
    shuffleBtn.classList.add("btn-active");
    generateShuffleQueue();
  } else {
    shuffleBtn.classList.remove("btn-active");
  }
  saveSettingsToStorage();
}

function generateShuffleQueue() {
  playbackQueue = [...Array(songs.length).keys()];
  // Fisher-Yates Shuffle
  for (let i = playbackQueue.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [playbackQueue[i], playbackQueue[j]] = [playbackQueue[j], playbackQueue[i]];
  }
  // Move current playing index to front so it won't repeat immediately
  const curPos = playbackQueue.indexOf(currentTrackIndex);
  if (curPos !== -1) {
    playbackQueue.splice(curPos, 1);
    playbackQueue.unshift(currentTrackIndex);
  }
}

// Repeat State Toggle
function toggleRepeat() {
  isRepeat = (isRepeat + 1) % 3;
  updateRepeatButtonUI();
  saveSettingsToStorage();
}

function updateRepeatButtonUI() {
  repeatBtn.classList.remove("btn-active");
  repeatBtn.innerHTML = '<i class="fa-solid fa-repeat"></i>';

  if (isRepeat === 1) {
    repeatBtn.classList.add("btn-active");
    repeatBtn.title = "Repeat All (R)";
  } else if (isRepeat === 2) {
    repeatBtn.classList.add("btn-active");
    repeatBtn.innerHTML = '<i class="fa-solid fa-repeat"></i><span style="position:absolute; font-size:9px; font-weight:800; bottom:12px; right:12px; background:var(--neon-green); color:#000; padding:1px 3px; border-radius:50%">1</span>';
    repeatBtn.title = "Repeat Track (R)";
  } else {
    repeatBtn.title = "Repeat Off (R)";
  }
}

// Toggle Mute / Unmute
function toggleMute() {
  isMuted = !isMuted;
  audio.muted = isMuted;
  updateVolumeUI();
  saveSettingsToStorage();
}

// Update Volume values
function setVolume(val) {
  volume = Math.max(0, Math.min(1, val));
  audio.volume = volume;
  isMuted = (volume === 0);
  audio.muted = isMuted;
  updateVolumeUI();
  saveSettingsToStorage();
}

function updateVolumeUI() {
  if (isMuted || volume === 0) {
    muteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    muteBtn.classList.add("neon-text-pink");
    volumeBarFill.style.width = "0%";
    volumeHandle.style.left = "0%";
  } else {
    muteBtn.classList.remove("neon-text-pink");
    if (volume < 0.3) {
      muteBtn.innerHTML = '<i class="fa-solid fa-volume-low"></i>';
    } else if (volume < 0.7) {
      muteBtn.innerHTML = '<i class="fa-solid fa-volume-middle"></i>'; // Falls back to volume-high styled if middle isn't in CSS
    } else {
      muteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
    }
    const percent = volume * 100;
    volumeBarFill.style.width = `${percent}%`;
    volumeHandle.style.left = `${percent}%`;
  }
}

// -------------------------------------------------------------
// Interactive UI Layout & View Transitions
// -------------------------------------------------------------
function registerEventListeners() {
  // Playback Control Button listeners
  playPauseBtn.addEventListener("click", togglePlayPause);
  prevBtn.addEventListener("click", prevTrack);
  nextBtn.addEventListener("click", nextTrack);
  shuffleBtn.addEventListener("click", toggleShuffle);
  repeatBtn.addEventListener("click", toggleRepeat);
  
  // Track ended trigger
  audio.addEventListener("ended", () => {
    if (isRepeat === 2) {
      // Repeat track
      audio.currentTime = 0;
      playTrack();
    } else if (isRepeat === 1) {
      // Repeat playlist
      nextTrack();
    } else {
      // Standard playback sequence
      let curIndexInQueue = isShuffle ? playbackQueue.indexOf(currentTrackIndex) : currentTrackIndex;
      let nextPos = curIndexInQueue + 1;
      
      if (isShuffle) {
        if (nextPos < playbackQueue.length) {
          currentTrackIndex = playbackQueue[nextPos];
          loadTrack(currentTrackIndex, true);
        } else {
          pauseTrack();
        }
      } else {
        if (nextPos < songs.length) {
          currentTrackIndex = nextPos;
          loadTrack(currentTrackIndex, true);
        } else {
          pauseTrack();
        }
      }
    }
  });

  // Timeline / scrubber bindings
  audio.addEventListener("timeupdate", updateProgressBar);
  audio.addEventListener("durationchange", updateProgressBar);
  progressTimeline.addEventListener("mousedown", handleScrubTimeline);
  volumeTimeline.addEventListener("mousedown", handleScrubVolume);
  muteBtn.addEventListener("click", toggleMute);

  // Sidebar Layout Navigation Link clicks
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const tabId = link.getAttribute("data-tab");
      switchTab(tabId);
      
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      
      // Auto-collapse sidebar drawer on mobile after clicking item
      if (window.innerWidth <= 768) {
        sidebar.classList.remove("sidebar-open");
      }
    });
  });

  // Mobile sidebar sliders
  sidebarMobileToggle.addEventListener("click", () => {
    sidebar.classList.add("sidebar-open");
  });
  sidebarCloseBtn.addEventListener("click", () => {
    sidebar.classList.remove("sidebar-open");
  });

  // Panel details right sidebar
  visualizerToggleBtn.addEventListener("click", () => {
    const parentContainer = document.querySelector(".app-container");
    parentContainer.classList.toggle("has-right-panel");
    nowPlayingPanel.classList.toggle("panel-open");
  });
  closePanelBtn.addEventListener("click", () => {
    const parentContainer = document.querySelector(".app-container");
    parentContainer.classList.remove("has-right-panel");
    nowPlayingPanel.classList.remove("panel-open");
  });

  // Liked/Favorite song toggle bindings
  playerHeartBtn.addEventListener("click", toggleLikeActiveTrack);
  panelLikeBtn.addEventListener("click", toggleLikeActiveTrack);
  
  // Hero Play banner actions
  heroPlayAction.addEventListener("click", () => {
    // Play track shown on banner
    if (currentTrackIndex !== 0) {
      loadTrack(0, true);
    } else {
      togglePlayPause();
    }
  });
  
  heroSaveAction.addEventListener("click", () => {
    // Like first track (hero track)
    toggleLikeTrackIndex(0);
  });

  // Search input interaction
  searchInput.addEventListener("input", handleSearchQuery);
  searchClearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchClearBtn.style.display = "none";
    searchResultsWrapper.classList.add("hidden");
    genreGrid.classList.remove("hidden");
  });

  // Draggable Mini-player trigger
  playerFloatBtn.addEventListener("click", toggleMiniPlayer);
  miniCloseBtn.addEventListener("click", toggleMiniPlayer);
  miniPlayBtn.addEventListener("click", togglePlayPause);
  miniPrevBtn.addEventListener("click", prevTrack);
  miniNextBtn.addEventListener("click", nextTrack);
  setupDraggableMiniPlayer();

  // Playlist selection click binds
  document.querySelectorAll(".playlist-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".playlist-item").forEach(i => i.classList.remove("active-playlist"));
      item.classList.add("active-playlist");
      
      activePlaylistId = item.getAttribute("data-playlist-id");
      filterPlaylistView(activePlaylistId);
    });
  });

  // Custom hotkeys / key presses
  document.addEventListener("keydown", handleKeyboardShortcuts);

  // Library Liked card click trigger
  document.getElementById("library-liked-heavy").addEventListener("click", () => {
    const likedTracks = songs.filter(s => s.liked);
    if (likedTracks.length > 0) {
      const firstLikedIndex = songs.findIndex(s => s.id === likedTracks[0].id);
      loadTrack(firstLikedIndex, true);
    } else {
      alert("No Liked Songs yet! Click the Heart icon on any song to add it here.");
    }
  });
}

// -------------------------------------------------------------
// Timeline Progress calculations
// -------------------------------------------------------------
function updateProgressBar() {
  if (!audio.duration) return;

  const currentSecs = audio.currentTime;
  const totalSecs = audio.duration;
  
  const percentage = (currentSecs / totalSecs) * 100;
  progressBarFill.style.width = `${percentage}%`;
  progressHandle.style.left = `${percentage}%`;
  miniProgressFill.style.width = `${percentage}%`;

  currentTimeDisplay.innerText = formatTime(currentSecs);
  totalDurationDisplay.innerText = formatTime(totalSecs);
}

// Progress scrubbing function
function handleScrubTimeline(e) {
  const rect = progressTimeline.getBoundingClientRect();
  const getProgress = (clientX) => {
    const clickX = clientX - rect.left;
    const width = rect.width;
    let ratio = clickX / width;
    return Math.max(0, Math.min(1, ratio));
  };

  const updateScrub = (clientX) => {
    const ratio = getProgress(clientX);
    progressBarFill.style.width = `${ratio * 100}%`;
    progressHandle.style.left = `${ratio * 100}%`;
    miniProgressFill.style.width = `${ratio * 100}%`;
    if (audio.duration) {
      currentTimeDisplay.innerText = formatTime(ratio * audio.duration);
    }
  };

  updateScrub(e.clientX);

  const onMouseMove = (moveEvent) => {
    updateScrub(moveEvent.clientX);
  };

  const onMouseUp = (upEvent) => {
    const ratio = getProgress(upEvent.clientX);
    if (audio.duration) {
      audio.currentTime = ratio * audio.duration;
    }
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  };

  document.addEventListener("mousemove", onMouseMove);
  document.addEventListener("mouseup", onMouseUp);
}

// Volume scrubbing function
function handleScrubVolume(e) {
  const rect = volumeTimeline.getBoundingClientRect();
  const getVolumeRatio = (clientX) => {
    const clickX = clientX - rect.left;
    const width = rect.width;
    let ratio = clickX / width;
    return Math.max(0, Math.min(1, ratio));
  };

  const updateVolumeScrub = (clientX) => {
    const ratio = getVolumeRatio(clientX);
    setVolume(ratio);
  };

  updateVolumeScrub(e.clientX);

  const onMouseMove = (moveEvent) => {
    updateVolumeScrub(moveEvent.clientX);
  };

  const onMouseUp = (upEvent) => {
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  };

  document.addEventListener("mousemove", onMouseMove);
  document.addEventListener("mouseup", onMouseUp);
}

// Format Seconds into M:SS strings
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// -------------------------------------------------------------
// Interactive Tab Switcher
// -------------------------------------------------------------
function switchTab(tabId) {
  contentViews.forEach(view => {
    view.classList.remove("active-view");
    if (view.id === `${tabId}-view`) {
      view.classList.add("active-view");
    }
  });

  // Reveal / Hide search input wrapper based on active page
  const searchWrapper = document.getElementById("search-bar-wrapper");
  if (tabId === "search") {
    searchWrapper.style.visibility = "visible";
    searchWrapper.style.opacity = "1";
    searchInput.focus();
  } else {
    searchWrapper.style.visibility = "hidden";
    searchWrapper.style.opacity = "0";
  }
}

// -------------------------------------------------------------
// Rendering Song lists (Grid, Slider, Table)
// -------------------------------------------------------------
function renderAllViews() {
  renderQuickPlayGrid();
  renderTrendingSlider();
  renderSongTable(songs);
  updateLikedSongsCount();
}

// 6 Quick-Access dashboard cards
function renderQuickPlayGrid() {
  const container = document.getElementById("quick-play-grid");
  container.innerHTML = "";
  
  songs.forEach((song, idx) => {
    const card = document.createElement("div");
    card.className = `quick-card ${idx === currentTrackIndex ? 'active-track' : ''}`;
    card.setAttribute("data-track-index", idx);
    
    card.innerHTML = `
      <div class="quick-card-art" style="background: ${song.gradient}">
        <i class="fa-solid fa-music" style="color: #000"></i>
      </div>
      <div class="quick-card-details">
        <h4>${song.title}</h4>
        <p>${song.artist}</p>
      </div>
      <button class="quick-play-hover-btn" aria-label="Play ${song.title}">
        <i class="fa-solid fa-play"></i>
      </button>
    `;
    
    // Play song on click
    card.addEventListener("click", (e) => {
      if (e.target.closest(".quick-play-hover-btn")) {
        loadTrack(idx, true);
      } else {
        loadTrack(idx, isPlaying);
      }
    });

    container.appendChild(card);
  });
}

// Trending horizontal cards slider list
function renderTrendingSlider() {
  const container = document.getElementById("trending-slider");
  container.innerHTML = "";

  songs.forEach((song, idx) => {
    const card = document.createElement("div");
    card.className = `music-card ${idx === currentTrackIndex ? 'active-track' : ''}`;
    card.setAttribute("data-track-index", idx);

    card.innerHTML = `
      <div class="music-card-art" style="background: ${song.gradient}">
        <i class="fa-solid fa-compact-disc" style="color: #000"></i>
        <button class="card-play-overlay-btn" aria-label="Play track"><i class="fa-solid fa-play"></i></button>
      </div>
      <h4>${song.title}</h4>
      <p>${song.artist}</p>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-play-overlay-btn")) {
        loadTrack(idx, true);
      } else {
        loadTrack(idx, isPlaying);
      }
    });

    container.appendChild(card);
  });

  // Slider buttons navigation listeners
  const trendPrev = document.getElementById("trend-prev");
  const trendNext = document.getElementById("trend-next");
  
  trendPrev.addEventListener("click", () => {
    container.scrollLeft -= 220;
  });
  trendNext.addEventListener("click", () => {
    container.scrollLeft += 220;
  });
}

// Primary Detailed Tracks Table
function renderSongTable(songArray) {
  const tableBody = document.getElementById("song-table-body");
  tableBody.innerHTML = "";

  if (songArray.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 30px; color: var(--text-secondary);">No matching cyberpunk soundtracks found.</td></tr>`;
    return;
  }

  songArray.forEach((song) => {
    const originalIndex = songs.findIndex(s => s.id === song.id);
    const row = document.createElement("tr");
    row.className = originalIndex === currentTrackIndex ? "active-track-row" : "";
    row.setAttribute("data-track-index", originalIndex);

    // Mock Date added
    const dateAdded = `May 20, 2026`;

    row.innerHTML = `
      <td class="col-index">
        <span class="index-number">${originalIndex + 1}</span>
        <i class="fa-solid fa-play index-play-icon"></i>
      </td>
      <td class="col-title">
        <div class="song-table-title-cell">
          <div class="table-thumbnail" style="background: ${song.gradient}">
            <i class="fa-solid fa-music" style="color: #000; font-size: 0.8rem"></i>
          </div>
          <div class="table-details">
            <span class="table-song-title">${song.title}</span>
            <span class="table-song-artist">${song.artist}</span>
          </div>
        </div>
      </td>
      <td class="col-album">${song.album}</td>
      <td class="col-date">${dateAdded}</td>
      <td class="col-time">${getMockDuration(originalIndex)}</td>
    `;

    row.addEventListener("click", (e) => {
      if (originalIndex === currentTrackIndex) {
        togglePlayPause();
      } else {
        loadTrack(originalIndex, true);
      }
    });

    tableBody.appendChild(row);
  });
}

function getMockDuration(index) {
  if (index === 0) return "4:00";
  if (index === 1) return "2:37";
  if (index === 2) return "2:44";
  return "2:30";
}

// Update Active/Playing CSS highlights across all lists
function updateActiveSongHighlight() {
  // Update dashboard quick grids
  document.querySelectorAll("#quick-play-grid .quick-card").forEach(c => {
    const idx = parseInt(c.getAttribute("data-track-index"));
    if (idx === currentTrackIndex) {
      c.classList.add("active-track");
    } else {
      c.classList.remove("active-track");
    }
  });

  // Update Slider cards
  document.querySelectorAll("#trending-slider .music-card").forEach(c => {
    const idx = parseInt(c.getAttribute("data-track-index"));
    if (idx === currentTrackIndex) {
      c.classList.add("active-track");
    } else {
      c.classList.remove("active-track");
    }
  });

  // Update Song Table rows
  document.querySelectorAll("#song-table-body tr").forEach(row => {
    const idx = parseInt(row.getAttribute("data-track-index"));
    if (idx === currentTrackIndex) {
      row.className = "active-track-row";
    } else {
      row.className = "";
    }
  });
}

// -------------------------------------------------------------
// Search Filter Capabilities
// -------------------------------------------------------------
function handleSearchQuery() {
  const query = searchInput.value.toLowerCase().trim();
  
  if (query === "") {
    searchClearBtn.style.display = "none";
    searchResultsWrapper.classList.add("hidden");
    genreGrid.classList.remove("hidden");
    return;
  }

  searchClearBtn.style.display = "block";
  genreGrid.classList.add("hidden");
  searchResultsWrapper.classList.remove("hidden");

  // Filtering songs array
  const filtered = songs.filter(song => 
    song.title.toLowerCase().includes(query) || 
    song.artist.toLowerCase().includes(query) ||
    song.album.toLowerCase().includes(query)
  );

  renderSearchResults(filtered);
}

function renderSearchResults(results) {
  searchResultsGrid.innerHTML = "";
  
  if (results.length === 0) {
    searchResultsGrid.innerHTML = `<p style="color: var(--text-secondary); padding: 10px;">No matching songs found for "${searchInput.value}"</p>`;
    return;
  }

  results.forEach(song => {
    const originalIndex = songs.findIndex(s => s.id === song.id);
    const resultItem = document.createElement("div");
    resultItem.className = `quick-card ${originalIndex === currentTrackIndex ? 'active-track' : ''}`;
    resultItem.setAttribute("data-track-index", originalIndex);

    resultItem.innerHTML = `
      <div class="quick-card-art" style="background: ${song.gradient}">
        <i class="fa-solid fa-compact-disc" style="color: #000"></i>
      </div>
      <div class="quick-card-details">
        <h4>${song.title}</h4>
        <p>${song.artist} • ${song.album}</p>
      </div>
      <button class="quick-play-hover-btn" aria-label="Play track"><i class="fa-solid fa-play"></i></button>
    `;

    resultItem.addEventListener("click", (e) => {
      if (e.target.closest(".quick-play-hover-btn")) {
        loadTrack(originalIndex, true);
      } else {
        loadTrack(originalIndex, isPlaying);
      }
    });

    searchResultsGrid.appendChild(resultItem);
  });
}

// -------------------------------------------------------------
// Playlists Sidebar Filter Lists
// -------------------------------------------------------------
function filterPlaylistView(playlistId) {
  // If "all" is active, render all songs
  if (playlistId === "all") {
    renderSongTable(songs);
    return;
  }

  // Filter mock logic based on playlist theme mapping
  let playlistFiltered = [];
  if (playlistId === "neon-drive") {
    // "Where I Stand" & "Back To The Start"
    playlistFiltered = [songs[0], songs[3]];
  } else if (playlistId === "chill-step") {
    // "After All This Time"
    playlistFiltered = [songs[1]];
  } else if (playlistId === "retro-wave") {
    // "Time of Your Life"
    playlistFiltered = [songs[2]];
  }

  renderSongTable(playlistFiltered);
}

// -------------------------------------------------------------
// Favorite Likes Engine
// -------------------------------------------------------------
function toggleLikeActiveTrack() {
  toggleLikeTrackIndex(currentTrackIndex);
}

function toggleLikeTrackIndex(index) {
  const song = songs[index];
  song.liked = !song.liked;
  
  if (index === currentTrackIndex) {
    updateLikedIconUI();
  }

  updateLikedSongsCount();
  saveSettingsToStorage();
}

function updateLikedIconUI() {
  const currentSong = songs[currentTrackIndex];
  if (currentSong.liked) {
    playerHeartBtn.className = "player-icon-btn liked-active";
    playerHeartBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    
    panelLikeBtn.className = "panel-action-icon liked-active";
    panelLikeBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
  } else {
    playerHeartBtn.className = "player-icon-btn";
    playerHeartBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    
    panelLikeBtn.className = "panel-action-icon";
    panelLikeBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
  }
}

function updateLikedSongsCount() {
  const likedCountText = document.getElementById("liked-count-text");
  const count = songs.filter(s => s.liked).length;
  if (likedCountText) {
    likedCountText.innerText = count;
  }
}

// -------------------------------------------------------------
// Draggable floating Mini-Player
// -------------------------------------------------------------
function toggleMiniPlayer() {
  miniPlayer.classList.toggle("hidden");
  // Set initial floating location if not dragged yet
  if (!miniPlayer.classList.contains("hidden") && !miniPlayer.style.top) {
    miniPlayer.style.bottom = "110px";
    miniPlayer.style.right = "32px";
    miniPlayer.style.top = "auto";
    miniPlayer.style.left = "auto";
  }
}

function setupDraggableMiniPlayer() {
  let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  
  const dragMouseDown = (e) => {
    // Avoid dragging if hitting buttons
    if (e.target.closest("button") || e.target.closest(".mini-progress-container")) return;
    
    e = e || window.event;
    e.preventDefault();
    
    // Get mouse position at startup
    pos3 = e.clientX;
    pos4 = e.clientY;
    
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
  };

  const elementDrag = (e) => {
    e = e || window.event;
    e.preventDefault();
    
    // Calculate new cursor coordinates
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    
    // Set position
    let newTop = miniPlayer.offsetTop - pos2;
    let newLeft = miniPlayer.offsetLeft - pos1;

    // Prevent dragging outside viewport boundaries
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const playerWidth = miniPlayer.offsetWidth;
    const playerHeight = miniPlayer.offsetHeight;

    if (newLeft < 0) newLeft = 0;
    if (newTop < 0) newTop = 0;
    if (newLeft + playerWidth > screenWidth) newLeft = screenWidth - playerWidth;
    if (newTop + playerHeight > screenHeight - 90) newTop = screenHeight - 90 - playerHeight;

    miniPlayer.style.top = `${newTop}px`;
    miniPlayer.style.left = `${newLeft}px`;
    miniPlayer.style.bottom = "auto";
    miniPlayer.style.right = "auto";
  };

  const closeDragElement = () => {
    document.onmouseup = null;
    document.onmousemove = null;
  };

  miniPlayer.onmousedown = dragMouseDown;

  // Touch Support for mobile dragging
  miniPlayer.addEventListener("touchstart", (e) => {
    if (e.target.closest("button") || e.target.closest(".mini-progress-container")) return;
    const touch = e.touches[0];
    pos3 = touch.clientX;
    pos4 = touch.clientY;
  }, { passive: true });

  miniPlayer.addEventListener("touchmove", (e) => {
    if (e.target.closest("button") || e.target.closest(".mini-progress-container")) return;
    const touch = e.touches[0];
    
    pos1 = pos3 - touch.clientX;
    pos2 = pos4 - touch.clientY;
    pos3 = touch.clientX;
    pos4 = touch.clientY;

    let newTop = miniPlayer.offsetTop - pos2;
    let newLeft = miniPlayer.offsetLeft - pos1;
    
    miniPlayer.style.top = `${newTop}px`;
    miniPlayer.style.left = `${newLeft}px`;
    miniPlayer.style.bottom = "auto";
    miniPlayer.style.right = "auto";
  }, { passive: true });
}

// -------------------------------------------------------------
// Dynamic Theme Colors Glow & Layout transitions
// -------------------------------------------------------------
function updateThemeColors(track) {
  // Shifting neon color values inside root CSS variables
  document.documentElement.style.setProperty("--neon-green", track.themeColor);
  document.documentElement.style.setProperty("--neon-green-glow", track.glowColor);
  document.documentElement.style.setProperty("--neon-cyan", track.secondaryColor);
  
  // Transition background backdrop radial lighting
  glowBackdrop.style.background = `radial-gradient(circle at 50% 30%, ${track.glowColor} 0%, rgba(6, 6, 8, 0) 70%)`;
}

// Keyboard shortcuts mapping
function handleKeyboardShortcuts(e) {
  // Avoid triggers if searching or editing inputs
  if (document.activeElement.tagName === "INPUT") return;

  switch (e.code) {
    case "Space":
      e.preventDefault();
      togglePlayPause();
      break;
    case "ArrowLeft":
      e.preventDefault();
      audio.currentTime = Math.max(0, audio.currentTime - 5);
      break;
    case "ArrowRight":
      e.preventDefault();
      audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
      break;
    case "ArrowUp":
      e.preventDefault();
      setVolume(volume + 0.1);
      break;
    case "ArrowDown":
      e.preventDefault();
      setVolume(volume - 0.1);
      break;
    case "KeyM":
      toggleMute();
      break;
    case "KeyN":
      nextTrack();
      break;
    case "KeyP":
      prevTrack();
      break;
    case "KeyS":
      toggleShuffle();
      break;
    case "KeyR":
      toggleRepeat();
      break;
  }
}

// -------------------------------------------------------------
// Interactive Background Canvas Particles
// -------------------------------------------------------------
let canvas, ctx, particles = [];

function initBackgroundParticles() {
  canvas = document.getElementById("particles-canvas");
  ctx = canvas.getContext("2d");

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Generate 45 particles
  for (let i = 0; i < 45; i++) {
    particles.push(createParticle());
  }

  animateParticles();
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: canvas.height + Math.random() * 100,
    size: Math.random() * 4 + 1,
    speedY: Math.random() * 0.8 + 0.2,
    speedX: (Math.random() - 0.5) * 0.4,
    color: Math.random() > 0.5 ? "neon-green" : "neon-cyan",
    alpha: Math.random() * 0.4 + 0.1
  };
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const activeTrack = songs[currentTrackIndex];
  const speedMultiplier = isPlaying ? 2.5 : 0.8;
  const sizeMultiplier = isPlaying ? 1.4 : 1.0;

  particles.forEach(p => {
    // Draw bubble particle
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * sizeMultiplier, 0, Math.PI * 2);
    
    // Choose active gradient color
    const colorHex = p.color === "neon-green" ? activeTrack.themeColor : activeTrack.secondaryColor;
    
    ctx.fillStyle = colorHex;
    ctx.globalAlpha = p.alpha;
    ctx.shadowBlur = isPlaying ? 10 : 2;
    ctx.shadowColor = colorHex;
    ctx.fill();

    // Update positions
    p.y -= p.speedY * speedMultiplier;
    p.x += p.speedX;

    // Reset loop if particle escapes top bounds
    if (p.y < -10) {
      p.y = canvas.height + Math.random() * 100;
      p.x = Math.random() * canvas.width;
      p.alpha = Math.random() * 0.4 + 0.1;
    }
  });

  // Clear shadows for other canvas redraws
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;

  // Real-time animation visualizer bar height updates (Detailed panel bars)
  if (isPlaying && nowPlayingPanel.classList.contains("panel-open")) {
    const bars = document.querySelectorAll(".wave-bar");
    bars.forEach(bar => {
      // Modulate heights slightly to make visualizer look interactive
      const baseHeight = parseInt(bar.style.getPropertyValue("--h"));
      const modulation = Math.sin(Date.now() * 0.005 + baseHeight) * 15;
      const height = Math.max(10, Math.min(80, baseHeight + modulation));
      bar.style.height = `${height}px`;
    });
  }

  requestAnimationFrame(animateParticles);
}
