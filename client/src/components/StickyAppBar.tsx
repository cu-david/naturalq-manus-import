import { useState } from "react";
import { useLocation } from "wouter";

const APP_STORE_STICKY_URL =
  "https://apps.apple.com/app/apple-store/id6765615828?pt=128111881&ct=web_sticky&mt=8";

export default function StickyAppBar() {
  const [dismissed, setDismissed] = useState(false);
  const [location] = useLocation();

  if (dismissed || location.startsWith("/download")) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Download NaturalQ iPhone App"
      className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-xl rounded-2xl border border-[#1F4D3A]/20 bg-[#162019]/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-center gap-3">
        <img
          src="/manus-storage/naturalq-logo_6f1bc1ce.png"
          alt="NaturalQ"
          className="h-10 w-10 shrink-0 rounded-xl bg-white p-1"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-[#FFE3C2]">
            Scan tea labels &amp; check your meds privately
          </p>
          <p className="truncate text-xs text-white/80">
            100% free iPhone app · Answers stay on your phone
          </p>
        </div>
        <a
          href={APP_STORE_STICKY_URL}
          onClick={() => {
            try {
              (window as any).posthog?.capture?.("app_store_click", {
                where: "sticky_bottom_bar",
                path: location,
                site: "naturalq.ai",
              });
            } catch {
              /* optional */
            }
          }}
          className="shrink-0 rounded-full bg-[#2E8B67] px-4 py-2 text-xs font-extrabold tracking-wide text-white transition hover:bg-[#257354]"
        >
          Get Free App
        </a>
        <button
          type="button"
          aria-label="Dismiss app banner"
          onClick={() => setDismissed(true)}
          className="shrink-0 px-1 text-sm text-white/60 hover:text-white"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
