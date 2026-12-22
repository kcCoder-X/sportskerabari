import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { MessageResponse, TeamMemberAdmin } from "@/types/api";
import type { JobTitle } from "@/types/enums";

export function useAllTeamMembersAdmin() {
  return useQuery({
    queryKey: ["admin", "team-members", "all"],
    queryFn: async () => (await apiClient.get<TeamMemberAdmin[]>("/admin/team-members")).data,
  });
}

export function usePendingApplications() {
  return useQuery({
    queryKey: ["admin", "team-members", "pending"],
    queryFn: async () => (await apiClient.get<TeamMemberAdmin[]>("/admin/team-members/pending")).data,
  });
}

export function useApproveApplication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, jobTitleOverride }: { id: string; jobTitleOverride?: JobTitle }) =>
      (
        await apiClient.patch<MessageResponse>(`/admin/team-members/${id}/approve`, {
          jobTitleOverride: jobTitleOverride ?? null,
        })
      ).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "team-members"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useRejectApplication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, reason }: { id: string; reason: string }) =>
      (await apiClient.patch<MessageResponse>(`/admin/team-members/${id}/reject`, { reason })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "team-members"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useDeactivateTeamMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) =>
      (await apiClient.delete<MessageResponse>(`/admin/team-members/${id}`)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "team-members"] }),
  });
}
