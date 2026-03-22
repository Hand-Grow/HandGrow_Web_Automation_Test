import { test as base } from '@playwright/test';
import { HandgrowLoginPage } from '../main/pages/handgrowLoginPage';
import { HandgrowRegisterPage } from '../main/pages/handgrowRegisterPage';
import { HandgrowEnterpriseRegisterPage } from '../main/pages/handgrowEnterpriseRegisterPage';
import { HandgrowSidebarComponent } from '../main/components/handgrowSidebarComponent';
import { HandgrowCoopPostPage } from '../main/pages/handgrowCoopPostPage';
import { HandgrowCompanySourcingPage } from '../main/pages/handgrowCompanySourcingPage';

// Declare the types of your fixtures.
type MyFixtures = {
  handgrowLoginPage: HandgrowLoginPage;
  handgrowRegisterPage: HandgrowRegisterPage;
  handgrowEnterpriseRegisterPage: HandgrowEnterpriseRegisterPage;
  handgrowSidebarComponent: HandgrowSidebarComponent;
  handgrowCoopPostPage: HandgrowCoopPostPage;
  handgrowCompanySourcingPage: HandgrowCompanySourcingPage;
};

// Extend base test to include fixtures.
export const test = base.extend<MyFixtures>({
  handgrowLoginPage: async ({ page }, use) => {
    const handgrowLoginPage = new HandgrowLoginPage(page);
    await use(handgrowLoginPage);
  },
  handgrowRegisterPage: async ({ page }, use) => {
    const handgrowRegisterPage = new HandgrowRegisterPage(page);
    await use(handgrowRegisterPage);
  },
  handgrowEnterpriseRegisterPage: async ({ page }, use) => {
    const handgrowEnterpriseRegisterPage = new HandgrowEnterpriseRegisterPage(page);
    await use(handgrowEnterpriseRegisterPage);
  },
  handgrowSidebarComponent: async ({ page }, use) => {
     const handgrowSidebarComponent = new HandgrowSidebarComponent(page);
     await use(handgrowSidebarComponent);
  },
  handgrowCoopPostPage: async ({ page }, use) => {
    const handgrowCoopPostPage = new HandgrowCoopPostPage(page);
    await use(handgrowCoopPostPage);
  },
  handgrowCompanySourcingPage: async ({ page }, use) => {
    const handgrowCompanySourcingPage = new HandgrowCompanySourcingPage(page);
    await use(handgrowCompanySourcingPage);
  },
});

export { expect } from '@playwright/test';
