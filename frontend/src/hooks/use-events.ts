import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { EventItem } from "@/types/api";

export function useEvents() {
  return useQuery({
    queryKey: ["events", "public"],
    queryFn: async () => (await apiClient.get<EventItem[]>("/public/events")).data,
  });
}
