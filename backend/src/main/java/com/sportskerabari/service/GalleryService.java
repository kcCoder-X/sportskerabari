package com.sportskerabari.service;

import com.sportskerabari.dto.request.CreateGalleryItemRequest;
import com.sportskerabari.dto.response.GalleryItemResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.entity.enums.SportType;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface GalleryService {

    List<GalleryItemResponse> listAll(SportType sportType);

    GalleryItemResponse uploadItem(MultipartFile file, CreateGalleryItemRequest request);

    MessageResponse deleteItem(UUID id);
}
