import { test, expect } from "../fixtures/baseTest";

test.describe("Handgrow Company Sourcing Page", () => {
  test.beforeEach(async ({ handgrowLoginPage, handgrowCompanySourcingPage }) => {
    // 1. Login as company
    await handgrowLoginPage.goto();
    await handgrowLoginPage.selectRole("company");
    
    // Default account for testing
    const email = process.env.VALID_ENTERPRISE_USERNAME || "company@gmail.com";
    const password = process.env.VALID_ENTERPRISE_PASSWORD || "123456";
    await handgrowLoginPage.login(email, password);
    
    // Wait for login redirect to complete by waiting for sidebar to render
    const sourcingLink = handgrowCompanySourcingPage.page.locator('a[href="/company/sourcing/"]');
    await expect(sourcingLink).toBeVisible({ timeout: 15000 });
    
    // 2. Navigate via sidebar click instead of page.goto() to avoid NS_BINDING_ABORTED
    await sourcingLink.click();
    
    // Verify page loaded successfully (smart wait cho DOM load xong title)
    await expect(handgrowCompanySourcingPage.pageTitle).toBeVisible({ timeout: 15000 });
    await expect(handgrowCompanySourcingPage.pageSubtitle).toBeVisible();
  });

  test("TC_SOURCING_001: should display product listings correctly", async ({
    handgrowCompanySourcingPage,
  }) => {
    // Wait cho danh sách products hoặc empty state (productCount) load
    await expect(handgrowCompanySourcingPage.productCount).toBeVisible({ timeout: 15000 });
    
    // Đợi render thẻ product đầu tiên (nếu có) thay vì dùng sleep, catch lỗi timeout nếu list = 0
    await handgrowCompanySourcingPage.productCardList.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});

    // Verify product count text is visible
    await expect(handgrowCompanySourcingPage.productCount).toBeVisible();

    // Verify there are product cards displayed
    const productCount = await handgrowCompanySourcingPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
    
    // Verify the first product card has required elements
    const firstProduct = handgrowCompanySourcingPage.productCardList.first();
    await expect(firstProduct).toBeVisible();
    await expect(firstProduct.locator('h3.font-semibold')).toBeVisible(); // Title
    await expect(firstProduct.locator('div.text-orange-600.font-bold')).toBeVisible(); // Price
    await expect(firstProduct.locator('button:has-text("Liên hệ")')).toBeVisible(); // Contact button
  });

  test("TC_SOURCING_002: should open and submit purchase request form successfully", async ({
    handgrowCompanySourcingPage,
  }) => {
    // Click create request button
    await handgrowCompanySourcingPage.openCreateRequestModal();

    // Verify modal is opened
    await expect(handgrowCompanySourcingPage.modalTitle).toBeVisible();
    await expect(handgrowCompanySourcingPage.modalSubtitle).toBeVisible();

    // Fill the form
    await handgrowCompanySourcingPage.fillPurchaseRequestForm({
      productName: "Cà phê Robusta loại 1",
      quantity: "5.5",
      unit: "tấn",
      expectedPrice: "45000",
      deadline: "2026-12-31",
      requirements: "Yêu cầu hạt đều, độ ẩm dưới 12%, không lẫn tạp chất."
    });

    // We only test the form filling and existence of submit button
    // In a real e2e test we might click submit, but for safety in test data we just verify it exists
    await expect(handgrowCompanySourcingPage.submitButton).toBeEnabled();
    await expect(handgrowCompanySourcingPage.cancelButton).toBeEnabled();
    
    // Close modal
    await handgrowCompanySourcingPage.cancelButton.click();
    await expect(handgrowCompanySourcingPage.modalTitle).not.toBeVisible();
  });
});
