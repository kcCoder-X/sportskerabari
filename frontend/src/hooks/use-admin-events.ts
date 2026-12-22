import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { EventItem, MessageResponse } from "@/types/api";
import type { SportType } from "@/types/enums";

export interface CreateEventPayload {
  title: string;
  sportType: SportType;
  description?: string;
  venue?: string;
  eventDate?: string;
}

export function useAdminEvents() {
  return useQuery({
    queryKey: ["events", "public"],
    queryFn: async () => (await apiClient.get<EventItem[]>("/public/events")).data,
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CreateEventPayload) =>
      (await apiClient.post<EventItem>("/admin/events", payload)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["events"] }),
  });
}

export function useDeleteEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => (await apiClient.delete<MessageResponse>(`/admin/events/${id}`)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["events"] }),
  });
}
