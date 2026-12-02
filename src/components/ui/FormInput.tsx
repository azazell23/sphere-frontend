import { cn } from "@/utils/utils";
import React, { ChangeEvent } from "react";
import { IconType } from "react-icons";

const variants = {
  PRIMARY: "bg-secondary text-black hover:bg-secondary/90",
  WHITE: "bg-white border-secondary",
};

interface FormInputProps extends React.ComponentProps<"input"> {
  label?: string;
  color?: keyof typeof variants;
  leftIcon?: IconType;
  rightIcon?: IconType;
  rightIconOnClick?: () => void;
  placeholder?: string;
}

export default function FormInput({
  label,
  color = "PRIMARY",
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  rightIconOnClick,
  placeholder,
  ...props
}: FormInputProps) {
  return (
    <div className="relative w-full bg-line rounded-3xl">
      <input
        placeholder=" "
        className={cn(
          "p-2 pt-[1rem] rounded-3xl w-full text-xs focus:outline-gray-500 focus:outline-primary peer",
          variants[color],
          LeftIcon && "pl-[3rem]",
        )}
        {...props}
      />
      {placeholder && (
        <label
          className={cn(
            "absolute text-xs text-ink left-[3rem] top-[0.7rem] pointer-events-none transition-all duration-200",
            "peer-focus:top-[0.2rem] peer-focus:text-[0.65rem]",
            "peer-focus:text-primary",
            "peer-not-placeholder-shown:top-[0.2rem]",
            "peer-not-placeholder-shown:text-[0.65rem]",
          )}
        >
          {placeholder}
        </label>
      )}
      {LeftIcon && (
        <LeftIcon
          className="absolute left-[1rem] top-[0.7rem] peer-focus:text-primary"
          size={16}
        />
      )}
      {RightIcon && (
        <RightIcon
          className="absolute right-[1rem] top-[0.7rem] cursor-pointer"
          size={16}
          onClick={rightIconOnClick}
        />
      )}
    </div>
  );
}
