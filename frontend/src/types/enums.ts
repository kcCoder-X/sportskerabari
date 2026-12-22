export type Role = "ADMIN" | "TEAM_MEMBER" | "CUSTOMER";

export type AccountStatus = "PENDING_APPROVAL" | "ACTIVE" | "REJECTED" | "SUSPENDED";

export type JobTitle =
  | "CAMERA_OPERATOR"
  | "COMMENTATOR"
  | "DRONE_PILOT"
  | "DIRECTOR"
  | "TECHNICIAN"
  | "EDITOR"
  | "PRODUCER"
  | "OTHER";

export type AvailabilityStatus =
  | "AVAILABLE"
  | "BUSY"
  | "STREAMING_LIVE"
  | "TRAVELLING"
  | "OFFLINE";

export type SportType =
  | "FOOTBALL"
  | "VOLLEYBALL"
  | "CRICKET"
  | "BASKETBALL"
  | "FUTSAL"
  | "OTHER";

export type EventStatus = "UPCOMING" | "LIVE" | "COMPLETED" | "CANCELLED";

export type BookingStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "ASSIGNED"
  | "COMPLETED"
  | "CANCELLED";

export type MessageStatus = "NEW" | "READ" | "RESPONDED" | "ARCHIVED";
