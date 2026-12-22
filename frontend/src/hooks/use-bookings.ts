import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { Booking } from "@/types/api";
import type { CreateBookingFormValues } from "@/schemas/booking";

export function useMyBookings() {
  return useQuery({
    queryKey: ["bookings", "my"],
    queryFn: async () => (await apiClient.get<Booking[]>("/bookings/my")).data,
  });
}

export function useMyBooking(id: string) {
  return useQuery({
    queryKey: ["bookings", "my", id],
    queryFn: async () => (await apiClient.get<Booking>(`/bookings/${id}`)).data,
    enabled: !!id,
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values: CreateBookingFormValues) => {
      const payload = {
        ...values,
        requestedDate: new Date(values.requestedDate).toISOString(),
        packageType: values.packageType || undefined,
        specialRequirements: values.specialRequirements || undefined,
      };
      return (await apiClient.post<Booking>("/bookings", payload)).data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings", "my"] });
    },
  });
}
