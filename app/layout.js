import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GridBackground from "./components/GridBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  title: "Neha // Portfolio",
  description: "Minimalist portfolio showcasing clean, user-centric interface designs and interactive case studies.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <GridBackground />
        {children}
      </body>
    </html>
  );
}

