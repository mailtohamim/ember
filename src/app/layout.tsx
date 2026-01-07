import type { Metadata } from "next";
import { Montserrat, Roboto, Anton } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { CartProvider } from "@/context/CartContext";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});


export const metadata: Metadata = {
  title: "EMBER | Fuel Your Fire",
  description: "Premium scientifically formulated supplements designed to fuel your ambition.",
  icons: {
    icon: [
      { url: "/assets/EMBER Logo Dark.svg", media: "(prefers-color-scheme: light)" },
      { url: "/assets/EMBER Logo.svg", media: "(prefers-color-scheme: dark)" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-ember-black font-body text-foreground antialiased",
          montserrat.variable,
          roboto.variable,
          anton.variable
        )}
      >
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
