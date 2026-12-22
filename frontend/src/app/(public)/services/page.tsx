import Link from "next/link";
import { Camera, Video, Radio, Users, Mic, Film } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Video,
    title: "Multi-Camera Live Streaming",
    description:
      "Full HD multi-angle live coverage with a director switching feeds in real time for a broadcast-quality stream.",
  },
  {
    icon: Camera,
    title: "Aerial Drone Coverage",
    description: "Licensed drone pilots capturing sweeping aerial shots — perfect for opening ceremonies and stadium views.",
  },
  {
    icon: Mic,
    title: "Live Commentary",
    description: "Professional commentators who know the game, available in multiple languages on request.",
  },
  {
    icon: Radio,
    title: "Streaming to Your Platform",
    description: "We stream directly to YouTube, Facebook, or a custom platform of your choice.",
  },
  {
    icon: Film,
    title: "Post-Match Highlights",
    description: "Edited highlight reels delivered within 24 hours, ready for social media.",
  },
  {
    icon: Users,
    title: "Full Production Crew",
    description: "Camera operators, technicians, and a director — a complete on-site team for events of any size.",
  },
];

export default function ServicesPage() {
  return (
    <div className="container py-16">
      <div className="max-w-2xl mx-auto text-center mb-14">
        <h1 className="text-3xl font-bold mb-3">Our Services</h1>
        <p className="text-muted-foreground">
          Everything you need to bring your tournament to a live audience, handled end to end.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-14">
        {services.map((service) => (
          <Card key={service.title}>
            <CardHeader>
              <service.icon className="h-8 w-8 text-accent mb-2" />
              <CardTitle className="text-base">{service.title}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button asChild size="lg" variant="accent">
          <Link href="/booking">Request a Booking</Link>
        </Button>
      </div>
    </div>
  );
}
