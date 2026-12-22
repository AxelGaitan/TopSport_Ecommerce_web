"""Browser regression for the independent, checkout-safe portfolio demo."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parent

def main():
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT / "demo")))
    Thread(target=server.serve_forever, daemon=True).start()
    evidence = ROOT / "evidence"
    evidence.mkdir(exist_ok=True)
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page(viewport={"width": 1440, "height": 960})
            errors, writes = [], []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("request", lambda r: writes.append(r.url) if r.method not in ("GET", "HEAD") else None)
            page.goto(f"http://127.0.0.1:{server.server_port}/")
            expect(page.locator(".product")).to_have_count(6)
            page.screenshot(path=str(evidence / "desktop.png"), full_page=True)
            page.locator("#support").select_option("High")
            expect(page.locator(".product")).to_have_count(2)
            page.get_by_role("button", name="Show back view of Pulse training top").click()
            expect(page.locator('[data-product="pulse"] svg')).to_have_attribute("aria-label", "Back illustration of Pulse training top in Carbon")
            page.get_by_role("button", name="Show front view of Pulse training top").click()
            expect(page.locator('[data-product="pulse"] svg')).to_have_attribute("aria-label", "Front illustration of Pulse training top in Carbon")
            page.locator("#reset").click()
            expect(page.locator("#support")).to_have_value("")
            page.locator("#category").select_option("Studio")
            expect(page.locator(".product")).to_have_count(3)
            page.locator("#sort").select_option("low")
            expect(page.locator(".product").first).to_have_attribute("data-product", "form")
            page.locator("#search").fill("unavailable")
            expect(page.locator(".product")).to_have_count(0)
            page.locator("#reset").click()
            expect(page.locator(".product")).to_have_count(6)
            page.locator("#size-pulse").select_option("M")
            page.get_by_role("button", name="Add Pulse training top to bag").click()
            page.locator("#size-pulse").select_option("L")
            page.get_by_role("button", name="Add Pulse training top to bag").click()
            expect(page.locator("#cart-count")).to_have_text("2")
            page.locator("#cart-open").click()
            expect(page.locator(".bag-item")).to_have_count(2)
            expect(page.locator("#subtotal")).to_have_text("$84.00")
            page.get_by_role("button", name="Increase Pulse training top size M").click()
            expect(page.locator("#subtotal")).to_have_text("$126.00")
            page.get_by_role("button", name="Decrease Pulse training top size M").click()
            page.get_by_role("button", name="Remove Pulse training top size L").click()
            expect(page.locator("#subtotal")).to_have_text("$42.00")
            page.reload()
            expect(page.locator("#cart-count")).to_have_text("1")
            page.locator("#cart-open").click()
            expect(page.locator("#subtotal")).to_have_text("$42.00")
            page.screenshot(path=str(evidence / "bag.png"))
            page.locator("#checkout").click()
            expect(page.locator("#confirmation")).to_contain_text("Demo order confirmed: 1 item(s), $42.00")
            expect(page.locator("#checkout")).to_be_disabled()
            expect(page.locator("#cart-count")).to_have_text("0")
            page.locator("#continue").click()
            for width in (768, 390):
                page.set_viewport_size({"width": width, "height": 844})
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Overflow at {width}px"
            page.screenshot(path=str(evidence / "mobile.png"), full_page=True)
            assert not errors, errors
            assert not writes, writes
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__ == "__main__":
    main()
