"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Mobile only: once the page breadcrumb has scrolled away, a slim copy slides in
 * under the header whenever the visitor scrolls back up, and hides again on the
 * way down. While it shows, <html data-crumbs> is set so other sticky bars can step below it.
 */
export default function StickyCrumbs({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setShow(y < last && y > 260);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lets other sticky bars (the centre page's section nav) move down out of the way.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-crumbs", show);
    return () => document.documentElement.removeAttribute("data-crumbs");
  }, [show]);

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={`fixed inset-x-0 top-20 z-40 border-b border-plum-100 bg-white/95 px-4 py-2.5 backdrop-blur transition-[transform,opacity] duration-300 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
      }`}
    >
      {children}
    </div>
  );
}
