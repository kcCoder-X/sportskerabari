package com.sportskerabari.service.impl;

import com.sportskerabari.dto.request.CreateEventRequest;
import com.sportskerabari.dto.request.UpdateEventRequest;
import com.sportskerabari.dto.response.EventResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.entity.Event;
import com.sportskerabari.entity.User;
import com.sportskerabari.exception.ResourceNotFoundException;
import com.sportskerabari.repository.EventRepository;
import com.sportskerabari.repository.UserRepository;
import com.sportskerabari.security.UserPrincipal;
import com.sportskerabari.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> listAllEvents() {
        return eventRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public EventResponse getEventById(UUID id) {
        return toResponse(findEvent(id));
    }

    @Override
    @Transactional
    public EventResponse createEvent(CreateEventRequest request) {
        UserPrincipal principal = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User admin = userRepository.findById(principal.getId())
                .orElseThrow(() -> ResourceNotFoundException.of("User", principal.getId()));

        Event event = Event.builder()
                .title(request.title())
                .sportType(request.sportType())
                .description(request.description())
                .venue(request.venue())
                .eventDate(request.eventDate())
                .createdBy(admin)
                .build();
        event = eventRepository.save(event);
        return toResponse(event);
    }

    @Override
    @Transactional
    public EventResponse updateEvent(UUID id, UpdateEventRequest request) {
        Event event = findEvent(id);

        if (request.title() != null) event.setTitle(request.title());
        if (request.sportType() != null) event.setSportType(request.sportType());
        if (request.description() != null) event.setDescription(request.description());
        if (request.venue() != null) event.setVenue(request.venue());
        if (request.eventDate() != null) event.setEventDate(request.eventDate());
        if (request.status() != null) event.setStatus(request.status());

        event = eventRepository.save(event);
        return toResponse(event);
    }

    @Override
    @Transactional
    public MessageResponse deleteEvent(UUID id) {
        Event event = findEvent(id);
        eventRepository.delete(event);
        return new MessageResponse("Event deleted");
    }

    private Event findEvent(UUID id) {
        return eventRepository.findById(id).orElseThrow(() -> ResourceNotFoundException.of("Event", id));
    }

    private EventResponse toResponse(Event e) {
        return new EventResponse(
                e.getId(), e.getTitle(), e.getSportType(), e.getDescription(),
                e.getVenue(), e.getEventDate(), e.getStatus(), e.getCreatedAt()
        );
    }
}
