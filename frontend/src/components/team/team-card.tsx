import Image from "next/image";
import { Mail, Phone, MapPin, Calendar, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AvailabilityBadge } from "./availability-badge";
import { formatDate, formatDateTime, titleCase } from "@/lib/utils";
import type { TeamMember } from "@/types/api";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[4/3] relative bg-secondary">
        {member.profileImageUrl ? (
          <Image src={member.profileImageUrl} alt={member.fullName} fill className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl font-bold text-muted-foreground">
            {member.fullName.charAt(0)}
          </div>
        )}
      </div>
      <CardContent className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-lg">{member.fullName}</h3>
            {member.jobTitle && <p className="text-sm text-accent font-medium">{titleCase(member.jobTitle)}</p>}
          </div>
          <AvailabilityBadge status={member.availabilityStatus} />
        </div>

        <div className="space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0" /> {member.phone}
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 shrink-0" /> {member.email}
          </div>
          {member.address && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0" /> {member.address}
            </div>
          )}
          {member.joinedSince && (
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 shrink-0" /> Joined {formatDate(member.joinedSince)}
            </div>
          )}
          {member.currentLocation && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" /> Currently at {member.currentLocation}
            </div>
          )}
          {member.expectedAvailableTime && (
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0" /> Available {formatDateTime(member.expectedAvailableTime)}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
