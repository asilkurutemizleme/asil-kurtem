import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function Analytics() {
  const pathname = useLocation({ select: (location) => location.pathname });
  useEffect(() => {
    const id = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY']?.trim();
    if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function (..._args: unknown[]) { window.dataLayer.push(arguments); };
      window.gtag("set", "developer_id.dZjgwMW", true);
      window.gtag("js", new Date());
      window.gtag("config", id, { send_page_view: false });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(script);
    }
    window.gtag("event", "page_view", { page_path: pathname, page_title: document.title, page_location: window.location.href });
  }, [pathname]);
  return null;
}