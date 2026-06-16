import "./globals.css";
import { Barlow_Condensed, Inter } from "next/font/google";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-barlow",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable}`}>
      <body className="bg-asphalt font-inter text-[13px] leading-normal text-text-main antialiased">
        {children}
      </body>
    </html>
  );
}
