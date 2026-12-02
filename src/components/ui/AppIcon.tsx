import { appIconUrl, appName } from "@/config/config";
import React from "react";

export default function AppIcon() {
  return (
    <a
      href="/"
      className="flex flex-row items-center gap-2 text-primary-dark font-bold text-xl  border-hidden"
    >
      <img src={appIconUrl} alt={appName} className="w-9" />
      <p className="">{appName}</p>
    </a>
  );
}
