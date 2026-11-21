import type { Metadata, Viewport } from "next";

export const siteViewport: Viewport = {
  themeColor: "#1a1a2e",
};

export const siteMetadata: Metadata = {
  title: "Borhan Uddin",
  description: "Borhan Uddin - Full Stack Developer",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "Borhan Uddin",
    description: "Borhan Uddin - Full Stack Developer",
    url: "https://www.wapborhan.com",
    siteName: "Borhan Uddin",
    images: [
      {
        url: "https://borhanuddin.com/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Borhan Uddin",
    description: "Borhan Uddin - Full Stack Developer",
    images: ["https://borhanuddin.com/og-image.png"],
    creator: "@wapborhan",
    site: "@wapborhan",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Borhan Uddin",
    startupImage: [
      "/apple-touch-startup-image-640x1136.png",
      "/apple-touch-startup-image-750x1334.png",
      "/apple-touch-startup-image-1242x2208.png",
      "/apple-touch-startup-image-1125x2436.png",
      "/apple-touch-startup-image-828x1792.png",
      "/apple-touch-startup-image-1242x2688.png",
    ],
  },
};
