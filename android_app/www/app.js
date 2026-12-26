(function () {
  const CATALOG_URL = "https://lauju1909.github.io/sternenarche-astraea/episodes.json";

  const FALLBACK_CATALOG = {
    app_name: "Lauju Hörspiele",
    artist: "Lauju",
    test_notice: "Hinweis (Technik-Test): Alle Hörspiele in dieser App und auf dieser Webseite sind experimentelle Tests von Lauju, um auszuprobieren, was heute technisch mit modernen KI-Stimmen, Musik und Sounddesign möglich ist.",
    episodes: [
      {
        id: "sternenarche-astraea-s01e01",
        series: "Sternenarche Asträa",
        episode_number: 1,
        title: "Folge 1: Die Nacht der tausend Sonnen",
        description: "Nach tausend Sonnenjahren Krieg gegen die stählerne Chrom-Legion schöpfen die zwölf vereinigten Welten Hoffnung auf Frieden. Doch am Eisnebel von Karon wartet ein gewaltiger Hinterhalt.",
        duration_text: "13:26",
        audio_url: "https://lauju1909.github.io/sternenarche-astraea/audio/sternenarche_astraea_folge1.mp3",
        ai_disclosure: "Hinweis gemäß EU AI Act Art. 50: Alle 11 Sprecherstimmen (Google Gemini 2.5 Flash TTS) sowie die Titelmelodie (Suno Pro Plan, Lauju) wurden mit KI erzeugt.",
        credits: "Produktion: Lauju | Musik: Suno Pro (Lauju) & Scott Buckley (CC-BY 4.0) | SFX: CC0 / Public Domain & eigene Analog-Synthese",
        chapters: [
          { title: "Prolog & Vorspann – Die Zwölf Welten", start_sec: 0 },
          { title: "Szene 1 – Aufklärungs-Patrouille am Eisnebel von Karon", start_sec: 64 },
          { title: "Szene 2 – Kommandobrücke der Asträa: Verrat am Friedensgipfel", start_sec: 151 },
          { title: "Szene 3 – Alarmstart vom Hangardeck", start_sec: 277 },
          { title: "Szene 4 – An Bord des feindlichen Basisschiffs Obsidian Eins", start_sec: 337 },
          { title: "Szene 5 – Die große Raumschlacht im Asteroidenfeld", start_sec: 440 },
          { title: "Szene 6 – Triebwerksschaden & Notlandung unter Beschuss", start_sec: 506 },
          { title: "Szene 7 – Stille im All & Kurs auf die dreizehnte Welt", start_sec: 582 },
          { title: "Abspann, KI-Hinweis & Lizenz-Credits", start_sec: 722 }
        ]
      }
    ]
  };

  const html = document.documentElement;
  const statusEl = document.getElementById("live-status");
  const listEl = document.getElementById("episode-list");
  const playerSection = document.getElementById("player-section");
  const audio = document.getElementById("audio-player");
  const btnPlay = document.getElementById("btn-play");
  const btnBack = document.getElementById("btn-back");
  const btnFwd = document.getElementById("btn-fwd");
  const speedSelect = document.getElementById("speed-select");
  const btnDownload = document.getElementById("btn-download");
  const chapterList = document.getElementById("chapter-list");

  function announce(msg) {
    if (statusEl) statusEl.textContent = msg;
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  // Accessibility controls
  document.querySelectorAll("[data-set-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sz = btn.getAttribute("data-set-font");
      html.setAttribute("data-font", sz);
      document.querySelectorAll("[data-set-font]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      try { localStorage.setItem("lh_font", sz); } catch (_) {}
    });
  });

  const themeBtn = document.getElementById("btn-theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      themeBtn.setAttribute("aria-pressed", String(next === "light"));
      themeBtn.textContent = next === "light" ? "Weltraum-Dunkel" : "Heller Kontrast";
      try { localStorage.setItem("lh_theme", next); } catch (_) {}
    });
  }

  try {
    const sf = localStorage.getItem("lh_font");
    if (sf) { const b = document.querySelector(`[data-set-font="${sf}"]`); if (b) b.click(); }
    if (localStorage.getItem("lh_theme") === "light" && themeBtn) themeBtn.click();
  } catch (_) {}

  function openAndPlayEpisode(ep, autoplay) {
    if (!playerSection || !audio) return;
    playerSection.hidden = false;
    document.getElementById("player-title").textContent = (ep.series ? ep.series + " – " : "") + ep.title;
    document.getElementById("player-subtitle").textContent = "Laufzeit: " + (ep.duration_text || "—") + " · Technik-Test von Lauju";
    document.getElementById("player-ai-note").textContent = ep.ai_disclosure || "";
    document.getElementById("player-credits").textContent = ep.credits || "";
    if (btnDownload) {
      btnDownload.href = ep.audio_url;
      btnDownload.setAttribute("download", (ep.id || "hoerspiel") + ".mp3");
    }

    if (audio.src !== ep.audio_url) {
      audio.src = ep.audio_url;
      audio.load();
    }

    if (chapterList) {
      chapterList.innerHTML = "";
      (ep.chapters || []).forEach((ch) => {
        const li = document.createElement("li");
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chapter-btn";
        const sp1 = document.createElement("span");
        sp1.textContent = ch.title;
        const sp2 = document.createElement("span");
        sp2.className = "chapter-time";
        sp2.textContent = fmtTime(ch.start_sec || 0);
        b.appendChild(sp1);
        b.appendChild(sp2);
        b.addEventListener("click", () => {
          audio.currentTime = Number(ch.start_sec || 0);
          audio.play().catch(() => {});
          announce("Springe zu " + ch.title + " (" + fmtTime(ch.start_sec || 0) + ")");
        });
        li.appendChild(b);
        chapterList.appendChild(li);
      });
    }

    playerSection.scrollIntoView({ behavior: "smooth", block: "start" });
    if (autoplay) {
      audio.play().catch(() => announce("Klicke auf Abspielen, um die Wiedergabe zu starten."));
    }
    announce("Hörspiel geladen: " + ep.title);
  }

  function renderCatalog(cat) {
    const noticeEl = document.getElementById("notice-text");
    if (noticeEl && cat.test_notice) noticeEl.textContent = cat.test_notice;
    if (!listEl) return;
    listEl.innerHTML = "";
    const eps = Array.isArray(cat.episodes) ? cat.episodes : [];
    if (!eps.length) {
      listEl.textContent = "Noch keine Hörspiele im Katalog gefunden.";
      return;
    }
    eps.forEach((ep) => {
      const card = document.createElement("article");
      card.className = "episode-card";
      card.setAttribute("role", "listitem");

      const h3 = document.createElement("h3");
      h3.textContent = (ep.series ? ep.series + " – " : "") + ep.title;
      const desc = document.createElement("p");
      desc.textContent = ep.description || "";
      const meta = document.createElement("p");
      meta.className = "muted";
      meta.textContent = "Laufzeit: " + (ep.duration_text || "—") + " · Experimenteller Technik-Test von Lauju";

      const row = document.createElement("div");
      row.className = "controls-row";
      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "btn-primary";
      playBtn.textContent = "Wiedergabe starten";
      playBtn.addEventListener("click", () => openAndPlayEpisode(ep, true));
      row.appendChild(playBtn);

      card.appendChild(h3);
      card.appendChild(desc);
      card.appendChild(meta);
      card.appendChild(row);
      listEl.appendChild(card);
    });
  }

  async function loadCatalog() {
    announce("Lade Hörspiel-Katalog...");
    try {
      const res = await fetch(CATALOG_URL + "?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      renderCatalog(data);
      announce("Katalog aktualisiert (" + (data.episodes || []).length + " Hörspiel(e)).");
    } catch (_) {
      renderCatalog(FALLBACK_CATALOG);
      announce("Offline-Katalog geladen.");
    }
  }

  if (audio && btnPlay) {
    btnPlay.addEventListener("click", () => { audio.paused ? audio.play().catch(() => {}) : audio.pause(); });
    audio.addEventListener("play", () => { btnPlay.textContent = "Pause"; announce("Wiedergabe läuft."); });
    audio.addEventListener("pause", () => { btnPlay.textContent = "Abspielen"; announce("Pausiert bei " + fmtTime(audio.currentTime)); });
  }
  if (audio && btnBack) btnBack.addEventListener("click", () => { audio.currentTime = Math.max(0, audio.currentTime - 15); announce("15 Sekunden zurück: " + fmtTime(audio.currentTime)); });
  if (audio && btnFwd) btnFwd.addEventListener("click", () => { audio.currentTime = Math.min(audio.duration || audio.currentTime + 15, audio.currentTime + 15); announce("15 Sekunden vor: " + fmtTime(audio.currentTime)); });
  if (audio && speedSelect) speedSelect.addEventListener("change", () => { audio.playbackRate = parseFloat(speedSelect.value) || 1.0; announce("Tempo: " + speedSelect.value + "x"); });

  const refBtn = document.getElementById("btn-refresh");
  if (refBtn) refBtn.addEventListener("click", loadCatalog);

  loadCatalog();
  if (typeof checkAppUpdate === "function") checkAppUpdate();
})();
