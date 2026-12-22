import { Badge } from "@/components/ui/badge";
import { titleCase } from "@/lib/utils";
import type { BookingStatus } from "@/types/enums";

const variantMap: Record<BookingStatus, "success" | "warning" | "accent" | "secondary" | "destructive"> = {
  PENDING: "warning",
  APPROVED: "accent",
  ASSIGNED: "success",
  COMPLETED: "secondary",
  REJECTED: "destructive",
  CANCELLED: "destructive",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return <Badge variant={variantMap[status]}>{titleCase(status)}</Badge>;
}
