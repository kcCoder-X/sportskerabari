"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { setAccessToken } from "@/lib/auth";
import { useAuth } from "@/providers/auth-provider";

function dashboardPathFor(role: string) {
  if (role === "ADMIN") return "/dashboard/admin";
  if (role === "TEAM_MEMBER") return "/dashboard/team";
  return "/dashboard/customer";
}

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshCurrentUser } = useAuth();
  const ranOnce = useRef(false);

  useEffect(() => {
    if (ranOnce.current) return;
    ranOnce.current = true;

    async function finalize() {
      const accessToken = searchParams.get("accessToken");
      const refreshToken = searchParams.get("refreshToken");

      if (!accessToken || !refreshToken) {
        router.replace("/login?error=Google sign-in failed. Please try again.");
        return;
      }

      setAccessToken(accessToken);
      await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });

      await refreshCurrentUser();

      // Fetch the role directly since context state may not have propagated to this render yet.
      const meRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api/v1"}/auth/me`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      const me = await meRes.json();
      router.replace(dashboardPathFor(me.role));
    }

    finalize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container py-24 flex flex-col items-center gap-4 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      <p className="text-muted-foreground">Signing you in...</p>
    </div>
  );
}
