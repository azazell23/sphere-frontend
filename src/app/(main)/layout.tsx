"use client";
import BottomNav from "@/components/ui/BottomNav";
import Navbar from "@/components/ui/Navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <BottomNav />
    </>
  );
}
