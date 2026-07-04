"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SERVICE_DETAIL_PATTERN = /^\/services\/[^/]+$/;

let lastPathname: string | null = null;

function isMobileView() {
  return window.matchMedia("(max-width: 1023px)").matches;
}

function getStickyHeaderHeight() {
  const header = document.querySelector("header");
  return header?.getBoundingClientRect().height ?? 80;
}

function scrollToServiceContent() {
  const target =
    document.getElementById("service-detail-start") ??
    document.getElementById("service-detail-content");

  if (!target) return;

  const headerHeight = getStickyHeaderHeight();
  const gap = 16;
  const top =
    target.getBoundingClientRect().top + window.scrollY - headerHeight - gap;

  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

function scheduleScrollToServiceContent() {
  // Wait for the new page layout before scrolling once.
  window.setTimeout(scrollToServiceContent, 150);
}

export default function ServiceRouteScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const isServiceDetail = SERVICE_DETAIL_PATTERN.test(pathname);
    const wasServiceDetail =
      lastPathname !== null && SERVICE_DETAIL_PATTERN.test(lastPathname);

    const switchedService =
      isServiceDetail &&
      wasServiceDetail &&
      lastPathname !== pathname;

    lastPathname = pathname;

    if (!switchedService || !isMobileView()) return;

    scheduleScrollToServiceContent();
  }, [pathname]);

  return null;
}
