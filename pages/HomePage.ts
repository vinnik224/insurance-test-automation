import { BasePage } from './BasePage';

/**
 * Home Page Object
 */
export class HomePage extends BasePage {
  readonly selectors = {
    heroSection: '.hero',
    navigationMenu: 'nav.main-menu',
    searchBox: 'input[type="search"]',
    contactButton: 'button:has-text("Contact")',
  };

  async navigate() {
    await this.navigateTo('/');
  }

  async isHeroVisible(): Promise<boolean> {
    return await this.page.isVisible(this.selectors.heroSection);
  }

  async search(query: string) {
    await this.fill(this.selectors.searchBox, query);
    await this.page.keyboard.press('Enter');
  }
}