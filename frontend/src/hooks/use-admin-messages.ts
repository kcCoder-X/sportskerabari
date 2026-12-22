import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { ContactMessage } from "@/types/api";
import type { MessageStatus } from "@/types/enums";

export function useAdminMessages(status?: MessageStatus) {
  return useQuery({
    queryKey: ["admin", "messages", status ?? "all"],
    queryFn: async () =>
      (await apiClient.get<ContactMessage[]>("/admin/messages", { params: status ? { status } : undefined })).data,
  });
}

export function useUpdateMessageStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: MessageStatus }) =>
      (await apiClient.patch<ContactMessage>(`/admin/messages/${id}/status`, null, { params: { status } })).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "messages"] }),
  });
}
