"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Mail, Phone, MapPin } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/schemas/contact";
import { apiClient, getApiErrorMessage } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MessageResponse } from "@/types/api";

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const submitMessage = useMutation({
    mutationFn: async (values: ContactFormValues) =>
      (await apiClient.post<MessageResponse>("/public/contact", values)).data,
  });

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const res = await submitMessage.mutateAsync(values);
      toast.success(res.message);
      reset();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to send message. Please try again."));
    }
  };

  return (
    <div className="container py-16 grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-3">Get in Touch</h1>
          <p className="text-muted-foreground">
            Have a question about our services or want to discuss a custom production? Reach out.
          </p>
        </div>
        <div className="space-y-4 text-sm">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-accent" /> hello@sportskerabari.com
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-accent" /> +977 98X XXX XXX
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-accent" /> Kathmandu, Nepal
          </div>
        </div>
      </div>

      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Send us a message</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Name *</Label>
                <Input id="name" {...register("name")} />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" {...register("email")} />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" {...register("phone")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" {...register("subject")} />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea id="message" rows={6} {...register("message")} />
              {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
            </div>

            <Button type="submit" size="lg" disabled={submitMessage.isPending}>
              {submitMessage.isPending ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
