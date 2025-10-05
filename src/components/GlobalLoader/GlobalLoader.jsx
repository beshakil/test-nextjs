"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import "./global-loader.css";

/**
 * GlobalLoader
 * - Shows on initial page load and on every route change.
 * - Displays a fullscreen overlay with the message "Welcome to Infinoz".
 * - Fades out after a minimum duration so the site is visible.
 */
export default function GlobalLoader({ message = "Welcome to Infinoz", minDuration = 1000 }) {
  const [visible, setVisible] = useState(true); // show on first mount
  const pathname = usePathname();

  const timeoutRef = useRef(null);
  const lastPathRef = useRef(pathname);
  const initialRef = useRef(true);

  // Helper: show loader and schedule auto-hide after minDuration.
  const showWithAutoHide = React.useCallback(() => {
    setVisible(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setVisible(false), Math.max(400, minDuration));
  }, [minDuration]);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Initial mount: show then hide
  useEffect(() => {
    // Hide SSR loader (do not remove to avoid React hydration DOM ordering issues)
    const hideSsr = () => {
      const ssrEl = document.getElementById("__ssr_loader");
      if (ssrEl) {
        ssrEl.style.opacity = "0";
        ssrEl.style.pointerEvents = "none";
        ssrEl.style.display = "none";
      }
    };
    // Delay to next frame to let hydration stabilize
    requestAnimationFrame(() => requestAnimationFrame(hideSsr));

    if (initialRef.current) {
      initialRef.current = false;
      showWithAutoHide();
    }
  }, [minDuration, showWithAutoHide]);

  // Show on route change
  useEffect(() => {
    if (lastPathRef.current !== pathname) {
      lastPathRef.current = pathname;
      showWithAutoHide();
    }
  }, [pathname, showWithAutoHide]);

  // Capture clicks on internal links to show loader BEFORE navigation updates UI
  useEffect(() => {
    const onClickCapture = (e) => {
      const target = e.target;
      if (!target) return;
      const anchor = target.closest && target.closest('a[href]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href) return;
      // Only internal links (starting with "/" or relative), ignore anchors/hash-only and downloads
      const isHash = href.startsWith('#');
      const isMailto = href.startsWith('mailto:') || href.startsWith('tel:');
      const isExternal = /^(https?:)?\/\//i.test(href) && !href.startsWith(location.origin);
      const isDownload = anchor.hasAttribute('download') || anchor.getAttribute('target') === '_blank';
      if (isHash || isMailto || isExternal || isDownload) return;
      // Likely a client-side nav; show and auto-hide even if route doesn't change
      showWithAutoHide();
    };
    document.addEventListener('click', onClickCapture, true);
    // Back/forward navigation
    const onPopState = () => showWithAutoHide();
    window.addEventListener('popstate', onPopState);
    // External unloads
    const onBeforeUnload = () => showWithAutoHide();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => {
      document.removeEventListener('click', onClickCapture, true);
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, [showWithAutoHide]);

  // Lock scroll when visible
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    if (visible) {
      html.classList.add('gl-lock');
      body && body.classList.add('gl-lock');
    } else {
      html.classList.remove('gl-lock');
      body && body.classList.remove('gl-lock');
    }
  }, [visible]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={visible}
      className={`gl-overlay ${visible ? "gl-show" : "gl-hide"}`}
    >
      <div className="gl-content">
        <div className="gl-spinner" aria-hidden="true" />
        <div className="gl-message">{message}</div>
      </div>
    </div>
  );
}
