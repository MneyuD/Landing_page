"use client";
import { useEffect } from "react";

/**
 * Hiệu ứng xuất hiện khi cuộn: mọi phần tử có thuộc tính data-reveal sẽ hiện ra khi vào màn hình.
 * Kiểu: up | down | left | right | zoom | fade | wipe (ảnh lộ dần từ dưới lên) | line (gạch chân kéo dài)
 * Độ trễ: style={{ "--d": "120ms" }}
 */
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("js-reveal");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    const scan = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); root.classList.remove("js-reveal"); };
  }, []);
  return null;
}
