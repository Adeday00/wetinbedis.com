"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import { ArrowRight, X } from "@phosphor-icons/react";
import AndroidSmartBanner from "@/components/AndroidSmartBanner";
import { ANDROID_BETA_INSTAGRAM, ANDROID_BETA_MAILTO } from "@/lib/android-beta";

const OpenAndroidBetaContext = createContext<() => void>(() => {});

export function AndroidBetaProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openBeta() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
  }

  return (
    <OpenAndroidBetaContext.Provider value={openBeta}>
      <AndroidSmartBanner onJoin={openBeta} />
      <div className="site-frame">{children}</div>
      <dialog
        className="beta-dialog"
        ref={dialogRef}
        aria-labelledby="beta-dialog-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <button className="beta-dialog-close" type="button" aria-label="Close Android beta details" onClick={() => dialogRef.current?.close()}>
          <X size={22} weight="bold" />
        </button>
        <span className="section-kicker">ANDROID CLOSED BETA</span>
        <h2 id="beta-dialog-title">Help us test the gist.</h2>
        <p>Android beta testing has started. We’re aiming for a wider release around December 14.</p>
        <p>To join, email us or DM us the <strong>Gmail address linked to your Google Play account</strong>. Please don’t send your password.</p>
        <div className="beta-dialog-actions">
          <a className="beta-dialog-primary" href={ANDROID_BETA_MAILTO}>Email us</a>
          <a className="beta-dialog-secondary" href={ANDROID_BETA_INSTAGRAM} target="_blank" rel="noopener noreferrer">DM on Instagram</a>
        </div>
      </dialog>
    </OpenAndroidBetaContext.Provider>
  );
}

export default function AndroidBetaDialog() {
  const openBeta = useContext(OpenAndroidBetaContext);

  return (
    <button className="beta-cta" type="button" onClick={openBeta}>
      Join the Android beta <ArrowRight size={18} weight="bold" aria-hidden="true" />
    </button>
  );
}
