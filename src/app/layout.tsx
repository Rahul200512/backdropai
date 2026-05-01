import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BackdropAI — Remove image backgrounds in your browser",
  description:
    "Drop any image. Get a transparent PNG in seconds. 100% in your browser — your photos never leave your device. Free forever, no signup, no API key.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='80' font-size='80'>✂️</text></svg>",
  },
  openGraph: {
    title: "BackdropAI — Remove image backgrounds in your browser",
    description:
      "Drop any image. Get a transparent PNG in seconds. 100% in your browser. Free forever.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="appNav">
          <div className="brand">
            <span className="brandIcon">✂️</span>
            <span className="brandName">BackdropAI</span>
          </div>
          <div className="navRight">
            <span className="privacyBadge">
              <span className="lockIcon">🔒</span> Runs in your browser
            </span>
          </div>
        </nav>
        {children}
        <footer className="appFooter">
          Built by Rahul ·{" "}
          <a
            href="https://www.linkedin.com/in/rahul-reddy-avula-37572b328/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
