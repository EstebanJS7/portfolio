"use client";

import { useEffect } from "react";
import Script from "next/script";
import { gaId, readChoice, useChoice } from "@/consent";
import { contact, ecosystem } from "@/content";

type GaWindow = Window & {
  dataLayer?: unknown[];
  [disabled: `ga-disable-${string}`]: boolean;
};

let started = false;

// Google's tag only understands `arguments` objects, not arrays.
function gtag(...args: unknown[]): void;
function gtag() {
  const w = window as unknown as GaWindow;
  w.dataLayer = w.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  w.dataLayer.push(arguments);
}

function removeCookies() {
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    const expired = `${name}=; Max-Age=0; path=/`;
    document.cookie = expired;
    document.cookie = `${expired}; domain=${location.hostname}`;
  }
}

/** Name of the event for the links worth counting. The address itself is never sent. */
function eventFor(link: HTMLAnchorElement) {
  const href = link.getAttribute("href") ?? "";
  if (href === contact.cv) return "cv_download";
  if (href.startsWith("mailto:")) return "email_click";
  if (href === contact.linkedin) return "linkedin_click";
  if (href === contact.github) return "github_click";
  if (href === ecosystem.url) return "apyte_click";
  return null;
}

/** Loads Google Analytics only after the visitor accepts it, and stops it if they change their mind. */
export function GoogleAnalytics() {
  const choice = useChoice();

  useEffect(() => {
    if (!gaId || choice === undefined) return;
    (window as unknown as GaWindow)[`ga-disable-${gaId}`] = choice !== "granted";
    if (choice !== "granted") {
      removeCookies();
      return;
    }
    if (started) return;
    started = true;
    gtag("js", new Date());
    gtag("config", gaId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  }, [choice]);

  useEffect(() => {
    if (!gaId) return;
    const onClick = (event: MouseEvent) => {
      if (readChoice() !== "granted" || !(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      const name = link && eventFor(link);
      if (name) gtag("event", name, { transport_type: "beacon" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!gaId || choice !== "granted") return null;
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />;
}
