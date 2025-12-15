// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 30 * 1000, //30 sec is globle timeout
  expect: {
    timeout: 15000 // 5sec is assertion timeout
  },

  reporter: 'html',
  use: {

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    browserName: 'chromium',
    headless: false
  },


});
module.exports = config

