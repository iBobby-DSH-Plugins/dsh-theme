import React, {useEffect, useId, useRef, useState} from 'react';

import {sidebarStart, sidebarEntry, sidebarControls, sidebarFooter, sidebarListRow, updateButton} from './sidebar-glass-selectors';

const targets = [sidebarStart, sidebarEntry, sidebarControls, sidebarFooter, sidebarListRow, updateButton].join(', ');
const lensAttribute = 'data-cyrene-sidebar-lens';

type Lens = {id: string; map: string; width: number; height: number};
const displacementScale = 20;

function createDisplacementMap(width: number, height: number, radius: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) return;
  const image = context.createImageData(width, height);
  const bevel = Math.min(8, height / 4);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x + .5 - width / 2;
      const dy = y + .5 - height / 2;
      const qx = Math.abs(dx) - (width / 2 - radius);
      const qy = Math.abs(dy) - (height / 2 - radius);
      const corner = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const depth = radius - corner - Math.min(Math.max(qx, qy), 0);
      const nx = corner ? Math.max(qx, 0) / corner : Number(qx > qy);
      const ny = corner ? Math.max(qy, 0) / corner : Number(qy >= qx);
      // Sample toward the interior near the rim. Leave the center in place.
      const bend = Math.pow(1 - Math.min(Math.max(depth / bevel, 0), 1), 1.5) * 8;
      const i = (y * width + x) * 4;
      image.data[i] = 128 - Math.sign(dx) * nx * bend * 255 / displacementScale;
      image.data[i + 1] = 128 - Math.sign(dy) * ny * bend * 255 / displacementScale;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

export function SidebarRefraction() {
  const marker = useRef<SVGSVGElement>(null);
  const id = `cyrene-sidebar-lens-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [lenses, setLenses] = useState<Lens[]>([]);

  useEffect(() => {
    const desktop = (window as Window & {dshDesktopBoot?: unknown}).dshDesktopBoot;
    if (!desktop || !CSS.supports('backdrop-filter', 'url(#cyrene-lens)')) return;
    const root = marker.current?.closest('[data-slot="sidebar"]');
    if (!(root instanceof HTMLElement)) return;
    const sidebar = root;

    const observed = new Set<Element>();
    let hoveredRow: Element | null = null;
    let active = new Map<string, Lens>();
    const resize = new ResizeObserver(updateLenses);

    function updateLenses() {
      const next = new Map<string, Lens>();
      for (const button of observed) {
        const bounds = button.getBoundingClientRect();
        const width = Math.round(bounds.width);
        const height = Math.round(bounds.height);
        if (!width || !height) {
          button.removeAttribute(lensAttribute);
          continue;
        }
        const radius = Math.round(Math.min(parseFloat(getComputedStyle(button).borderTopLeftRadius) || 10, height / 2));
        const key = `${id}-${width}-${height}-${radius}`;
        let lens = next.get(key) ?? active.get(key);
        if (!lens) {
          const map = createDisplacementMap(width, height, radius);
          if (!map) continue;
          lens = {id: key, map, width, height};
        }
        next.set(key, lens);
        if (button.getAttribute(lensAttribute) !== key) button.setAttribute(lensAttribute, key);
      }
      if (next.size !== active.size || [...next.keys()].some(key => !active.has(key))) {
        setLenses([...next.values()]);
      }
      active = next;
    }

    function syncButtons() {
      const buttons = new Set(Array.from(sidebar.querySelectorAll(targets)));
      if (hoveredRow?.matches(sidebarListRow) && sidebar.contains(hoveredRow)) buttons.add(hoveredRow);
      for (const button of observed) {
        if (buttons.has(button)) continue;
        resize.unobserve(button);
        button.removeAttribute(lensAttribute);
        observed.delete(button);
      }
      for (const button of buttons) {
        if (observed.has(button)) continue;
        resize.observe(button);
        observed.add(button);
      }
      updateLenses();
    }

    // Keep displacement maps off idle rows in long or virtualized lists.
    function trackRow(target: EventTarget | null) {
      const next = target instanceof Element ? target.closest(sidebarListRow) : null;
      if (next === hoveredRow) return;
      hoveredRow = next;
      syncButtons();
    }
    const onPointerOver = (event: PointerEvent) => trackRow(event.target);
    const onPointerOut = (event: PointerEvent) => trackRow(event.relatedTarget);
    sidebar.addEventListener('pointerover', onPointerOver);
    sidebar.addEventListener('pointerout', onPointerOut);

    const mutations = new MutationObserver(records => {
      if (records.some(record => !marker.current?.contains(record.target))) syncButtons();
    });
    mutations.observe(sidebar, {childList: true, subtree: true, attributes: true,
      attributeFilter: ['class', 'disabled', 'aria-disabled', 'aria-selected', 'data-row-key', 'href', 'role']});
    syncButtons();
    return () => {
      sidebar.removeEventListener('pointerover', onPointerOver);
      sidebar.removeEventListener('pointerout', onPointerOut);
      mutations.disconnect();
      resize.disconnect();
      observed.forEach(button => button.removeAttribute(lensAttribute));
    };
  }, [id]);

  return <svg ref={marker} aria-hidden="true" width="0" height="0" style={{position: 'absolute'}}>
    {!!lenses.length && <>
      <defs>
        {lenses.map(lens => <filter key={lens.id} id={lens.id} x="0" y="0" width={lens.width} height={lens.height}
          filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feImage href={lens.map} x="0" y="0" width={lens.width} height={lens.height} result="rim"/>
          <feDisplacementMap in="SourceGraphic" in2="rim" scale={displacementScale} xChannelSelector="R" yChannelSelector="G"/>
        </filter>)}
      </defs>
      <style>{`
        @media (prefers-reduced-transparency: no-preference) and (prefers-contrast: no-preference) {
          ${lenses.map(lens => `
            [${lensAttribute}="${lens.id}"] {
              --cyr-glass-filter: url(#${lens.id}) blur(1px);
              --cyr-glass-opacity: 17%;
              --cyr-glass-reflection: 19%;
            }
          `).join('')}
        }
      `}</style>
    </>}
  </svg>;
}
