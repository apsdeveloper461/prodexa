// New Password Set Page

import NewPasswordForm from "@/components/auth/new-password-form";
import AnimatedBackground from "@/components/ui/animated-background";

export default function NewPasswordPage() {
  return (
    <div className="  flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <AnimatedBackground />
      <div className="w-full max-w-md md:max-w-lg">
        <NewPasswordForm />
      </div>
    </div>
  );
}
