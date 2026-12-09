"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Scroll reveal + Elfsight reviews injection + referrer tracking (from mobile.js / reviews-widget.js). */
export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Track internal referrer for estimate form (from mobile.js)
    try {
      if (
        document.referrer &&
        document.referrer.indexOf(location.host) !== -1 &&
        !/\/estimate/i.test(document.referrer)
      ) {
        const page =
          document.referrer.split("/").pop()?.split("?")[0]?.split("#")[0] || "Home";
        sessionStorage.setItem("cb_ref_page", page);
      }
    } catch {
      /* ignore */
    }

    function injectElfsightReviews() {
      if (!document.querySelector('script[src*="elfsightcdn.com"]')) {
        const s = document.createElement("script");
        s.src = "https://elfsightcdn.com/platform.js";
        s.async = true;
        document.head.appendChild(s);
      }

      const allElements = document.querySelectorAll("div, section");
      for (const el of allElements) {
        const text = (el as HTMLElement).innerText || "";
        if (
          text.includes("[Customer Name 1]") ||
          text.includes("[Real Google review")
        ) {
          const gridContainer = Array.from(el.querySelectorAll("div")).find(
            (d) =>
              (d as HTMLElement).style.display === "grid" &&
              ((d as HTMLElement).innerText.includes("[Customer Name 1]") ||
                (d as HTMLElement).innerText.includes("[Real Google review"))
          ) as HTMLElement | undefined;

          if (gridContainer && !gridContainer.dataset.elfsightInjected) {
            gridContainer.dataset.elfsightInjected = "true";
            gridContainer.style.display = "block";
            gridContainer.innerHTML =
              '<div class="elfsight-app-cb0c1266-21c7-44e5-8f4e-859ddbeea578"></div>';

            const parent = gridContainer.parentElement;
            if (parent) {
              Array.from(parent.querySelectorAll("div, span")).forEach((sub) => {
                const t = (sub as HTMLElement).innerText;
                if (t && t.trim().startsWith("Showing ")) {
                  (sub as HTMLElement).style.display = "none";
                }
              });
            }
          }
        }
      }
    }

    function initScrollReveal() {
      const targets = document.querySelectorAll("section, .qcard, .tcard");
      if (!targets.length) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("cb-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );

      targets.forEach((el, index) => {
        if (index === 0 && el.tagName === "SECTION") return;
        el.classList.add("cb-reveal");
        observer.observe(el);
      });

      return () => observer.disconnect();
    }

    const t1 = setTimeout(injectElfsightReviews, 400);
    const t2 = setTimeout(injectElfsightReviews, 1200);
    const t3 = setTimeout(initScrollReveal, 250);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [pathname]);

  return null;
}
