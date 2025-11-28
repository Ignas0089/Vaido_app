from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:5173")

    # Wait for the h1 element using get_by_role
    try:
        page.wait_for_load_state("networkidle")
        # Try finding by role which is more robust
        heading = page.get_by_role("heading", name="B2B Proposal Generator")
        heading.wait_for(timeout=10000)
    except Exception as e:
        print(f"Error finding heading: {e}")
        page.screenshot(path="verification/debug_fail_v3.png")
        raise

    # Fill out form
    page.fill("input[name=sales_name]", "Jules Agent")
    page.fill("input[name=sales_email]", "jules@example.com")

    # Take screenshot of Step 1
    page.screenshot(path="verification/step1_input.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
