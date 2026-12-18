export const ANDROID_BANNER_DISMISS_KEY = "wetinbedis-android-banner-dismissed";

export const ANDROID_BETA_INSTAGRAM = "https://www.instagram.com/playwetinbedis/";

const ANDROID_BETA_SUBJECT = "Join the Wetin Be Dis Android beta";
const ANDROID_BETA_BODY =
  "Hi! I'd like to join the Wetin Be Dis Android closed beta. My Google Play Gmail is: ";

export const ANDROID_BETA_MAILTO = `mailto:support@wetinbedis.com?subject=${encodeURIComponent(ANDROID_BETA_SUBJECT)}&body=${encodeURIComponent(ANDROID_BETA_BODY)}`;

type NavigatorWithUAData = Navigator & {
  userAgentData?: { platform?: string; mobile?: boolean };
};

/** Android phones and tablets only. iOS and desktop stay hidden. */
export function isAndroidMobile(): boolean {
  if (typeof navigator === "undefined") return false;

  const uaData = (navigator as NavigatorWithUAData).userAgentData;
  const platform = uaData?.platform ?? "";
  const userAgent = navigator.userAgent ?? "";

  if (/iPhone|iPad|iPod/i.test(userAgent) || /iPhone|iPad|iPod|iOS/i.test(platform)) {
    return false;
  }

  // userAgentData.platform when the browser exposes it, otherwise the UA string.
  if (/android/i.test(platform)) return true;
  return /Android/i.test(userAgent);
}
