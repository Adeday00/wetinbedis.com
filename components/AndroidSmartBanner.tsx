"use client";

import { useEffect, useState } from "react";
import { ANDROID_BANNER_DISMISS_KEY, isAndroidMobile } from "@/lib/android-beta";

type AndroidSmartBannerProps = {
  onJoin: () => void;
};

export default function AndroidSmartBanner({ onJoin }: AndroidSmartBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isAndroidMobile()) return;
    try {
      if (window.localStorage.getItem(ANDROID_BANNER_DISMISS_KEY) === "1") return;
    } catch {
      // Storage can throw in private mode. Still offer the banner.
    }
    setVisible(true);
  }, []);

  function dismiss() {
    try {
      window.localStorage.setItem(ANDROID_BANNER_DISMISS_KEY, "1");
    } catch {
      // Hiding for this visit is enough when storage is blocked.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="android-banner" aria-label="Wetin Be Dis Android closed beta">
      <button
        className="android-banner-dismiss"
        type="button"
        aria-label="Dismiss Android beta banner"
        onClick={dismiss}
      >
        <span aria-hidden="true">×</span>
      </button>
      <img className="android-banner-icon" src="/brand/app-icon.png" alt="" width={48} height={48} />
      <div className="android-banner-copy">
        <strong>Wetin Be Dis</strong>
        <span>Android Closed Beta · Free</span>
      </div>
      <button className="android-banner-cta" type="button" onClick={onJoin}>
        Join Beta
      </button>
    </aside>
  );
}
