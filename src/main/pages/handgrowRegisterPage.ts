import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';
import { HandgrowRegisterLocators } from '../locators/handgrowRegisterLocators';

export class HandgrowRegisterPage extends BasePage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly provinceSelect: Locator;
  readonly communeSelect: Locator;
  readonly produceSelect: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator(HandgrowRegisterLocators.nameInput);
    this.emailInput = page.locator(HandgrowRegisterLocators.emailInput);
    this.phoneInput = page.locator(HandgrowRegisterLocators.phoneInput);
    this.provinceSelect = page.locator(HandgrowRegisterLocators.provinceSelect);
    this.communeSelect = page.locator(HandgrowRegisterLocators.communeSelect);
    this.produceSelect = page.locator(HandgrowRegisterLocators.produceSelect);
    this.passwordInput = page.locator(HandgrowRegisterLocators.passwordInput);
    this.confirmPasswordInput = page.locator(HandgrowRegisterLocators.confirmPasswordInput);
    this.registerButton = page.locator(HandgrowRegisterLocators.registerButton);
  }

  async goto() {
    const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
    await this.navigateTo(`${baseUrl}register/coop`);
  }

  async register(name: string, email: string, phone: string, province: string, commune: string, produce: string, pass: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.phoneInput.fill(phone);
    if (province) await this.provinceSelect.selectOption({ label: province });
    if (commune) await this.communeSelect.selectOption({ label: commune });
    if (produce) await this.produceSelect.selectOption({ label: produce });
    await this.passwordInput.fill(pass);
    await this.confirmPasswordInput.fill(pass);
    await this.registerButton.click();
  }
}
