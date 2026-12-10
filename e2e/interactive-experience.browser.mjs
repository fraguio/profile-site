import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { gotoTrajectory } from "./support/milestone.mjs";

for (const width of [1024, 1366, 1440, 1920]) {
  test(`el relevo editorial conserva el marco y el Timeline al abrir y cerrar a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await gotoTrajectory(page);
    await page.evaluate(() => document.fonts.ready);
    const frame = page.locator(".profile-frame");
    const reader = page.locator('[data-contract="timeline-reader"]');
    const trigger = page.getByRole("button", { name: /Arquitecta de software/ });
    await expect(trigger).toHaveAttribute("aria-pressed", "false");
    await expect(reader).toBeHidden();
    const measure = () => page.evaluate(() => {
      const box = (selector) => {
        const { x, y, width, height } = document.querySelector(selector).getBoundingClientRect();
        return { x, y, width, height };
      };
      return { frame: box(".profile-frame"), hero: box(".profile-hero"), rail: box(".timeline__rail-frame"), nav: box(".profile-navigation") };
    });
    const closed = await measure();
    expect(closed.frame.x + closed.frame.width / 2).toBeCloseTo(width / 2, 0);
    await trigger.click();
    await expect(reader).toBeVisible();
    await expect(page.locator(".profile-hero")).toBeHidden();
    await expect(page.locator(".profile-navigation__role")).toBeVisible();
    const open = await measure();
    expect(open.frame).toEqual(closed.frame);
    expect(open.rail).toEqual(closed.rail);
    await expect(page.locator(".profile-navigation")).toBeVisible();
    const readerBox = await reader.boundingBox();
    expect(readerBox.x + readerBox.width).toBeLessThan(open.rail.x);
    const close = page.getByRole("button", { name: "Cerrar", exact: true });
    await expect(close.locator('svg[aria-hidden="true"]')).toHaveCount(1);
    await close.click();
    await expect(reader).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-pressed", "false");
    await expect.poll(() => frame.evaluate((node) => node.getBoundingClientRect().width)).toBe(closed.frame.width);
    expect(await measure()).toEqual(closed);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test("Escape global y Cerrar dejan el mismo reposo visual y permiten continuar con Tab y hover", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await gotoTrajectory(page);
  const trigger = page.getByRole("button", { name: /Arquitecta de software/ });
  const rail = page.locator('[data-contract="timeline-rail"]');
  const reader = page.locator('[data-contract="timeline-reader"]');
  const body = page.locator('[data-contract="timeline-reader-body"]');
  await rail.locator("h3").first().evaluate(node => { node.textContent += " con plataformas distribuidas y proyectos de integración".repeat(10); });
  const transparent = "rgba(0, 0, 0, 0) rgba(0, 0, 0, 0)";
  for (const origin of ["hito", "filtro", "cuerpo", "identidad", "botón"]) {
    await trigger.click();
    const top = await rail.evaluate(node => node.scrollTop);
    await rail.hover();
    if (origin === "botón") await page.getByRole("button", { name: "Cerrar", exact: true }).click();
    else {
      const target = origin === "hito" ? trigger : origin === "filtro" ? page.getByRole("button", { name: "Experiencia profesional", exact: true }) : origin === "cuerpo" ? body : page.getByRole("link", { name: "CV web", exact: true });
      await target.focus();
      await page.keyboard.press("Escape");
    }
    await expect(reader).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveCSS("box-shadow", "none");
    await expect(rail).toHaveCSS("scrollbar-color", transparent);
    expect(await rail.evaluate(node => node.scrollTop)).toBe(top);
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveCSS("box-shadow", "none");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: /Ingeniera de plataforma/ })).toBeFocused();
    await expect(page.getByRole("button", { name: /Ingeniera de plataforma/ })).not.toHaveCSS("box-shadow", "none");
    await page.keyboard.press("Shift+Tab");
    await expect(trigger).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Escape");
    await page.mouse.move(0, 0);
    await rail.hover();
    await expect(rail).not.toHaveCSS("scrollbar-color", transparent);
    await expect(trigger).toHaveCSS("box-shadow", "none");
    await page.mouse.move(0, 0);
    await expect(rail).toHaveCSS("scrollbar-color", transparent);
  }
});

for (const width of [360, 390, 768]) {
  test(`la entrada y la recarga mobile conservan el detalle cerrado al filtrar a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 768 ? 1024 : 844 });
    await gotoTrajectory(page);
    const reader = page.locator('[data-contract="timeline-reader"]');
    const selected = page.getByRole("button", { pressed: true }).and(page.locator('[data-contract="milestone-trigger"]'));
    await expect(page.getByRole("button", { name: /Arquitecta de software/ })).toBeVisible();
    await expect(selected).toHaveCount(0);
    await expect(reader).toBeHidden();
    await expect(page.getByRole("button", { name: "Cerrar", exact: true })).toHaveCount(0);
    await page.getByRole("button", { name: "Proyectos", exact: true }).click();
    await expect(page.getByRole("button", { name: /Proyecto Vigente/ })).toBeVisible();
    await expect(selected).toHaveCount(0);
    await expect(reader).toBeHidden();
    await page.reload();
    await page.getByRole("button", { name: /Explorar trayectoria/ }).click();
    await expect(page.locator("html")).not.toHaveAttribute("data-career-deploying");
    await expect(page.getByRole("button", { name: "Experiencia profesional", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(selected).toHaveCount(0);
    await expect(reader).toBeHidden();
  });
}

test("reabrir con puntero el mismo hito tras Escape no muestra foco de teclado", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await gotoTrajectory(page);
  const trigger = page.getByRole("button", { name: /Arquitecta de software/ });
  const reader = page.locator('[data-contract="timeline-reader"]');
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(reader).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await expect(reader).toBeVisible();
  await expect(trigger).toHaveCSS("box-shadow", "none");
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Tab");
  const next = page.getByRole("button", { name: /Ingeniera de plataforma/ });
  await expect(next).toBeFocused();
  await expect(next).not.toHaveCSS("box-shadow", "none");
  await page.keyboard.press("Shift+Tab");
  await expect(trigger).toBeFocused();
  await expect(trigger).not.toHaveCSS("box-shadow", "none");
  for (const key of ["Enter", "Space"]) {
    await page.keyboard.press("Escape");
    await page.keyboard.press(key);
    await expect(reader).toBeVisible();
    await expect(trigger).toBeFocused();
    await expect(trigger).not.toHaveCSS("box-shadow", "none");
  }
});

test("el breakpoint conserva el detalle cerrado y el foco de Cerrar cuando sigue disponible", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await gotoTrajectory(page);
  await page.getByRole("button", { name: "Proyectos", exact: true }).click();
  const reader = page.locator('[data-contract="timeline-reader"]');
  const instance = await reader.elementHandle();
  await expect(reader).toBeHidden();
  await page.setViewportSize({ width: 360, height: 800 });
  const trigger = page.getByRole("button", { name: /Proyecto Vigente/ });
  await expect(trigger).toHaveAttribute("aria-pressed", "false");
  await expect(reader).toBeHidden();
  await trigger.click();
  expect(await trigger.evaluate(node => node.nextElementSibling?.dataset.contract)).toBe("timeline-reader");
  await page.setViewportSize({ width: 1440, height: 900 });
  const close = page.getByRole("button", { name: "Cerrar", exact: true });
  await close.focus();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(close).toBeFocused();
  await expect(close).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(reader).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(reader).toBeHidden();
  await expect(trigger).toHaveAttribute("aria-pressed", "false");
  expect(await instance.evaluate(node => node.isConnected)).toBe(true);
});

function timelineEndpoints(list) {
  const style = getComputedStyle(list, "::before");
  const origin = list.getBoundingClientRect();
  const nodes = [...list.querySelectorAll('[data-timeline-category]:not([hidden]) .milestone__trigger .milestone__node')].map((node) => {
    const box = node.getBoundingClientRect();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  });
  const x = origin.x + list.clientLeft + parseFloat(style.left) - list.scrollLeft + parseFloat(style.width) / 2;
  const y = origin.y + list.clientTop + parseFloat(style.top) - list.scrollTop;
  return { display: style.display, start: { x, y }, end: { x, y: y + parseFloat(style.height) }, nodes };
}

async function expectTimelineConnected(rail) {
  await expect.poll(async () => {
    const line = await rail.evaluate(timelineEndpoints);
    return Math.max(Math.abs(line.start.x - line.nodes[0].x), Math.abs(line.start.y - line.nodes[0].y),
      Math.abs(line.end.x - line.nodes.at(-1).x), Math.abs(line.end.y - line.nodes.at(-1).y));
  }).toBeLessThan(1);
}

for (const viewport of [{ width: 1366, height: 768 }, { width: 1440, height: 900 }]) {
  test(`timeline y detalle corto retiran señales cuando no hay overflow en ${viewport.width} × ${viewport.height}`, async ({ page }) => {
    test.info().annotations.push({ type: "fuente", description: "fictitious-resume.json; Todo → Formación → Todo; detalle corto y un resultado; B02" });
    await page.setViewportSize(viewport);
    await gotoTrajectory(page);
    await page.evaluate(() => document.fonts.ready);
    const rail = page.getByRole("list", { name: "Hitos de la trayectoria", exact: true });
    await page.getByRole("button", { name: "Todo", exact: true }).click();
    await page.getByRole("button", { name: /Arquitecta de software/ }).click();
    const gradient = rail.locator("..").locator(':scope > [aria-hidden="true"]');
    const body = page.locator('[data-contract="timeline-reader-body"]');
    const bodyGradient = body.locator("..").locator(':scope > .timeline__scroll-gradient');
    const transparent = "rgba(0, 0, 0, 0) rgba(0, 0, 0, 0)";
    await expect(bodyGradient).toBeHidden();
    await body.hover();
    await expect(body).toHaveCSS("scrollbar-color", transparent);
    await expect.poll(() => body.evaluate((element) => element.scrollHeight - element.clientHeight)).toBeLessThanOrEqual(1);
    await page.screenshot({ path: test.info().outputPath("desktop-short-detail.png"), fullPage: true });
    // Un título más largo representa contenido variable de la fuente y hace necesario recorrer el timeline.
    await rail.locator("h3").first().evaluate((element) => { element.textContent += " con especialización en plataformas distribuidas y proyectos de integración ".repeat(8); });
    await expect.poll(() => rail.evaluate((element) => element.scrollHeight - element.clientHeight)).toBeGreaterThan(1);
    await page.mouse.move(0, 0);
    await expect(gradient).toBeVisible();
    await expect(rail).toHaveCSS("scrollbar-color", transparent);
    const surface = await rail.evaluate((element) => ({ x: element.getBoundingClientRect().x, width: element.clientWidth }));
    const overlay = await gradient.boundingBox();
    expect(overlay.x).toBe(surface.x);
    expect(overlay.width).toBe(surface.width);
    await rail.hover();
    await expect(rail).not.toHaveCSS("scrollbar-color", transparent);
    await rail.click({ position: { x: 2, y: 2 } });
    await page.mouse.move(0, 0);
    await expect(rail).toHaveCSS("scrollbar-color", transparent);
    await page.getByRole("button", { name: "Proyectos", exact: true }).focus();
    await page.keyboard.press("Tab");
    await expect(rail.locator('[data-contract="milestone-trigger"]').first()).toBeFocused();
    await expect(rail).not.toHaveCSS("scrollbar-color", transparent);
    for (let index = 1; index < 6; index++) await page.keyboard.press("Tab");
    await expect(gradient).toBeHidden();
    await expect(rail.locator('[data-contract="milestone-trigger"]').last()).toBeInViewport();
    for (let index = 1; index < 6; index++) await page.keyboard.press("Shift+Tab");
    await expect(gradient).toBeVisible();
    await page.getByRole("button", { name: "Formación", exact: true }).click();
    await expect(rail.locator('[data-timeline-category]:not([hidden])')).toHaveCount(1);
    await expect.poll(() => rail.evaluate((element) => element.scrollHeight - element.clientHeight)).toBeLessThanOrEqual(1);
    await expect(gradient).toBeHidden();
    await expect(bodyGradient).toBeHidden();
    await expect(body).toHaveAccessibleName(/Lectura del hito:.*Grado en Ingeniería/);
    await rail.hover();
    await expect(rail).toHaveCSS("scrollbar-color", transparent);
    await body.hover();
    await expect(body).toHaveCSS("scrollbar-color", transparent);
    await page.getByRole("button", { name: "Todo", exact: true }).click();
    await expect(gradient).toBeVisible();
  });
}

for (const viewport of [
  { width: 1366, height: 768 }, { width: 1440, height: 900 },
  { width: 360, height: 800 }, { width: 390, height: 844 },
]) {
  test(`la geometría del hito permanece estable al seleccionar en ${viewport.width} × ${viewport.height}`, async ({ page }) => {
    test.info().annotations.push({ type: "fuente", description: "fictitious-resume.json; Todo; Inter local cargada" });
    await page.setViewportSize(viewport);
    await gotoTrajectory(page);
    await page.evaluate(() => document.fonts.ready);
    const trigger = page.getByRole("button", { name: /Proyecto de Empate/ });
    await page.getByRole("button", { name: "Todo", exact: true }).click();
    const measure = () => trigger.evaluate((button) => {
      const rect = (element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return { x, y, width, height };
      };
      return {
        button: rect(button), title: rect(button.querySelector("h3")),
        node: rect(button.querySelector(".milestone__node")),
        period: rect(button.querySelector(".milestone__period--compact")),
        surface: rect(button.querySelector(".milestone__surface")),
        border: getComputedStyle(button.querySelector(".milestone__surface")).borderTopWidth,
      };
    });
    await trigger.scrollIntoViewIfNeeded();
    const before = await measure();
    await trigger.click();
    const after = await measure();
    for (const part of ["button", "title", "surface", "node"]) {
      expect(after[part].width).toBe(before[part].width);
      expect(after[part].height).toBe(before[part].height);
    }
    expect(before.border).toBe("1px");
    expect(after.border).toBe("1px");
    expect(after.node.width).toBe(20);
    expect(after.title.width).toBeGreaterThan(viewport.width >= 1024 ? 170 : 190);
    expect(after.node.x + after.node.width).toBeLessThan(after.title.x);
    if (viewport.width >= 1024) {
      expect(after.period.y + after.period.height).toBeLessThanOrEqual(after.surface.y);
      const openPeriod = await page.getByRole("button", { name: /Arquitecta de software/ }).locator(".milestone__period--compact").boundingBox();
      expect(openPeriod.height).toBeLessThanOrEqual(20);
    } else {
      expect(after.period.y + after.period.height).toBeLessThanOrEqual(after.surface.y);
    }
    await expect(trigger.locator(".milestone__period--compact")).toHaveText("2021 – 2022");
    await expect(page.locator('[data-contract="timeline-reader"]')).toContainText("1 de enero de 2021 - 31 de diciembre de 2022");
    await page.getByRole("button", { name: /Arquitecta de software/ }).click();
    const deselected = await measure();
    expect(deselected.title.width).toBe(before.title.width);
    expect(deselected.button.height).toBe(before.button.height);
    await page.screenshot({ path: test.info().outputPath("timeline.png"), fullPage: true });
  });

  test(`la línea conecta los nodos visibles sin slots residuales en ${viewport.width} × ${viewport.height}`, async ({ page }) => {
    test.info().annotations.push({ type: "fuente", description: "fictitious-resume.json; Todo → Formación → Proyectos → Todo; Inter local" });
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    let releaseFonts;
    const fontsAvailable = new Promise((resolve) => { releaseFonts = resolve; });
    await page.route(/\.(woff2?)$/, async (route) => {
      await fontsAvailable;
      await route.continue();
    });
    await gotoTrajectory(page, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Todo", exact: true }).click();
    const rail = page.locator('[data-contract="timeline-rail"]');
    const endpoints = () => rail.evaluate(timelineEndpoints);
    const expectConnected = () => expectTimelineConnected(rail);
    await expect(page.locator('[data-contract="milestone-trigger"]').first()).toBeVisible();
    await expectConnected();
    releaseFonts();
    await page.evaluate(() => document.fonts.ready);
    await expectConnected();
    await page.locator('[data-contract="milestone-trigger"]').last().click();
    await expectConnected();
    await page.getByRole("button", { name: /Proyecto Vigente/ }).click();
    await expectConnected();
    await page.getByRole("button", { name: "Formación", exact: true }).click();
    await expect.poll(async () => (await endpoints()).display).toBe("none");
    await page.getByRole("button", { name: "Proyectos", exact: true }).click();
    await expectConnected();
    const measureGaps = () => rail.evaluate((list) => {
      const items = [...list.querySelectorAll('[data-timeline-category]:not([hidden])')];
      return items.slice(1).map((item, index) => {
        const previousContent = items[index].querySelector('[data-contract="timeline-reader"]')
          ?? items[index].querySelector("button");
        return item.querySelector("button").getBoundingClientRect().top - previousContent.getBoundingClientRect().bottom;
      });
    });
    for (const gap of await measureGaps()) expect(gap).toBeCloseTo(20, 0);
    const last = page.getByRole("button", { name: /Proyecto de Empate/ });
    await last.click();
    await expectConnected();
    for (const gap of await measureGaps()) expect(gap).toBeCloseTo(20, 0);
    await page.getByRole("button", { name: "Todo", exact: true }).click();
    await expectConnected();
    // Cambio de contenido visible: el wrapping desplaza el centro del nodo sin cambiar el viewport.
    await last.locator("h3").evaluate((heading) => { heading.textContent += " con un título más largo que ocupa varias líneas y conserva todo su contenido"; });
    await expectConnected();
    await page.setViewportSize({ width: viewport.width >= 1024 ? 390 : 1366, height: 844 });
    await expectConnected();
  });
}

for (const viewport of [
  { width: 1366, height: 768 }, { width: 1440, height: 900 },
  { width: 360, height: 800 }, { width: 390, height: 844 },
]) {
  test(`los filtros compactos no se recortan y separan foco y selección en ${viewport.width} × ${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await gotoTrajectory(page);
    await page.evaluate(() => document.fonts.ready);
    const filters = page.getByRole("group", { name: "Filtrar trayectoria" });
    const options = filters.getByRole("button");
    const boxes = await options.evaluateAll((buttons) => buttons.map((button) => {
      const { x, y, width, height } = button.getBoundingClientRect();
      return { x, y, width, height };
    }));
    for (const box of boxes) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
      expect(box.height).toBeLessThanOrEqual(32);
    }
    for (let index = 1; index < boxes.length; index++) {
      const previous = boxes[index - 1];
      const current = boxes[index];
      if (current.y === previous.y) expect(current.x - previous.x - previous.width).toBeCloseTo(8, 0);
      else expect(current.y - previous.y - previous.height).toBeCloseTo(8, 0);
    }
    const all = page.getByRole("button", { name: "Todo", exact: true });
    await all.click();
    await expect(all).toHaveCSS("background-color", "rgb(203, 213, 225)");
    await all.focus();
    await page.keyboard.press("Tab");
    const work = page.getByRole("button", { name: "Experiencia profesional", exact: true });
    await expect(work).toBeFocused();
    await expect(work).toHaveAttribute("aria-pressed", "false");
    await expect(work).toHaveCSS("box-shadow", "rgb(201, 190, 166) 0px 0px 0px 1px inset");
    await page.keyboard.press("Space");
    await expect(work).toHaveCSS("background-color", "rgb(224, 179, 84)");
    await expect(work).toHaveCSS("box-shadow", "rgb(7, 19, 26) 0px 0px 0px 1px inset");
    const first = page.getByRole("button", { name: /Arquitecta de software/ });
    await first.focus();
    await expect(first).toHaveCSS("outline-style", "none");
    await expect(first).toHaveCSS("outline-offset", "0px");
    await expect(first).toHaveCSS("box-shadow", "rgb(201, 190, 166) 0px 0px 0px 1px inset");
    await page.keyboard.press("Enter");
    await expect(first).toHaveAttribute("aria-pressed", "true");
    await expect(work).toHaveCSS("box-shadow", "rgba(0, 0, 0, 0.05) 0px 1px 2px 0px");
    await page.getByRole("button", { name: "Proyectos", exact: true }).click();
    await expect(page.getByRole("button", { name: "Proyectos", exact: true })).toHaveCSS("background-color", "rgb(129, 140, 248)");
    await page.getByRole("button", { name: "Formación", exact: true }).click();
    await expect(page.getByRole("button", { name: "Formación", exact: true })).toHaveCSS("background-color", "rgb(45, 212, 191)");
  });
}

test("la identidad desktop permite leer todo el contenido y muestra la barra solo por overflow y hover o teclado", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 400 });
  await gotoTrajectory(page);
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator(".profile-hero");
  const transparent = "rgba(0, 0, 0, 0) rgba(0, 0, 0, 0)";
  await expect.poll(() => hero.evaluate((element) => element.scrollHeight - element.clientHeight)).toBeGreaterThan(1);
  await expect(hero).toHaveCSS("scrollbar-width", "thin");
  await expect(hero).toHaveCSS("scrollbar-gutter", "stable");
  await page.mouse.move(0, 0);
  await expect(hero).toHaveCSS("scrollbar-color", transparent);
  await hero.hover();
  await expect(hero).not.toHaveCSS("scrollbar-color", transparent);
  await hero.click({ position: { x: 2, y: 2 } });
  await page.mouse.move(0, 0);
  await expect(hero).toHaveCSS("scrollbar-color", transparent);
  await page.locator("body").click({ position: { x: 0, y: 0 } });
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Leer CV web", exact: true })).toBeFocused();
  await expect(hero).not.toHaveCSS("scrollbar-color", transparent);
  await hero.evaluate((element) => element.scrollTo({ top: element.scrollHeight }));
  await expect(hero.getByText("Movimiento reducido compatible", { exact: true })).toBeInViewport();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect.poll(() => hero.evaluate((element) => element.scrollHeight - element.clientHeight)).toBeLessThanOrEqual(1);
  await hero.hover();
  await expect(hero).toHaveCSS("scrollbar-color", transparent);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(hero).toHaveCSS("overflow-y", "visible");
});

test("el detalle cambia el acento y los metadatos sin conservar valores del hito anterior", async ({ page }) => {
  await gotoTrajectory(page);
  await page.getByRole("button", { name: "Todo", exact: true }).click();
  const reader = page.locator('[data-contract="timeline-reader"]');
  for (const [name, color, labelColor, role] of [
    [/Arquitecta de software/, "rgb(224, 179, 84)", "rgb(245, 198, 103)", "Rol: Arquitecta de software"],
    [/Proyecto Vigente/, "rgb(129, 140, 248)", "rgb(165, 180, 252)", "Rol: Responsable técnica"],
    [/Grado en Ingeniería/, "rgb(45, 212, 191)", "rgb(94, 234, 212)", null],
    [/Arquitecta de software/, "rgb(224, 179, 84)", "rgb(245, 198, 103)", "Rol: Arquitecta de software"],
  ]) {
    await page.getByRole("button", { name }).click();
    await expect(reader.locator(".milestone__category")).toHaveCSS("color", labelColor);
    for (const heading of await reader.getByRole("heading", { level: 4 }).all()) {
      await expect(heading).toHaveCSS("color", color);
      await expect(heading).toHaveCSS("text-transform", "uppercase");
    }
    const bullet = reader.locator(".milestone__highlights li").first();
    expect(await bullet.evaluate((element) => {
      const style = getComputedStyle(element, "::before");
      return { color: style.backgroundColor, width: style.width, height: style.height };
    })).toEqual({ color, width: "8px", height: "8px" });
    await expect(reader.getByRole("heading", { name: /^Roles?$/ })).toHaveCount(0);
    if (role) await expect(reader.getByText(role, { exact: true })).toBeVisible();
    else await expect(reader.locator(".milestone__role")).toHaveCount(0);
  }
  await expect(reader).toContainText("enero de 2025 - Actualidad");
  await expect(reader).not.toContainText("Responsable técnica");
});

test("la experiencia interactiva compone identidad y trayectoria en columnas en desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoTrajectory(page);

  const hero = page.getByRole("heading", { name: "Alicia Ejemplo" });
  const timeline = page.getByRole("region", { name: "Trayectoria" });
  const readLink = page.getByRole("link", { name: "Leer CV web" });
  const navigation = page.getByRole("navigation", { name: "Navegación del perfil" });
  await expect(navigation).toHaveCount(0);
  await expect(navigation.getByRole("link", { name: "Trayectoria", exact: true })).toHaveCount(0);

  await expect(page.getByRole("main")).toHaveCSS("display", "grid");
  await expect(page.getByRole("heading", { name: "Alicia Ejemplo" })).toBeInViewport();
  await expect(page.getByRole("heading", { name: "Alicia Ejemplo" })).toHaveCSS(
    "font-family",
    /Newsreader/,
  );
  await expect(page.locator(".profile-hero__role")).toHaveText("Especialista en sistemas ficticios");
  await expect(page.locator(".profile-hero__role")).toBeInViewport();
  await expect(readLink).toBeInViewport();
  await expect(readLink).toHaveCSS("font-family", /Inter/);
  await expect(page.getByRole("link", { name: "Contactar" })).toBeInViewport();

  const [heroBox, timelineBox] = await Promise.all([
    hero.boundingBox(),
    timeline.boundingBox(),
  ]);

  expect(heroBox).not.toBeNull();
  expect(timelineBox).not.toBeNull();
  expect(timelineBox.x).toBeGreaterThan(heroBox.x + heroBox.width);

  await page.keyboard.press("Tab");
  await readLink.focus();
  await expect(readLink).toBeFocused();
  await expect(readLink).toHaveCSS("box-shadow", "rgb(201, 190, 166) 0px 0px 0px 1px inset");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/profile-site\/read\/$/);
});

test.describe("en mobile", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("la identidad mantiene CTAs y la trayectoria consecutiva tras el despliegue", async ({
    page,
  }) => {
    await gotoTrajectory(page);

    const hero = page.getByRole("heading", { name: "Alicia Ejemplo" });
    const timeline = page.getByRole("region", { name: "Trayectoria" });

    await expect(page.getByRole("heading", { name: "Alicia Ejemplo" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Leer CV web" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Contactar" })).toBeVisible();
    await expect(page.getByRole("main")).toHaveCSS("display", "block");

    const [heroBox, timelineBox] = await Promise.all([
      hero.boundingBox(),
      timeline.boundingBox(),
    ]);

    expect(heroBox).not.toBeNull();
    expect(timelineBox).not.toBeNull();
    expect(timelineBox.y).toBeGreaterThan(heroBox.y);

    await expect(page.getByRole("heading", { name: "Trayectoria" })).toBeInViewport();
  });
});

test("la experiencia interactiva conserva el arbol completo al desactivar JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();

  await page.goto(test.info().project.use.baseURL);

  await expect(page.getByRole("heading", { name: "Alicia Ejemplo" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Leer CV web" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Contactar" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Explorar trayectoria" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Trayectoria" })).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Trayectoria" }).getByRole("article"),
  ).toHaveCount(6);
  await expect(page.locator('[data-contract="timeline-filters"]')).toBeHidden();
  await expect(page.locator('[data-contract="timeline-reader"]')).toHaveCount(0);
  await expect(page.getByRole("radio")).toHaveCount(0);

  await context.close();
});

test("el fallback desktop no muestra un lector y conserva todos los detalles", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  await page.goto(test.info().project.use.baseURL);

  await expect(page.locator('[data-contract="timeline-reader"]')).toHaveCount(0);
  await expect(
    page.getByRole("article").filter({ hasText: "Arquitecta de software" }),
  ).toContainText("Redujo el tiempo de entrega.");
  await expect(
    page.getByRole("article").filter({ hasText: "Proyecto Vigente" }),
  ).toContainText("Node.js");

  await context.close();
});

test("el filtro inicial muestra Experiencia sin abrir el detalle desktop", async ({ page }) => {
  await gotoTrajectory(page);

  const filters = page.getByRole("group", { name: "Filtrar trayectoria" });

  await expect(filters).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Experiencia profesional", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(filters.getByRole("button")).toHaveCount(4);
  await expect(page.locator("[data-timeline-category]")).toHaveCount(6);
  await expect(page.locator("[data-timeline-category]:not([hidden])")).toHaveCount(2);
  await expect(page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]')).toHaveCount(0);
  await expect(page.locator('[data-contract="timeline-reader"]')).toBeHidden();
});

test("los filtros muestran cada categoria y anuncian el resultado sin persistirlo", async ({
  page,
}) => {
  await gotoTrajectory(page);

  const status = page.getByRole("status");
  const timeline = page.getByRole("region", { name: "Trayectoria" });
  const initialUrl = page.url();
  const initialBrowserState = await page.evaluate(() => ({
    historyLength: window.history.length,
    localStorage: Object.entries(window.localStorage),
    sessionStorage: Object.entries(window.sessionStorage),
  }));

  for (const [filterValue, label, count, announcement] of [
    [
      "work",
      "Experiencia profesional",
      2,
      "Se muestran 2 hitos de experiencia profesional.",
    ],
    ["projects", "Proyectos", 3, "Se muestran 3 hitos de proyectos."],
    ["education", "Formación", 1, "Se muestra 1 hito de formación."],
    ["all", "Todo", 6, "Se muestran 6 hitos de toda la trayectoria."],
  ]) {
    await page.getByRole("button", { name: label, exact: true }).click();

    await expect(page.locator("[data-timeline-category]:not([hidden])")).toHaveCount(
      count,
    );
    await expect(timeline.locator('[data-contract="timeline-rail"]').getByRole("article")).toHaveCount(count);
    if (filterValue !== "all") {
      await expect(
        timeline.locator(`[data-timeline-category="${filterValue}"]:not([hidden])`),
      ).toHaveCount(count);
    }
    await expect(status).toHaveText(announcement);
    await expect(page).toHaveURL(initialUrl);
    expect(
      await page.evaluate(() => ({
        historyLength: window.history.length,
        localStorage: Object.entries(window.localStorage),
        sessionStorage: Object.entries(window.sessionStorage),
      })),
    ).toEqual(initialBrowserState);
  }

  await page.reload();
  await page.getByRole("button", { name: /Explorar trayectoria/ }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-career-deploying");

  await expect(
    page.getByRole("button", { name: "Experiencia profesional", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-timeline-category]:not([hidden])")).toHaveCount(2);
  await expect(page.locator('[data-contract="milestone-trigger"]').first()).toHaveAttribute("aria-pressed", "false");
});

test("el teclado cambia el filtro y conserva el foco sin desplazar el documento", async ({
  page,
}) => {
  await gotoTrajectory(page);

  const allFilter = page.getByRole("button", { name: "Todo", exact: true });
  const workFilter = page.getByRole("button", {
    name: "Experiencia profesional",
    exact: true,
  });
  const timeline = page.getByRole("region", { name: "Trayectoria" });
  const rail = page.locator('[data-contract="timeline-rail"]');
  const initialScrollTop = await page.evaluate(() => window.scrollY);

  await allFilter.click();
  await rail.evaluate((element) => element.scrollTo({ top: element.scrollHeight }));
  expect(await rail.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

  await allFilter.focus();
  await page.keyboard.press("Tab");
  await expect(workFilter).toBeFocused();
  await expect(allFilter).toHaveAttribute("aria-pressed", "true");
  await expect(rail.getByRole("article")).toHaveCount(6);
  await page.keyboard.press("Enter");

  await expect(workFilter).toHaveAttribute("aria-pressed", "true");
  await expect(workFilter).toBeFocused();
  await expect(workFilter).toBeInViewport();
  await expect(page.getByRole("status")).toHaveText(
    "Se muestran 2 hitos de experiencia profesional.",
  );
  await expect(rail.getByRole("article")).toHaveCount(2);
  await expect(timeline.locator("[data-timeline-category]").first()).toHaveAttribute(
    "data-timeline-category",
    "work",
  );
  expect(await page.evaluate(() => window.scrollY)).toBe(initialScrollTop);
  await expect(rail.locator('[data-contract="milestone-trigger"][aria-pressed="true"]')).toHaveCount(0);
  await page.keyboard.press("Tab");
  const educationFilter = page.getByRole("button", { name: "Formación", exact: true });
  await expect(educationFilter).toBeFocused();
  await expect(workFilter).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Space");
  await expect(educationFilter).toHaveAttribute("aria-pressed", "true");
  await expect(educationFilter).toBeFocused();
  await expect(page.getByRole("status")).toHaveText("Se muestra 1 hito de formación.");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Proyectos", exact: true })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: /Grado en Ingeniería/ })).toBeFocused();
  await expect(rail).not.toBeFocused();
});

test.describe("con entrada touch", () => {
  test.use({ hasTouch: true });

  test("las barras de tablet parten ocultas, responden al scroll y vuelven al reposo", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 500 });
    await gotoTrajectory(page);
    await page.getByRole("button", { name: /Arquitecta de software/ }).click();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => matchMedia("(hover: hover) and (pointer: fine)").matches)).toBe(false);
    const surfaces = page.locator('.timeline__rail, [data-contract="timeline-reader-body"]');
    await page.locator('.timeline__rail h3').first().evaluate(node => { node.textContent += " con plataformas distribuidas".repeat(20); });
    await page.locator('[data-contract="milestone-detail"]').evaluate(node => { node.textContent += " Lectura extensa.".repeat(150); });
    const transparent = "rgba(0, 0, 0, 0) rgba(0, 0, 0, 0)";
    for (const surface of await surfaces.all()) {
      await expect.poll(() => surface.evaluate((node) => node.scrollHeight - node.clientHeight)).toBeGreaterThan(1);
      await expect(surface).toHaveCSS("scrollbar-color", transparent);
      await surface.evaluate((node) => { node.scrollTop = 20; });
      await expect(surface).not.toHaveCSS("scrollbar-color", transparent);
      await expect.poll(() => surface.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);
      await expect(surface).toHaveCSS("scrollbar-color", transparent);
    }
    await page.keyboard.press("Tab");
    const body = page.locator('[data-contract="timeline-reader-body"]');
    await body.focus();
    await expect(body).not.toHaveCSS("scrollbar-color", transparent);
  });

  test("el filtro responde al toque", async ({ page }) => {
    await gotoTrajectory(page);

    await page.getByRole("button", { name: "Proyectos", exact: true }).tap();

    await expect(page.locator("[data-timeline-category]:not([hidden])")).toHaveCount(3);
  });
});

test.describe("lector lateral desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

  test("abre un detalle por clic, Enter o Espacio, conserva la repetición y cierra con Escape", async ({
    page,
  }) => {
    await gotoTrajectory(page);

    await page.getByRole("button", { name: "Todo", exact: true }).click();
    const firstMilestone = page
      .locator('[data-contract="milestone-trigger"]')
      .filter({ hasText: "Arquitecta de software" });
    const secondMilestone = page
      .locator('[data-contract="milestone-trigger"]')
      .filter({ hasText: "Proyecto Vigente" });
    const reader = page.locator('[data-contract="timeline-reader"]');
    const rail = page.locator('[data-contract="timeline-rail"]');

    await expect(firstMilestone).toHaveAttribute("aria-pressed", "false");
    await expect(reader).toBeHidden();
    await expect(firstMilestone).toHaveAccessibleName(/Experiencia.*Arquitecta de software.*Laboratorio Vigente.*enero de 2025.*Actualidad/);
    await expect(firstMilestone).not.toHaveAttribute("aria-expanded");

    await firstMilestone.click({ force: true });
    const initialRailBox = await rail.boundingBox();

    await expect(firstMilestone).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]'),
    ).toHaveCount(1);
    await expect(reader).toBeVisible();
    await expect(reader.locator(".milestone__category")).toHaveText("Experiencia");
    await expect(reader).toContainText("Arquitecta de software");
    await expect(reader).toContainText("Laboratorio Vigente");
    await expect(reader).toContainText("enero de 2025 - Actualidad");
    expect(await rail.boundingBox()).toEqual(initialRailBox);

    await secondMilestone.click({ force: true });

    await expect(firstMilestone).toHaveAttribute("aria-pressed", "false");
    await expect(secondMilestone).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]'),
    ).toHaveCount(1);
    await expect(reader).toContainText("Proyecto Vigente");

    await firstMilestone.focus();
    await page.keyboard.press("Enter");
    await expect(firstMilestone).toHaveAttribute("aria-pressed", "true");
    await expect(firstMilestone).toBeFocused();
    await secondMilestone.focus();
    await page.keyboard.press("Space");

    await expect(reader).toBeVisible();
    await expect(secondMilestone).toHaveAttribute("aria-pressed", "true");
    await expect(secondMilestone).toBeFocused();
    await page.keyboard.press("Space");
    await expect(secondMilestone).toHaveAttribute("aria-pressed", "true");
    expect(await rail.boundingBox()).toEqual(initialRailBox);

    await secondMilestone.focus();
    await page.keyboard.press("Enter");
    await expect(reader).toBeVisible();
    await page.keyboard.press("Escape");

    await expect(reader).toBeHidden();
    await expect(secondMilestone).toHaveAttribute("aria-pressed", "false");
    await expect(secondMilestone).toBeFocused();
    await expect(page.getByRole("button", { name: /Cerrar|Pausar|Reanudar/ })).toHaveCount(0);
  });

  test("un filtro compatible conserva el detalle y uno excluyente selecciona el primer resultado", async ({
    page,
  }) => {
    await gotoTrajectory(page);

    const milestone = page
      .locator('[data-contract="milestone-trigger"]')
      .filter({ hasText: "Arquitecta de software" });
    const reader = page.locator('[data-contract="timeline-reader"]');

    await milestone.click();
    const readerNode = await reader.elementHandle();
    const detailNode = await reader.locator('[data-contract="milestone-detail"]').elementHandle();
    const workFilter = page.getByRole("button", { name: "Experiencia profesional", exact: true });
    await workFilter.click();
    await expect(workFilter).toBeFocused();
    await expect(milestone).toHaveAttribute("aria-pressed", "true");
    expect(await detailNode.evaluate((node) => node.isConnected)).toBe(true);
    const projectsFilter = page.getByRole("button", { name: "Proyectos", exact: true });
    await projectsFilter.click();
    await expect(projectsFilter).toBeFocused();
    await expect(reader).toBeVisible();
    expect(await readerNode.evaluate((node) => node.isConnected)).toBe(true);
    expect(await detailNode.evaluate((node) => node.isConnected)).toBe(false);
    await expect(
      page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]'),
    ).toHaveCount(1);
    const firstProject = page.getByRole("button", { name: /Proyecto Vigente/ });
    await expect(firstProject).toHaveAttribute("aria-pressed", "true");
    await expect(reader).toContainText("Proyecto Vigente");
    await expect(reader).not.toContainText("Madrid");
    await expect(reader).not.toContainText("Redujo el tiempo de entrega.");
    await expect(page.getByRole("status")).toHaveText(
      "Se muestran 3 hitos de proyectos.",
    );
    await page.keyboard.press("Tab");
    await expect(firstProject).toBeFocused();
    for (const label of ["Formación", "Todo", "Experiencia profesional", "Proyectos", "Formación"]) {
      const filter = page.getByRole("button", { name: label, exact: true });
      await filter.focus();
      await page.keyboard.press("Space");
      const filterValue = await filter.getAttribute("value");
      await expect(page.getByRole("group", { name: "Filtrar trayectoria" }).getByRole("button", { pressed: true })).toHaveCount(1);
      const selected = page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]');
      await expect(selected).toHaveCount(1);
      await expect(selected).toBeVisible();
      if (filterValue !== "all") {
        expect(await selected.evaluate((node) => node.closest("[data-timeline-category]").dataset.timelineCategory)).toBe(filterValue);
      }
    }
  });
});

for (const focusTarget of ["hito", "proyecto"]) {
  test(`el breakpoint conserva instancia, estado y foco real en ${focusTarget}`, async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await gotoTrajectory(page);
    await page.getByRole("button", { name: "Proyectos", exact: true }).click();
    const trigger = page.getByRole("button", { name: /Proyecto Vigente/ });
    await trigger.click();
    const reader = page.locator('[data-contract="timeline-reader"]');
    const readerNode = await reader.elementHandle();
    const detailNode = await reader.locator('[data-contract="milestone-detail"]').elementHandle();
    const focused = focusTarget === "hito" ? trigger : reader.getByRole("link", { name: "Ver proyecto", exact: true });
    await focused.focus();
    const focusedNode = await focused.elementHandle();
    const content = await reader.locator('[data-contract="timeline-reader-body"]').textContent();
    for (const viewport of [{ width: 360, height: 800 }, { width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      await expect(focused).toBeFocused();
      await page.setViewportSize(viewport);
      await expect(reader).toHaveAttribute("role", "region");
      await expect(page.getByRole("button", { name: "Proyectos", exact: true })).toHaveAttribute("aria-pressed", "true");
      await expect(trigger).toHaveAttribute("aria-pressed", "true");
      await expect(focused).toBeFocused();
      expect(await focusedNode.evaluate((node) => node === document.activeElement)).toBe(true);
      expect(await reader.locator('[data-contract="timeline-reader-body"]').textContent()).toBe(content);
      await expect(reader).toHaveCount(1);
      expect(await readerNode.evaluate((node) => node.isConnected)).toBe(true);
      expect(await detailNode.evaluate((node) => node.isConnected)).toBe(true);
      await expectTimelineConnected(page.locator('[data-contract="timeline-rail"]'));
      if (viewport.width < 1024) {
        expect(await trigger.evaluate((node) => node.nextElementSibling?.getAttribute("data-contract"))).toBe("timeline-reader");
      } else {
        expect(await reader.evaluate((node) => node.parentElement === document.querySelector("main") && node.nextElementSibling === document.querySelector(".timeline"))).toBe(true);
      }
    }
  });
}

test("la experiencia interactiva no contiene vulneraciones Axe de nivel AA", async ({
  page,
}) => {
  await gotoTrajectory(page);

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
});

test("el foco vuelve al hito si su acción de perfil desaparece al cruzar el breakpoint", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoTrajectory(page);
  const trigger = page.getByRole("button", { name: /Laboratorio Vigente/ });
  await trigger.click();

  for (const [name, viewport] of [
    ["CV web", { width: 390, height: 844 }],
    ["Leer CV web", { width: 1440, height: 900 }],
  ]) {
    const action = page.getByRole("link", { name, exact: true });
    await action.focus();
    await expect(action).toBeFocused();
    await page.setViewportSize(viewport);
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-pressed", "true");
  }
});

test("el foco del cuerpo desplazable del detalle retorna al hito al pasar a mobile", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await gotoTrajectory(page);
    await page.getByRole("button", { name: "Proyectos", exact: true }).click();
    const trigger = page.getByRole("button", { name: /Proyecto Vigente/ });
    await trigger.click();
    const scroller = page.locator('[data-contract="timeline-reader-body"]');
    await scroller.focus();
    await expect(scroller).toBeFocused();
    await page.setViewportSize({ width: 360, height: 800 });
    await expect(trigger).toBeFocused();
    await expect(scroller).toHaveAttribute("tabindex", "-1");
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(trigger).toBeFocused();
    await expect(scroller).toHaveAttribute("tabindex", "0");
});

test("las acciones comunican la activacion sin depender solo del color", async ({
  page,
}) => {
  await gotoTrajectory(page);

  for (const name of ["Leer CV web", "Descargar CV PDF", "Contactar"]) {
    const link = page.getByRole("link", { name, exact: true });
    const initial = await link.evaluate((element) => getComputedStyle(element).backgroundColor);
    await link.hover();
    await expect(link).toHaveCSS("text-decoration-line", "none");
    await expect(link).not.toHaveCSS("background-color", initial);
    await expect(link).toHaveCSS("box-shadow", "none");
    await page.mouse.down();
    await expect(link).toHaveCSS("background-color", "rgb(24, 53, 71)");
    await expect(link).toHaveCSS("text-decoration-line", "none");
    await expect(link).toHaveCSS("box-shadow", "rgb(148, 163, 184) 0px 0px 0px 2px inset");
    await page.mouse.move(0, 0);
    await page.mouse.up();
    await page.keyboard.press("Tab");
    await link.focus();
    await link.hover();
    await expect(link).toHaveCSS("box-shadow", "rgb(201, 190, 166) 0px 0px 0px 1px inset");
  }
});
