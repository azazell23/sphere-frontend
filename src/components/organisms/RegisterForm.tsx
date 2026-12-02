"use client";
import React, { MouseEvent, useState } from "react";
import Button from "../ui/Button";
import {
  IoPersonOutline,
  IoMailOutline,
  IoKeyOutline,
  IoKey,
  IoEyeOutline,
  IoEyeOffOutline,
  IoArrowForwardOutline,
  IoLogoGoogle,
} from "react-icons/io5";
import FormInput from "../ui/FormInput";
import axios from "axios";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "next/navigation";
import LoginWithButton from "../ui/LoginWithButton";

type Errors = Partial<
  Record<"username" | "email" | "password" | "confPassword", string>
>;

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfPassword, setShowConfPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confPassword, setConfPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const { register } = useAuth();

  const router = useRouter();

  const handleRegister = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confPassword) {
      setErrors({ confPassword: "Password doesn't match" });
      return;
    }

    try {
      await register(username, email, password);
      router.replace("/");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.errors) {
        const first = err.response.data.errors[0];
        setErrors({ [first.field]: first.message });
      }
    }
  };

  return (
    <div className="flex flex-col w-full gap-4 ">
      <LoginWithButton href="" Icon={IoLogoGoogle} loginWith="Google" />
      <div className="grid grid-cols-[1fr_auto_1fr] items-center px-3 gap-2">
        <div className="border-t border-secondary-dark"></div>
        <span className="text-[0.65rem] text-center font-medium">
          OR SIGN UP
        </span>
        <div className="border-t border-secondary-dark"></div>
      </div>
      <form onSubmit={handleRegister} className="flex flex-col gap-3">
        <FormInput
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          label="Username"
          placeholder="Username"
          leftIcon={IoPersonOutline}
          required
        />
        <FormInput
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="Email"
          placeholder="Email"
          leftIcon={IoMailOutline}
          required
        />
        <FormInput
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          label="Password"
          placeholder="Password"
          type={showPassword ? "text" : "password"}
          leftIcon={IoKeyOutline}
          rightIcon={showPassword ? IoEyeOffOutline : IoEyeOutline}
          rightIconOnClick={() => setShowPassword(!showPassword)}
          required
        />
        <FormInput
          value={confPassword}
          onChange={(e) => setConfPassword(e.target.value)}
          label="Confirm Password"
          placeholder="Confirm Password"
          type={showConfPassword ? "text" : "password"}
          leftIcon={IoKey}
          rightIcon={showConfPassword ? IoEyeOffOutline : IoEyeOutline}
          rightIconOnClick={() => setShowConfPassword(!showConfPassword)}
          required
        />
        <Button text="Register" type="submit" arrow={true} size="md" />
      </form>
    </div>
  );
}
