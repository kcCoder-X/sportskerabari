package com.sportskerabari.repository;

import com.sportskerabari.entity.ContactMessage;
import com.sportskerabari.entity.enums.MessageStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ContactMessageRepository extends JpaRepository<ContactMessage, UUID> {
    List<ContactMessage> findByStatusOrderByCreatedAtDesc(MessageStatus status);

    List<ContactMessage> findAllByOrderByCreatedAtDesc();
}
