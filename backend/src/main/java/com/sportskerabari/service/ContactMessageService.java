package com.sportskerabari.service;

import com.sportskerabari.dto.request.SubmitContactMessageRequest;
import com.sportskerabari.dto.response.ContactMessageResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.entity.enums.MessageStatus;

import java.util.List;
import java.util.UUID;

public interface ContactMessageService {

    MessageResponse submit(SubmitContactMessageRequest request);

    List<ContactMessageResponse> listAll(MessageStatus status);

    ContactMessageResponse updateStatus(UUID id, MessageStatus status);
}
