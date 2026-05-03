const { chromium } = require('playwright');

(async () => {
  const userDataDir = '/home/san/.config/google-chrome/Default';
  const browser = await chromium.launchPersistentContext(userDataDir, {
    headless: false,
    channel: 'chrome',
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();

  try {
    const profileUrl = 'https://www.facebook.com/profile.php?id=61580128345831';
    console.log(`🚀 Boosting: ${profileUrl}`);
    await page.goto(profileUrl);
    await page.waitForTimeout(5000);

    await page.mouse.wheel(0, 600);
    const likeBtn = page.getByRole('button', { name: /like/i }).first();
    if (await likeBtn.isVisible()) {
      await likeBtn.click();
      console.log("👍 Engagement action complete!");
    }

    await page.waitForTimeout(10000); 
  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await browser.close();
  }
})();
