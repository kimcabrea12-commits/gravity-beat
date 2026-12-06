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
    price: 220,
    diamonds: 2,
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
    price: 320,
    diamonds: 3,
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
    price: 180,
    diamonds: 2,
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
    price: 420,
    diamonds: 4,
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
    price: 200,
    diamonds: 2,
    owned: false
  },
  {
    id: "star",
    name: "Nova Star",
    icon: "⭐",
    price: 340,
    diamonds: 3,
    owned: false
  },
  {
    id: "cat",
    name: "Beat Cat",
    icon: "🐱",
    price: 500,
    diamonds: 5,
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
    price: 240,
    diamonds: 2,
    owned: false,
    primary: "#ff9f1c",
    secondary: "#e71d36"
  },
  {
    id: "emerald",
    name: "Cyber Mint",
    icon: "🟩",
    price: 380,
    diamonds: 4,
    owned: false,
    primary: "#06d6a0",
    secondary: "#8338ec"
  },
  {
    id: "royal",
    name: "Gold & Violet",
    icon: "🟨",
    price: 550,
    diamonds: 6,
    owned: false,
    primary: "#ffd166",
    secondary: "#b5179e"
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
  muted: false
};

let warningTimeout = null;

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
let previewingSongId = null;

const gameAudio = new Audio();
gameAudio.crossOrigin = "anonymous";

function ensureAudioContext() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!audioCtx && AC) audioCtx = new AC();
  if (audioCtx && audioCtx.state === "suspended")
    audioCtx.resume().catch(() => {});
}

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

const bgCanvas = document.getElementById("bg-canvas");
const bgCtx = bgCanvas ? bgCanvas.getContext("2d") : null;
const gameCanvas = document.getElementById("game-canvas");
const gCtx = gameCanvas ? gameCanvas.getContext("2d") : null;

function resizeCanvases() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (bgCanvas) {
    bgCanvas.width = w;
    bgCanvas.height = h;
  }
  if (gameCanvas) {
    gameCanvas.width = w;
    gameCanvas.height = h;
  }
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

const splashScreen = document.getElementById("splash-screen");
const hubScreen = document.getElementById("hub-screen");
const gameScreen = document.getElementById("game-screen");
let splashDone = false;

function showScreen(el) {
  [splashScreen, hubScreen, gameScreen].forEach(
    (s) => s && s.classList.remove("active")
  );
  if (el) el.classList.add("active");
}

function enterHubNow() {
  if (splashDone) return;
  splashDone = true;
  showScreen(hubScreen);
  renderSongList();
  updateCurrencyUI();
  startAmbientLoop();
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
  previewAudio.src = song.url;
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

function renderShop() {
  const grid = document.getElementById("shop-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const items =
    state.shopCat === "characters"
      ? SHOP_CHARACTERS
      : state.shopCat === "tiles"
        ? SHOP_TILES
        : SONGS.filter((s) => !s.unlocked || s.price > 0 || s.diamonds > 0);
  items.forEach((item) => {
    const isSong = state.shopCat === "songs";
    const owned = isSong ? item.unlocked : item.owned;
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
        item.owned = true;
        item.unlocked = true;
        if (state.shopCat === "characters") state.equippedChar = item.id;
        if (state.shopCat === "tiles") state.equippedTile = item.id;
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
  const dur =
    gameAudio.duration &&
    !Number.isNaN(gameAudio.duration) &&
    Number.isFinite(gameAudio.duration)
      ? gameAudio.duration
      : trackTargetDuration;
  return Math.min(1, Math.max(0, simTime / Math.max(10, dur)));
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
  if (run.invuln > 0) return false;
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
  if (!isGameRunning) return;
  const pauseModal = document.getElementById("pause-modal");
  const pauseBtn = document.getElementById("btn-pause");
  isPaused = paused;
  if (isPaused) {
    gameAudio.pause();
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    if (pauseModal) pauseModal.classList.remove("hidden");
    if (pauseBtn) pauseBtn.textContent = "▶";
  } else {
    if (pauseModal) pauseModal.classList.add("hidden");
    if (pauseBtn) pauseBtn.textContent = "⏸";
    gameAudio.play().catch(() => {});
    lastFrame = performance.now();
    gameLoopId = requestAnimationFrame(gameLoop);
  }
}

function launchGameWithSong(song) {
  previewAudio.pause();
  previewingSongId = null;
  stopAmbientLoop();
  activeSong = song;
  beatInterval = 60 / song.bpm;
  simTime = 0;
  trackTargetDuration = 90;
  nextBeatTime = beatInterval * 2;
  isPaused = false;
  tiles = [];
  hazards = [];
  popups = [];
  shockRing = null;
  gravityFlash = 0;
  shakeTimer = 0;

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
  jumper.y = getFloorY() - jumper.size;
  jumper.vy = 0;
  jumper.grounded = true;
  jumper.rot = 0;
  tiles.push({ x: 40, w: 360, surface: "floor", phase: "neutral", hit: true });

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

  showScreen(gameScreen);
  updateHUD();

  gameAudio.src = song.url;
  gameAudio.currentTime = 0;
  gameAudio.muted = state.muted;
  gameAudio.play().catch(() => {});

  isGameRunning = true;
  lastFrame = performance.now();
  if (gameLoopId) cancelAnimationFrame(gameLoopId);
  gameLoopId = requestAnimationFrame(gameLoop);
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
    const pct = Math.floor(getTrackProgressRatio() * 100);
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

function jump() {
  if (!isGameRunning || isPaused || !jumper.grounded) return;
  jumper.grounded = false;
  const flight = Math.min(0.62, Math.max(0.4, beatInterval * 0.9));
  const apex = 96;
  jumper.grav = (8 * apex) / (flight * flight);
  jumper.vy = -((4 * apex) / flight) * run.gravityDir;
  playSfx("jump");

  run.combo++;
  run.maxCombo = Math.max(run.maxCombo, run.combo);
  const mult = getMultiplier();
  const timing = getBeatTimingBonus();
  run.score += 8 * mult + timing.bonus;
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
  if (!isGameRunning || isPaused) return;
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
  gameAudio.pause();
  const finalScore = Math.floor(run.score);
  const earnedCoins = Math.max(1, Math.floor(finalScore / 700));
  const earnedDiamonds = completed ? 1 : 0;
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
      ? `Awesome run! You conquered "${activeSong ? activeSong.title : "the track"}" with ${run.maxCombo}x max combo and earned +1 💎!`
      : "All hearts lost. Finish a full track to earn 1 💎!";
  }
  if (scoreEl) scoreEl.textContent = finalScore;
  if (coinsEl)
    coinsEl.textContent = `+${earnedCoins} 🪙${earnedDiamonds > 0 ? " • +1 💎" : ""}`;
  if (comboEl) comboEl.textContent = `${run.maxCombo}x`;
  if (pauseModal) pauseModal.classList.add("hidden");
  if (resultModal) resultModal.classList.remove("hidden");
}

function gameLoop(now) {
  if (!isGameRunning || isPaused || !activeSong) return;
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  simTime += dt;
  if (run.invuln > 0) run.invuln -= dt;
  if (gravityFlash > 0) gravityFlash -= dt * 2.5;
  if (shakeTimer > 0) shakeTimer -= dt;

  const audioDur =
    gameAudio.duration &&
    !Number.isNaN(gameAudio.duration) &&
    Number.isFinite(gameAudio.duration)
      ? gameAudio.duration
      : null;
  if (audioDur) trackTargetDuration = audioDur;
  const safeDur = Math.max(10, trackTargetDuration);
  const progressRatio = getTrackProgressRatio();

  if (simTime >= safeDur) {
    endRun(true);
    return;
  }

  const speed = 380 + (activeSong.bpm - 80) * 2;
  while (nextBeatTime <= simTime + 2.5) {
    const idx = Math.round(nextBeatTime / beatInterval);
    const surface = Math.floor(idx / 16) % 2 === 1 ? "ceiling" : "floor";
    const phase =
      idx % 8 === 4 ? "cyan" : idx % 8 === 7 ? "magenta" : "neutral";
    const isFlip = idx > 0 && idx % 16 === 0;
    const w = Math.max(165, speed * beatInterval * 1.1);
    const x =
      jumper.x + jumper.size * 0.5 + (nextBeatTime - simTime) * speed - w * 0.5;
    tiles.push({ x, w, surface, phase, hit: false, flipped: false, isFlip });

    if (idx >= 5 && !isFlip && idx % 4 === 2) {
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

  const floorY = getFloorY();
  const ceilingY = getCeilingY();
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
    shockRing.r += 190 * dt;
    shockRing.alpha -= 2.2 * dt;
    if (shockRing.alpha <= 0) shockRing = null;
  }

  for (let i = popups.length - 1; i >= 0; i--) {
    const p = popups[i];
    p.y += p.vy * dt;
    p.alpha -= 1.25 * dt;
    if (p.alpha <= 0) popups.splice(i, 1);
  }

  if (gCtx && gameCanvas) {
    gCtx.save();
    if (shakeTimer > 0) {
      const mag = shakeTimer * 28;
      gCtx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    gCtx.clearRect(-20, -20, gameCanvas.width + 40, gameCanvas.height + 40);

    if (gravityFlash > 0) {
      gCtx.fillStyle = `rgba(255, 209, 102, ${Math.min(0.18, gravityFlash * 0.25)})`;
      gCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
    }

    const pct = Math.floor(progressRatio * 100);
    const barW = Math.min(260, gameCanvas.width * 0.34);
    const barX = (gameCanvas.width - barW) * 0.5;
    const barY = Math.max(18, ceilingY - 46);
    gCtx.fillStyle = "rgba(255, 255, 255, 0.14)";
    gCtx.fillRect(barX, barY, barW, 8);
    gCtx.fillStyle = "#00f5ff";
    gCtx.fillRect(barX, barY, barW * progressRatio, 8);
    gCtx.fillStyle = "#ffffff";
    gCtx.font = "800 12px Orbitron, sans-serif";
    gCtx.textAlign = "left";
    gCtx.fillText(`PROGRESS: ${pct}%`, barX + barW + 10, barY + 8);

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

    if (progressRatio >= 0.85) {
      const remainingRatio = Math.max(0, (1 - progressRatio) / 0.15);
      const finishX =
        jumper.x +
        remainingRatio * Math.max(120, gameCanvas.width - jumper.x - 90);
      const onFloor = run.gravityDir === 1;
      const baseY = onFloor ? floorY : ceilingY;
      const poleTipY = onFloor ? baseY - 46 : baseY + 46;
      const wave = Math.sin(simTime * 12) * 3;

      gCtx.save();
      gCtx.strokeStyle = "#ffffff";
      gCtx.lineWidth = 3;
      gCtx.beginPath();
      gCtx.moveTo(finishX, baseY);
      gCtx.lineTo(finishX, poleTipY);
      gCtx.stroke();

      gCtx.fillStyle = "#ffd166";
      gCtx.beginPath();
      gCtx.moveTo(finishX, poleTipY);
      gCtx.lineTo(finishX + 26, poleTipY + (onFloor ? 8 : -8) + wave);
      gCtx.lineTo(finishX, poleTipY + (onFloor ? 16 : -16));
      gCtx.closePath();
      gCtx.fill();

      gCtx.fillStyle = "#00f5ff";
      gCtx.fillRect(finishX - 5, baseY - 3, 10, 6);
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

    if (shockRing) {
      gCtx.strokeStyle = shockRing.color;
      gCtx.globalAlpha = Math.max(0, shockRing.alpha);
      gCtx.lineWidth = 3;
      gCtx.beginPath();
      gCtx.arc(shockRing.x, shockRing.y, shockRing.r, 0, Math.PI * 2);
      gCtx.stroke();
      gCtx.globalAlpha = 1;
    }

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

  updateHUD();
  gameLoopId = requestAnimationFrame(gameLoop);
}

window.addEventListener("resize", resizeCanvases);
window.addEventListener("keydown", (e) => {
  if (!isGameRunning) return;
  if (["KeyP", "Escape"].includes(e.code)) {
    e.preventDefault();
    setPausedState(!isPaused);
    return;
  }
  if (isPaused) return;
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
    if (!isGameRunning || isPaused) return;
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
    if (!isGameRunning || isPaused) return;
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
gameAudio.addEventListener("ended", () => isGameRunning && endRun(true));

state.controlMode = state.controlMode || "auto";

const origSaveGameData = saveGameData;
saveGameData = function () {
  origSaveGameData();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      parsed.controlMode = state.controlMode;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
  } catch (_) {}
};

const origLoadGameData = loadGameData;
loadGameData = function () {
  origLoadGameData();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed.controlMode === "string") {
        state.controlMode = parsed.controlMode;
      }
    }
  } catch (_) {}
};

function ensureInstructionsAndControlUI() {
  if (hubScreen && !document.getElementById("btn-open-guide")) {
    const guideBtn = document.createElement("button");
    guideBtn.id = "btn-open-guide";
    guideBtn.type = "button";
    guideBtn.textContent = "📘 How to Play";
    guideBtn.style.cssText =
      "margin-left:8px;padding:6px 12px;border-radius:999px;border:1px solid rgba(0,245,255,0.45);background:rgba(12,20,44,0.88);color:#00f5ff;font-family:Orbitron,sans-serif;font-size:11px;font-weight:700;cursor:pointer;";
    guideBtn.addEventListener("click", () => openInstructionsModal());

    const modeSelect = document.createElement("select");
    modeSelect.id = "control-mode-select";
    modeSelect.style.cssText =
      "margin-left:8px;padding:6px 10px;border-radius:999px;border:1px solid rgba(255,209,102,0.5);background:rgba(12,20,44,0.92);color:#ffd166;font-family:Montserrat,sans-serif;font-size:11px;font-weight:700;cursor:pointer;";
    modeSelect.innerHTML = `
      <option value="auto">Touch/Play: Tap Jump + Twist/Swipe</option>
      <option value="buttons">Touch/Play: Tap Jump + Twist Button</option>
      <option value="gesture">Touch/Play: Tap Jump + 2-Finger/Swipe</option>
    `;
    modeSelect.value = state.controlMode;
    modeSelect.addEventListener("change", (e) => {
      state.controlMode = e.target.value;
      saveGameData();
    });

    const anchor = document.getElementById("ambient-toggle");
    if (anchor && anchor.parentElement) {
      anchor.parentElement.appendChild(guideBtn);
      anchor.parentElement.appendChild(modeSelect);
    } else {
      hubScreen.appendChild(guideBtn);
      hubScreen.appendChild(modeSelect);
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
          <li><b>Phone Controls:</b> Tap screen to Jump • Tap <b>Twist</b> button, <b>swipe</b>, or <b>2-finger tap</b> to Flip Polarity.</li>
          <li><b>Diamonds & Coins:</b> Earn coins from score and <b>+1 💎</b> only when you finish a full track.</li>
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
if (gameCanvas) {
  gameCanvas.addEventListener(
    "touchstart",
    (e) => {
      if (!isGameRunning || isPaused) return;
      if (state.controlMode !== "buttons" && e.touches.length >= 2) {
        e.preventDefault();
        flipPolarity();
        return;
      }
      if (e.touches.length === 1) {
        phoneTouchStartY = e.touches[0].clientY;
      }
    },
    { passive: false }
  );

  gameCanvas.addEventListener("touchend", (e) => {
    if (!isGameRunning || isPaused) return;
    if (
      state.controlMode !== "buttons" &&
      phoneTouchStartY !== null &&
      e.changedTouches.length > 0
    ) {
      const deltaY = e.changedTouches[0].clientY - phoneTouchStartY;
      phoneTouchStartY = null;
      if (Math.abs(deltaY) > 45) {
        flipPolarity();
        return;
      }
    }
    phoneTouchStartY = null;
    jump();
  });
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
resizeCanvases();
requestAnimationFrame(renderBgLoop);
runSplashSequence();
