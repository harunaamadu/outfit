import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { RegisterBg } from "@/lib/auth";
import FeatureStrip from "@/components/common/FeatureStrip";
import { RegisterForm } from "@/components/auth";

export const metadata:Metadata = { title: "Sign up" };

const RegisterPage = () => {
  return (
    <main className="relative w-full min-h-screen flex flex-col mx-auto max-w-360 px-4 md:px-6">
      {/* Main section */}
        {/* Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src={RegisterBg}
            alt="login background"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

      <div className="relative flex-1 flex items-center justify-center px-4 w-full h-full">
        {/* Form container */}
        <div className="w-full md:max-w-[45%] h-full md:ml-auto flex items-center justify-center">
          <RegisterForm />
        </div>
      </div>

      {/* Feature strip (always visible, no overlap) */}
      <div className="px-6 w-full h-full max-h-[13.5svh] flex items-center py-8">
        <FeatureStrip />
      </div>
    </main>
  );
};

export default RegisterPage;
