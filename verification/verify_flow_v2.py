from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:5173")

    # Wait for the title with increased timeout and specific text
    try:
        page.wait_for_selector("h1", timeout=10000)
    except:
        print("Timeout waiting for h1. Dumping content:")
        print(page.content())
        page.screenshot(path="verification/debug_fail.png")
        raise

    # Fill out form
    page.fill("input[name=sales_name]", "Jules Agent")
    page.fill("input[name=sales_email]", "jules@example.com")

    # Take screenshot of Step 1
    page.screenshot(path="verification/step1_input.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
