import Link from "next/link";
import React from "react";
import { IconType } from "react-icons";

interface LoginWitHButtonProps {
  href: string;
  Icon: IconType;
  loginWith: string;
}

export default function LoginWithButton({
  href,
  Icon,
  loginWith,
}: LoginWitHButtonProps) {
  return (
    <Link
      href={href}
      className="flex items-center justify-center rounded-3xl gap-2 border border-line p-2 w-full"
    >
      <Icon size={16} />
      <span className="text-xs font-semibold">Continue with {loginWith}</span>
    </Link>
  );
}
