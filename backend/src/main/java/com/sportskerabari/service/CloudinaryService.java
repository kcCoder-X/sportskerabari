package com.sportskerabari.service;

public interface CloudinaryService {

    record UploadResult(String url, String publicId) {}

    UploadResult uploadImage(byte[] fileBytes, String originalFilename, String folder);

    void deleteImage(String publicId);
}
