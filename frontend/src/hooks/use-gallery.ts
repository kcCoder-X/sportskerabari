import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { GalleryItem } from "@/types/api";
import type { SportType } from "@/types/enums";

export function useGallery(sportType?: SportType) {
  return useQuery({
    queryKey: ["gallery", "public", sportType ?? "all"],
    queryFn: async () =>
      (
        await apiClient.get<GalleryItem[]>("/public/gallery", {
          params: sportType ? { sportType } : undefined,
        })
      ).data,
  });
}
