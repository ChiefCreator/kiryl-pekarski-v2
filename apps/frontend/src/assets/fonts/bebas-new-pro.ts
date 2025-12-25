import localFont from "next/font/local";

export const bebasNewPro = localFont({
  src: [
    {
      path: "../../../public/fonts/bebas-new-pro/Bebas Neue Pro Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../public/fonts/bebas-new-pro/Bebas Neue Pro Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/bebas-new-pro/Bebas Neue Pro Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-secondary",
  fallback: ["system-ui"],
  adjustFontFallback: false,
});
