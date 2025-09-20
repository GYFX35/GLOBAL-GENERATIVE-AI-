from playwright.sync_api import sync_playwright, expect

def run_verification():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the homepage
        page.goto("http://localhost:4173")

        # Click on the text generator link
        text_generator_link = page.get_by_role("link", name="Text Generation")
        text_generator_link.click()

        # Expect the text generator page to be loaded
        heading = page.get_by_role("heading", name="Text Generation Utility")
        expect(heading).to_be_visible()

        # Click the generate button
        generate_button = page.get_by_role("button", name="Generate Text")
        generate_button.click()

        # Expect to see the generated text
        generated_text = page.locator("p")
        expect(generated_text).not_to_be_empty()

        # Take a screenshot
        page.screenshot(path="jules-scratch/verification/text_generator_page_with_text.png")

        browser.close()

if __name__ == "__main__":
    run_verification()
