const CURRENT_APP_VERSION = "1.0.0";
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

async function checkAppUpdate() {
  const lbl = document.getElementById("app-version-label");
  if (lbl) lbl.textContent = "App-Version: v" + CURRENT_APP_VERSION + " (Lauju Hörspiele · Technik-Test)";
  try {
    const res = await fetch(RELEASE_API_URL, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    const tag = String(data.tag_name || "").replace(/^v/i, "");
    if (tag && isNewer(tag, CURRENT_APP_VERSION)) {
      const banner = document.getElementById("update-banner");
      const txt = document.getElementById("update-text");
      const lnk = document.getElementById("update-link");
      if (banner && txt && lnk) {
        txt.textContent = "Version v" + tag + " ist verfügbar (aktuell installiert: v" + CURRENT_APP_VERSION + ").";
        lnk.href = data.html_url || "https://github.com/Lauju1909/lauju-hoerspiele/releases";
        banner.hidden = false;
      }
    }
  } catch (_) {}
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CURRENT_APP_VERSION, parseVer, isNewer };
}
