package com.sportskerabari.repository;

import com.sportskerabari.entity.AvailabilityLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface AvailabilityLogRepository extends JpaRepository<AvailabilityLog, UUID> {
    List<AvailabilityLog> findByTeamMemberProfileIdOrderByChangedAtDesc(UUID teamMemberProfileId);
}
