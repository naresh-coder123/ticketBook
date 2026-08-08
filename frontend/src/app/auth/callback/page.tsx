
"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function CallbackContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { loginWithToken } = useAuth();

  useEffect(() => {
    const token = params.get("token");
    const userParam = params.get("user");

    if (token && userParam) {
      try {
        const userObj = JSON.parse(decodeURIComponent(userParam));
        loginWithToken(token, userObj);
        router.push("/events");
      } catch (err) {
        console.error("Failed to parse user from query param", err);
        router.push("/login");
      }
    }
  }, [params, router, loginWithToken]);

  return <div>Signing in...</div>;
}

export default function Callback() {
  return (
    <Suspense fallback={<div>Signing in...</div>}>
      <CallbackContent />
    </Suspense>
  );
}