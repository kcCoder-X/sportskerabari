package com.sportskerabari.service.impl;

import com.sportskerabari.dto.request.CreateGalleryItemRequest;
import com.sportskerabari.dto.response.GalleryItemResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.entity.Event;
import com.sportskerabari.entity.GalleryItem;
import com.sportskerabari.entity.User;
import com.sportskerabari.entity.enums.SportType;
import com.sportskerabari.exception.BadRequestException;
import com.sportskerabari.exception.ResourceNotFoundException;
import com.sportskerabari.repository.EventRepository;
import com.sportskerabari.repository.GalleryItemRepository;
import com.sportskerabari.repository.UserRepository;
import com.sportskerabari.security.UserPrincipal;
import com.sportskerabari.service.CloudinaryService;
import com.sportskerabari.service.GalleryService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class GalleryServiceImpl implements GalleryService {

    private final GalleryItemRepository galleryItemRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final CloudinaryService cloudinaryService;

    @Override
    @Transactional(readOnly = true)
    public List<GalleryItemResponse> listAll(SportType sportType) {
        List<GalleryItem> items = sportType != null
                ? galleryItemRepository.findBySportTypeOrderByCreatedAtDesc(sportType)
                : galleryItemRepository.findAllByOrderByCreatedAtDesc();
        return items.stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional
    public GalleryItemResponse uploadItem(MultipartFile file, CreateGalleryItemRequest request) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select an image to upload");
        }
        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new BadRequestException("Only image files are allowed");
        }

        UserPrincipal principal = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User uploader = userRepository.findById(principal.getId())
                .orElseThrow(() -> ResourceNotFoundException.of("User", principal.getId()));

        Event event = null;
        if (request.eventId() != null) {
            event = eventRepository.findById(request.eventId())
                    .orElseThrow(() -> ResourceNotFoundException.of("Event", request.eventId()));
        }

        CloudinaryService.UploadResult result;
        try {
            result = cloudinaryService.uploadImage(file.getBytes(), file.getOriginalFilename(), "gallery");
        } catch (IOException e) {
            throw new BadRequestException("Failed to read uploaded file");
        }

        GalleryItem item = GalleryItem.builder()
                .title(request.title())
                .imageUrl(result.url())
                .imagePublicId(result.publicId())
                .event(event)
                .sportType(request.sportType())
                .uploadedBy(uploader)
                .build();
        item = galleryItemRepository.save(item);

        return toResponse(item);
    }

    @Override
    @Transactional
    public MessageResponse deleteItem(UUID id) {
        GalleryItem item = galleryItemRepository.findById(id)
                .orElseThrow(() -> ResourceNotFoundException.of("Gallery item", id));
        cloudinaryService.deleteImage(item.getImagePublicId());
        galleryItemRepository.delete(item);
        return new MessageResponse("Gallery item deleted");
    }

    private GalleryItemResponse toResponse(GalleryItem item) {
        return new GalleryItemResponse(
                item.getId(), item.getTitle(), item.getImageUrl(),
                item.getEvent() != null ? item.getEvent().getId() : null,
                item.getSportType(), item.getCreatedAt()
        );
    }
}
