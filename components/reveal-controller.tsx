"use client";

import { useEffect } from "react";

export default function RevealController() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motionPreference = localStorage.getItem("portfolio-motion");
    const motionToggle = document.getElementById("motion-toggle");
    if (motionToggle instanceof HTMLInputElement) {
      motionToggle.checked = motionPreference === null ? !prefersReducedMotion : motionPreference === "true";
    }

    if (!("IntersectionObserver" in window) || prefersReducedMotion || motionPreference === "false") {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });

    elements.forEach((element, index) => {
      if (element.getBoundingClientRect().bottom < 0) {
        element.classList.add("is-visible");
        return;
      }
      element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
      observer.observe(element);
    });

    document.documentElement.classList.add("motion-ready");
    const fallbackTimer = window.setTimeout(() => {
      elements.forEach((element) => element.classList.add("is-visible"));
    }, 1800);

    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return null;
}
