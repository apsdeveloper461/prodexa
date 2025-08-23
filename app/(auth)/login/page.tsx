import { LoginForm } from "@/components/auth/login-form"
import AnimatedBackground from "@/components/ui/animated-background"

export default function LoginPage() {
  return (
    <div className="  flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <AnimatedBackground />
      <div className="w-full max-w-md md:max-w-lg">
        <LoginForm />
      </div>
    </div>
  );
}
