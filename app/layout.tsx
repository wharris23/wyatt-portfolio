import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wyatt-portfolio-fawn.vercel.app"),
  title: "Wyatt Harris — Computer Engineer & Builder",
  description:
    "UF Computer Engineering student specializing in embedded systems, ML, and product. Eagle Scout. 1st Place hackathon winner. Published ML researcher.",
  openGraph: {
    title: "Wyatt Harris",
    description:
      "Computer Engineer building at the intersection of hardware, intelligence, and product.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070810",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-base text-primary">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
