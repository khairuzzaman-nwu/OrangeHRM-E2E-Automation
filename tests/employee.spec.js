import { test, expect }   from '@playwright/test';
import { LoginPage }       from '../pages/LoginPage.js';
import { DashboardPage }   from '../pages/DashboardPage.js';
import { PimPage }         from '../pages/PimPage.js';
import { AddEmployeePage } from '../pages/AddEmployeePage.js';
import {
  capitalize,
  randomAlpha,
  randomDigits,
  randomUsername,
  generateStrongPassword,
} from '../utils/randomData.js';

test('Add New Employee, Verify New Employee Login, and Logout', async ({ page }) => {

  test.setTimeout(180_000);

  const firstName  = capitalize(randomAlpha(6));
  const middleName = capitalize(randomAlpha(5));
  const lastName   = capitalize(randomAlpha(6));
  const employeeId = randomDigits(4);
  const username   = randomUsername();
  const password   = generateStrongPassword();

  console.log('Generated Test Data:');
  console.log(`  First Name  : ${firstName}`);
  console.log(`  Middle Name : ${middleName}`);
  console.log(`  Last Name   : ${lastName}`);
  console.log(`  Employee ID : ${employeeId}`);
  console.log(`  Username    : ${username}`);
  console.log(`  Password    : ${password}`);

  const loginPage     = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const pimPage       = new PimPage(page);
  const addEmpPage    = new AddEmployeePage(page);

  // Step 1 — Admin Login
  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');
  await expect(page).toHaveURL(/dashboard/);
  await expect(dashboardPage.dashboardHeading).toBeVisible();
  console.log('Step 1: Admin login successful');
  await page.waitForTimeout(1000);

  // Step 2 — Navigate to PIM → Employee List
  await dashboardPage.navigateToPIM();
  await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  console.log('Step 2: Navigated to PIM → Employee List');
  await page.waitForTimeout(1000);

  // Step 3 — Open the Add Employee form
  await pimPage.clickAddEmployee();
  await expect(page).toHaveURL(/addEmployee/);
  console.log('Step 3: Add Employee page opened');
  await page.waitForTimeout(1000);

  // Step 4 — Fill Employee Name and ID
  await addEmpPage.fillEmployeeName(firstName, middleName, lastName);
  await addEmpPage.fillEmployeeId(employeeId);
  console.log('Step 4: Employee name and ID filled');
  await page.waitForTimeout(1000);

  // Step 5 — Enable Create Login Details and fill credentials
  await addEmpPage.enableCreateLoginDetails();
  await addEmpPage.fillLoginDetails(username, password);
  console.log('Step 5: Login details filled');
  await page.waitForTimeout(1000);

  // Step 6 — Save the new employee
  await addEmpPage.save();
  await expect(page).toHaveURL(/viewPersonalDetails|pim/);
  console.log('Step 6: Employee saved — redirected to Personal Details page');
  await page.waitForTimeout(1000);

  // Step 7 — Admin Logout
  await dashboardPage.logout();
  await expect(page).toHaveURL(/login/);
  await expect(loginPage.usernameInput).toBeVisible();
  console.log('Step 7: Admin logged out');
  await page.waitForTimeout(1000);

  // Step 8 — Login as the newly created employee
  await loginPage.login(username, password);
  await page.waitForURL(url => !url.href.includes('/auth/'), { timeout: 10000 });
  console.log(`Step 8: Employee "${username}" logged in — URL: ${page.url()}`);
  await page.waitForTimeout(1000);

  // Step 9 — Verify employee's display name in the top-right dropdown
  const expectedFullName = `${firstName} ${lastName}`;
  const nameElement      = page.locator('p.oxd-userdropdown-name');

  await expect(nameElement).toBeVisible();
  const displayedName = (await nameElement.textContent()).trim();
  expect(displayedName).toBe(expectedFullName);
  console.log(`Step 9: Name verified — Displayed: "${displayedName}" | Expected: "${expectedFullName}"`);
  await page.waitForTimeout(1000);

  // Step 10 — Employee Logout
  await dashboardPage.logout();
  await expect(page).toHaveURL(/login/);
  await expect(loginPage.usernameInput).toBeVisible();
  console.log('Step 10: Employee logged out — test complete!');
  await page.waitForTimeout(1000);
});
