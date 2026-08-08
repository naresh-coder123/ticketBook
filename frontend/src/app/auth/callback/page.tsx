
"use client";

import { useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function CallbackContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { loginWithToken } = useAuth();
  const processedRef = useRef(false);

  useEffect(() => {
    if (processedRef.current) return;

    const token = params.get("token");
    const userParam = params.get("user");

    if (token && userParam) {
      processedRef.current = true;
      try {
        let userObj: any;
        try {
          userObj = JSON.parse(userParam);
        } catch {
          userObj = JSON.parse(decodeURIComponent(userParam));
        }

        loginWithToken(token, userObj);
        router.replace("/events");
      } catch (err) {
        console.error("Failed to parse user from query param", err);
        router.replace("/login");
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