"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/validators/loginSchema";
import { z } from "zod";
import SocialAuth from "./social-auth";
import { Loader2, User } from "lucide-react";
import Link from "next/link";
import SMLOGO from "../ui/sm-logo";
import { Auth } from "@/lib/integration-services/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
// import auth from "@/lib/integration-services/auth";

export function LoginForm({
  className
}: React.ComponentProps<"div">) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });
  const router=useRouter();

  const onSubmit = async (data: z.infer<typeof loginSchema>) => {
    // Simulate API call with loading state
    try {
      const res = await Auth.login({ email: data.email, password: data.password });
      if (res.success) {
        console.log("Login successful: ", res);
        router.push("/dashboard");
        toast("Login successful");
      }else{
        toast.error("Login failed", {
          description: res?.message || ""
        });
      }
    } catch (error) {
      console.error("Login failed: ", error);
      toast.error("Login failed", {
        description: "Unknown error."
      });
    }
    console.log(data);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cn("flex flex-col gap-6", className)}
    >
      <Card className="overflow-hidden  p-0">
        <CardContent className="grid p-0  ">
          
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="p-6 md:p-8"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col items-center text-center">
                <SMLOGO/>
                <h1 className="text-2xl font-bold">Welcome back</h1>
                <p className="text-muted-foreground text-balance">
                  Login to your Prodexa account
                </p>
              </div>
              <div className="">
                <Label htmlFor="email" className="p-1.5">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <span className="text-xs text-red-500 mt-1">
                    {errors.email.message}
                  </span>
                )}
              </div>
              <div className="">
                <div className="flex items-center">
                  <Label htmlFor="password" className="p-2">
                    Password
                  </Label>
                  <Link
                    href="/auth/forgot-password"
                    className="ml-auto text-sm underline-offset-2 hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Password"
                  {...register("password")}
                  aria-invalid={!!errors.password}
                />
                {errors.password && (
                  <span className="text-xs text-red-500 mt-1">
                    {errors.password.message}
                  </span>
                )}
              </div>
              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin h-4 w-4" /> Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </Button>
              </motion.div>
              <div className="relative text-center text-sm ">
                <span className="text-muted-foreground relative z-10 px-2">
                  Or continue with
                </span>
              </div>
              <SocialAuth />
              <div className="text-center text-sm">
                Don&apos;t have an account?{" "}
                <Link href="/auth/register" className="underline underline-offset-4">
                  Sign up
                </Link>
              </div>
            </div>
          </motion.form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our{" "}
        <Link href="#">Terms of Service</Link> and{" "}
        <Link href="#">Privacy Policy</Link>.
      </div>
    </motion.div>
  );
}
