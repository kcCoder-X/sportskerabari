"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { registerTeamMemberSchema, type RegisterTeamMemberFormValues, jobTitleOptions } from "@/schemas/auth";
import { apiClient, getApiErrorMessage } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { titleCase } from "@/lib/utils";
import type { MessageResponse } from "@/types/api";

export default function RegisterTeamMemberPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterTeamMemberFormValues>({ resolver: zodResolver(registerTeamMemberSchema) });

  const requestedJobTitle = watch("requestedJobTitle");

  const onSubmit = async (values: RegisterTeamMemberFormValues) => {
    setServerError(null);
    try {
      const { data } = await apiClient.post<MessageResponse>("/auth/register/team-member", {
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        requestedJobTitle: values.requestedJobTitle,
        address: values.address || undefined,
        password: values.password,
      });
      setSubmitted(data.message);
      toast.success("Application submitted!");
    } catch (error) {
      setServerError(getApiErrorMessage(error, "Unable to submit application"));
    }
  };

  if (submitted) {
    return (
      <div className="container py-24 max-w-md text-center">
        <h1 className="text-2xl font-bold mb-3">Application Received</h1>
        <p className="text-muted-foreground mb-6">{submitted}</p>
        <Button asChild>
          <Link href="/login">Back to Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-16 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Join the SportsKerabari Crew</CardTitle>
          <CardDescription>
            Apply as a camera operator, commentator, drone pilot, director, or technician. An admin will review
            your application.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {serverError && <p className="text-sm text-destructive bg-destructive/10 rounded-md p-3">{serverError}</p>}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" {...register("fullName")} />
              {errors.fullName && <p className="text-sm text-destructive">{errors.fullName.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" {...register("phone")} />
              {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="requestedJobTitle">Role You're Applying For</Label>
              <Select
                value={requestedJobTitle}
                onValueChange={(v) => setValue("requestedJobTitle", v as typeof requestedJobTitle)}
              >
                <SelectTrigger id="requestedJobTitle">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {jobTitleOptions.map((title) => (
                    <SelectItem key={title} value={title}>
                      {titleCase(title)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.requestedJobTitle && (
                <p className="text-sm text-destructive">{errors.requestedJobTitle.message}</p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" {...register("address")} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" {...register("password")} />
              {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input id="confirmPassword" type="password" {...register("confirmPassword")} />
              {errors.confirmPassword && (
                <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Already approved?{" "}
            <Link href="/login" className="text-accent font-medium hover:underline">
              Log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
