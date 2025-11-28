from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    # Listen for console logs and errors
    page.on("console", lambda msg: print(f"CONSOLE: {msg.text}"))
    page.on("pageerror", lambda err: print(f"PAGE ERROR: {err}"))

    page.goto("http://localhost:5173")

    try:
        page.wait_for_selector("h1", timeout=5000)
    except:
        print("Timeout waiting for h1")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
