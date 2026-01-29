import type { Metadata } from "next";
import { VT323, Fira_Code } from "next/font/google";
import "./globals.css";

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
});

export const metadata: Metadata = {
  title: "Gottingen Resonance",
  description: "Google Willow Digital Twin Interface - TPU Ironwood Cluster",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${vt323.variable} ${firaCode.variable} antialiased bg-[#050505] text-[#33ff00] h-screen w-screen overflow-hidden selection:bg-[#33ff00] selection:text-black`}
      >
        <div className="scanlines"></div>
        <div className="crt-flicker"></div>
        <div className="relative z-10 h-full w-full overflow-hidden flex flex-col">
            {children}
        </div>
      </body>
    </html>
  );
}
