package com.sportskerabari.controller;

import com.sportskerabari.dto.request.CreateGalleryItemRequest;
import com.sportskerabari.dto.response.GalleryItemResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.entity.enums.SportType;
import com.sportskerabari.service.GalleryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin/gallery")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminGalleryController {

    private final GalleryService galleryService;

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<GalleryItemResponse> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) UUID eventId,
            @RequestParam(required = false) SportType sportType) {
        CreateGalleryItemRequest request = new CreateGalleryItemRequest(title, eventId, sportType);
        return ResponseEntity.status(HttpStatus.CREATED).body(galleryService.uploadItem(file, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> delete(@PathVariable UUID id) {
        return ResponseEntity.ok(galleryService.deleteItem(id));
    }
}
