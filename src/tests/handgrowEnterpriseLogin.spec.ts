import { test, expect } from "../fixtures/baseTest";

test.describe("Handgrow Enterprise Login Functionality", () => {
  test.beforeEach(async ({ handgrowLoginPage }) => {
    await handgrowLoginPage.goto();
  });

  test("should display login form correctly after selecting enterprise role", async ({
    handgrowLoginPage,
  }) => {
    await handgrowLoginPage.selectRole("company");
    await expect(handgrowLoginPage.emailInput).toBeVisible();
    await expect(handgrowLoginPage.passwordInput).toBeVisible();
    await expect(handgrowLoginPage.loginButton).toBeVisible();
  });

  test("should display validation errors for empty fields", async ({
    handgrowLoginPage,
  }) => {
    await handgrowLoginPage.selectRole("company");
    await handgrowLoginPage.loginButton.click();

    await expect(
      handgrowLoginPage.page.getByText(
        "Email hoặc số điện thoại không được để trống",
      ),
    ).toBeVisible();
  });

  test("should display validation error for invalid email format", async ({
    handgrowLoginPage,
  }) => {
    await handgrowLoginPage.selectRole("company");
    await handgrowLoginPage.login("invalid-email-format", "password123");
    await expect(
      handgrowLoginPage.page.getByText("Email hoặc số điện thoại không hợp lệ"),
    ).toBeVisible();
  });

  test("should login successfully as enterprise with valid credentials", async ({
    handgrowLoginPage,
  }) => {
    await handgrowLoginPage.selectRole("company");

    const email = process.env.VALID_ENTERPRISE_USERNAME || "company@gmail.com";
    const password = process.env.VALID_ENTERPRISE_PASSWORD || "123456";

    await handgrowLoginPage.login(email, password);
    await expect(handgrowLoginPage.page).toHaveURL(/.*company/);
  });
});
