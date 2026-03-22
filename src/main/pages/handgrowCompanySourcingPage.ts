import { Page, Locator } from "@playwright/test";
import { BasePage } from "./basePage";
import { HandgrowCompanySourcingLocators } from "../locators/handgrowCompanySourcingLocators";

export class HandgrowCompanySourcingPage extends BasePage {
  readonly pageTitle: Locator;
  readonly pageSubtitle: Locator;
  readonly searchInput: Locator;
  readonly filterAllButton: Locator;
  readonly productCardList: Locator;
  readonly productCount: Locator;
  readonly createRequestButton: Locator;

  // Modal Locators
  readonly modalTitle: Locator;
  readonly modalSubtitle: Locator;
  readonly productNameInput: Locator;
  readonly quantityInput: Locator;
  readonly unitSelect: Locator;
  readonly expectedPriceInput: Locator;
  readonly deadlineInput: Locator;
  readonly requirementsTextarea: Locator;
  readonly submitButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator(HandgrowCompanySourcingLocators.pageTitle);
    this.pageSubtitle = page.locator(HandgrowCompanySourcingLocators.pageSubtitle);
    this.searchInput = page.locator(HandgrowCompanySourcingLocators.searchInput);
    this.filterAllButton = page.locator(HandgrowCompanySourcingLocators.filterAllButton);
    this.productCardList = page.locator(HandgrowCompanySourcingLocators.productCardList);
    this.productCount = page.locator(HandgrowCompanySourcingLocators.productCount);
    this.createRequestButton = page.locator(HandgrowCompanySourcingLocators.createRequestButton);

    this.modalTitle = page.locator(HandgrowCompanySourcingLocators.modalTitle);
    this.modalSubtitle = page.locator(HandgrowCompanySourcingLocators.modalSubtitle);
    this.productNameInput = page.locator(HandgrowCompanySourcingLocators.productNameInput);
    this.quantityInput = page.locator(HandgrowCompanySourcingLocators.quantityInput);
    this.unitSelect = page.locator(HandgrowCompanySourcingLocators.unitSelect);
    this.expectedPriceInput = page.locator(HandgrowCompanySourcingLocators.expectedPriceInput);
    this.deadlineInput = page.locator(HandgrowCompanySourcingLocators.deadlineInput);
    this.requirementsTextarea = page.locator(HandgrowCompanySourcingLocators.requirementsTextarea);
    this.submitButton = page.locator(HandgrowCompanySourcingLocators.submitButton);
    this.cancelButton = page.locator(HandgrowCompanySourcingLocators.cancelButton);
  }

  async goto() {
    await this.page.goto("company/sourcing");
  }

  async getProductCount() {
    return await this.productCardList.count();
  }

  async openCreateRequestModal() {
    await this.createRequestButton.click();
  }

  async fillPurchaseRequestForm(data: {
    productName: string;
    quantity: string;
    unit: "kg" | "tấn";
    expectedPrice: string;
    deadline: string;
    requirements?: string;
  }) {
    await this.productNameInput.fill(data.productName);
    await this.quantityInput.fill(data.quantity);
    await this.unitSelect.selectOption(data.unit);
    await this.expectedPriceInput.fill(data.expectedPrice);
    await this.deadlineInput.fill(data.deadline);
    
    if (data.requirements) {
      await this.requirementsTextarea.fill(data.requirements);
    }
  }

  async submitPurchaseRequest() {
    await this.submitButton.click();
  }
}
