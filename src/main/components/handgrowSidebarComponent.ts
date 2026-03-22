import { Page, Locator } from '@playwright/test';
import { BasePage } from '../pages/basePage';
import { HandgrowSidebarLocators } from '../locators/handgrowSidebarLocators';

export class HandgrowSidebarComponent extends BasePage {
  readonly dashboardLink: Locator;
  readonly feedLink: Locator;
  readonly purchasesLink: Locator;
  readonly membersLink: Locator;
  readonly messagesLink: Locator;
  readonly reportsLink: Locator;
  readonly ordersLink: Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardLink = page.locator(HandgrowSidebarLocators.dashboardLink);
    this.feedLink = page.locator(HandgrowSidebarLocators.feedLink);
    this.purchasesLink = page.locator(HandgrowSidebarLocators.purchasesLink);
    this.membersLink = page.locator(HandgrowSidebarLocators.membersLink);
    this.messagesLink = page.locator(HandgrowSidebarLocators.messagesLink);
    this.reportsLink = page.locator(HandgrowSidebarLocators.reportsLink);
    this.ordersLink = page.locator(HandgrowSidebarLocators.ordersLink);
  }

  async goToDashboard() {
    await this.dashboardLink.click();
  }

  async goToFeed() {
    await this.feedLink.click();
  }

  async goToPurchases() {
    await this.purchasesLink.click();
  }

  async goToMembers() {
    await this.membersLink.click();
  }

  async goToMessages() {
    await this.messagesLink.click();
  }

  async goToReports() {
    await this.reportsLink.click();
  }

  async goToOrders() {
    await this.ordersLink.click();
  }
}
