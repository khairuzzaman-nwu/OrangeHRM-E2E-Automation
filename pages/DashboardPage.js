export class DashboardPage {
  constructor(page) {
    this.page = page;

    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
    this.userDropdown     = page.locator('.oxd-userdropdown-tab');
    this.logoutMenuItem   = page.getByRole('menuitem', { name: 'Logout' });
    this.pimNavLink       = page.locator('a.oxd-main-menu-item').filter({ hasText: 'PIM' });
  }

  async openUserDropdown() {
    await this.userDropdown.click();
    await this.page.waitForTimeout(1000);
  }

  async logout() {
    await this.openUserDropdown();
    await this.logoutMenuItem.click();
    await this.page.waitForTimeout(1000);
  }

  async navigateToPIM() {
    await this.pimNavLink.click();
    await this.page.waitForURL(/pim\/viewEmployeeList/);
    await this.page.waitForTimeout(1000);
  }
}
