export class PimPage {
  constructor(page) {
    this.page = page;

    this.pageHeading = page.getByRole('heading', { name: 'Employee Information' });
    this.addButton   = page.getByRole('button', { name: 'Add' });
  }

  async clickAddEmployee() {
    await this.addButton.click();
    await this.page.waitForURL(/addEmployee/);
    await this.page.waitForTimeout(1000);
  }
}
