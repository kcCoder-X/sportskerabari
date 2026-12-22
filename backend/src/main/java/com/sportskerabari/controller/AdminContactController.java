package com.sportskerabari.controller;

import com.sportskerabari.dto.response.ContactMessageResponse;
import com.sportskerabari.entity.enums.MessageStatus;
import com.sportskerabari.service.ContactMessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin/messages")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminContactController {

    private final ContactMessageService contactMessageService;

    @GetMapping
    public ResponseEntity<List<ContactMessageResponse>> listAll(
            @RequestParam(required = false) MessageStatus status) {
        return ResponseEntity.ok(contactMessageService.listAll(status));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ContactMessageResponse> updateStatus(@PathVariable UUID id,
                                                                 @RequestParam MessageStatus status) {
        return ResponseEntity.ok(contactMessageService.updateStatus(id, status));
    }
}
