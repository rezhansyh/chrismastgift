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

const STORAGE_KEY = "virtual_gift_natal_records_v1";
const DELETED_KEY = "virtual_gift_natal_deleted_v1";
const IDB_NAME = "virtual_gift_natal_db";
const IDB_STORE = "gifts_kv";

const giftForm = document.getElementById("gift-form");
const formHeading = document.getElementById("form-heading");
const resetFormBtn = document.getElementById("reset-form-btn");
const editingIdInput = document.getElementById("editing-id");
const inputTo = document.getElementById("input-to");
const inputFrom = document.getElementById("input-from");
const inputMsg = document.getElementById("input-msg");
const inputVerse = document.getElementById("input-verse");
const randomVerseBtn = document.getElementById("random-verse-btn");
const inputImgUrl = document.getElementById("input-img-url");
const inputImgFile = document.getElementById("input-img-file");
const clearImgBtn = document.getElementById("clear-img-btn");
const imgPreviewWrap = document.getElementById("img-preview-wrap");
const imgPreview = document.getElementById("img-preview");
const formStatus = document.getElementById("form-status");
const giftsTbody = document.getElementById("gifts-tbody");
const totalCountEl = document.getElementById("total-count");
const exportJsonBtn = document.getElementById("export-json-btn");

let records = loadRecords();
let deletedIds = loadDeletedIds();

function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadDeletedIds() {
  try {
    const raw = localStorage.getItem(DELETED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDeletedIds() {
  try {
    localStorage.setItem(DELETED_KEY, JSON.stringify(deletedIds.slice(-100)));
  } catch {
    // Abaikan jika kuota localStorage penuh
  }
}

function openGiftDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error("No IndexedDB"));
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGetRecords() {
  try {
    const db = await openGiftDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get("records");
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function idbSaveRecords(list) {
  try {
    const db = await openGiftDB();
    await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(list, "records");
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Abaikan jika IndexedDB tidak tersedia
  }
}

function saveLocalCache() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Jika gambar terlalu besar untuk localStorage, tetap tersimpan di IndexedDB & server
  }
  idbSaveRecords(records);
}

async function syncToServer() {
  try {
    await fetch("/api/gifts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(records),
      keepalive: true,
    });
  } catch {
    // Mode statis tanpa server.js: tetap aman di IndexedDB & localStorage
  }
}

function saveRecords() {
  saveLocalCache();
  syncToServer();
}

function mergeRecordLists(primary, secondary, { includeSecondary = true } = {}) {
  const map = new Map();
  for (const item of primary) {
    if (item && item.id) map.set(item.id, item);
  }
  if (includeSecondary) {
    for (const item of secondary) {
      if (!item || !item.id || deletedIds.includes(item.id)) continue;
      const existing = map.get(item.id);
      if (!existing) {
        map.set(item.id, item);
      } else {
        const tExisting = Date.parse(existing.updatedAt || existing.createdAt || 0) || 0;
        const tRemote = Date.parse(item.updatedAt || item.createdAt || 0) || 0;
        if (tRemote > tExisting) {
          map.set(item.id, item);
        }
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => {
    const ta = Date.parse(a.updatedAt || a.createdAt || 0) || 0;
    const tb = Date.parse(b.updatedAt || b.createdAt || 0) || 0;
    return tb - ta;
  });
}

async function initRecordsFromServer() {
  // 1. Pulihkan dari IndexedDB terlebih dahulu jika localStorage kosong/terbatas
  const idbRecords = await idbGetRecords();
  if (Array.isArray(idbRecords) && idbRecords.length > 0) {
    records = mergeRecordLists(records, idbRecords);
    renderTable();
  }

  // 2. Cek apakah backend /api/gifts aktif
  try {
    const res = await fetch("/api/gifts", { cache: "no-store" });
    if (res.ok) {
      const remote = await res.json();
      if (Array.isArray(remote)) {
        const merged = mergeRecordLists(records, remote);
        const needsServerPush = merged.length !== remote.length ||
          merged.some((m) => {
            const r = remote.find((x) => x.id === m.id);
            return !r || r.updatedAt !== m.updatedAt;
          });
        records = merged;
        saveLocalCache();
        renderTable();
        if (needsServerPush) syncToServer();
        return;
      }
    }
  } catch {
    // Lanjut ke mode statis gifts.json
  }

  // 3. Mode statis (gifts.json): JANGAN menimpa data lokal, cukup gabungkan yang belum ada
  try {
    const res = await fetch("gifts.json", { cache: "no-store" });
    if (res.ok) {
      const remote = await res.json();
      if (Array.isArray(remote) && remote.length > 0) {
        records = mergeRecordLists(records, remote);
        saveLocalCache();
        renderTable();
      }
    }
  } catch {
    // Tidak ada gifts.json
  }
}

function populateVerseOptions() {
  inputVerse.innerHTML = "";
  BIBLE_VERSES.forEach((v, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = `${v.ref} — ${v.text.slice(0, 48)}...`;
    inputVerse.appendChild(opt);
  });
  inputVerse.value = String(Math.floor(Math.random() * BIBLE_VERSES.length));
}

function makeSlug(name, excludeId = "") {
  const clean = (name || "kamu")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  let base = clean || "kamu";
  if (["buathadiah", "admin", "creator"].includes(base)) {
    base = `untuk${base}`;
  }
  let slug = base;
  let counter = 2;
  while (records.some((r) => r.slug === slug && r.id !== excludeId)) {
    slug = `${base}${counter}`;
    counter++;
  }
  return slug;
}

function buildRecipientUrl(record) {
  const slug = record.slug || makeSlug(record.to, record.id);
  const base = new URL("./", window.location.href);
  return `${base.origin}${base.pathname}?${slug}`;
}

function updateImagePreview(src) {
  if (src) {
    imgPreview.src = src;
    imgPreviewWrap.classList.remove("hidden");
  } else {
    imgPreview.src = "";
    imgPreviewWrap.classList.add("hidden");
  }
}

function resetFormState() {
  editingIdInput.value = "";
  formHeading.textContent = "Buat Hadiah Baru";
  resetFormBtn.classList.add("hidden");
  giftForm.reset();
  inputVerse.value = String(Math.floor(Math.random() * BIBLE_VERSES.length));
  updateImagePreview("");
}

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "-";
  }
}

function renderTable() {
  totalCountEl.textContent = String(records.length);
  if (records.length === 0) {
    giftsTbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="6">Belum ada link hadiah yang dibuat. Isi form di samping untuk membuat link pertama.</td>
      </tr>
    `;
    return;
  }

  giftsTbody.innerHTML = "";
  records.forEach((rec, index) => {
    const tr = document.createElement("tr");
    const verseRef = BIBLE_VERSES[rec.v]?.ref || "Acak";
    const shareUrl = buildRecipientUrl(rec);

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td><strong></strong></td>
      <td></td>
      <td></td>
      <td>${formatTime(rec.updatedAt || rec.createdAt)}</td>
      <td>
        <div class="action-group">
          <button type="button" class="act-btn act-copy">Salin Link</button>
          <a class="act-btn act-open" target="_blank" rel="noopener">Buka</a>
          <button type="button" class="act-btn act-edit">Edit</button>
          <button type="button" class="act-btn act-del">Hapus</button>
        </div>
      </td>
    `;

    const cells = tr.querySelectorAll("td");
    cells[1].querySelector("strong").textContent = rec.to;
    cells[2].textContent = rec.from;
    cells[3].textContent = verseRef;

    const copyBtn = tr.querySelector(".act-copy");
    const openLink = tr.querySelector(".act-open");
    const editBtn = tr.querySelector(".act-edit");
    const delBtn = tr.querySelector(".act-del");

    openLink.href = shareUrl;

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(shareUrl);
        copyBtn.textContent = "Tersalin ✓";
        setTimeout(() => {
          copyBtn.textContent = "Salin Link";
        }, 1600);
      } catch {
        formStatus.textContent = "Link siap: klik tombol Buka lalu salin URL dari address bar.";
      }
    });

    editBtn.addEventListener("click", () => {
      editingIdInput.value = rec.id;
      formHeading.textContent = `Edit Hadiah: ${rec.to}`;
      resetFormBtn.classList.remove("hidden");
      inputTo.value = rec.to;
      inputFrom.value = rec.from;
      inputMsg.value = rec.msg;
      inputVerse.value = String(rec.v);
      inputImgUrl.value = rec.img || "";
      updateImagePreview(rec.img || "");
      formStatus.textContent = "";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    delBtn.addEventListener("click", () => {
      if (!deletedIds.includes(rec.id)) {
        deletedIds.push(rec.id);
        saveDeletedIds();
      }
      records = records.filter((item) => item.id !== rec.id);
      saveRecords();
      if (editingIdInput.value === rec.id) resetFormState();
      renderTable();
    });

    giftsTbody.appendChild(tr);
  });
}

// Kompresi gambar upload agar ringkas di link & localStorage
function compressUploadedImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 260;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.65));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

inputImgFile.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const dataUrl = await compressUploadedImage(file);
  inputImgUrl.value = dataUrl;
  updateImagePreview(dataUrl);
});

inputImgUrl.addEventListener("input", () => {
  updateImagePreview(inputImgUrl.value.trim());
});

clearImgBtn.addEventListener("click", () => {
  inputImgUrl.value = "";
  inputImgFile.value = "";
  updateImagePreview("");
});

randomVerseBtn.addEventListener("click", () => {
  const next = Math.floor(Math.random() * BIBLE_VERSES.length);
  inputVerse.value = String(next);
});

resetFormBtn.addEventListener("click", () => {
  resetFormState();
  formStatus.textContent = "";
});

giftForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = editingIdInput.value;
  const now = new Date().toISOString();

  const recordId = editId || `gift_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  deletedIds = deletedIds.filter((id) => id !== recordId);
  saveDeletedIds();
  const payload = {
    id: recordId,
    slug: makeSlug(inputTo.value.trim(), recordId),
    to: inputTo.value.trim(),
    from: inputFrom.value.trim(),
    msg: inputMsg.value.trim(),
    v: Number(inputVerse.value) || 0,
    img: inputImgUrl.value.trim(),
    createdAt: now,
    updatedAt: now,
  };

  if (editId) {
    const idx = records.findIndex((r) => r.id === editId);
    if (idx >= 0) {
      payload.createdAt = records[idx].createdAt;
      records[idx] = payload;
    }
    formStatus.textContent = `Hadiah untuk ${payload.to} berhasil diperbarui & link siap dibagikan!`;
  } else {
    records.unshift(payload);
    formStatus.textContent = `Link hadiah untuk ${payload.to} berhasil dibuat dan disimpan ke tabel!`;
  }

  saveRecords();
  renderTable();

  const shareUrl = buildRecipientUrl(payload);
  try {
    await navigator.clipboard.writeText(shareUrl);
    formStatus.textContent += " (Link otomatis disalin ke clipboard ✓)";
  } catch {
    // Abaikan jika clipboard ditolak
  }

  resetFormState();
});

if (exportJsonBtn) {
  exportJsonBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gifts.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
}

populateVerseOptions();
renderTable();
initRecordsFromServer();
