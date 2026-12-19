import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pramithi — Product-minded Software Engineer",
  description: "I investigate systems, understand products, and build software that works in the real world.",
  metadataBase: new URL("https://prami25r.github.io"),
  openGraph: {
    title: "Pramithi — Product-minded Software Engineer",
    description: "Engineering notes, product investigations and systems thinking.",
    url: "https://prami25r.github.io",
    siteName: "Pramithi",
    type: "website",
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
