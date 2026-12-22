package com.sportskerabari.repository;

import com.sportskerabari.entity.GalleryItem;
import com.sportskerabari.entity.enums.SportType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface GalleryItemRepository extends JpaRepository<GalleryItem, UUID> {
    List<GalleryItem> findBySportTypeOrderByCreatedAtDesc(SportType sportType);

    List<GalleryItem> findAllByOrderByCreatedAtDesc();
}
