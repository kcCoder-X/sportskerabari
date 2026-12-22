import { Target, Eye, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To make professional-grade live sports coverage accessible to every tournament, club, and community league.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To be the region's most trusted name in sports live streaming, known for reliability and production quality.",
  },
  {
    icon: Heart,
    title: "Our Values",
    text: "Punctuality, technical excellence, and a genuine love for the game — every crew member shares it.",
  },
];

export default function AboutPage() {
  return (
    <div className="container py-16">
      <div className="max-w-2xl mx-auto text-center mb-16">
        <h1 className="text-3xl font-bold mb-4">About SportsKerabari</h1>
        <p className="text-muted-foreground">
          SportsKerabari was founded to solve a simple problem: local sports tournaments deserved the same
          quality of live coverage as major league broadcasts. Today, our crews cover football, volleyball,
          cricket, basketball, and futsal events with multi-camera setups, drone coverage, and professional
          commentary — bringing every match to fans who can't be there in person.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {values.map((v) => (
          <Card key={v.title}>
            <CardHeader>
              <v.icon className="h-8 w-8 text-accent mb-2" />
              <CardTitle className="text-base">{v.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{v.text}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
