import { Page, Locator } from "@playwright/test";
import { BasePage } from "./basePage";
import { HandgrowLoginLocators } from "../locators/handgrowLoginLocators";

export class HandgrowLoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly cooperativeRoleCard: Locator;
  readonly companyRoleCard: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator(HandgrowLoginLocators.emailInput);
    this.passwordInput = page.locator(HandgrowLoginLocators.passwordInput);
    this.loginButton = page.locator(HandgrowLoginLocators.loginButton);
    this.rememberMeCheckbox = page.locator(
      HandgrowLoginLocators.rememberMeCheckbox,
    );
    this.cooperativeRoleCard = page.locator(
      HandgrowLoginLocators.cooperativeRoleCard,
    );
    this.companyRoleCard = page.locator(HandgrowLoginLocators.companyRoleCard);
  }

  async goto() {
    await this.navigateTo(process.env.BASE_URL || "http://localhost:3000");
  }

  async selectRole(role: "cooperative" | "company") {
    if (role === "cooperative") {
      await this.cooperativeRoleCard.click();
    } else {
      await this.companyRoleCard.click();
    }
  }

  async login(email: string, password: string, remember: boolean = false) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    if (remember) {
      await this.rememberMeCheckbox.check();
    }
    await this.loginButton.click();
  }
}
