package com.sportskerabari.service.impl;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.sportskerabari.exception.BadRequestException;
import com.sportskerabari.service.CloudinaryService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class CloudinaryServiceImpl implements CloudinaryService {

    private final Cloudinary cloudinary;

    @Override
    public UploadResult uploadImage(byte[] fileBytes, String originalFilename, String folder) {
        try {
            Map<?, ?> result = cloudinary.uploader().upload(fileBytes, ObjectUtils.asMap(
                    "folder", "sportskerabari/" + folder,
                    "resource_type", "image",
                    "overwrite", true,
                    "transformation", ObjectUtils.asMap("quality", "auto", "fetch_format", "auto")
            ));
            String url = (String) result.get("secure_url");
            String publicId = (String) result.get("public_id");
            return new UploadResult(url, publicId);
        } catch (IOException ex) {
            log.error("Cloudinary upload failed for {}: {}", originalFilename, ex.getMessage());
            throw new BadRequestException("Failed to upload image. Please try again.");
        }
    }

    @Override
    public void deleteImage(String publicId) {
        if (publicId == null || publicId.isBlank()) return;
        try {
            cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
        } catch (IOException ex) {
            log.warn("Failed to delete Cloudinary asset {}: {}", publicId, ex.getMessage());
        }
    }
}
