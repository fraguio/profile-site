// F12. Carga diferida: esta coreografía solo se necesita al desplegar el archivo.
type Deployment = {
  frame: HTMLElement;
  frameBefore: DOMRect;
  hero: HTMLElement | null;
  rail: HTMLElement;
  timeline: HTMLElement;
  origins: Array<{
    entry: { trigger: HTMLButtonElement };
    tile: HTMLElement;
    box: DOMRect;
    node: DOMRect;
    period: DOMRect;
    label: DOMRect;
    visible: boolean;
  }>;
};

export function openCareer(entrance: HTMLElement, updateGeometry: () => void, keyboard: boolean, returnControl?: AbortController) {
  const root = document.documentElement;
  const rail = document.querySelector<HTMLElement>('[data-contract="timeline-rail"]')!;
  const timeline = document.querySelector<HTMLElement>(".timeline")!;
  const hero = document.querySelector<HTMLElement>(".profile-hero");
  const identity = keyboard ? document.querySelector<HTMLElement>("#profile-heading")! : undefined;
  const heading = document.querySelector<HTMLElement>("#timeline-heading")!;
  const frame = entrance.closest<HTMLElement>(".profile-frame")!;
  const origin = measureCareer(frame, entrance, rail);
  entrance.hidden = true;
  root.dataset.careerStage = "timeline";
  if (!window.matchMedia("(min-width: 1024px)").matches) {
    heading.scrollIntoView({ block: "start", behavior: "instant" });
  }
  updateGeometry();
  root.dataset.careerDeploying = "true";
  deployCareer({ frame, ...origin, rail, timeline, hero }, (arrived) => {
    delete root.dataset.careerDeploying;
    timeline.inert = false;
    const animateReturn = returnControl && arrived && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (keyboard && (!returnControl || (animateReturn && !returnControl.signal.aborted))) {
      heading.focus({ preventScroll: true });
    }
    updateGeometry();
    if (!returnControl) return;
    if (animateReturn) returnToIdentity(returnControl, identity);
    else {
      if (!returnControl.signal.aborted) {
        window.scrollTo({ top: 0, behavior: "instant" });
        identity?.focus({ preventScroll: true });
      }
      returnControl.abort();
    }
  });
}

function measureCareer(frame: HTMLElement, entrance: HTMLElement, rail: HTMLElement) {
  const cover = entrance.closest<HTMLElement>(".interactive-experience")!;
  const bounds = cover.getBoundingClientRect();
  const top = Math.max(0, bounds.top + cover.clientTop);
  const bottom = Math.min(innerHeight, bounds.top + cover.clientTop + cover.clientHeight);
  const left = Math.max(0, bounds.left + cover.clientLeft);
  const right = Math.min(innerWidth, bounds.left + cover.clientLeft + cover.clientWidth);
  const tiles = [...rail.querySelectorAll<HTMLElement>('[data-timeline-category="work"]')].map((item) => ({
    entry: { trigger: item.querySelector<HTMLButtonElement>(".milestone__trigger")! },
    tile: entrance.querySelector<HTMLElement>(`[data-entry-order="${item.dataset.entryOrder}"]`)!,
  }));
  return {
    frameBefore: frame.getBoundingClientRect(),
    origins: tiles.map(({ entry, tile }) => {
      const box = tile.getBoundingClientRect();
      return {
        entry, tile, box,
        node: tile.querySelector<HTMLElement>(".milestone__node")!.getBoundingClientRect(),
        period: tile.querySelector<HTMLElement>(".milestone__period--compact")!.getBoundingClientRect(),
        label: tile.querySelector<HTMLElement>(".career-entry__label")!.getBoundingClientRect(),
        visible: box.bottom > top && box.top < bottom && box.right > left && box.left < right,
      };
    }),
  };
}

function returnToIdentity(control: AbortController, identity?: HTMLElement) {
  if (control.signal.aborted) return;
  let returning = false;
  let cleanupTimer = 0;
  const cleanup = () => {
    window.clearTimeout(returnTimer);
    window.clearTimeout(cleanupTimer);
    window.removeEventListener("scrollend", complete);
    control.signal.removeEventListener("abort", cancel);
    control.abort();
  };
  const complete = () => {
    window.clearTimeout(cleanupTimer);
    if (window.scrollY > 1) {
      cleanupTimer = window.setTimeout(complete, 50);
      return;
    }
    identity?.focus({ preventScroll: true });
    cleanup();
  };
  const cancel = () => {
    if (returning) window.scrollTo({ top: window.scrollY, behavior: "instant" });
    cleanup();
  };
  control.signal.addEventListener("abort", cancel, { once: true });
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (event) => {
    if (!event.matches) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    complete();
  }, { signal: control.signal });
  // La pausa deja reconocer la llegada antes de recuperar el resumen.
  const returnTimer = window.setTimeout(() => {
    if (window.scrollY <= 1) { complete(); return; }
    returning = true;
    window.addEventListener("scrollend", complete, { once: true });
    cleanupTimer = window.setTimeout(complete, 1500);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 180);
}

function deployCareer({ frame, frameBefore, origins, rail, timeline, hero }: Deployment, settled: (arrived: boolean) => void) {
  const animations: Animation[] = [];
  const flight = document.createElement("div");
  const frameSkin = document.createElement("div");
  flight.className = "career-flight";
  flight.setAttribute("aria-hidden", "true");
  let finished = false;
  let arrived = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const changeMotion = () => { if (reducedMotion.matches) finish(); };
  const finish = () => {
    if (finished) return;
    finished = true;
    for (const animation of animations) animation.cancel();
    flight.remove();
    frameSkin.remove();
    window.removeEventListener("resize", finish);
    reducedMotion.removeEventListener("change", changeMotion);
    settled(arrived);
  };
  window.addEventListener("resize", finish);
  reducedMotion.addEventListener("change", changeMotion);

  try {
    document.body.append(flight);
    const duration = 2520;
    const easing = "cubic-bezier(0.16, 1, 0.3, 1)";
    const arrivalEasing = "cubic-bezier(0.65, 0, 0.35, 1)";
    const animate = (element: HTMLElement, keyframes: Keyframe[], curve = easing) => {
      const animation = element.animate(keyframes, { duration, easing: curve, fill: "both" });
      animations.push(animation);
      return animation;
    };
    // FLIP del marco en una capa vacía: el contenido nunca se estira con él.
    const frameAfter = frame.getBoundingClientRect();
    frameSkin.className = "career-flight__frame";
    Object.assign(frameSkin.style, {
      left: `${frameAfter.left}px`, top: `${frameAfter.top}px`,
      width: `${frameAfter.width}px`, height: `${frameAfter.height}px`,
    });
    frame.prepend(frameSkin);
    const flightItems = document.createElement("div");
    flightItems.className = "career-flight__items";
    flight.append(flightItems);
    const railBounds = rail.getBoundingClientRect();
    const visibleOrigins = origins.filter(({ visible }) => visible);
    const coverLeft = Math.min(...origins.map(({ box }) => box.left));
    const coverRight = Math.max(...origins.map(({ box }) => box.right));
    const coverCenter = (coverLeft + coverRight) / 2;
    const waistCenter = coverCenter + (railBounds.left + railBounds.width / 2 - coverCenter) * 0.45;
    const waistTop = Math.max(24, Math.min(visibleOrigins[0]?.box.top ?? railBounds.top, railBounds.top) + 32);
    // El recorte llega al del rail junto con las fichas, antes de retirar la capa.
    animate(flightItems, [
      { clipPath: "inset(0px 0px 0px 0px)" },
      { clipPath: "inset(0px 0px 0px 0px)", offset: 0.42, easing: arrivalEasing },
      { clipPath: `inset(${Math.max(0, railBounds.top)}px ${Math.max(0, innerWidth - railBounds.right)}px ${Math.max(0, innerHeight - railBounds.bottom)}px ${Math.max(0, railBounds.left)}px)` },
    ], "linear");
    let frameDeparture = 0.38;
    // Solo viajan las fichas visibles. La cintura conserva una fila propia para cada una.
    for (const [index, origin] of visibleOrigins.entries()) {
      const destination = origin.entry.trigger.getBoundingClientRect();
      const waistWidth = Math.min(origin.box.width, destination.width) * 0.88;
      const waist = { left: waistCenter - waistWidth / 2, top: waistTop + index * 52, width: waistWidth, height: 44 };
      const edge = Math.min(1, Math.abs(origin.box.left + origin.box.width / 2 - coverCenter) / ((coverRight - coverLeft) / 2));
      const gather = 0.38 - edge * 0.1;
      frameDeparture = Math.min(frameDeparture, gather);
      const skin = document.createElement("span");
      skin.className = "career-flight__surface";
      Object.assign(skin.style, {
        left: `${destination.left}px`, top: `${destination.top}px`,
        width: `${destination.width}px`, height: `${destination.height}px`,
      });
      flightItems.append(skin);
      animate(skin, [
        { transform: `translate(${origin.box.left - destination.left}px, ${origin.box.top - destination.top}px) scale(${origin.box.width / destination.width}, ${origin.box.height / destination.height})`, opacity: 1, easing },
        { transform: `translate(${waist.left - destination.left}px, ${waist.top - destination.top}px) scale(${waist.width / destination.width}, ${waist.height / destination.height})`, opacity: 0.7, offset: gather, easing: arrivalEasing },
        { transform: "none", opacity: 0 },
      ], "linear");
      for (const [part, selector] of [
        ["node", ".milestone__node"], ["period", ".milestone__period--compact"], ["label", "h3"],
      ] as const) {
        const target = origin.entry.trigger.querySelector<HTMLElement>(selector) ?? origin.entry.trigger;
        const end = target.getBoundingClientRect();
        // El destino es el texto dentro de la celda, no su borde con padding.
        const inset = part === "period" ? parseFloat(getComputedStyle(target).paddingLeft) : 0;
        const endLeft = end.left + inset;
        const start = origin[part];
        const element = origin.tile.querySelector<HTMLElement>(part === "label" ? ".career-entry__label" : selector)!.cloneNode(true) as HTMLElement;
        element.classList.add("career-flight__signal");
        element.dataset.entryTitle = origin.tile.dataset.entryTitle;
        element.dataset.part = part;
        Object.assign(element.style, {
          left: `${endLeft}px`, top: `${end.top}px`,
          width: `${part === "label" ? start.width : end.width - inset}px`, height: `${start.height}px`,
        });
        flightItems.append(element);
        const waistLeft = waist.left + (part === "period" ? 40 : 12);
        const waistY = waist.top + (part === "node" ? 12 : part === "period" ? 14 : 38);
        // Los títulos se retiran antes del estrechamiento; nodo y fecha siguen identificando su fila.
        animate(element, [
          { transform: `translate(${start.left - endLeft}px, ${start.top - end.top}px)`, opacity: 1, easing },
          { transform: `translate(${waistLeft - endLeft}px, ${waistY - end.top}px)`, opacity: part === "label" ? 0 : 1, offset: gather, easing: arrivalEasing },
          { transform: "none", opacity: part === "label" ? 0 : 1 },
        ], "linear");
      }
    }
    // El marco acompaña la salida de la columna con la misma curva de llegada.
    const frameStart = `translate(${frameBefore.left - frameAfter.left}px, ${frameBefore.top - frameAfter.top}px) scale(${frameBefore.width / frameAfter.width}, ${frameBefore.height / frameAfter.height})`;
    animate(frameSkin, [
      { transform: frameStart },
      { transform: frameStart, offset: frameDeparture, easing: arrivalEasing },
      { transform: "none" },
    ], "linear");
    const lastAnimation = animate(timeline, [
      { opacity: 0, offset: 0 }, { opacity: 0, offset: 0.62 }, { opacity: 1 },
    ], "linear");
    if (hero) animate(hero, [{ opacity: 0 }, { opacity: 0, offset: 0.68 }, { opacity: 1 }], "linear");
    void lastAnimation.finished.then(() => { arrived = true; finish(); }, finish);
  } catch {
    // Si falla únicamente el movimiento, el Timeline ya es utilizable.
    finish();
  }
}
