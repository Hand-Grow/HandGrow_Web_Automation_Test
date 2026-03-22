import { test, expect } from "../fixtures/baseTest";

test.describe("Handgrow Cooperative Post Creation", () => {
  test.beforeEach(async ({ handgrowLoginPage, handgrowCoopPostPage }) => {
    // 1. Login as cooperative
    await handgrowLoginPage.goto();
    await handgrowLoginPage.selectRole("cooperative");
    
    const email = process.env.VALID_COOP_USERNAME || "coop@email.com";
    const password = process.env.VALID_COOP_PASSWORD || "123456";
    await handgrowLoginPage.login(email, password);
    await handgrowCoopPostPage.page.waitForTimeout(3000);
    // 2. Navigate to Coop Posts page
    await handgrowCoopPostPage.goto();
    await expect(handgrowCoopPostPage.pageTitle).toBeVisible();
  });

  test("TC_POST_001: should create an announcement post successfully", async ({
    handgrowCoopPostPage,
  }) => {
    await handgrowCoopPostPage.clickCreatePost();
    await expect(handgrowCoopPostPage.modalTitle).toBeVisible();

    const title = "Thông báo quan quan trọng";
    const content = "Nội dung thông báo mới nhất cho các thành viên HTX.";

    await handgrowCoopPostPage.createPost("announcement", title, content);
    await expect(handgrowCoopPostPage.modalTitle).not.toBeVisible();
  });

  test("TC_POST_002: should create a collection post successfully", async ({
    handgrowCoopPostPage,
  }) => {
    await handgrowCoopPostPage.clickCreatePost();
    await expect(handgrowCoopPostPage.modalTitle).toBeVisible();

    const title = "Đợt thu gom lúa gạo mới";
    const content = "Kế hoạch thu gom lúa gạo mùa vụ tới.";
    const product = "Lúa gạo";
    const expectedDate = "2026-04-20";

    await handgrowCoopPostPage.createPost("collection", title, content, {
      product,
      expectedDate,
    });
    await expect(handgrowCoopPostPage.modalTitle).not.toBeVisible();
  });
});
