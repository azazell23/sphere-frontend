import { cn } from "@/utils/utils";
import Link from "next/link";
import React from "react";
import { IoArrowForward } from "react-icons/io5";

const color_variants = {
  PRIMARY: "bg-primary text-white hover:bg-primary/90 font-semibold",
  SECONDARY: "bg-sky text-white hover:bg-sky/90 font-semibold",
};

const size_variants = {
  sm: "p-2 px-4",
  md: "p-3 px-6",
  lg: "p-[0.875rem] px-7 text-base",
};

interface ButtonProps extends React.ComponentProps<"button"> {
  color?: keyof typeof color_variants;
  size?: keyof typeof size_variants;
  arrow?: boolean;
  href?: string;
  text: string;
}

export default function Button({
  color = "PRIMARY",
  href,
  arrow = false,
  text,
  size = "sm",
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "rounded-3xl text-xs font-medium flex items-center justify-center gap-2",
    color_variants[color],
    size_variants[size],
    className,
  );
  if (!href) {
    return (
      <button className={classes} {...props}>
        {text}
        {arrow && <IoArrowForward />}
      </button>
    );
  } else {
    return (
      <Link href={href} className={classes}>
        {text}
        {arrow && <IoArrowForward />}
      </Link>
    );
  }
}
