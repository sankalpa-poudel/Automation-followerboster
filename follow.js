const { chromium } = require('playwright');

(async () => {
  // Use a project-local Chrome profile so the script can launch cleanly.
  const userDataDir = `${process.cwd()}/.chrome-profile`;

  const browser = await chromium.launchPersistentContext(userDataDir, {
    headless: false,
    channel: 'chrome',
    args: ['--no-sandbox']
  });

  const page = await browser.newPage();

  try {
    // Get URL from command-line (no email/password needed!)
    const targetUrl = process.argv[2] || 'https://www.facebook.com/zuck/followers';
    if (!process.argv[2]) console.log('Usage: node follow.js <facebook_url>');
    await page.goto(targetUrl);
    console.log("🚀 Navigated to target. Starting safe loop...");

    // Loop for 2 followers
    for (let i = 0; i < 2; i++) {
      await page.waitForTimeout(2000); // Wait for page to settle

      // Find the Follow button
      const followButton = page.getByRole('button', { name: /follow/i }).first();

      if (await followButton.isVisible()) {
        await followButton.click();
        console.log(`✅ Followed person #${i + 1}`);
        
        // 2. THE 10 MINUTE WAIT (600,000 milliseconds)
        if (i === 0) {
          console.log("⏳ Sleeping for 10 minutes to stay under the radar...");
          await page.waitForTimeout(600000); 
        }
      } else {
        console.log("⚠️ Button not found. Scrolling to find more...");
        await page.mouse.wheel(0, 500);
        i--; // Retry this loop turn
      }
    }

    console.log("🏁 Batch complete! Run the script again in an hour.");

  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await browser.close();
  }
})();