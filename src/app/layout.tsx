import type { Metadata } from "next";
import localFont from "next/font/local";
import { Newsreader } from "next/font/google";
import "./globals.css";

const interDisplay = localFont({
  src: [
    {
      path: "../../public/assets/fonts/inter-display-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/inter-display-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/inter-display-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter-display",
  display: "swap",
});

const inter = localFont({
  src: [
    {
      path: "../../public/assets/fonts/inter-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/inter-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/inter-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/inter-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const generalSans = localFont({
  src: [
    { path: "./fonts/GeneralSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/GeneralSans-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HTI One — Connected Business Platform | High Tech Infosystems",
  description:
    "Manage recruitment, business calls and customer conversations from one connected platform.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interDisplay.variable} ${inter.variable} ${generalSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#131225]">
        {children}
      </body>
    </html>
  );
}
