from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:5173")

    # Wait for the title
    page.wait_for_selector("h1")

    # Fill out form
    page.fill("input[name=sales_name]", "Jules Agent")
    page.fill("input[name=sales_email]", "jules@example.com")
    page.fill("input[name=client_company]", "Acme Corp")
    page.fill("input[name=client_contact]", "Road Runner")
    page.fill("input[name=client_email]", "beepbeep@acme.com")
    page.fill("textarea[name=product_urls]", "https://example.com\nhttps://example.org")

    # Take screenshot of Step 1
    page.screenshot(path="verification/step1_input.png")

    # Click Scrape
    page.click("button:has-text(\"Next: Review Products\")")

    # Wait for Step 2
    page.wait_for_selector("text=Review & Edit Proposal")

    # Take screenshot of Step 2
    page.screenshot(path="verification/step2_review.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
