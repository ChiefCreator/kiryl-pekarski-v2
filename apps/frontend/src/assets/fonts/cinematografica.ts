import localFont from "next/font/local";

export const cinematografica = localFont({
  src: [
    {
      path: "../../../public/fonts/cinematografica/Cinematografica-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../public/fonts/cinematografica/Cinematografica-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/cinematografica/Cinematografica-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-primary",
  fallback: ["system-ui"],
  adjustFontFallback: false,
});
