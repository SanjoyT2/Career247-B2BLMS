// ============================================================
// Career247 LMS — Shared TypeScript Types & Enums
// ============================================================

// --- User Roles ---
export enum Role {
  SUPER_ADMIN = "super_admin",
  ORG_ADMIN = "org_admin",
  MANAGER = "manager",
  INSTRUCTOR = "instructor",
  PARTICIPANT = "participant",
}

// --- Content Status ---
export enum ContentStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

// --- Enrollment ---
export enum EnrollmentStatus {
  ACTIVE = "active",
  COMPLETED = "completed",
  WITHDRAWN = "withdrawn",
  SUSPENDED = "suspended",
}

// --- Progress ---
export enum ProgressStatus {
  NOT_STARTED = "not_started",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
}

// --- Questions ---
export enum QuestionType {
  MCQ_SINGLE = "mcq_single",
  MCQ_MULTIPLE = "mcq_multiple",
}

export enum Difficulty {
  EASY = "easy",
  MEDIUM = "medium",
  HARD = "hard",
}

// --- Assessments ---
export enum AssessmentType {
  QUIZ = "quiz",
  EXAM = "exam",
  PRACTICE = "practice",
}

export enum SubmissionStatus {
  IN_PROGRESS = "in_progress",
  SUBMITTED = "submitted",
  GRADED = "graded",
}

// --- Content Blocks ---
export enum BlockType {
  RICH_TEXT = "rich_text",
  VIDEO = "video",
  IMAGE = "image",
  FILE = "file",
}

// --- Lesson Types ---
export enum LessonType {
  TEXT = "text",
  VIDEO = "video",
  MIXED = "mixed",
}

// --- Notifications ---
export enum NotificationType {
  ENROLLMENT_CONFIRMED = "enrollment_confirmed",
  LESSON_COMPLETED = "lesson_completed",
  ASSESSMENT_AVAILABLE = "assessment_available",
  ASSESSMENT_GRADED = "assessment_graded",
  COURSE_COMPLETED = "course_completed",
  MANAGER_REPORT = "manager_report",
  SYSTEM = "system",
}

// --- User Status ---
export enum UserStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  SUSPENDED = "suspended",
}

// --- API Response Types ---
export interface ApiResponse<T> {
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface ApiError {
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

// --- Branding ---
export interface BrandingConfig {
  logoUrl?: string;
  faviconUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: string;
}

// --- AI Guardrails ---
export interface GuardrailsConfig {
  blockedTopics: string[];
  maxMessagesPerDay: number;
  requireCurriculumContext: boolean;
  systemPrompt?: string;
}

// --- MCQ Option ---
export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

// --- Assessment Answer ---
export interface SubmissionAnswer {
  questionId: string;
  selectedOptionIds: string[];
}
