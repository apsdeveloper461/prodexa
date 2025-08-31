"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { motion } from "framer-motion";
import Link from "next/link";
import SMLOGO from "../ui/sm-logo";
import { Loader2 } from "lucide-react";
import React from "react";
import { Auth } from "@/lib/integration-services/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const schema = z
  .object({
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Password must contain at least one special character"
      )
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(/[a-zA-Z]/, "Password must contain at least one alphabet"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

export default function NewPasswordForm({ token }: { token: string | null }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
const router=useRouter()
  const [loading, setLoading] = React.useState(false);
  const onSubmit = async (data: FormData) => {
    setLoading(true);
   try {
     const res = await Auth.resetPassword({
       token: token ? token : "",
       newPassword: data.password,
     });
     if (res.success) {
       toast.success(res.message);
       router.push('/auth/login');
     } else {
       toast.error(res.message, {
         description: res.details?.toString() || "",
       });
     }
     console.log(res);
   } catch (error) {
     toast.error("An error occurred while resetting the password.");
   }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex flex-col gap-6"
    >
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0">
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
                <SMLOGO />
                <h1 className="text-2xl font-bold">Set New Password</h1>
                <p className="text-muted-foreground text-balance">
                  Set a strong password to protect your account
                </p>
              </div>
              <div className="flex flex-col ">
                <Label htmlFor="password" className="p-1.5">
                  New Password
                </Label>
                <Input
                  {...register("password")}
                  placeholder="New password"
                  type="password"
                  aria-invalid={!!errors.password}
                />
                {errors.password && (
                  <span className="text-xs text-red-500 mt-1">
                    {errors.password.message}
                  </span>
                )}
              </div>
              <div className="flex flex-col ">
                <Label htmlFor="confirmPassword" className="p-1.5">
                  Confirm Password
                </Label>
                <Input
                  {...register("confirmPassword")}
                  placeholder="Confirm password"
                  type="password"
                  aria-invalid={!!errors.confirmPassword}
                />
                {errors.confirmPassword && (
                  <span className="text-xs text-red-500 mt-1">
                    {errors.confirmPassword.message}
                  </span>
                )}
              </div>
              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 mt-2 font-bold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" /> Setting...
                    </>
                  ) : (
                    "Set Password"
                  )}
                </Button>
              </motion.div>
              <div className="text-center text-sm">
                Back to{" "}
                <Link href="/auth/login" className="underline underline-offset-4">
                  Login
                </Link>
              </div>
            </div>
          </motion.form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By setting password, you agree to our{" "}
        <Link href="#">Terms of Service</Link> and{" "}
        <Link href="#">Privacy Policy</Link>.
      </div>
    </motion.div>
  );
}
