from pathlib import Path
from app_version import APP_NAME, CATALOG_URL, GITHUB_REPO, __version__
from main import get_web_dir, is_newer_version, parse_semver


def test_version_helpers():
    assert parse_semver("v1.2.3") == (1, 2, 3)
    assert is_newer_version("1.0.1", "1.0.0") is True
    assert is_newer_version("1.0.0", "1.0.0") is False
    assert is_newer_version("0.9.5", "1.0.0") is False


def test_web_assets_and_test_notice():
    w = get_web_dir()
    idx = w / "index.html"
    assert idx.exists()
    html = idx.read_text(encoding="utf-8")
    assert "Laujus Hörspiele" in html or "Lauju Hörspiele" in html
    assert "Technik-Test" in html
    assert "sticky-mini-player" in html
    assert "profile-select" in html
    assert APP_NAME == "Lauju Hörspiele"
    assert "lauju-hoerspiele" in GITHUB_REPO
    assert CATALOG_URL.startswith("https://")
