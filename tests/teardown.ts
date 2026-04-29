import { test as teardown } from '@playwright/test';

/**
 * Global teardown to run after all tests
 */
export default teardown(async ({}, testInfo) => {
  console.log(`Finished: ${testInfo.title}`);
});