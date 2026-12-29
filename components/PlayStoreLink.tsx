import type { ComponentPropsWithoutRef } from "react";
import { PLAY_STORE_URL } from "@/lib/app-store";

type PlayStoreLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href">;

export default function PlayStoreLink(props: PlayStoreLinkProps) {
  return <a {...props} href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" />;
}
