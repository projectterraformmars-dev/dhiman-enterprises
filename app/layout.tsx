import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Dhiman Enterprises | Furniture & Interior Design in Palampur", template: "%s | Dhiman Enterprises" },
  description: "Explore furniture and interior design services from Dhiman Enterprises in Palampur, Himachal Pradesh. Share your requirements and request a consultation.",
  openGraph: {
    title: "Dhiman Enterprises | Furniture & Interior Design",
    description: "Furniture and interior design enquiries in Palampur, Himachal Pradesh.",
    url: siteUrl, siteName: "Dhiman Enterprises", locale: "en_IN", type: "website"
  },
  twitter: { card: "summary_large_image", title: "Dhiman Enterprises", description: "Furniture & interior design in Palampur." },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}