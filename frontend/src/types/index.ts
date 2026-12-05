// ─── User & Auth ──────────────────────────────────────────────────────────────

export interface User {
  id: string
  email: string
  full_name: string
  college?: string
  degree?: string
  graduation_year?: number
  role: 'student' | 'admin'
  is_active: boolean
  created_at: string
}

// ─── Profile ──────────────────────────────────────────────────────────────────

export interface Skill {
  id: string
  name: string
  category: string
  proficiency: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  github_url?: string
  live_url?: string
  duration?: string
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  start_year: number
  end_year?: number
  cgpa?: number
}

export interface CareerPreferences {
  desired_roles: string[]
  industries: string[]
  preferred_location?: string
  remote_pref: 'remote' | 'hybrid' | 'onsite' | 'any'
  min_stipend?: number
  duration?: string
}

export interface StudentProfile {
  user_id: string
  phone?: string
  photo_url?: string
  branch?: string
  cgpa?: number
  location?: string
  skills: Skill[]
  projects: Project[]
  education: Education[]
  career_preferences: CareerPreferences
  completion_percentage: number
}

// ─── Internship ───────────────────────────────────────────────────────────────

export interface Internship {
  id: string
  google_job_id?: string
  title: string
  company: string
  company_domain?: string
  location: string
  is_remote: boolean
  description: string
  responsibilities?: string[]
  qualifications?: string[]
  benefits?: string[]
  skills: string[]
  salary_min?: number
  salary_max?: number
  currency?: string
  salary_period?: string
  employment_type?: string
  posted_date?: string
  apply_url?: string
  job_url?: string
  source?: string
  country?: string
  search_query?: string
  scraped_at?: string
  status: 'active' | 'expired' | 'closed'
  expires_at?: string
  created_at: string
}

export interface InternshipFilter {
  q?: string
  location?: string
  is_remote?: boolean
  skills?: string[]
  employment_type?: string
  min_salary?: number
  max_salary?: number
  min_stipend?: number
  posted_after?: string
  page?: number
  limit?: number
}

// ─── Recommendations ──────────────────────────────────────────────────────────

export interface MatchScore {
  overall: number
  skills: number
  location: number
  experience: number
  education: number
}

export interface Recommendation {
  id?: string
  user_id?: string
  internship_id?: string
  internship: Internship
  score: number
  explanation?: string
  matched_skills?: string[]
  missing_skills?: string[]
  match_score?: MatchScore
  reasoning?: string
  skill_gaps?: string[]
  generated_at?: string
}

// ─── Application ──────────────────────────────────────────────────────────────

export type ApplicationStatus =
  | 'saved'
  | 'applied'
  | 'assessment'
  | 'interview'
  | 'interviewing'
  | 'selected'
  | 'offered'
  | 'rejected'
  | 'withdrawn'

export interface Application {
  id: string
  user_id: string
  internship_id: string
  internship?: Internship
  status: ApplicationStatus
  applied_date?: string
  notes?: string
  follow_up_date?: string
  created_at: string
  updated_at: string
}

// ─── Resume ───────────────────────────────────────────────────────────────────

export interface ResumeAnalysis {
  score: number
  overall_score?: number
  sections?: Record<string, number>
  section_scores?: Record<string, number>
  strengths: string[]
  weaknesses: string[]
  improvements?: string[]
  suggestions?: string[]
  keywords?: string[]
  keywords_found?: string[]
  keywords_missing?: string[]
  summary_improvement?: string
  ats_score?: number
}

export interface Resume {
  id: string
  user_id: string
  filename: string
  file_url?: string
  file_size?: number
  content_text?: string
  analysis?: ResumeAnalysis
  is_primary?: boolean
  uploaded_at: string
}

// ─── Roadmap ──────────────────────────────────────────────────────────────────

export interface RoadmapItem {
  id: string
  user_id?: string
  skill?: string
  title?: string
  description: string
  category?: 'skill' | 'project' | 'certification' | 'experience' | 'networking'
  priority?: 'high' | 'medium' | 'low'
  status: 'todo' | 'in_progress' | 'done' | 'completed' | 'not_started'
  duration_weeks?: number
  estimated_weeks?: number
  resources?: string[]
  project_suggestion?: string
  target_role?: string
  order?: number
  created_at?: string
  updated_at?: string
}

// ─── Chat / Assistant ─────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string
  session_id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

// ─── Notifications ────────────────────────────────────────────────────────────

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  is_read: boolean
  link?: string
  created_at: string
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  pages: number
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export interface ScrapingRun {
  id: string
  queries: string[]
  status: 'running' | 'completed' | 'failed'
  total_found: number
  total_saved: number
  started_at: string
  finished_at?: string
  error?: string
}

export interface AdminDashboard {
  total_users: number
  total_internships: number
  total_applications: number
  total_resumes: number
  recent_scraping_runs: ScrapingRun[]
  internships_by_source: Record<string, number>
  applications_by_status: Record<string, number>
}

export interface SystemStatus {
  mongodb: boolean
  gemini_api: boolean
  apify: boolean
  uptime_seconds: number
}
