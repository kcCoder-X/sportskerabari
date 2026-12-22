"use client";

import { useTeamMembers } from "@/hooks/use-team";
import { TeamCard } from "@/components/team/team-card";
import { Loader2 } from "lucide-react";

export default function TeamPage() {
  const { data: team, isLoading, isError } = useTeamMembers();

  return (
    <div className="container py-16">
      <div className="text-center max-w-xl mx-auto mb-14">
        <h1 className="text-3xl font-bold mb-3">Meet the Crew</h1>
        <p className="text-muted-foreground">
          The camera operators, commentators, drone pilots, and directors behind every SportsKerabari broadcast.
        </p>
      </div>

      {isLoading && (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {isError && (
        <p className="text-center text-destructive">Unable to load the team right now. Please try again later.</p>
      )}

      {team && team.length === 0 && (
        <p className="text-center text-muted-foreground">No team members to display yet.</p>
      )}

      {team && team.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  );
}
