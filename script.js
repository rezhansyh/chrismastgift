// Daftar potongan ayat Alkitab (banyak pilihan untuk Natal & berkat)
const BIBLE_VERSES = [
  {
    text: "Sebab seorang anak telah lahir untuk kita, seorang putera telah diberikan untuk kita; lambang pemerintahan ada di atas bahunya, dan namanya disebutkan orang: Penasihat Ajaib, Allah yang Perkasa, Bapa yang Kekal, Raja Damai.",
    ref: "Yesaya 9:5",
  },
  {
    text: "Lalu kata malaikat itu kepada mereka: Jangan takut, sebab sesungguhnya aku memberitakan kepadamu kesukaan besar untuk seluruh bangsa: Hari ini telah lahir bagimu Juruselamat, yaitu Kristus, Tuhan, di kota Daud.",
    ref: "Lukas 2:10-11",
  },
  {
    text: "Kemuliaan bagi Allah di tempat yang mahatinggi dan damai sejahtera di bumi di antara manusia yang berkenan kepada-Nya.",
    ref: "Lukas 2:14",
  },
  {
    text: "Sesungguhnya, anak dara itu akan mengandung dan melahirkan seorang anak laki-laki, dan mereka akan menamakan Dia Imanuel — yang berarti: Allah menyertai kita.",
    ref: "Matius 1:23",
  },
  {
    text: "Ketika mereka melihat bintang itu, sangat bersukacitalah mereka.",
    ref: "Matius 2:10",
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
    text: "Firman itu telah menjadi manusia, dan diam di antara kita, dan kita telah melihat kemuliaan-Nya, yaitu kemuliaan yang diberikan kepada-Nya sebagai Anak Tunggal Bapa, penuh kasih karunia dan kebenaran.",
    ref: "Yohanes 1:14",
  },
  {
    text: "Akulah terang dunia; barangsiapa mengikut Aku, ia tidak akan berjalan dalam kegelapan, melainkan ia akan mempunyai terang hidup.",
    ref: "Yohanes 8:12",
  },
  {
    text: "Damai sejahtera Kutinggalkan bagimu. Damai sejahtera-Ku Kuberikan kepadamu, dan apa yang Kuberikan tidak seperti yang diberikan oleh dunia kepadamu. Janganlah gelisah dan gentar hatimu.",
    ref: "Yohanes 14:27",
  },
  {
    text: "Semuanya itu Kukatakan kepadamu, supaya sukacita-Ku ada di dalam kamu dan sukacitamu menjadi penuh.",
    ref: "Yohanes 15:11",
  },
  {
    text: "TUHAN memberkati engkau dan melindungi engkau; TUHAN menyinari engkau dengan wajah-Nya dan memberi engkau kasih karunia; TUHAN menghadapkan wajah-Nya kepadamu dan memberi engkau damai sejahtera.",
    ref: "Bilangan 6:24-26",
  },
  {
    text: "TUHAN adalah gembalaku, takkan kekurangan aku. Ia membaringkan aku di padang yang berumput hijau, Ia membimbing aku ke air yang tenang; Ia menyegarkan jiwaku.",
    ref: "Mazmur 23:1-3",
  },
  {
    text: "TUHAN adalah terangku dan keselamatanku, kepada siapakah aku harus takut? TUHAN adalah benteng hidupku, terhadap siapakah aku harus gemetar?",
    ref: "Mazmur 27:1",
  },
  {
    text: "Dan bergembiralah karena TUHAN; maka Ia akan memberikan kepadamu apa yang diinginkan hatimu.",
    ref: "Mazmur 37:4",
  },
  {
    text: "Inilah hari yang dijadikan TUHAN, marilah kita bersorak-sorak dan bersukacita karenanya!",
    ref: "Mazmur 118:24",
  },
  {
    text: "TUHAN akan menjaga engkau terhadap segala kecelakaan; Ia akan menjaga nyawamu. TUHAN akan menjaga keluar masukmu, dari sekarang sampai selama-lamanya.",
    ref: "Mazmur 121:7-8",
  },
  {
    text: "Percayalah kepada TUHAN dengan segenap hatimu, dan janganlah bersandar kepada pengertianmu sendiri. Akuilah Dia dalam segala lakumu, maka Ia akan meluruskan jalanmu.",
    ref: "Amsal 3:5-6",
  },
  {
    text: "Serahkanlah perbuatanmu kepada TUHAN, maka terlaksanalah segala rencanamu.",
    ref: "Amsal 16:3",
  },
  {
    text: "Sebab Aku ini mengetahui rancangan-rancangan apa yang ada pada-Ku mengenai kamu, demikianlah firman TUHAN, yaitu rancangan damai sejahtera dan bukan rancangan kecelakaan, untuk memberikan kepadamu hari depan yang penuh harapan.",
    ref: "Yeremia 29:11",
  },
  {
    text: "Semoga Allah, sumber pengharapan, memenuhi kamu dengan segala sukacita dan damai sejahtera dalam iman kamu, supaya oleh kekuatan Roh Kudus kamu berlimpah-limpah dalam pengharapan.",
    ref: "Roma 15:13",
  },
  {
    text: "Lakukanlah segala pekerjaanmu dalam kasih!",
    ref: "1 Korintus 16:14",
  },
  {
    text: "Syukur kepada Allah karena karunia-Nya yang tak terkatakan itu!",
    ref: "2 Korintus 9:15",
  },
  {
    text: "Tetapi buah Roh ialah: kasih, sukacita, damai sejahtera, kesabaran, kemurahan, kebaikan, kesetiaan, kelemahlembutan, penguasaan diri.",
    ref: "Galatia 5:22-23",
  },
  {
    text: "Bersukacitalah senantiasa dalam Tuhan! Sekali lagi kukatakan: Bersukacitalah!",
    ref: "Filipi 4:4",
  },
  {
    text: "Janganlah hendaknya kamu kuatir tentang apapun juga, tetapi nyatakanlah dalam segala hal keinginanmu kepada Allah dalam doa dan permohonan dengan ucapan syukur.",
    ref: "Filipi 4:6",
  },
  {
    text: "Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan kepadaku.",
    ref: "Filipi 4:13",
  },
  {
    text: "Setiap pemberian yang baik dan setiap anugerah yang sempurna, datangnya dari atas, diturunkan dari Bapa segala terang; pada-Nya tidak ada perubahan atau bayangan karena pertukaran.",
    ref: "Yakobus 1:17",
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
const cardActionBtns = document.querySelectorAll("[data-card-action]");
const shareModal = document.getElementById("share-modal");
const closeShareModal = document.getElementById("close-share-modal");
const shareWaLink = document.getElementById("share-wa-link");
const shareIgBtn = document.getElementById("share-ig-btn");
const shareCopyBtn = document.getElementById("share-copy-btn");
const shareFeedback = document.getElementById("share-feedback");

const floatingCards = document.querySelectorAll(".floating-card");
const focusBackdrop = document.getElementById("focus-backdrop");

const musicBtn = document.getElementById("music-btn");
const musicIcon = document.getElementById("music-icon");
const musicLabel = document.getElementById("music-label");
const bgMusic = document.getElementById("bg-music");

let currentData = { ...DEFAULT_DATA };
let isOpened = false;
let isUntying = false;
let untyingTimer = null;
let currentVerseIdx = 0;

// Pilih ayat tetap per penerima (tidak berubah walaupun halaman di-refresh)
function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function getFixedVerseIndex(recipientKey) {
  const storageKey = `virtual_gift_natal_verse_${recipientKey || "default"}`;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) {
      const idx = Number(saved);
      if (Number.isInteger(idx) && idx >= 0 && idx < BIBLE_VERSES.length) {
        return idx;
      }
    }
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }

  const idx = hashString(String(recipientKey || "default").toLowerCase()) % BIBLE_VERSES.length;
  try {
    localStorage.setItem(storageKey, String(idx));
  } catch {
    // Abaikan
  }
  return idx;
}

function setVerseByIndex(idx) {
  const safeIdx = Number.isInteger(idx) && idx >= 0 && idx < BIBLE_VERSES.length ? idx : 0;
  currentVerseIdx = safeIdx;
  const v = BIBLE_VERSES[safeIdx];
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
    return matchRecordByKey(list, idOrSlug);
  } catch {
    return null;
  }
}

async function findIdbRecord(idOrSlug) {
  if (!idOrSlug || !window.indexedDB) return null;
  try {
    const db = await new Promise((resolve, reject) => {
      const req = indexedDB.open("virtual_gift_natal_db", 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains("gifts_kv")) {
          req.result.createObjectStore("gifts_kv");
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    const list = await new Promise((resolve) => {
      const tx = db.transaction("gifts_kv", "readonly");
      const req = tx.objectStore("gifts_kv").get("records");
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    });
    return matchRecordByKey(list, idOrSlug);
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
  const withoutPrefix = slug.replace(/^hadiahnatal_untuk/i, "");
  const raw = withoutPrefix.replace(/[0-9]+$/, "");
  return raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "";
}

function matchRecordByKey(list, key) {
  if (!Array.isArray(list) || !key) return null;
  const low = key.toLowerCase();
  return (
    list.find(
      (r) =>
        r.id === key ||
        (r.slug && r.slug.toLowerCase() === low) ||
        (r.slug && r.slug.toLowerCase() === `hadiahnatal_untuk${low}`) ||
        (r.to && r.to.toLowerCase().replace(/[^a-z0-9]/g, "") === low)
    ) || null
  );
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
  if (!search || /^\?(buat-hadiah|admin|creator)$/i.test(search)) {
    window.location.replace("buat-hadiah.html");
    return;
  }

  const params = new URLSearchParams(search);
  const slug = getSlugFromSearch(window.location.search);
  const giftId = params.get("id")?.trim() || "";
  const tokenData = params.get("g") ? decodeGiftToken(params.get("g")) : null;
  const targetKey = slug || giftId || tokenData?.id || "";

  let matchedRecord = findLocalRecord(targetKey);
  if (!matchedRecord && targetKey) {
    matchedRecord = await findIdbRecord(targetKey);
  }
  if (targetKey) {
    const sharedList = await fetchSharedRecords();
    const remoteMatch = matchRecordByKey(sharedList, targetKey);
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
      setVerseByIndex(vIdx);
    } else {
      setVerseByIndex(getFixedVerseIndex(targetKey || currentData.to));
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
  setVerseByIndex(getFixedVerseIndex(slug || currentData.to));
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

// Unduh & Bagikan Semua Kartu (Render Kartu Resolusi Tinggi ke PNG via Canvas)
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

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 10) {
  const words = String(text || "").split(/\s+/);
  let line = "";
  let curY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
      lineCount++;
      if (lineCount >= maxLines - 1) {
        break;
      }
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function renderCardToBlob(cardNum) {
  const W = 900;
  const H = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // 1. Latar gradien sesuai gaya impasto masing-masing kartu
  const palettes = {
    "1": ["#642a23", "#4d1f19"],
    "2": ["#8796b2", "#6d7c98"],
    "3": ["#256a56", "#194c3d"],
  };
  const [c1, c2] = palettes[cardNum] || palettes["1"];
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Border tipis dalam kartu
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 8;
  drawRoundedRect(ctx, 20, 20, W - 40, H - 40, 28);
  ctx.stroke();

  // 2. Titik-titik salju cat putih
  for (let i = 0; i < 65; i++) {
    const px = ((i * 137) % (W - 80)) + 40;
    const py = ((i * 211) % (H - 80)) + 40;
    ctx.beginPath();
    ctx.arc(px, py, (i % 3) + 2.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.fill();
  }

  // 3. Judul "Merry Christmas"
  ctx.save();
  ctx.translate(W / 2, 108);
  ctx.rotate(-0.03);
  ctx.font = 'bold 74px "Caveat", Georgia, serif';
  ctx.fillStyle = "#fffef9";
  ctx.textAlign = "center";
  ctx.shadowColor = "rgba(0,0,0,0.3)";
  ctx.shadowBlur = 10;
  ctx.fillText("Merry Christmas", 0, 0);
  ctx.restore();

  if (cardNum === "1" || cardNum === "2") {
    // Gambar ilustrasi SVG dari kartu (.impasto-svg)
    const svgEl = document.querySelector(`.card-${cardNum} .impasto-svg`);
    if (svgEl) {
      const svgStr = new XMLSerializer().serializeToString(svgEl);
      const svgUrl = URL.createObjectURL(new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" }));
      try {
        const artImg = await loadImageElement(svgUrl);
        ctx.drawImage(artImg, (W - 330) / 2, 145, 330, 220);
      } finally {
        URL.revokeObjectURL(svgUrl);
      }
    }

    // Panel krem untuk ucapan atau ayat
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.25)";
    ctx.shadowBlur = 24;
    ctx.fillStyle = "rgba(255, 252, 245, 0.96)";
    drawRoundedRect(ctx, 72, 395, W - 144, 590, 28);
    ctx.fill();
    ctx.restore();

    ctx.textAlign = "center";
    if (cardNum === "1") {
      ctx.fillStyle = "#111827";
      ctx.font = 'bold 48px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(`Untuk ${currentData.to},`, W / 2, 480);

      ctx.fillStyle = "#374151";
      ctx.font = '500 31px "Plus Jakarta Sans", sans-serif';
      const nextY = wrapText(ctx, currentData.msg, W / 2, 560, W - 230, 48, 7);

      ctx.fillStyle = "#6e5340";
      ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText("Dengan hangat,", W / 2, Math.max(nextY + 38, 860));

      ctx.fillStyle = "#111827";
      ctx.font = 'bold 44px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(currentData.from, W / 2, Math.max(nextY + 90, 912));
    } else {
      const verseObj = BIBLE_VERSES[currentVerseIdx] || BIBLE_VERSES[0];
      ctx.fillStyle = "#1f2937";
      ctx.font = 'italic 600 36px "Cormorant Garamond", Georgia, serif';
      const nextY = wrapText(ctx, `"${verseObj.text}"`, W / 2, 495, W - 220, 50, 8);

      ctx.fillStyle = "#a32222";
      ctx.font = '700 30px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(verseObj.ref, W / 2, Math.max(nextY + 26, 865));

      ctx.fillStyle = "#6e5340";
      ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Ayat spesial untuk ${currentData.to}`, W / 2, Math.max(nextY + 72, 915));
    }
  } else {
    // Kartu 3: Bingkai lukisan wajah digital
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.3)";
    ctx.shadowBlur = 24;
    ctx.fillStyle = "#fffaf0";
    drawRoundedRect(ctx, 110, 175, W - 220, W - 220, 26);
    ctx.fill();
    ctx.restore();

    const frameX = 126;
    const frameY = 191;
    const frameSize = W - 252;

    if (currentData.img) {
      try {
        const photo = await loadImageElement(currentData.img);
        ctx.save();
        drawRoundedRect(ctx, frameX, frameY, frameSize, frameSize, 18);
        ctx.clip();
        const scale = Math.max(frameSize / photo.width, frameSize / photo.height);
        const dw = photo.width * scale;
        const dh = photo.height * scale;
        ctx.drawImage(photo, frameX + (frameSize - dw) / 2, frameY + (frameSize - dh) / 2, dw, dh);
        ctx.restore();
      } catch {
        // Abaikan jika gagal memuat gambar eksternal CORS
      }
    } else {
      const svgEl = portraitPlaceholder.querySelector("svg");
      if (svgEl) {
        const svgStr = new XMLSerializer().serializeToString(svgEl);
        const svgUrl = URL.createObjectURL(new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" }));
        try {
          const sketchImg = await loadImageElement(svgUrl);
          ctx.save();
          drawRoundedRect(ctx, frameX, frameY, frameSize, frameSize, 18);
          ctx.clip();
          ctx.drawImage(sketchImg, frameX, frameY, frameSize, frameSize);
          ctx.restore();
        } finally {
          URL.revokeObjectURL(svgUrl);
        }
      }
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#fffef9";
    ctx.font = 'bold 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(`Potret ${currentData.to}`, W / 2, 945);

    ctx.fillStyle = "rgba(255,254,249,0.82)";
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Dari ${currentData.from}`, W / 2, 995);
  }

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), "image/png"));
}

function getCardShareText(cardNum) {
  if (cardNum === "1") {
    return `🎄 Selamat Hari Natal untuk ${currentData.to}!\n"${currentData.msg}"\n— ${currentData.from}\n\nLihat hadiah Natal virtualnya: ${window.location.href}`;
  }
  if (cardNum === "2") {
    const v = BIBLE_VERSES[currentVerseIdx] || BIBLE_VERSES[0];
    return `✨ Ayat Natal untuk ${currentData.to}:\n"${v.text}" (${v.ref})\n\nBuka kartu hadiahnya: ${window.location.href}`;
  }
  return `🎨 Lukisan Wajah Spesial Natal untuk ${currentData.to} dari ${currentData.from}!\nLihat di sini: ${window.location.href}`;
}

function getCardFilename(cardNum) {
  const safeName = sanitizeFilename(currentData.to);
  if (cardNum === "1") return `kartu-ucapan-natal-${safeName}.png`;
  if (cardNum === "2") return `kartu-ayat-natal-${safeName}.png`;
  return `lukisan-wajah-${safeName}.png`;
}

let activeShareCardNum = "1";

function openShareModal(cardNum) {
  activeShareCardNum = cardNum;
  shareFeedback.textContent = "";
  const text = getCardShareText(cardNum);
  shareWaLink.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  shareModal.classList.remove("hidden");
}

function closeShareDialog() {
  shareModal.classList.add("hidden");
}

if (closeShareModal) closeShareModal.addEventListener("click", closeShareDialog);
if (shareModal) {
  shareModal.addEventListener("click", (e) => {
    if (e.target === shareModal) closeShareDialog();
  });
}

if (shareIgBtn) {
  shareIgBtn.addEventListener("click", async () => {
    const blob = await renderCardToBlob(activeShareCardNum);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    triggerDownload(url, getCardFilename(activeShareCardNum));
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    shareFeedback.textContent = "Gambar kartu tersimpan! Buka Instagram lalu unggah dari Galeri ke Story/Feed 📸";
  });
}

if (shareCopyBtn) {
  shareCopyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(getCardShareText(activeShareCardNum));
      shareFeedback.textContent = "Teks & link berhasil disalin! Siap ditempel ke WA / IG ✓";
    } catch {
      shareFeedback.textContent = "Salin manual dari address bar browser.";
    }
  });
}

async function getPortraitOnlyBlob() {
  if (currentData.img) {
    try {
      const res = await fetch(currentData.img);
      if (res.ok) return await res.blob();
    } catch {
      // Lanjut ke fallback canvas / direct download
    }
    try {
      const photo = await loadImageElement(currentData.img);
      const canvas = document.createElement("canvas");
      canvas.width = photo.naturalWidth || photo.width;
      canvas.height = photo.naturalHeight || photo.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(photo, 0, 0);
      return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
    } catch {
      return null;
    }
  }

  const svgEl = portraitPlaceholder.querySelector("svg");
  if (!svgEl) return null;
  const svgStr = new XMLSerializer().serializeToString(svgEl);
  const svgUrl = URL.createObjectURL(new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const img = await loadImageElement(svgUrl);
    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 840;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

cardActionBtns.forEach((btn) => {
  btn.addEventListener("click", async (e) => {
    e.stopPropagation(); // Jangan ubah status fokus kartu
    const action = btn.dataset.cardAction;
    const cardNum = btn.dataset.card || "1";

    if (action === "download") {
      if (cardNum === "3") {
        // Khusus lukisan wajah: unduh gambarnya saja tanpa bingkai kartu
        const portraitBlob = await getPortraitOnlyBlob();
        if (portraitBlob) {
          const url = URL.createObjectURL(portraitBlob);
          triggerDownload(url, getCardFilename("3"));
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } else if (currentData.img) {
          triggerDownload(currentData.img, getCardFilename("3"));
        }
        return;
      }

      const blob = await renderCardToBlob(cardNum);
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      triggerDownload(url, getCardFilename(cardNum));
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }

    if (action === "share") {
      const blob = await renderCardToBlob(cardNum);
      const filename = getCardFilename(cardNum);
      const text = getCardShareText(cardNum);

      if (blob && navigator.canShare && navigator.share) {
        try {
          const file = new File([blob], filename, { type: "image/png" });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: "Hadiah Natal Virtual 🎄",
              text,
              files: [file],
            });
            return;
          }
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      // Fallback untuk browser desktop: tampilkan modal WA / Instagram / Salin Link
      openShareModal(cardNum);
    }
  });
});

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

  const flakes = Array.from({ length: 75 }, (_, idx) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.5 + 1.2,
    speedY: Math.random() * 1.0 + 0.4,
    speedX: Math.random() * 0.6 - 0.3,
    opacity: Math.random() * 0.55 + 0.35,
    isGold: idx % 3 === 0,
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
      ctx.fillStyle = f.isGold
        ? `rgba(200, 146, 56, ${f.opacity * 0.75})`
        : `rgba(255, 253, 248, ${f.opacity})`;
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
let isStartingMusic = false;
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
  if (isPlayingMusic || isStartingMusic) return;
  isStartingMusic = true;

  try {
    bgMusic.volume = 0.75;
    await bgMusic.play();
    isPlayingMusic = true;
    usingAudioFile = true;
    musicBtn.setAttribute("aria-pressed", "true");
    musicIcon.textContent = "🔊";
    musicLabel.textContent = "Hentikan: Last Christmas";
  } catch (err) {
    if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) {
      // Browser memblokir autoplay sebelum ada interaksi: siapkan pemicu instan di sentuhan/klik pertama (kecuali tombol musik sendiri)
      if (autoUnlock) {
        const unlock = (ev) => {
          if (ev.target && ev.target.closest && ev.target.closest("#music-btn")) return;
          document.removeEventListener("click", unlock, true);
          document.removeEventListener("touchstart", unlock, true);
          document.removeEventListener("keydown", unlock, true);
          if (!isPlayingMusic) startMusic();
        };
        document.addEventListener("click", unlock, true);
        document.addEventListener("touchstart", unlock, true);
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
  } finally {
    isStartingMusic = false;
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
