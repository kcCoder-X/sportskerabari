import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { TeamMember } from "@/types/api";
import type { UpdateProfileFormValues, UpdateAvailabilityFormValues } from "@/schemas/profile";

export function useOwnProfile() {
  return useQuery({
    queryKey: ["team-member", "own-profile"],
    queryFn: async () => (await apiClient.get<TeamMember>("/team-member/profile")).data,
  });
}

export function useUpdateOwnProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values: UpdateProfileFormValues) =>
      (await apiClient.put<TeamMember>("/team-member/profile", values)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["team-member", "own-profile"] }),
  });
}

export function useUpdateOwnAvailability() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values: UpdateAvailabilityFormValues) => {
      const payload = {
        ...values,
        expectedAvailableTime: values.expectedAvailableTime
          ? new Date(values.expectedAvailableTime).toISOString()
          : undefined,
      };
      return (await apiClient.patch<TeamMember>("/team-member/availability", payload)).data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["team-member", "own-profile"] }),
  });
}

export function useUploadOwnProfileImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      return (
        await apiClient.post<TeamMember>("/team-member/profile/image", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
      ).data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["team-member", "own-profile"] }),
  });
}
