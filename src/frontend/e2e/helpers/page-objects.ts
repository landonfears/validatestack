import { Page, Locator } from '@playwright/test';

/**
 * Page Object Models
 *
 * Encapsulates common UI interactions to make tests more maintainable.
 * Each page object represents a page or component in the application.
 */

/**
 * Base page class with common functionality
 */
export class BasePage {
  constructor(protected page: Page) {}

  /**
   * Navigate to a path
   */
  async goto(path: string = '/'): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * Wait for navigation to complete
   */
  async waitForNavigation(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get element by test id
   */
  getByTestId(testId: string): Locator {
    return this.page.locator(`[data-testid="${testId}"]`);
  }

  /**
   * Click element by test id
   */
  async clickByTestId(testId: string): Promise<void> {
    await this.getByTestId(testId).click();
  }

  /**
   * Fill input by test id
   */
  async fillByTestId(testId: string, value: string): Promise<void> {
    await this.getByTestId(testId).fill(value);
  }

  /**
   * Check if element is visible
   */
  async isVisibleByTestId(testId: string): Promise<boolean> {
    return await this.getByTestId(testId).isVisible();
  }
}

/**
 * Home page object
 */
export class HomePage extends BasePage {
  async goto(): Promise<void> {
    await super.goto('/');
  }

  async getTitle(): Promise<string | null> {
    return await this.page.locator('h1').first().textContent();
  }

  async navigateToModel(modelName: string): Promise<void> {
    await this.page.click(`a[href="/${modelName}"]`);
  }
}

/**
 * CRUD page object for model list/create/edit/delete operations
 */
export class CrudPage extends BasePage {
  constructor(page: Page, private modelName: string) {
    super(page);
  }

  async goto(): Promise<void> {
    await super.goto(`/${this.modelName}`);
  }

  /**
   * Click "New {Model}" button
   */
  async clickNewButton(): Promise<void> {
    await this.clickByTestId(`new-${this.modelName}-button`);
  }

  /**
   * Fill form field
   */
  async fillField(fieldName: string, value: string): Promise<void> {
    await this.fillByTestId(`${this.modelName}-${fieldName}-input`, value);
  }

  /**
   * Submit create/update form
   */
  async submitForm(): Promise<void> {
    await this.clickByTestId(`submit-${this.modelName}-button`);
  }

  /**
   * Click edit button for first item
   */
  async clickEditFirst(): Promise<void> {
    await this.clickByTestId(`edit-${this.modelName}-button-0`);
  }

  /**
   * Click delete button for first item
   */
  async clickDeleteFirst(): Promise<void> {
    await this.clickByTestId(`delete-${this.modelName}-button-0`);
  }

  /**
   * Get all list items
   */
  getListItems(): Locator {
    return this.getByTestId(`${this.modelName}-item`);
  }

  /**
   * Get item count
   */
  async getItemCount(): Promise<number> {
    return await this.getListItems().count();
  }

  /**
   * Check if item with text exists
   */
  async hasItemWithText(text: string): Promise<boolean> {
    return await this.page.locator(`text=${text}`).isVisible();
  }

  /**
   * Wait for item to appear
   */
  async waitForItem(text: string): Promise<void> {
    await this.page.waitForSelector(`text=${text}`, { timeout: 5000 });
  }

  /**
   * Wait for item to disappear
   */
  async waitForItemToDisappear(text: string): Promise<void> {
    await this.page.waitForSelector(`text=${text}`, { state: 'hidden', timeout: 5000 });
  }
}
