"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/validators/registerSchema";
import { z } from "zod";
import SocialAuth from "./social-auth";
import { Loader2 } from "lucide-react";

export function RegisterForm({
  className
}: React.ComponentProps<"div">) {
  const { theme } = useTheme();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
  });

  const onSubmit = async (data: z.infer<typeof registerSchema>) => {
    // Simulate API call with loading state
    await new Promise((resolve) => setTimeout(resolve, 2000));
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
        <CardContent className="grid p-0 ">
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="p-6 md:p-8"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col items-center text-center">
                <img
                  src={
                    theme === "light"
                      ? "/dark-logo-sm.png"
                      : "/light-logo-sm.png"
                  }
                  className="size-10 rounded-lg mb-2"
                  alt="Prodexa Logo"
                />
                <h1 className="text-2xl font-bold">Create your account</h1>
                <p className="text-muted-foreground text-balance">
                  Register to Prodexa
                </p>
              </div>
              <div className="">
                <div className="flex gap-3">
                  <div className="flex-1 ">
                    <Label htmlFor="firstName" className="p-1.5">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="First Name"
                      {...register("firstName")}
                      aria-invalid={!!errors.firstName}
                    />
                    {errors.firstName && (
                      <span className="text-xs text-red-500 ">
                        {errors.firstName.message}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <Label htmlFor="lastName" className="p-1.5">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Last Name"
                      {...register("lastName")}
                      aria-invalid={!!errors.lastName}
                    />
                    {errors.lastName && (
                      <span className="text-xs text-red-500">
                        {errors.lastName.message}
                      </span>
                    )}
                  </div>
                </div>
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
                  <span className="text-xs text-red-500 ">
                    {errors.email.message}
                  </span>
                )}
              </div>
              <div className="">
                <Label htmlFor="password" className="p-1.5">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Password"
                  {...register("password")}
                  aria-invalid={!!errors.password}
                />
                {errors.password && (
                  <span className="text-xs text-red-500 ">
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
                  className="w-full mt-2 flex items-center justify-center gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin h-4 w-4" />{" "}
                      Registering...
                    </>
                  ) : (
                    "Register"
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
                Already have an account?{" "}
                <Link href="/login" className="underline underline-offset-4">
                  Login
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
