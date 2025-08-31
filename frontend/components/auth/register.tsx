"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/validators/registerSchema";
import { z } from "zod";
import SocialAuth from "./social-auth";
import { Loader2 } from "lucide-react";
import SMLOGO from "../ui/sm-logo";
// import auth from "@/lib/integration-services/auth";
import { Auth } from "@/lib/integration-services/auth";
import { toast } from "sonner";

export function RegisterForm({ className }: React.ComponentProps<"div">) {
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
   try {
    const res=await Auth.registerUser({
      fullName: data.fullName,
      email: data.email,
      password: data.password
    });

    console.log("Registration successful: ", res);
    if(!res.success){
      toast.error("Registration failed", {
        description: res.message|| ""
      });
      return;
    }else{
      toast.success("Registration successful", {
        description: res.message || ""
      });
      // router.push(`/auth/email-confirmation`);
    }
   } catch (error) {
    toast.error("Registration failed", {
      description: "Please try again later."
    });
    console.error("Registration failed: ", error);
   }
    // console.log(data);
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
                <SMLOGO />
                <h1 className="text-2xl font-bold">Create your account</h1>
                <p className="text-muted-foreground text-balance">
                  Register to Prodexa
                </p>
              </div>
              <div className="">
                <Label htmlFor="fullName" className="p-1.5">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Full Name"
                  {...register("fullName")}
                  aria-invalid={!!errors.fullName}
                />
                {errors.fullName && (
                  <span className="text-xs text-red-500 ">
                    {errors.fullName.message}
                  </span>
                )}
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
                <Link href="/auth/login" className="underline underline-offset-4">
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
