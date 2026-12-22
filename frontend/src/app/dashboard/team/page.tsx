"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Upload } from "lucide-react";
import { updateProfileSchema, type UpdateProfileFormValues } from "@/schemas/profile";
import { useOwnProfile, useUpdateOwnProfile, useUploadOwnProfileImage } from "@/hooks/use-profile";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { AvailabilityBadge } from "@/components/team/availability-badge";
import { getApiErrorMessage } from "@/lib/api-client";
import { titleCase } from "@/lib/utils";

export default function TeamProfilePage() {
  const { data: profile, isLoading } = useOwnProfile();
  const updateProfile = useUpdateOwnProfile();
  const uploadImage = useUploadOwnProfileImage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UpdateProfileFormValues>({ resolver: zodResolver(updateProfileSchema) });

  useEffect(() => {
    if (profile) {
      reset({
        fullName: profile.fullName,
        phone: profile.phone,
        address: profile.address ?? "",
        bio: profile.bio ?? "",
      });
    }
  }, [profile, reset]);

  const onSubmit = async (values: UpdateProfileFormValues) => {
    try {
      await updateProfile.mutateAsync(values);
      toast.success("Profile updated");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to update profile"));
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await uploadImage.mutateAsync(file);
      toast.success("Profile picture updated");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to upload image"));
    }
  };

  if (isLoading || !profile) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">Update your personal details and profile picture.</p>
      </div>

      <Card>
        <CardContent className="p-6 flex items-center gap-6">
          <div className="relative h-20 w-20 rounded-full overflow-hidden bg-secondary shrink-0">
            {profile.profileImageUrl ? (
              <Image src={profile.profileImageUrl} alt={profile.fullName} fill className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-2xl font-bold text-muted-foreground">
                {profile.fullName.charAt(0)}
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className="font-semibold">{profile.fullName}</p>
            {profile.jobTitle && <p className="text-sm text-accent">{titleCase(profile.jobTitle)}</p>}
            <div className="mt-1"><AvailabilityBadge status={profile.availabilityStatus} /></div>
          </div>
          <div>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            <Button type="button" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} disabled={uploadImage.isPending}>
              <Upload className="h-4 w-4" /> {uploadImage.isPending ? "Uploading..." : "Change Photo"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>Your job title is confirmed by an admin and can't be edited here.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" {...register("fullName")} />
              {errors.fullName && <p className="text-sm text-destructive">{errors.fullName.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" {...register("phone")} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" {...register("address")} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" rows={4} {...register("bio")} />
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
