"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import SMLOGO from "../ui/sm-logo";
import { ArrowRight } from "lucide-react";

export interface AuthStatusProps {
  status: "failure" | "verified" | "failure-verified" | "success";
}

const AuthStatus: React.FC<AuthStatusProps> = ({ status }) => {
  const router = useRouter();

  const handleLogin = () => {
    router.push("/auth/login");
  };

  const handleDashboard = () => {
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-6">
      <SMLOGO />
      {status === "failure" && (
        <>
          <h2 className=" font-semibold">
            Failed to login with Google/GitHub.
          </h2>
          <p className="text-center">
            Please try logging in again or use a different authentication
            method. If the issue persists, contact support for assistance.
          </p>
          <Button className="px-4 py-2 " onClick={handleLogin}>
            Login with other method <ArrowRight />
          </Button>
        </>
      )}
      {status === "verified" && (
        <>
          <h2 className=" font-semibold">Your email is verified!</h2>
          <p className="text-center">
            Thank you for verifying your email address. You can now access all
            features of the application.
          </p>
          <Button className="px-4 py-2" onClick={handleDashboard}>
            Go to Dashboard <ArrowRight />
          </Button>
        </>
      )}
      {status === "failure-verified" && (
        <>
          <h2 className="font-semibold">Email not verified</h2>
          <p className="text-center">
            Please verify your email address to access all features.
          </p>
          <Button className="px-4 py-2 " onClick={handleLogin}>
            Login <ArrowRight />
          </Button>
        </>
      )}
      {status === "success" && (
        <>
          <h2 className=" font-semibold">Successfully logged in!</h2>
          <p className="text-center">
            You can now access all features of the application.
          </p>
          <Button className="px-4 py-2 " onClick={handleDashboard}>
            Go to Dashboard <ArrowRight />
          </Button>
        </>
      )}
    </div>
  );
};

export default AuthStatus;
