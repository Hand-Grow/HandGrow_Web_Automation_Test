import { test, expect } from '../fixtures/baseTest';

test.describe('Handgrow Register Functionality', () => {
  test.beforeEach(async ({ handgrowRegisterPage }) => {
    await handgrowRegisterPage.goto();
  });

  test('should display register form correctly', async ({ handgrowRegisterPage }) => {
    await expect(handgrowRegisterPage.nameInput).toBeVisible();
    await expect(handgrowRegisterPage.emailInput).toBeVisible();
    await expect(handgrowRegisterPage.phoneInput).toBeVisible();
    await expect(handgrowRegisterPage.provinceSelect).toBeVisible();
    await expect(handgrowRegisterPage.communeSelect).toBeVisible();
    await expect(handgrowRegisterPage.produceSelect).toBeVisible();
    await expect(handgrowRegisterPage.passwordInput).toBeVisible();
    await expect(handgrowRegisterPage.confirmPasswordInput).toBeVisible();
    await expect(handgrowRegisterPage.registerButton).toBeVisible();
  });

  test('should display validation errors for empty fields', async ({ handgrowRegisterPage }) => {
    await handgrowRegisterPage.registerButton.click();
    // Verify required field errors appear
    await expect(handgrowRegisterPage.page.getByText('Họ và tên không được để trống')).toBeVisible();
  });

  test('should display error if passwords do not match', async ({ handgrowRegisterPage }) => {
    await handgrowRegisterPage.nameInput.fill('Nguyen Van A');
    await handgrowRegisterPage.emailInput.fill('test@example.com');
    await handgrowRegisterPage.phoneInput.fill('0123456789');
    await handgrowRegisterPage.provinceSelect.selectOption({ label: 'Thành phố Hà Nội' });
    await expect(handgrowRegisterPage.communeSelect).toBeVisible();
    await handgrowRegisterPage.communeSelect.selectOption({ label: 'Phường Hoàn Kiếm' });
    await handgrowRegisterPage.produceSelect.selectOption({ label: 'Lúa gạo' });
    await handgrowRegisterPage.passwordInput.fill('password123');
    await handgrowRegisterPage.confirmPasswordInput.fill('password456'); // Mismatched
    await handgrowRegisterPage.registerButton.click();
    
    await expect(handgrowRegisterPage.page.getByText('Mật khẩu xác nhận không khớp')).toBeVisible();
  });

  test('should display error for invalid phone format', async ({ handgrowRegisterPage }) => {
     await handgrowRegisterPage.nameInput.fill('Nguyen Van A');
    await handgrowRegisterPage.emailInput.fill('test@example.com');
    await handgrowRegisterPage.phoneInput.fill('123'); // Invalid phone
    await handgrowRegisterPage.provinceSelect.selectOption({ label: 'Thành phố Hà Nội' });
    await expect(handgrowRegisterPage.communeSelect).toBeVisible();
    await handgrowRegisterPage.communeSelect.selectOption({ label: 'Phường Hoàn Kiếm' });
    await handgrowRegisterPage.produceSelect.selectOption({ label: 'Lúa gạo' });
    await handgrowRegisterPage.passwordInput.fill('password123');
    await handgrowRegisterPage.confirmPasswordInput.fill('password123');
    await handgrowRegisterPage.registerButton.click();
    await expect(handgrowRegisterPage.page.getByText('Số điện thoại không hợp lệ (0xxxxxxxxx hoặc +84xxxxxxxxx)')).toBeVisible();
  });

  test('should be able to select address and production industry step by step', async ({ handgrowRegisterPage }) => {
    // 1. Chọn Tỉnh/Thành phố
  await handgrowRegisterPage.provinceSelect
  .selectOption({ label: 
      'Thành phố Hà Nội' });
    
    await expect(handgrowRegisterPage.communeSelect).toBeVisible();
    await handgrowRegisterPage.communeSelect.selectOption({ label: 'Phường Hoàn Kiếm' });
    // 3. Chọn Ngành sản xuất
    await handgrowRegisterPage.produceSelect.selectOption({ label: 'Lúa gạo' });
    
    // Kiểm tra giá trị đã chọn
    await expect(handgrowRegisterPage.provinceSelect).toHaveValue('1'); // Value of Hà Nội in HTML
    await expect(handgrowRegisterPage.produceSelect).toHaveValue('RICE'); // Value of Lúa gạo in HTML
  });

  test('should fill out the form successfully with valid data', async ({ handgrowRegisterPage }) => {
    await handgrowRegisterPage.register(
      'Nguyen Van A', 
      'test_coop_new@example.com', 
      '0912345678', 
      'Thành phố Hà Nội', 
      '-- Chọn xã / phường --', 
      'Lúa gạo',
      'securePassword123'
    );
  });
});
