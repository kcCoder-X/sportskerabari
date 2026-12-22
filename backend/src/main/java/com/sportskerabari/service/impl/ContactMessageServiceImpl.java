package com.sportskerabari.service.impl;

import com.sportskerabari.dto.request.SubmitContactMessageRequest;
import com.sportskerabari.dto.response.ContactMessageResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.entity.ContactMessage;
import com.sportskerabari.entity.User;
import com.sportskerabari.entity.enums.MessageStatus;
import com.sportskerabari.exception.ResourceNotFoundException;
import com.sportskerabari.repository.ContactMessageRepository;
import com.sportskerabari.repository.UserRepository;
import com.sportskerabari.security.UserPrincipal;
import com.sportskerabari.service.ContactMessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ContactMessageServiceImpl implements ContactMessageService {

    private final ContactMessageRepository contactMessageRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public MessageResponse submit(SubmitContactMessageRequest request) {
        User user = resolveOptionalCurrentUser();

        ContactMessage message = ContactMessage.builder()
                .user(user)
                .name(request.name())
                .email(request.email())
                .phone(request.phone())
                .subject(request.subject())
                .message(request.message())
                .status(MessageStatus.NEW)
                .build();
        contactMessageRepository.save(message);

        return new MessageResponse("Thank you for reaching out. We'll get back to you shortly.");
    }

    @Override
    @Transactional(readOnly = true)
    public List<ContactMessageResponse> listAll(MessageStatus status) {
        List<ContactMessage> messages = status != null
                ? contactMessageRepository.findByStatusOrderByCreatedAtDesc(status)
                : contactMessageRepository.findAllByOrderByCreatedAtDesc();
        return messages.stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional
    public ContactMessageResponse updateStatus(UUID id, MessageStatus status) {
        ContactMessage message = contactMessageRepository.findById(id)
                .orElseThrow(() -> ResourceNotFoundException.of("Contact message", id));
        message.setStatus(status);
        contactMessageRepository.save(message);
        return toResponse(message);
    }

    /** Contact form is public — only attach a user if the caller happens to be authenticated. */
    private User resolveOptionalCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || !(auth.getPrincipal() instanceof UserPrincipal principal)) {
            return null;
        }
        return userRepository.findById(principal.getId()).orElse(null);
    }

    private ContactMessageResponse toResponse(ContactMessage m) {
        return new ContactMessageResponse(
                m.getId(), m.getName(), m.getEmail(), m.getPhone(),
                m.getSubject(), m.getMessage(), m.getStatus(), m.getCreatedAt()
        );
    }
}
