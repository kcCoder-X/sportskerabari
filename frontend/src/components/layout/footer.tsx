import Link from "next/link";
import { Radio, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-secondary/40 mt-24">
      <div className="container py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-bold text-lg mb-3">
            <Radio className="h-5 w-5 text-accent" />
            SportsKerabari
          </div>
          <p className="text-sm text-muted-foreground">
            Professional live streaming services for football, volleyball, cricket, basketball, futsal, and more.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link href="/services" className="hover:text-accent">Services</Link></li>
            <li><Link href="/team" className="hover:text-accent">Our Team</Link></li>
            <li><Link href="/gallery" className="hover:text-accent">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Get Started</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/booking" className="hover:text-accent">Book a Stream</Link></li>
            <li><Link href="/register/team" className="hover:text-accent">Join the Team</Link></li>
            <li><Link href="/contact" className="hover:text-accent">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@sportskerabari.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +977 98X XXX XXX</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Kathmandu, Nepal</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SportsKerabari. All rights reserved.
      </div>
    </footer>
  );
}
