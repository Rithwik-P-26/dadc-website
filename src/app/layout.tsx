import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";

export const metadata: Metadata = {
  title: "DADC — Digital Arts & Design Club | IIT Delhi Abu Dhabi",
  description:
    "The Digital Arts and Design Club at IIT Delhi Abu Dhabi. A creative collective of designers, artists, and digital creators.",
  keywords: [
    "DADC",
    "Digital Arts",
    "Design Club",
    "IIT Delhi",
    "Abu Dhabi",
    "Creative",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="grain-overlay">
        <PageLoader />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
