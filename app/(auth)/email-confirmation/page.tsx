// Email Confirmation Page

import EmailConfirmationForm from "@/components/auth/email-confirmation-form";
import AnimatedBackground from "@/components/ui/animated-background";


export default function EmailConfirmationPage() {
  return (
    <div className="  flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <AnimatedBackground />
      <div className="w-full max-w-md md:max-w-lg">
        <EmailConfirmationForm />
      </div>
    </div>
  );
}
