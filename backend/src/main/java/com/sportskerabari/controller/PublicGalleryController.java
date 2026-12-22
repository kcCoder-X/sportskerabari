package com.sportskerabari.controller;

import com.sportskerabari.dto.response.GalleryItemResponse;
import com.sportskerabari.entity.enums.SportType;
import com.sportskerabari.service.GalleryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/public/gallery")
@RequiredArgsConstructor
public class PublicGalleryController {

    private final GalleryService galleryService;

    @GetMapping
    public ResponseEntity<List<GalleryItemResponse>> listGallery(
            @RequestParam(required = false) SportType sportType) {
        return ResponseEntity.ok(galleryService.listAll(sportType));
    }
}
