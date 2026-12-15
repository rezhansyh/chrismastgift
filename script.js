// Daftar potongan ayat Alkitab (random khusus untuk setiap penerima)
const BIBLE_VERSES = [
  {
    text: "Sebab seorang anak telah lahir untuk kita, seorang putera telah diberikan untuk kita; lambang pemerintahan ada di atas bahunya, dan namanya disebutkan orang: Penasihat Ajaib, Allah yang Perkasa, Bapa yang Kekal, Raja Damai.",
    ref: "Yesaya 9:5",
  },
  {
    text: "Kemuliaan bagi Allah di tempat yang mahatinggi dan damai sejahtera di bumi di antara manusia yang berkenan kepada-Nya.",
    ref: "Lukas 2:14",
  },
  {
    text: "Karena begitu besar kasih Allah akan dunia ini, sehingga Ia telah mengaruniakan Anak-Nya yang tunggal, supaya setiap orang yang percaya kepada-Nya tidak binasa, melainkan beroleh hidup yang kekal.",
    ref: "Yohanes 3:16",
  },
  {
    text: "Terang itu bercahaya di dalam kegelapan dan kegelapan itu tidak menguasainya.",
    ref: "Yohanes 1:5",
  },
  {
    text: "TUHAN memberkati engkau dan melindungi engkau; TUHAN menyinari engkau dengan wajah-Nya dan memberi engkau kasih karunia.",
    ref: "Bilangan 6:24-25",
  },
  {
    text: "Sebab Aku ini mengetahui rancangan-rancangan apa yang ada pada-Ku mengenai kamu, demikianlah firman TUHAN, yaitu rancangan damai sejahtera dan bukan rancangan kecelakaan, untuk memberikan kepadamu hari depan yang penuh harapan.",
    ref: "Yeremia 29:11",
  },
  {
    text: "Damai sejahtera Kutinggalkan bagimu. Damai sejahtera-Ku Kuberikan kepadamu, dan apa yang Kuberikan tidak seperti yang diberikan oleh dunia kepadamu. Janganlah gelisah dan gentar hatimu.",
    ref: "Yohanes 14:27",
  },
  {
    text: "Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan kepadaku.",
    ref: "Filipi 4:13",
  },
  {
    text: "Bersukacitalah senantiasa dalam Tuhan! Sekali lagi kukatakan: Bersukacitalah!",
    ref: "Filipi 4:4",
  },
  {
    text: "TUHAN adalah gembalaku, takkan kekurangan aku. Ia membaringkan aku di padang yang berumput hijau, Ia membimbing aku ke air yang tenang.",
    ref: "Mazmur 23:1-2",
  },
];

const DEFAULT_DATA = {
  to: "Sahabat Tersayang",
  from: "Seseorang yang Peduli",
  msg: "Semoga damai, sukacita, dan kehangatan Natal selalu menyertai setiap langkahmu. Terima kasih sudah menjadi terang dan berkat bagi orang-orang di sekitarmu tahun ini.",
  img: "",
};

// Elemen DOM
const arena = document.getElementById("envelope-arena");
const envelopeBtn = document.getElementById("envelope-btn");
const resetBtn = document.getElementById("reset-btn");
const hintBar = document.getElementById("hint-bar");
const stageSubtitle = document.getElementById("stage-subtitle");

const recipientHeading = document.getElementById("recipient-heading");
const envToName = document.getElementById("env-to-name");
const envFromName = document.getElementById("env-from-name");
const cardRecipient = document.getElementById("card-recipient");
const cardMessage = document.getElementById("card-message");
const cardSender = document.getElementById("card-sender");
const verseFor = document.getElementById("verse-for");
const verseText = document.getElementById("verse-text");
const verseRef = document.getElementById("verse-ref");
const portraitName = document.getElementById("portrait-name");
const portraitImg = document.getElementById("portrait-img");
const portraitPlaceholder = document.getElementById("portrait-placeholder");
const downloadPortraitBtn = document.getElementById("download-portrait-btn");

const floatingCards = document.querySelectorAll(".floating-card");
const focusBackdrop = document.getElementById("focus-backdrop");

const musicBtn = document.getElementById("music-btn");
const musicIcon = document.getElementById("music-icon");
const musicLabel = document.getElementById("music-label");
const bgMusic = document.getElementById("bg-music");
const creatorEntryLink = document.getElementById("creator-entry-link");

let currentData = { ...DEFAULT_DATA };
let isOpened = false;
let isUntying = false;
let untyingTimer = null;
let currentVerseIdx = 0;

// Pilih ayat random (bisa diacak ulang atau berdasarkan nama penerima)
function pickRandomVerse(excludeIdx = -1) {
  let idx = Math.floor(Math.random() * BIBLE_VERSES.length);
  if (BIBLE_VERSES.length > 1 && idx === excludeIdx) {
    idx = (idx + 1) % BIBLE_VERSES.length;
  }
  currentVerseIdx = idx;
  const v = BIBLE_VERSES[idx];
  verseText.textContent = `"${v.text}"`;
  verseRef.textContent = v.ref;
}

function applyData(data) {
  recipientHeading.textContent = data.to;
  envToName.textContent = data.to;
  envFromName.textContent = data.from;
  cardRecipient.textContent = data.to;
  verseFor.textContent = data.to;
  portraitName.textContent = data.to;
  cardMessage.textContent = data.msg;
  cardSender.textContent = data.from;

  if (data.img) {
    portraitImg.src = data.img;
    portraitImg.classList.remove("hidden");
    portraitPlaceholder.classList.add("hidden");
  } else {
    portraitImg.classList.add("hidden");
    portraitPlaceholder.classList.remove("hidden");
  }
}

function decodeGiftToken(token) {
  try {
    let base64 = token.replace(/-/g, "+").replace(/_/g, "/");
    const pad = base64.length % 4;
    if (pad) base64 += "=".repeat(4 - pad);
    const jsonStr = decodeURIComponent(
      Array.from(atob(base64), (c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join("")
    );
    return JSON.parse(jsonStr);
  } catch {
    return null;
  }
}

function findLocalRecord(idOrSlug) {
  if (!idOrSlug) return null;
  try {
    const raw = localStorage.getItem("virtual_gift_natal_records_v1");
    if (!raw) return null;
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return null;
    return list.find((r) => r.id === idOrSlug || r.slug === idOrSlug) || null;
  } catch {
    return null;
  }
}

function getSlugFromSearch(search) {
  if (!search || search.length < 2) return "";
  const raw = search.slice(1).split("&")[0];
  if (!raw || raw.includes("=")) return "";
  return decodeURIComponent(raw).trim();
}

function formatNameFromSlug(slug) {
  const match = slug.match(/^hadiahnatal_untuk(.+)$/i);
  if (!match) return "";
  const raw = match[1].replace(/[0-9]+$/, "");
  return raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "";
}

async function fetchSharedRecords() {
  for (const endpoint of ["/api/gifts", "gifts.json"]) {
    try {
      const res = await fetch(endpoint, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) return data;
      }
    } catch {
      // Lanjut ke sumber berikutnya
    }
  }
  return [];
}

async function loadFromUrl() {
  const search = window.location.search;
  if (/^\?(buat-hadiah|admin|creator)$/i.test(search)) {
    window.location.replace("buat-hadiah.html");
    return;
  }

  // Tampilkan akses pembuat hadiah HANYA jika dibuka di root URL tanpa parameter penerima
  if (creatorEntryLink) {
    if (!search) creatorEntryLink.classList.remove("hidden");
    else creatorEntryLink.classList.add("hidden");
  }

  const params = new URLSearchParams(search);
  const slug = getSlugFromSearch(window.location.search);
  const giftId = params.get("id")?.trim() || "";
  const tokenData = params.get("g") ? decodeGiftToken(params.get("g")) : null;
  const targetKey = slug || giftId || tokenData?.id || "";

  let matchedRecord = findLocalRecord(targetKey);
  if (targetKey) {
    const sharedList = await fetchSharedRecords();
    const remoteMatch = sharedList.find((r) => r.id === targetKey || r.slug === targetKey);
    if (remoteMatch) matchedRecord = remoteMatch;
  }

  if (tokenData || matchedRecord) {
    const src = matchedRecord || tokenData;
    currentData = {
      to: String(src.to || DEFAULT_DATA.to).trim(),
      from: String(src.from || DEFAULT_DATA.from).trim(),
      msg: String(src.msg || DEFAULT_DATA.msg).trim(),
      img: String(src.img || matchedRecord?.img || "").trim(),
    };
    applyData(currentData);
    const vIdx = Number.isInteger(src.v) && src.v >= 0 && src.v < BIBLE_VERSES.length
      ? src.v
      : -1;
    if (vIdx >= 0) {
      currentVerseIdx = vIdx;
      verseText.textContent = `"${BIBLE_VERSES[vIdx].text}"`;
      verseRef.textContent = BIBLE_VERSES[vIdx].ref;
    } else {
      pickRandomVerse();
    }
    return;
  }

  const slugName = slug ? formatNameFromSlug(slug) : "";
  currentData = {
    to: params.get("to")?.trim() || slugName || DEFAULT_DATA.to,
    from: params.get("from")?.trim() || DEFAULT_DATA.from,
    msg: params.get("msg")?.trim() || DEFAULT_DATA.msg,
    img: params.get("img")?.trim() || "",
  };
  applyData(currentData);
  pickRandomVerse();
}

// Buka & Tutup Amplop (Tahap 1: Lepas Tali -> Tahap 2: Amplop Terbuka & 3 Kartu Melayang)
function openEnvelope() {
  if (isOpened || isUntying) return;
  isUntying = true;

  // Tahap 1: Animasi membuka tali pengikat amplop & langsung putar musik agar gesture klik valid
  envelopeBtn.classList.add("untying");
  hintBar.textContent = "Membuka tali pengikat amplop... 🎀";
  stageSubtitle.textContent = "Tali sedang dilepas...";
  if (!isPlayingMusic) startMusic();

  untyingTimer = setTimeout(() => {
    isUntying = false;
    isOpened = true;
    envelopeBtn.classList.remove("untying");
    envelopeBtn.classList.add("opened");
    arena.classList.add("is-open");
    resetBtn.classList.remove("hidden");
    hintBar.textContent = "Ketuk salah satu kartu untuk memperbesar dan membaca lebih jelas ✨";
    stageSubtitle.textContent = "3 kartu spesial telah keluar dari amplop!";
    launchConfetti();
  }, 850);
}

function closeEnvelope() {
  clearTimeout(untyingTimer);
  isUntying = false;
  clearCardFocus();
  isOpened = false;
  envelopeBtn.classList.remove("untying", "opened");
  arena.classList.remove("is-open");
  resetBtn.classList.add("hidden");
  hintBar.textContent = "Ketuk amplop untuk membukanya ✉️";
  stageSubtitle.textContent = "Ketuk amplop untuk melepas tali dan membuka kejutan di dalamnya.";
}

envelopeBtn.addEventListener("click", openEnvelope);
resetBtn.addEventListener("click", closeEnvelope);

// Unduh Lukisan Wajah (Card 3)
function triggerDownload(href, filename) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function sanitizeFilename(name) {
  return (name || "penerima")
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "");
}

if (downloadPortraitBtn) {
  downloadPortraitBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Jangan menutup/mengubah fokus kartu saat klik unduh
    const safeName = sanitizeFilename(currentData.to);

    if (currentData.img) {
      triggerDownload(currentData.img, `lukisan-wajah-${safeName}.png`);
      return;
    }

    // Jika masih memakai pratinjau SVG, konversi ke PNG agar tetap bisa diunduh
    const svgEl = portraitPlaceholder.querySelector("svg");
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 720;
      canvas.height = 840;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      triggerDownload(canvas.toDataURL("image/png"), `lukisan-wajah-${safeName}.png`);
    };
    img.src = url;
  });
}

// Fokus Kartu saat Diklik
function clearCardFocus() {
  floatingCards.forEach((c) => c.classList.remove("is-focused"));
  focusBackdrop.classList.add("hidden");
}

floatingCards.forEach((card) => {
  const toggleFocus = () => {
    if (!isOpened) return;
    const alreadyFocused = card.classList.contains("is-focused");
    clearCardFocus();
    if (!alreadyFocused) {
      card.classList.add("is-focused");
      focusBackdrop.classList.remove("hidden");
    }
  };

  card.addEventListener("click", toggleFocus);
  const closeBtn = card.querySelector(".card-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      clearCardFocus();
    });
  }
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFocus();
    }
  });
});

focusBackdrop.addEventListener("click", clearCardFocus);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") clearCardFocus();
});

// Lampu Natal Berkelip
function createGarlandLights() {
  const row = document.getElementById("lights-row");
  const colors = ["red", "gold", "green", "blue"];
  const count = Math.max(12, Math.floor(window.innerWidth / 52));
  row.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const bulb = document.createElement("span");
    bulb.className = `bulb ${colors[i % colors.length]}`;
    bulb.style.animationDelay = `${(i % 5) * 0.35}s`;
    row.appendChild(bulb);
  }
}

// Animasi Salju
function initSnow() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: 80 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.6 + 1.2,
    speedY: Math.random() * 1.1 + 0.45,
    speedX: Math.random() * 0.6 - 0.3,
    opacity: Math.random() * 0.6 + 0.3,
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createGarlandLights();
  });

  function drawSnow() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.fill();

      f.y += f.speedY;
      f.x += f.speedX;
      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width) f.x = 0;
      if (f.x < 0) f.x = width;
    }
    requestAnimationFrame(drawSnow);
  }
  drawSnow();
}

// Konfeti
const confettiCanvas = document.getElementById("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");
let confettiPieces = [];
let confettiAnimating = false;

function launchConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  const palette = ["#ef4444", "#facc15", "#22c55e", "#ffffff", "#fb923c"];

  for (let i = 0; i < 95; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 8 + 4;
    confettiPieces.push({
      x: confettiCanvas.width / 2,
      y: confettiCanvas.height / 2,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: Math.random() * 7 + 4,
      color: palette[i % palette.length],
      alpha: 1,
      rot: Math.random() * Math.PI,
      vRot: Math.random() * 0.2 - 0.1,
    });
  }

  if (!confettiAnimating) {
    confettiAnimating = true;
    animateConfetti();
  }
}

function animateConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces = confettiPieces.filter((p) => p.alpha > 0.02);

  for (const p of confettiPieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.22;
    p.rot += p.vRot;
    p.alpha -= 0.012;

    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.globalAlpha = Math.max(0, p.alpha);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
    confettiCtx.restore();
  }

  if (confettiPieces.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimating = false;
  }
}

// Pemutar Musik ("Once Bitten" via <audio>, dengan fallback melodi kotak musik jika file MP3 belum ada)
let audioCtx = null;
let isPlayingMusic = false;
let musicTimer = null;
let noteIndex = 0;
let usingAudioFile = false;

const MELODY = [
  [392.0, 340],
  [523.25, 340],
  [523.25, 170],
  [587.33, 170],
  [523.25, 170],
  [493.88, 170],
  [440.0, 340],
  [440.0, 340],
  [440.0, 340],
  [587.33, 340],
  [587.33, 170],
  [659.25, 170],
  [587.33, 170],
  [523.25, 170],
  [493.88, 340],
  [392.0, 340],
  [392.0, 340],
  [659.25, 340],
  [659.25, 170],
  [698.46, 170],
  [659.25, 170],
  [587.33, 170],
  [523.25, 340],
  [440.0, 340],
  [392.0, 170],
  [392.0, 170],
  [440.0, 340],
  [587.33, 340],
  [493.88, 340],
  [523.25, 680],
];

function playTone(freq, durationMs) {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

  const now = audioCtx.currentTime;
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationMs / 1000);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + durationMs / 1000 + 0.02);
}

function scheduleNextNote() {
  if (!isPlayingMusic || usingAudioFile) return;
  const [freq, dur] = MELODY[noteIndex];
  playTone(freq, dur);
  noteIndex = (noteIndex + 1) % MELODY.length;
  musicTimer = setTimeout(scheduleNextNote, dur + 40);
}

async function startMusic({ autoUnlock = false } = {}) {
  if (isPlayingMusic) return;

  try {
    bgMusic.volume = 0.75;
    await bgMusic.play();
    isPlayingMusic = true;
    usingAudioFile = true;
    musicBtn.setAttribute("aria-pressed", "true");
    musicIcon.textContent = "🔊";
    musicLabel.textContent = "Hentikan: Last Christmas";
  } catch (err) {
    if (err && err.name === "NotAllowedError") {
      // Browser memblokir autoplay sebelum ada interaksi: siapkan pemicu instan di sentuhan/klik pertama di mana saja
      if (autoUnlock) {
        const unlock = () => {
          document.removeEventListener("pointerdown", unlock, true);
          document.removeEventListener("keydown", unlock, true);
          if (!isPlayingMusic) startMusic();
        };
        document.addEventListener("pointerdown", unlock, true);
        document.addEventListener("keydown", unlock, true);
      }
      return;
    }

    // Fallback ke melodi kotak musik hanya jika file MP3 benar-benar gagal dimuat
    isPlayingMusic = true;
    usingAudioFile = false;
    musicBtn.setAttribute("aria-pressed", "true");
    musicIcon.textContent = "🔊";
    musicLabel.textContent = "Hentikan: Last Christmas";
    scheduleNextNote();
  }
}

function stopMusic() {
  isPlayingMusic = false;
  clearTimeout(musicTimer);
  bgMusic.pause();
  musicBtn.setAttribute("aria-pressed", "false");
  musicIcon.textContent = "🎵";
  musicLabel.textContent = "Putar: Last Christmas";
}

musicBtn.addEventListener("click", () => {
  if (isPlayingMusic) stopMusic();
  else startMusic();
});

// Matikan suara otomatis jika pengguna keluar dari browser atau pindah tab (terutama di HP)
document.addEventListener("visibilitychange", () => {
  if (document.hidden && isPlayingMusic) {
    stopMusic();
  }
});

window.addEventListener("pagehide", () => {
  if (isPlayingMusic) stopMusic();
});

// Inisialisasi
loadFromUrl();
createGarlandLights();
initSnow();
startMusic({ autoUnlock: true });
