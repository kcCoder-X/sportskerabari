"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/auth-provider";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/team", label: "Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

function dashboardPathFor(role: string) {
  if (role === "ADMIN") return "/dashboard/admin";
  if (role === "TEAM_MEMBER") return "/dashboard/team";
  return "/dashboard/customer";
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { user, isLoading, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Radio className="h-6 w-6 text-accent" />
          SportsKerabari
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-accent",
                pathname === link.href ? "text-accent" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button asChild variant="accent" size="sm">
            <Link href="/booking">Book Now</Link>
          </Button>
          {!isLoading && user ? (
            <>
              <Button asChild variant="outline" size="sm">
                <Link href={dashboardPathFor(user.role)}>Dashboard</Link>
              </Button>
              <Button variant="ghost" size="sm" onClick={() => logout()}>
                Log out
              </Button>
            </>
          ) : (
            !isLoading && (
              <Button asChild variant="outline" size="sm">
                <Link href="/login">Log in</Link>
              </Button>
            )
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-background">
          <nav className="container flex flex-col gap-4 py-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-sm font-medium">
                {link.label}
              </Link>
            ))}
            <Button asChild variant="accent" size="sm" onClick={() => setOpen(false)}>
              <Link href="/booking">Book Now</Link>
            </Button>
            {!isLoading && user ? (
              <>
                <Button asChild variant="outline" size="sm" onClick={() => setOpen(false)}>
                  <Link href={dashboardPathFor(user.role)}>Dashboard</Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={() => logout()}>
                  Log out
                </Button>
              </>
            ) : (
              !isLoading && (
                <Button asChild variant="outline" size="sm" onClick={() => setOpen(false)}>
                  <Link href="/login">Log in</Link>
                </Button>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
