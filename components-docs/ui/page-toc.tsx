'use client';

import { useEffect, useRef, useState } from 'react';
import type { TOCItemType } from 'fumadocs-core/toc';
import { PageTOC, PageTOCTitle } from 'fumadocs-ui/layouts/docs/page';

export default function PageToc({ items }: { items: TOCItemType[] }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.url);
  const clicked = useRef(false);

  useEffect(() => {
    clicked.current = false;
    const update = () => {
      if (clicked.current) return;
      const scroll = document.scrollingElement;
      if (scroll && scroll.scrollTop + scroll.clientHeight >= scroll.scrollHeight - 6) {
        setActive(items.at(-1)?.url);
        return;
      }
      const current = items.filter((item) => {
        const heading = document.getElementById(decodeURIComponent(item.url.slice(1)));
        return heading && heading.getBoundingClientRect().top <= 100;
      }).at(-1);
      setActive(current?.url ?? items[0]?.url);
    };
    const resume = () => { clicked.current = false; };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('wheel', resume, { passive: true });
    window.addEventListener('touchmove', resume, { passive: true });
    window.addEventListener('keydown', resume);
    window.addEventListener('pointerdown', resume);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('wheel', resume);
      window.removeEventListener('touchmove', resume);
      window.removeEventListener('keydown', resume);
      window.removeEventListener('pointerdown', resume);
    };
  }, [items]);

  return (
    <PageTOC>
      <PageTOCTitle />
      <div className="relative min-h-0 overflow-auto py-3 text-sm [scrollbar-width:none]">
        <div className="flex flex-col border-s border-fd-foreground/10">
          {items.map((item) => (
            <a
              key={item.url}
              href={item.url}
              aria-current={active === item.url ? 'location' : undefined}
              onClick={() => { clicked.current = true; setActive(item.url); }}
              className={`prose border-s -ms-px py-1.5 text-sm transition-colors [overflow-wrap:anywhere] ${item.depth <= 2 ? 'ps-3' : item.depth === 3 ? 'ps-6' : 'ps-8'} ${active === item.url ? 'border-fd-primary text-fd-primary' : 'border-transparent text-fd-muted-foreground hover:text-fd-accent-foreground'}`}
            >
              {item.title}
            </a>
          ))}
        </div>
      </div>
    </PageTOC>
  );
}
