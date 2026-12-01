import { Page, Locator, expect } from '@playwright/test';
import { basePage } from '../pages/basePage'; 

export class homePage extends basePage { 
  readonly homeLink: Locator;

  constructor(page: Page) {
    super(page); 
    this.homeLink = page.getByRole('link', { name: 'Home' }); 
  }

  async checkHomePage(){
    const color = await this.homeLink.evaluate((el) => {
      return window.getComputedStyle(el).color;
    });
    
    expect(color).toBe('rgb(255, 165, 0)');
  }
}