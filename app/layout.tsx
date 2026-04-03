import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers"; // Import the Providers component
import Header from "@/components/Header"; // Adjust the path based on your folder structure

export const metadata: Metadata = {
  title: "stablecoin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        
        {/* Wrap the entire body content with Providers */}
        <Providers>
         <Header />
          {children}
        </Providers>

      </body>
    </html>
  );
}
