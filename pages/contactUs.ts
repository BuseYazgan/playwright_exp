import { Page, Locator, expect } from '@playwright/test';
import type { Dialog } from '@playwright/test';
import { Navbar } from '../components/Navbar';

export class contactUsPage {
  readonly page: Page;
  readonly navbar: Navbar;
  readonly contactUsButton: Locator;
  readonly contactUsText: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly uploadFileInput: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly homeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navbar = new Navbar(page);
    this.contactUsButton = this.navbar.contactUs;
    this.contactUsText = page.getByRole('heading', {name: /get in touch/i});
    this.nameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.subjectInput = page.locator('[data-qa="subject"]');
    this.messageInput = page.locator('[data-qa="message"]');
    this.uploadFileInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('[data-qa="submit-button"]');
    this.successMessage = page.locator('#contact-page .status.alert-success');
    this.homeButton = page.locator('#form-section a[href="/"]');
  }

  async clickOnContactUsButton() {
    await this.navbar.goToContactUs();
  }

  async verifyContactUsText() {
    await expect(this.contactUsText).toBeVisible();
  }
  
  async fillContactUsForm(name: string, email: string, subject: string, message: string, filePath: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageInput.fill(message);
    await this.uploadFileInput.setInputFiles(filePath);
}

async clickSubmitAndConfirm(): Promise<void> {
  const dialogHandler = (dialog: Dialog) => dialog.accept();
  this.page.on('dialog', dialogHandler);
  try {
    await this.submitButton.click();
    await expect(this.successMessage).toBeVisible({ timeout: 15_000 });
  } finally {
    this.page.off('dialog', dialogHandler);
  }
}

async verifySuccessMessage(): Promise<void> {
  await expect(this.successMessage).toBeVisible();
  await expect(this.successMessage).toHaveText(
    'Success! Your details have been submitted successfully.'
  );
}


  async clickOnHomeButton() {
  await this.homeButton.click();
  if (this.page.url().includes('#google_vignette')) {
    await this.page.goto('https://www.automationexercise.com/');
  }
 await expect(this.page).toHaveURL(/^https:\/\/(www\.)?automationexercise\.com\/?$/);
}
}