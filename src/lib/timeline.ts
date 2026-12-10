export {};

const pageDocument = document;
const root = pageDocument.documentElement;
const state = root.dataset;
const timeline = pageDocument.querySelector<HTMLElement>(".timeline");
const fallback = timeline?.cloneNode(true);
const entrance = pageDocument.querySelector<HTMLButtonElement>(".career-entry");
let geometryFrame = 0;

try {
const filters = pageDocument.querySelector<HTMLFieldSetElement>(
  '[data-contract="timeline-filters"]',
);
const status = pageDocument.querySelector<HTMLElement>(
  '[data-contract="timeline-filter-status"]',
);
const rail = pageDocument.querySelector<HTMLOListElement>(
  '[data-contract="timeline-rail"]',
);

if (filters && status && rail && state.timelineState !== "fallback") {
  const entries = [...rail.querySelectorAll<HTMLElement>("[data-timeline-category]")].map((item) => ({
    item,
    summary: item.querySelector<HTMLElement>('[data-contract="milestone-summary"]'),
    detail: item.querySelector<HTMLElement>('[data-contract="milestone-detail"]'),
    metadata: pageDocument.createElement("div"),
    trigger: pageDocument.createElement("button"),
  }));

  if (entries.length > 0 && entries.every(({ summary, detail }) => summary && detail)) {
    type Entry = typeof entries[number];
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hero = pageDocument.querySelector<HTMLElement>(".profile-hero");
    const cover = entrance?.closest<HTMLElement>(".interactive-experience");
    const experience = rail.parentElement!;
    // Prototipo F11: una región de lectura sustituye a la presentación en desktop.
    const reader = pageDocument.createElement("section");
    const readerArticle = pageDocument.createElement("article");
    const readerHeader = pageDocument.createElement("header");
    const readerFrame = pageDocument.createElement("div");
    const readerBody = pageDocument.createElement("div");
    const closeTemplate = pageDocument.querySelector<HTMLTemplateElement>('[data-contract="timeline-close-template"]')!;
    const closeButton = closeTemplate.content.querySelector("button")!.cloneNode(true) as HTMLButtonElement;
    const railFrame = pageDocument.createElement("div");
    railFrame.className = "timeline__rail-frame";
    rail.before(railFrame);
    railFrame.append(rail);
    const scrollers = [
      { surface: rail, frame: railFrame, gradient: pageDocument.createElement("span") },
      { surface: readerBody, frame: readerFrame, gradient: pageDocument.createElement("span") },
    ];
    for (const { frame, gradient } of scrollers) {
      gradient.className = "timeline__scroll-gradient";
      gradient.ariaHidden = "true";
      gradient.hidden = true;
      frame.append(gradient);
    }
    const initialFilter = filters.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')!;
    for (const { item } of entries) {
      item.hidden = initialFilter.value !== "all" && item.dataset.timelineCategory !== initialFilter.value;
    }
    let selected: Entry | undefined;

    function updateDetailState() {
      state.timelineDetailOpen = String(Boolean(selected));
      reader.inert = !selected;
      reader.ariaHidden = String(!selected);
    }

    function updateGeometry() {
      geometryFrame = 0;
      if (cover) {
        cover.dataset.scrollable = String(desktop.matches && state.careerStage === "cover" && cover.scrollHeight > cover.clientHeight + 1);
      }
      if (hero) {
        hero.dataset.scrollable = String(desktop.matches && hero.scrollHeight > hero.clientHeight + 1);
      }
      for (const { surface, gradient } of scrollers) {
        const overflow = desktop.matches && surface.scrollHeight > surface.clientHeight + 1;
        surface.dataset.scrollable = String(overflow);
        gradient.hidden = !overflow || surface.scrollHeight - surface.clientHeight - surface.scrollTop <= 1;
        gradient.style.width = `${surface.clientWidth}px`;
      }
      const nodes = entries.filter(({ item }) => !item.hidden)
        .map(({ trigger }) => trigger.querySelector<HTMLElement>(".milestone__node")!);
      rail!.style.setProperty("--timeline-line-display", nodes.length > 1 ? "block" : "none");
      if (nodes.length < 2) return;
      const origin = rail!.getBoundingClientRect();
      const first = nodes[0].getBoundingClientRect();
      const last = nodes.at(-1)!.getBoundingClientRect();
      const top = first.top + first.height / 2 - origin.top - rail!.clientTop + rail!.scrollTop;
      const left = first.left + first.width / 2 - origin.left - rail!.clientLeft + rail!.scrollLeft;
      rail!.style.setProperty("--timeline-line-top", `${top}px`);
      rail!.style.setProperty("--timeline-line-left", `${left - 0.75}px`);
      rail!.style.setProperty("--timeline-line-height", `${last.top + last.height / 2 - first.top - first.height / 2}px`);
    }

    function scheduleGeometry() {
      if (!geometryFrame) geometryFrame = requestAnimationFrame(updateGeometry);
    }

    reader.id = "timeline-detail";
    reader.role = "region";
    reader.className = "timeline__reader";
    reader.dataset.contract = "timeline-reader";
    readerArticle.className = "timeline__reader-content";
    readerHeader.dataset.contract = "timeline-reader-header";
    readerFrame.className = "timeline__reader-frame";
    readerBody.dataset.contract = "timeline-reader-body";
    readerBody.role = "region";
    readerFrame.prepend(readerBody);
    readerBody.append(readerHeader);
    readerArticle.append(closeButton, readerFrame);
    reader.append(readerArticle);

    function placeDetail() {
      const focused = pageDocument.activeElement;
      const returnToMilestone = !desktop.matches && (focused === readerBody || focused === rail);
      readerBody.tabIndex = desktop.matches && selected ? 0 : -1;
      rail!.tabIndex = -1;
      if (desktop.matches) {
        if (reader.parentElement !== timeline!.parentElement) timeline!.before(reader);
      } else if (!selected) {
        if (reader.parentElement !== experience) experience.append(reader);
      } else {
        selected.trigger.after(reader);
      }
      if (returnToMilestone) {
        selected?.trigger.focus({ preventScroll: true });
      } else if (focused instanceof HTMLElement && reader.contains(focused)) {
        focused.focus({ preventScroll: true });
      }
      updateDetailState();
      scheduleGeometry();
    }

    function select(entry: Entry) {
      if (entry.item.hidden) return;
      delete state.timelineFocusResting;
      if (selected) selected.trigger.ariaPressed = "false";
      selected = entry;
      reader.dataset.category = selected.item.dataset.timelineCategory;
      selected.trigger.ariaPressed = "true";
      const label = selected.trigger.ariaLabel;
      reader.ariaLabel = `Detalle del hito: ${label}`;
      readerBody.ariaLabel = `Lectura del hito: ${label}`;
      const metadata = selected.metadata.cloneNode(true);
      readerHeader.replaceChildren(...[...selected.trigger.children].map((child) => child.cloneNode(true)), metadata);
      readerBody.replaceChildren(readerHeader, selected.detail!);
      placeDetail();
      readerBody.scrollTop = 0;
    }

    function closeDetail() {
      if (!selected) return;
      const trigger = selected.trigger;
      trigger.ariaPressed = "false";
      selected = undefined;
      readerBody.tabIndex = -1;
      // Retiene el foco lógico sin señales causadas por el propio cierre.
      state.timelineFocusResting = "idle";
      trigger.focus({ preventScroll: true });
      updateDetailState();
      scheduleGeometry();
    }

    for (const entry of entries) {
      const { summary, detail, trigger } = entry;
      trigger.type = "button";
      trigger.className = "milestone__trigger";
      trigger.dataset.contract = "milestone-trigger";
      trigger.ariaPressed = "false";
      trigger.setAttribute("aria-controls", reader.id);
      trigger.ariaLabel = [...summary!.querySelectorAll(".milestone__category, h3, .milestone__entity, .milestone__period")]
        .map((element) => element.textContent?.trim().replace(/\s+/g, " ")).join(", ");
      entry.metadata.className = "milestone__metadata";
      entry.metadata.append(...summary!.querySelectorAll(".milestone__period, .milestone__location, .milestone__role, .milestone__project-link"));
      trigger.append(...summary!.childNodes);
      summary!.replaceWith(trigger);
      detail!.remove();
      trigger.addEventListener("click", () => {
        if (selected !== entry) select(entry);
      });
    }

    // Cada ficha conserva la referencia a su Hito, incluso si hay otras categorías antes.
    if (entrance && initialFilter.value === "work") {
      entrance.hidden = false;
      state.careerStage = "cover";
      timeline!.inert = true;

      let deploying = false;
      entrance.addEventListener("click", async (event) => {
        if (state.careerStage !== "cover" || deploying) return;
        deploying = true;
        const keyboard = event.detail === 0;
        let returnToSummary = !desktop.matches;
        const returnControl = new AbortController();
        if (returnToSummary) {
          const cancel = (event: Event) => returnControl.abort(event.type);
          for (const type of ["wheel", "touchstart", "touchmove", "pointerdown", "keydown", "resize"]) {
            window.addEventListener(type, cancel, { capture: true, passive: true, signal: returnControl.signal });
          }
        }
        // El gesto se carga al solicitarlo para respetar el budget de JavaScript inicial.
        let motion: typeof import("./career-deployment") | undefined;
        try {
          if (!reducedMotion.matches) motion = await import("./career-deployment");
        } catch {
          // Un fallo de carga conserva la exploración sin esperar un viaje.
        }
        returnToSummary &&= !desktop.matches;
        const restoreFocus = keyboard && pageDocument.activeElement === entrance &&
          (!returnControl.signal.aborted || returnControl.signal.reason === "resize");
        if (motion && !reducedMotion.matches) {
          try {
            motion.openCareer(entrance, updateGeometry, restoreFocus, returnToSummary ? returnControl : undefined);
            return;
          } catch {
            // Un fallo de movimiento conserva el contenido completo sin esperar un viaje.
          }
        }
        entrance.hidden = true;
        state.careerStage = "timeline";
        delete state.careerDeploying;
        timeline!.inert = false;
        if (restoreFocus) {
          pageDocument.getElementById(returnToSummary ? "profile-heading" : "timeline-heading")!.focus({ preventScroll: true });
        }
        // Sin viaje, una columna muestra directamente la identidad completa.
        if (returnToSummary && !returnControl.signal.aborted) window.scrollTo({ top: 0, behavior: "instant" });
        returnControl.abort();
        updateGeometry();
      });
    }

    filters.addEventListener("click", (event) => {
      const filter = event.target;
      if (!(filter instanceof HTMLButtonElement) || filter.name !== "timeline-filter") return;
      for (const option of filters!.querySelectorAll<HTMLButtonElement>('button[name="timeline-filter"]')) {
        option.ariaPressed = String(option === filter);
      }

      const visible = entries.filter(({ item }) => {
        item.hidden = filter.value !== "all" && item.dataset.timelineCategory !== filter.value;
        return !item.hidden;
      });
      if (selected?.item.hidden) select(visible[0]);
      const count = visible.length;
      status.textContent = `Se ${count === 1 ? "muestra" : "muestran"} ${count} ${count === 1 ? "hito" : "hitos"} de ${filter.dataset.timelineFilterLabel?.toLowerCase()}.`;
      scheduleGeometry();
    });

    root.classList.add("timeline-enhanced");
    filters.hidden = false;
    placeDetail();
    updateGeometry();
    const resizeObserver = new ResizeObserver(scheduleGeometry);
    if (cover) resizeObserver.observe(cover);
    if (entrance) resizeObserver.observe(entrance);
    if (hero) {
      resizeObserver.observe(hero);
      for (const child of hero.children) resizeObserver.observe(child);
    }
    for (const element of [rail, reader, readerBody, ...entries.flatMap(({ item, detail }) => [item, detail!])]) {
      resizeObserver.observe(element);
    }
    const contentObserver = new MutationObserver(scheduleGeometry);
    if (hero) contentObserver.observe(hero, { childList: true, characterData: true, subtree: true });
    contentObserver.observe(rail, { childList: true, characterData: true, subtree: true });
    contentObserver.observe(readerBody, { childList: true, characterData: true, subtree: true });
    for (const surface of [cover, hero, ...scrollers.map(({ surface }) => surface)]) {
      if (!surface) continue;
      let scrollIdleTimer = 0;
      surface.addEventListener("scroll", () => {
        scheduleGeometry();
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        surface.dataset.scrolling = "true";
        window.clearTimeout(scrollIdleTimer);
        scrollIdleTimer = window.setTimeout(() => { delete surface.dataset.scrolling; }, 700);
      }, { passive: true });
    }
    window.addEventListener("resize", scheduleGeometry);
    pageDocument.fonts.ready.then(scheduleGeometry);
    pageDocument.fonts.addEventListener("loadingdone", scheduleGeometry);
    desktop.addEventListener("change", placeDetail);
    // El navegador puede retirar el foco de una acción oculta antes del evento del breakpoint.
    cover?.addEventListener("focusout", ({ target, relatedTarget }) => {
      if (!relatedTarget && !(target as Element).getClientRects().length) {
        selected?.trigger.focus({ preventScroll: true });
      }
    });
    closeButton.addEventListener("click", closeDetail);
    pageDocument.addEventListener("keydown", (event) => {
      state.timelineInputModality = "keyboard";
      if (event.key === "Escape" && selected) {
        event.preventDefault();
        closeDetail();
      } else if (event.key !== "Escape") {
        delete state.timelineFocusResting;
      }
    });
    pageDocument.addEventListener("pointerdown", () => {
      state.timelineInputModality = "pointer";
      delete state.timelineFocusResting;
    });
    function resumePointerFeedback() {
      if (state.timelineFocusResting === "idle") state.timelineFocusResting = "pointer";
    }
    pageDocument.addEventListener("pointermove", resumePointerFeedback, { passive: true });
    pageDocument.addEventListener("wheel", resumePointerFeedback, { passive: true });
  }
}
state.timelineState = root.classList.contains("timeline-enhanced") ? "ready" : "fallback";
} catch {
  // Una inicialización incompleta nunca sustituye el documento accesible de origen.
  cancelAnimationFrame(geometryFrame);
  pageDocument.querySelector('[data-contract="timeline-reader"]')?.remove();
  if (fallback) timeline?.replaceWith(fallback);
  root.classList.remove("timeline-enhanced");
  if (entrance) entrance.hidden = true;
  delete state.careerStage;
  delete state.careerDeploying;
  delete state.timelineDetailOpen;
  state.timelineState = "fallback";
}
