"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { loginSchema, type LoginFormValues } from "@/schemas/auth";
import { useAuth } from "@/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

function dashboardPathFor(role: string) {
  if (role === "ADMIN") return "/dashboard/admin";
  if (role === "TEAM_MEMBER") return "/dashboard/team";
  return "/dashboard/customer";
}

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const oauthError = searchParams.get("error");

  const onSubmit = async (values: LoginFormValues) => {
    setServerError(null);
    try {
      const user = await login(values.email, values.password);
      toast.success(`Welcome back, ${user.fullName}!`);
      router.push(dashboardPathFor(user.role));
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Unable to log in");
    }
  };

  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api/v1";
  const googleLoginUrl = `${apiBase.replace(/\/api\/v1$/, "")}/oauth2/authorization/google`;

  return (
    <div className="container py-20 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Log In</CardTitle>
          <CardDescription>Access your SportsKerabari account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {oauthError && (
            <p className="text-sm text-destructive bg-destructive/10 rounded-md p-3">{oauthError}</p>
          )}
          {serverError && (
            <p className="text-sm text-destructive bg-destructive/10 rounded-md p-3">{serverError}</p>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" {...register("password")} />
              {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Logging in..." : "Log In"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or</span>
            </div>
          </div>

          <Button asChild variant="outline" className="w-full">
            <a href={googleLoginUrl}>Continue with Google</a>
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-accent font-medium hover:underline">
              Sign up
            </Link>
          </p>
          <p className="text-center text-sm text-muted-foreground">
            Want to join the crew?{" "}
            <Link href="/register/team" className="text-accent font-medium hover:underline">
              Apply here
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
