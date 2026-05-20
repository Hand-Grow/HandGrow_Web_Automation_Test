import { test, expect } from "../fixtures/baseTest";

test.describe("Handgrow Enterprise Register Functionality", () => {
  test.beforeEach(async ({ handgrowEnterpriseRegisterPage }) => {
    await handgrowEnterpriseRegisterPage.goto();
  });

  test("should display enterprise register form correctly", async ({
    handgrowEnterpriseRegisterPage,
  }) => {
    await expect(handgrowEnterpriseRegisterPage.companyNameInput).toBeVisible();
    await expect(handgrowEnterpriseRegisterPage.emailInput).toBeVisible();
    await expect(handgrowEnterpriseRegisterPage.phoneInput).toBeVisible();
    await expect(handgrowEnterpriseRegisterPage.provinceSelect).toBeVisible();
    await expect(handgrowEnterpriseRegisterPage.communeSelect).toBeVisible();
    await expect(handgrowEnterpriseRegisterPage.passwordInput).toBeVisible();
    await expect(
      handgrowEnterpriseRegisterPage.confirmPasswordInput,
    ).toBeVisible();
    await expect(handgrowEnterpriseRegisterPage.registerButton).toBeVisible();
  });

  test("should display validation errors for empty fields", async ({
    handgrowEnterpriseRegisterPage,
  }) => {
    await handgrowEnterpriseRegisterPage.registerButton.click();
    await expect(
      handgrowEnterpriseRegisterPage.page.getByText(
        "Vui lòng nhập đầy đủ thông tin",
      ),
    ).toBeVisible();
  });

  test("should display error if passwords do not match", async ({
    handgrowEnterpriseRegisterPage,
  }) => {
    await handgrowEnterpriseRegisterPage.companyNameInput.fill("Cong ty ABC");
    await handgrowEnterpriseRegisterPage.emailInput.fill(
      "enterprise_test@example.com",
    );
    await handgrowEnterpriseRegisterPage.phoneInput.fill("0987654321");
    await handgrowEnterpriseRegisterPage.passwordInput.fill("password123");
    await handgrowEnterpriseRegisterPage.confirmPasswordInput.fill(
      "password456",
    ); // Mismatched
    await handgrowEnterpriseRegisterPage.registerButton.click();

    await expect(
      handgrowEnterpriseRegisterPage.page.getByText("Mật khẩu không khớp"),
    ).toBeVisible();
  });

  test("should fill out the enterprise form successfully with valid random data", async ({
    handgrowEnterpriseRegisterPage,
  }) => {
    // 1. Tạo timestamp để làm đuôi random
    const timestamp = Date.now();

    // 2. Lắp ghép dữ liệu
    const randomCompanyName = `Doanh nghiệp ${timestamp}`;
    const randomEmail = `congty_${timestamp}@example.com`;

    // Random số điện thoại 10 số, bắt đầu bằng '09'
    const randomPhone = `09${Math.floor(10000000 + Math.random() * 90000000)}`;

    // Mật khẩu có thể để tĩnh hoặc ghép timestamp, nhớ đảm bảo đủ độ khó (Hoa, thường, số)
    const securePassword = `HandGrow@${timestamp}`;

    await handgrowEnterpriseRegisterPage.register(
      randomCompanyName,
      randomEmail,
      randomPhone,
      "Thành phố Hồ Chí Minh",
      "-- Chọn xã / phường --",
      securePassword,
    );

    await expect(
      handgrowEnterpriseRegisterPage.page.getByText("Đăng ký thành công"),
    ).toBeVisible();
  });

  test("should display error for invalid phone number format", async ({
    handgrowEnterpriseRegisterPage,
  }) => {
    // 1. Tạo timestamp để làm đuôi random
    const timestamp = Date.now();

    // 2. Lắp ghép dữ liệu
    const randomCompanyName = `Doanh nghiệp ${timestamp}`;
    const randomEmail = `congty_${timestamp}@example.com`;

    // Random số điện thoại, bắt đầu bằng '09'
    const randomPhone = `09${Math.floor(100 + Math.random() * 900)}`; // Số điện thoại không đủ 10 số

    // Mật khẩu có thể để tĩnh hoặc ghép timestamp, nhớ đảm bảo đủ độ khó (Hoa, thường, số)
    const securePassword = `HandGrow@${timestamp}`;

    await handgrowEnterpriseRegisterPage.register(
      randomCompanyName,
      randomEmail,
      randomPhone,
      "Thành phố Hồ Chí Minh",
      "-- Chọn xã / phường --",
      securePassword,
    );

    await expect(
      handgrowEnterpriseRegisterPage.page.getByText(
        "Sai định dạng số điện thoại",
      ),
    ).toBeVisible();
  });
});
