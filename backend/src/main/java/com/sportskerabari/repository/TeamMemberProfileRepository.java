package com.sportskerabari.repository;

import com.sportskerabari.entity.TeamMemberProfile;
import com.sportskerabari.entity.enums.AvailabilityStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TeamMemberProfileRepository extends JpaRepository<TeamMemberProfile, UUID> {

    Optional<TeamMemberProfile> findByUserId(UUID userId);

    List<TeamMemberProfile> findByAvailabilityStatus(AvailabilityStatus status);

    @org.springframework.data.jpa.repository.Query(
            "SELECT p FROM TeamMemberProfile p WHERE p.user.accountStatus = 'ACTIVE' AND p.user.active = true"
    )
    List<TeamMemberProfile> findAllActive();
}
