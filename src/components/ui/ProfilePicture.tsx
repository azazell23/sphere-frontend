import { cn } from "@/utils/utils";
import React from "react";

export default function ProfilePicture({
  className,
  ...props
}: React.ComponentProps<"img">) {
  return <img className={cn("w-9 rounded-4xl", className)} {...props} />;
}
