"use client";

import { useEffect } from "react";

const revealInView = (): void => {
  const viewportHeight = window.innerHeight;
  const margin = 60;

  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportHeight - margin && rect.bottom > margin) {
      el.classList.add("visible");
    }
  });
};

export const ScrollEffects = (): null => {
  useEffect(() => {
    document.documentElement.classList.add("js-reveal");

    const nav = document.getElementById("mainNav");

    const handleScroll = (): void => {
      nav?.classList.toggle("scrolled", window.scrollY > 40);
      revealInView();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );

    const observeAll = (): void => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
        observer.observe(el);
      });
      revealInView();
    };

    observeAll();

    window.addEventListener("load", observeAll);
    window.addEventListener("resize", observeAll);

    const retryTimer = window.setTimeout(observeAll, 300);
    const retryTimer2 = window.setTimeout(revealInView, 1000);

    return () => {
      document.documentElement.classList.remove("js-reveal");
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("load", observeAll);
      window.removeEventListener("resize", observeAll);
      window.clearTimeout(retryTimer);
      window.clearTimeout(retryTimer2);
      observer.disconnect();
    };
  }, []);

  return null;
};
