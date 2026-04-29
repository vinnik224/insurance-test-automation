import { Page } from '@playwright/test';

/**
 * Base Page Object class with common functionality
 */
export class BasePage {
  constructor(protected page: Page) {}

  async navigateTo(path: string = '') {
    const baseURL = process.env.BASE_URL || 'https://example.com';
    await this.page.goto(`${baseURL}${path}`);
  }

  async waitForSelector(selector: string) {
    await this.page.waitForSelector(selector);
  }

  async click(selector: string) {
    await this.page.click(selector);
  }

  async fill(selector: string, value: string) {
    await this.page.fill(selector, value);
  }

  async getText(selector: string): Promise<string> {
    return await this.page.textContent(selector) || '';
  }
}