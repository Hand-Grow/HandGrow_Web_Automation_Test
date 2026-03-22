import { HandgrowLoginLocators } from "src/main/locators/handgrowLoginLocators";
import { test, expect } from "../fixtures/baseTest";

test.describe("Handgrow Cooperative Login Functionality", () => {
  test.beforeEach(async ({ handgrowLoginPage }) => {
    await handgrowLoginPage.goto();
  });

  test("TC_LOGIN_001:should display login form correctly after selecting cooperative role", async ({
    handgrowLoginPage,
  }) => {
    await handgrowLoginPage.selectRole("cooperative");
    await expect(handgrowLoginPage.emailInput).toBeVisible();
    await expect(handgrowLoginPage.passwordInput).toBeVisible();
    await expect(handgrowLoginPage.loginButton).toBeVisible();
  });

  test("TC_LOGIN_006: should display validation errors for empty fields", async ({
    page,
    handgrowLoginPage,
  }) => {
    await handgrowLoginPage.selectRole("cooperative");
    await handgrowLoginPage.loginButton.click();

    await expect(
      page.locator(HandgrowLoginLocators.genericToastMessage),
    ).toHaveText("Email hoặc số điện thoại không được để trống");
  });

  test("TC_LOGIN_007: should display validation error for invalid email format", async ({
    handgrowLoginPage,
  }) => {
    await handgrowLoginPage.selectRole("cooperative");
    await handgrowLoginPage.login("invalid-email-format", "password123");
    await expect(
      handgrowLoginPage.page.getByText("Email hoặc số điện thoại không hợp lệ"),
    ).toBeVisible();
  });

  test("TC_LOGIN_008: should login successfully as cooperative with valid credentials", async ({
    handgrowLoginPage,
  }) => {
    await handgrowLoginPage.selectRole("cooperative");

    const email = process.env.VALID_COOP_USERNAME || "coop@email.com";
    const password = process.env.VALID_COOP_PASSWORD || "123456";

    await handgrowLoginPage.login(email, password);
    await expect(
      handgrowLoginPage.page.getByText("Đăng nhập thành công"),
    ).toBeVisible();
  });
});
