import { test, expect } from "@playwright/test";
import { mkdirSync } from "node:fs";

test.beforeAll(() => mkdirSync("screenshots", { recursive: true }));

test("home shows the clinic name and the three services", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Harborview Clinic");
  await expect(page.locator(".service-card")).toHaveCount(3);
  await page.screenshot({ path: "screenshots/home.png", fullPage: true });
});

test("the services page lists each service", async ({ page }) => {
  await page.goto("/services.html");
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(3);
});

test("booking rejects an email without an @", async ({ page }) => {
  await page.goto("/book.html");
  await page.getByLabel("Full name").fill("Ada Lovelace");
  await page.getByLabel("Email").fill("ada.example.com");
  await page.getByRole("button", { name: "Request appointment" }).click();
  await expect(page.getByRole("alert")).toContainText("Enter a valid email");
  await page.screenshot({ path: "screenshots/book-error.png" });
});

test("booking confirms a valid request", async ({ page }) => {
  await page.goto("/book.html");
  await page.getByLabel("Full name").fill("Ada Lovelace");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Reason").selectOption("checkup");
  await page.getByRole("button", { name: "Request appointment" }).click();
  await expect(page.getByRole("status")).toContainText("Request received");
  await page.screenshot({ path: "screenshots/book-confirmed.png" });
});
