import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

// Declare the types of your fixtures.
type MyFixtures = {
  loginPage: LoginPage;
};

// Extend base test to include fixtures.
export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    // Set up the fixture.
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

export { expect } from '@playwright/test';
