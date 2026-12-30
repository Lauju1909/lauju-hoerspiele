const CURRENT_APP_VERSION = "1.3.30";
const RELEASE_API_URL = "https://api.github.com/repos/Lauju1909/lauju-hoerspiele/releases/latest";

function parseVer(v) {
  return String(v || "0.0.0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
}
function isNewer(remote, local) {
  const r = parseVer(remote), l = parseVer(local);
  for (let i = 0; i < 3; i++) {
    if ((r[i] || 0) > (l[i] || 0)) return true;
    if ((r[i] || 0) < (l[i] || 0)) return false;
  }
  return false;
}

async function checkAppUpdate(manual) {
  const lbl = document.getElementById("app-version-label");
  const statusEl = document.getElementById("live-status");
  if (lbl) lbl.textContent = "App-Version: v" + CURRENT_APP_VERSION + " (Lauju Hörspiele · Alle 5 Folgen · Technik-Test)";
  if (manual && statusEl) statusEl.textContent = "Suche nach App-Updates...";
  try {
    const res = await fetch(RELEASE_API_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const tag = String(data.tag_name || "").replace(/^v/i, "");
    if (tag && isNewer(tag, CURRENT_APP_VERSION)) {
      const banner = document.getElementById("update-banner");
      const txt = document.getElementById("update-text");
      const lnk = document.getElementById("update-link");
      const isAndroid = /Android/i.test(navigator.userAgent || "");
      const assets = Array.isArray(data.assets) ? data.assets : [];
      const wanted = assets.find((a) => String(a.name || "").toLowerCase().endsWith(isAndroid ? ".apk" : ".exe"));
      if (banner && txt && lnk) {
        txt.textContent = "Neue Version v" + tag + " verfügbar (installiert: v" + CURRENT_APP_VERSION + "). Auch automatisch über F-Droid / Neo Store!";
        lnk.href = (wanted && wanted.browser_download_url) || data.html_url || "https://github.com/Lauju1909/lauju-hoerspiele/releases";
        lnk.textContent = isAndroid ? "Android-Update (APK) laden" : "Windows-Update (EXE) laden";
        banner.hidden = false;
      }
      if (manual && statusEl) statusEl.textContent = "Neue App-Version v" + tag + " gefunden!";
    } else if (manual && statusEl) {
      statusEl.textContent = "Du nutzt bereits die neueste Version (v" + CURRENT_APP_VERSION + ").";
    }
  } catch (_) {
    if (manual && statusEl) statusEl.textContent = "Update-Prüfung gerade nicht erreichbar (offline).";
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn-check-update");
    if (btn) btn.addEventListener("click", () => checkAppUpdate(true));
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CURRENT_APP_VERSION, parseVer, isNewer };
}
