
import { RegisterForm } from "@/components/auth/register";
import AnimatedBackground from "@/components/ui/animated-background";

export default function LoginPage() {
  return (
    <div className=" flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <AnimatedBackground/>
      <div className="w-full  rounded-4xl max-w-md md:max-w-lg ">
        <RegisterForm />
      </div>
    </div>
  );
}
