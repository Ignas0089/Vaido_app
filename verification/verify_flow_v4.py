from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:5173")

    # Wait for the heading to become visible
    # We use a broad timeout and print the body if it fails
    try:
        page.wait_for_selector("h1", state="visible", timeout=30000)
    except Exception as e:
        print(f"Error waiting for h1: {e}")
        print("Page content:")
        print(page.content())
        page.screenshot(path="verification/debug_fail_v4.png")
        raise

    # Fill out form
    page.fill("input[name=sales_name]", "Jules Agent")
    page.fill("input[name=sales_email]", "jules@example.com")

    # Take screenshot of Step 1
    page.screenshot(path="verification/step1_input.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
