// New Password Set Page"
"use client";
import NewPasswordForm from "@/components/auth/new-password-form";
import AnimatedBackground from "@/components/ui/animated-background";
import { useSearchParams } from "next/navigation";

export default function NewPasswordPage() {

  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  return (
    <div className="  flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <AnimatedBackground />
      <div className="w-full max-w-md ">
        <NewPasswordForm token={token} />
      </div>
    </div>
  );
}
