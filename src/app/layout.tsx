import type { Metadata } from "next";
import "./global.css";
import { rajdhani, geistMono } from "@/lib/fonts";
import { siteMetadata } from "@/lib/metadata";
import { ThemeProvider } from "@/context/ThemeContext";
import { Analytics } from "@vercel/analytics/next";
import FloatingActions from "@/components/FloatingActions";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rajdhani.variable} ${geistMono.variable}`}
    >
      <body
        className={`${rajdhani.className} antialiased`}
        style={{ overflow: "auto" }}
      >
        <ThemeProvider>
          {children}
          <FloatingActions />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
