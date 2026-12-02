"use client";

import { useAuth } from "@/providers/AuthProvider";
import HomeHeader from "@/components/molecules/HomeHeader";
import Landing from "./Landing";

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user) {
    return <Landing />;
  }
  return (
    <div className="flex flex-col bg-canvas">
      <div className="p-3 flex flex-col flex-1 gap-4">
        <HomeHeader />
        <main className="bg-white"></main>
      </div>
    </div>
  );
}
