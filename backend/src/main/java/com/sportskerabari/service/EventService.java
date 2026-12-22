package com.sportskerabari.service;

import com.sportskerabari.dto.request.CreateEventRequest;
import com.sportskerabari.dto.request.UpdateEventRequest;
import com.sportskerabari.dto.response.EventResponse;
import com.sportskerabari.dto.response.MessageResponse;

import java.util.List;
import java.util.UUID;

public interface EventService {

    List<EventResponse> listAllEvents();

    EventResponse getEventById(UUID id);

    EventResponse createEvent(CreateEventRequest request);

    EventResponse updateEvent(UUID id, UpdateEventRequest request);

    MessageResponse deleteEvent(UUID id);
}
