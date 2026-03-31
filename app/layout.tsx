import Header from "@/components/header";
import "./globals.css";
import { Metadata } from "next";
import { Oswald } from "next/font/google";

export const metadata: Metadata = {
  title: "Products",
  description: "...",
};

const oswald = Oswald({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={oswald.className + " min-h-full flex flex-col"}>
        <Header />
        {children}
      </body>
    </html>
  );
}
