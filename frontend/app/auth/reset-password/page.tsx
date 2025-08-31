// New Password Set Page"
"use client";

import NewPasswordForm from "@/components/auth/new-password-form";
import AnimatedBackground from "@/components/ui/animated-background";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function NewPasswordPageContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <AnimatedBackground />
      <div className="w-full max-w-md ">
        <NewPasswordForm token={token} />
      </div>
    </div>
  );
}

export default function NewPasswordPage() {
  return (
    <Suspense fallback={<div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <Loader2 className="animate-spin" />
    </div>}>
      <NewPasswordPageContent />
    </Suspense>
  );
}
