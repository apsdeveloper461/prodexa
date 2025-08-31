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
import { ArrowRight } from "lucide-react";
import { Loader2 } from "lucide-react";
import SMLOGO from "../ui/sm-logo";
import React from "react";
import { Auth } from "@/lib/integration-services/auth";
import { toast } from "sonner";

const schema = z.object({
  email: z.string().email("Invalid email address"),
});

type FormData = z.infer<typeof schema>;

export default function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const [loading, setLoading] = React.useState(false);
  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      // Simulate async request
      const res = await Auth.forgotPassword(data.email);
      if(res.success){
        toast.success(res.message);
      }else{
        toast.error(res.message, {
          description: res.details?.toString() || "",
        });
      }
    } catch (error) {
      toast("An error occurred while sending the reset link.");
    } finally {
      setLoading(false);
    }
   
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
                <h1 className="text-2xl font-bold">Forgot Password</h1>
                <p className="text-muted-foreground text-balance">
                  We'll help you reset your password
                </p>
              </div>
              <div className="flex flex-col ">
                <Label htmlFor="email" className="p-1.5">
                  Email
                </Label>
                <Input
                  {...register("email")}
                  placeholder="Enter your email"
                  type="email"
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <span className="text-xs text-red-500 mt-1">
                    {errors.email.message}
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
                      <Loader2 className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      Send Reset Link <ArrowRight />
                    </>
                  )}
                </Button>
              </motion.div>
              <div className="text-center text-sm">
                Remembered your password?{" "}
                <Link href="/auth/login" className="underline underline-offset-4">
                  Login
                </Link>
              </div>
            </div>
          </motion.form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By resetting, you agree to our <Link href="#">Terms of Service</Link>{" "}
        and <Link href="#">Privacy Policy</Link>.
      </div>
    </motion.div>
  );
}
