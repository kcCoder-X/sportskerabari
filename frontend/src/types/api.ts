import type {
  AccountStatus,
  AvailabilityStatus,
  BookingStatus,
  EventStatus,
  JobTitle,
  MessageStatus,
  Role,
  SportType,
} from "./enums";

// ---------- Auth ----------
export interface UserSummary {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  accountStatus: AccountStatus;
  profileImageUrl: string | null;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: UserSummary;
}

export interface MessageResponse {
  message: string;
}

export interface ApiErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  fieldErrors?: { field: string; message: string }[] | null;
}

// ---------- Team ----------
export interface TeamMember {
  id: string;
  fullName: string;
  jobTitle: JobTitle | null;
  phone: string;
  email: string;
  address: string | null;
  joinedSince: string | null;
  availabilityStatus: AvailabilityStatus;
  currentLocation: string | null;
  expectedAvailableTime: string | null;
  profileImageUrl: string | null;
  bio: string | null;
}

export interface TeamMemberAdmin extends Omit<TeamMember, "jobTitle"> {
  accountStatus: AccountStatus;
  requestedJobTitle: JobTitle | null;
  jobTitle: JobTitle | null;
  appliedAt: string;
}

// ---------- Events ----------
export interface EventItem {
  id: string;
  title: string;
  sportType: SportType;
  description: string | null;
  venue: string | null;
  eventDate: string | null;
  status: EventStatus;
  createdAt: string;
}

// ---------- Bookings ----------
export interface BookingAssignmentItem {
  id: string;
  teamMemberId: string;
  teamMemberName: string;
  assignedRole: string | null;
  assignedAt: string;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  eventId: string | null;
  sportType: SportType;
  eventTitle: string;
  venue: string;
  requestedDate: string;
  durationHours: number | null;
  packageType: string | null;
  specialRequirements: string | null;
  status: BookingStatus;
  adminNotes: string | null;
  rejectionReason: string | null;
  assignments: BookingAssignmentItem[];
  createdAt: string;
  updatedAt: string;
}

// ---------- Gallery ----------
export interface GalleryItem {
  id: string;
  title: string | null;
  imageUrl: string;
  eventId: string | null;
  sportType: SportType | null;
  createdAt: string;
}

// ---------- Contact ----------
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: MessageStatus;
  createdAt: string;
}

// ---------- Dashboard ----------
export interface DashboardStats {
  totalTeamMembers: number;
  pendingTeamMemberApplications: number;
  totalBookings: number;
  pendingBookings: number;
  approvedBookings: number;
  assignedBookings: number;
  completedBookings: number;
  newContactMessages: number;
  upcomingEvents: number;
}
