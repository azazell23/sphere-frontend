import { cn } from "@/utils/utils";
import React from "react";

interface CardProps {
  className?: string;
  children: React.ReactNode;
}

export default function Card({ className, children }: CardProps) {
  return (
    <div className={cn("bg-white p-5 rounded-xl", className)}>{children}</div>
  );
}
