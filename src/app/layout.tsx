import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Zelasta Skin and Hair Clinic | Expert Care. Confident You.",
  description:
    "Personalised skin & hair care for women & men by Dr. M.M.A. Siddiqui (30+ years experience) at Liberty Plaza, Tolichowki, Hyderabad.",
  icons: {
    icon: "/images/zelasta-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#FAF3F2] text-[#33202A] font-sans"
      >
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
