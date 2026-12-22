import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { TeamMember } from "@/types/api";

export function useTeamMembers() {
  return useQuery({
    queryKey: ["team", "public"],
    queryFn: async () => (await apiClient.get<TeamMember[]>("/public/team")).data,
  });
}

export function useTeamMember(id: string) {
  return useQuery({
    queryKey: ["team", "public", id],
    queryFn: async () => (await apiClient.get<TeamMember>(`/public/team/${id}`)).data,
    enabled: !!id,
  });
}
