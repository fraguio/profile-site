export async function gotoTrajectory(page, options) {
  await page.goto("./", options);
  const entrance = page.getByRole("button", { name: "Explorar trayectoria", exact: true });
  await entrance.click();
  await page.locator('html[data-career-stage="timeline"]:not([data-career-deploying])').waitFor();
}

export async function openMilestone(page, title, key) {
  await page.getByRole("button").filter({ hasText: title }).focus();
  await page.keyboard.press(key);
}
