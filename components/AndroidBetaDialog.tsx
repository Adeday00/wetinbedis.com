"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import { X } from "@phosphor-icons/react";

const OpenAndroidAccessContext = createContext<(() => void) | null>(null);

export function AndroidAccessProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = () => dialogRef.current?.showModal();

  return (
    <OpenAndroidAccessContext.Provider value={open}>
      {children}
      <dialog
        className="beta-dialog"
        ref={dialogRef}
        aria-labelledby="android-access-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <button className="beta-dialog-close" type="button" aria-label="Close Android early access details" onClick={() => dialogRef.current?.close()}>
          <X size={22} weight="bold" />
        </button>
        <span className="section-kicker">ANDROID EARLY ACCESS</span>
        <h2 id="android-access-title">Help us test the gist.</h2>
        <p>Android is in early testing while we wait on Google Play. It isn’t public yet.</p>
        <p>To join, email us or DM us the <strong>Gmail address linked to your Google Play account</strong>. Please don’t send your password.</p>
        <div className="beta-dialog-actions">
          <a className="beta-dialog-primary" href="mailto:support@wetinbedis.com?subject=Android%20early%20access">Email us</a>
          <a className="beta-dialog-secondary" href="https://www.instagram.com/playwetinbedis/" target="_blank" rel="noopener noreferrer">DM on Instagram</a>
        </div>
      </dialog>
    </OpenAndroidAccessContext.Provider>
  );
}

export function AndroidAccessButton({ className, children }: { className?: string; children: ReactNode }) {
  const open = useContext(OpenAndroidAccessContext);
  if (!open) throw new Error("AndroidAccessButton must be used within AndroidAccessProvider");

  return (
    <button className={className} type="button" onClick={open}>
      {children}
    </button>
  );
}
