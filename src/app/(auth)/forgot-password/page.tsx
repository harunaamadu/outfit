import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { ForgotBg } from "@/lib/auth";
import FeatureStrip from "@/components/common/FeatureStrip";
import { ForgotPasswordForm } from "@/components/auth";

export const metadata:Metadata = { title: "Forgotten password" };

const ForgotPasswordPage = () => {
  return (
    <main className="relative w-full min-h-screen flex flex-col mx-auto max-w-360 px-4 sm:px-6">
      {/* Main section */}
      <div className="relative flex-1 flex items-center justify-center px-4 sm:px-6">
        {/* Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src={ForgotBg}
            alt="login background"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Form container */}
        <div className="w-full md:ml-auto md:max-w-[45%] flex justify-center">
          <ForgotPasswordForm />
        </div>

        {/* Feature strip (always visible, no overlap) */}
        <div className="px-6 w-full h-30 absolute bottom-0 left-0 z-10 bg-amber-100">
          <FeatureStrip />
        </div>
      </div>
    </main>
  );
};

export default ForgotPasswordPage;
