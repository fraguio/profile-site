// Prototipo F12. Carga diferida: esta coreografía solo se necesita al desplegar el archivo.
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
  }>;
};

export function measureCareer(frame: HTMLElement, entrance: HTMLElement, rail: HTMLElement) {
  const tiles = [...rail.querySelectorAll<HTMLElement>('[data-timeline-category="work"]')].map((item) => ({
    entry: { trigger: item.querySelector<HTMLButtonElement>(".milestone__trigger")! },
    tile: entrance.querySelector<HTMLElement>(`[data-entry-order="${item.dataset.entryOrder}"]`)!,
  }));
  return {
    frameBefore: frame.getBoundingClientRect(),
    origins: tiles.map(({ entry, tile }) => ({
      entry, tile,
      box: tile.getBoundingClientRect(),
      node: tile.querySelector<HTMLElement>(".milestone__node")!.getBoundingClientRect(),
      period: tile.querySelector<HTMLElement>(".milestone__period--compact")!.getBoundingClientRect(),
      label: tile.querySelector<HTMLElement>(".career-entry__label")!.getBoundingClientRect(),
    })),
  };
}

export function deployCareer({ frame, frameBefore, origins, rail, timeline, hero }: Deployment, settled: () => void) {
  const animations: Animation[] = [];
  const flight = document.createElement("div");
  const frameSkin = document.createElement("div");
  flight.className = "career-flight";
  flight.setAttribute("aria-hidden", "true");
  let finished = false;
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
    settled();
  };
  window.addEventListener("resize", finish);
  reducedMotion.addEventListener("change", changeMotion);

  try {
    document.body.append(flight);
    const duration = 2520;
    const easing = "cubic-bezier(0.16, 1, 0.3, 1)";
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
    animate(frameSkin, [
      { transform: `translate(${frameBefore.left - frameAfter.left}px, ${frameBefore.top - frameAfter.top}px) scale(${frameBefore.width / frameAfter.width}, ${frameBefore.height / frameAfter.height})` },
      { transform: "none" },
    ]);
    const flightItems = document.createElement("div");
    flightItems.className = "career-flight__items";
    flight.append(flightItems);
    const railBounds = rail.getBoundingClientRect();
    // El recorte llega al del rail junto con las fichas, antes de retirar la capa.
    animate(flightItems, [
      { clipPath: "inset(0px 0px 0px 0px)" },
      { clipPath: `inset(${Math.max(0, railBounds.top)}px ${Math.max(0, innerWidth - railBounds.right)}px ${Math.max(0, innerHeight - railBounds.bottom)}px ${Math.max(0, railBounds.left)}px)` },
    ]);
    for (const origin of origins) {
      // Solo viajan las fichas que el visitante podía ver en la portada.
      if (origin.box.bottom <= 0 || origin.box.top >= innerHeight) continue;
      const destination = origin.entry.trigger.getBoundingClientRect();
      const skin = document.createElement("span");
      skin.className = "career-flight__surface";
      Object.assign(skin.style, {
        left: `${destination.left}px`, top: `${destination.top}px`,
        width: `${destination.width}px`, height: `${destination.height}px`,
      });
      flightItems.append(skin);
      animate(skin, [
        { transform: `translate(${origin.box.left - destination.left}px, ${origin.box.top - destination.top}px) scale(${origin.box.width / destination.width}, ${origin.box.height / destination.height})`, opacity: 1 },
        { transform: "none", opacity: 0 },
      ]);
      for (const [part, selector] of [
        ["node", ".milestone__node"], ["period", ".milestone__period--compact"], ["label", "h3"],
      ] as const) {
        const target = origin.entry.trigger.querySelector<HTMLElement>(selector) ?? origin.entry.trigger;
        const end = target.getBoundingClientRect();
        const start = origin[part];
        const element = origin.tile.querySelector<HTMLElement>(part === "label" ? ".career-entry__label" : selector)!.cloneNode(true) as HTMLElement;
        element.classList.add("career-flight__signal");
        element.dataset.entryTitle = origin.tile.dataset.entryTitle;
        element.dataset.part = part;
        Object.assign(element.style, {
          left: `${end.left}px`, top: `${end.top}px`,
          width: `${part === "label" ? start.width : end.width}px`, height: `${start.height}px`,
        });
        flightItems.append(element);
        const endNode = origin.entry.trigger.querySelector<HTMLElement>(".milestone__node")!.getBoundingClientRect();
        // Primero separa el nombre del nodo; después ambos llegan a su fila sin cruzarse.
        const labelWaypoint = {
          transform: `translate(${origin.node.left + (endNode.left - origin.node.left) * 0.35 + 28 - end.left}px, ${origin.node.top + (endNode.top - origin.node.top) * 0.35 + Math.max(24, origin.label.top - origin.node.top) - end.top}px)`,
          opacity: 1, offset: 0.35,
        };
        animate(element, [
          { transform: `translate(${start.left - end.left}px, ${start.top - end.top}px)`, opacity: 1 },
          ...(part === "label" ? [labelWaypoint, { opacity: 1, offset: 0.9 }] : []),
          { transform: "none", opacity: part === "label" ? 0 : 1 },
        ]);
      }
    }
    const lastAnimation = animate(timeline, [
      { opacity: 0, offset: 0 }, { opacity: 0, offset: 0.62 }, { opacity: 1 },
    ], "linear");
    if (hero) animate(hero, [{ opacity: 0 }, { opacity: 0, offset: 0.68 }, { opacity: 1 }], "linear");
    void lastAnimation.finished.then(finish, finish);
  } catch {
    // Si falla únicamente el movimiento, el Timeline ya es utilizable.
    finish();
  }
}
