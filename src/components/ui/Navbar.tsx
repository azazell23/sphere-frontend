"use client";

import { cn } from "@/utils/utils";
import React from "react";
import AppIcon from "./AppIcon";
import Button from "./Button";
import { IoMenuSharp } from "react-icons/io5";
import { appIconUrl, appName } from "@/config/config";
import { useAuth } from "@/providers/AuthProvider";
import ProfilePicture from "./ProfilePicture";

interface NavbarProps {
  className?: string;
}

export default function Navbar({ className }: NavbarProps) {
  const { user, loading } = useAuth();
  if (loading) return null;

  return (
    <div
      className={cn(
        "flex flex-row font-sans w-full p-2 px-5 justify-between bg-white items-center sticky top-0 z-300 shadow-md",
        user && "hidden md:flex",
        className,
      )}
    >
      <AppIcon />
      <div className="flex flex-row items-center gap-6">
        <Button text="Join Now" href="/register" />
        <IoMenuSharp size={24} />
      </div>
    </div>
  );
}
