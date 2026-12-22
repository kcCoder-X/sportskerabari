package com.sportskerabari.entity;

import com.sportskerabari.entity.enums.AvailabilityStatus;
import com.sportskerabari.entity.enums.JobTitle;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "team_member_profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TeamMemberProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    /** Role requested by the applicant at self-registration time. */
    @Enumerated(EnumType.STRING)
    @Column(name = "requested_job_title")
    private JobTitle requestedJobTitle;

    /** Actual/confirmed role — defaults to requestedJobTitle unless admin overrides on approval. */
    @Enumerated(EnumType.STRING)
    @Column(name = "job_title")
    private JobTitle jobTitle;

    private String address;

    /** Set once the applicant is approved by an admin. */
    @Column(name = "joined_since")
    private LocalDate joinedSince;

    @Enumerated(EnumType.STRING)
    @Column(name = "availability_status", nullable = false)
    @Builder.Default
    private AvailabilityStatus availabilityStatus = AvailabilityStatus.OFFLINE;

    @Column(name = "current_location")
    private String currentLocation;

    @Column(name = "expected_available_time")
    private Instant expectedAvailableTime;

    @Column(columnDefinition = "TEXT")
    private String bio;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;
}
