import { footerItems } from "@/config/config";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <div className="flex w-full bg-white-alt shadow-md text-xs px-10 text-muted mt-8 pb-8">
      <div className="flex gap-4 flex-1 justify-center w-[50%]">
        {footerItems?.map(({ name, href }, index) => (
          <Link key={index} href={href}>
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}
