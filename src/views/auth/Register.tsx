import Card from "@/components/ui/Card";
import RegisterForm from "@/components/organisms/RegisterForm";
import Footer from "@/components/ui/Footer";
import Link from "next/link";
import { appName } from "@/config/config";
import AppIcon from "@/components/ui/AppIcon";

export default function Register() {
  return (
    <div className="flex flex-1 flex-col p-3 justify-center items-center bg-hero-soft gap-4">
      <div className="py-3">
        <AppIcon />
      </div>
      <Card className="flex flex-col gap-6 h-full font-sans w-full max-w-[28rem] shadow-popover">
        <div className="flex flex-col items-center gap-2">
          <span className="text-2xl font-bold">Create your account</span>
          <span className="text-sm">Join {appName} today</span>
        </div>
        <RegisterForm />
      </Card>
      <span className="text-sm text-center text-body">
        Already have an account?{" "}
        <Link href="/login" className="text-primary ">
          Sign In
        </Link>
      </span>
    </div>
  );
}
