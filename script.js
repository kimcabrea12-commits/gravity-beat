const STORAGE_KEY = "gravity_beat_save_v1";

const SONGS = [
  {
    id: 1,
    title: "Inplusmusic",
    artist: "Inplusmusic",
    difficulty: "Medium",
    bpm: 120,
    url: "https://files.catbox.moe/53lk8s.mp3",
    color: "#38d9a9",
    unlocked: true,
    price: 0,
    diamonds: 0,
    highScore: 0,
    stars: 0
  },
  {
    id: 2,
    title: "The Mountain Synth",
    artist: "The Mountain",
    difficulty: "Hard",
    bpm: 128,
    url: "https://files.catbox.moe/unbinn.mp3",
    color: "#ffd166",
    unlocked: true,
    price: 0,
    diamonds: 0,
    highScore: 0,
    stars: 0
  },
  {
    id: 3,
    title: "Vibe mode Pop",
    artist: "Vibemode",
    difficulty: "Medium",
    bpm: 122,
    url: "https://files.catbox.moe/c4lhd6.mp3",
    color: "#ff758f",
    unlocked: true,
    price: 0,
    diamonds: 0,
    highScore: 0,
    stars: 0
  },
  {
    id: 4,
    title: "Romantic Piano",
    artist: "Atlasaudio",
    difficulty: "Slow",
    bpm: 78,
    url: "https://files.catbox.moe/k44r7w.mp3",
    color: "#a29bfe",
    unlocked: true,
    price: 0,
    diamonds: 0,
    highScore: 0,
    stars: 0
  },
  {
    id: 5,
    title: "Andriih Piano",
    artist: "Andriih",
    difficulty: "Slow",
    bpm: 84,
    url: "https://files.catbox.moe/oc9wxz.mp3",
    color: "#74c0fc",
    unlocked: true,
    price: 0,
    diamonds: 0,
    highScore: 0,
    stars: 0
  },
  {
    id: 6,
    title: "Atlasaudio Piano",
    artist: "Atlasaudio",
    difficulty: "Medium",
    bpm: 112,
    url: "https://files.catbox.moe/o36yzr.mp3",
    color: "#63e6be",
    unlocked: true,
    price: 0,
    diamonds: 0,
    highScore: 0,
    stars: 0
  },
  {
    id: 7,
    title: "EDM Celtic Music",
    artist: "Celtic Pulse",
    difficulty: "Hard",
    bpm: 138,
    url: "https://files.catbox.moe/acz390.mp3",
    color: "#f783ac",
    unlocked: false,
    price: 650,
    diamonds: 4,
    highScore: 0,
    stars: 0
  },
  {
    id: 8,
    title: "Apalon beats Phone",
    artist: "Apalon",
    difficulty: "Hard",
    bpm: 142,
    url: "https://files.catbox.moe/8bemro.mp3",
    color: "#ffa94d",
    unlocked: false,
    price: 900,
    diamonds: 7,
    highScore: 0,
    stars: 0
  },
  {
    id: 9,
    title: "EDM Short",
    artist: "Pulse Lab",
    difficulty: "Medium",
    bpm: 126,
    url: "https://files.catbox.moe/t16659.mp3",
    color: "#4dabf7",
    unlocked: false,
    price: 550,
    diamonds: 3,
    highScore: 0,
    stars: 0
  },
  {
    id: 10,
    title: "We Own the Night",
    artist: "Nightwave",
    difficulty: "Hard",
    bpm: 146,
    url: "https://files.catbox.moe/m1raql.mp3",
    color: "#e599f7",
    unlocked: false,
    price: 1200,
    diamonds: 10,
    highScore: 0,
    stars: 0
  },
  {
    id: 11,
    title: "Whistling",
    artist: "Catbox Audio",
    difficulty: "Medium",
    bpm: 118,
    url: "https://files.catbox.moe/8cyexh.mp3",
    color: "#3bc9db",
    unlocked: false,
    price: 500,
    diamonds: 2,
    highScore: 0,
    stars: 0
  },
  {
    id: 12,
    title: "After the Lights",
    artist: "Catbox Audio",
    difficulty: "Medium",
    bpm: 124,
    url: "https://files.catbox.moe/ciqztj.mp3",
    color: "#f06595",
    unlocked: false,
    price: 650,
    diamonds: 3,
    highScore: 0,
    stars: 0
  },
  {
    id: 13,
    title: "Dance Under the Moonlight",
    artist: "Catbox Audio",
    difficulty: "Slow",
    bpm: 82,
    url: "https://files.catbox.moe/80qo4d.mp3",
    color: "#9775fa",
    unlocked: false,
    price: 450,
    diamonds: 2,
    highScore: 0,
    stars: 0
  },
  {
    id: 14,
    title: "Goes My Heart",
    artist: "Catbox Audio",
    difficulty: "Slow",
    bpm: 76,
    url: "https://files.catbox.moe/hxznpz.mp3",
    color: "#ff8787",
    unlocked: false,
    price: 500,
    diamonds: 3,
    highScore: 0,
    stars: 0
  },
  {
    id: 15,
    title: "K-pop",
    artist: "Catbox Audio",
    difficulty: "Hard",
    bpm: 134,
    url: "https://files.catbox.moe/ppx9yl.mp3",
    color: "#ff6b6b",
    unlocked: false,
    price: 950,
    diamonds: 6,
    highScore: 0,
    stars: 0
  },
  {
    id: 16,
    title: "The Mountain Drum",
    artist: "The Mountain",
    difficulty: "Hard",
    bpm: 140,
    url: "https://files.catbox.moe/k1xmbm.mp3",
    color: "#fcc419",
    unlocked: false,
    price: 1100,
    diamonds: 8,
    highScore: 0,
    stars: 0
  },
  {
    id: 17,
    title: "Romantic Ukelele",
    artist: "Catbox Audio",
    difficulty: "Medium",
    bpm: 110,
    url: "https://files.catbox.moe/bk6ggn.mp3",
    color: "#69db7c",
    unlocked: false,
    price: 600,
    diamonds: 3,
    highScore: 0,
    stars: 0
  },
  {
    id: 18,
    title: "Nastelbom Romantic",
    artist: "Nastelbom",
    difficulty: "Slow",
    bpm: 80,
    url: "https://files.catbox.moe/dcc0a1.mp3",
    color: "#da77f2",
    unlocked: false,
    price: 550,
    diamonds: 3,
    highScore: 0,
    stars: 0
  },
  {
    id: 19,
    title: "Christmas Upbeat Funk",
    artist: "Holiday Groove",
    difficulty: "Hard",
    bpm: 136,
    url: "https://files.catbox.moe/8vok09.mp3",
    color: "#51cf66",
    unlocked: false,
    price: 1050,
    diamonds: 7,
    highScore: 0,
    stars: 0
  },
  {
    id: 20,
    title: "Christmas Tune",
    artist: "Holiday Bell",
    difficulty: "Hard",
    bpm: 132,
    url: "https://files.catbox.moe/h0un94.mp3",
    color: "#ff922b",
    unlocked: false,
    price: 1000,
    diamonds: 7,
    highScore: 0,
    stars: 0
  }
];

const SHOP_CHARACTERS = [
  {
    id: "cube",
    name: "Pulse Cube",
    icon: "💠",
    price: 0,
    diamonds: 0,
    owned: true
  },
  {
    id: "orb",
    name: "Sonic Orb",
    icon: "🔮",
    price: 550,
    diamonds: 3,
    owned: false
  },
  {
    id: "star",
    name: "Nova Star",
    icon: "⭐",
    price: 850,
    diamonds: 6,
    owned: false
  },
  {
    id: "cat",
    name: "Beat Cat",
    icon: "🐱",
    price: 1250,
    diamonds: 10,
    owned: false
  },
  {
    id: "bot",
    name: "Cyber Bot",
    icon: "🤖",
    price: 1500,
    diamonds: 11,
    owned: false
  },
  {
    id: "dragon",
    name: "Flame Dragon",
    icon: "🐉",
    price: 2000,
    diamonds: 15,
    owned: false
  }
];

const SHOP_TILES = [
  {
    id: "neon",
    name: "Aqua Neon",
    icon: "🟦",
    price: 0,
    diamonds: 0,
    owned: true,
    primary: "#48cae4",
    secondary: "#ff2a9d"
  },
  {
    id: "sunset",
    name: "Sunset Prism",
    icon: "🟧",
    price: 600,
    diamonds: 4,
    owned: false,
    primary: "#ff9f1c",
    secondary: "#e71d36"
  },
  {
    id: "emerald",
    name: "Cyber Mint",
    icon: "🟩",
    price: 950,
    diamonds: 7,
    owned: false,
    primary: "#06d6a0",
    secondary: "#8338ec"
  },
  {
    id: "royal",
    name: "Gold & Violet",
    icon: "🟨",
    price: 1400,
    diamonds: 10,
    owned: false,
    primary: "#ffd166",
    secondary: "#b5179e"
  },
  {
    id: "festive",
    name: "Festive Berry",
    icon: "🎄",
    price: 1600,
    diamonds: 12,
    owned: false,
    primary: "#38d9a9",
    secondary: "#ff6b6b"
  },
  {
    id: "plasma",
    name: "Voltage Pulse",
    icon: "⚡",
    price: 1900,
    diamonds: 14,
    owned: false,
    primary: "#00f5ff",
    secondary: "#ffbe0b"
  }
];

const SHOP_ITEMS = [
  {
    id: "coin_pack",
    name: "Coin Stash (+250 🪙)",
    icon: "🪙",
    price: 0,
    diamonds: 2,
    rewardCoins: 250,
    rewardDiamonds: 0
  },
  {
    id: "diamond_pack",
    name: "Gem Shard (+3 💎)",
    icon: "💎",
    price: 450,
    diamonds: 0,
    rewardCoins: 0,
    rewardDiamonds: 3
  },
  {
    id: "combo_bundle",
    name: "Rhythm Crate (+400 🪙 & +4 💎)",
    icon: "🎁",
    price: 600,
    diamonds: 3,
    rewardCoins: 400,
    rewardDiamonds: 4
  }
];

const state = {
  coins: 0,
  diamonds: 0,
  bestScore: 0,
  equippedChar: "cube",
  equippedTile: "neon",
  currentTab: "all",
  shopCat: "characters",
  ambientEnabled: true,
  muted: false,
  controlMode: "auto",
  doubleTapSensitivity: "normal"
};

let warningTimeout = null;
let pendingOrientationMode = null;

function isMobilePhoneDevice() {
  const ua = navigator.userAgent || "";
  const isMobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const coarsePointer =
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  return (
    (isMobileUa || coarsePointer) &&
    Math.min(window.innerWidth, window.innerHeight) <= 900
  );
}

function isPortraitPhone() {
  return isMobilePhoneDevice() && window.innerHeight > window.innerWidth;
}

function applyOrientationForMode(mode) {
  pendingOrientationMode = mode;
  try {
    if (!isMobilePhoneDevice()) return;
    if (mode === "landscape") {
      if (screen.orientation && typeof screen.orientation.lock === "function") {
        const promise = screen.orientation.lock("landscape");
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {});
        }
      }
    } else if (mode === "portrait") {
      if (screen.orientation && typeof screen.orientation.lock === "function") {
        const promise = screen.orientation.lock("portrait");
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {});
        }
      } else if (
        screen.orientation &&
        typeof screen.orientation.unlock === "function"
      ) {
        screen.orientation.unlock();
      }
    }
  } catch (_) {}
}

const splashScreen = document.getElementById("splash-screen");
const hubScreen = document.getElementById("hub-screen");
const gameScreen = document.getElementById("game-screen");
const bgCanvas = document.getElementById("bg-canvas");
const bgCtx = bgCanvas ? bgCanvas.getContext("2d") : null;
const gameCanvas = document.getElementById("game-canvas");
const gCtx = gameCanvas ? gameCanvas.getContext("2d") : null;

function syncPhoneStageOrientation() {
  if (!gameScreen) return;
  const activeGame = gameScreen.classList.contains("active");
  const rotateNow = activeGame && isPortraitPhone();
  const chips = gameScreen.querySelectorAll(
    "#hud-phase, #hud-gravity, .status-chip"
  );

  if (!rotateNow) {
    gameScreen.classList.remove("phone-rotated-landscape");
    document.body.classList.remove("phone-game-landscape");
    document.documentElement.classList.remove("phone-game-landscape");
    gameScreen.style.transform = "";
    gameScreen.style.transformOrigin = "";
    gameScreen.style.width = "";
    gameScreen.style.height = "";
    gameScreen.style.position = "";
    gameScreen.style.top = "";
    gameScreen.style.left = "";
    chips.forEach((chip) => {
      chip.style.position = "";
      chip.style.top = "";
      chip.style.marginTop = "";
    });
    return;
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  gameScreen.classList.add("phone-rotated-landscape");
  document.body.classList.add("phone-game-landscape");
  document.documentElement.classList.add("phone-game-landscape");
  gameScreen.style.position = "fixed";
  gameScreen.style.top = `${(vh - vw) * 0.5}px`;
  gameScreen.style.left = `${(vw - vh) * 0.5}px`;
  gameScreen.style.width = `${vh}px`;
  gameScreen.style.height = `${vw}px`;
  gameScreen.style.transformOrigin = "center center";
  gameScreen.style.transform = "rotate(90deg)";

  chips.forEach((chip) => {
    chip.style.position = "relative";
    chip.style.setProperty("top", "-4px", "important");
    chip.style.setProperty("margin-top", "0px", "important");
  });
}

function resizeCanvases() {
  const rotatedGame =
    gameScreen && gameScreen.classList.contains("active") && isPortraitPhone();
  const gameW = rotatedGame ? window.innerHeight : window.innerWidth;
  const gameH = rotatedGame ? window.innerWidth : window.innerHeight;

  if (bgCanvas) {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  if (gameCanvas) {
    gameCanvas.width = gameW;
    gameCanvas.height = gameH;
  }
}

window.addEventListener(
  "touchstart",
  () => {
    if (pendingOrientationMode) {
      applyOrientationForMode(pendingOrientationMode);
    }
  },
  { passive: true }
);

function showMoneyWarning(msg = "Insufficient money!") {
  playSfx("hurt");
  let banner = document.getElementById("insufficient-money-toast");
  if (!banner) {
    banner = document.createElement("div");
    banner.id = "insufficient-money-toast";
    banner.style.cssText = [
      "position:fixed",
      "top:18px",
      "left:50%",
      "transform:translateX(-50%)",
      "z-index:9999",
      "background:rgba(255,42,85,0.95)",
      "color:#ffffff",
      "border:1px solid rgba(255,255,255,0.35)",
      "border-radius:10px",
      "padding:10px 18px",
      "font-family:Orbitron,sans-serif",
      "font-size:12px",
      "font-weight:800",
      "letter-spacing:0.6px",
      "box-shadow:0 8px 24px rgba(0,0,0,0.45)",
      "pointer-events:none",
      "transition:opacity 0.2s ease"
    ].join(";");
    document.body.appendChild(banner);
  }
  banner.textContent = `⚠ ${msg}`;
  banner.style.opacity = "1";
  banner.style.display = "block";
  if (warningTimeout) clearTimeout(warningTimeout);
  warningTimeout = setTimeout(() => {
    banner.style.opacity = "0";
    setTimeout(() => {
      banner.style.display = "none";
    }, 200);
  }, 1800);
}

function saveGameData() {
  try {
    const payload = {
      coins: state.coins,
      diamonds: state.diamonds,
      bestScore: state.bestScore,
      equippedChar: state.equippedChar,
      equippedTile: state.equippedTile,
      ambientEnabled: state.ambientEnabled,
      muted: state.muted,
      controlMode: state.controlMode,
      doubleTapSensitivity: state.doubleTapSensitivity,
      ownedChars: SHOP_CHARACTERS.filter((c) => c.owned).map((c) => c.id),
      ownedTiles: SHOP_TILES.filter((t) => t.owned).map((t) => t.id),
      songs: SONGS.filter(
        (s) => typeof s.url === "string" && s.url.startsWith("http")
      ).map((s) => ({
        id: s.id,
        unlocked: s.unlocked,
        highScore: s.highScore,
        stars: s.stars
      }))
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {}
}

function loadGameData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.coins === "number") state.coins = data.coins;
    if (typeof data.diamonds === "number") state.diamonds = data.diamonds;
    if (typeof data.bestScore === "number") state.bestScore = data.bestScore;
    if (typeof data.equippedChar === "string")
      state.equippedChar = data.equippedChar;
    if (typeof data.equippedTile === "string")
      state.equippedTile = data.equippedTile;
    if (typeof data.ambientEnabled === "boolean")
      state.ambientEnabled = data.ambientEnabled;
    if (typeof data.muted === "boolean") state.muted = data.muted;
    if (typeof data.controlMode === "string")
      state.controlMode = data.controlMode;
    if (
      typeof data.doubleTapSensitivity === "string" &&
      ["relaxed", "normal", "fast"].includes(data.doubleTapSensitivity)
    ) {
      state.doubleTapSensitivity = data.doubleTapSensitivity;
    }

    if (Array.isArray(data.ownedChars)) {
      SHOP_CHARACTERS.forEach((c) => {
        if (data.ownedChars.includes(c.id)) c.owned = true;
      });
    }
    if (Array.isArray(data.ownedTiles)) {
      SHOP_TILES.forEach((t) => {
        if (data.ownedTiles.includes(t.id)) t.owned = true;
      });
    }
    if (Array.isArray(data.songs)) {
      data.songs.forEach((savedSong) => {
        const match = SONGS.find((s) => s.id === savedSong.id);
        if (match) {
          if (typeof savedSong.unlocked === "boolean")
            match.unlocked = savedSong.unlocked;
          if (typeof savedSong.highScore === "number") {
            match.highScore = savedSong.highScore;
            if (match.highScore > state.bestScore)
              state.bestScore = match.highScore;
          }
          if (typeof savedSong.stars === "number")
            match.stars = savedSong.stars;
        }
      });
    }
  } catch (_) {}
}

let audioCtx = null;
let ambientTimer = null;
let ambientPlaying = false;
let ambientStep = 0;

const previewAudio = new Audio();
previewAudio.crossOrigin = "anonymous";
previewAudio.preload = "auto";
let previewingSongId = null;

const gameAudio = new Audio();
gameAudio.crossOrigin = "anonymous";
gameAudio.preload = "auto";

const preloadedTracks = new Map();

function preloadAllSongs() {
  if (!Array.isArray(SONGS)) return;
  SONGS.forEach((song) => {
    if (!song || !song.url || preloadedTracks.has(song.url)) return;
    try {
      const a = new Audio();
      a.crossOrigin = "anonymous";
      a.preload = "auto";
      a.src = song.url;
      a.load();
      preloadedTracks.set(song.url, a);
    } catch (_) {}
  });
}

function attachAntiPauseHandlers(audioEl, isGameplay) {
  if (!audioEl) return;

  audioEl.addEventListener("waiting", () => {
    if (isGameplay && (!isGameRunning || isPaused || isCountingDown)) return;
    if (audioEl.readyState >= 2) {
      audioEl.play().catch(() => {});
    }
  });

  audioEl.addEventListener("stalled", () => {
    if (isGameplay && (!isGameRunning || isPaused || isCountingDown)) return;
    if (audioEl.src) {
      audioEl.load();
      audioEl.play().catch(() => {});
    }
  });

  audioEl.addEventListener("canplaythrough", () => {
    if (
      isGameplay &&
      isGameRunning &&
      !isPaused &&
      !isCountingDown &&
      audioEl.paused
    ) {
      audioEl.play().catch(() => {});
    }
  });
}

attachAntiPauseHandlers(previewAudio, false);
attachAntiPauseHandlers(gameAudio, true);

function preloadSongAudio(song) {
  if (!song || !song.url) return;
  if (!preloadedTracks.has(song.url)) {
    try {
      const a = new Audio();
      a.crossOrigin = "anonymous";
      a.preload = "auto";
      a.src = song.url;
      a.load();
      preloadedTracks.set(song.url, a);
    } catch (_) {}
  }
  if (gameAudio.src !== song.url) {
    gameAudio.src = song.url;
    gameAudio.load();
  }
}

function ensureAudioContext() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!audioCtx && AC) audioCtx = new AC();
  if (audioCtx && audioCtx.state === "suspended")
    audioCtx.resume().catch(() => {});
}

window.addEventListener(
  "pointerdown",
  () => {
    ensureAudioContext();
  },
  { once: true, passive: true }
);

function startAmbientLoop() {
  if (
    !state.ambientEnabled ||
    state.muted ||
    ambientPlaying ||
    !previewAudio.paused ||
    !gameAudio.paused
  )
    return;
  ensureAudioContext();
  ambientPlaying = true;
  const chords = [
    [261.63, 329.63, 392.0],
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [196.0, 246.94, 293.66]
  ];
  ambientTimer = setInterval(() => {
    if (
      !state.ambientEnabled ||
      state.muted ||
      !previewAudio.paused ||
      !gameAudio.paused ||
      !audioCtx
    ) {
      stopAmbientLoop();
      return;
    }
    const now = audioCtx.currentTime;
    const chord = chords[Math.floor(ambientStep / 4) % chords.length];
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(chord[ambientStep % chord.length], now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.035, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.68);
    ambientStep++;
  }, 520);
}

function stopAmbientLoop() {
  ambientPlaying = false;
  if (ambientTimer) {
    clearInterval(ambientTimer);
    ambientTimer = null;
  }
}

function playSfx(type) {
  if (state.muted) return;
  ensureAudioContext();
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const cfg = {
    jump: ["triangle", 360, 720, 0.12, 0.09],
    flip: ["sine", 560, 280, 0.12, 0.08],
    gravity: ["sawtooth", 170, 720, 0.14, 0.28],
    hurt: ["sawtooth", 140, 55, 0.2, 0.22],
    coin: ["sine", 880, 1320, 0.1, 0.1]
  }[type] || ["triangle", 360, 720, 0.12, 0.09];
  osc.type = cfg[0];
  osc.frequency.setValueAtTime(cfg[1], now);
  osc.frequency.exponentialRampToValueAtTime(
    Math.max(40, cfg[2]),
    now + cfg[4]
  );
  gain.gain.setValueAtTime(cfg[3], now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + cfg[4] + 0.02);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + cfg[4] + 0.03);
}

let bgPhase = 0;
function renderBgLoop() {
  if (bgCtx && bgCanvas) {
    bgPhase += 0.02;
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    bgCtx.strokeStyle = "rgba(0, 245, 255, 0.14)";
    bgCtx.lineWidth = 2;
    bgCtx.beginPath();
    for (let x = 0; x <= bgCanvas.width; x += 24) {
      const y =
        bgCanvas.height * 0.5 - Math.abs(Math.sin(x * 0.006 + bgPhase)) * 60;
      if (x === 0) bgCtx.moveTo(x, y);
      else bgCtx.lineTo(x, y);
    }
    bgCtx.stroke();
  }
  requestAnimationFrame(renderBgLoop);
}

let splashDone = false;

function showScreen(el) {
  [splashScreen, hubScreen, gameScreen].forEach(
    (s) => s && s.classList.remove("active")
  );
  if (el) el.classList.add("active");
  if (el === gameScreen) {
    applyOrientationForMode("landscape");
  } else {
    applyOrientationForMode("portrait");
  }
  syncPhoneStageOrientation();
  resizeCanvases();
}

function enterHubNow() {
  if (splashDone) return;
  splashDone = true;
  showScreen(hubScreen);
  renderSongList();
  updateCurrencyUI();
  startAmbientLoop();
  preloadAllSongs();
}

function runSplashSequence() {
  const start = performance.now();
  const duration = 1800;
  const fill = document.getElementById("loader-fill");
  const txt = document.getElementById("loader-text");
  function step(now) {
    if (splashDone) return;
    const pct = Math.min(100, Math.floor(((now - start) / duration) * 100));
    if (fill) fill.style.width = `${pct}%`;
    if (txt) txt.textContent = `Loading ${pct}%`;
    if (now - start < duration) requestAnimationFrame(step);
    else enterHubNow();
  }
  requestAnimationFrame(step);
}

const skipBtn = document.getElementById("btn-enter-now");
if (skipBtn) skipBtn.addEventListener("click", enterHubNow);

function updateCurrencyUI() {
  const coinEl = document.getElementById("coin-count");
  const starEl = document.getElementById("total-stars");
  const mileEl = document.getElementById("milestone-fill");
  if (coinEl) {
    coinEl.textContent = `${state.coins} • ${state.diamonds} 💎`;
  }
  const stars = SONGS.reduce((a, b) => a + b.stars, 0);
  const max = SONGS.length * 3;
  if (starEl) starEl.textContent = `${stars} / ${max}`;
  if (mileEl) mileEl.style.width = `${(stars / max) * 100}%`;

  const oldFixed = document.getElementById("home-high-score");
  if (oldFixed) oldFixed.remove();

  if (starEl && starEl.parentElement) {
    let bestEl = document.getElementById("inline-best-score");
    if (!bestEl) {
      bestEl = document.createElement("span");
      bestEl.id = "inline-best-score";
      bestEl.style.cssText =
        "margin-left:8px;font-size:12px;font-weight:800;color:#ffd166;";
      starEl.parentElement.appendChild(bestEl);
    }
    bestEl.textContent = `• 🏆 Best: ${state.bestScore}`;
  }
}

function formatCostLabel(item) {
  const parts = [];
  if (item.price > 0) parts.push(`${item.price} 🪙`);
  if (item.diamonds > 0) parts.push(`${item.diamonds} 💎`);
  return parts.length ? `BUY • ${parts.join(" + ")}` : "FREE";
}

function canAffordItem(item) {
  return (
    state.coins >= (item.price || 0) && state.diamonds >= (item.diamonds || 0)
  );
}

function spendForItem(item) {
  state.coins -= item.price || 0;
  state.diamonds -= item.diamonds || 0;
}

function toggleSongPreview(song) {
  const statusEl = document.getElementById("preview-status");
  if (previewingSongId === song.id && !previewAudio.paused) {
    previewAudio.pause();
    previewingSongId = null;
    if (statusEl)
      statusEl.textContent =
        "Ambient Loop Active • Tap any song icon to preview";
    startAmbientLoop();
    renderSongList();
    return;
  }
  stopAmbientLoop();
  if (previewAudio.src !== song.url) {
    previewAudio.src = song.url;
    previewAudio.load();
  }
  previewAudio.currentTime = 0;
  previewAudio.play().catch(() => {});
  previewingSongId = song.id;
  if (statusEl)
    statusEl.textContent = `🎵 Previewing: ${song.title} (${song.difficulty})`;
  renderSongList();
}

function renderSongList() {
  const list = document.getElementById("song-list");
  if (!list) return;
  list.innerHTML = "";
  SONGS.filter((s) =>
    state.currentTab === "unlocked" ? s.unlocked : true
  ).forEach((song) => {
    const isPrev = previewingSongId === song.id && !previewAudio.paused;
    const hearts = song.difficulty === "Hard" ? 1 : 3;
    const card = document.createElement("div");
    card.className = `song-card ${isPrev ? "previewing" : ""}`;
    const stars = [1, 2, 3]
      .map((n) => `<span class="${n <= song.stars ? "earned" : ""}">★</span>`)
      .join("");
    const lockedLabel = [
      song.price > 0 ? `${song.price} 🪙` : "",
      song.diamonds > 0 ? `${song.diamonds} 💎` : ""
    ]
      .filter(Boolean)
      .join(" + ");

    card.innerHTML = `
      <div class="song-left">
        <div class="preview-disc" style="background:${song.color}">
          <span class="diff-pill diff-${song.difficulty.toLowerCase()}">${song.difficulty}</span>
          <div class="disc-circle">${isPrev ? "⏸" : "▶"}</div>
        </div>
        <div class="song-info">
          <h3>${song.title}</h3>
          <div class="song-meta">${song.artist} • ${song.bpm} BPM • Best: ${song.highScore}</div>
          <div class="song-stars">${stars}</div>
        </div>
      </div>
      <div class="song-right">
        <div class="heart-tag">${"♥".repeat(hearts)} (${hearts} ${hearts === 1 ? "Heart" : "Hearts"})</div>
        <button class="play-launch-btn ${song.unlocked ? "" : "locked"}" type="button">${song.unlocked ? "PLAY" : `🔒 ${lockedLabel}`}</button>
      </div>
    `;
    card
      .querySelector(".preview-disc")
      .addEventListener("click", () => toggleSongPreview(song));
    card.querySelector(".play-launch-btn").addEventListener("click", () => {
      if (song.unlocked) {
        launchGameWithSong(song);
      } else if (canAffordItem(song)) {
        spendForItem(song);
        song.unlocked = true;
        playSfx("coin");
        saveGameData();
        updateCurrencyUI();
        renderSongList();
      } else {
        showMoneyWarning("Insufficient money!");
      }
    });
    list.appendChild(card);
  });
}

function ensureItemsShopTab() {
  const shopCatBar =
    document.querySelector(".shop-categories") ||
    (document.querySelector(".shop-cat") &&
      document.querySelector(".shop-cat").parentElement);
  if (shopCatBar && !shopCatBar.querySelector('.shop-cat[data-cat="items"]')) {
    const itemBtn = document.createElement("button");
    itemBtn.type = "button";
    itemBtn.className = "shop-cat";
    itemBtn.dataset.cat = "items";
    itemBtn.textContent = "🎁 Items";
    itemBtn.addEventListener("click", () => {
      document
        .querySelectorAll(".shop-cat")
        .forEach((b) => b.classList.remove("active"));
      itemBtn.classList.add("active");
      state.shopCat = "items";
      renderShop();
    });
    shopCatBar.appendChild(itemBtn);
  }
}

function renderShop() {
  ensureItemsShopTab();
  const grid = document.getElementById("shop-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const items =
    state.shopCat === "characters"
      ? SHOP_CHARACTERS
      : state.shopCat === "tiles"
        ? SHOP_TILES
        : state.shopCat === "items"
          ? SHOP_ITEMS
          : SONGS.filter((s) => !s.unlocked || s.price > 0 || s.diamonds > 0);
  items.forEach((item) => {
    const isSong = state.shopCat === "songs";
    const isConsumable = state.shopCat === "items";
    const owned = isConsumable ? false : isSong ? item.unlocked : item.owned;
    const equipped =
      state.shopCat === "characters"
        ? state.equippedChar === item.id
        : state.shopCat === "tiles"
          ? state.equippedTile === item.id
          : false;
    const card = document.createElement("div");
    card.className = "shop-card";
    card.innerHTML = `
      <div class="shop-preview" style="${item.primary ? `background:linear-gradient(135deg,${item.primary},${item.secondary})` : item.color ? `background:${item.color}` : ""}">${item.icon || "🎵"}</div>
      <h4>${item.title || item.name}</h4>
      <button class="shop-buy-btn ${equipped ? "equipped" : ""}" type="button">${equipped ? "EQUIPPED" : owned ? (isSong ? "UNLOCKED" : "EQUIP") : formatCostLabel(item)}</button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      if (owned) {
        if (state.shopCat === "characters") state.equippedChar = item.id;
        if (state.shopCat === "tiles") state.equippedTile = item.id;
        playSfx("flip");
        saveGameData();
        updateCurrencyUI();
        renderShop();
        renderSongList();
      } else if (canAffordItem(item)) {
        spendForItem(item);
        if (isConsumable) {
          state.coins += item.rewardCoins || 0;
          state.diamonds += item.rewardDiamonds || 0;
        } else {
          item.owned = true;
          item.unlocked = true;
          if (state.shopCat === "characters") state.equippedChar = item.id;
          if (state.shopCat === "tiles") state.equippedTile = item.id;
        }
        playSfx("coin");
        saveGameData();
        updateCurrencyUI();
        renderShop();
        renderSongList();
      } else {
        showMoneyWarning("Insufficient money!");
      }
    });
    grid.appendChild(card);
  });
}

document.querySelectorAll(".tab-btn[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab-btn[data-tab]")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.currentTab = btn.dataset.tab;
    const isShop = state.currentTab === "shop";
    const songsView = document.getElementById("songs-view");
    const shopView = document.getElementById("shop-view");
    if (songsView) songsView.classList.toggle("active", !isShop);
    if (shopView) shopView.classList.toggle("active", isShop);
    if (isShop) renderShop();
    else renderSongList();
  });
});

document.querySelectorAll(".shop-cat").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".shop-cat")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.shopCat = btn.dataset.cat;
    renderShop();
  });
});

document.querySelectorAll(".footer-nav").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".footer-nav")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const targetTab = document.querySelector(
      `.tab-btn[data-tab="${btn.dataset.nav === "shop" ? "shop" : "all"}"]`
    );
    if (targetTab) targetTab.click();
  });
});

const ambientToggle = document.getElementById("ambient-toggle");
if (ambientToggle) {
  ambientToggle.textContent = `🔊 BG Sound: ${state.ambientEnabled ? "ON" : "OFF"}`;
  ambientToggle.addEventListener("click", (e) => {
    state.ambientEnabled = !state.ambientEnabled;
    e.target.textContent = `🔊 BG Sound: ${state.ambientEnabled ? "ON" : "OFF"}`;
    saveGameData();
    if (state.ambientEnabled) startAmbientLoop();
    else stopAmbientLoop();
  });
}

const mp3Upload = document.getElementById("mp3-upload");
if (mp3Upload) {
  mp3Upload.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    SONGS.unshift({
      id: Date.now(),
      title: file.name.replace(/\.[^/.]+$/, ""),
      artist: "Custom MP3",
      difficulty: "Medium",
      bpm: 124,
      url: URL.createObjectURL(file),
      color: "#00f5ff",
      unlocked: true,
      price: 0,
      diamonds: 0,
      highScore: 0,
      stars: 0
    });
    renderSongList();
  });
}

let activeSong = null;
let gameLoopId = null;
let isGameRunning = false;
let isPaused = false;
let isCountingDown = false;
let countdownTimerId = null;
let finishSequenceActive = false;
let finishSequenceTimer = 0;
let finishCelebrationFlash = 0;
let finishModalTimerId = null;
let lastFrame = 0;
let simTime = 0;
let trackTargetDuration = 90;
let beatInterval = 0.5;
let nextBeatTime = 1.0;
let tiles = [];
let hazards = [];
let popups = [];
let shockRing = null;
let gravityFlash = 0;
let shakeTimer = 0;
let finishLine = null;
let finishSpawned = false;
let finishParticles = [];

const run = {
  score: 0,
  combo: 0,
  maxCombo: 0,
  hearts: 3,
  maxHearts: 3,
  phase: "cyan",
  gravityDir: 1,
  invuln: 0
};
const jumper = {
  x: 180,
  y: 0,
  vy: 0,
  size: 34,
  grounded: true,
  rot: 0,
  grav: 2400
};

const getFloorY = () =>
  (gameCanvas ? gameCanvas.height : window.innerHeight) * 0.74;
const getCeilingY = () =>
  (gameCanvas ? gameCanvas.height : window.innerHeight) * 0.24;

function getMultiplier() {
  return 1 + Math.floor(run.combo / 12) * 0.15;
}

function getTrackProgressRatio() {
  if (finishSequenceActive || (finishLine && finishLine.crossed)) {
    return 1;
  }
  const dur =
    gameAudio.duration &&
    !Number.isNaN(gameAudio.duration) &&
    Number.isFinite(gameAudio.duration)
      ? gameAudio.duration
      : trackTargetDuration;
  return Math.min(1, Math.max(0, simTime / Math.max(10, dur)));
}

function ensureFinishLineSpawned(speed, progressRatio) {
  if (finishSpawned || finishLine || progressRatio < 0.96) return;
  finishSpawned = true;
  const startX = Math.max(
    (gameCanvas ? gameCanvas.width : window.innerWidth) * 0.62,
    jumper.x + 260
  );
  finishLine = {
    x: startX,
    w: 28,
    crossed: false
  };
}

function spawnFinishCelebration(x, y) {
  const colors = ["#00f5ff", "#ffd166", "#ff2a9d", "#63e6be", "#ffffff"];
  finishCelebrationFlash = 0.85;
  shockRing = {
    x,
    y,
    r: 14,
    maxR: 180,
    color: "#ffd166",
    alpha: 1
  };
  for (let i = 0; i < 52; i++) {
    const angle = (Math.PI * 2 * i) / 52 + (Math.random() - 0.5) * 0.2;
    const spd = 110 + Math.random() * 300;
    finishParticles.push({
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd,
      size: 5 + Math.random() * 6,
      color: colors[i % colors.length],
      alpha: 1
    });
  }
}

function beginFinishCelebrationSequence() {
  if (finishSequenceActive) return;
  finishSequenceActive = true;
  finishSequenceTimer = 0.65;
  hazards = [];
  if (finishLine) {
    finishLine.crossed = true;
  }
  updateHUD();
  playSfx("coin");
  spawnFinishCelebration(
    finishLine ? finishLine.x : jumper.x + jumper.size * 0.5,
    (getFloorY() + getCeilingY()) * 0.5
  );
  spawnPopup(
    "100% FINISH!",
    finishLine ? finishLine.x : jumper.x + jumper.size * 0.5,
    (getFloorY() + getCeilingY()) * 0.5 - 28,
    "#ffd166"
  );

  if (finishModalTimerId) {
    clearTimeout(finishModalTimerId);
    finishModalTimerId = null;
  }
  finishModalTimerId = setTimeout(() => {
    finishModalTimerId = null;
    if (isGameRunning && finishSequenceActive) {
      endRun(true);
    }
  }, 650);
}

function spawnPopup(text, x, y, color) {
  popups.push({ text, x, y, color, alpha: 1, vy: -48 });
}

function getBeatTimingBonus() {
  const phaseInBeat = ((simTime % beatInterval) + beatInterval) % beatInterval;
  const distToBeat = Math.min(phaseInBeat, beatInterval - phaseInBeat);
  const mult = getMultiplier();
  if (distToBeat <= 0.11) {
    return {
      bonus: Math.round(30 * mult),
      label: "PERFECT BEAT!",
      color: "#00f5ff"
    };
  }
  if (distToBeat <= 0.22) {
    return {
      bonus: Math.round(15 * mult),
      label: "ON BEAT!",
      color: "#ffd166"
    };
  }
  return { bonus: 0, label: "", color: "" };
}

function takeDamage(reasonText) {
  if (run.invuln > 0 || finishSequenceActive) return false;
  run.hearts--;
  run.combo = 0;
  run.invuln = 1.25;
  shakeTimer = 0.22;
  playSfx("hurt");
  spawnPopup(
    reasonText || "OUCH! -1 ♥",
    jumper.x + jumper.size * 0.5,
    jumper.y - 12,
    "#ff4d6d"
  );
  updateHUD();
  if (run.hearts <= 0) {
    endRun(false);
    return true;
  }
  const floorY = getFloorY();
  const ceilingY = getCeilingY();
  const activeSurf = run.gravityDir === 1 ? "floor" : "ceiling";
  jumper.y = run.gravityDir === 1 ? floorY - jumper.size : ceilingY;
  jumper.vy = 0;
  jumper.grounded = true;
  tiles.push({
    x: jumper.x - 50,
    w: 320,
    surface: activeSurf,
    phase: "neutral",
    hit: true
  });
  return false;
}

function setPausedState(paused) {
  if (!isGameRunning || finishSequenceActive) return;
  const pauseModal = document.getElementById("pause-modal");
  const pauseBtn = document.getElementById("btn-pause");
  isPaused = paused;
  if (isPaused) {
    if (!isCountingDown) gameAudio.pause();
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    if (pauseModal) pauseModal.classList.remove("hidden");
    if (pauseBtn) pauseBtn.textContent = "▶";
  } else {
    if (pauseModal) pauseModal.classList.add("hidden");
    if (pauseBtn) pauseBtn.textContent = "⏸";
    if (!isCountingDown) gameAudio.play().catch(() => {});
    lastFrame = performance.now();
    gameLoopId = requestAnimationFrame(gameLoop);
  }
}

function startGoCountdown(song) {
  const overlay = document.getElementById("countdown-overlay");
  const numEl = document.getElementById("countdown-number");
  if (countdownTimerId) {
    clearTimeout(countdownTimerId);
    countdownTimerId = null;
  }

  isCountingDown = true;
  gameAudio.pause();
  gameAudio.currentTime = 0;

  if (!overlay || !numEl) {
    isCountingDown = false;
    gameAudio.play().catch(() => {});
    return;
  }

  overlay.classList.remove("hidden");
  const steps = ["3", "2", "1", "GO!"];
  let idx = 0;

  function tickStep() {
    if (!isGameRunning) {
      overlay.classList.add("hidden");
      isCountingDown = false;
      return;
    }
    if (isPaused) {
      countdownTimerId = setTimeout(tickStep, 120);
      return;
    }

    const label = steps[idx];
    numEl.textContent = label;

    if (label === "GO!") {
      isCountingDown = false;
      gameAudio.currentTime = 0;
      gameAudio.play().catch(() => {});
      lastFrame = performance.now();
      countdownTimerId = setTimeout(() => {
        overlay.classList.add("hidden");
      }, 350);
      return;
    }

    idx++;
    countdownTimerId = setTimeout(tickStep, 650);
  }

  tickStep();
}

function launchGameWithSong(song) {
  previewAudio.pause();
  previewingSongId = null;
  stopAmbientLoop();
  if (finishModalTimerId) {
    clearTimeout(finishModalTimerId);
    finishModalTimerId = null;
  }
  activeSong = song;
  beatInterval = 60 / song.bpm;
  simTime = 0;
  trackTargetDuration = 90;
  nextBeatTime = beatInterval * 3;
  isPaused = false;
  finishSequenceActive = false;
  finishSequenceTimer = 0;
  finishCelebrationFlash = 0;
  tiles = [];
  hazards = [];
  popups = [];
  shockRing = null;
  gravityFlash = 0;
  shakeTimer = 0;
  finishLine = null;
  finishSpawned = false;
  finishParticles = [];

  const maxH = song.difficulty === "Hard" ? 1 : 3;
  Object.assign(run, {
    score: 0,
    combo: 0,
    maxCombo: 0,
    hearts: maxH,
    maxHearts: maxH,
    phase: "cyan",
    gravityDir: 1,
    invuln: 0
  });
  jumper.x = Math.min(180, Math.max(84, (window.innerWidth || 800) * 0.16));
  jumper.y = getFloorY() - jumper.size;
  jumper.vy = 0;
  jumper.grounded = true;
  jumper.rot = 0;
  tiles.push({ x: 40, w: 640, surface: "floor", phase: "neutral", hit: true });

  const titleEl = document.getElementById("hud-song-title");
  const metaEl = document.getElementById("hud-song-meta");
  const pauseModal = document.getElementById("pause-modal");
  const resultModal = document.getElementById("result-modal");
  const pauseBtn = document.getElementById("btn-pause");
  if (titleEl) titleEl.textContent = song.title;
  if (metaEl)
    metaEl.textContent = `${song.difficulty} • ${song.bpm} BPM • Hit on the Beat!`;
  if (pauseModal) pauseModal.classList.add("hidden");
  if (resultModal) resultModal.classList.add("hidden");
  if (pauseBtn) pauseBtn.textContent = "⏸";

  preloadSongAudio(song);
  gameAudio.muted = state.muted;

  showScreen(gameScreen);
  updateHUD();

  isGameRunning = true;
  lastFrame = performance.now();
  if (gameLoopId) cancelAnimationFrame(gameLoopId);
  gameLoopId = requestAnimationFrame(gameLoop);
  startGoCountdown(song);
}

function updateHUD() {
  const scoreEl = document.getElementById("hud-score");
  const multEl = document.getElementById("hud-mult");
  const ph = document.getElementById("hud-phase");
  const gravEl = document.getElementById("hud-gravity");
  const heartsEl = document.getElementById("hud-hearts");
  const fillEl = document.getElementById("milestone-fill");

  if (scoreEl) scoreEl.textContent = Math.floor(run.score);
  if (multEl) multEl.textContent = `${getMultiplier().toFixed(2)}x`;
  if (ph) {
    ph.textContent = `PHASE: ${run.phase.toUpperCase()}`;
    ph.className = `status-chip ${run.phase}`;
  }
  if (gravEl)
    gravEl.textContent =
      run.gravityDir === 1 ? "GRAVITY: FLOOR" : "GRAVITY: CEILING";
  if (heartsEl)
    heartsEl.innerHTML = Array.from({ length: run.maxHearts }, (_, i) =>
      i < run.hearts ? "❤️" : "🖤"
    ).join("");

  if (fillEl && isGameRunning) {
    const pct = finishSequenceActive
      ? 100
      : Math.floor(getTrackProgressRatio() * 100);
    fillEl.style.width = `${pct}%`;

    let pctLabel = document.getElementById("hud-progress-pct");
    if (!pctLabel && fillEl.parentElement) {
      pctLabel = document.createElement("span");
      pctLabel.id = "hud-progress-pct";
      pctLabel.style.cssText =
        "margin-left:8px;font-size:11px;font-weight:800;color:#00f5ff;letter-spacing:0.5px;";
      fillEl.parentElement.appendChild(pctLabel);
    }
    if (pctLabel) pctLabel.textContent = `${pct}%`;
  }
}

function getDifficultyFloorSpeed(song) {
  const baseSpeed = 380 + ((song ? song.bpm : 120) - 80) * 2;
  const diff = (
    song && song.difficulty ? song.difficulty : "Medium"
  ).toLowerCase();
  if (diff === "slow") return Math.round(baseSpeed * 0.68);
  if (diff === "hard") return Math.round(baseSpeed * 1.25);
  return baseSpeed;
}

function jump() {
  if (
    !isGameRunning ||
    isPaused ||
    isCountingDown ||
    finishSequenceActive ||
    !jumper.grounded
  )
    return;
  jumper.grounded = false;
  const flight = 0.44;
  const apex = 104;
  jumper.grav = (8 * apex) / (flight * flight);
  jumper.vy = -((4 * apex) / flight) * run.gravityDir;
  playSfx("jump");

  run.combo++;
  run.maxCombo = Math.max(run.maxCombo, run.combo);
  const mult = getMultiplier();
  const timing = getBeatTimingBonus();
  run.score += 10 * mult + timing.bonus;
  if (timing.bonus > 0) {
    spawnPopup(
      `${timing.label} +${timing.bonus}`,
      jumper.x + jumper.size * 0.5,
      jumper.y - 26,
      timing.color
    );
  }
  updateHUD();
}

function flipPolarity() {
  if (
    !isGameRunning ||
    isPaused ||
    isCountingDown ||
    finishSequenceActive
  )
    return;
  run.phase = run.phase === "cyan" ? "magenta" : "cyan";
  shockRing = {
    x: jumper.x + jumper.size * 0.5,
    y: jumper.y + jumper.size * 0.5,
    r: 8,
    maxR: 56,
    color: run.phase === "cyan" ? "#00f5ff" : "#ff2a9d",
    alpha: 0.9
  };
  const timing = getBeatTimingBonus();
  if (timing.bonus > 0) {
    run.score += timing.bonus;
    spawnPopup(
      `${run.phase.toUpperCase()} • ${timing.label} +${timing.bonus}`,
      jumper.x + jumper.size * 0.5,
      jumper.y - 18,
      timing.color
    );
  } else {
    spawnPopup(
      run.phase.toUpperCase(),
      jumper.x + jumper.size * 0.5,
      jumper.y - 10,
      shockRing.color
    );
  }
  playSfx("flip");
  updateHUD();
}

function endRun(completed) {
  isGameRunning = false;
  isPaused = false;
  isCountingDown = false;
  finishSequenceActive = false;
  if (countdownTimerId) {
    clearTimeout(countdownTimerId);
    countdownTimerId = null;
  }
  if (finishModalTimerId) {
    clearTimeout(finishModalTimerId);
    finishModalTimerId = null;
  }
  const cdOverlay = document.getElementById("countdown-overlay");
  if (cdOverlay) cdOverlay.classList.add("hidden");
  gameAudio.pause();

  if (completed) {
    hazards = [];
    const fillEl = document.getElementById("milestone-fill");
    const pctLabel = document.getElementById("hud-progress-pct");
    if (fillEl) fillEl.style.width = "100%";
    if (pctLabel) pctLabel.textContent = "100%";
  }

  const finalScore = Math.floor(run.score);
  const scoreCoins = Math.floor(finalScore / 75);
  const completionBonus = completed ? 150 : 25;
  const earnedCoins = Math.max(30, scoreCoins + completionBonus);
  const earnedDiamonds = completed ? 2 : finalScore >= 1500 ? 1 : 0;
  const earnedStars = completed
    ? 3
    : finalScore > 1200
      ? 2
      : finalScore > 400
        ? 1
        : 0;

  state.coins += earnedCoins;
  state.diamonds += earnedDiamonds;
  if (finalScore > state.bestScore) {
    state.bestScore = finalScore;
  }
  if (activeSong) {
    if (finalScore > activeSong.highScore) activeSong.highScore = finalScore;
    activeSong.stars = Math.max(activeSong.stars, earnedStars);
  }
  saveGameData();
  updateCurrencyUI();

  const titleEl = document.getElementById("modal-title");
  const subEl = document.getElementById("modal-subtitle");
  const scoreEl = document.getElementById("modal-score");
  const coinsEl = document.getElementById("modal-coins");
  const comboEl = document.getElementById("modal-combo");
  const pauseModal = document.getElementById("pause-modal");
  const resultModal = document.getElementById("result-modal");
  if (titleEl) {
    titleEl.textContent = completed
      ? "CONGRATULATIONS! TRACK CLEARED"
      : "SYSTEM OUT";
  }
  if (subEl) {
    subEl.textContent = completed
      ? `Awesome run! You conquered "${activeSong ? activeSong.title : "the track"}" (100%) with ${run.maxCombo}x max combo and earned +${earnedDiamonds} 💎!`
      : `All hearts lost. Earned +${earnedCoins} 🪙${earnedDiamonds > 0 ? ` and +${earnedDiamonds} 💎` : ""}. Finish a full track for +2 💎!`;
  }
  if (scoreEl) scoreEl.textContent = finalScore;
  if (coinsEl)
    coinsEl.textContent = `+${earnedCoins} 🪙${earnedDiamonds > 0 ? ` • +${earnedDiamonds} 💎` : ""}`;
  if (comboEl) comboEl.textContent = `${run.maxCombo}x`;
  if (pauseModal) pauseModal.classList.add("hidden");
  if (resultModal) resultModal.classList.remove("hidden");
}

function drawGameplayScene(floorY, ceilingY, progressRatio, isShadowPreview) {
  if (!gCtx || !gameCanvas) return;

  gCtx.save();
  if (shakeTimer > 0) {
    const mag = shakeTimer * 28;
    gCtx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
  }

  gCtx.clearRect(-20, -20, gameCanvas.width + 40, gameCanvas.height + 40);

  if (isShadowPreview) {
    gCtx.globalAlpha = 0.58;
  }

  if (finishCelebrationFlash > 0) {
    gCtx.fillStyle = `rgba(255, 209, 102, ${Math.min(0.24, finishCelebrationFlash * 0.25)})`;
    gCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
  }

  if (gravityFlash > 0) {
    gCtx.fillStyle = `rgba(255, 209, 102, ${Math.min(0.18, gravityFlash * 0.25)})`;
    gCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
  }

  const isRotatedPhone =
    gameScreen && gameScreen.classList.contains("active") && isPortraitPhone();
  const isWidePc = !isRotatedPhone && gameCanvas.width >= 900;
  const displayRatio = finishSequenceActive ? 1 : progressRatio;
  const pct = finishSequenceActive ? 100 : Math.floor(displayRatio * 100);
  const barW = isWidePc
    ? Math.min(360, Math.max(240, gameCanvas.width * 0.3))
    : Math.min(200, Math.max(110, gameCanvas.width * 0.24));
  const barH = isWidePc ? 11 : 8;
  const barX = (gameCanvas.width - barW) * 0.5 - (isWidePc ? 44 : 32);
  const barY = isRotatedPhone
    ? Math.max(16, Math.min(ceilingY - 72, gameCanvas.height * 0.04))
    : Math.max(22, Math.min(ceilingY - 64, gameCanvas.height * 0.052));

  gCtx.fillStyle = "rgba(255, 255, 255, 0.16)";
  gCtx.fillRect(barX, barY, barW, barH);
  gCtx.fillStyle = finishSequenceActive ? "#ffd166" : "#00f5ff";
  gCtx.fillRect(barX, barY, barW * displayRatio, barH);
  gCtx.fillStyle = finishSequenceActive ? "#ffd166" : "#ffffff";
  gCtx.font = isWidePc
    ? "800 13px Orbitron, sans-serif"
    : "800 12px Orbitron, sans-serif";
  gCtx.textAlign = "left";
  gCtx.fillText(
    `PROGRESS: ${pct}%`,
    barX + barW + 10,
    barY + barH - 1
  );

  gCtx.strokeStyle =
    run.gravityDir === 1
      ? "rgba(0, 245, 255, 0.45)"
      : "rgba(255, 42, 157, 0.45)";
  gCtx.lineWidth = 2;
  gCtx.beginPath();
  gCtx.moveTo(0, floorY);
  gCtx.lineTo(gameCanvas.width, floorY);
  gCtx.moveTo(0, ceilingY);
  gCtx.lineTo(gameCanvas.width, ceilingY);
  gCtx.stroke();

  if (finishLine) {
    const fx = finishLine.x;
    const topY = ceilingY;
    const botY = floorY;
    const gateH = Math.max(40, botY - topY);
    const pulse = finishLine.crossed
      ? 1
      : 0.65 + Math.sin(simTime * 10) * 0.25;

    gCtx.save();

    const grad = gCtx.createLinearGradient(fx - 32, 0, fx + 52, 0);
    grad.addColorStop(0, "rgba(0, 245, 255, 0)");
    grad.addColorStop(0.5, `rgba(0, 245, 255, ${0.22 * pulse})`);
    grad.addColorStop(0.8, `rgba(255, 209, 102, ${0.32 * pulse})`);
    grad.addColorStop(1, "rgba(255, 209, 102, 0)");
    gCtx.fillStyle = grad;
    gCtx.fillRect(fx - 32, topY, 84, gateH);

    const squareSize = 14;
    for (let y = topY; y < botY; y += squareSize) {
      const row = Math.floor((y - topY) / squareSize);
      const hStep = Math.min(squareSize, botY - y);
      gCtx.fillStyle = row % 2 === 0 ? "#ffd166" : "#00f5ff";
      gCtx.fillRect(fx, y, 8, hStep);
      gCtx.fillStyle = row % 2 === 0 ? "#091124" : "#ffffff";
      gCtx.fillRect(fx + 8, y, 8, hStep);
    }

    gCtx.fillStyle = "#ffd166";
    gCtx.fillRect(fx - 6, topY - 6, 28, 8);
    gCtx.fillRect(fx - 6, botY - 2, 28, 8);

    gCtx.fillStyle = "#ffd166";
    gCtx.font = "900 12px Orbitron, sans-serif";
    gCtx.textAlign = "center";
    gCtx.fillText(
      finishLine.crossed ? "CLEARED!" : "FINISH",
      fx + 8,
      Math.max(16, topY - 14)
    );

    gCtx.restore();
  }

  const skin =
    SHOP_TILES.find((s) => s.id === state.equippedTile) || SHOP_TILES[0];
  tiles.forEach((t) => {
    const ty = t.surface === "floor" ? floorY : ceilingY - 20;
    gCtx.fillStyle =
      t.phase === "cyan"
        ? skin.primary
        : t.phase === "magenta"
          ? skin.secondary
          : "#90e0ef";
    gCtx.fillRect(t.x, ty, t.w, 20);
    if (t.isFlip) {
      gCtx.fillStyle = "#ffd166";
      gCtx.fillRect(t.x + t.w * 0.5 - 4, ty - 6, 8, 32);
    }
  });

  if (!finishSequenceActive) {
    hazards.forEach((h) => {
      gCtx.fillStyle = "#ff2a55";
      gCtx.beginPath();
      if (h.surface === "floor") {
        gCtx.moveTo(h.x, floorY);
        gCtx.lineTo(h.x + h.w * 0.5, floorY - h.h);
        gCtx.lineTo(h.x + h.w, floorY);
      } else {
        gCtx.moveTo(h.x, ceilingY);
        gCtx.lineTo(h.x + h.w * 0.5, ceilingY + h.h);
        gCtx.lineTo(h.x + h.w, ceilingY);
      }
      gCtx.closePath();
      gCtx.fill();
    });
  }

  if (shockRing) {
    gCtx.strokeStyle = shockRing.color;
    gCtx.globalAlpha = Math.max(0, shockRing.alpha);
    gCtx.lineWidth = 4;
    gCtx.beginPath();
    gCtx.arc(shockRing.x, shockRing.y, shockRing.r, 0, Math.PI * 2);
    gCtx.stroke();
    gCtx.globalAlpha = 1;
  }

  finishParticles.forEach((pt) => {
    gCtx.save();
    gCtx.globalAlpha = Math.max(0, pt.alpha);
    gCtx.fillStyle = pt.color;
    gCtx.fillRect(
      pt.x - pt.size * 0.5,
      pt.y - pt.size * 0.5,
      pt.size,
      pt.size
    );
    gCtx.restore();
  });

  gCtx.save();
  gCtx.fillStyle = "rgba(0, 0, 0, 0.45)";
  gCtx.beginPath();
  gCtx.ellipse(
    jumper.x + jumper.size / 2,
    floorY + 3,
    jumper.size * 0.55,
    5,
    0,
    0,
    Math.PI * 2
  );
  gCtx.fill();
  gCtx.restore();

  const charObj =
    SHOP_CHARACTERS.find((c) => c.id === state.equippedChar) ||
    SHOP_CHARACTERS[0];
  gCtx.save();
  gCtx.translate(jumper.x + jumper.size / 2, jumper.y + jumper.size / 2);
  gCtx.rotate(jumper.rot);
  if (run.invuln > 0 && Math.floor(run.invuln * 16) % 2 === 0) {
    gCtx.globalAlpha = 0.45;
  }
  gCtx.fillStyle = run.phase === "cyan" ? skin.primary : skin.secondary;
  gCtx.fillRect(-jumper.size / 2, -jumper.size / 2, jumper.size, jumper.size);
  gCtx.strokeStyle = "#ffffff";
  gCtx.lineWidth = 2;
  gCtx.strokeRect(
    -jumper.size / 2 + 1,
    -jumper.size / 2 + 1,
    jumper.size - 2,
    jumper.size - 2
  );
  gCtx.font = "18px sans-serif";
  gCtx.textAlign = "center";
  gCtx.textBaseline = "middle";
  gCtx.fillText(charObj.icon, 0, 1);
  gCtx.restore();

  popups.forEach((p) => {
    gCtx.save();
    gCtx.globalAlpha = Math.max(0, p.alpha);
    gCtx.fillStyle = p.color;
    gCtx.font = "800 13px Orbitron, sans-serif";
    gCtx.textAlign = "center";
    gCtx.fillText(p.text, p.x, p.y);
    gCtx.restore();
  });

  gCtx.restore();
}

function gameLoop(now) {
  if (!isGameRunning || isPaused || !activeSong) return;
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  const floorY = getFloorY();
  const ceilingY = getCeilingY();

  if (isCountingDown) {
    jumper.y = floorY - jumper.size;
    drawGameplayScene(floorY, ceilingY, 0, true);
    gameLoopId = requestAnimationFrame(gameLoop);
    return;
  }

  simTime += dt;
  if (run.invuln > 0) run.invuln -= dt;
  if (gravityFlash > 0) gravityFlash -= dt * 2.5;
  if (shakeTimer > 0) shakeTimer -= dt;
  if (finishCelebrationFlash > 0) finishCelebrationFlash -= dt * 1.4;

  const audioDur =
    gameAudio.duration &&
    !Number.isNaN(gameAudio.duration) &&
    Number.isFinite(gameAudio.duration)
      ? gameAudio.duration
      : null;
  if (audioDur) trackTargetDuration = audioDur;
  const safeDur = Math.max(10, trackTargetDuration);
  const progressRatio = getTrackProgressRatio();

  if (finishSequenceActive) {
    finishSequenceTimer -= dt;
    hazards = [];
    if (shockRing) {
      shockRing.r += 260 * dt;
      shockRing.alpha -= 1.6 * dt;
      if (shockRing.alpha <= 0) shockRing = null;
    }
    for (let i = finishParticles.length - 1; i >= 0; i--) {
      const pt = finishParticles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.alpha -= 1.4 * dt;
      if (pt.alpha <= 0) finishParticles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      p.y += p.vy * dt;
      p.alpha -= 1.1 * dt;
      if (p.alpha <= 0) popups.splice(i, 1);
    }
  } else {
    const speed = getDifficultyFloorSpeed(activeSong);
    ensureFinishLineSpawned(speed, progressRatio);

    if (finishLine && !finishLine.crossed) {
      finishLine.x -= speed * dt;
      if (jumper.x + jumper.size * 0.5 >= finishLine.x) {
        beginFinishCelebrationSequence();
      }
    }

    if (!finishLine && simTime >= safeDur) {
      beginFinishCelebrationSequence();
    }

    while (!finishLine && nextBeatTime <= simTime + 2.5) {
      const idx = Math.round(nextBeatTime / beatInterval);
      const surface = Math.floor(idx / 16) % 2 === 1 ? "ceiling" : "floor";
      const phase =
        idx % 8 === 4 ? "cyan" : idx % 8 === 7 ? "magenta" : "neutral";
      const isFlip = idx > 0 && idx % 16 === 0;
      const w = Math.max(165, speed * beatInterval * 1.1);
      const x =
        jumper.x + jumper.size * 0.5 + (nextBeatTime - simTime) * speed - w * 0.5;
      tiles.push({ x, w, surface, phase, hit: false, flipped: false, isFlip });

      if (simTime > 2.2 && idx >= 8 && !isFlip && idx % 4 === 2) {
        hazards.push({
          x: x + w * 0.5 - 13,
          w: 26,
          h: 24,
          surface,
          hit: false
        });
      }
      nextBeatTime += beatInterval;
    }

    jumper.vy = Math.max(
      -1100,
      Math.min(1100, jumper.vy + jumper.grav * run.gravityDir * dt)
    );
    jumper.y += jumper.vy * dt;
    jumper.rot = jumper.grounded ? 0 : jumper.rot + 7.5 * dt * run.gravityDir;

    const activeSurf = run.gravityDir === 1 ? "floor" : "ceiling";
    let landed = false;

    for (let i = tiles.length - 1; i >= 0; i--) {
      const t = tiles[i];
      t.x -= speed * dt;
      if (t.isFlip && !t.flipped && t.x <= jumper.x + 24) {
        t.flipped = true;
        run.gravityDir = t.surface === "ceiling" ? -1 : 1;
        jumper.grounded = false;
        jumper.vy = 150 * run.gravityDir;
        gravityFlash = 0.65;
        spawnPopup(
          run.gravityDir === 1 ? "GRAVITY: FLOOR" : "GRAVITY: CEILING",
          jumper.x + jumper.size * 0.5,
          (floorY + ceilingY) * 0.5,
          "#ffd166"
        );
        playSfx("gravity");
        updateHUD();
      }
      const over =
        jumper.x + jumper.size * 0.85 > t.x &&
        jumper.x + jumper.size * 0.15 < t.x + t.w;
      if (over && t.surface === activeSurf) {
        if (
          run.gravityDir === 1 &&
          jumper.vy >= 0 &&
          jumper.y + jumper.size >= floorY - 12 &&
          jumper.y + jumper.size <= floorY + 64
        ) {
          jumper.y = floorY - jumper.size;
          jumper.vy = 0;
          jumper.grounded = true;
          landed = true;
        } else if (
          run.gravityDir === -1 &&
          jumper.vy <= 0 &&
          jumper.y <= ceilingY + 12 &&
          jumper.y >= ceilingY - 64
        ) {
          jumper.y = ceilingY;
          jumper.vy = 0;
          jumper.grounded = true;
          landed = true;
        }
        if (landed && !t.hit) {
          t.hit = true;
          const synced = t.phase !== "neutral" && t.phase === run.phase;
          const bonus = synced ? 16 : 8;
          run.score += bonus;
          spawnPopup(
            synced ? `+${bonus} SYNC!` : `+${bonus}`,
            jumper.x + jumper.size * 0.5,
            jumper.y - 14,
            synced ? "#00f5ff" : "#ffffff"
          );
          updateHUD();
        }
      }
      if (t.x + t.w < -120) tiles.splice(i, 1);
    }

    for (let i = hazards.length - 1; i >= 0; i--) {
      const h = hazards[i];
      h.x -= speed * dt;
      if (!h.hit && h.surface === activeSurf) {
        const jLeft = jumper.x + 8;
        const jRight = jumper.x + jumper.size - 8;
        const hLeft = h.x + 5;
        const hRight = h.x + h.w - 5;
        const horizHit = jRight > hLeft && jLeft < hRight;

        let vertHit = false;
        if (h.surface === "floor") {
          vertHit = jumper.y + jumper.size > floorY - h.h + 5;
        } else {
          vertHit = jumper.y < ceilingY + h.h - 5;
        }

        if (horizHit && vertHit) {
          h.hit = true;
          if (takeDamage("SPIKE! -1 ♥")) return;
        }
      }
      if (h.x + h.w < -120) hazards.splice(i, 1);
    }

    if (!landed) jumper.grounded = false;

    if (jumper.y > floorY + 190 || jumper.y + jumper.size < ceilingY - 190) {
      if (takeDamage("FALL! -1 ♥")) return;
    }

    if (shockRing) {
      shockRing.r += 240 * dt;
      shockRing.alpha -= 2.1 * dt;
      if (shockRing.alpha <= 0) shockRing = null;
    }

    for (let i = finishParticles.length - 1; i >= 0; i--) {
      const pt = finishParticles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.alpha -= 1.3 * dt;
      if (pt.alpha <= 0) finishParticles.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      p.y += p.vy * dt;
      p.alpha -= 1.25 * dt;
      if (p.alpha <= 0) popups.splice(i, 1);
    }
  }

  drawGameplayScene(floorY, ceilingY, progressRatio, false);

  updateHUD();
  gameLoopId = requestAnimationFrame(gameLoop);
}

window.addEventListener("resize", () => {
  syncPhoneStageOrientation();
  resizeCanvases();
  if (isGameRunning) {
    jumper.x = Math.min(180, Math.max(84, (window.innerWidth || 800) * 0.16));
    if (jumper.grounded) {
      jumper.y =
        run.gravityDir === 1 ? getFloorY() - jumper.size : getCeilingY();
    }
  }
});

window.addEventListener("keydown", (e) => {
  if (!isGameRunning) return;
  if (["KeyP", "Escape"].includes(e.code)) {
    e.preventDefault();
    setPausedState(!isPaused);
    return;
  }
  if (isPaused || isCountingDown || finishSequenceActive) return;
  if (["Space", "ArrowUp", "KeyW"].includes(e.code)) {
    e.preventDefault();
    if (!e.repeat) jump();
  }
  if (["ShiftLeft", "ShiftRight", "KeyE"].includes(e.code)) {
    e.preventDefault();
    if (!e.repeat) flipPolarity();
  }
});

if (gameCanvas) {
  gameCanvas.addEventListener("mousedown", (e) => {
    if (!isGameRunning || isPaused || isCountingDown || finishSequenceActive)
      return;
    if (e.button === 2) flipPolarity();
    else jump();
  });
  gameCanvas.addEventListener("contextmenu", (e) => e.preventDefault());
}

const pauseBtn = document.getElementById("btn-pause");
const resumeBtn = document.getElementById("modal-resume");
const pauseRestartBtn = document.getElementById("modal-pause-restart");
const pauseHomeBtn = document.getElementById("modal-pause-home");
const twistBtn = document.getElementById("btn-twist");
const boostBtn = document.getElementById("btn-boost");
const quitBtn = document.getElementById("btn-quit");
const homeTopBtn = document.getElementById("btn-home-top");
const modalHomeBtn = document.getElementById("modal-home");
const restartQuickBtn = document.getElementById("btn-restart-quick");
const modalRetryBtn = document.getElementById("modal-retry");
const muteGameBtn = document.getElementById("btn-mute-game");

if (pauseBtn)
  pauseBtn.addEventListener("click", () => setPausedState(!isPaused));
if (resumeBtn) resumeBtn.addEventListener("click", () => setPausedState(false));
if (pauseRestartBtn)
  pauseRestartBtn.addEventListener(
    "click",
    () => activeSong && launchGameWithSong(activeSong)
  );
if (twistBtn) twistBtn.addEventListener("click", flipPolarity);
if (boostBtn) {
  boostBtn.addEventListener("click", () => {
    if (!isGameRunning || isPaused || isCountingDown || finishSequenceActive)
      return;
    if (run.hearts >= run.maxHearts) return;
    if (state.coins >= 120) {
      state.coins -= 120;
      run.hearts++;
      playSfx("coin");
      saveGameData();
      updateCurrencyUI();
      updateHUD();
    } else {
      showMoneyWarning("Insufficient money! Need 120 🪙");
    }
  });
}

const goHub = () => {
  isGameRunning = false;
  isPaused = false;
  isCountingDown = false;
  finishSequenceActive = false;
  if (countdownTimerId) {
    clearTimeout(countdownTimerId);
    countdownTimerId = null;
  }
  if (finishModalTimerId) {
    clearTimeout(finishModalTimerId);
    finishModalTimerId = null;
  }
  const cdOverlay = document.getElementById("countdown-overlay");
  if (cdOverlay) cdOverlay.classList.add("hidden");
  gameAudio.pause();
  const pauseModal = document.getElementById("pause-modal");
  const resultModal = document.getElementById("result-modal");
  if (pauseModal) pauseModal.classList.add("hidden");
  if (resultModal) resultModal.classList.add("hidden");
  showScreen(hubScreen);
  renderSongList();
  updateCurrencyUI();
  startAmbientLoop();
};

if (quitBtn) quitBtn.addEventListener("click", goHub);
if (homeTopBtn) homeTopBtn.addEventListener("click", goHub);
if (pauseHomeBtn) pauseHomeBtn.addEventListener("click", goHub);
if (modalHomeBtn) modalHomeBtn.addEventListener("click", goHub);
if (restartQuickBtn)
  restartQuickBtn.addEventListener(
    "click",
    () => activeSong && launchGameWithSong(activeSong)
  );
if (modalRetryBtn)
  modalRetryBtn.addEventListener(
    "click",
    () => activeSong && launchGameWithSong(activeSong)
  );
if (muteGameBtn) {
  muteGameBtn.textContent = state.muted ? "🔇" : "🔊";
  muteGameBtn.addEventListener("click", (e) => {
    state.muted = !state.muted;
    gameAudio.muted = state.muted;
    e.target.textContent = state.muted ? "🔇" : "🔊";
    saveGameData();
  });
}
gameAudio.addEventListener(
  "ended",
  () => isGameRunning && !finishSequenceActive && beginFinishCelebrationSequence()
);

const btnFullscreen = document.getElementById("btn-fullscreen");
if (btnFullscreen) {
  btnFullscreen.addEventListener("click", () => {
    const target = document.documentElement;
    if (!document.fullscreenElement && target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  });
}

function ensureInstructionsAndControlUI() {
  if (hubScreen && !document.getElementById("btn-open-guide")) {
    const guideBtn = document.createElement("button");
    guideBtn.id = "btn-open-guide";
    guideBtn.type = "button";
    guideBtn.textContent = "📘 Guide";
    guideBtn.style.cssText =
      "padding:5px 10px;border-radius:999px;border:1px solid rgba(0,245,255,0.45);background:rgba(12,20,44,0.88);color:#00f5ff;font-family:Orbitron,sans-serif;font-size:10px;font-weight:700;cursor:pointer;white-space:nowrap;";
    guideBtn.addEventListener("click", () => openInstructionsModal());

    const modeSelect = document.createElement("select");
    modeSelect.id = "control-mode-select";
    modeSelect.style.cssText =
      "max-width:100%;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,209,102,0.5);background:rgba(12,20,44,0.92);color:#ffd166;font-family:Montserrat,sans-serif;font-size:11px;font-weight:700;cursor:pointer;";
    modeSelect.innerHTML = `
      <option value="auto">Controls: Tap Jump + Double-Tap/Swipe/Twist</option>
      <option value="buttons">Controls: Tap Jump + Twist Btn</option>
      <option value="gesture">Controls: Tap Jump + Double-Tap/2-Finger/Swipe</option>
    `;
    modeSelect.value = state.controlMode;
    modeSelect.addEventListener("change", (e) => {
      state.controlMode = e.target.value;
      saveGameData();
    });

    const sensitivitySelect = document.createElement("select");
    sensitivitySelect.id = "double-tap-sensitivity-select";
    sensitivitySelect.style.cssText =
      "max-width:100%;padding:5px 10px;border-radius:999px;border:1px solid rgba(0,245,255,0.45);background:rgba(12,20,44,0.92);color:#00f5ff;font-family:Montserrat,sans-serif;font-size:11px;font-weight:700;cursor:pointer;";
    sensitivitySelect.innerHTML = `
      <option value="relaxed">Double-Tap: Relaxed (400ms)</option>
      <option value="normal">Double-Tap: Normal (300ms)</option>
      <option value="fast">Double-Tap: Fast (210ms)</option>
    `;
    sensitivitySelect.value = state.doubleTapSensitivity;
    sensitivitySelect.addEventListener("change", (e) => {
      state.doubleTapSensitivity = e.target.value;
      saveGameData();
    });

    const anchor = document.getElementById("ambient-toggle");
    if (anchor && anchor.parentElement) {
      anchor.parentElement.appendChild(guideBtn);
      anchor.parentElement.appendChild(modeSelect);
      anchor.parentElement.appendChild(sensitivitySelect);
    } else {
      hubScreen.appendChild(guideBtn);
      hubScreen.appendChild(modeSelect);
      hubScreen.appendChild(sensitivitySelect);
    }
  }

  if (!document.getElementById("instructions-modal")) {
    const modal = document.createElement("div");
    modal.id = "instructions-modal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:9998;display:none;align-items:center;justify-content:center;background:rgba(4,8,20,0.82);padding:16px;";
    modal.innerHTML = `
      <div style="max-width:440px;width:100%;background:#0c142c;border:1px solid rgba(0,245,255,0.45);border-radius:16px;padding:22px;color:#ffffff;font-family:Montserrat,sans-serif;box-shadow:0 16px 40px rgba(0,0,0,0.6);">
        <h3 style="margin:0 0 8px;font-family:Orbitron,sans-serif;color:#00f5ff;font-size:18px;">HOW TO PLAY GRAVITY BEAT</h3>
        <p style="margin:0 0 12px;font-size:13px;color:#cbd5e1;line-height:1.5;">Jump in sync with the beat, switch polarity to match tiles, and dodge floor or ceiling spikes.</p>
        <ul style="margin:0 0 16px 18px;padding:0;font-size:12px;color:#e2e8f0;line-height:1.65;">
          <li><b>PC Controls:</b> Space / W / Up / Left-Click to Jump • Shift / E / Right-Click to Flip Polarity.</li>
          <li><b>Phone Controls:</b> Tap screen to Jump immediately • <b>Double-tap</b>, tap <b>Twist</b> button, <b>swipe</b>, or <b>2-finger tap</b> to Flip Polarity.</li>
          <li><b>Diamonds & Coins:</b> Earn coins from score and <b>+2 💎</b> when you finish a full track (or <b>+1 💎</b> at 1,500+ score).</li>
        </ul>
        <button id="btn-close-instructions" type="button" style="width:100%;padding:11px;border:none;border-radius:10px;background:#00f5ff;color:#061021;font-family:Orbitron,sans-serif;font-weight:800;font-size:13px;cursor:pointer;">GOT IT</button>
      </div>
    `;
    document.body.appendChild(modal);
    modal
      .querySelector("#btn-close-instructions")
      .addEventListener("click", () => {
        modal.style.display = "none";
      });
  }
}

function openInstructionsModal() {
  ensureInstructionsAndControlUI();
  const modal = document.getElementById("instructions-modal");
  if (modal) modal.style.display = "flex";
}

let phoneTouchStartY = null;
let phoneTouchSwiped = false;
let lastSingleTapTime = 0;

function getDoubleTapWindowMs() {
  if (state.doubleTapSensitivity === "relaxed") return 400;
  if (state.doubleTapSensitivity === "fast") return 210;
  return 300;
}

if (gameCanvas) {
  gameCanvas.addEventListener(
    "touchstart",
    (e) => {
      if (
        !isGameRunning ||
        isPaused ||
        isCountingDown ||
        finishSequenceActive
      )
        return;
      if (!e.touches || e.touches.length === 0) return;
      e.preventDefault();

      if (state.controlMode !== "buttons" && e.touches.length >= 2) {
        phoneTouchSwiped = true;
        lastSingleTapTime = 0;
        flipPolarity();
        return;
      }

      const now = performance.now();
      const isDoubleTap =
        state.controlMode !== "buttons" &&
        e.touches.length === 1 &&
        lastSingleTapTime > 0 &&
        now - lastSingleTapTime <= getDoubleTapWindowMs();

      phoneTouchStartY = e.touches[0].clientY;
      phoneTouchSwiped = false;

      if (isDoubleTap) {
        lastSingleTapTime = 0;
        phoneTouchSwiped = true;
        flipPolarity();
      } else {
        lastSingleTapTime = now;
        jump();
      }
    },
    { passive: false }
  );

  gameCanvas.addEventListener(
    "touchmove",
    (e) => {
      if (
        !isGameRunning ||
        isPaused ||
        isCountingDown ||
        finishSequenceActive
      )
        return;
      if (
        state.controlMode === "buttons" ||
        phoneTouchStartY === null ||
        phoneTouchSwiped
      )
        return;
      if (!e.touches || e.touches.length === 0) return;

      const deltaY = e.touches[0].clientY - phoneTouchStartY;
      if (Math.abs(deltaY) > 45) {
        phoneTouchSwiped = true;
        lastSingleTapTime = 0;
        flipPolarity();
      }
    },
    { passive: false }
  );

  gameCanvas.addEventListener(
    "touchend",
    (e) => {
      e.preventDefault();
      phoneTouchStartY = null;
      phoneTouchSwiped = false;
    },
    { passive: false }
  );
}

if (twistBtn) {
  twistBtn.addEventListener(
    "touchstart",
    (e) => {
      if (state.controlMode === "gesture") return;
      e.preventDefault();
      e.stopPropagation();
      flipPolarity();
    },
    { passive: false }
  );
}

const origEnterHubNow = enterHubNow;
enterHubNow = function () {
  origEnterHubNow();
  ensureInstructionsAndControlUI();
  if (!window.__gravityBeatGuideTimerSet) {
    window.__gravityBeatGuideTimerSet = true;
    setTimeout(() => {
      if (
        !isGameRunning &&
        hubScreen &&
        hubScreen.classList.contains("active")
      ) {
        openInstructionsModal();
      }
    }, 5000);
  }
};

loadGameData();
syncPhoneStageOrientation();
resizeCanvases();
requestAnimationFrame(renderBgLoop);
runSplashSequence();
