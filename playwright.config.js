const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  retries: 1,
  reporter: [['html']],   // <-- ensures HTML report is generated
  use: {
    headless: true,
  },
});
