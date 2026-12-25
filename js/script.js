(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sparse, slow snowfall.
  const snowLayer = document.getElementById("snow-layer");
  if (snowLayer && !reduceMotion) {
    const fragment = document.createDocumentFragment();
    const count = window.innerWidth < 640 ? 16 : 25;
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement("i");
      flake.className = "snowflake";
      flake.style.setProperty("--left", Math.random() * 100 + "%");
      flake.style.setProperty("--size", (2 + Math.random() * 2) + "px");
      flake.style.setProperty("--opacity", (0.16 + Math.random() * 0.25).toFixed(2));
      flake.style.setProperty("--duration", (19 + Math.random() * 15) + "s");
      flake.style.setProperty("--delay", (-Math.random() * 30) + "s");
      flake.style.setProperty("--drift", (-24 + Math.random() * 48) + "px");
      fragment.appendChild(flake);
    }
    snowLayer.appendChild(fragment);
  }

  // Scroll reveal; reduced-motion users see content immediately.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Elapsed time since 31 July 2026, midnight in Bangkok.
  const relationshipStart = new Date("2026-07-31T00:00:00+07:00").getTime();
  const daysNode = document.getElementById("days");
  const hoursNode = document.getElementById("hours");
  const minutesNode = document.getElementById("minutes");
  const secondsNode = document.getElementById("seconds");

  function updateCounter() {
    const elapsed = Math.max(0, Date.now() - relationshipStart);
    const totalSeconds = Math.floor(elapsed / 1000);
    daysNode.textContent = String(Math.floor(totalSeconds / 86400)).padStart(3, "0");
    hoursNode.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
    minutesNode.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    secondsNode.textContent = String(totalSeconds % 60).padStart(2, "0");
  }
  updateCounter();
  window.setInterval(updateCounter, 1000);

  // Christmas tree lights and rotating greeting.
  const treeScene = document.getElementById("tree-scene");
  const treeButton = document.getElementById("tree-button");
  const secondaryTreeButton = document.getElementById("tree-button-secondary");
  const secondaryTreeLabel = secondaryTreeButton.querySelector(".tree-action-label");
  const greetingButton = document.getElementById("greeting-button");
  const greetingMessage = document.getElementById("greeting-message");
  const wishes = [
    "ขอให้ทุกวันของเธอมีเรื่องเล็ก ๆ ที่ทำให้ยิ้มได้",
    "ขอให้ปีนี้ใจดีกับเธอ และมีคนคอยอยู่ข้าง ๆ เสมอ",
    "ขอให้ความฝันของเธอค่อย ๆ กลายเป็นความจริงทีละเรื่อง",
    "ขอให้เธอภูมิใจในตัวเอง เหมือนที่เค้าภูมิใจในตัวเธอ",
    "ไม่ว่าจะเป็นวันธรรมดาหรือวันพิเศษ ขอให้เธอมีความสุขนะ",
    "ขอให้เราได้สร้างความทรงจำดี ๆ ด้วยกันไปอีกเยอะเลย"
  ];
  let lightsOn = false;
  function toggleTreeLights() {
    lightsOn = !lightsOn;
    treeScene.classList.toggle("is-lit", lightsOn);
    const label = lightsOn ? "ปิดไฟต้นคริสต์มาส" : "เปิดไฟต้นคริสต์มาส";
    treeButton.setAttribute("aria-label", label);
    secondaryTreeLabel.textContent = label;
  }
  treeButton.addEventListener("click", toggleTreeLights);
  secondaryTreeButton.addEventListener("click", toggleTreeLights);
  greetingButton.addEventListener("click", () => {
    const choices = wishes.filter((wish) => wish !== greetingMessage.textContent);
    greetingMessage.textContent = choices[Math.floor(Math.random() * choices.length)];
  });

  // Private reflection: never write answers to storage or send them anywhere.
  const reflectionForm = document.getElementById("reflection-form");
  const reflectionStrength = document.getElementById("reflection-strength");
  const reflectionGrowth = document.getElementById("reflection-growth");
  const reflectionError = document.getElementById("reflection-error");
  const reflectionResults = document.getElementById("reflection-results");
  const reflectionSkip = document.getElementById("reflection-skip");

  function clearReflectionAnswers() {
    if (reflectionForm) reflectionForm.reset();
    if (reflectionStrength) reflectionStrength.value = "";
    if (reflectionGrowth) reflectionGrowth.value = "";
  }

  function revealReflectionAnswers() {
    if (!reflectionForm || !reflectionResults) return;
    clearReflectionAnswers();
    reflectionForm.hidden = true;
    reflectionResults.hidden = false;
    reflectionResults.setAttribute("tabindex", "-1");
    reflectionResults.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
    window.setTimeout(() => reflectionResults.focus({ preventScroll: true }), reduceMotion ? 0 : 350);
  }

  if (reflectionForm) {
    window.addEventListener("pagehide", clearReflectionAnswers);
    reflectionForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const hasStrength = reflectionStrength.value.trim().length > 0;
      const hasGrowth = reflectionGrowth.value.trim().length > 0;
      if (!hasStrength || !hasGrowth) {
        reflectionError.textContent = "ถ้าต้องการตอบ กรุณาเขียนให้ครบทั้งสองข้อ หรือเลือกข้ามเพื่ออ่านคำตอบได้เลย";
        (hasStrength ? reflectionGrowth : reflectionStrength).focus();
        return;
      }
      reflectionError.textContent = "";
      revealReflectionAnswers();
    });
  }

  if (reflectionSkip) {
    reflectionSkip.addEventListener("click", () => {
      if (reflectionError) reflectionError.textContent = "";
      revealReflectionAnswers();
    });
  }

  // The four-digit code unlocks the client-side letter.
  const secretForm = document.getElementById("secret-form");
  const secretCode = document.getElementById("secret-code");
  const secretError = document.getElementById("secret-error");
  const secretLocked = document.getElementById("secret-locked");
  const secretUnlocked = document.getElementById("secret-unlocked");
  secretForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (secretCode.value.trim() === "0731") {
      secretLocked.hidden = true;
      secretUnlocked.hidden = false;
      secretError.textContent = "";
    } else {
      secretError.textContent = "รหัสยังไม่ถูกต้อง ลองอีกครั้งนะ";
      secretCode.value = "";
      secretCode.focus();
    }
  });

  // Claimed vouchers are saved in localStorage on this browser only.
  const voucherStorageKey = "merry-christmas-2026-vouchers";
  let claimedVouchers = {};
  try {
    claimedVouchers = JSON.parse(localStorage.getItem(voucherStorageKey) || "{}") || {};
  } catch (_error) {
    claimedVouchers = {};
  }

  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function renderVoucher(card, isClaimed) {
    const button = card.querySelector(".claim-button");
    button.disabled = isClaimed;
    button.querySelector("span").textContent = isClaimed ? "เก็บเข้ากระเป๋าแล้ว" : "เก็บคูปองนี้";
    
    card.classList.toggle("is-claimed", isClaimed);
  }

  document.querySelectorAll(".voucher-card").forEach((card) => {
    const id = card.dataset.voucher;
    renderVoucher(card, Boolean(claimedVouchers[id]));
    card.querySelector(".claim-button").addEventListener("click", () => {
      if (claimedVouchers[id]) return;
      claimedVouchers[id] = true;
      try {
        localStorage.setItem(voucherStorageKey, JSON.stringify(claimedVouchers));
      } catch (_error) {
        // The button still updates for this page session if storage is unavailable.
      }
      renderVoucher(card, true);
      showToast("เก็บคูปองเข้ากระเป๋าแล้ว");
    });
  });

  // Memory gallery: persist photos and captions locally with IndexedDB.
  const memoryCards = document.querySelectorAll(".memory-card");
  const memoryDBPromise = new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB is unavailable"));
      return;
    }
    const request = indexedDB.open("merry-christmas-memory-gallery", 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("memories")) {
        db.createObjectStore("memories", { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open memory database"));
  });

  async function readMemory(id) {
    const db = await memoryDBPromise;
    return new Promise((resolve, reject) => {
      const request = db.transaction("memories", "readonly").objectStore("memories").get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  async function writeMemory(record) {
    const db = await memoryDBPromise;
    return new Promise((resolve, reject) => {
      const transaction = db.transaction("memories", "readwrite");
      transaction.objectStore("memories").put(record);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error || new Error("Memory save was cancelled"));
    });
  }

  memoryCards.forEach((card, index) => {
    const id = String(index + 1);
    const fileInput = card.querySelector(".file-input");
    const preview = card.querySelector(".memory-preview");
    const placeholder = card.querySelector(".photo-placeholder");
    const status = card.querySelector(".photo-status");
    const dateInput = card.querySelector(".memory-date");
    const captionInput = card.querySelector(".memory-caption");
    let currentUrl = null;
    let record = { id, date: "", caption: "", image: null };

    function showSavedImage(blob) {
      if (!blob) return;
      if (currentUrl) URL.revokeObjectURL(currentUrl);
      currentUrl = URL.createObjectURL(blob);
      preview.src = currentUrl;
      preview.hidden = false;
      placeholder.hidden = true;
      status.textContent = "SAVED LOCALLY";
    }

    async function persistRecord(message) {
      try {
        await writeMemory(record);
        status.textContent = record.image ? "SAVED LOCALLY" : "DETAILS SAVED";
        if (message) showToast(message);
      } catch (_error) {
        status.textContent = "NOT SAVED";
        showToast("บันทึกไม่สำเร็จ พื้นที่จัดเก็บอาจไม่เพียงพอ");
      }
    }

    readMemory(id).then((saved) => {
      if (!saved) return;
      record = { ...record, ...saved };
      dateInput.value = record.date || "";
      captionInput.value = record.caption || "";
      showSavedImage(record.image);
      if (!record.image) status.textContent = "DETAILS SAVED";
    }).catch(() => {
      status.textContent = "LOCAL SAVE UNAVAILABLE";
    });

    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        showToast("กรุณาเลือกไฟล์รูปภาพ");
        fileInput.value = "";
        return;
      }
      if (file.size > 12 * 1024 * 1024) {
        showToast("รูปมีขนาดใหญ่เกินไป (สูงสุด 12 MB)");
        fileInput.value = "";
        return;
      }
      record.image = file;
      showSavedImage(file);
      persistRecord("บันทึกความทรงจำไว้ในอุปกรณ์นี้แล้ว");
    });

    dateInput.addEventListener("change", () => {
      record.date = dateInput.value;
      persistRecord("บันทึกวันที่แล้ว");
    });

    captionInput.addEventListener("change", () => {
      record.caption = captionInput.value.trim();
      persistRecord("บันทึกคำบรรยายแล้ว");
    });

    window.addEventListener("pagehide", () => {
      if (currentUrl) URL.revokeObjectURL(currentUrl);
    });
  });

  // Original soft synthesized bell tones; no music file or external track is used.
  const musicToggle = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  let audioContext = null;
  let musicInterval = null;
  let musicPlaying = false;
  const bellNotes = [659.25, 783.99, 987.77, 783.99];

  function playBellNote(frequency, startAt) {
    if (!audioContext) return;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(0.035, startAt + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 1.15);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + 1.2);
  }

  function playBellPhrase() {
    if (!audioContext || audioContext.state !== "running") return;
    const startAt = audioContext.currentTime + 0.08;
    bellNotes.forEach((frequency, index) => playBellNote(frequency, startAt + index * 0.48));
  }

  musicToggle.addEventListener("click", async () => {
    if (!musicPlaying) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        showToast("เบราว์เซอร์นี้ไม่รองรับเสียงบรรยากาศ");
        return;
      }
      try {
        if (!audioContext) audioContext = new AudioContextClass();
        await audioContext.resume();
        musicPlaying = true;
        musicToggle.setAttribute("aria-pressed", "true");
        musicLabel.textContent = "MUSIC ON";
        playBellPhrase();
        musicInterval = window.setInterval(playBellPhrase, 7200);
      } catch (_error) {
        showToast("ไม่สามารถเปิดเสียงได้ในขณะนี้");
      }
    } else {
      musicPlaying = false;
      musicToggle.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "MUSIC OFF";
      window.clearInterval(musicInterval);
      if (audioContext) audioContext.suspend();
    }
  });

    // Visual-only page progress indicator. It does not touch existing feature state.
  const pageProgressBar = document.getElementById("page-progress-bar");
  if (pageProgressBar) {
    let progressFrame = 0;
    const updatePageProgress = () => {
      if (progressFrame) return;
      progressFrame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        pageProgressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
        progressFrame = 0;
      });
    };
    window.addEventListener("scroll", updatePageProgress, { passive: true });
    window.addEventListener("resize", updatePageProgress, { passive: true });
    updatePageProgress();
  }
})();