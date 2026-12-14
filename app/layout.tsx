import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { site } from "@/lib/content";
import { Footer } from "@/components/footer";
import { SiteSurface } from "@/components/site-surface";
import { WorkSheetHost } from "@/components/work-sheet-host";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} h-full antialiased`}
      data-footer-tone="light"
      suppressHydrationWarning
    >
      <body className={`${geist.className} min-h-full text-foreground`}>
        <Script id="footer-tone" strategy="beforeInteractive">
          {`try{var h=+new Intl.DateTimeFormat("en-US",{hour:"numeric",hourCycle:"h23",timeZone:${JSON.stringify(site.timeZone)}}).format(new Date());document.documentElement.dataset.footerTone=h>=7&&h<17?"light":"dark"}catch(e){}`}
        </Script>
        <SiteSurface>{children}</SiteSurface>
        <Footer />
        {modal}
        <WorkSheetHost />
      </body>
    </html>
  );
}
