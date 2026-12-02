"use client";
import React, { useState } from "react";
import Button from "../ui/Button";
import {
  IoMailOutline,
  IoKeyOutline,
  IoEyeOutline,
  IoEyeOffOutline,
  IoArrowForwardOutline,
  IoLogoGoogle,
} from "react-icons/io5";
import FormInput from "../ui/FormInput";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useAuth } from "@/providers/AuthProvider";
import LoginWithButton from "../ui/LoginWithButton";
import Link from "next/link";

type Errors = Partial<Record<"email" | "password", string>>;

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const router = useRouter();

  const { login } = useAuth();

  const handleLogin = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await login(email, password);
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
      <div className="flex justify-center">
        <LoginWithButton href="" Icon={IoLogoGoogle} loginWith="Google" />
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center px-3 gap-2">
        <div className="border-t border-line"></div>
        <span className="text-center text-muted text-label-xs">
          OR CONTINUE WITH EMAIL
        </span>
        <div className="border-t border-line"></div>
      </div>
      <form onSubmit={handleLogin} className="flex flex-col gap-3">
        <FormInput
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="Email"
          placeholder="Email"
          leftIcon={IoMailOutline}
          required
        />
        <div className="flex flex-col gap-1">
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
          <Link href={""} className="text-xs flex-1 text-right text-primary">
            Forgot password?
          </Link>
        </div>
        <div className="flex items-center text-xs text-muted gap-2">
          <label htmlFor="remember">Remember me</label>
        </div>
        <div className="flex items-center text-xs">
          <Button text="Login" arrow={true} size="md" className="flex-1" />
        </div>
      </form>
    </div>
  );
}
