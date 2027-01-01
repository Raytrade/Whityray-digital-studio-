import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WhityRay Digital Studio | Websites & Digital Experiences",
  description: "WhityRay Digital Studio designs and develops modern websites, e-commerce experiences and custom digital products for ambitious businesses.",
  keywords: ["web development", "web design", "WordPress", "Shopify", "React", "Next.js", "Framer", "Webflow"],
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: {
    title: "WhityRay Digital Studio",
    description: "We turn ambitious ideas into useful digital experiences.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
