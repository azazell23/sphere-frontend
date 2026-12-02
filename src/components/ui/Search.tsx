import { cn } from "@/utils/utils";
import React from "react";
import { IoSearch } from "react-icons/io5";

export default function Search({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <div className="relative flex bg-secondary rounded-3xl pl-9 py-1">
      <IoSearch className="absolute left-4 bottom-[0.75rem]" />
      <input
        type="text"
        className={cn("flex flex-1 p-2 text-xs focus:outline-none ")}
        {...props}
      />
    </div>
  );
}
