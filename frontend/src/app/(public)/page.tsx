import Link from "next/link";
import { Radio, Camera, Video, Users, ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const sports = ["Football", "Volleyball", "Cricket", "Basketball", "Futsal"];

const services = [
  {
    icon: Video,
    title: "Multi-Camera Live Streaming",
    description: "Professional multi-angle coverage with seamless switching for every match.",
  },
  {
    icon: Camera,
    title: "Aerial Drone Coverage",
    description: "Stunning aerial shots that bring a cinematic feel to tournament broadcasts.",
  },
  {
    icon: Radio,
    title: "Live Commentary",
    description: "Engaging, professional commentary in your language of choice.",
  },
  {
    icon: Users,
    title: "Full Production Crew",
    description: "Directors, technicians, and camera operators — a complete streaming team on-site.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="container py-24 md:py-32">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-accent/20 px-4 py-1 text-sm font-medium text-accent mb-6">
              Professional Sports Streaming
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Bring your tournament to every screen, live.
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              SportsKerabari delivers professional live streaming for football, volleyball, cricket,
              basketball, futsal, and more — with a crew that knows how to capture the moment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" variant="accent">
                <Link href="/booking">
                  Book a Stream <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                <Link href="/team">
                  Meet the Team <PlayCircle className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-10">
              {sports.map((sport) => (
                <span key={sport} className="rounded-full border border-white/20 px-3 py-1 text-xs text-primary-foreground/70">
                  {sport}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container py-20">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-3xl font-bold mb-3">What We Offer</h2>
          <p className="text-muted-foreground">
            End-to-end live streaming production, handled by professionals who live for game day.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      </section>

      {/* CTA */}
      <section className="bg-secondary/50">
        <div className="container py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Ready to stream your next tournament?</h3>
            <p className="text-muted-foreground">Submit a booking request and our team will take it from there.</p>
          </div>
          <div className="flex gap-3">
            <Button asChild size="lg" variant="accent">
              <Link href="/booking">Book Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
