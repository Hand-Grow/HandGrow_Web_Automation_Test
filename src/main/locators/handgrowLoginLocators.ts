export const HandgrowLoginLocators = {
  emailInput: 'input[placeholder="Nhập email hoặc số điện thoại"]',
  passwordInput: 'input[placeholder="Nhập mật khẩu của bạn"]',
  rememberMeCheckbox: 'input[type="checkbox"]',
  loginButton: 'button:has-text("Đăng nhập")',
  forgotPasswordLink: 'div:has-text("Quên mật khẩu?")',
  goRegisterButton: 'button:has-text("Đăng ký ngay")',
  cooperativeRoleCard: 'div.group:has(h4:has-text("Hợp tác xã"))',
  companyRoleCard: 'div.group:has(h4:has-text("Doanh nghiệp"))',

  emptyEmailErrorToast:
    'div[role="status"]:has-text("Email hoặc số điện thoại không được để trống")',

  genericToastMessage: 'div[role="status"][aria-live="polite"]',
};
