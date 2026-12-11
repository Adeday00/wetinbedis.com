import type { Metadata } from "next";
import Link from "next/link";
import { InstagramLogo, TiktokLogo, XLogo } from "@phosphor-icons/react/dist/ssr";
import "./globals.css";
import SiteHeader, { Brand } from "@/components/SiteHeader";
import TrackedAppStoreLink from "@/components/TrackedAppStoreLink";

export const metadata: Metadata = {
  metadataBase: new URL("https://wetinbedis.com"),
  title: "Wetin Be Dis — Nigerian Party Game",
  description: "Wetin Be Dis is the new Naija party game for family game night. Give clues, dodge the forbidden words, and see who knows the gist. Free on iPhone. Android is in early testing — DM us your Gmail.",
  openGraph: {
    title: "Wetin Be Dis — Nigerian Party Game",
    description: "You know the culture. Can you explain it?",
    url: "https://wetinbedis.com",
    siteName: "Wetin Be Dis",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wetin Be Dis — Nigerian Party Game",
    description: "You know the culture. Can you explain it?",
    images: ["/og.png"],
  },
  icons: { icon: "/brand/app-icon.png", apple: "/brand/app-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          id="openai-ads-pixel"
          dangerouslySetInnerHTML={{
            __html: `!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"EJFNzSNDeZCedTKMdvMvfX",debug:false});`,
          }}
        />
      </head>
      <body>
        <SiteHeader />
        {children}
        <footer>
          <div className="footer-brand">
            <Brand />
            <p>Your people already know the gist.</p>
            <nav className="footer-social" aria-label="Social">
              <a href="https://www.tiktok.com/@playwetinbedis" target="_blank" rel="noopener noreferrer">
                <TiktokLogo size={18} weight="fill" aria-hidden="true" /> TikTok
              </a>
              <a href="https://www.instagram.com/playwetinbedis/" target="_blank" rel="noopener noreferrer">
                <InstagramLogo size={18} weight="fill" aria-hidden="true" /> Instagram
              </a>
              <a className="footer-social-mark" href="https://x.com/Playwetinbedis" target="_blank" rel="noopener noreferrer" aria-label="X @Playwetinbedis">
                <XLogo size={18} weight="fill" aria-hidden="true" />
              </a>
            </nav>
          </div>
          <div className="footer-links"><strong>Play</strong><TrackedAppStoreLink>Download on the App Store</TrackedAppStoreLink><Link href="/#play">Try a round</Link><Link href="/#modes">Ways to play</Link><Link href="/#full-gist">Full Gist</Link></div>
          <div className="footer-links"><strong>Help</strong><Link href="/support/">Support</Link><Link href="/privacy/">Privacy</Link><Link href="/rules/challenge/">Challenge rules</Link><Link href="/rules/weekly-league/">Weekly League rules</Link><a href="mailto:support@wetinbedis.com">Contact</a></div>
          <div className="footer-bottom"><span>© 2026 David Adekanbi</span><span>Made with gist, from Naija to everywhere.</span></div>
        </footer>
      </body>
    </html>
  );
}
