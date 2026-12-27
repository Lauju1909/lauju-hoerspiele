const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { CURRENT_APP_VERSION, isNewer } = require("./www/updater.js");

assert.ok(/^\d+\.\d+\.\d+$/.test(CURRENT_APP_VERSION), "Valid semver version");
assert.strictEqual(isNewer("1.0.1", "1.0.0"), true);
assert.strictEqual(isNewer("1.0.0", "1.0.0"), false);

const html = fs.readFileSync(path.join(__dirname, "www", "index.html"), "utf-8");
assert.ok(html.includes("Laujus Hörspiele") || html.includes("Lauju Hörspiele"), "App title present");
assert.ok(html.includes("Technik-Test"), "Test notice present in HTML");
assert.ok(html.includes("sticky-mini-player"), "Blind-friendly sticky quick bar present");
assert.ok(html.includes("profile-select"), "Multi-profile selector present");

const appJs = fs.readFileSync(path.join(__dirname, "www", "app.js"), "utf-8");
for (let i = 1; i <= 5; i++) {
  assert.ok(appJs.includes(`sternenarche-astraea-s01e0${i}`), `Episode ${i} embedded`);
}

console.log("ALL_5_EPISODE_ANDROID_APP_TESTS_PASSED");
