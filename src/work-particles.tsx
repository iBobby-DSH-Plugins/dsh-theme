import React, {useEffect, useRef} from 'react';

const running = '[data-chat-running]:not([data-holding])';
const thinking = '[data-variant="think"]';
const bashRow = '[data-sample="bash"]';
const tools = `[data-tool], ${bashRow}`;
const contextNotice = '[data-chat-flow-kind="context"]';
const workNotices = `${tools}, ${contextNotice}`;
const workRows = `${thinking}, ${workNotices}`;
const rowHeader = '[data-disclosure-header] > [data-disclosure-row]';
const reasoningPreview = `${rowHeader} [data-shimmer-decoration] + span, ${rowHeader} [data-streaming="true"]`;
const activeShimmer = '[data-shimmer="true"]';
const boundaries = `[data-chat-flow], [data-chat-running], [data-chat-flow-key], [data-chat-group-part="response"], ${workRows}, ${activeShimmer}`;
const maxParticles = 24;
const maxThinkingParticles = 8;
const maxParticlesPerTool = 8;
const toolParticleSpacing = 86;
const workRevealWindow = 450;
const shimmerInterval = 400;
const shimmerParticleCeiling = 16;
const colors = ['#EBBEFD', '#FDA9D8', '#FEBAE0'];

const css = `
[data-cyr-work-layer] {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: clip;
  pointer-events: none;
  user-select: none;
}
[data-cyr-tool-burst] {
  position: absolute;
  top: 0;
  left: 0;
}
[data-cyr-work-layer] i {
  position: absolute;
  width: var(--cyr-size);
  height: var(--cyr-size);
  border-radius: 50%;
  background: radial-gradient(circle, var(--cyr-color) 0%, color-mix(in srgb, var(--cyr-color) 45%, transparent) 30%, transparent 71%);
  animation: cyr-work-rise var(--cyr-life) linear both,
             cyr-work-twinkle var(--cyr-life) ease-in-out both;
}
@keyframes cyr-work-rise {
  from { transform: translate(-50%, -50%); }
  to { transform: translate(calc(-50% + var(--cyr-dx)), calc(-50% - var(--cyr-rise))); }
}
@keyframes cyr-work-twinkle {
  0% { opacity: .14; }
  19% { opacity: .77; }
  40% { opacity: .33; }
  57% { opacity: .64; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  [data-cyr-work-layer] { display: none; }
}
`;

function visible(element: Element | null): element is Element {
  return !!element?.checkVisibility({visibilityProperty: true});
}

/** Work seats appear after the most recent prose, even when its streaming
 * wrapper still reports streaming as the next tool starts. */
function* currentWorkSeats(region: Element) {
  const status = region.querySelector(running);
  if (!visible(status)) return;
  let turn: string | null = null;
  for (let seat = status.previousElementSibling; seat; seat = seat.previousElementSibling) {
    const seatTurn = seat.getAttribute('data-chat-turn');
    if (seatTurn === null) continue;
    turn ??= seatTurn;
    if (seatTurn !== turn || seat.matches('[data-chat-group-part="response"]')) return;
    yield seat;
  }
}

function visibleToolHeader(header: Element, seat: Element): Element | null {
  if (visible(header)) return header;
  const groupTitle = seat.querySelector(':scope > div > button[data-process-activity][aria-expanded="false"]');
  return visible(groupTitle) ? groupTitle : null;
}

function newTextRects(stream: Element, previous: string, text: string) {
  let start = 0;
  while (start < previous.length && start < text.length && previous[start] === text[start]) start++;
  let end = text.length;
  let oldEnd = previous.length;
  while (end > start && oldEnd > start && text[end - 1] === previous[oldEnd - 1]) {
    end--;
    oldEnd--;
  }
  if (start === end || !text.slice(start, end).trim()) return [];

  const walker = document.createTreeWalker(stream, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let offset = 0;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const length = node.textContent?.length ?? 0;
    if (offset <= start && start < offset + length) range.setStart(node, start - offset);
    if (offset < end && end <= offset + length) {
      range.setEnd(node, end - offset);
      break;
    }
    offset += length;
  }
  return Array.from(range.getClientRects());
}

type Bounds = Pick<DOMRectReadOnly, 'left' | 'right' | 'top' | 'bottom'>;
type Appearance = {seenAt: number; consumed: boolean};
type ToolDescription = Appearance & {text: string; start: number};
type ToolAppearances = {row: Appearance; description?: ToolDescription};
type ReasoningSnapshot = {expanded: boolean; text: string; pending?: Appearance & {previousText: string}};

function intersect(a: Bounds, b: Bounds): Bounds {
  return {left: Math.max(a.left, b.left), right: Math.min(a.right, b.right),
    top: Math.max(a.top, b.top), bottom: Math.min(a.bottom, b.bottom)};
}

function toolTextRects(header: Element, bounds: Bounds, start: number) {
  const walker = document.createTreeWalker(header, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const rects: Bounds[] = [];
  let offset = 0;
  for (let text = walker.nextNode(); text; text = walker.nextNode()) {
    const content = text.textContent ?? '';
    const localStart = Math.max(0, start - offset);
    offset += content.length;
    if (!content.slice(localStart).trim()) continue;
    const parent = text.parentElement;
    if (!parent || parent.closest('[aria-hidden="true"], [inert]') || !visible(parent)) continue;
    const parentBounds = intersect(bounds, parent.getBoundingClientRect());
    range.setStart(text, localStart);
    range.setEnd(text, content.length);
    for (const rect of Array.from(range.getClientRects())) {
      const visibleText = intersect(parentBounds, rect);
      // Status text for assistive technology is clipped to a one-pixel box.
      if (visibleText.right - visibleText.left > 1 && visibleText.bottom - visibleText.top > 1) rects.push(visibleText);
    }
  }
  return rects;
}

export function WorkParticles() {
  const style = useRef<HTMLStyleElement>(null);
  useEffect(() => {
    const owner = style.current?.closest('[data-conversation-region="chat"]');
    if (!owner) return;
    const region: Element = owner;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const layer = document.createElement('div');
    layer.setAttribute('data-cyr-work-layer', '');
    layer.setAttribute('aria-hidden', 'true');
    region.append(layer);

    let scheduled: number | undefined;
    let shimmerTimer: number | undefined;
    let shimmerCursor = 0;
    let session = region.getAttribute('data-conversation-session');
    let toolAppearances = new WeakMap<Element, ToolAppearances>();
    let pendingUntil = 0;
    let streams = new WeakMap<Element, ReasoningSnapshot>();
    let liveReasoningRows = new Set<Element>();
    let thinkingParticles = 0;
    let particleCount = 0;
    const bursts = new Map<HTMLElement, Element>();

    function clearParticles() {
      layer.replaceChildren();
      bursts.clear();
      thinkingParticles = 0;
      particleCount = 0;
    }

    function emit(x: number, y: number, target: HTMLElement) {
      const dot = document.createElement('i');
      const life = 1450 + Math.random() * 650;
      const size = 5 + Math.random() * 5;
      const color = colors[Math.floor(Math.random() * colors.length)];
      dot.style.cssText = `left:${x}px;top:${y}px;`
        + `--cyr-dx:${Math.random() * 12 - 6}px;--cyr-rise:${12 + Math.random() * 11}px;`
        + `--cyr-size:${size}px;--cyr-life:${life}ms;--cyr-color:${color}`;
      particleCount++;
      if (target === layer) thinkingParticles++;
      const retire = (event: AnimationEvent) => {
        if (event.animationName !== 'cyr-work-twinkle' || !layer.contains(dot)) return;
        particleCount--;
        if (target === layer) thinkingParticles--;
        if (pendingUntil > performance.now()) schedule();
        dot.remove();
        if (target !== layer && target.childElementCount === 0) {
          bursts.delete(target);
          target.remove();
        }
      };
      dot.addEventListener('animationend', retire);
      dot.addEventListener('animationcancel', retire);
      target.append(dot);
    }

    function update(seed = false, shimmerTick = false) {
      const nextSession = region.getAttribute('data-conversation-session');
      if (session !== nextSession) {
        session = nextSession;
        toolAppearances = new WeakMap<Element, ToolAppearances>();
        streams = new WeakMap<Element, ReasoningSnapshot>();
        seed = true;
        liveReasoningRows.clear();
        shimmerCursor = 0;
        clearParticles();
      }
      const muted = document.hidden || motion.matches;
      if (muted) clearParticles();

      // TextShimmer marks active instances and mounts an inert copy solely for
      // the highlight. Use the base text for placement, including status and
      // group titles outside the active work seats.
      const shimmers = muted ? [] : Array.from(region.querySelectorAll(activeShimmer))
        .filter(root => !root.closest('[inert]') && visible(root)
          && visible(root.querySelector(':scope > [inert][aria-hidden="true"]')));
      if (shimmers.length === 0 || seed) {
        window.clearTimeout(shimmerTimer);
        shimmerTimer = undefined;
      }
      if (shimmers.length > 0 && shimmerTimer === undefined) {
        shimmerTimer = window.setTimeout(() => {
          shimmerTimer = undefined;
          update(false, true);
        }, shimmerInterval);
      }

      pendingUntil = 0;
      const now = performance.now();
      const seats = Array.from(currentWorkSeats(region));
      // A folded preview can settle in the same commit that inserts a reply
      // and removes the previous work block from the active seats.
      const reasoningRows = new Set(Array.from(liveReasoningRows).filter(row =>
        row.isConnected && row.matches('[data-state="ok"]:not([data-expanded])')));
      liveReasoningRows = new Set<Element>();
      for (const seat of seats) {
        for (const row of Array.from(seat.querySelectorAll(thinking))) {
          reasoningRows.add(row);
          if (row.matches('[data-state="running"]')) liveReasoningRows.add(row);
        }
      }
      if (seats.length === 0 && reasoningRows.size === 0 && bursts.size === 0 && !shimmerTick) return;
      const origin = layer.getBoundingClientRect();
      const composer = style.current?.closest('[data-composer-seat]');
      const viewport: Bounds = {left: origin.left, right: origin.right, top: origin.top,
        bottom: Math.min(origin.bottom, composer?.getBoundingClientRect().top ?? Infinity)};
      function clip(element: Element, rect: Bounds) {
        const group = element.closest('[data-step-process-body]');
        const scroller = element.closest('[data-conversation-scroll]');
        let bounds = intersect(viewport, rect);
        if (scroller) bounds = intersect(bounds, scroller.getBoundingClientRect());
        if (group) bounds = intersect(bounds, group.getBoundingClientRect());
        return bounds;
      }

      // Keep each burst with its row as the transcript scrolls or new rows push it up.
      function positionBurst(burst: HTMLElement, header: Element, rect: DOMRect) {
        const bounds = clip(header, rect);
        burst.style.visibility = bounds.top < bounds.bottom && bounds.left < bounds.right ? '' : 'hidden';
        burst.style.transform = `translate(${rect.left - origin.left}px, ${rect.top - origin.top}px)`;
      }
      for (const [burst, header] of bursts) {
        if (header.isConnected && visible(header)) positionBurst(burst, header, header.getBoundingClientRect());
      }

      function emitBurst(header: Element, row: DOMRect, rects: Bounds[], textWidth: number, count: number) {
        const burst = document.createElement('span');
        burst.setAttribute('data-cyr-tool-burst', '');
        positionBurst(burst, header, row);
        for (let i = 0; i < count; i++) {
          let offset = Math.random() * textWidth;
          // Sample actual glyph spans so long empty stretches never collect particles.
          for (const rect of rects) {
            const width = rect.right - rect.left;
            if (offset < width) {
              emit(rect.left + offset - row.left, rect.top - row.top - (4 + Math.random() * 10), burst);
              break;
            }
            offset -= width;
          }
        }
        bursts.set(burst, header);
        layer.append(burst);
      }

      function isPending(appearance: Appearance) {
        if (seed || muted || now >= appearance.seenAt + workRevealWindow) appearance.consumed = true;
        if (appearance.consumed) return false;
        pendingUntil = Math.max(pendingUntil, appearance.seenAt + workRevealWindow);
        return true;
      }

      // A folded preview often first appears beside the tool it precedes.
      // Give that update a chance to emit before sizing the tool bursts.
      for (const row of reasoningRows) {
        const expanded = row.hasAttribute('data-expanded');
        if (expanded && !liveReasoningRows.has(row)) continue;
        const element = row.querySelector(expanded ? '[data-markdown-variant="compact"]' : reasoningPreview);
        const text = element?.textContent ?? '';
        const previous = streams.get(row);
        const snapshot: ReasoningSnapshot = {expanded, text};
        streams.set(row, snapshot);
        if (seed || muted || !visible(element) || (previous && previous.expanded !== expanded)) continue;

        const pending = text !== previous?.text ? {
          previousText: previous?.pending?.previousText ?? previous?.text ?? '',
          seenAt: now, consumed: false,
        } : previous?.pending;
        if (!pending || !isPending(pending)) continue;
        snapshot.pending = pending;

        if (thinkingParticles >= maxThinkingParticles || particleCount >= maxParticles) continue;
        const textBounds = clip(element, element.getBoundingClientRect());
        const rects = newTextRects(element, pending.previousText, text)
          .map(rect => intersect(textBounds, rect))
          .filter(rect => rect.left < rect.right && rect.top < rect.bottom)
          .slice(-3);
        for (const {left, right, top} of rects) {
          if (thinkingParticles >= maxThinkingParticles || particleCount >= maxParticles) break;
          emit((left + right) / 2 - origin.left, top - origin.top, layer);
          snapshot.pending = undefined;
        }
      }

      const headers = new Map<Element, {textRoot: Element; start: number; appearances: Appearance[]}>();
      for (const seat of seats) {
        const rows = seat.matches(contextNotice) ? [seat] : Array.from(seat.querySelectorAll(workNotices));
        for (const row of rows) {
          // The call wrapper survives renderer changes. Each PTC child has its own wrapper.
          const call = row.closest('[data-chat-call-id]') ?? row;
          let state = toolAppearances.get(call);
          if (!state) {
            state = {row: {seenAt: now, consumed: false}};
            toolAppearances.set(call, state);
          }
          const header = row.matches(bashRow) ? row : row.querySelector(rowHeader) ?? row;
          // DSH inserts the separator and the description together for generic
          // tool rows. Bash can mount the description container while it is empty.
          const description = row.matches(tools) ? header.querySelector('[data-shimmer-decoration] + :not([aria-hidden="true"])') : null;
          const text = description?.textContent ?? '';
          const previous = state.description;
          if (text.trim() && text !== previous?.text) {
            const before = previous?.text ?? '';
            // Appended description text is new work. A replacement, such as a
            // result or error summary, does not replay the call's particles.
            state.description = {
              text,
              start: previous && !previous.consumed ? previous.start : before.length,
              seenAt: now,
              consumed: !text.startsWith(before),
            };
          }

          const rowPending = isPending(state.row);
          const descriptionPending = state.description && isPending(state.description);
          const anchor = rowPending ? visibleToolHeader(header, seat) : header;
          const textRoot = rowPending ? anchor : descriptionPending && text.trim() && visible(header) ? description : null;
          if (!anchor || !textRoot) continue;

          const start = rowPending ? 0 : state.description?.start ?? 0;
          const entry = headers.get(anchor) ?? {textRoot, start, appearances: []};
          if (rowPending) entry.appearances.push(state.row);
          if (descriptionPending && state.description && text.trim()) entry.appearances.push(state.description);
          headers.set(anchor, entry);
        }
      }

      const visibleTools = [];
      for (const [header, {textRoot, start, appearances}] of headers) {
        const row = header.getBoundingClientRect();
        const rects = toolTextRects(textRoot, clip(header, row), start);
        if (rects.length === 0) continue;
        const textWidth = rects.reduce((sum, rect) => sum + rect.right - rect.left, 0);
        visibleTools.push({header, appearances, row, rects, textWidth});
      }

      for (const [index, {header, appearances, row, rects, textWidth}] of visibleTools.entries()) {
        const remaining = maxParticles - particleCount;
        if (remaining === 0) break;
        const rowsLeft = visibleTools.length - index;
        const desired = Math.min(maxParticlesPerTool, Math.ceil(textWidth / toolParticleSpacing));
        // Reserve one particle per remaining row before spending on density.
        const count = Math.min(desired, Math.max(1, remaining - rowsLeft + 1));
        for (const appearance of appearances) appearance.consumed = true;
        emitBurst(header, row, rects, textWidth, count);
      }

      if (!shimmerTick || seed || shimmers.length === 0) return;
      let budget = Math.min(4, shimmerParticleCeiling - particleCount);
      // Rotate through active rows when several shimmers share the budget.
      for (let visited = 0; visited < shimmers.length && budget > 0; visited++) {
        shimmerCursor %= shimmers.length;
        const root = shimmers[shimmerCursor++];
        const base = root.firstElementChild;
        if (!base) continue;
        const row = root.getBoundingClientRect();
        const bounds = clip(root, row);
        if (bounds.left >= bounds.right || bounds.top >= bounds.bottom) continue;
        const rects = toolTextRects(base, bounds, 0);
        const width = rects.reduce((sum, rect) => sum + rect.right - rect.left, 0);
        if (width === 0) continue;
        const count = Math.min(budget, 2, Math.ceil(width / toolParticleSpacing));
        emitBurst(root, row, rects, width, count);
        budget -= count;
      }
    }

    function schedule() {
      if (scheduled !== undefined) return;
      scheduled = window.requestAnimationFrame(() => {
        scheduled = undefined;
        update();
      });
    }

    const observer = new MutationObserver(records => {
      const changed = records.some(record => {
        if (layer.contains(record.target)) return false;
        if (record.type === 'attributes') return true;
        const target = record.target instanceof Element ? record.target : record.target.parentElement;
        if (target?.closest(thinking)) return true;
        if (target?.closest(bashRow) || target?.closest(rowHeader)?.closest(tools)) return true;
        return Array.from(record.addedNodes).concat(Array.from(record.removedNodes)).some(node =>
          node instanceof Element && (node.matches(boundaries) || node.querySelector(boundaries)));
      });
      if (changed) schedule();
    });
    observer.observe(region, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-state', 'data-streaming', 'data-holding', 'data-expanded',
        'data-conversation-session', 'aria-expanded', 'data-group-expanded-mode', 'data-preview', 'data-shimmer', 'hidden'],
    });
    const followScroll = () => {
      if (bursts.size > 0 || pendingUntil > performance.now()) schedule();
    };
    document.addEventListener('scroll', followScroll, {capture: true, passive: true});
    window.addEventListener('resize', followScroll);
    const updateVisibility = () => update(true);
    motion.addEventListener('change', updateVisibility);
    document.addEventListener('visibilitychange', updateVisibility);
    update(true);
    return () => {
      observer.disconnect();
      document.removeEventListener('scroll', followScroll, true);
      window.removeEventListener('resize', followScroll);
      motion.removeEventListener('change', updateVisibility);
      document.removeEventListener('visibilitychange', updateVisibility);
      if (scheduled !== undefined) window.cancelAnimationFrame(scheduled);
      window.clearTimeout(shimmerTimer);
      layer.remove();
    };
  }, []);
  return <style ref={style}>{css}</style>;
}
