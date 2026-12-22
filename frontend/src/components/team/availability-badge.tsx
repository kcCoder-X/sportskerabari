import { Badge } from "@/components/ui/badge";
import { titleCase } from "@/lib/utils";
import type { AvailabilityStatus } from "@/types/enums";

const variantMap: Record<AvailabilityStatus, "success" | "warning" | "accent" | "secondary" | "destructive"> = {
  AVAILABLE: "success",
  BUSY: "warning",
  STREAMING_LIVE: "accent",
  TRAVELLING: "secondary",
  OFFLINE: "destructive",
};

export function AvailabilityBadge({ status }: { status: AvailabilityStatus }) {
  return <Badge variant={variantMap[status]}>{titleCase(status)}</Badge>;
}
