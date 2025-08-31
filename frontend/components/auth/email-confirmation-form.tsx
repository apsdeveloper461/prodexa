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
import React, { useRef } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import SMLOGO from "../ui/sm-logo";

const schema = z.object({
  code: z
    .string()
    .length(6, "Code must be 6 letters")
    .regex(/^[A-Za-z0-9]+$/, "Only letters and numbers allowed"),
});

type FormData = z.infer<typeof schema>;

export default function EmailConfirmationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  // Loading state for submission
  const [loading, setLoading] = React.useState(false);

  // 6 input fields for code
  const codeRefs = Array.from({ length: 6 }, () =>
    useRef<HTMLInputElement>(null)
  );
  const [codeArr, setCodeArr] = React.useState(["", "", "", "", "", ""]);
  const [submitted, setSubmitted] = React.useState(false);

  // Resend timer state
  const [resendTimer, setResendTimer] = React.useState(0);
  const [resending, setResending] = React.useState(false);

  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendTimer]);

  const handleInput = (idx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^A-Za-z0-9]/, "");
    if (!val) return;
    const newArr = [...codeArr];
    newArr[idx] = val[0];
    setCodeArr(newArr);
    if (val && idx < 5) codeRefs[idx + 1].current?.focus();
  };

  const handleKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      if (codeArr[idx]) {
        const newArr = [...codeArr];
        newArr[idx] = "";
        setCodeArr(newArr);
      } else if (idx > 0) {
        codeRefs[idx - 1].current?.focus();
      }
    } else if (e.key === "ArrowLeft" && idx > 0) {
      codeRefs[idx - 1].current?.focus();
    } else if (e.key === "ArrowRight" && idx < 5) {
      codeRefs[idx + 1].current?.focus();
    }
  };

  const handleSubmitCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const code = codeArr.join("");
    if (code.length === 6) {
      setLoading(true);
      // Simulate async submission
      await new Promise((resolve) => setTimeout(resolve, 1200));
      alert("Code submitted: " + code);
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    // Simulate resend request
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setResendTimer(60);
    setResending(false);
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
            onSubmit={handleSubmitCode}
            noValidate
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col items-center text-center">
                <SMLOGO />
                <h1 className="text-2xl font-bold">Email Confirmation</h1>
                <p className="text-muted-foreground text-balance">
                  Secure your account with email confirmation
                </p>
              </div>
              <div className="flex flex-col gap-3 items-center">
                <Label htmlFor="code" className="p-1.5 text-center ">
                  Enter 6-digit code
                </Label>
                <div className="flex gap-2 justify-center">
                  {codeArr.map((val, idx) => (
                    <Input
                      key={idx}
                      ref={codeRefs[idx]}
                      value={val}
                      onChange={(e) => handleInput(idx, e)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      maxLength={1}
                      className="w-10 h-12 text-center text-xl border-2 "
                      autoFocus={idx === 0}
                      inputMode="text"
                    />
                  ))}
                </div>
                {submitted && codeArr.join("").length !== 6 && (
                  <span className="text-red-500 text-sm block text-center">
                    Enter all 6 number code
                  </span>
                )}
              </div>
              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  className="w-full mt-2 flex items-center justify-center gap-2  font-bold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Confirm"
                  )}
                  {!loading && <ArrowRight />}
                </Button>
              </motion.div>
              <div className="text-center text-sm">
                Didn't receive a code?{" "}
                <Button
                  type="button"
                  variant="link"
                  className={`underline bg-transparent p-0 h-auto min-h-0 ${
                    resendTimer > 0 ? "cursor-not-allowed" : "cusrsor-pointer"
                  }`}
                  onClick={handleResend}
                  disabled={resendTimer > 0 || resending}
                >
                  {resendTimer > 0
                    ? `Resend (${resendTimer})`
                    : resending
                    ? "Resending..."
                    : "Resend"}
                </Button>
              </div>
            </div>
          </motion.form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By confirming, you agree to our <Link href="#">Terms of Service</Link>{" "}
        and <Link href="#">Privacy Policy</Link>.
      </div>
    </motion.div>
  );
}
