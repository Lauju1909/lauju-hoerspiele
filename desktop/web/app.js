(function () {
  const CATALOG_URL = "https://lauju.185-133-50-189.sslip.io/episodes.json";
  const CATALOG_FALLBACK_URL = "https://lauju1909.github.io/laujus-hoerspiele/episodes.json";
  const FALLBACK_CATALOG = {
  "app_name": "Lauju Hörspiele",
  "artist": "Lauju",
  "season": "Staffel 1 (Komplett – Folgen 1 bis 5)",
  "test_notice": "Hinweis (Technik-Test): Alle 5 Hörspiel-Folgen in dieser App und auf dieser Webseite sind experimentelle Tests von Lauju, um auszuprobieren, was heute technisch mit modernen KI-Stimmen, Orchester-Filmmusik und 3D-Kino-Sounddesign möglich ist.",
  "website": "https://lauju1909.github.io/sternenarche-astraea/",
  "rss_feed": "https://lauju1909.github.io/sternenarche-astraea/feed.xml",
  "episodes": [
    {
      "id": "sternenarche-astraea-s01e01",
      "series": "Sternenarche Asträa",
      "episode_number": 1,
      "title": "Folge 1: Die Nacht der tausend Sonnen",
      "description": "Nach tausend Sonnenjahren Krieg gegen die stählerne Chrom-Legion schöpfen die zwölf vereinigten Welten Hoffnung auf Frieden. Doch am Eisnebel von Karon wartet ein gewaltiger Hinterhalt – und das Überleben der letzten Menschen liegt allein in den Händen der Sternenarche Asträa.",
      "duration_sec": 822,
      "duration_text": "13:42",
      "audio_url": "https://lauju1909.github.io/sternenarche-astraea/audio/sternenarche_astraea_folge1.mp3",
      "cover_url": "https://lauju1909.github.io/sternenarche-astraea/img/cover-ep1.jpg",
      "bytes": 19733328,
      "ai_disclosure": "Hinweis gemäß EU AI Act Art. 50: Alle 11 Sprecherstimmen (Google Gemini 2.5 Audio/TTS) sowie die 1978er-Titelmelodie (Suno Pro Plan, Lauju) wurden mit künstlicher Intelligenz erzeugt.",
      "credits": "Produktion: Lauju (Technik-Test) | Musik: Suno Pro (Lauju) & Scott Buckley (CC-BY 4.0: Starfire, Escape Velocity, Machina und Where Stars Fall, www.scottbuckley.com.au) | SFX: CC0 / Public Domain & eigene 1978er-Analog-Synthese",
      "chapters": [
        {
          "title": "Prolog & Vorspann – Die Zwölf Welten",
          "start_sec": 0,
          "dur_sec": 66.36
        },
        {
          "title": "Szene 1 – Aufklärungs-Patrouille am Eisnebel von Karon",
          "start_sec": 65,
          "dur_sec": 91.23
        },
        {
          "title": "Szene 2 – Kommandobrücke der Asträa: Verrat am Friedensgipfel",
          "start_sec": 154,
          "dur_sec": 130.71
        },
        {
          "title": "Szene 3 – Alarmstart vom Hangardeck",
          "start_sec": 284,
          "dur_sec": 62.9
        },
        {
          "title": "Szene 4 – An Bord des feindlichen Basisschiffs Obsidian Eins",
          "start_sec": 345,
          "dur_sec": 108.92
        },
        {
          "title": "Szene 5 – Die große Raumschlacht im Asteroidenfeld",
          "start_sec": 452,
          "dur_sec": 68.86
        },
        {
          "title": "Szene 6 – Triebwerksschaden & Notlandung unter Beschuss",
          "start_sec": 519,
          "dur_sec": 79.74
        },
        {
          "title": "Szene 7 – Stille im All & Kurs auf die dreizehnte Welt",
          "start_sec": 598,
          "dur_sec": 143.1
        },
        {
          "title": "Abspann, KI-Hinweis & Lizenz-Credits (Suno Pro & CC-BY 4.0)",
          "start_sec": 739,
          "dur_sec": 83.13
        }
      ]
    },
    {
      "id": "sternenarche-astraea-s01e02",
      "series": "Sternenarche Asträa",
      "episode_number": 2,
      "title": "Folge 2: Im Schatten des Eisplaneten",
      "description": "Wasser und Treibstoff der Flotte reichen nur noch für 48 Stunden. Auf dem sturmumtosten Eismond Borealis stößt das Landungsteam in blauen Eishöhlen auf ein uraltes Wrack des dreizehnten Stammes – und gerät in einen tödlichen Hinterhalt der Chrom-Legion.",
      "duration_sec": 586,
      "duration_text": "09:46",
      "audio_url": "https://lauju1909.github.io/sternenarche-astraea/audio/sternenarche_astraea_folge2.mp3",
      "cover_url": "https://lauju1909.github.io/sternenarche-astraea/img/cover-ep2.jpg",
      "bytes": 14077712,
      "ai_disclosure": "Hinweis gemäß EU AI Act Art. 50: Alle 11 Sprecherstimmen (Google Gemini 2.5 Audio/TTS) sowie die 1978er-Titelmelodie (Suno Pro Plan, Lauju) wurden mit künstlicher Intelligenz erzeugt.",
      "credits": "Produktion: Lauju (Technik-Test) | Musik: Suno Pro (Lauju) & Scott Buckley (CC-BY 4.0: Decoherence, Machina, Escape Velocity, Omega und Solace, www.scottbuckley.com.au) | SFX: CC0 / Public Domain & eigene 1978er-Analog-Synthese",
      "chapters": [
        {
          "title": "Prolog & Vorspann – Durst zwischen den Sternen",
          "start_sec": 0,
          "dur_sec": 51.14
        },
        {
          "title": "Szene 1 – Wassernot auf der Flotte & Entdeckung von Borealis",
          "start_sec": 50,
          "dur_sec": 87.55
        },
        {
          "title": "Szene 2 – Landung im Ionensturm von Borealis",
          "start_sec": 135,
          "dur_sec": 68.74
        },
        {
          "title": "Szene 3 – Die blauen Eishöhlen & das uralte Wrack",
          "start_sec": 203,
          "dur_sec": 84.83
        },
        {
          "title": "Szene 4 – Hinterhalt im ewigen Eis",
          "start_sec": 286,
          "dur_sec": 72.07
        },
        {
          "title": "Szene 5 – Verfolgungsjagd durch den Eiskanyon",
          "start_sec": 356,
          "dur_sec": 74.84
        },
        {
          "title": "Szene 6 – Die Spur des dreizehnten Stammes",
          "start_sec": 430,
          "dur_sec": 83.19
        },
        {
          "title": "Abspann, KI-Hinweis & Lizenz-Credits",
          "start_sec": 511,
          "dur_sec": 75.34
        }
      ]
    },
    {
      "id": "sternenarche-astraea-s01e03",
      "series": "Sternenarche Asträa",
      "episode_number": 3,
      "title": "Folge 3: Der Verräter an Bord",
      "description": "Nach jedem Hyperraumsprung taucht der Feind sofort wieder auf. Leutnant Lindholm ortet einen geheimen Peilsender an Bord des Zivilschiffs Kassiopeia – es beginnt eine gnadenlose Verfolgungsjagd durch stählerne Wartungsschächte bis zum kritischen Druckverlust im Vakuum.",
      "duration_sec": 477,
      "duration_text": "07:57",
      "audio_url": "https://lauju1909.github.io/sternenarche-astraea/audio/sternenarche_astraea_folge3.mp3",
      "cover_url": "https://lauju1909.github.io/sternenarche-astraea/img/cover-ep3.jpg",
      "bytes": 11453340,
      "ai_disclosure": "Hinweis gemäß EU AI Act Art. 50: Alle 11 Sprecherstimmen (Google Gemini 2.5 Audio/TTS) sowie die 1978er-Titelmelodie (Suno Pro Plan, Lauju) wurden mit künstlicher Intelligenz erzeugt.",
      "credits": "Produktion: Lauju (Technik-Test) | Musik: Suno Pro (Lauju) & Scott Buckley (CC-BY 4.0: Decoherence, Machina, Escape Velocity, Omega und Solace, www.scottbuckley.com.au) | SFX: CC0 / Public Domain & eigene 1978er-Analog-Synthese",
      "chapters": [
        {
          "title": "Prolog & Vorspann – Ein Schatten in der Flotte",
          "start_sec": 0,
          "dur_sec": 47.0
        },
        {
          "title": "Szene 1 – Ein geheimer Peilsender in der Zivilflotte",
          "start_sec": 45,
          "dur_sec": 66.45
        },
        {
          "title": "Szene 2 – Undercover an Bord des Passagierliners Kassiopeia",
          "start_sec": 110,
          "dur_sec": 59.27
        },
        {
          "title": "Szene 3 – Verfolgungsjagd im stählernen Wartungsschacht",
          "start_sec": 168,
          "dur_sec": 60.09
        },
        {
          "title": "Szene 4 – Druckverlust! Kampf gegen das Vakuum",
          "start_sec": 226,
          "dur_sec": 81.55
        },
        {
          "title": "Szene 5 – Das Verhör & die Spur zum Tempel der Alten",
          "start_sec": 306,
          "dur_sec": 101.91
        },
        {
          "title": "Abspann, KI-Hinweis & Lizenz-Credits",
          "start_sec": 407,
          "dur_sec": 70.48
        }
      ]
    },
    {
      "id": "sternenarche-astraea-s01e04",
      "series": "Sternenarche Asträa",
      "episode_number": 4,
      "title": "Folge 4: Das Vermächtnis der Alten",
      "description": "Am Rande eines sterbenden Roten Riesen kreist die uralte Tempel-Station des dreizehnten Stammes. Während ein goldenes Hologramm endlich den exakten Weg zur Erde enthüllt, springt Obsidian Eins direkt vor das Dock und eröffnet das Vernichtungsfeuer.",
      "duration_sec": 449,
      "duration_text": "07:29",
      "audio_url": "https://lauju1909.github.io/sternenarche-astraea/audio/sternenarche_astraea_folge4.mp3",
      "cover_url": "https://lauju1909.github.io/sternenarche-astraea/img/cover-ep4.jpg",
      "bytes": 10786909,
      "ai_disclosure": "Hinweis gemäß EU AI Act Art. 50: Alle 11 Sprecherstimmen (Google Gemini 2.5 Audio/TTS) sowie die 1978er-Titelmelodie (Suno Pro Plan, Lauju) wurden mit künstlicher Intelligenz erzeugt.",
      "credits": "Produktion: Lauju (Technik-Test) | Musik: Suno Pro (Lauju) & Scott Buckley (CC-BY 4.0: Decoherence, Starfire, Machina und Escape Velocity, www.scottbuckley.com.au) | SFX: CC0 / Public Domain & eigene 1978er-Analog-Synthese",
      "chapters": [
        {
          "title": "Prolog & Vorspann – Der sterbende Rote Riese",
          "start_sec": 0,
          "dur_sec": 53.65
        },
        {
          "title": "Szene 1 – Anflug auf die uralte Tempel-Station",
          "start_sec": 52,
          "dur_sec": 56.51
        },
        {
          "title": "Szene 2 – In der Halle der dreizehn Sterne",
          "start_sec": 107,
          "dur_sec": 107.12
        },
        {
          "title": "Szene 3 – Ankunft von Obsidian Eins & Beschuss der Station",
          "start_sec": 212,
          "dur_sec": 61.81
        },
        {
          "title": "Szene 4 – Einsturz der Tempel-Station & verzweifelter Durchbruch",
          "start_sec": 273,
          "dur_sec": 107.27
        },
        {
          "title": "Abspann, KI-Hinweis & Lizenz-Credits",
          "start_sec": 378,
          "dur_sec": 71.01
        }
      ]
    },
    {
      "id": "sternenarche-astraea-s01e05",
      "series": "Sternenarche Asträa",
      "episode_number": 5,
      "title": "Folge 5: Horizont Erde (Staffelfinale)",
      "description": "Das große Finale der ersten Staffel: Vor dem goldglühenden Nebel der Morgenröte stellt sich die Sternenarche Asträa der Entscheidungsschlacht gegen Obsidian Eins – mit Enterkampf auf dem Hangardeck, dem Untergang des Feindes und dem ersten Sonnenaufgang über der blauen Welt Erde.",
      "duration_sec": 518,
      "duration_text": "08:38",
      "audio_url": "https://lauju1909.github.io/sternenarche-astraea/audio/sternenarche_astraea_folge5.mp3",
      "cover_url": "https://lauju1909.github.io/sternenarche-astraea/img/cover-ep5.jpg",
      "bytes": 12438253,
      "ai_disclosure": "Hinweis gemäß EU AI Act Art. 50: Alle 11 Sprecherstimmen (Google Gemini 2.5 Audio/TTS) sowie die 1978er-Titelmelodie (Suno Pro Plan, Lauju) wurden mit künstlicher Intelligenz erzeugt.",
      "credits": "Produktion: Lauju (Technik-Test) | Musik: Suno Pro (Lauju) & Scott Buckley (CC-BY 4.0: Omega, Escape Velocity, Machina, Where Stars Fall und Solace, www.scottbuckley.com.au) | SFX: CC0 / Public Domain & eigene 1978er-Analog-Synthese",
      "chapters": [
        {
          "title": "Prolog & Vorspann – Das Tor zur Morgenröte",
          "start_sec": 0,
          "dur_sec": 58.43
        },
        {
          "title": "Szene 1 – Die Entscheidungsschlacht am Nebel der Morgenröte",
          "start_sec": 57,
          "dur_sec": 80.97
        },
        {
          "title": "Szene 2 – Enterkampf auf dem Hangardeck der Asträa",
          "start_sec": 136,
          "dur_sec": 68.09
        },
        {
          "title": "Szene 3 – Der Untergang von Obsidian Eins",
          "start_sec": 203,
          "dur_sec": 71.33
        },
        {
          "title": "Szene 4 – Sprung ins Sonnensystem & Sonnenaufgang über der Erde",
          "start_sec": 272,
          "dur_sec": 78.57
        },
        {
          "title": "Epilog – Ein neuer Morgen auf der blauen Welt",
          "start_sec": 349,
          "dur_sec": 78.15
        },
        {
          "title": "Großer Staffel-Abspann, KI-Hinweis & Lizenz-Credits",
          "start_sec": 426,
          "dur_sec": 92.25
        }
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
  const btnRestart = document.getElementById("btn-restart");
  const btnBack = document.getElementById("btn-back");
  const btnFwd = document.getElementById("btn-fwd");
  const btnPrevEp = document.getElementById("btn-prev-ep");
  const btnNextEp = document.getElementById("btn-next-ep");
  const speedSelect = document.getElementById("speed-select");
  const btnDownload = document.getElementById("btn-download");
  const chapterList = document.getElementById("chapter-list");
  const progressText = document.getElementById("progress-text");
  const seekSlider = document.getElementById("seek-slider");
  const skipStepSelect = document.getElementById("skip-step-select");
  const jumpMinInput = document.getElementById("jump-min-input");
  const btnJumpMin = document.getElementById("btn-jump-min");
  const settingsBtn = document.getElementById("btn-settings-toggle");
  const settingsCloseBtn = document.getElementById("btn-settings-close");
  const settingsSection = document.getElementById("einstellungen-section");

  let allEpisodes = [];
  let currentEpisodes = [];
  let currentIndex = -1;
  let activeSeries = "sternenarche";
  let activeSeason = "all";
  let skipStepSec = 15;
  let lastSavedSec = -1;
  let autoNextEnabled = true;
  let offlineUrls = new Set();
  let activeBlobUrl = null;
  let isOpeningEpisode = false;
  let userWantsPlay = false;
  let reconnectRetries = 0;
  let reconnecting = false;
  let lastAdvanceTime = Date.now();
  let lastObservedPos = -1;
  const OFFLINE_CACHE = "lauju-offline-v1";

  function syncPlayButtons() {
    const isPlaying = !!(audio && !audio.paused && !audio.ended && audio.src);
    const activeEp = currentEpisodes[currentIndex];
    const activeId = activeEp ? activeEp.id : "";
    if (btnPlay) {
      btnPlay.textContent = isPlaying ? "Pause" : "Abspielen";
      btnPlay.setAttribute("aria-pressed", String(isPlaying));
    }
    if (btnPlaySeason) {
      if (isPlaying && activeId) {
        btnPlaySeason.textContent = "Ganze Staffel pausieren";
        btnPlaySeason.setAttribute("aria-pressed", "true");
      } else {
        const hasSaved = currentEpisodes.some((e) => getSavedPos(e.id) > 5 || isEpDone(e.id));
        btnPlaySeason.textContent = hasSaved ? "Ganze Staffel fortsetzen" : "Ganze Staffel abspielen";
        btnPlaySeason.setAttribute("aria-pressed", "false");
      }
    }
    document.querySelectorAll(".btn-ep-play").forEach((b) => {
      const epId = b.getAttribute("data-ep-id") || "";
      const epTitle = b.getAttribute("data-ep-title") || "Folge";
      if (epId && epId === activeId && isPlaying) {
        b.textContent = epTitle + " pausieren";
        b.setAttribute("aria-pressed", "true");
      } else if (epId && epId === activeId && audio && audio.src && !audio.ended) {
        b.textContent = epTitle + " fortsetzen";
        b.setAttribute("aria-pressed", "false");
      } else {
        b.textContent = epTitle + " abspielen";
        b.setAttribute("aria-pressed", "false");
      }
    });
  }

  try {
    const savedSeries = localStorage.getItem("lh_series");
    if (savedSeries) activeSeries = savedSeries;
    const savedSeason = localStorage.getItem("lh_season");
    if (savedSeason) activeSeason = savedSeason;
    const savedSkip = parseInt(localStorage.getItem("lh_skip_step") || "15", 10);
    if (!isNaN(savedSkip) && savedSkip >= 5) skipStepSec = savedSkip;
    const savedAuto = localStorage.getItem("lh_auto_next");
    if (savedAuto === "false") autoNextEnabled = false;
  } catch (_) {}

  const btnAutoNext = document.getElementById("btn-autoplay-toggle");
  const btnPlaySeason = document.getElementById("btn-play-season");
  const btnOfflineSeason = document.getElementById("btn-offline-season");
  const btnOfflineCurrent = document.getElementById("btn-offline-current");
  const btnClearOffline = document.getElementById("btn-clear-offline");
  const offlineStatusEl = document.getElementById("offline-status");
  const btnAddBookmark = document.getElementById("btn-add-bookmark");
  const bookmarkList = document.getElementById("bookmark-list");
  const sleepSelect = document.getElementById("sleep-timer-select");
  const sleepStatusEl = document.getElementById("sleep-timer-status");
  const newEpBanner = document.getElementById("new-ep-banner");
  const newEpText = document.getElementById("new-ep-text");
  const btnDismissNewEp = document.getElementById("btn-dismiss-new-ep");

  let sleepEndAt = 0;
  let sleepStopAtEnd = false;
  let sleepInterval = null;
  let sleepFadeOrigVol = null;

  // Multi-Profile Support: each profile stores its own listening positions, done marks & bookmarks!
  let profilesList = [{ id: "default", name: "Standard" }];
  let activeProfileId = "default";
  try {
    const savedProfs = JSON.parse(localStorage.getItem("lh_profiles_list") || "null");
    if (Array.isArray(savedProfs) && savedProfs.length > 0) profilesList = savedProfs;
    const savedActive = localStorage.getItem("lh_active_profile");
    if (savedActive && profilesList.some((p) => p.id === savedActive)) activeProfileId = savedActive;
  } catch (_) {}

  function profileKey(base) {
    return activeProfileId === "default" ? ("lh_" + base) : ("lh_p_" + activeProfileId + "_" + base);
  }
  function getActiveProfileName() {
    const f = profilesList.find((p) => p.id === activeProfileId);
    return f ? f.name : "Standard";
  }
  const profileSelect = document.getElementById("profile-select");
  const profileStatus = document.getElementById("profile-status");
  const profileNewName = document.getElementById("profile-new-name");
  const btnProfileAdd = document.getElementById("btn-profile-add");
  const btnProfileDelete = document.getElementById("btn-profile-delete");
  const headerBadge = document.getElementById("header-badge");

  function renderProfilesUI() {
    if (profileSelect) {
      profileSelect.innerHTML = "";
      profilesList.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.name;
        if (p.id === activeProfileId) opt.selected = true;
        profileSelect.appendChild(opt);
      });
    }
    const pname = getActiveProfileName();
    if (profileStatus) profileStatus.textContent = "Aktives Profil: " + pname;
    if (headerBadge) headerBadge.textContent = "Laujus Hörspiele · Profil: " + pname;
    if (btnProfileDelete) btnProfileDelete.disabled = (activeProfileId === "default");
  }
  function switchProfile(newId) {
    if (!profilesList.some((p) => p.id === newId) || newId === activeProfileId) return;
    saveCurrentPos(true);
    userWantsPlay = false;
    reconnecting = false;
    reconnectRetries = 0;
    lastSavedSec = -1;
    if (audio) {
      try { audio.pause(); } catch (_) {}
      audio.removeAttribute("data-ep-id");
      audio.removeAttribute("src");
      try { audio.load(); } catch (_) {}
    }
    currentIndex = -1;
    if (playerSection) playerSection.hidden = true;
    const stickyBar = document.getElementById("sticky-mini-player");
    if (stickyBar) stickyBar.hidden = true;
    activeProfileId = newId;
    try { localStorage.setItem("lh_active_profile", activeProfileId); } catch (_) {}
    renderProfilesUI();
    applyFiltersAndRender(false);
    syncPlayButtons();
    announce("Profil gewechselt zu " + getActiveProfileName() + ". Eigene Hörpositionen sind aktiv – wähle jetzt eine Folge zum Abspielen.");
  }
  renderProfilesUI();
  if (profileSelect) {
    profileSelect.addEventListener("change", () => switchProfile(profileSelect.value));
  }
  if (btnProfileAdd) {
    btnProfileAdd.addEventListener("click", () => {
      const raw = (profileNewName ? profileNewName.value : "").trim();
      if (!raw) { announce("Bitte zuerst einen Profilnamen eingeben."); return; }
      const id = "prof_" + Date.now().toString(36);
      profilesList.push({ id, name: raw });
      try { localStorage.setItem("lh_profiles_list", JSON.stringify(profilesList)); } catch (_) {}
      if (profileNewName) profileNewName.value = "";
      switchProfile(id);
    });
  }
  if (btnProfileDelete) {
    btnProfileDelete.addEventListener("click", () => {
      if (activeProfileId === "default") return;
      const oldName = getActiveProfileName();
      const oldId = activeProfileId;
      profilesList = profilesList.filter((p) => p.id !== oldId);
      try {
        localStorage.setItem("lh_profiles_list", JSON.stringify(profilesList));
        const pref = "lh_p_" + oldId + "_";
        Object.keys(localStorage).forEach((k) => { if (k.startsWith(pref)) localStorage.removeItem(k); });
      } catch (_) {}
      switchProfile("default");
      announce("Profil " + oldName + " gelöscht. Zurück im Profil Standard.");
    });
  }

  function isEpDone(epId) {
    if (!epId) return false;
    try { return localStorage.getItem(profileKey("done_" + epId)) === "1"; } catch (_) { return false; }
  }
  function setEpDone(epId, done) {
    if (!epId) return;
    try {
      if (done) localStorage.setItem(profileKey("done_" + epId), "1");
      else localStorage.removeItem(profileKey("done_" + epId));
    } catch (_) {}
  }

  function getBookmarks(epId) {
    if (!epId) return [];
    try {
      const arr = JSON.parse(localStorage.getItem(profileKey("bm_" + epId)) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function saveBookmarks(epId, arr) {
    if (!epId) return;
    try { localStorage.setItem(profileKey("bm_" + epId), JSON.stringify(arr)); } catch (_) {}
  }
  function renderBookmarks(ep) {
    if (!bookmarkList) return;
    bookmarkList.innerHTML = "";
    if (!ep || !ep.id) return;
    const bms = getBookmarks(ep.id);
    if (!bms.length) {
      const li = document.createElement("li");
      li.className = "muted";
      li.textContent = "Noch keine Lesezeichen für diese Folge gespeichert.";
      bookmarkList.appendChild(li);
      return;
    }
    bms.forEach((bm, i) => {
      const li = document.createElement("li");
      li.style.display = "flex";
      li.style.gap = "0.5rem";
      li.style.alignItems = "center";
      const jb = document.createElement("button");
      jb.type = "button";
      jb.className = "chapter-btn";
      jb.style.flex = "1";
      jb.textContent = (bm.label || "Lesezeichen") + " (" + fmtTime(bm.sec) + " Min.)";
      jb.addEventListener("click", () => {
        if (!audio) return;
        audio.currentTime = Number(bm.sec || 0);
        audio.play().catch(() => {});
        updateProgressUI();
        saveCurrentPos(true);
        announce("Springe zu Lesezeichen bei " + fmtTime(bm.sec) + " Min.");
      });
      const db = document.createElement("button");
      db.type = "button";
      db.className = "btn-small";
      db.textContent = "Löschen";
      db.setAttribute("aria-label", "Lesezeichen bei " + fmtTime(bm.sec) + " löschen");
      db.addEventListener("click", () => {
        const next = getBookmarks(ep.id).filter((_, idx) => idx !== i);
        saveBookmarks(ep.id, next);
        renderBookmarks(ep);
        announce("Lesezeichen gelöscht.");
      });
      li.appendChild(jb);
      li.appendChild(db);
      bookmarkList.appendChild(li);
    });
  }
  if (btnAddBookmark) {
    btnAddBookmark.addEventListener("click", () => {
      const ep = currentEpisodes[currentIndex];
      if (!ep || !ep.id || !audio) return;
      const sec = Math.floor(audio.currentTime || 0);
      const bms = getBookmarks(ep.id);
      bms.push({ sec, label: "Stelle " + (bms.length + 1) });
      saveBookmarks(ep.id, bms);
      renderBookmarks(ep);
      announce("Lesezeichen gespeichert bei " + fmtTime(sec) + " Min.");
    });
  }

  function clearSleepTimer(quiet) {
    if (sleepInterval) { clearInterval(sleepInterval); sleepInterval = null; }
    sleepEndAt = 0;
    sleepStopAtEnd = false;
    if (sleepFadeOrigVol !== null && audio) {
      audio.volume = sleepFadeOrigVol;
      sleepFadeOrigVol = null;
    }
    if (sleepSelect) sleepSelect.value = "0";
    if (sleepStatusEl) sleepStatusEl.textContent = "";
    if (!quiet) announce("Einschlaf-Timer ausgeschaltet.");
  }
  if (sleepSelect) {
    sleepSelect.addEventListener("change", () => {
      const val = sleepSelect.value;
      if (sleepInterval) { clearInterval(sleepInterval); sleepInterval = null; }
      sleepEndAt = 0;
      sleepStopAtEnd = false;
      if (sleepFadeOrigVol !== null && audio) { audio.volume = sleepFadeOrigVol; sleepFadeOrigVol = null; }
      if (val === "0") {
        if (sleepStatusEl) sleepStatusEl.textContent = "";
        announce("Einschlaf-Timer ausgeschaltet.");
        return;
      }
      if (val === "end") {
        sleepStopAtEnd = true;
        if (sleepStatusEl) sleepStatusEl.textContent = "Stoppt am Ende dieser Folge.";
        announce("Einschlaf-Timer: Stoppt am Ende der aktuellen Folge.");
        return;
      }
      const mins = parseInt(val, 10) || 15;
      sleepEndAt = Date.now() + mins * 60 * 1000;
      if (sleepStatusEl) sleepStatusEl.textContent = "Noch " + mins + " Min.";
      announce("Einschlaf-Timer gestartet: " + mins + " Minuten.");
      sleepInterval = setInterval(() => {
        const remMs = sleepEndAt - Date.now();
        if (remMs <= 0) {
          if (audio) audio.pause();
          clearSleepTimer(true);
          announce("Einschlaf-Timer abgelaufen – Wiedergabe sanft pausiert.");
          return;
        }
        if (remMs <= 10000 && audio && !audio.paused) {
          if (sleepFadeOrigVol === null) sleepFadeOrigVol = audio.volume;
          audio.volume = Math.max(0.02, sleepFadeOrigVol * (remMs / 10000));
        }
        if (sleepStatusEl) sleepStatusEl.textContent = "Noch " + fmtTime(Math.ceil(remMs / 1000)) + " Min.";
      }, 1000);
    });
  }
  if (btnDismissNewEp && newEpBanner) {
    btnDismissNewEp.addEventListener("click", () => { newEpBanner.hidden = true; });
  }
  function checkNewEpisodes(eps) {
    if (!Array.isArray(eps) || !eps.length) return;
    try {
      const raw = localStorage.getItem("lh_known_ep_ids");
      const currentIds = eps.map((e) => e.id).filter(Boolean);
      if (!raw) {
        localStorage.setItem("lh_known_ep_ids", JSON.stringify(currentIds));
        return;
      }
      const known = new Set(JSON.parse(raw));
      const fresh = eps.filter((e) => e.id && !known.has(e.id));
      if (fresh.length > 0) {
        const names = fresh.slice(0, 3).map((e) => e.title).join(", ") + (fresh.length > 3 ? " und weitere" : "");
        if (newEpBanner && newEpText) {
          newEpText.textContent = fresh.length + " neue Folge(n): " + names;
          newEpBanner.hidden = false;
        }
        announce("Neu verfügbar: " + names);
        if ("Notification" in window && Notification.permission === "granted") {
          try { new Notification("Lauju Hörspiele – Neue Folge!", { body: names }); } catch (_) {}
        }
        localStorage.setItem("lh_known_ep_ids", JSON.stringify(currentIds));
      }
    } catch (_) {}
  }

  let autoNextEpEnabled = true;
  let autoNextSeasonEnabled = true;
  try {
    const legacy = localStorage.getItem("lh_auto_next");
    const savedEp = localStorage.getItem("lh_auto_next_ep");
    const savedSeason = localStorage.getItem("lh_auto_next_season");
    autoNextEpEnabled = savedEp !== null ? (savedEp !== "false") : (legacy !== "false");
    autoNextSeasonEnabled = savedSeason !== null ? (savedSeason !== "false") : (legacy !== "false");
  } catch (_) {}

  const btnAutoNextEp = document.getElementById("btn-autoplay-ep");
  const btnAutoNextSeason = document.getElementById("btn-autoplay-season");
  function updateAutoNextBtns() {
    if (btnAutoNextEp) {
      btnAutoNextEp.setAttribute("aria-pressed", String(autoNextEpEnabled));
      btnAutoNextEp.textContent = "Nächste Folge automatisch: " + (autoNextEpEnabled ? "An" : "Aus");
    }
    if (btnAutoNextSeason) {
      btnAutoNextSeason.setAttribute("aria-pressed", String(autoNextSeasonEnabled));
      btnAutoNextSeason.textContent = "Nächste Staffel automatisch: " + (autoNextSeasonEnabled ? "An" : "Aus");
    }
  }
  updateAutoNextBtns();
  if (btnAutoNextEp) {
    btnAutoNextEp.addEventListener("click", () => {
      autoNextEpEnabled = !autoNextEpEnabled;
      try { localStorage.setItem("lh_auto_next_ep", String(autoNextEpEnabled)); } catch (_) {}
      updateAutoNextBtns();
      announce("Nächste Folge automatisch abspielen: " + (autoNextEpEnabled ? "Eingeschaltet" : "Ausgeschaltet"));
    });
  }
  if (btnAutoNextSeason) {
    btnAutoNextSeason.addEventListener("click", () => {
      autoNextSeasonEnabled = !autoNextSeasonEnabled;
      try { localStorage.setItem("lh_auto_next_season", String(autoNextSeasonEnabled)); } catch (_) {}
      updateAutoNextBtns();
      announce("Nächste Staffel automatisch starten: " + (autoNextSeasonEnabled ? "Eingeschaltet" : "Ausgeschaltet"));
    });
  }

  function fmtBytes(bytes) {
    const b = Number(bytes || 0);
    if (b >= 1024 * 1024 * 1024) return (b / (1024 * 1024 * 1024)).toFixed(2).replace(".", ",") + " GB";
    return (b / (1024 * 1024)).toFixed(1).replace(".", ",") + " MB";
  }

  async function refreshOfflineList() {
    offlineUrls = new Set();
    let usedBytes = 0;
    const sizeByUrl = {};
    if ("caches" in window) {
      try {
        const cache = await caches.open(OFFLINE_CACHE);
        const keys = await cache.keys();
        for (let i = 0; i < keys.length; i++) {
          const u = keys[i].url;
          offlineUrls.add(u);
          const epMatch = allEpisodes.find((e) => e.audio_url === u);
          if (epMatch && epMatch.bytes) {
            sizeByUrl[u] = Number(epMatch.bytes);
            usedBytes += Number(epMatch.bytes);
          } else {
            try {
              const resp = await cache.match(u);
              const cl = resp && resp.headers ? Number(resp.headers.get("content-length") || 0) : 0;
              if (cl > 0) { sizeByUrl[u] = cl; usedBytes += cl; }
            } catch (_) {}
          }
        }
      } catch (_) {}
    }
    if (offlineStatusEl) {
      offlineStatusEl.textContent = "Offline gespeichert: " + offlineUrls.size + " Folge(n) (" + fmtBytes(usedBytes) + " belegt)";
    }
    const quotaEl = document.getElementById("offline-quota-status");
    if (quotaEl) {
      if (navigator.storage && typeof navigator.storage.estimate === "function") {
        try {
          const est = await navigator.storage.estimate();
          const avail = Math.max(0, Number(est.quota || 0) - Number(est.usage || 0));
          quotaEl.textContent = "Verfügbarer freier Speicherplatz: ca. " + fmtBytes(avail) + " (Gesamt genutzt: " + fmtBytes(est.usage || usedBytes) + ")";
        } catch (_) {
          quotaEl.textContent = "Speicherplatz-Abfrage wird auf diesem Gerät nicht im Detail unterstützt.";
        }
      } else {
        quotaEl.textContent = "";
      }
    }
    const offListEl = document.getElementById("offline-ep-list");
    if (offListEl) {
      offListEl.innerHTML = "";
      if (offlineUrls.size > 0) {
        Array.from(offlineUrls).forEach((u) => {
          const ep = allEpisodes.find((e) => e.audio_url === u);
          const li = document.createElement("li");
          li.style.marginBottom = "0.4rem";
          const label = (ep ? ep.title : u.split("/").pop()) + " (" + fmtBytes(sizeByUrl[u] || (ep && ep.bytes) || 0) + ") ";
          li.appendChild(document.createTextNode(label));
          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "btn-small";
          delBtn.textContent = "Löschen";
          delBtn.addEventListener("click", async () => {
            try {
              const cache = await caches.open(OFFLINE_CACHE);
              await cache.delete(u);
              await refreshOfflineList();
              applyFiltersAndRender(false);
              announce("Offline-Folge gelöscht: " + (ep ? ep.title : ""));
            } catch (_) {}
          });
          li.appendChild(delBtn);
          offListEl.appendChild(li);
        });
      }
    }
    const curEp = currentEpisodes[currentIndex];
    if (btnOfflineCurrent && curEp) {
      btnOfflineCurrent.textContent = offlineUrls.has(curEp.audio_url) ? "Offline gespeichert (Löschen)" : "Offline speichern";
    }
  }

  // --- Mobile-Data-Saver (spart ~80 % mobile Daten via Opus 40 kbit/s + preload=none + gedrosselte Checks) ---
  const dataSaverSelect = document.getElementById("data-saver-select");
  const dataSaverStatusEl = document.getElementById("data-saver-status");
  let dataSaverMode = "auto";
  try {
    const savedDs = localStorage.getItem("lh_data_saver");
    if (savedDs === "on" || savedDs === "off" || savedDs === "auto") dataSaverMode = savedDs;
  } catch (_) {}

  function supportsOpusAudio() {
    try {
      const a = audio || document.createElement("audio");
      return !!(a && typeof a.canPlayType === "function" && a.canPlayType('audio/ogg; codecs="opus"') !== "");
    } catch (_) { return false; }
  }

  function isCellularConnection() {
    try {
      const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (!c) return false;
      if (c.saveData) return true;
      if (c.type && String(c.type).toLowerCase() === "cellular") return true;
      if (c.effectiveType && /^(slow-2g|2g|3g)$/i.test(String(c.effectiveType))) return true;
    } catch (_) {}
    return false;
  }

  function isDataSaverActive() {
    if (dataSaverMode === "on") return true;
    if (dataSaverMode === "off") return false;
    return isCellularConnection();
  }

  function toMobileAudioUrl(url) {
    if (!url || !supportsOpusAudio()) return url;
    const clean = String(url).split("?")[0];
    if (clean.includes("/audio/") && clean.toLowerCase().endsWith(".mp3")) {
      return clean.replace("/audio/", "/audio_mobile/").replace(/\.mp3$/i, ".ogg");
    }
    return url;
  }

  function applyDataSaverSettings() {
    const active = isDataSaverActive();
    if (audio) {
      audio.preload = active ? "none" : "metadata";
    }
    if (dataSaverSelect && dataSaverSelect.value !== dataSaverMode) {
      dataSaverSelect.value = dataSaverMode;
    }
    if (dataSaverStatusEl) {
      if (active) {
        dataSaverStatusEl.textContent = "Datensparmodus AKTIV: Sparsame Opus-Streams (~80 % weniger Daten), kein Vorladen im Hintergrund.";
      } else if (dataSaverMode === "auto") {
        dataSaverStatusEl.textContent = "WLAN erkannt: Volle MP3-Qualität aktiv. Bei mobilen Daten wird automatisch gespart (~80 % weniger Daten).";
      } else {
        dataSaverStatusEl.textContent = "Datensparmodus AUS: Immer volle MP3-Qualität.";
      }
    }
  }

  if (dataSaverSelect) {
    dataSaverSelect.value = dataSaverMode;
    dataSaverSelect.addEventListener("change", () => {
      dataSaverMode = dataSaverSelect.value || "auto";
      try { localStorage.setItem("lh_data_saver", dataSaverMode); } catch (_) {}
      applyDataSaverSettings();
      announce("Datensparmodus geändert: " + (isDataSaverActive() ? "Aktiv (ca. 80 Prozent weniger Daten)" : "Standard / WLAN"));
    });
  }
  try {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && typeof conn.addEventListener === "function") {
      conn.addEventListener("change", applyDataSaverSettings);
    }
  } catch (_) {}
  applyDataSaverSettings();

  async function toggleOfflineEpisode(ep) {
    if (!ep || !ep.audio_url) return;
    if (!("caches" in window)) {
      announce("Offline-Speicher wird von diesem Browser nicht unterstützt. Nutze stattdessen MP3 speichern.");
      return;
    }
    try {
      const cache = await caches.open(OFFLINE_CACHE);
      if (offlineUrls.has(ep.audio_url)) {
        await cache.delete(ep.audio_url);
        await refreshOfflineList();
        applyFiltersAndRender(false);
        announce("Aus Offline-Speicher entfernt: " + ep.title);
      } else {
        const useMobile = isDataSaverActive();
        const mobUrl = useMobile ? toMobileAudioUrl(ep.audio_url) : ep.audio_url;
        announce("Lade für Offline-Nutzung herunter" + (useMobile && mobUrl !== ep.audio_url ? " (Datenspar-Version)" : "") + ": " + ep.title + " ...");
        let resp = await fetch(mobUrl);
        if (!resp.ok && mobUrl !== ep.audio_url) {
          resp = await fetch(ep.audio_url);
        }
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        await cache.put(ep.audio_url, resp.clone());
        await refreshOfflineList();
        applyFiltersAndRender(false);
        announce("Offline gespeichert: " + ep.title);
      }
    } catch (e) {
      announce("Offline-Speichern fehlgeschlagen: " + (e.message || "Bitte Internet prüfen."));
    }
  }

  async function resolvePlayableUrl(url) {
    if (activeBlobUrl) {
      try { URL.revokeObjectURL(activeBlobUrl); } catch (_) {}
      activeBlobUrl = null;
    }
    if ("caches" in window) {
      try {
        const cache = await caches.open(OFFLINE_CACHE);
        const match = await cache.match(url);
        if (match) {
          const blob = await match.blob();
          activeBlobUrl = URL.createObjectURL(blob);
          return { src: activeBlobUrl, isOffline: true };
        }
      } catch (_) {}
    }
    let chosenUrl = url;
    if (isDataSaverActive()) {
      const mobUrl = toMobileAudioUrl(url);
      if (mobUrl !== url) {
        try {
          const h = await fetch(mobUrl, { method: "HEAD" });
          if (h.ok) chosenUrl = mobUrl;
        } catch (_) {}
      }
    }
    const sep = chosenUrl.includes("?") ? "&" : "?";
    return { src: `${chosenUrl}${sep}v=${audioCacheBust}`, isOffline: false };
  }

  let audioCacheBust = Date.now();

  async function clearAllDownloadsAndRefreshLatest() {
    announce("Lösche alle Offline-Downloads und lade die neuesten Folgen neu …");
    try { player.pause(); } catch (_) {}
    if ("caches" in window) {
      try {
        await caches.delete(OFFLINE_CACHE);
        const keys = await caches.keys();
        for (const k of keys) {
          if (k.toLowerCase().includes("lauju") || k.toLowerCase().includes("audio") || k.toLowerCase().includes("offline")) {
            await caches.delete(k);
          }
        }
      } catch (_) {}
    }
    audioCacheBust = Date.now();
    await refreshOfflineList();
    await loadCatalog();
    applyFiltersAndRender(false);
    announce("Fertig! Alle Offline-Downloads wurden gelöscht und die neuesten Folgen wurden frisch geladen.");
  }

  const btnClearAndRefresh = document.getElementById("btn-clear-and-refresh");
  const btnClearAndRefreshTop = document.getElementById("btn-clear-and-refresh-top");
  if (btnClearAndRefresh) {
    btnClearAndRefresh.addEventListener("click", clearAllDownloadsAndRefreshLatest);
  }
  if (btnClearAndRefreshTop) {
    btnClearAndRefreshTop.addEventListener("click", clearAllDownloadsAndRefreshLatest);
  }

  if (btnClearOffline) {
    btnClearOffline.addEventListener("click", async () => {
      if ("caches" in window) {
        try { await caches.delete(OFFLINE_CACHE); } catch (_) {}
      }
      audioCacheBust = Date.now();
      await refreshOfflineList();
      applyFiltersAndRender(false);
      announce("Alle Offline-Folgen wurden gelöscht.");
    });
  }
  if (btnOfflineCurrent) {
    btnOfflineCurrent.addEventListener("click", () => {
      const ep = currentEpisodes[currentIndex];
      if (ep) toggleOfflineEpisode(ep);
    });
  }
  if (btnPlaySeason) {
    btnPlaySeason.addEventListener("click", () => {
      if (!currentEpisodes.length) { announce("Keine Folgen in dieser Auswahl."); return; }
      // If currently playing in this list, toggle cleanly to Pause!
      if (audio && !audio.paused && !audio.ended && currentIndex >= 0 && currentEpisodes[currentIndex]) {
        audio.pause();
        syncPlayButtons();
        return;
      }
      autoNextEpEnabled = true;
      try { localStorage.setItem("lh_auto_next_ep", "true"); } catch (_) {}
      updateAutoNextBtns();
      let targetIdx = 0;
      let resumedFromDone = false;
      try {
        const lastEpId = localStorage.getItem(profileKey("last_ep")) || "";
        const lastIdx = currentEpisodes.findIndex((e) => e.id === lastEpId);
        if (lastIdx >= 0 && !isEpDone(currentEpisodes[lastIdx].id) && getSavedPos(currentEpisodes[lastIdx].id) > 5) {
          targetIdx = lastIdx;
        } else if (lastIdx >= 0 && isEpDone(currentEpisodes[lastIdx].id)) {
          // Last episode in this season was finished -> jump straight to the next unfinished episode!
          let nextIdx = -1;
          for (let i = lastIdx + 1; i < currentEpisodes.length; i++) {
            if (!isEpDone(currentEpisodes[i].id)) { nextIdx = i; break; }
          }
          if (nextIdx >= 0) {
            targetIdx = nextIdx;
            resumedFromDone = true;
          } else {
            const firstUnfinished = currentEpisodes.findIndex((e) => !isEpDone(e.id));
            targetIdx = firstUnfinished >= 0 ? firstUnfinished : 0;
            resumedFromDone = firstUnfinished >= 0;
          }
        } else {
          // Check for any in-progress episode first, otherwise first unfinished episode after finished ones
          let foundInProgress = -1;
          for (let i = currentEpisodes.length - 1; i >= 0; i--) {
            if (!isEpDone(currentEpisodes[i].id) && getSavedPos(currentEpisodes[i].id) > 5) {
              foundInProgress = i;
              break;
            }
          }
          if (foundInProgress >= 0) {
            targetIdx = foundInProgress;
          } else {
            const firstUnfinished = currentEpisodes.findIndex((e) => !isEpDone(e.id));
            if (firstUnfinished > 0) {
              targetIdx = firstUnfinished;
              resumedFromDone = true;
            } else {
              targetIdx = 0;
            }
          }
        }
      } catch (_) {}
      const ep = currentEpisodes[targetIdx];
      const sp = getSavedPos(ep.id);
      openAndPlayEpisode(targetIdx, true);
      if (sp > 5) {
        announce("Setze ganze Staffel fort bei " + ep.title + " (" + fmtTime(sp) + " Min.).");
      } else if (resumedFromDone) {
        announce("Setze ganze Staffel fort mit der nächsten Folge: " + ep.title);
      } else {
        announce("Starte ganze Staffel: " + ep.title);
      }
    });
  }
  if (btnOfflineSeason) {
    btnOfflineSeason.addEventListener("click", async () => {
      if (!currentEpisodes.length) { announce("Keine Folgen in dieser Auswahl."); return; }
      announce("Speichere " + currentEpisodes.length + " Folgen offline...");
      for (const ep of currentEpisodes) {
        if (!offlineUrls.has(ep.audio_url)) {
          await toggleOfflineEpisode(ep);
        }
      }
      announce("Alle " + currentEpisodes.length + " Folgen dieser Auswahl sind offline verfügbar!");
    });
  }

  function getSavedPos(epId) {
    if (!epId) return 0;
    try {
      const v = parseFloat(localStorage.getItem(profileKey("pos_" + epId)) || "0");
      return (!isNaN(v) && v > 0) ? v : 0;
    } catch (_) { return 0; }
  }

  function saveCurrentPos(force) {
    const ep = currentEpisodes[currentIndex];
    if (!ep || !audio || !ep.id) return;
    const cur = Math.floor(audio.currentTime || 0);
    // Never overwrite a valid saved position with 0 during reload/error (use Restart button to reset)
    if (cur < 2 && getSavedPos(ep.id) > 5) return;
    if (!force && Math.abs(cur - lastSavedSec) < 2) return;
    lastSavedSec = cur;
    try {
      localStorage.setItem(profileKey("pos_" + ep.id), String(cur));
      localStorage.setItem(profileKey("last_ep"), ep.id);
    } catch (_) {}
  }

  function formatStepLabel(sec) {
    if (sec >= 60 && sec % 60 === 0) {
      const m = sec / 60;
      return m === 1 ? "1 Minute" : (m + " Minuten");
    }
    return sec + " Sekunden";
  }

  function updateSkipButtons() {
    const lbl = formatStepLabel(skipStepSec);
    if (btnBack) btnBack.textContent = "-" + lbl;
    if (btnFwd) btnFwd.textContent = "+" + lbl;
    if (skipStepSelect) skipStepSelect.value = String(skipStepSec);
  }
  updateSkipButtons();

  function updateProgressUI() {
    if (!audio) return;
    const cur = Math.max(0, audio.currentTime || 0);
    const ep = currentEpisodes[currentIndex];
    const dur = (audio.duration && isFinite(audio.duration)) ? audio.duration : (ep ? (ep.duration_sec || 0) : 0);
    const rem = Math.max(0, dur - cur);
    if (progressText) {
      progressText.textContent = "Gehört: " + fmtTime(cur) + " Min. von " + fmtTime(dur) + " Min. (Noch " + fmtTime(rem) + " Min.)";
    }
    if (seekSlider && dur > 0) {
      seekSlider.max = String(Math.floor(dur));
      seekSlider.value = String(Math.floor(cur));
      seekSlider.setAttribute("aria-valuetext", fmtTime(cur) + " von " + fmtTime(dur) + " Minuten");
    }
    if ("mediaSession" in navigator && typeof navigator.mediaSession.setPositionState === "function" && dur > 0) {
      try {
        navigator.mediaSession.setPositionState({
          duration: dur,
          playbackRate: audio.playbackRate || 1.0,
          position: Math.min(cur, dur),
        });
      } catch (_) {}
    }
  }

  function updateMediaSession(ep) {
    if (!("mediaSession" in navigator) || !ep) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: ep.title || "Lauju Hörspiele",
        artist: "Lauju",
        album: ep.series || "Lauju Hörspiele",
        artwork: ep.cover_url ? [{ src: ep.cover_url, sizes: "1376x768", type: "image/jpeg" }] : [],
      });
      navigator.mediaSession.setActionHandler("play", () => { audio.play().catch(() => {}); });
      navigator.mediaSession.setActionHandler("pause", () => { audio.pause(); });
      navigator.mediaSession.setActionHandler("seekbackward", () => { audio.currentTime = Math.max(0, audio.currentTime - skipStepSec); updateProgressUI(); saveCurrentPos(true); });
      navigator.mediaSession.setActionHandler("seekforward", () => { audio.currentTime = Math.min(audio.duration || audio.currentTime + skipStepSec, audio.currentTime + skipStepSec); updateProgressUI(); saveCurrentPos(true); });
      navigator.mediaSession.setActionHandler("previoustrack", () => { if (currentIndex > 0) openAndPlayEpisode(currentIndex - 1, true); });
      navigator.mediaSession.setActionHandler("nexttrack", () => { if (currentIndex < currentEpisodes.length - 1) openAndPlayEpisode(currentIndex + 1, true); });
      navigator.mediaSession.setActionHandler("seekto", (d) => { if (d && typeof d.seekTime === "number") { audio.currentTime = d.seekTime; updateProgressUI(); saveCurrentPos(true); } });
    } catch (_) {}
  }

  // Settings menu toggle
  if (settingsBtn && settingsSection) {
    settingsBtn.addEventListener("click", () => {
      const open = settingsSection.hidden;
      settingsSection.hidden = !open;
      settingsBtn.setAttribute("aria-expanded", String(open));
      if (open) {
        settingsSection.scrollIntoView({ behavior: "smooth", block: "start" });
        announce("Einstellungen geöffnet.");
      } else {
        announce("Einstellungen geschlossen.");
      }
    });
  }
  if (settingsCloseBtn && settingsSection && settingsBtn) {
    settingsCloseBtn.addEventListener("click", () => {
      settingsSection.hidden = true;
      settingsBtn.setAttribute("aria-expanded", "false");
      settingsBtn.focus();
      announce("Einstellungen geschlossen.");
    });
  }
  if (skipStepSelect) {
    skipStepSelect.addEventListener("change", () => {
      skipStepSec = parseInt(skipStepSelect.value, 10) || 15;
      try { localStorage.setItem("lh_skip_step", String(skipStepSec)); } catch (_) {}
      updateSkipButtons();
      announce("Sprungweite eingestellt auf " + formatStepLabel(skipStepSec) + ".");
    });
  }

  function getEpisodeSeries(ep) {
    if (ep.series_id) return ep.series_id;
    const id = (ep.id || "").toLowerCase();
    return id.includes("hotel") ? "laurins-hotels" : "sternenarche";
  }

  function getEpisodeSeason(ep) {
    if (ep.season) return String(ep.season);
    const id = (ep.id || "").toLowerCase();
    const s = (ep.series || "").toLowerCase();
    if (id.includes("s02") || s.includes("staffel 2")) return "2";
    return "1";
  }

  function announce(msg) { if (statusEl) statusEl.textContent = msg; }
  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  document.querySelectorAll("[data-set-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sz = btn.getAttribute("data-set-font");
      html.setAttribute("data-font", sz);
      document.querySelectorAll("[data-set-font]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      try { localStorage.setItem("lh_font", sz); } catch (_) {}
    });
  });

  const themeSelect = document.getElementById("theme-select");
  function applyTheme(themeId, shouldAnnounce) {
    const valid = ["dark", "light", "hc-dark", "cb-rg", "cb-by"];
    const t = valid.includes(themeId) ? themeId : "dark";
    html.setAttribute("data-theme", t);
    if (themeSelect) themeSelect.value = t;
    try { localStorage.setItem("lh_theme", t); } catch (_) {}
    if (shouldAnnounce && themeSelect) {
      const opt = themeSelect.options[themeSelect.selectedIndex];
      announce("Farbschema geändert auf: " + (opt ? opt.textContent : t));
    }
  }
  if (themeSelect) {
    themeSelect.addEventListener("change", () => applyTheme(themeSelect.value, true));
  }

  try {
    const sf = localStorage.getItem("lh_font");
    if (sf) { const b = document.querySelector(`[data-set-font="${sf}"]`); if (b) b.click(); }
    const st = localStorage.getItem("lh_theme");
    if (st) applyTheme(st, false);
  } catch (_) {}

  async function openAndPlayEpisode(idx, autoplay) {
    const ep = currentEpisodes[idx];
    if (!ep || !playerSection || !audio || isOpeningEpisode) return;
    // If clicking the SAME currently loaded & healthy episode, toggle Play/Pause smoothly!
    if (audio.getAttribute("data-ep-id") === ep.id && audio.src && !audio.error && audio.readyState > 0) {
      currentIndex = idx;
      playerSection.hidden = false;
      if (autoplay) {
        if (audio.paused) {
          userWantsPlay = true;
          reconnectRetries = 0;
          lastAdvanceTime = Date.now();
          audio.play().catch(() => announce("Klicke im Player auf Abspielen, um die Wiedergabe zu starten."));
        } else {
          userWantsPlay = false;
          audio.pause();
        }
      }
      syncPlayButtons();
      return;
    }
    isOpeningEpisode = true;
    try {
    currentIndex = idx;
    lastSavedSec = -1;
    reconnectRetries = 0;
    reconnecting = false;
    playerSection.hidden = false;
    const pimg = document.getElementById("player-cover");
    if (pimg && ep.cover_url) { pimg.src = ep.cover_url; pimg.alt = "Titelbild zu " + ep.title; pimg.hidden = false; }
    document.getElementById("player-title").textContent = ep.title;
    const isOff = offlineUrls.has(ep.audio_url);
    document.getElementById("player-subtitle").textContent = "Laufzeit: " + (ep.duration_text || "—") + (isOff ? " · Offline verfügbar" : "");
    if (btnOfflineCurrent) btnOfflineCurrent.textContent = isOff ? "Offline gespeichert (Löschen)" : "Offline speichern";
    const aiEl = document.getElementById("player-ai-note");
    if (aiEl) aiEl.textContent = ep.ai_disclosure || "";
    const crEl = document.getElementById("player-credits");
    if (crEl) crEl.textContent = ep.credits || "";
    if (btnDownload) {
      btnDownload.href = ep.audio_url;
      btnDownload.setAttribute("download", (ep.id || "hoerspiel") + ".mp3");
    }
    if (btnPrevEp) btnPrevEp.disabled = (idx <= 0);
    if (btnNextEp) btnNextEp.disabled = (idx >= currentEpisodes.length - 1);

    const savedPos = getSavedPos(ep.id);
    const resumeNeeded = savedPos > 5 && (!ep.duration_sec || savedPos < ep.duration_sec - 15);
    // Keep Android WebView user-gesture synchronous when streaming online (no unnecessary await)!
    let targetSrc = ep.audio_url;
    if (isOff) {
      const resolved = await resolvePlayableUrl(ep.audio_url);
      targetSrc = resolved.src;
    } else if (activeBlobUrl) {
      try { URL.revokeObjectURL(activeBlobUrl); } catch (_) {}
      activeBlobUrl = null;
    }
    audio.setAttribute("data-ep-id", ep.id || "");
    audio.src = targetSrc;
    audio.load();
    if (resumeNeeded) {
      const applyResume = () => {
        try { audio.currentTime = savedPos; } catch (_) {}
        updateProgressUI();
      };
      audio.addEventListener("loadedmetadata", applyResume, { once: true });
    }
    updateMediaSession(ep);
    updateProgressUI();
    renderBookmarks(ep);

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
          userWantsPlay = true;
          audio.play().catch(() => {});
          updateProgressUI();
          saveCurrentPos(true);
          announce("Springe zu " + ch.title + " (" + fmtTime(ch.start_sec || 0) + ")");
        });
        li.appendChild(b);
        chapterList.appendChild(li);
      });
    }

    const stickyBar = document.getElementById("sticky-mini-player");
    if (stickyBar) stickyBar.hidden = false;
    playerSection.scrollIntoView({ behavior: "smooth", block: "start" });
    if (autoplay) {
      userWantsPlay = true;
      lastAdvanceTime = Date.now();
      audio.play().catch(() => announce("Klicke auf Abspielen, um die Wiedergabe zu starten."));
    }
    syncPlayButtons();
    if (btnPlay) { try { btnPlay.focus({ preventScroll: true }); } catch (_) {} }
    announce(resumeNeeded ? ("Setze fort bei " + fmtTime(savedPos) + " Min.: " + ep.title) : ("Hörspiel geladen: " + ep.title));
    } finally {
      isOpeningEpisode = false;
    }
  }

  function renderDynamicSeasonTabs() {
    const container = document.querySelector(".season-tabs");
    if (!container) return;
    const seasons = Array.from(
      new Set(
        allEpisodes
          .filter((ep) => getEpisodeSeries(ep) === activeSeries)
          .map((ep) => getEpisodeSeason(ep))
          .filter((s) => s !== "" && s !== "null" && s !== "undefined")
      )
    ).sort((a, b) => Number(a) - Number(b));

    if (activeSeason !== "all" && !seasons.includes(activeSeason)) {
      activeSeason = "all";
      try { localStorage.setItem("lh_season", activeSeason); } catch (_) {}
    }

    const key = seasons.join(",");
    if (container.getAttribute("data-rendered-seasons") !== key) {
      container.setAttribute("data-rendered-seasons", key);
      container.innerHTML = "";

      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "season-tab";
      allBtn.setAttribute("data-season", "all");
      allBtn.textContent = "Alle Staffeln";
      container.appendChild(allBtn);

      seasons.forEach((s) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "season-tab";
        b.setAttribute("data-season", s);
        b.textContent = "Staffel " + s;
        container.appendChild(b);
      });

      container.querySelectorAll(".season-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSeason = btn.getAttribute("data-season") || "all";
          try { localStorage.setItem("lh_season", activeSeason); } catch (_) {}
          applyFiltersAndRender(true);
        });
      });
    }

    container.querySelectorAll(".season-tab").forEach((b) => {
      const pr = b.getAttribute("data-season") === activeSeason;
      b.setAttribute("aria-pressed", String(pr));
    });
  }

  function applyFiltersAndRender(shouldAnnounce) {
    if (!listEl) return;
    listEl.innerHTML = "";

    // Update tab & dynamic season buttons (unlimited seasons whenever episodes exist)
    document.querySelectorAll(".series-tab").forEach((t) => {
      const sel = t.getAttribute("data-series") === activeSeries;
      t.setAttribute("aria-selected", String(sel));
    });
    renderDynamicSeasonTabs();
    if (typeof renderTestModePanel === "function") renderTestModePanel();

    currentEpisodes = allEpisodes.filter((ep) => {
      if (getEpisodeSeries(ep) !== activeSeries) return false;
      if (activeSeason !== "all" && getEpisodeSeason(ep) !== activeSeason) return false;
      return true;
    });

    const epHeading = document.getElementById("ep-heading");
    const seriesName = activeSeries === "laurins-hotels" ? "Laurins Hotels" : "Sternenarche Asträa";
    const seasonLabel = activeSeason === "all" ? "Alle Staffeln" : ("Staffel " + activeSeason);
    if (epHeading) epHeading.textContent = seriesName + " · " + seasonLabel + " (" + currentEpisodes.length + " Folgen)";

    if (!currentEpisodes.length) {
      listEl.textContent = "In dieser Auswahl (" + seriesName + ", " + seasonLabel + ") sind aktuell noch keine Folgen vorhanden.";
      if (shouldAnnounce) announce(seriesName + ", " + seasonLabel + ": keine Folgen vorhanden.");
      return;
    }

    currentEpisodes.forEach((ep, idx) => {
      const card = document.createElement("article");
      card.className = "episode-card";
      card.setAttribute("role", "listitem");

      if (ep.cover_url) {
        const im = document.createElement("img");
        im.className = "episode-img";
        im.src = ep.cover_url;
        im.alt = "Titelbild zu " + ep.title;
        im.loading = "lazy";
        card.appendChild(im);
      }
      const h3 = document.createElement("h3");
      h3.textContent = ep.title;
      const desc = document.createElement("p");
      desc.textContent = ep.description || "";
      const meta = document.createElement("p");
      meta.className = "muted";
      const sp = getSavedPos(ep.id);
      const done = isEpDone(ep.id);
      const statusBadge = done ? "Fertig gehört" : (sp > 5 ? ("Fortsetzen ab " + fmtTime(sp) + " Min.") : "Neu");
      meta.textContent = "Status: " + statusBadge + " · Laufzeit: " + (ep.duration_text || "—");

      const row = document.createElement("div");
      row.className = "controls-row";
      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "btn-primary btn-ep-play";
      playBtn.setAttribute("data-ep-id", ep.id || "");
      playBtn.setAttribute("data-ep-title", ep.title || "Folge");
      playBtn.setAttribute("aria-pressed", "false");
      playBtn.textContent = ep.title + " abspielen";
      playBtn.addEventListener("click", () => openAndPlayEpisode(idx, true));
      row.appendChild(playBtn);

      const offBtn = document.createElement("button");
      offBtn.type = "button";
      offBtn.className = "btn-secondary";
      offBtn.textContent = offlineUrls.has(ep.audio_url) ? "Offline gespeichert (Löschen)" : "Offline speichern";
      offBtn.addEventListener("click", () => toggleOfflineEpisode(ep));
      row.appendChild(offBtn);

      const doneBtn = document.createElement("button");
      doneBtn.type = "button";
      doneBtn.className = "btn-small";
      doneBtn.textContent = done ? "Als ungehört markieren" : "Als gehört markieren";
      doneBtn.addEventListener("click", () => {
        const nextDone = !isEpDone(ep.id);
        setEpDone(ep.id, nextDone);
        if (!nextDone) { try { localStorage.removeItem(profileKey("pos_" + ep.id)); } catch (_) {} }
        applyFiltersAndRender(false);
        announce(ep.title + (nextDone ? " als gehört markiert." : " als ungehört markiert."));
      });
      row.appendChild(doneBtn);

      card.appendChild(h3);
      card.appendChild(desc);
      card.appendChild(meta);
      card.appendChild(row);
      listEl.appendChild(card);
    });

    syncPlayButtons();
    if (shouldAnnounce) {
      announce("Auswahl: " + seriesName + ", " + seasonLabel + " – " + currentEpisodes.length + " Folgen.");
    }
  }

  function renderCatalog(cat) {
    const noticeEl = document.getElementById("notice-text");
    if (noticeEl && cat.test_notice) noticeEl.textContent = cat.test_notice;
    allEpisodes = Array.isArray(cat.episodes) ? cat.episodes : [];
    const sCount = allEpisodes.filter((e) => getEpisodeSeries(e) === "sternenarche").length;
    const hCount = allEpisodes.filter((e) => getEpisodeSeries(e) === "laurins-hotels").length;
    const tS = document.getElementById("tab-sternenarche");
    const tH = document.getElementById("tab-hotels");
    if (tS) tS.textContent = "Reiter 1: Sternenarche Asträa (" + sCount + ")";
    if (tH) tH.textContent = "Reiter 2: Laurins Hotels (" + hCount + ")";
    checkNewEpisodes(allEpisodes);
    applyFiltersAndRender(false);
  }

  // Series tab switching (WAI-ARIA + keyboard arrows)
  const seriesTabs = Array.from(document.querySelectorAll(".series-tab"));
  seriesTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      activeSeries = tab.getAttribute("data-series") || "sternenarche";
      try { localStorage.setItem("lh_series", activeSeries); } catch (_) {}
      applyFiltersAndRender(true);
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { const n = seriesTabs[(i + 1) % seriesTabs.length]; n.focus(); n.click(); }
      if (e.key === "ArrowLeft") { const p = seriesTabs[(i - 1 + seriesTabs.length) % seriesTabs.length]; p.focus(); p.click(); }
    });
  });

  // Season filter switching (Alle / Staffel 1 / Staffel 2)
  document.querySelectorAll(".season-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSeason = btn.getAttribute("data-season") || "all";
      try { localStorage.setItem("lh_season", activeSeason); } catch (_) {}
      applyFiltersAndRender(true);
    });
  });

  // Accessible Volume Control (Slider + -10% / +10% / Mute + localStorage)
  const volSlider = document.getElementById("volume-slider");
  const volVal = document.getElementById("volume-val");
  const btnVolDown = document.getElementById("btn-vol-down");
  const btnVolUp = document.getElementById("btn-vol-up");
  const btnMute = document.getElementById("btn-mute");
  function applyVolume(pct, quiet) {
    const p = Math.max(0, Math.min(100, Math.round(pct)));
    if (audio) { audio.volume = p / 100; if (p > 0) audio.muted = false; }
    if (volSlider) volSlider.value = String(p);
    if (volVal) volVal.textContent = p + " %";
    if (btnMute) { btnMute.setAttribute("aria-pressed", String(p === 0 || (audio && audio.muted))); btnMute.textContent = (p === 0 || (audio && audio.muted)) ? "Ton an" : "Stumm"; }
    try { localStorage.setItem("lh_volume", String(p)); } catch (_) {}
    if (!quiet) announce("Lautstärke: " + p + " Prozent");
  }
  try { const sv = localStorage.getItem("lh_volume"); if (sv !== null) applyVolume(parseInt(sv, 10), true); } catch (_) {}
  if (volSlider) volSlider.addEventListener("input", () => applyVolume(parseInt(volSlider.value, 10), false));
  if (btnVolDown) btnVolDown.addEventListener("click", () => applyVolume((volSlider ? parseInt(volSlider.value, 10) : 100) - 10, false));
  if (btnVolUp) btnVolUp.addEventListener("click", () => applyVolume((volSlider ? parseInt(volSlider.value, 10) : 100) + 10, false));
  if (btnMute && audio) {
    btnMute.addEventListener("click", () => {
      audio.muted = !audio.muted;
      btnMute.setAttribute("aria-pressed", String(audio.muted));
      btnMute.textContent = audio.muted ? "Ton an" : "Stumm";
      announce(audio.muted ? "Ton stummgeschaltet." : "Ton wieder an (" + Math.round(audio.volume * 100) + " Prozent).");
    });
  }

  async function loadCatalog() {
    announce("Lade alle Hörspiel-Folgen...");
    const urls = [CATALOG_URL, CATALOG_FALLBACK_URL];
    for (let i = 0; i < urls.length; i++) {
      try {
        const res = await fetch(urls[i] + "?t=" + Date.now(), { cache: "no-store" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        renderCatalog(data);
        announce("Katalog aktualisiert (" + currentEpisodes.length + " Folgen verfügbar).");
        return;
      } catch (_) {}
    }
    renderCatalog(FALLBACK_CATALOG);
    announce("Eingebauter Katalog geladen (" + currentEpisodes.length + " Folgen).");
  }

  if (audio && btnPlay) {
    function notifyNativePlaying(playing) {
      try {
        const ep = currentEpisodes[currentIndex];
        const title = ep ? ep.title : "Lauju Hörspiele";
        if (window.LaujuNative && typeof window.LaujuNative.setPlaying === "function") {
          window.LaujuNative.setPlaying(!!playing, title);
        }
      } catch (_) {}
    }

    function recoverPlayback(reason) {
      const ep = currentEpisodes[currentIndex];
      if (!userWantsPlay || !ep || !ep.audio_url || reconnecting || reconnectRetries >= 10) return;
      const resumeAt = Math.max(audio.currentTime || 0, getSavedPos(ep.id));
      reconnecting = true;
      reconnectRetries++;
      announce("Verbindung kurz unterbrochen (" + reason + ") – verbinde bei " + fmtTime(resumeAt) + " Min. neu…");
      const delayMs = Math.min(5000, 700 * reconnectRetries);
      setTimeout(async () => {
        try {
          const isOff = offlineUrls.has(ep.audio_url);
          if (isOff) {
            const resolved = await resolvePlayableUrl(ep.audio_url);
            audio.src = resolved.src;
          } else {
            const baseSrc = ep.audio_url.split("?")[0];
            audio.src = baseSrc + "?r=" + Date.now();
          }
          audio.load();
          audio.addEventListener("loadedmetadata", () => {
            try { audio.currentTime = resumeAt; } catch (_) {}
            updateProgressUI();
            reconnecting = false;
            lastAdvanceTime = Date.now();
            if (userWantsPlay) audio.play().catch(() => {});
          }, { once: true });
        } catch (_) {
          reconnecting = false;
        }
      }, delayMs);
    }

    btnPlay.addEventListener("click", () => {
      if (audio.paused) {
        userWantsPlay = true;
        reconnectRetries = 0;
        lastAdvanceTime = Date.now();
        audio.play().catch(() => {});
      } else {
        userWantsPlay = false;
        audio.pause();
      }
    });
    audio.addEventListener("play", () => {
      userWantsPlay = true;
      lastAdvanceTime = Date.now();
      syncPlayButtons();
      notifyNativePlaying(true);
      if ("mediaSession" in navigator) { try { navigator.mediaSession.playbackState = "playing"; } catch (_) {} }
      announce("Wiedergabe läuft.");
    });
    audio.addEventListener("playing", () => {
      reconnectRetries = 0;
      reconnecting = false;
      lastAdvanceTime = Date.now();
      syncPlayButtons();
      notifyNativePlaying(true);
    });
    audio.addEventListener("pause", () => {
      if (!reconnecting) {
        userWantsPlay = false;
        notifyNativePlaying(false);
      }
      syncPlayButtons();
      if ("mediaSession" in navigator) { try { navigator.mediaSession.playbackState = "paused"; } catch (_) {} }
      saveCurrentPos(true);
      announce("Pausiert bei " + fmtTime(audio.currentTime) + " Min.");
    });
    audio.addEventListener("timeupdate", () => {
      const cur = audio.currentTime || 0;
      if (Math.abs(cur - lastObservedPos) > 0.2) {
        lastObservedPos = cur;
        lastAdvanceTime = Date.now();
      }
      updateProgressUI();
      saveCurrentPos(false);
    });
    audio.addEventListener("loadedmetadata", () => updateProgressUI());
    audio.addEventListener("error", () => recoverPlayback("Netzwerk"));
    audio.addEventListener("stalled", () => {
      setTimeout(() => {
        if (userWantsPlay && !audio.paused && Date.now() - lastAdvanceTime > 8000) {
          recoverPlayback("Puffer-Pause");
        }
      }, 8500);
    });
    // Live Watchdog: detects silent WebView/network freeze after 12s and auto-recovers seamlessly!
    setInterval(() => {
      if (userWantsPlay && !reconnecting && audio.src && !audio.ended) {
        if (Date.now() - lastAdvanceTime > 12000) {
          recoverPlayback("Auto-Reconnect");
        }
      }
    }, 4000);
    audio.addEventListener("ended", () => {
      const ep = currentEpisodes[currentIndex];
      if (ep && ep.id) {
        setEpDone(ep.id, true);
        try { localStorage.removeItem(profileKey("pos_" + ep.id)); } catch (_) {}
      }
      if (sleepStopAtEnd) {
        clearSleepTimer(true);
        applyFiltersAndRender(false);
        announce("Folge beendet – Einschlaf-Timer hat gestoppt.");
        return;
      }
      if (currentIndex >= 0 && currentIndex < currentEpisodes.length - 1) {
        if (autoNextEpEnabled) {
          openAndPlayEpisode(currentIndex + 1, true);
          return;
        }
        applyFiltersAndRender(false);
        announce("Folge beendet. Automatisches Weiterspielen zur nächsten Folge ist ausgeschaltet.");
        return;
      }
      // Seamless next-season continuation (only if autoNextSeasonEnabled is ON!)
      if (activeSeason !== "all" && autoNextSeasonEnabled) {
        const nextSeason = String(parseInt(activeSeason, 10) + 1);
        const nextSeasonEps = allEpisodes.filter((e) => getEpisodeSeries(e) === activeSeries && getEpisodeSeason(e) === nextSeason);
        if (nextSeasonEps.length > 0) {
          activeSeason = nextSeason;
          try { localStorage.setItem("lh_season", activeSeason); } catch (_) {}
          applyFiltersAndRender(false);
          openAndPlayEpisode(0, true);
          announce("Staffel beendet. Starte automatisch Staffel " + nextSeason + ": " + nextSeasonEps[0].title);
          return;
        }
      }
      applyFiltersAndRender(false);
      announce(autoNextSeasonEnabled ? "Alle Folgen dieser Reihe wurden abgespielt." : "Staffel beendet. Automatisches Starten der nächsten Staffel ist ausgeschaltet.");
    });
  }
  window.addEventListener("pagehide", () => saveCurrentPos(true));
  document.addEventListener("visibilitychange", () => { if (document.hidden) saveCurrentPos(true); });

  if (audio && btnRestart) {
    btnRestart.addEventListener("click", () => {
      const ep = currentEpisodes[currentIndex];
      if (ep && ep.id) { try { localStorage.removeItem(profileKey("pos_" + ep.id)); } catch (_) {} }
      audio.currentTime = 0;
      lastSavedSec = 0;
      updateProgressUI();
      audio.play().catch(() => {});
      announce("An den Anfang gesprungen (00:00).");
    });
  }
  if (audio && seekSlider) {
    seekSlider.addEventListener("input", () => {
      audio.currentTime = parseFloat(seekSlider.value) || 0;
      updateProgressUI();
      saveCurrentPos(true);
    });
  }
  if (audio && btnJumpMin && jumpMinInput) {
    btnJumpMin.addEventListener("click", () => {
      const mins = Math.max(0, parseInt(jumpMinInput.value || "0", 10) || 0);
      const target = mins * 60;
      audio.currentTime = (audio.duration && isFinite(audio.duration)) ? Math.min(audio.duration - 1, target) : target;
      updateProgressUI();
      saveCurrentPos(true);
      audio.play().catch(() => {});
      announce("Gesprungen zu Minute " + mins + " (" + fmtTime(audio.currentTime) + ").");
    });
  }
  if (audio && btnBack) btnBack.addEventListener("click", () => { audio.currentTime = Math.max(0, audio.currentTime - skipStepSec); updateProgressUI(); saveCurrentPos(true); announce(formatStepLabel(skipStepSec) + " zurück: " + fmtTime(audio.currentTime)); });
  if (audio && btnFwd) btnFwd.addEventListener("click", () => { audio.currentTime = Math.min(audio.duration || audio.currentTime + skipStepSec, audio.currentTime + skipStepSec); updateProgressUI(); saveCurrentPos(true); announce(formatStepLabel(skipStepSec) + " vor: " + fmtTime(audio.currentTime)); });
  if (btnPrevEp) btnPrevEp.addEventListener("click", () => { if (currentIndex > 0) openAndPlayEpisode(currentIndex - 1, true); });
  if (btnNextEp) btnNextEp.addEventListener("click", () => { if (currentIndex < currentEpisodes.length - 1) openAndPlayEpisode(currentIndex + 1, true); });
  if (audio && speedSelect) speedSelect.addEventListener("change", () => { audio.playbackRate = parseFloat(speedSelect.value) || 1.0; announce("Tempo: " + speedSelect.value + "x"); });

  // Sticky Bottom Quick-Control Bar + Speak-Time Button (1-Tap Blind/TalkBack Navigation!)
  const miniPlay = document.getElementById("mini-btn-play");
  const miniBack = document.getElementById("mini-btn-back");
  const miniFwd = document.getElementById("mini-btn-fwd");
  const miniTop = document.getElementById("mini-btn-top");
  const btnSpeakTime = document.getElementById("btn-speak-time");
  function syncMiniPlayer() {
    if (!miniPlay || !audio) return;
    const isPlaying = !!(audio.src && !audio.paused && !audio.ended);
    miniPlay.textContent = isPlaying ? "Pause" : "Abspielen";
    miniPlay.setAttribute("aria-pressed", String(isPlaying));
    if (miniBack) { miniBack.textContent = "-" + formatStepLabel(skipStepSec); miniBack.setAttribute("aria-label", formatStepLabel(skipStepSec) + " zurück"); }
    if (miniFwd) { miniFwd.textContent = "+" + formatStepLabel(skipStepSec); miniFwd.setAttribute("aria-label", formatStepLabel(skipStepSec) + " vor"); }
    if (seekSlider && audio) {
      const cur = Math.floor(audio.currentTime || 0);
      const dur = Math.floor((audio.duration && isFinite(audio.duration)) ? audio.duration : 0);
      seekSlider.setAttribute("aria-valuetext", Math.floor(cur / 60) + " Minuten " + (cur % 60) + " Sekunden" + (dur > 0 ? (" von " + Math.floor(dur / 60) + " Minuten") : ""));
    }
  }
  if (audio) {
    audio.addEventListener("play", syncMiniPlayer);
    audio.addEventListener("playing", syncMiniPlayer);
    audio.addEventListener("pause", syncMiniPlayer);
    audio.addEventListener("timeupdate", syncMiniPlayer);
  }
  if (miniPlay) miniPlay.addEventListener("click", () => { if (btnPlay) btnPlay.click(); });
  if (miniBack) miniBack.addEventListener("click", () => { if (btnBack) btnBack.click(); });
  if (miniFwd) miniFwd.addEventListener("click", () => { if (btnFwd) btnFwd.click(); });
  if (miniTop) miniTop.addEventListener("click", () => {
    if (playerSection) {
      playerSection.hidden = false;
      playerSection.scrollIntoView({ behavior: "smooth", block: "start" });
      if (btnPlay) btnPlay.focus();
      announce("Im großen Player. Fokus auf " + (btnPlay ? btnPlay.textContent : "Abspielen") + ".");
    }
  });
  if (btnSpeakTime) btnSpeakTime.addEventListener("click", () => {
    if (!audio) return;
    const cur = Math.floor(audio.currentTime || 0);
    const dur = Math.floor((audio.duration && isFinite(audio.duration)) ? audio.duration : 0);
    const rem = Math.max(0, dur - cur);
    const ep = currentEpisodes[currentIndex];
    announce((ep ? ep.title + ": " : "") + "Bei " + Math.floor(cur / 60) + " Minuten " + (cur % 60) + " Sekunden" + (dur > 0 ? (" von " + Math.floor(dur / 60) + " Minuten. Noch " + Math.floor(rem / 60) + " Minuten verbleibend.") : "."));
  });

  // Global bridge for native Android MediaSession (Bluetooth headphones, headset hook, lock-screen)
  window.laujuMediaAction = function (action) {
    if (!audio) return;
    if (action === "toggle") {
      if (!audio.src && currentEpisodes.length > 0) {
        openAndPlayEpisode(Math.max(0, currentIndex), true);
      } else if (audio.paused) {
        userWantsPlay = true;
        audio.play().catch(() => {});
      } else {
        userWantsPlay = false;
        audio.pause();
      }
    } else if (action === "play") {
      if (!audio.src && currentEpisodes.length > 0) {
        openAndPlayEpisode(Math.max(0, currentIndex), true);
      } else {
        userWantsPlay = true;
        audio.play().catch(() => {});
      }
    } else if (action === "pause") {
      userWantsPlay = false;
      audio.pause();
    } else if (action === "next") {
      if (currentIndex < currentEpisodes.length - 1) openAndPlayEpisode(currentIndex + 1, true);
    } else if (action === "prev") {
      if (currentIndex > 0) openAndPlayEpisode(currentIndex - 1, true);
    } else if (action === "ff") {
      audio.currentTime = Math.min(audio.duration || audio.currentTime + skipStepSec, (audio.currentTime || 0) + skipStepSec);
      updateProgressUI(); saveCurrentPos(true);
    } else if (action === "rw") {
      audio.currentTime = Math.max(0, (audio.currentTime || 0) - skipStepSec);
      updateProgressUI(); saveCurrentPos(true);
    }
  };

  // Global keyboard shortcuts (Space = Play/Pause, Arrows = Seek/Volume, M = Mute)
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || tag === "button" || tag === "a") return;
    if (!audio || !audio.src) return;
    if (e.code === "Space") {
      e.preventDefault();
      audio.paused ? audio.play().catch(() => {}) : audio.pause();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      audio.currentTime = Math.max(0, (audio.currentTime || 0) - skipStepSec);
      updateProgressUI(); saveCurrentPos(true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const dur = (audio.duration && isFinite(audio.duration)) ? audio.duration : (audio.currentTime + skipStepSec);
      audio.currentTime = Math.min(dur, (audio.currentTime || 0) + skipStepSec);
      updateProgressUI(); saveCurrentPos(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      applyVolume((volSlider ? parseInt(volSlider.value, 10) : 100) + 5, false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      applyVolume((volSlider ? parseInt(volSlider.value, 10) : 100) - 5, false);
    } else if (e.key === "m" || e.key === "M") {
      if (btnMute) btnMute.click();
    }
  });

  // Feedback & Ideas (Text or Voice Message)
  const FB_API_URL = "https://lauju.185-133-50-189.sslip.io/api/feedback";
  const fbType = document.getElementById("fb-type");
  const fbAuthor = document.getElementById("fb-author");
  const fbMessage = document.getElementById("fb-message");
  const btnFbRecord = document.getElementById("btn-fb-record");
  const btnFbClearVoice = document.getElementById("btn-fb-clear-voice");
  const fbVoiceStatus = document.getElementById("fb-voice-status");
  const fbVoicePreview = document.getElementById("fb-voice-preview");
  const btnFbSend = document.getElementById("btn-fb-send");
  const fbSendStatus = document.getElementById("fb-send-status");

  let fbRecorder = null;
  let fbStream = null;
  let fbChunks = [];
  let fbAudioBlob = null;
  let fbPreviewUrl = null;
  let fbRecStart = 0;
  let fbRecTimer = null;

  function resetFbVoice() {
    fbAudioBlob = null;
    fbChunks = [];
    if (fbPreviewUrl) { try { URL.revokeObjectURL(fbPreviewUrl); } catch (_) {} fbPreviewUrl = null; }
    if (fbVoicePreview) { fbVoicePreview.hidden = true; fbVoicePreview.removeAttribute("src"); }
    if (btnFbClearVoice) btnFbClearVoice.hidden = true;
    if (fbVoiceStatus) fbVoiceStatus.textContent = "";
  }

  function stopFbRecording() {
    if (fbRecTimer) { clearInterval(fbRecTimer); fbRecTimer = null; }
    if (fbRecorder && fbRecorder.state !== "inactive") {
      try { fbRecorder.stop(); } catch (_) {}
    }
    if (fbStream) {
      try { fbStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      fbStream = null;
    }
    if (btnFbRecord) {
      btnFbRecord.textContent = "Sprachnachricht aufnehmen";
      btnFbRecord.setAttribute("aria-pressed", "false");
    }
  }

  if (btnFbRecord) {
    btnFbRecord.addEventListener("click", async () => {
      if (fbRecorder && fbRecorder.state === "recording") {
        stopFbRecording();
        announce("Sprachnachricht gestoppt.");
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        if (fbVoiceStatus) fbVoiceStatus.textContent = "Sprachaufnahme wird auf diesem Gerät nicht unterstützt – bitte Text eingeben.";
        announce("Sprachaufnahme nicht unterstützt.");
        return;
      }
      try {
        if (window.LaujuNative && typeof window.LaujuNative.requestMicPermission === "function") {
          try { window.LaujuNative.requestMicPermission(); } catch (_) {}
        }
        if (audio && !audio.paused) audio.pause();
        resetFbVoice();
        fbStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : (MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : (MediaRecorder.isTypeSupported("audio/mp4") ? "audio/mp4" : ""));
        fbRecorder = mime ? new MediaRecorder(fbStream, { mimeType: mime }) : new MediaRecorder(fbStream);
        fbChunks = [];
        fbRecorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) fbChunks.push(ev.data); };
        fbRecorder.onstop = () => {
          const recMime = (fbRecorder && fbRecorder.mimeType) || mime || "audio/webm";
          fbAudioBlob = new Blob(fbChunks, { type: recMime });
          if (fbAudioBlob.size > 200) {
            fbPreviewUrl = URL.createObjectURL(fbAudioBlob);
            if (fbVoicePreview) { fbVoicePreview.src = fbPreviewUrl; fbVoicePreview.hidden = false; }
            if (btnFbClearVoice) btnFbClearVoice.hidden = false;
            const secs = Math.max(1, Math.round((Date.now() - fbRecStart) / 1000));
            if (fbVoiceStatus) fbVoiceStatus.textContent = "Sprachnachricht aufgenommen (" + fmtTime(secs) + " Min.). Du kannst sie anhören oder direkt absenden!";
            announce("Sprachnachricht fertig aufgenommen.");
          }
        };
        fbRecorder.start();
        fbRecStart = Date.now();
        btnFbRecord.setAttribute("aria-pressed", "true");
        btnFbRecord.textContent = "Aufnahme stoppen (00:00)";
        if (fbVoiceStatus) fbVoiceStatus.textContent = "Aufnahme läuft – sprich jetzt deine Idee ein!";
        announce("Sprachaufnahme gestartet. Sprich jetzt deine Nachricht ein.");
        fbRecTimer = setInterval(() => {
          const secs = Math.floor((Date.now() - fbRecStart) / 1000);
          btnFbRecord.textContent = "Aufnahme stoppen (" + fmtTime(secs) + ")";
        }, 500);
      } catch (e) {
        stopFbRecording();
        if (fbVoiceStatus) fbVoiceStatus.textContent = "Mikrofon-Zugriff nicht erlaubt. Bitte Mikrofon-Berechtigung erteilen oder Text nutzen.";
        announce("Mikrofon-Zugriff fehlgeschlagen.");
      }
    });
  }
  if (btnFbClearVoice) {
    btnFbClearVoice.addEventListener("click", () => {
      resetFbVoice();
      announce("Sprachnachricht verworfen.");
    });
  }
  const fbIncludePos = document.getElementById("fb-include-pos");
  const fbPosPreview = document.getElementById("fb-pos-preview");
  const fbDetails = document.getElementById("fb-details");
  const fbQuickError = document.getElementById("fb-quick-error");
  if (fbQuickError) {
    fbQuickError.addEventListener("change", () => {
      if (fbQuickError.value && fbType) fbType.value = "fehler";
    });
  }

  function getCurrentPlaybackContext() {
    const ep = (currentIndex >= 0 && currentEpisodes[currentIndex]) ? currentEpisodes[currentIndex] : null;
    if (!ep) return null;
    const sec = Math.max(0, Math.floor((audio && isFinite(audio.currentTime)) ? audio.currentTime : getSavedPos(ep.id)));
    let chapTitle = "";
    if (Array.isArray(ep.chapters) && ep.chapters.length) {
      for (let i = 0; i < ep.chapters.length; i++) {
        if (Number(ep.chapters[i].start_sec || 0) <= sec) chapTitle = ep.chapters[i].title || "";
      }
    }
    return {
      epId: ep.id || "",
      epTitle: (ep.series ? ep.series + " – " : "") + (ep.title || ""),
      sec,
      timeText: fmtTime(sec),
      chapter: chapTitle,
    };
  }

  function updateFbPosPreview() {
    if (!fbPosPreview) return;
    const ctx = getCurrentPlaybackContext();
    if (!fbIncludePos || !fbIncludePos.checked) {
      fbPosPreview.textContent = "Aktuelle Folge & Stelle werden nicht mitgesendet.";
      return;
    }
    if (!ctx) {
      fbPosPreview.textContent = "Aktuell keine Folge im Player geladen.";
      return;
    }
    fbPosPreview.textContent = "Wird mitübermittelt: " + ctx.epTitle + " · Stelle " + ctx.timeText + " Min." + (ctx.chapter ? (" (" + ctx.chapter + ")") : "");
  }
  if (fbIncludePos) fbIncludePos.addEventListener("change", updateFbPosPreview);
  if (fbDetails) fbDetails.addEventListener("toggle", updateFbPosPreview);
  updateFbPosPreview();

  if (btnFbSend) {
    btnFbSend.addEventListener("click", async () => {
      if (fbRecorder && fbRecorder.state === "recording") stopFbRecording();
      const text = (fbMessage ? fbMessage.value : "").trim();
      const quickErr = (fbQuickError ? fbQuickError.value : "").trim();
      const ctx = (fbIncludePos && fbIncludePos.checked) ? getCurrentPlaybackContext() : null;
      const isBugWithPos = (fbType && fbType.value === "fehler" && ctx);
      if (!text && !quickErr && !fbAudioBlob && !isBugWithPos) {
        if (fbSendStatus) fbSendStatus.textContent = "Bitte wähle einen Beispiel-Fehler, gib einen Text ein oder nimm eine Sprachnachricht auf.";
        announce("Bitte zuerst Beispiel-Fehler auswählen, Text eingeben oder Sprachnachricht aufnehmen.");
        return;
      }
      btnFbSend.disabled = true;
      if (fbSendStatus) fbSendStatus.textContent = "Wird gesendet…";
      try {
        let audioB64 = "";
        let audioMime = "";
        if (fbAudioBlob) {
          audioMime = fbAudioBlob.type || "audio/webm";
          audioB64 = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(String(reader.result || ""));
            reader.onerror = reject;
            reader.readAsDataURL(fbAudioBlob);
          });
        }
        const posPrefix = ctx
          ? ("[Folge: " + ctx.epTitle + " | Stelle: " + ctx.timeText + " Min. (" + ctx.sec + "s)" + (ctx.chapter ? (" | Kapitel: " + ctx.chapter) : "") + "]\n")
          : "";
        const errLine = quickErr ? ("Fehlerart: " + quickErr + (text ? "\n" : "")) : "";
        const fullMsg = (posPrefix + errLine + (text || (!quickErr && ctx ? "Fehler an dieser Stelle gemeldet." : ""))).trim();
        const payload = {
          app: "Laujus Hörspiele",
          type: (quickErr || (fbType && fbType.value === "fehler")) ? "fehler" : (fbType ? fbType.value : "idee"),
          song_id: ctx ? ctx.epId : "",
          title: (quickErr || (fbType && fbType.value === "fehler"))
            ? ("Fehlermeldung" + (quickErr ? (": " + quickErr) : "") + (ctx ? (" (" + ctx.epTitle + " @ " + ctx.timeText + ")") : ""))
            : ((fbType && fbType.value === "idee") ? "Neue Hörspiel-Idee" : "Feedback"),
          message: fullMsg,
          author: (fbAuthor ? fbAuthor.value.trim() : "") || getActiveProfileName() || "Lauri",
          platform: navigator.userAgent.includes("Android") ? "Android" : "Windows",
          audio_base64: audioB64,
          audio_mime: audioMime,
        };
        const res = await fetch(FB_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        if (fbMessage) fbMessage.value = "";
        if (fbQuickError) fbQuickError.value = "";
        resetFbVoice();
        if (fbSendStatus) fbSendStatus.textContent = "Gespeichert! Deine Nachricht wurde sicher übermittelt.";
        announce("Erfolgreich gesendet und gespeichert!");
      } catch (e) {
        if (fbSendStatus) fbSendStatus.textContent = "Senden fehlgeschlagen – bitte Internetverbindung prüfen.";
        announce("Senden fehlgeschlagen.");
      } finally {
        btnFbSend.disabled = false;
      }
    });
  }

  // Test-Modus (QA-Modus): Zeigt nur ungetestete neue Folgen & bei geänderten Folgen NUR die geänderten Stellen
  let testModeEnabled = false;
  let testModeShowAll = false;
  let qaTestedMap = {};
  let qaBadMap = {};
  try {
    testModeEnabled = localStorage.getItem("lh_test_mode") === "1";
    qaTestedMap = JSON.parse(localStorage.getItem("lh_qa_tested") || "{}") || {};
    qaBadMap = JSON.parse(localStorage.getItem("lh_qa_bad") || "{}") || {};
  } catch (_) {}

  const btnTestToggle = document.getElementById("btn-test-mode-toggle");
  const btnTestReset = document.getElementById("btn-test-mode-reset");
  const btnTestShowAll = document.getElementById("btn-test-show-all");
  const btnTestOffInline = document.getElementById("btn-test-mode-off-inline");
  const testSection = document.getElementById("test-mode-section");
  const testSummary = document.getElementById("test-mode-summary");
  const testListEl = document.getElementById("test-mode-list");
  const playerTestBar = document.getElementById("player-test-bar");
  const btnPlayerQaDone = document.getElementById("btn-player-qa-done");
  const btnPlayerQaBad = document.getElementById("btn-player-qa-bad");
  const btnPlayerQaList = document.getElementById("btn-player-qa-list");
  let activeQaItem = null; // { key, label, epTitle, startSec } of the spot we last jumped to!

  function saveQaTested() {
    try {
      localStorage.setItem("lh_qa_tested", JSON.stringify(qaTestedMap));
      localStorage.setItem("lh_qa_bad", JSON.stringify(qaBadMap));
    } catch (_) {}
  }

  async function reportQaSpotBad(qaObj) {
    if (!qaObj) return;
    qaBadMap[qaObj.key] = Date.now();
    delete qaTestedMap[qaObj.key];
    saveQaTested();
    renderTestModePanel();
    announce("Melde Stelle als noch nicht gut: " + qaObj.label + " …");
    try {
      await fetch(FB_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          app: "Laujus Hörspiele (Test-Modus)",
          type: "fehler",
          title: "Test-Stelle noch nicht gut: " + (qaObj.epTitle || ""),
          message: "Stelle noch nicht gut: " + qaObj.label + " (ab " + fmtTime(qaObj.startSec || 0) + " Min., ID: " + qaObj.key + ")",
          author: "Lauri",
          platform: navigator.userAgent.includes("Android") ? "Android" : "Windows",
        }),
      });
      announce("Gemeldet als noch nicht gut: " + qaObj.label + " (ab " + fmtTime(qaObj.startSec || 0) + " Min.).");
    } catch (_) {
      announce("Lokal als noch nicht gut markiert: " + qaObj.label + " (Senden gerade nicht möglich).");
    }
  }

  function syncTestModeButtons() {
    if (btnTestToggle) {
      btnTestToggle.setAttribute("aria-pressed", String(testModeEnabled));
      btnTestToggle.textContent = "Test-Modus: " + (testModeEnabled ? "An" : "Aus");
    }
    if (btnTestShowAll) {
      btnTestShowAll.setAttribute("aria-pressed", String(testModeShowAll));
      btnTestShowAll.textContent = "Bereits getestete anzeigen: " + (testModeShowAll ? "An" : "Aus");
    }
    if (testSection) testSection.hidden = !testModeEnabled;
    if (playerTestBar) playerTestBar.hidden = !testModeEnabled;
    if (btnPlayerQaDone) {
      if (activeQaItem) {
        const alreadyDone = Boolean(qaTestedMap[activeQaItem.key]);
        btnPlayerQaDone.disabled = false;
        btnPlayerQaDone.textContent = alreadyDone
          ? ("Bereits getestet (" + activeQaItem.label.slice(0, 32) + ")")
          : ("Als gehört markieren: " + activeQaItem.label.slice(0, 36));
      } else {
        btnPlayerQaDone.disabled = true;
        btnPlayerQaDone.textContent = "Als gehört markieren (zuerst Test-Stelle wählen)";
      }
    }
    if (btnPlayerQaBad) {
      btnPlayerQaBad.disabled = !activeQaItem;
      btnPlayerQaBad.textContent = (activeQaItem && qaBadMap[activeQaItem.key])
        ? "Als noch nicht gut gemeldet"
        : "Noch nicht gut – melden";
    }
  }

  function playEpisodeAtSecond(ep, startSec, labelText, qaKey) {
    if (qaKey) activeQaItem = { key: qaKey, label: labelText, epTitle: ep.title || "", startSec: Number(startSec || 0) };
    syncTestModeButtons();
    const targetSeries = getEpisodeSeries(ep);
    const targetSeason = getEpisodeSeason(ep);
    activeSeries = targetSeries;
    activeSeason = targetSeason || "all";
    try {
      localStorage.setItem("lh_series", activeSeries);
      localStorage.setItem("lh_season", activeSeason);
    } catch (_) {}
    applyFiltersAndRender(false);
    const idx = currentEpisodes.findIndex((e) => e.id === ep.id);
    if (idx < 0) return;
    const seekTarget = Math.max(0, Number(startSec || 0) - 2);
    openAndPlayEpisode(idx, true).then(() => {
      if (!audio) return;
      const doSeek = () => {
        try { audio.currentTime = seekTarget; } catch (_) {}
        audio.play().catch(() => {});
        updateProgressUI();
      };
      if (audio.readyState >= 1) {
        doSeek();
      } else {
        audio.addEventListener("loadedmetadata", doSeek, { once: true });
      }
      if (btnPlay) { try { btnPlay.focus({ preventScroll: false }); } catch (_) {} }
      announce("Test-Modus: Spiele " + labelText + " ab " + fmtTime(seekTarget) + " Min. Fokus auf Pause.");
    });
  }

  function jumpToTestModeList(msg) {
    if (!testSection) return;
    testSection.hidden = false;
    testSection.scrollIntoView({ behavior: "smooth", block: "start" });
    const heading = document.getElementById("test-mode-heading");
    if (heading) { try { heading.focus({ preventScroll: true }); } catch (_) {} }
    if (msg) announce(msg);
  }

  function renderTestModePanel() {
    syncTestModeButtons();
    if (!testModeEnabled || !testListEl) return;
    testListEl.innerHTML = "";

    let totalItems = 0;
    let untestedCount = 0;
    let shownCount = 0;

    allEpisodes.forEach((ep) => {
      const changes = Array.isArray(ep.qa_changes) ? ep.qa_changes : [];
      const isNewEp = Boolean(ep.qa_new) && changes.length === 0;
      const items = changes.length > 0
        ? changes
        : (isNewEp ? [{ id: ep.id + "__full", label: "Neue Folge komplett anhören", start_sec: 0, note: ep.description || "" }] : []);

      if (!items.length) return;

      const visibleItems = items.filter((item) => {
        const key = String(item.id || (ep.id + "_" + item.start_sec));
        totalItems++;
        const done = Boolean(qaTestedMap[key]);
        const reportedBad = Boolean(qaBadMap[key]);
        const handled = done || reportedBad;
        if (!handled) untestedCount++;
        return testModeShowAll || !handled;
      });

      if (!visibleItems.length) return;

      const card = document.createElement("article");
      card.className = "episode-card";
      card.setAttribute("role", "listitem");

      const h3 = document.createElement("h3");
      h3.textContent = (ep.series ? ep.series + " – " : "") + ep.title;
      card.appendChild(h3);

      const ul = document.createElement("ul");
      ul.className = "chapter-list";
      ul.setAttribute("aria-label", "Geänderte Stellen in " + ep.title);

      visibleItems.forEach((item) => {
        shownCount++;
        const key = String(item.id || (ep.id + "_" + item.start_sec));
        const done = Boolean(qaTestedMap[key]);
        const li = document.createElement("li");
        li.style.marginBottom = "0.7rem";

        const info = document.createElement("p");
        info.style.margin = "0 0 0.35rem";
        const isBad = Boolean(qaBadMap[key]);
        const badgeTxt = isBad ? "[Noch nicht gut gemeldet] " : (done ? "[Getestet] " : "[Offen] ");
        info.innerHTML = "<strong>" + badgeTxt + "</strong>";
        const spanTxt = document.createElement("span");
        spanTxt.textContent = item.label + " (ab " + fmtTime(item.start_sec || 0) + " Min.)" + (item.note ? " – " + item.note : "");
        info.appendChild(spanTxt);
        li.appendChild(info);

        const row = document.createElement("div");
        row.className = "controls-row";

        const bPlay = document.createElement("button");
        bPlay.type = "button";
        bPlay.className = "btn-primary";
        bPlay.textContent = "Ab Stelle anhören (" + fmtTime(item.start_sec || 0) + ")";
        bPlay.addEventListener("click", () => playEpisodeAtSecond(ep, item.start_sec || 0, item.label, key));

        const bCheck = document.createElement("button");
        bCheck.type = "button";
        bCheck.className = done ? "btn-small" : "btn-secondary";
        bCheck.textContent = done ? "Wieder als offen markieren" : "Als getestet abhaken";
        bCheck.addEventListener("click", () => {
          if (qaTestedMap[key]) {
            delete qaTestedMap[key];
            announce(item.label + " wieder als ungetestet markiert.");
          } else {
            qaTestedMap[key] = Date.now();
            delete qaBadMap[key];
            announce(item.label + " als getestet abgehakt.");
          }
          saveQaTested();
          renderTestModePanel();
        });

        const bBad = document.createElement("button");
        bBad.type = "button";
        bBad.className = "btn-small";
        bBad.textContent = isBad ? "Erneut melden" : "Noch nicht gut – melden";
        bBad.addEventListener("click", () => reportQaSpotBad({ key, label: item.label, epTitle: ep.title || "", startSec: Number(item.start_sec || 0) }));

        row.appendChild(bPlay);
        row.appendChild(bCheck);
        row.appendChild(bBad);
        li.appendChild(row);
        ul.appendChild(li);
      });

      card.appendChild(ul);
      testListEl.appendChild(card);
    });

    const heading = document.getElementById("test-mode-heading");
    if (heading) heading.textContent = "Test-Modus: " + untestedCount + " ungetestete Stelle(n)";
    if (testSummary) {
      if (totalItems === 0) {
        testSummary.textContent = "Aktuell sind im Katalog keine neuen Test-Stellen hinterlegt.";
      } else if (untestedCount === 0 && !testModeShowAll) {
        testSummary.textContent = "Alle " + totalItems + " geänderten Stellen wurden bereits getestet und abgehakt!";
      } else {
        testSummary.textContent = "Angezeigt: " + shownCount + " von " + totalItems + " Stellen (" + untestedCount + " noch offen). Bei überarbeiteten Folgen siehst du gezielt nur die neu gemachten Stellen.";
      }
    }
  }

  function setTestMode(enable) {
    testModeEnabled = Boolean(enable);
    try { localStorage.setItem("lh_test_mode", testModeEnabled ? "1" : "0"); } catch (_) {}
    if (testModeEnabled) {
      if (!profilesList.some((p) => p.id === "test_profile")) {
        profilesList.push({ id: "test_profile", name: "Test" });
        try { localStorage.setItem("lh_profiles_list", JSON.stringify(profilesList)); } catch (_) {}
      }
      if (activeProfileId !== "test_profile") {
        try { localStorage.setItem("lh_prev_profile", activeProfileId); } catch (_) {}
        switchProfile("test_profile");
      }
    } else if (activeProfileId === "test_profile") {
      let prev = "default";
      try { prev = localStorage.getItem("lh_prev_profile") || "default"; } catch (_) {}
      if (!profilesList.some((p) => p.id === prev)) prev = "default";
      switchProfile(prev);
    }
    renderTestModePanel();
    announce(testModeEnabled ? "Test-Modus aktiviert und automatisch auf Profil Test gewechselt." : "Test-Modus deaktiviert und zurück zum vorherigen Profil gewechselt.");
  }

  if (btnTestToggle) {
    btnTestToggle.addEventListener("click", () => setTestMode(!testModeEnabled));
  }
  if (btnTestOffInline) {
    btnTestOffInline.addEventListener("click", () => setTestMode(false));
  }
  if (testModeEnabled && activeProfileId !== "test_profile") {
    if (!profilesList.some((p) => p.id === "test_profile")) {
      profilesList.push({ id: "test_profile", name: "Test" });
      try { localStorage.setItem("lh_profiles_list", JSON.stringify(profilesList)); } catch (_) {}
    }
    switchProfile("test_profile");
  }
  if (btnTestShowAll) {
    btnTestShowAll.addEventListener("click", () => {
      testModeShowAll = !testModeShowAll;
      renderTestModePanel();
      announce("Bereits getestete Stellen anzeigen: " + (testModeShowAll ? "An" : "Aus"));
    });
  }
  if (btnTestReset) {
    btnTestReset.addEventListener("click", () => {
      qaTestedMap = {};
      qaBadMap = {};
      saveQaTested();
      renderTestModePanel();
      announce("Alle Test-Haken und Meldungen wurden zurückgesetzt.");
    });
  }
  if (btnPlayerQaDone) {
    btnPlayerQaDone.addEventListener("click", () => {
      if (!activeQaItem) {
        announce("Bitte wähle zuerst eine Test-Stelle aus der Liste aus.");
        return;
      }
      qaTestedMap[activeQaItem.key] = Date.now();
      delete qaBadMap[activeQaItem.key];
      saveQaTested();
      if (audio && !audio.paused) {
        userWantsPlay = false;
        audio.pause();
        syncPlayButtons();
      }
      const doneLabel = activeQaItem.label;
      renderTestModePanel();
      jumpToTestModeList("Als gehört und getestet markiert: " + doneLabel + ". Zurück bei den Test-Stellen.");
    });
  }
  if (btnPlayerQaBad) {
    btnPlayerQaBad.addEventListener("click", () => {
      if (!activeQaItem) {
        announce("Bitte wähle zuerst eine Test-Stelle aus der Liste aus.");
        return;
      }
      if (audio && !audio.paused) {
        userWantsPlay = false;
        audio.pause();
        syncPlayButtons();
      }
      const badItem = activeQaItem;
      reportQaSpotBad(badItem).then(() => {
        jumpToTestModeList("Als noch nicht gut gemeldet: " + badItem.label + ". Zurück bei den Test-Stellen.");
      });
    });
  }
  if (btnPlayerQaList) {
    btnPlayerQaList.addEventListener("click", () => {
      jumpToTestModeList("Bei den Test-Stellen – wähle die nächste Stelle zum Anhören aus.");
    });
  }
  syncTestModeButtons();

  // =========================================================================
  // Sprachbedienung wie Alexa (Aktivierungswort "Lauju" + 1-Tip-Sprachbefehl)
  // =========================================================================
  const SpeechRecCtor = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const btnVoiceOnce = document.getElementById("btn-voice-once");
  const btnVoiceWakeToggle = document.getElementById("btn-voice-wake-toggle");
  const voiceWakeInput = document.getElementById("voice-wake-word");
  const btnVoiceWakeSave = document.getElementById("btn-voice-wake-save");
  const voiceStatusEl = document.getElementById("voice-control-status");

  let voiceWakeEnabled = false;
  let voiceWakeWord = "lauju";
  let wakeRec = null;
  let wakeRestartTimer = null;
  let onceRec = null;
  try {
    voiceWakeEnabled = localStorage.getItem("lh_voice_wake") === "1";
    const savedW = (localStorage.getItem("lh_voice_word") || "").trim();
    if (savedW) voiceWakeWord = savedW.toLowerCase();
  } catch (_) {}
  if (voiceWakeInput) voiceWakeInput.value = voiceWakeWord.charAt(0).toUpperCase() + voiceWakeWord.slice(1);

  function setVoiceStatus(msg) {
    if (voiceStatusEl) voiceStatusEl.textContent = msg;
  }

  function parseDeNum(str) {
    if (!str) return null;
    const m = String(str).match(/\d+/);
    if (m) return parseInt(m[0], 10);
    const words = {
      eins: 1, ein: 1, erste: 1, ersten: 1, zwei: 2, zweite: 2, zweiten: 2,
      drei: 3, dritte: 3, dritten: 3, vier: 4, vierte: 4, fuenf: 5, fünf: 5,
      sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, zwoelf: 12,
      zwölf: 12, dreizehn: 13, vierzehn: 14, fuenfzehn: 15, fünfzehn: 15,
      zwanzig: 20, dreissig: 30, dreißig: 30, fuenfundvierzig: 45, fünfundvierzig: 45, sechzig: 60,
    };
    const low = String(str).toLowerCase();
    for (const k in words) {
      if (new RegExp("\\b" + k + "\\b").test(low)) return words[k];
    }
    return null;
  }

  function handleVoiceCommand(rawCmd) {
    const orig = String(rawCmd || "").trim();
    const cmd = orig.toLowerCase().replace(/[.,!?;:]+/g, " ").replace(/\s+/g, " ").trim();
    if (!cmd) return false;

    // 1. Fehler melden (sendet automatisch aktuelle Folge + Stelle + gesprochenen Grund!)
    if (cmd.startsWith("fehler melden") || cmd.startsWith("melde fehler") || cmd.startsWith("problem melden")) {
      const reason = orig.replace(/^(fehler melden|melde fehler|problem melden)\s*/i, "").trim();
      const ctx = getCurrentPlaybackContext();
      const posPrefix = ctx
        ? ("[Folge: " + ctx.epTitle + " | Stelle: " + ctx.timeText + " Min. (" + ctx.sec + "s)" + (ctx.chapter ? (" | Kapitel: " + ctx.chapter) : "") + "]\n")
        : "";
      const fullMsg = (posPrefix + (reason || "Per Sprachbefehl gemeldeter Fehler an dieser Stelle.")).trim();
      fetch(FB_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          app: "Laujus Hörspiele (Sprachbefehl)",
          type: "fehler",
          song_id: ctx ? ctx.epId : "",
          title: "Sprach-Fehlermeldung" + (ctx ? (": " + ctx.epTitle + " @ " + ctx.timeText) : ""),
          message: fullMsg,
          author: getActiveProfileName() || "Lauri",
          platform: navigator.userAgent.includes("Android") ? "Android" : "Windows",
        }),
      }).then(() => {
        announce("Fehlermeldung gesendet" + (ctx ? (" für " + ctx.epTitle + " bei " + ctx.timeText + " Minuten") : "") + (reason ? (": " + reason) : "."));
      }).catch(() => {
        announce("Fehlermeldung konnte gerade nicht gesendet werden.");
      });
      return true;
    }

    // 2. Idee senden
    if (cmd.startsWith("idee senden") || cmd.startsWith("neue idee")) {
      const idea = orig.replace(/^(idee senden|neue idee)\s*/i, "").trim();
      if (!idea) { announce("Bitte sag nach Idee senden auch deine Idee."); return true; }
      fetch(FB_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          app: "Laujus Hörspiele (Sprachbefehl)",
          type: "idee",
          title: "Sprach-Idee",
          message: idea,
          author: getActiveProfileName() || "Lauri",
          platform: navigator.userAgent.includes("Android") ? "Android" : "Windows",
        }),
      }).then(() => announce("Deine Idee wurde gespeichert: " + idea))
        .catch(() => announce("Idee konnte gerade nicht gesendet werden."));
      return true;
    }

    // 3. Test-Modus Befehle
    if (cmd.includes("test modus an") || cmd.includes("testmodus an") || cmd.includes("test modus einschalten") || cmd.includes("testmodus einschalten")) {
      setTestMode(true);
      return true;
    }
    if (cmd.includes("test modus aus") || cmd.includes("testmodus aus") || cmd.includes("test modus beenden") || cmd.includes("testmodus beenden")) {
      setTestMode(false);
      return true;
    }
    if (cmd.includes("als gehört") || cmd.includes("als getestet") || cmd.includes("abhaken")) {
      if (btnPlayerQaDone && !btnPlayerQaDone.disabled) { btnPlayerQaDone.click(); return true; }
      announce("Aktuell ist keine Test-Stelle aktiv.");
      return true;
    }
    if (cmd.includes("noch nicht gut") || cmd.includes("stelle melden")) {
      if (btnPlayerQaBad && !btnPlayerQaBad.disabled) { btnPlayerQaBad.click(); return true; }
      announce("Aktuell ist keine Test-Stelle aktiv.");
      return true;
    }

    // 4. Folge / Staffel / Serie abspielen ("spiele staffel 3 folge 1", "spiele sternenarche folge 5")
    if (cmd.includes("ganze staffel")) {
      if (btnPlaySeason) btnPlaySeason.click();
      return true;
    }
    if (cmd.includes("spiele") || cmd.includes("starte") || cmd.includes("folge ")) {
      let targetSeries = activeSeries;
      if (cmd.includes("hotel") || cmd.includes("laurin")) targetSeries = "laurins-hotels";
      else if (cmd.includes("sternen") || cmd.includes("arche") || cmd.includes("asträa")) targetSeries = "sternenarche";

      const stMatch = cmd.match(/staffel\s+(\S+)/);
      const epMatch = cmd.match(/folge\s+(\S+)/);
      const stNum = stMatch ? parseDeNum(stMatch[1]) : null;
      const epNum = epMatch ? parseDeNum(epMatch[1]) : null;

      if (stNum || epNum || cmd.includes("hotel") || cmd.includes("sternen")) {
        activeSeries = targetSeries;
        if (stNum) activeSeason = String(stNum);
        else if (epNum && activeSeason === "all") activeSeason = "1";
        try {
          localStorage.setItem("lh_series", activeSeries);
          localStorage.setItem("lh_season", activeSeason);
        } catch (_) {}
        applyFiltersAndRender(false);
        if (currentEpisodes.length > 0) {
          const targetIdx = epNum ? Math.max(0, Math.min(currentEpisodes.length - 1, epNum - 1)) : 0;
          openAndPlayEpisode(targetIdx, true);
          return true;
        }
        announce("Keine passende Folge gefunden.");
        return true;
      }
    }

    // 5. Transport: Pause / Weiter / Nächste / Vorherige / Springen / Anfang / Zeit
    if (cmd === "pause" || cmd === "stopp" || cmd === "stop" || cmd === "anhalten" || cmd.includes("pausier")) {
      if (audio && !audio.paused) { userWantsPlay = false; audio.pause(); syncPlayButtons(); announce("Pausiert."); }
      else announce("Wiedergabe ist bereits pausiert.");
      return true;
    }
    if (cmd === "weiter" || cmd === "abspielen" || cmd === "play" || cmd === "start" || cmd.includes("weiterspiel")) {
      if (audio && audio.src) { userWantsPlay = true; audio.play().catch(() => {}); syncPlayButtons(); announce("Spiele weiter."); }
      else if (currentEpisodes.length > 0) openAndPlayEpisode(0, true);
      return true;
    }
    if (cmd.includes("nächste folge") || cmd.includes("naechste folge")) {
      if (btnNextEp) btnNextEp.click();
      return true;
    }
    if (cmd.includes("vorherige folge") || cmd.includes("letzte folge")) {
      if (btnPrevEp) btnPrevEp.click();
      return true;
    }
    if (cmd.includes("von vorne") || cmd.includes("an den anfang") || cmd === "anfang") {
      if (btnRestart) btnRestart.click();
      return true;
    }
    if (cmd.includes("minute ")) {
      const m = cmd.match(/minute\s+(\S+)/);
      const mins = m ? parseDeNum(m[1]) : null;
      if (mins !== null && audio && audio.src) {
        audio.currentTime = mins * 60;
        updateProgressUI();
        saveCurrentPos(true);
        announce("Gesprungen zu Minute " + mins + ".");
        return true;
      }
    }
    if (cmd.includes("zurück") || cmd.includes("zurueck")) {
      const num = parseDeNum(cmd);
      const secs = num ? (cmd.includes("minut") ? num * 60 : num) : skipStepSec;
      if (audio && audio.src) {
        audio.currentTime = Math.max(0, (audio.currentTime || 0) - secs);
        updateProgressUI();
        announce(secs + " Sekunden zurück.");
      }
      return true;
    }
    if (cmd === "vor" || cmd.includes("vorspul") || cmd.includes("vorwärts") || cmd.includes("sekunden vor") || cmd.includes("minuten vor")) {
      const num = parseDeNum(cmd);
      const secs = num ? (cmd.includes("minut") ? num * 60 : num) : skipStepSec;
      if (audio && audio.src) {
        audio.currentTime = Math.min(audio.duration || 99999, (audio.currentTime || 0) + secs);
        updateProgressUI();
        announce(secs + " Sekunden vor.");
      }
      return true;
    }
    if (cmd.includes("zeit") || cmd.includes("wie lange") || cmd.includes("wie weit")) {
      if (btnSpeakTime) btnSpeakTime.click();
      return true;
    }

    // 6. Lautstärke & Tempo
    if (cmd.includes("lautstärke") || cmd.includes("lautstaerke")) {
      const pct = parseDeNum(cmd);
      if (pct !== null) { applyVolume(pct, false); return true; }
    }
    if (cmd.includes("lauter")) { applyVolume(((audio ? audio.volume : 1) * 100) + 15, false); return true; }
    if (cmd.includes("leiser")) { applyVolume(((audio ? audio.volume : 1) * 100) - 15, false); return true; }
    if (cmd.includes("stumm") || cmd.includes("ton aus") || cmd.includes("ton an")) {
      if (btnMute) btnMute.click();
      return true;
    }
    if (cmd.includes("schneller") && speedSel) {
      speedSel.value = "1.25"; speedSel.dispatchEvent(new Event("change")); announce("Tempo schneller."); return true;
    }
    if (cmd.includes("langsamer") && speedSel) {
      speedSel.value = "0.85"; speedSel.dispatchEvent(new Event("change")); announce("Tempo langsamer."); return true;
    }
    if ((cmd.includes("normales tempo") || cmd.includes("normal")) && speedSel) {
      speedSel.value = "1"; speedSel.dispatchEvent(new Event("change")); announce("Normales Tempo."); return true;
    }

    // 7. Extras: Lesezeichen, Einschlaf-Timer, Offline, Katalog, Hilfe
    if (cmd.includes("lesezeichen")) { if (btnAddBookmark) btnAddBookmark.click(); return true; }
    if (cmd.includes("einschlaf") || cmd.includes("timer")) {
      if (cmd.includes("aus") || cmd.includes("stopp")) { clearSleepTimer(true); announce("Einschlaf-Timer ausgeschaltet."); return true; }
      const mins = parseDeNum(cmd) || 30;
      if (sleepSel) {
        const opts = [15, 30, 45, 60];
        const best = opts.reduce((a, b) => Math.abs(b - mins) < Math.abs(a - mins) ? b : a);
        sleepSel.value = String(best);
        sleepSel.dispatchEvent(new Event("change"));
      }
      return true;
    }
    if (cmd.includes("offline speichern")) { if (btnOfflineCurrent) btnOfflineCurrent.click(); return true; }
    if (cmd.includes("katalog aktualisieren") || cmd.includes("aktualisieren")) { loadCatalog(); return true; }
    if (cmd.includes("hilfe") || cmd.includes("was kannst du")) {
      announce("Du kannst sagen: Pause, Weiter, Nächste Folge, Spiele Staffel 3 Folge 1, Lauter, Leiser, Fehler melden mit Grund, Test-Modus an oder Einschlaf-Timer 30 Minuten.");
      return true;
    }

    announce("Sprachbefehl nicht verstanden: " + orig + ". Sag zum Beispiel Pause, Weiter, Spiele Staffel 3 Folge 1 oder Fehler melden.");
    return false;
  }

  function extractAfterWakeWord(transcript) {
    const low = String(transcript || "").toLowerCase().trim();
    const w = (voiceWakeWord || "lauju").toLowerCase().trim();
    const aliases = [w, "hey " + w, "hallo " + w, "ok " + w];
    if (w === "lauju") aliases.push("lauri", "hey lauri", "hallo lauri", "lau you", "laju", "laura");
    for (let i = 0; i < aliases.length; i++) {
      const idx = low.indexOf(aliases[i]);
      if (idx >= 0) {
        const after = transcript.slice(idx + aliases[i].length).replace(/^[\s,.:!?-]+/, "").trim();
        if (after.length >= 2) return after;
      }
    }
    return null;
  }

  let wakeArmedUntil = 0;
  let earconCtx = null;
  let isCurrentlyListeningCue = false;

  function playVoiceCue(kind) {
    // Clear, pleasant Alexa-like earcons (start = rising chime, stop = gentle falling chime)
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!earconCtx) earconCtx = new AC();
      if (earconCtx.state === "suspended") earconCtx.resume().catch(() => {});
      const now = earconCtx.currentTime;
      const notes = kind === "start" ? [523.25, 783.99] : [659.25, 440.0];
      notes.forEach((freq, idx) => {
        const osc = earconCtx.createOscillator();
        const gain = earconCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.22, now + idx * 0.085 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.14);
        osc.connect(gain);
        gain.connect(earconCtx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.15);
      });
    } catch (_) {}
  }

  window.laujuNativeSpeechState = function (active, isSingle) {
    if (active && !isCurrentlyListeningCue) {
      isCurrentlyListeningCue = true;
      playVoiceCue("start");
    } else if (!active && isCurrentlyListeningCue) {
      isCurrentlyListeningCue = false;
      playVoiceCue("stop");
    }
  };

  function hasOnlyWakeWord(transcript) {
    const low = String(transcript || "").toLowerCase().trim().replace(/[.!?,]+$/g, "");
    const w = (voiceWakeWord || "lauju").toLowerCase().trim();
    const aliases = [w, "hey " + w, "hallo " + w, "ok " + w];
    if (w === "lauju") aliases.push("lauri", "hey lauri", "hallo lauri", "lau you", "laju", "laura");
    return aliases.includes(low);
  }

  function hasNativeSpeech() {
    return Boolean(window.LaujuNative && typeof window.LaujuNative.startWakeListening === "function");
  }

  window.laujuNativeSpeechStatus = function (msg) {
    if (msg) setVoiceStatus(String(msg));
  };

  window.laujuNativeSpeechResult = function (transcript, isFinal, isSingle) {
    const txt = String(transcript || "").trim();
    if (!txt) return;
    if (isSingle) {
      const cmd = extractAfterWakeWord(txt) || txt;
      setVoiceStatus("Befehl erkannt: " + cmd);
      handleVoiceCommand(cmd);
      return;
    }
    // Hands-free wake mode!
    const cmd = extractAfterWakeWord(txt);
    if (cmd && isFinal) {
      wakeArmedUntil = 0;
      playVoiceCue("start");
      setVoiceStatus("Befehl erkannt: " + cmd);
      handleVoiceCommand(cmd);
      setTimeout(() => playVoiceCue("stop"), 280);
      return;
    }
    if (isFinal && wakeArmedUntil > Date.now()) {
      wakeArmedUntil = 0;
      setVoiceStatus("Befehl erkannt: " + txt);
      handleVoiceCommand(txt);
      playVoiceCue("stop");
      return;
    }
    if (hasOnlyWakeWord(txt)) {
      wakeArmedUntil = Date.now() + 7000;
      if (audio && !audio.paused) {
        try { audio.pause(); } catch (_) {}
      }
      playVoiceCue("start");
      setVoiceStatus("Aktivierungswort gehört – ich höre deinen Befehl …");
      announce("Ja? Ich höre zu.");
      setTimeout(() => {
        if (wakeArmedUntil > 0 && wakeArmedUntil <= Date.now() + 100) {
          wakeArmedUntil = 0;
          playVoiceCue("stop");
        }
      }, 7200);
    }
  };

  function stopWakeListener() {
    if (wakeRestartTimer) { clearTimeout(wakeRestartTimer); wakeRestartTimer = null; }
    if (hasNativeSpeech()) {
      try { window.LaujuNative.stopWakeListening(); } catch (_) {}
    }
    if (wakeRec) {
      try { wakeRec.onend = null; wakeRec.stop(); } catch (_) {}
      wakeRec = null;
    }
  }

  function startWakeListener() {
    stopWakeListener();
    if (!voiceWakeEnabled) return;
    if (hasNativeSpeech()) {
      setVoiceStatus("Hört aktiv ohne Knopf auf „" + voiceWakeWord + "“ …");
      try { window.LaujuNative.startWakeListening(); } catch (_) {}
      return;
    }
    if (!SpeechRecCtor) {
      setVoiceStatus("Spracherkennung wird auf diesem Gerät nicht unterstützt.");
      announce("Spracherkennung wird in dieser Umgebung leider nicht unterstützt.");
      return;
    }
    if (window.LaujuNative && typeof window.LaujuNative.requestMicPermission === "function") {
      try { window.LaujuNative.requestMicPermission(); } catch (_) {}
    }
    try {
      wakeRec = new SpeechRecCtor();
      wakeRec.lang = "de-DE";
      wakeRec.continuous = true;
      wakeRec.interimResults = true;
      wakeRec.onstart = () => setVoiceStatus("Hört aktiv ohne Knopf auf „" + voiceWakeWord + "“ …");
      wakeRec.onresult = (ev) => {
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const isFin = Boolean(ev.results[i].isFinal);
          const txt = (ev.results[i][0] && ev.results[i][0].transcript) || "";
          window.laujuNativeSpeechResult(txt, isFin, false);
        }
      };
      wakeRec.onerror = (ev) => {
        if (ev && (ev.error === "not-allowed" || ev.error === "service-not-allowed")) {
          voiceWakeEnabled = false;
          try { localStorage.setItem("lh_voice_wake", "0"); } catch (_) {}
          syncVoiceButtons();
          setVoiceStatus("Mikrofon-Berechtigung fehlt – Sprachbedienung ausgeschaltet.");
        }
      };
      wakeRec.onend = () => {
        if (voiceWakeEnabled) {
          wakeRestartTimer = setTimeout(startWakeListener, 400);
        }
      };
      wakeRec.start();
    } catch (_) {
      setVoiceStatus("Sprachbedienung konnte nicht gestartet werden.");
    }
  }

  function syncVoiceButtons() {
    if (btnVoiceWakeToggle) {
      btnVoiceWakeToggle.setAttribute("aria-pressed", String(voiceWakeEnabled));
      btnVoiceWakeToggle.textContent = "Sprachbedienung (Aktivierungswort „" + voiceWakeWord + "“): " + (voiceWakeEnabled ? "An" : "Aus");
    }
    if (!voiceWakeEnabled) setVoiceStatus("Aktivierungswort-Zuhören ist ausgeschaltet. Du kannst jederzeit oben auf „Sprachbefehl“ tippen.");
  }

  if (btnVoiceWakeToggle) {
    btnVoiceWakeToggle.addEventListener("click", () => {
      voiceWakeEnabled = !voiceWakeEnabled;
      try { localStorage.setItem("lh_voice_wake", voiceWakeEnabled ? "1" : "0"); } catch (_) {}
      syncVoiceButtons();
      if (voiceWakeEnabled) {
        startWakeListener();
        announce("Sprachbedienung aktiviert. Sag einfach " + voiceWakeWord + " und deinen Befehl – ganz ohne Knopf.");
      } else {
        stopWakeListener();
        announce("Sprachbedienung mit Aktivierungswort ausgeschaltet.");
      }
    });
  }
  if (btnVoiceWakeSave && voiceWakeInput) {
    btnVoiceWakeSave.addEventListener("click", () => {
      const val = voiceWakeInput.value.trim().toLowerCase();
      if (!val || val.length < 2) { announce("Bitte ein Wort mit mindestens 2 Buchstaben eingeben."); return; }
      voiceWakeWord = val;
      try { localStorage.setItem("lh_voice_word", voiceWakeWord); } catch (_) {}
      syncVoiceButtons();
      if (voiceWakeEnabled) startWakeListener();
      announce("Aktivierungswort gespeichert: " + voiceWakeWord);
    });
  }
  function triggerSingleVoiceCommand() {
    if (hasNativeSpeech()) {
      const wasPlaying = Boolean(audio && !audio.paused);
      if (wasPlaying) { try { audio.pause(); } catch (_) {} }
      playVoiceCue("start");
      isCurrentlyListeningCue = true;
      announce("Ich höre zu – sprich jetzt deinen Befehl.");
      try { window.LaujuNative.startSingleVoiceCommand(); } catch (_) {}
      return;
    }
    if (!SpeechRecCtor) {
      announce("Spracherkennung wird auf diesem Gerät leider nicht unterstützt.");
      return;
    }
    if (window.LaujuNative && typeof window.LaujuNative.requestMicPermission === "function") {
      try { window.LaujuNative.requestMicPermission(); } catch (_) {}
    }
    const wasPlaying = Boolean(audio && !audio.paused);
    if (wasPlaying) { try { audio.pause(); } catch (_) {} }
    stopWakeListener();
    if (onceRec) { try { onceRec.stop(); } catch (_) {} }
    onceRec = new SpeechRecCtor();
    onceRec.lang = "de-DE";
    onceRec.continuous = false;
    onceRec.interimResults = false;
    onceRec.onstart = () => playVoiceCue("start");
    onceRec.onend = () => {
      playVoiceCue("stop");
      if (voiceWakeEnabled) wakeRestartTimer = setTimeout(startWakeListener, 500);
    };
  }

  // Swipe gesture (2-finger swipe up anywhere OR upward swipe from bottom edge) to trigger voice command!
  let vSwipeStartY = 0;
  let vSwipeStartX = 0;
  let vSwipeFingers = 0;
  let vSwipeFromBottom = false;
  document.addEventListener("touchstart", (ev) => {
    if (!ev.touches || !ev.touches.length) return;
    vSwipeFingers = ev.touches.length;
    vSwipeStartY = ev.touches[0].clientY;
    vSwipeStartX = ev.touches[0].clientX;
    vSwipeFromBottom = vSwipeStartY >= (window.innerHeight - 90);
  }, { passive: true });
  document.addEventListener("touchend", (ev) => {
    if (!ev.changedTouches || !ev.changedTouches.length) return;
    const dy = vSwipeStartY - ev.changedTouches[0].clientY;
    const dx = Math.abs(vSwipeStartX - ev.changedTouches[0].clientX);
    if (dy >= 75 && dy > dx * 1.4 && (vSwipeFingers >= 2 || vSwipeFromBottom)) {
      triggerSingleVoiceCommand();
    }
  }, { passive: true });

  if (btnVoiceOnce) {
    btnVoiceOnce.addEventListener("click", () => {
      if (hasNativeSpeech()) {
        triggerSingleVoiceCommand();
        return;
      }
      if (!SpeechRecCtor) {
        announce("Spracherkennung wird auf diesem Gerät leider nicht unterstützt.");
        return;
      }
      if (window.LaujuNative && typeof window.LaujuNative.requestMicPermission === "function") {
        try { window.LaujuNative.requestMicPermission(); } catch (_) {}
      }
      const wasPlaying = Boolean(audio && !audio.paused);
      if (wasPlaying) { try { audio.pause(); } catch (_) {} }
      stopWakeListener();
      if (onceRec) { try { onceRec.stop(); } catch (_) {} }
      onceRec = new SpeechRecCtor();
      onceRec.lang = "de-DE";
      onceRec.continuous = false;
      onceRec.interimResults = false;
      onceRec.onstart = () => playVoiceCue("start");
      btnVoiceOnce.textContent = "Höre zu…";
      announce("Sprich jetzt deinen Befehl.");
      let handled = false;
      onceRec.onresult = (ev) => {
        const txt = (ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || "";
        const stripped = extractAfterWakeWord(txt) || txt;
        handled = handleVoiceCommand(stripped);
      };
      onceRec.onerror = () => {
        announce("Sprachbefehl abgebrochen oder nicht verstanden.");
      };
      onceRec.onend = () => {
        btnVoiceOnce.textContent = "Sprachbefehl";
        if (wasPlaying && !handled && audio && userWantsPlay) {
          audio.play().catch(() => {});
        }
        if (voiceWakeEnabled) startWakeListener();
      };
      try { onceRec.start(); } catch (_) { btnVoiceOnce.textContent = "Sprachbefehl"; }
    });
  }
  syncVoiceButtons();
  if (voiceWakeEnabled) startWakeListener();

  const refBtn = document.getElementById("btn-refresh");
  if (refBtn) refBtn.addEventListener("click", loadCatalog);

  // Live-Auto-Update: prüft im WLAN alle 45s (bei mobilen Daten sparsam alle 5 Min. und nie im Hintergrund),
  // ob eine neuere Audio-Variante live ist, lädt sie sofort nach und spielt nahtlos an exakt derselben Stelle weiter!
  let _liveAudioSig = "";
  let _liveAudioBase = "";
  let _liveSwapping = false;
  let _lastLiveCheckAt = 0;

  async function _checkLiveEpisodeUpdate(force) {
    if (!audio || !audio.src || _liveSwapping) return;
    if (document.hidden && !force) return;
    const minGap = isDataSaverActive() ? 300000 : 42000;
    if (!force && (Date.now() - _lastLiveCheckAt) < minGap) return;
    if (audio.src.startsWith("blob:") || audio.src.startsWith("data:") || audio.src.startsWith("file:")) return;
    const baseUrl = audio.src.split("?")[0];
    if (!baseUrl.endsWith(".mp3") && !baseUrl.endsWith(".ogg")) return;
    _lastLiveCheckAt = Date.now();
    try {
      const resp = await fetch(baseUrl + "?chk=" + Date.now(), { method: "HEAD", cache: "no-store" });
      if (!resp.ok) return;
      const sig = (resp.headers.get("etag") || "") + "|" + (resp.headers.get("last-modified") || "") + "|" + (resp.headers.get("content-length") || "");
      if (!sig || sig === "||") return;
      if (_liveAudioBase !== baseUrl) {
        _liveAudioBase = baseUrl;
        _liveAudioSig = sig;
        return;
      }
      if (_liveAudioSig && sig !== _liveAudioSig) {
        _liveSwapping = true;
        _liveAudioSig = sig;
        const resumeAt = audio.currentTime || 0;
        const wasPlaying = !audio.paused && !audio.ended;
        if (typeof announce === "function") {
          announce("Neue überarbeitete Version dieser Folge geladen – spiele an derselben Stelle weiter!");
        }
        audio.src = baseUrl + "?v=" + Date.now();
        audio.load();
        audio.addEventListener("loadedmetadata", () => {
          try {
            const safePos = Math.min(resumeAt, Math.max(0, (audio.duration || resumeAt) - 1));
            if (safePos > 0.5) audio.currentTime = safePos;
          } catch (_) {}
          if (wasPlaying) audio.play().catch(() => {});
          _liveSwapping = false;
        }, { once: true });
        setTimeout(() => { _liveSwapping = false; }, 8000);
      }
    } catch (_) {}
  }

  if (audio) {
    audio.addEventListener("loadedmetadata", () => {
      const b = (audio.src || "").split("?")[0];
      if (b && b !== _liveAudioBase && (b.endsWith(".mp3") || b.endsWith(".ogg"))) {
        _liveAudioBase = "";
        _liveAudioSig = "";
        _checkLiveEpisodeUpdate(true);
      }
    });
    setInterval(() => _checkLiveEpisodeUpdate(false), 45000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) _checkLiveEpisodeUpdate(false);
    });
  }

  refreshOfflineList().then(() => loadCatalog());
  if (typeof checkAppUpdate === "function") checkAppUpdate(false);
})();
