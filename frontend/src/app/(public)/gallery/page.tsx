"use client";

import { useState } from "react";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import { useGallery } from "@/hooks/use-gallery";
import { Button } from "@/components/ui/button";
import { titleCase } from "@/lib/utils";
import type { SportType } from "@/types/enums";

const sportFilters: (SportType | "ALL")[] = ["ALL", "FOOTBALL", "VOLLEYBALL", "CRICKET", "BASKETBALL", "FUTSAL"];

export default function GalleryPage() {
  const [filter, setFilter] = useState<SportType | "ALL">("ALL");
  const { data: items, isLoading, isError } = useGallery(filter === "ALL" ? undefined : filter);

  return (
    <div className="container py-16">
      <div className="text-center max-w-xl mx-auto mb-10">
        <h1 className="text-3xl font-bold mb-3">Gallery</h1>
        <p className="text-muted-foreground">Moments captured from tournaments we've covered.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {sportFilters.map((sport) => (
          <Button
            key={sport}
            size="sm"
            variant={filter === sport ? "accent" : "outline"}
            onClick={() => setFilter(sport)}
          >
            {sport === "ALL" ? "All" : titleCase(sport)}
          </Button>
        ))}
      </div>

      {isLoading && (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {isError && <p className="text-center text-destructive">Unable to load the gallery right now.</p>}

      {items && items.length === 0 && (
        <p className="text-center text-muted-foreground">No photos to show for this category yet.</p>
      )}

      {items && items.length > 0 && (
        <div className="columns-2 sm:columns-3 gap-4 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="break-inside-avoid overflow-hidden rounded-lg border relative group">
              <Image
                src={item.imageUrl}
                alt={item.title ?? "Gallery photo"}
                width={500}
                height={500}
                className="w-full h-auto object-cover transition-transform group-hover:scale-105"
              />
              {item.title && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <p className="text-white text-sm font-medium">{item.title}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
