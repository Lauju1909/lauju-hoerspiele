const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { CURRENT_APP_VERSION, isNewer } = require("./www/updater.js");

assert.ok(/^\d+\.\d+\.\d+$/.test(CURRENT_APP_VERSION), "Valid semver version");
assert.strictEqual(isNewer("1.0.1", "1.0.0"), true);
assert.strictEqual(isNewer("1.0.0", "1.0.0"), false);
assert.strictEqual(isNewer("0.9.9", "1.0.0"), false);

const html = fs.readFileSync(path.join(__dirname, "www", "index.html"), "utf-8");
assert.ok(html.includes("Lauju Hörspiele"), "App title present");
assert.ok(html.includes("Technik-Test"), "Test notice present in HTML");

console.log("ALL_ANDROID_APP_TESTS_PASSED");
