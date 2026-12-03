import { expect, test } from "@playwright/test";
import { gotoTrajectory } from "./support/milestone.mjs";

test.describe("portada con entrada touch", () => {
  test.use({ hasTouch: true, viewport: { width: 1280, height: 632 }, deviceScaleFactor: 1.5 });

  test("la barra parte oculta al cargar y recargar, aparece al desplazar y vuelve al reposo", async ({ page }) => {
    const cover = page.locator(".interactive-experience");
    const transparent = "rgba(0, 0, 0, 0) rgba(0, 0, 0, 0)";
    for (const navigate of [() => page.goto("./"), () => page.reload()]) {
      await navigate();
      await expect(page.getByRole("button", { name: "Explorar trayectoria", exact: true })).toBeVisible();
      await expect(cover).toHaveCSS("scrollbar-color", transparent);
      await page.locator(".career-entry__title").first().evaluate(node => {
        node.textContent += " con plataformas distribuidas".repeat(60);
      });
      await expect(cover).toHaveAttribute("data-scrollable", "true");
      await expect(cover).toHaveCSS("scrollbar-color", transparent);
      await cover.evaluate(node => { node.scrollTop = 20; });
      await expect(cover).not.toHaveCSS("scrollbar-color", transparent);
      await expect.poll(() => cover.evaluate(node => node.scrollTop)).toBeGreaterThan(0);
      await expect(cover).toHaveCSS("scrollbar-color", transparent);
      await page.getByRole("link", { name: "Leer CV web", exact: true }).focus();
      await expect(cover).not.toHaveCSS("scrollbar-color", transparent);
    }
  });
});

for (const width of [1440, 390]) {
  test(`el mosaico es un solo control y despliega los mismos Hitos sin seleccionarlos a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    const entrance = page.getByRole("button", { name: "Explorar trayectoria", exact: true });
    await expect(entrance).toBeVisible();
    await expect(page.getByRole("button")).toHaveCount(1);
    await expect(page.getByRole("link", { name: "Leer CV web", exact: true })).toHaveCount(1);
    await expect(entrance.locator(".career-entry__title")).toHaveText(["Laboratorio Vigente", "Empresa de Origen"]);
    const sizes = await entrance.locator(".career-entry__tile").evaluateAll((tiles) => tiles.map((tile) => {
      const { width, height } = tile.getBoundingClientRect();
      return { width, height };
    }));
    expect(sizes.every((size) => size.width === sizes[0].width && size.height === sizes[0].height)).toBe(true);
    const titles = await entrance.locator(".career-entry__tile").evaluateAll((tiles) => tiles.map((tile) => tile.dataset.entryTitle));
    // Activar una ficha despliega el conjunto, también con un segundo clic rápido.
    await entrance.locator(".career-entry__tile").last().click();
    await page.mouse.click(width / 2, 400);
    await expect(page.locator("html")).toHaveAttribute("data-career-stage", "timeline");
    await expect(page.locator("html")).not.toHaveAttribute("data-career-deploying");
    const rail = page.locator('[data-contract="timeline-rail"]');
    await expect(rail.locator('[aria-pressed="true"]')).toHaveCount(0);
    await expect(page.locator('[data-contract="timeline-reader"]')).toBeHidden();
    expect(await rail.locator('[data-timeline-category="work"] h3').allTextContents()).toEqual(titles);
    await expect(page.getByRole("button", { name: "Experiencia profesional", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("navigation", { name: "Navegación del perfil" })).toHaveCount(0);
  });

  test(`las fechas y nodos llegan a su estado definitivo sin salto a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    await page.evaluate(() => document.fonts.ready);
    await page.getByRole("button", { name: /Explorar trayectoria/ }).click();
    await expect(page.locator(".career-flight")).toHaveCount(1);
    const landing = await page.evaluate(() => {
      const animations = document.getAnimations();
      for (const animation of animations) {
        animation.pause();
        animation.currentTime = Number(animation.effect.getTiming().duration) - 0.01;
      }
      const textBounds = (element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const { left, top, width, height } = range.getBoundingClientRect();
        return { left, top, width, height };
      };
      const nodeAppearance = (element) => {
        const { left, top, width, height } = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return { left, top, width, height, border: style.border, background: style.backgroundColor, shadow: style.boxShadow };
      };
      return [...document.querySelectorAll('.career-flight__signal[data-part="period"]')].map((clone) => {
        const item = [...document.querySelectorAll('[data-timeline-category="work"]')]
          .find((item) => item.querySelector("h3").textContent === clone.dataset.entryTitle);
        return {
          order: item.dataset.entryOrder,
          before: textBounds(clone),
          target: textBounds(item.querySelector(".milestone__period--compact")),
          nodeBefore: nodeAppearance([...document.querySelectorAll('.career-flight__signal[data-part="node"]')].find((node) => node.dataset.entryTitle === clone.dataset.entryTitle)),
          nodeTarget: nodeAppearance(item.querySelector(".milestone__node")),
        };
      });
    });
    expect(landing.length).toBeGreaterThan(0);
    for (const { before, target, nodeBefore, nodeTarget } of landing) {
      for (const property of ["left", "top", "width", "height"]) {
        expect(Math.abs(before[property] - target[property]), property).toBeLessThan(0.5);
      }
      expect(nodeBefore).toEqual(nodeTarget);
    }
    await page.evaluate(() => {
      for (const animation of document.getAnimations()) animation.finish();
    });
    await expect(page.locator(".career-flight")).toHaveCount(0);
    for (const { order, target } of landing) {
      const settled = await page.locator(`.timeline__item[data-entry-order="${order}"] .milestone__period--compact`).evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const { left, top, width, height } = range.getBoundingClientRect();
        return { left, top, width, height };
      });
      expect(settled).toEqual(target);
    }
  });

  for (const reducedMotion of ["no-preference", "reduce"]) {
    test(`Explorar con teclado lleva el foco a Trayectoria a ${width} px con ${reducedMotion}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion });
      await page.goto("./");
      for (let index = 0; index < 4; index++) await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name: /Explorar trayectoria/ })).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("heading", { name: "Trayectoria", exact: true })).toBeFocused();
      await expect(page.getByRole("heading", { name: "Trayectoria", exact: true })).toBeInViewport();
      await expect(page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]')).toHaveCount(0);
      if (reducedMotion === "reduce") expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name: "Todo", exact: true })).toBeFocused();
    });
  }
}

test("un fallo de animación deja el Timeline abierto y utilizable", async ({ page }) => {
  await page.addInitScript(() => { Element.prototype.animate = () => { throw new Error("Fallo de movimiento simulado"); }; });
  await gotoTrajectory(page);
  await page.getByRole("button", { name: /Arquitecta de software/ }).click();
  await expect(page.locator('[data-contract="timeline-reader"]')).toBeVisible();
});

test("un fallo al cargar el movimiento conserva la exploración y el lector", async ({ page }) => {
  await page.route("**/career-deployment.*.js", (route) => route.abort());
  await gotoTrajectory(page);
  await page.getByRole("button", { name: /Arquitecta de software/ }).click();
  await expect(page.locator('[data-contract="timeline-reader"]')).toBeVisible();
});

test("cambiar el viewport durante el despliegue retira las capas y conserva el detalle cerrado", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./");
  await page.getByRole("button", { name: /Explorar trayectoria/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-career-stage", "timeline");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".career-flight")).toHaveCount(0);
  await expect(page.locator('[data-contract="timeline-reader"]')).toBeHidden();
  await page.getByRole("button", { name: /Arquitecta de software/ }).click();
  await expect(page.locator('[data-contract="timeline-reader"]')).toBeVisible();
});

test("la carga y F5 no pintan la composición base mientras llega la mejora", async ({ page }) => {
  await page.route(/\/_astro\/.*\.js$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.continue();
  });
  await page.addInitScript(() => {
    window.visibleFallbackFrames = 0;
    const sample = () => {
      const detail = document.querySelector('[data-contract="milestone-detail"]');
      if (detail && !document.documentElement.classList.contains("timeline-enhanced") &&
          detail.getBoundingClientRect().height > 0 && getComputedStyle(detail).visibility === "visible") {
        window.visibleFallbackFrames++;
      }
      if (!document.documentElement.classList.contains("timeline-enhanced")) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  for (const navigate of [() => page.goto("./"), () => page.reload()]) {
    await navigate();
    await expect(page.getByRole("button", { name: /Explorar trayectoria/ })).toBeVisible();
    expect(await page.evaluate(() => window.visibleFallbackFrames)).toBe(0);
    await expect(page.getByRole("link", { name: "Leer CV web", exact: true })).toBeVisible();
  }
});

test("un módulo tardío restaura el HTML completo y no lo mejora después del plazo", async ({ page }) => {
  await page.route(/\/_astro\/.*\.js$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2500));
    await route.continue();
  });
  await page.goto("./", { waitUntil: "domcontentloaded" });
  await expect(page.getByText("Redujo el tiempo de entrega.", { exact: true })).toBeVisible();
  await page.waitForLoadState("networkidle");
  await expect(page.locator('[data-contract="milestone-detail"]')).toHaveCount(6);
  await expect(page.locator('[data-contract="milestone-trigger"]')).toHaveCount(0);
  await expect(page.locator('[data-contract="timeline-filters"]')).toBeHidden();
});

test("un fallo durante la mejora restaura todos los detalles y retira los controles", async ({ page }) => {
  await page.addInitScript(() => {
    window.ResizeObserver = class { constructor() { throw new Error("Fallo de mejora simulado"); } };
  });
  await page.goto("./");
  await expect(page.locator('[data-contract="milestone-detail"]')).toHaveCount(6);
  await expect(page.getByText("Redujo el tiempo de entrega.", { exact: true })).toBeVisible();
  await expect(page.locator('[data-contract="milestone-trigger"]')).toHaveCount(0);
  await expect(page.locator('[data-contract="timeline-filters"]')).toBeHidden();
});

test("Escape durante la apertura vuelve al reposo y las acciones rápidas conservan un único detalle", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await gotoTrajectory(page);
  await page.getByRole("button", { name: "Todo", exact: true }).click();
  const first = page.getByRole("button", { name: /Arquitecta de software/ });
  const other = page.getByRole("button", { name: /Proyecto Vigente/ });
  const reader = page.locator('[data-contract="timeline-reader"]');
  await first.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Escape");
  await expect(reader).toBeHidden();
  await expect(first).toBeFocused();
  await first.press("Enter");
  await other.press("Space");
  await expect(reader).toContainText("Proyecto Vigente");
  await expect(page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]')).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(reader).toBeHidden();
  await expect(other).toBeFocused();
});

for (const width of [1440, 390]) {
  test(`el fallo de inicialización conserva trayectoria, detalles y acciones a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.route("**/profile-site/", async (route) => {
      const response = await route.fetch();
      await route.fulfill({
        response,
        headers: { ...response.headers(), "content-security-policy": "script-src 'none'" },
      });
    });
    await page.goto("./");
    await expect(page.locator('[data-contract="timeline-filters"]')).toBeHidden();
    await expect(page.locator('[data-contract="milestone-trigger"]')).toHaveCount(0);
    await expect(page.locator('[data-contract="timeline-reader"]')).toHaveCount(0);
    await expect(page.getByRole("region", { name: "Trayectoria" }).getByRole("article")).toHaveCount(6);
    await expect(page.locator('[data-contract="milestone-detail"]')).toHaveCount(6);
    await expect(page.getByText("Redujo el tiempo de entrega.", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Ver proyecto" })).toHaveAttribute("href", "https://projects.example.test/distributed?view=public#overview");
    await expect(page.getByRole("link", { name: "Leer CV web" })).toHaveAttribute("href", "/profile-site/read/");
  });

  for (const reducedMotion of ["no-preference", "reduce"]) {
    test(`el timeline permanece estático sin controles de movimiento a ${width} px con ${reducedMotion}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion });
      await gotoTrajectory(page);
      const rail = page.locator('[data-contract="timeline-rail"]');
      const reader = page.locator('[data-contract="timeline-reader"]');
      await expect(reader).toBeHidden();
      await expect(page.getByRole("button", { name: /Pausar|Reanudar|Cerrar/ })).toHaveCount(0);
      const trigger = page.locator('[data-contract="milestone-trigger"]').first();
      if (width >= 1024) {
        await rail.evaluate((node) => { node.scrollTop = 80; });
      } else {
        await trigger.scrollIntoViewIfNeeded();
      }
      const initial = await rail.evaluate((node) => ({ top: node.scrollTop, windowY: scrollY }));
      await page.waitForTimeout(600);
      expect(await rail.evaluate((node) => ({ top: node.scrollTop, windowY: scrollY }))).toEqual(initial);
      await trigger.focus();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Escape");
      await expect(trigger).toHaveAttribute("aria-pressed", "false");
      await expect(reader).toBeHidden();
      if (reducedMotion === "reduce") {
        expect(await reader.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
      }
    });
  }
}
