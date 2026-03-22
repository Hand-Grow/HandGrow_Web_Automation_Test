import { Page, Locator } from "@playwright/test";
import { BasePage } from "./basePage";
import { HandgrowCoopPostLocators } from "../locators/handgrowCoopPostLocators";

export class HandgrowCoopPostPage extends BasePage {
  readonly pageTitle: Locator;
  readonly marketplaceButton: Locator;
  
  // Filter buttons
  readonly filterAll: Locator;
  readonly filterAnnouncements: Locator;
  readonly filterCollections: Locator;
  
  // Post creation
  readonly whatsOnYourMindButton: Locator;
  readonly createPostButton: Locator;
  
  // Stats
  readonly totalPostsStat: Locator;
  readonly collectionsStat: Locator;
  readonly notificationsStat: Locator;
  
  // Sidebar
  readonly upcomingCollectionsTitle: Locator;
  readonly noUpcomingCollectionsText: Locator;

  // Create Post Modal
  readonly modalTitle: Locator;
  readonly closeModalButton: Locator;
  readonly typeAnnouncementButton: Locator;
  readonly typeCollectionButton: Locator;
  readonly titleInput: Locator;
  readonly contentTextarea: Locator;
  readonly addImageButton: Locator;
  readonly fileInput: Locator;
  readonly productSelect: Locator;
  readonly expectedDateInput: Locator;
  readonly cancelButton: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator(HandgrowCoopPostLocators.pageTitle);
    this.marketplaceButton = page.locator(HandgrowCoopPostLocators.marketplaceButton);
    
    this.filterAll = page.locator(HandgrowCoopPostLocators.filterAll);
    this.filterAnnouncements = page.locator(HandgrowCoopPostLocators.filterAnnouncements);
    this.filterCollections = page.locator(HandgrowCoopPostLocators.filterCollections);
    
    this.whatsOnYourMindButton = page.locator(HandgrowCoopPostLocators.whatsOnYourMindButton);
    this.createPostButton = page.locator(HandgrowCoopPostLocators.createPostButton);
    
    this.totalPostsStat = page.locator(HandgrowCoopPostLocators.totalPostsStat);
    this.collectionsStat = page.locator(HandgrowCoopPostLocators.collectionsStat);
    this.notificationsStat = page.locator(HandgrowCoopPostLocators.notificationsStat);
    
    this.upcomingCollectionsTitle = page.locator(HandgrowCoopPostLocators.upcomingCollectionsTitle);
    this.noUpcomingCollectionsText = page.locator(HandgrowCoopPostLocators.noUpcomingCollectionsText);

    this.modalTitle = page.locator(HandgrowCoopPostLocators.modalTitle);
    this.closeModalButton = page.locator(HandgrowCoopPostLocators.closeModalButton);
    this.typeAnnouncementButton = page.locator(HandgrowCoopPostLocators.typeAnnouncementButton);
    this.typeCollectionButton = page.locator(HandgrowCoopPostLocators.typeCollectionButton);
    this.titleInput = page.locator(HandgrowCoopPostLocators.titleInput);
    this.contentTextarea = page.locator(HandgrowCoopPostLocators.contentTextarea);
    this.addImageButton = page.locator(HandgrowCoopPostLocators.addImageButton);
    this.fileInput = page.locator(HandgrowCoopPostLocators.fileInput);
    this.productSelect = page.locator(HandgrowCoopPostLocators.productSelect);
    this.expectedDateInput = page.locator(HandgrowCoopPostLocators.expectedDateInput);
    this.cancelButton = page.locator(HandgrowCoopPostLocators.cancelButton);
    this.submitButton = page.locator(HandgrowCoopPostLocators.submitButton);
  }

  async goto() {
    await this.page.goto("cooperative/feed");
  }

  async clickCreatePost() {
    await this.createPostButton.click();
  }

  async createPost(
    type: "announcement" | "collection",
    title: string,
    content: string,
    options?: { product?: string; expectedDate?: string; imagePath?: string },
  ) {
    if (type === "announcement") {
      await this.typeAnnouncementButton.click();
    } else {
      await this.typeCollectionButton.click();
      if (options?.product) {
        await this.productSelect.selectOption({ label: options.product });
      }
      if (options?.expectedDate) {
        await this.expectedDateInput.fill(options.expectedDate);
      }
    }

    await this.titleInput.fill(title);
    await this.contentTextarea.fill(content);

    if (options?.imagePath) {
      await this.fileInput.setInputFiles(options.imagePath);
    }

    await this.submitButton.click();
  }

  async cancelCreatePost() {
    await this.cancelButton.click();
  }

  async closeModal() {
    await this.closeModalButton.click();
  }

  async filterBy(type: "all" | "announcements" | "collections") {
    switch (type) {
      case "all":
        await this.filterAll.click();
        break;
      case "announcements":
        await this.filterAnnouncements.click();
        break;
      case "collections":
        await this.filterCollections.click();
        break;
    }
  }

  async getStats() {
    return {
      total: await this.totalPostsStat.innerText(),
      collections: await this.collectionsStat.innerText(),
      notifications: await this.notificationsStat.innerText(),
    };
  }
}
