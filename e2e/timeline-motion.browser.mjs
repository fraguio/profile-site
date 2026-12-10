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

test("la portada con mosaico muestra el foco del teclado en colores forzados", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("./");
  const entrance = page.getByRole("button", { name: "Explorar trayectoria", exact: true });
  await expect(entrance).toBeVisible();

  for (const control of [
    page.getByRole("link", { name: "Leer CV web", exact: true }),
    page.getByRole("link", { name: "Descargar CV PDF", exact: true }),
    page.getByRole("link", { name: "Contactar", exact: true }),
    entrance,
  ]) {
    await page.keyboard.press("Tab");
    await expect(control).toBeFocused();
    await expect(control).not.toHaveCSS("outline-style", "none");
    expect(await control.evaluate(node => parseFloat(getComputedStyle(node).outlineWidth))).toBeGreaterThan(0);
  }
});

for (const partiallyVisible of [false, true]) {
  test(`el despliegue ${partiallyVisible ? "incluye las fichas parcialmente visibles" : "excluye las fichas ocultas"} en el borde de la portada`, async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 300 });
    await page.goto("./");
    await expect(page.getByRole("button", { name: "Explorar trayectoria", exact: true })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".profile-hero__role").evaluate(node => {
      node.textContent += " con plataformas distribuidas".repeat(15);
    });
    const position = await page.locator("main").evaluate((cover, partiallyVisible) => {
      const bounds = cover.getBoundingClientRect();
      const bottom = bounds.top + cover.clientTop + cover.clientHeight;
      const tiles = [...cover.querySelectorAll(".career-entry__tile")];
      // Colocar la fila a ambos lados del recorte, dentro del viewport.
      cover.scrollTop += tiles[0].getBoundingClientRect().top - bottom - (partiallyVisible ? -4 : 4);
      const prompt = cover.querySelector(".career-entry__prompt").getBoundingClientRect();
      return {
        x: prompt.left + prompt.width / 2,
        y: prompt.top + prompt.height / 2,
        top: tiles[0].getBoundingClientRect().top,
        bottom,
      };
    }, partiallyVisible);
    expect(position.top < position.bottom).toBe(partiallyVisible);
    expect(position.top).toBeLessThan(300);

    await page.mouse.click(position.x, position.y);

    await expect(page.locator(".career-flight")).toHaveCount(1);
    await page.evaluate(() => { for (const animation of document.getAnimations()) animation.pause(); });
    expect(await page.locator('.career-flight__signal[data-part="node"]').count()).toBe(partiallyVisible ? 2 : 0);
    await expect(page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]')).toHaveCount(0);
  });
}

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
    test(`Explorar con teclado finaliza en ${width < 1024 ? "la identidad" : "Trayectoria"} a ${width} px con ${reducedMotion}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion });
      await page.goto("./");
      for (let index = 0; index < 4; index++) await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name: /Explorar trayectoria/ })).toBeFocused();
      await page.keyboard.press("Enter");
      const destination = width < 1024 ? page.getByRole("heading", { level: 1 }) : page.getByRole("heading", { name: "Trayectoria", exact: true });
      await expect(destination).toBeFocused();
      await expect(destination).toBeInViewport();
      await expect(destination).not.toHaveCSS("outline-style", "none");
      const arrivalY = await page.evaluate(() => scrollY);
      await page.waitForTimeout(600);
      expect(await page.evaluate(() => scrollY)).toBe(arrivalY);
      await expect(page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]')).toHaveCount(0);
      if (reducedMotion === "reduce") expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      await page.keyboard.press("Tab");
      const next = width < 1024 ? page.getByRole("link", { name: "Leer CV web", exact: true }) : page.getByRole("button", { name: "Todo", exact: true });
      await expect(next).toBeFocused();
    });
  }
}

test.describe("resumen al terminar en una columna", () => {
  test.use({ hasTouch: true });

  test("activar movimiento reducido durante el despliegue lleva a la presentación del perfil", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("./");
    const entrance = page.getByRole("button", { name: "Explorar trayectoria", exact: true });
    const trajectory = page.getByRole("heading", { name: "Trayectoria", exact: true, includeHidden: true });
    await trajectory.evaluate(node => {
      window.trajectoryReceivedFocus = false;
      node.addEventListener("focus", () => { window.trajectoryReceivedFocus = true; });
    });
    await entrance.press("Enter");
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);

    await page.emulateMedia({ reducedMotion: "reduce" });

    const identity = page.getByRole("heading", { level: 1 });
    await expect(identity).toBeFocused();
    await expect(identity).toBeInViewport();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(page.getByRole("button", { name: "Experiencia profesional", exact: true })).toBeVisible();
    expect(await page.evaluate(() => window.trajectoryReceivedFocus)).toBe(false);
  });

  test("activar movimiento reducido durante la pausa muestra la presentación sin esperar la vuelta", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.clock.install({ time: new Date("2026-01-01T10:00:00Z") });
    await page.goto("./");
    const entrance = page.getByRole("button", { name: "Explorar trayectoria", exact: true });
    await expect(entrance).toBeVisible();
    // Pausar el reloj permite cambiar la preferencia antes del inicio de la vuelta.
    await page.clock.pauseAt(new Date("2026-01-01T10:01:00Z"));
    await entrance.press("Enter");
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
    await page.evaluate(() => { for (const animation of document.getAnimations()) animation.finish(); });
    await expect(page.getByRole("heading", { name: "Trayectoria", exact: true })).toBeFocused();

    await page.emulateMedia({ reducedMotion: "reduce" });

    const identity = page.getByRole("heading", { level: 1 });
    await expect(identity).toBeFocused();
    await expect(identity).toBeInViewport();
    expect(await page.evaluate(() => scrollY)).toBe(0);
  });

  for (const [width, height] of [[360, 800], [390, 844], [800, 360], [844, 390], [800, 1280], [900, 500], [900, 501], [960, 600]]) {
    test(`el toque espera la llegada y regresa al resumen a ${width} × ${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("./");
      await expect(page.locator(".profile-hero__summary")).toBeHidden();
      await page.locator(".career-entry__prompt").tap();
      await expect(page.locator(".career-flight")).toHaveCount(1);
      const arrivalY = await page.evaluate(() => {
        for (const animation of document.getAnimations()) {
          animation.pause();
          animation.currentTime = Number(animation.effect.getTiming().duration) - 1;
        }
        return scrollY;
      });
      // El fixture corto cabe entero en tablet vertical y no necesita desplazar el documento.
      if (height <= 844) expect(arrivalY).toBeGreaterThan(0);
      await expect(page.locator("#timeline-heading")).toBeInViewport();
      await page.waitForTimeout(240);
      expect(await page.evaluate(() => scrollY)).toBe(arrivalY);
      await page.evaluate(() => { for (const animation of document.getAnimations()) animation.finish(); });
      await expect(page.locator(".career-flight")).toHaveCount(0);
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      await expect(page.locator(".profile-hero__summary")).toBeInViewport();
      await expect(page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]')).toHaveCount(0);
      await expect(page.getByRole("button", { name: "Experiencia profesional", exact: true })).toHaveAttribute("aria-pressed", "true");
    });
  }

  for (const phase of ["wait", "return"]) {
    test(`Tab durante ${phase} cancela el regreso iniciado con teclado y conserva el foco del visitante`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("./");
      await page.locator(".career-entry").focus();
      await page.keyboard.press("Enter");
      await expect(page.locator(".career-flight")).toHaveCount(1);
      const arrivalY = await page.evaluate(() => scrollY);
      await page.evaluate(() => { for (const animation of document.getAnimations()) animation.finish(); });
      await expect(page.locator("#timeline-heading")).toBeFocused();
      if (phase === "return") await page.waitForFunction(y => scrollY < y - 10, arrivalY, { polling: "raf" });
      await page.keyboard.press("Tab");
      const filter = page.getByRole("button", { name: "Todo", exact: true });
      await expect(filter).toBeFocused();
      await page.waitForTimeout(1700);
      await expect(filter).toBeFocused();
      expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
    });
  }

  test("Tab durante el viaje conserva el nuevo foco al asentarse el Timeline", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("./");
    await page.locator(".career-entry").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".career-flight")).toHaveCount(1);
    await page.keyboard.press("Tab");
    await page.evaluate(() => { window.visitorFocus = document.activeElement; });
    await page.evaluate(() => { for (const animation of document.getAnimations()) animation.finish(); });
    await expect(page.locator(".career-flight")).toHaveCount(0);
    await page.waitForTimeout(1700);
    expect(await page.evaluate(() => document.activeElement === window.visitorFocus)).toBe(true);
  });

  for (const [phase, input] of [["flight", "pointerdown"], ["wait", "touchstart"], ["return", "wheel"]]) {
    test(`${input} cede el control durante ${phase}`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("./");
      await page.locator(".career-entry__prompt").tap();
      await expect(page.locator(".career-flight")).toHaveCount(1);
      const arrivalY = await page.evaluate(() => scrollY);
      if (phase !== "flight") {
        await page.evaluate(() => { for (const animation of document.getAnimations()) animation.finish(); });
        await expect(page.locator(".career-flight")).toHaveCount(0);
      }
      if (phase === "return") await page.waitForFunction(y => scrollY < y - 10, arrivalY, { polling: "raf" });
      if (input === "wheel") await page.mouse.wheel(0, 100);
      else if (input === "pointerdown") await page.mouse.click(5, 5);
      else await page.locator("body").dispatchEvent("touchstart");
      if (phase === "flight") await page.evaluate(() => { for (const animation of document.getAnimations()) animation.finish(); });
      await expect(page.locator(".career-flight")).toHaveCount(0);
      await page.waitForTimeout(1700);
      expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
      await page.locator("#timeline-heading").scrollIntoViewIfNeeded();
      await expect(page.locator("#timeline-heading")).toBeInViewport();
    });
  }

  test("el teclado durante la carga del movimiento cancela el regreso pendiente", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    let requested = false;
    let release;
    const loading = new Promise(resolve => { release = resolve; });
    await page.route("**/career-deployment.*.js", async route => {
      requested = true;
      await loading;
      await route.continue();
    });
    await page.goto("./");
    await page.locator(".career-entry__prompt").tap();
    await expect.poll(() => requested).toBe(true);
    await page.keyboard.press("Shift");
    release();
    await expect(page.locator(".career-flight")).toHaveCount(1);
    await page.evaluate(() => { for (const animation of document.getAnimations()) animation.finish(); });
    await expect(page.locator(".career-flight")).toHaveCount(0);
    await page.waitForTimeout(900);
    await expect(page.locator("#timeline-heading")).toBeInViewport();
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
  });

  for (const mode of ["reduce", "unavailable", "broken"]) {
    for (const input of ["touch", "keyboard"]) {
      test(`${mode} muestra directamente la identidad completa sin viaje con ${input}`, async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        let blocked = false;
        if (mode === "reduce") await page.emulateMedia({ reducedMotion: "reduce" });
        if (mode === "unavailable") await page.route("**/career-deployment.*.js", route => { blocked = true; return route.abort(); });
        if (mode === "broken") await page.addInitScript(() => { Element.prototype.animate = () => { throw new Error("Fallo de movimiento simulado"); }; });
        await page.goto("./");
        if (input === "keyboard") {
          await page.locator(".career-entry").focus();
          await page.keyboard.press("Enter");
        } else await page.locator(".career-entry__prompt").tap();
        await expect(page.locator("html")).toHaveAttribute("data-career-stage", "timeline");
        await expect(page.locator("html")).not.toHaveAttribute("data-career-deploying");
        expect(await page.evaluate(() => scrollY)).toBe(0);
        expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
        await expect(page.locator(".profile-hero__summary")).toBeInViewport();
        if (input === "keyboard") await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
        if (mode === "unavailable") expect(blocked).toBe(true);
        const trigger = page.getByRole("button", { name: /Arquitecta de software/ });
        await trigger.tap();
        await expect(page.locator('[data-contract="timeline-reader"]')).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(trigger).toBeFocused();
      });
    }
  }

  test.describe("escritorio en una columna", () => {
    test.use({ hasTouch: false });
    for (const height of [663, 918]) {
      test(`el clic regresa al resumen a 913 × ${height}`, async ({ page }) => {
        const width = 913;
        await page.setViewportSize({ width, height });
        await gotoTrajectory(page);
        await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
        await expect(page.locator(".profile-hero__summary")).toBeInViewport();
      });
    }
    for (const key of ["Enter", "Space"]) {
      test(`${key} regresa al resumen y permite continuar por las acciones del perfil`, async ({ page }) => {
        await page.setViewportSize({ width: 913, height: 663 });
        await page.goto("./");
        await page.locator(".career-entry").focus();
        await page.keyboard.press(key);
        await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
        await expect(page.locator(".profile-hero__summary")).toBeInViewport();
        expect(await page.evaluate(() => scrollY)).toBe(0);
        await page.keyboard.press("Tab");
        await expect(page.getByRole("link", { name: "Leer CV web", exact: true })).toBeFocused();
      });
    }
  });
});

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

for (const [from, to, visitorIntervenes] of [[390, 1440, false], [1440, 390, false], [390, 1440, true]]) {
  for (const unavailable of [false, true]) {
    test(`el foco ${visitorIntervenes ? "respeta la navegación del visitante" : "llega a Trayectoria"} tras cambiar de ${from} a ${to} px durante la carga${unavailable ? " fallida" : ""} del movimiento`, async ({ page }) => {
      await page.setViewportSize({ width: from, height: 844 });
      let requested = false;
      let release;
      const loading = new Promise(resolve => { release = resolve; });
      await page.route("**/career-deployment.*.js", async route => {
        requested = true;
        await loading;
        if (unavailable) await route.abort();
        else await route.continue();
      });
      try {
        await page.goto("./");
        await page.getByRole("button", { name: "Explorar trayectoria", exact: true }).press("Enter");
        await expect.poll(() => requested).toBe(true);
        const contact = page.getByRole("link", { name: "Contactar", exact: true });
        if (visitorIntervenes) {
          await page.keyboard.press("Shift+Tab");
          await contact.focus();
          await expect(contact).toBeFocused();
        }
        await page.setViewportSize({ width: to, height: 844 });
        // Dejar que el resize cancele la vuelta antes de resolver la carga.
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        release();

        await expect(page.locator("html")).toHaveAttribute("data-career-stage", "timeline");
        await expect(page.locator("html")).not.toHaveAttribute("data-career-deploying");
        const destination = visitorIntervenes ? contact : page.getByRole("heading", { name: "Trayectoria", exact: true });
        await expect(destination).toBeFocused();
        await expect(destination).toBeInViewport();
        await expect(page.getByRole("button", { name: "Experiencia profesional", exact: true })).toHaveAttribute("aria-pressed", "true");
        await expect(page.locator('[data-contract="milestone-trigger"][aria-pressed="true"]')).toHaveCount(0);
        await page.waitForTimeout(400);
        await expect(destination).toBeFocused();
        await expect(destination).toBeInViewport();
      } finally {
        release();
      }
    });
  }
}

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
