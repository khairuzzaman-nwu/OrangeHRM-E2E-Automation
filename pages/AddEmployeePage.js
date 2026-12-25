export class AddEmployeePage {
  constructor(page) {
    this.page = page;

    this.firstNameInput  = page.getByPlaceholder('First Name');
    this.middleNameInput = page.getByPlaceholder('Middle Name');
    this.lastNameInput   = page.getByPlaceholder('Last Name');
    this.employeeIdInput = page
      .locator('.oxd-input-group', {
        has: page.locator('.oxd-label', { hasText: 'Employee Id' }),
      })
      .locator('input');

    this.createLoginToggle    = page.locator('.oxd-switch-wrapper').first();
    this.usernameLoginInput   = page.getByRole('textbox').nth(5);
    this.passwordInput        = page.locator('input[type="password"]').nth(0);
    this.confirmPasswordInput = page.locator('input[type="password"]').nth(1);

    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  async fillEmployeeName(firstName, middleName, lastName) {
    await this.firstNameInput.fill(firstName);
    await this.page.waitForTimeout(1000);
    await this.middleNameInput.fill(middleName);
    await this.page.waitForTimeout(1000);
    await this.lastNameInput.fill(lastName);
    await this.page.waitForTimeout(1000);
  }

  async fillEmployeeId(id) {
    await this.employeeIdInput.clear();
    await this.page.waitForTimeout(1000);
    await this.employeeIdInput.fill(id);
    await this.page.waitForTimeout(1000);
  }

  async enableCreateLoginDetails() {
    await this.createLoginToggle.click();
    await this.page.locator('input[type="password"]').first().waitFor({ state: 'visible', timeout: 8000 });
    await this.page.waitForTimeout(1000);
  }

  async fillLoginDetails(username, password) {
    await this.usernameLoginInput.fill(username);
    await this.page.waitForTimeout(1000);
    await this.passwordInput.fill(password);
    await this.page.waitForTimeout(1000);
    await this.confirmPasswordInput.fill(password);
    await this.page.waitForTimeout(1000);
  }

  async save() {
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(1000);
  }
}
