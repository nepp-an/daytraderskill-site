'use client';

import { useEffect } from 'react';

/**
 * Layout-only helper for tables.
 * - Copies each column header into data-label on the body cells, so the
 *   mobile card layout can show which column a value belongs to.
 * - Adds <wbr> break opportunities after "/" in long links and code inside
 *   tables, so URLs and paths wrap at a slash instead of mid-word.
 * Nothing visible is added or removed from the text.
 */
export function TableLayout() {
  useEffect(() => {
    let queued = false;

    const labelTables = () => {
      document.querySelectorAll('table').forEach((table) => {
        const headRow = table.tHead?.rows[0];
        if (!headRow) return;
        const labels: string[] = [];
        Array.from(headRow.cells).forEach((th) => {
          const text = (th.textContent || '').replace(/\s+/g, ' ').trim();
          for (let i = 0; i < (th.colSpan || 1); i++) labels.push(i === 0 ? text : '');
        });
        Array.from(table.tBodies).forEach((body) => {
          Array.from(body.rows).forEach((row) => {
            let col = 0;
            Array.from(row.cells).forEach((cell) => {
              const label = labels[col];
              if (label && !cell.hasAttribute('data-label') && (cell.colSpan || 1) === 1) {
                cell.setAttribute('data-label', label);
              }
              col += cell.colSpan || 1;
            });
          });
        });
      });
    };

    const breakLongTokens = () => {
      document.querySelectorAll('table a, table code').forEach((el) => {
        if (el.querySelector('wbr') || el.querySelector('*')) return;
        const text = el.textContent || '';
        if (text.length < 18 || !/\/[^"]/.test(text)) return;
        // Break only after a slash that sits inside a token (a/b), never after a
        // leading slash such as " /plugin", which would leave the slash alone.
        const parts = text.split(/(?<=[^\s\/])\/(?=[^\s])/);
        if (parts.length < 2) return;
        const frag = document.createDocumentFragment();
        parts.forEach((part, i) => {
          if (i > 0) {
            // Keep the slash that split() removed, then allow a wrap after it.
            frag.appendChild(document.createTextNode('/'));
            frag.appendChild(document.createElement('wbr'));
          }
          frag.appendChild(document.createTextNode(part));
        });
        el.replaceChildren(frag);
      });
    };

    const run = () => {
      queued = false;
      labelTables();
      breakLongTokens();
    };
    run();

    const observer = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(run);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
