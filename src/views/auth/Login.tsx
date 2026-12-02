import LoginForm from "@/components/organisms/LoginForm";
import AppIcon from "@/components/ui/AppIcon";
import Card from "@/components/ui/Card";
import Footer from "@/components/ui/Footer";
import { appName } from "@/config/config";
import Link from "next/link";

export default function Login() {
  return (
    <div className="flex flex-col flex-1 p-3 justify-center items-center gap-4 bg-hero-soft">
      <div className="py-3">
        <AppIcon />
      </div>
      <Card className="flex flex-col gap-6 h-full font-sans w-full max-w-[28rem] shadow-popover border border-line">
        <div className="flex flex-col items-center gap-2">
          <span className="text-2xl font-bold text-center">
            Welcome back to {appName}
          </span>
          <span className="text-xs text-center max-w-[20rem]">
            Log in to join the conversation and see what is happening right now.
          </span>
        </div>
        <LoginForm />
      </Card>
      <span className="text-sm text-center text-body">
        Don't have account?{" "}
        <Link href="/register" className="text-primary ">
          Register
        </Link>
      </span>
    </div>
  );
}
