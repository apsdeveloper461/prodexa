
import { RegisterForm } from "@/components/auth/register";

export default function LoginPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full rounded-4xl max-w-md md:max-w-4xl ">
        <RegisterForm />
      </div>
    </div>
  );
}
