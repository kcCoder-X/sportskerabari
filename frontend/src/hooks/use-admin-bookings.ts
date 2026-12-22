import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { Booking, MessageResponse } from "@/types/api";
import type { BookingStatus } from "@/types/enums";

export function useAdminBookings(status?: BookingStatus) {
  return useQuery({
    queryKey: ["admin", "bookings", status ?? "all"],
    queryFn: async () =>
      (await apiClient.get<Booking[]>("/admin/bookings", { params: status ? { status } : undefined })).data,
  });
}

export function useAdminBooking(id: string) {
  return useQuery({
    queryKey: ["admin", "bookings", "detail", id],
    queryFn: async () => (await apiClient.get<Booking>(`/admin/bookings/${id}`)).data,
    enabled: !!id,
  });
}

function invalidateBookings(queryClient: ReturnType<typeof useQueryClient>) {
  queryClient.invalidateQueries({ queryKey: ["admin", "bookings"] });
  queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
}

export function useApproveBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, adminNotes }: { id: string; adminNotes?: string }) =>
      (await apiClient.patch<MessageResponse>(`/admin/bookings/${id}/approve`, { adminNotes })).data,
    onSuccess: () => invalidateBookings(queryClient),
  });
}

export function useRejectBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, reason }: { id: string; reason: string }) =>
      (await apiClient.patch<MessageResponse>(`/admin/bookings/${id}/reject`, { reason })).data,
    onSuccess: () => invalidateBookings(queryClient),
  });
}

export function useAssignTeam() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      assignments,
    }: {
      id: string;
      assignments: { teamMemberId: string; assignedRole?: string }[];
    }) => (await apiClient.post<Booking>(`/admin/bookings/${id}/assign`, { assignments })).data,
    onSuccess: () => invalidateBookings(queryClient),
  });
}

export function useUnassignTeamMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ bookingId, teamMemberId }: { bookingId: string; teamMemberId: string }) =>
      (
        await apiClient.delete<MessageResponse>(`/admin/bookings/${bookingId}/assignments/${teamMemberId}`)
      ).data,
    onSuccess: () => invalidateBookings(queryClient),
  });
}

export function useCompleteBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) =>
      (await apiClient.patch<MessageResponse>(`/admin/bookings/${id}/complete`)).data,
    onSuccess: () => invalidateBookings(queryClient),
  });
}
