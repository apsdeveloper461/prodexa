"use client";

import AuthStatus from '@/components/auth/auth-status';
import AnimatedBackground from '@/components/ui/animated-background';
import { Card, CardContent } from '@/components/ui/card';
import SMLOGO from '@/components/ui/sm-logo';
import React, { use } from 'react'
interface AuthStatusProps {
  status: "failure" | "verified" | "failure-verified" | "success";
}
export default function page({params}:{params:Promise<{status:string}>}) {
  const status=use(params).status
  if (!(status as AuthStatusProps["status"])) return <div>Invalid status</div>;
  else{
    return (
      <div className="  flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
        <AnimatedBackground />
        <div className="w-full max-w-md ">
           <Card className="overflow-hidden p-0">
                  <CardContent className="bg-card p-0">
          <AuthStatus status={status as AuthStatusProps["status"]} />
          </CardContent>
        </Card>
      </div>
      </div>
    );

  }
}
