"use client";

import { useEffect, useState } from "react";

export interface MenuItem {
  id: string;
  label: string;
}

/** Stays in place while the page moves, and shows where you are. A row of tabs on small screens. */
export default function SideMenu({ items }: { items: MenuItem[] }) {
  const [at, setAt] = useState(items[0].id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // The section that crosses a line near the top. At the very end it is always the last one.
      const line = window.innerHeight * 0.35;
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = items.filter((item) => (document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setAt((end ? items[items.length - 1] : passed[passed.length - 1] ?? items[0]).id);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  // Keep the current tab in view on a phone
  useEffect(() => {
    const link = document.querySelector<HTMLElement>(`#side-menu a[href="#${at}"]`);
    const row = link?.closest("ul");
    if (link && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: link.offsetLeft - 20, behavior: "smooth" });
  }, [at]);

  return (
    <nav id="side-menu" aria-label="Sections">
      <ul className="flex list-none gap-1 overflow-x-auto [scrollbar-width:none] lg:block">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={item.id === at ? "location" : undefined}
              className="flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-3 font-medium text-ink-2 transition-colors hover:text-ink aria-[current]:bg-surface-2 aria-[current]:font-semibold aria-[current]:text-ink lg:min-h-[40px]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
