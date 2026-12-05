import api from '../lib/api'
import type {
  User,
  StudentProfile,
  Skill,
  Project,
  Internship,
  InternshipFilter,
  Recommendation,
  Application,
  Resume,
  ResumeAnalysis,
  RoadmapItem,
  ChatMessage,
  Notification,
} from '../types'

// ─── Auth ───────────────────────────────────────────────────────────────────
export const authService = {
  login: async (email: string, password: string) => {
    const res = await api.post<{ access_token: string; token_type: string; user: User }>('/auth/login', {
      email,
      password,
    })
    return res.data
  },
  register: async (data: {
    email: string
    password: string
    full_name: string
    college?: string
    degree?: string
    graduation_year?: number
  }) => {
    const res = await api.post<{ access_token: string; token_type: string; user: User }>('/auth/register', data)
    return res.data
  },
  getMe: async () => {
    const res = await api.get<User>('/auth/me')
    return res.data
  },
}

// ─── Profile ────────────────────────────────────────────────────────────────
export const profileService = {
  getProfile: async () => {
    const res = await api.get<StudentProfile>('/profile')
    return res.data
  },
  updateProfile: async (data: Partial<StudentProfile>) => {
    const res = await api.put<StudentProfile>('/profile', data)
    return res.data
  },
  addSkill: async (skill: Omit<Skill, 'id'>) => {
    const res = await api.post<Skill>('/profile/skills', skill)
    return res.data
  },
  removeSkill: async (skillId: string) => {
    const res = await api.delete(`/profile/skills/${skillId}`)
    return res.data
  },
  addProject: async (project: Omit<Project, 'id'>) => {
    const res = await api.post<Project>('/profile/projects', project)
    return res.data
  },
  updateProject: async (projectId: string, project: Partial<Project>) => {
    const res = await api.put<Project>(`/profile/projects/${projectId}`, project)
    return res.data
  },
  removeProject: async (projectId: string) => {
    const res = await api.delete(`/profile/projects/${projectId}`)
    return res.data
  },
}

// ─── Internships ────────────────────────────────────────────────────────────
export const internshipService = {
  getInternships: async (filters: InternshipFilter = {}, page = 1, limit = 12) => {
    const res = await api.get<{
      items: Internship[]
      total: number
      page: number
      pages: number
    }>('/internships', {
      params: { ...filters, page, limit },
    })
    return res.data
  },
  getInternship: async (id: string) => {
    const res = await api.get<Internship>(`/internships/${id}`)
    return res.data
  },
  searchInternships: async (query: string) => {
    const res = await api.get<Internship[]>('/internships/search', { params: { q: query } })
    return res.data
  },
  saveInternship: async (id: string) => {
    const res = await api.post(`/internships/${id}/save`)
    return res.data
  },
  unsaveInternship: async (id: string) => {
    const res = await api.delete(`/internships/${id}/save`)
    return res.data
  },
  getSaved: async () => {
    const res = await api.get<Internship[]>('/saved')
    return res.data
  },
}

// ─── Resumes ────────────────────────────────────────────────────────────────
export const resumeService = {
  uploadResume: async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    const res = await api.post<Resume>('/resumes/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  },
  uploadMultipleResumes: async (files: File[]) => {
    const formData = new FormData()
    files.forEach((file) => formData.append('files', file))
    const res = await api.post<Resume[]>('/resumes/upload-multiple', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  },
  getResumes: async () => {
    const res = await api.get<Resume[]>('/resumes')
    return res.data
  },
  getResume: async (id: string) => {
    const res = await api.get<Resume>(`/resumes/${id}`)
    return res.data
  },
  analyzeResume: async (id: string, force = false) => {
    const res = await api.post<ResumeAnalysis>(`/resumes/${id}/analyze`, null, {
      params: { force },
    })
    return res.data
  },
  createSampleResume: async () => {
    const res = await api.post<Resume>('/resumes/sample')
    return res.data
  },
  deleteResume: async (id: string) => {
    const res = await api.delete<{ deleted: boolean; id: string }>(`/resumes/${id}`)
    return res.data
  },
  improveResume: async (id: string, section: string) => {
    const res = await api.post<{ suggestions: string[]; improved_content: string }>(
      `/resumes/${id}/improve`,
      { section }
    )
    return res.data
  },
}

// ─── Recommendations ────────────────────────────────────────────────────────
export const recommendationService = {
  getRecommendations: async () => {
    const res = await api.get<Recommendation[]>('/recommendations')
    return res.data
  },
  generateRecommendations: async () => {
    const res = await api.post<Recommendation[]>('/recommendations/generate')
    return res.data
  },
  getRecommendation: async (internshipId: string) => {
    const res = await api.get<Recommendation>(`/recommendations/${internshipId}`)
    return res.data
  },
}

// ─── Applications ───────────────────────────────────────────────────────────
export const applicationService = {
  getApplications: async (status?: string) => {
    const res = await api.get<Application[]>('/applications', { params: { status } })
    return res.data
  },
  createApplication: async (data: {
    internship_id: string
    status?: string
    notes?: string
    apply_url?: string
  }) => {
    const res = await api.post<Application>('/applications', data)
    return res.data
  },
  updateApplication: async (
    id: string,
    data: {
      status?: string
      notes?: string
      interview_date?: string
      applied_date?: string
    }
  ) => {
    const res = await api.put<Application>(`/applications/${id}`, data)
    return res.data
  },
  deleteApplication: async (id: string) => {
    const res = await api.delete(`/applications/${id}`)
    return res.data
  },
}

// ─── Roadmap ────────────────────────────────────────────────────────────────
export const roadmapService = {
  getRoadmap: async () => {
    const res = await api.get<{
      target_role: string
      missing_skills: string[]
      items: RoadmapItem[]
    }>('/roadmap')
    return res.data
  },
  generateRoadmap: async (targetRole: string) => {
    const res = await api.post<{
      target_role: string
      missing_skills: string[]
      items: RoadmapItem[]
    }>('/roadmap/generate', { target_role: targetRole })
    return res.data
  },
  updateRoadmapItem: async (itemId: string, data: { status: string; notes?: string }) => {
    const res = await api.put<RoadmapItem>(`/roadmap/items/${itemId}`, data)
    return res.data
  },
}

// ─── Assistant ──────────────────────────────────────────────────────────────
export const assistantService = {
  chat: async (message: string, sessionId?: string) => {
    const res = await api.post<{
      response: string
      session_id: string
      timestamp: string
    }>('/assistant/chat', { message, session_id: sessionId })
    return res.data
  },
  getHistory: async (sessionId: string) => {
    const res = await api.get<ChatMessage[]>('/assistant/history', { params: { session_id: sessionId } })
    return res.data
  },
  newSession: async () => {
    const res = await api.post<{ session_id: string }>('/assistant/new-session')
    return res.data
  },
}

// ─── Notifications ──────────────────────────────────────────────────────────
export const notificationService = {
  getNotifications: async () => {
    const res = await api.get<Notification[]>('/notifications')
    return res.data
  },
  markRead: async (id: string) => {
    const res = await api.put(`/notifications/${id}/read`)
    return res.data
  },
  markAllRead: async () => {
    const res = await api.put('/notifications/read-all')
    return res.data
  },
}

// ─── Admin ──────────────────────────────────────────────────────────────────
export const adminService = {
  getDashboard: async () => {
    const res = await api.get<{
      total_users: number
      total_students: number
      total_internships: number
      active_internships: number
      total_applications: number
      total_recommendations: number
      scraping_status: string
    }>('/admin/dashboard')
    return res.data
  },
  getInternships: async (page = 1, limit = 20) => {
    const res = await api.get<{ items: Internship[]; total: number }>('/admin/internships', {
      params: { page, limit },
    })
    return res.data
  },
  triggerScrape: async (queries: string[], country = 'IN') => {
    const res = await api.post<{ run_id: string; message: string }>('/admin/scrape', {
      queries,
      country,
    })
    return res.data
  },
  getScrapingRuns: async () => {
    const res = await api.get('/admin/scraping-runs')
    return res.data
  },
  getSystemStatus: async () => {
    const res = await api.get<{
      mongodb: boolean
      gemini: boolean
      apify: boolean
      status: string
    }>('/admin/system-status')
    return res.data
  },
}
