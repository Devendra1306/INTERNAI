import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import {
  User,
  GraduationCap,
  Code2,
  FolderGit2,
  Sliders,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react'
import { profileService } from '../services/api'
import type { StudentProfile, Skill, Project } from '../types'
import Button from '../components/ui/Button'

export default function ProfilePage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  // Skill input state
  const [skillName, setSkillName] = useState('')
  const [skillCategory, setSkillCategory] = useState('technical')
  const [skillProficiency, setSkillProficiency] = useState<'beginner' | 'intermediate' | 'advanced' | 'expert'>('intermediate')

  // Project input state
  const [projectTitle, setProjectTitle] = useState('')
  const [projectDesc, setProjectDesc] = useState('')
  const [projectTech, setProjectTech] = useState('')
  const [projectGithub, setProjectGithub] = useState('')
  const [showAddProject, setShowAddProject] = useState(false)

  useEffect(() => {
    profileService
      .getProfile()
      .then((data) => setProfile(data))
      .catch((err) => console.error('Error fetching profile', err))
      .finally(() => setIsLoading(false))
  }, [])

  const handlePersonalUpdate = async (field: keyof StudentProfile, value: any) => {
    if (!profile) return
    setProfile({ ...profile, [field]: value })
  }

  const handleSaveProfile = async () => {
    if (!profile) return
    setIsSaving(true)
    setSuccessMsg(null)
    try {
      const updated = await profileService.updateProfile(profile)
      setProfile(updated)
      setSuccessMsg('Profile changes saved successfully!')
      toast.success('Profile updated successfully!')
      setTimeout(() => setSuccessMsg(null), 3000)
    } catch (err) {
      console.error(err)
      toast.error('Failed to save profile changes')
    } finally {
      setIsSaving(false)
    }
  }

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!skillName.trim()) return
    try {
      const newSkill = await profileService.addSkill({
        name: skillName.trim(),
        category: skillCategory,
        proficiency: skillProficiency,
      })
      if (profile) {
        setProfile({ ...profile, skills: [...profile.skills, newSkill] })
      }
      setSkillName('')
      toast.success(`Skill "${newSkill.name}" added!`)
    } catch (err) {
      console.error(err)
      toast.error('Failed to add skill')
    }
  }

  const handleRemoveSkill = async (id: string) => {
    try {
      await profileService.removeSkill(id)
      if (profile) {
        setProfile({
          ...profile,
          skills: profile.skills.filter((s) => s.id !== id),
        })
      }
      toast.success('Skill removed')
    } catch (err) {
      console.error(err)
      toast.error('Failed to remove skill')
    }
  }

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!projectTitle.trim()) return
    try {
      const newProj = await profileService.addProject({
        title: projectTitle.trim(),
        description: projectDesc.trim(),
        technologies: projectTech.split(',').map((t) => t.trim()).filter(Boolean),
        github_url: projectGithub.trim() || undefined,
      })
      if (profile) {
        setProfile({ ...profile, projects: [...profile.projects, newProj] })
      }
      setProjectTitle('')
      setProjectDesc('')
      setProjectTech('')
      setProjectGithub('')
      setShowAddProject(false)
      toast.success(`Project "${newProj.title}" added!`)
    } catch (err) {
      console.error(err)
      toast.error('Failed to add project')
    }
  }

  const handleRemoveProject = async (id: string) => {
    try {
      await profileService.removeProject(id)
      if (profile) {
        setProfile({
          ...profile,
          projects: profile.projects.filter((p) => p.id !== id),
        })
      }
      toast.success('Project removed')
    } catch (err) {
      console.error(err)
      toast.error('Failed to remove project')
    }
  }

  if (isLoading) {
    return (
      <div className="p-8 max-w-5xl mx-auto text-center text-xs text-[#71717A]">
        Loading profile data...
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#18181B]">Student Profile</h1>
          <p className="text-xs text-[#71717A] mt-1">
            Manage your verified skills, projects, and target career preferences.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {successMsg && (
            <span className="text-xs font-semibold text-green-600 flex items-center gap-1.5 animate-fade-in">
              <CheckCircle2 className="w-4 h-4" />
              {successMsg}
            </span>
          )}
          <Button
            variant="primary"
            onClick={handleSaveProfile}
            disabled={isSaving}
            className="flex items-center gap-2 text-xs shadow-magenta"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save All Changes'}
          </Button>
        </div>
      </div>

      {/* Profile Details Sections */}
      <div className="space-y-6">
        {/* Personal & Academic Details */}
        <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-border">
            <GraduationCap className="w-5 h-5 text-[#D946EF]" />
            <h2 className="font-bold text-sm text-[#18181B]">Academic & Personal Information</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#18181B]">Phone Number</label>
              <input
                type="text"
                placeholder="+91 9876543210"
                value={profile?.phone || ''}
                onChange={(e) => handlePersonalUpdate('phone', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#18181B]">Academic Branch</label>
              <input
                type="text"
                placeholder="Computer Science & Engineering"
                value={profile?.branch || ''}
                onChange={(e) => handlePersonalUpdate('branch', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#18181B]">CGPA / Percentage</label>
              <input
                type="number"
                step="0.01"
                placeholder="8.8"
                value={profile?.cgpa || ''}
                onChange={(e) => handlePersonalUpdate('cgpa', parseFloat(e.target.value) || undefined)}
                className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-semibold text-[#18181B]">Current Location</label>
              <input
                type="text"
                placeholder="Bangalore, Karnataka, India"
                value={profile?.location || ''}
                onChange={(e) => handlePersonalUpdate('location', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-5 h-5 text-[#D946EF]" />
              <h2 className="font-bold text-sm text-[#18181B]">Technical & Core Skills</h2>
            </div>
            <span className="text-xs text-[#71717A] font-semibold">
              {profile?.skills.length || 0} Skills added
            </span>
          </div>

          {/* Add Skill Form */}
          <form onSubmit={handleAddSkill} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="e.g. Python, React, PostgreSQL..."
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              className="flex-1 min-w-[200px] px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
            />
            <select
              value={skillCategory}
              onChange={(e) => setSkillCategory(e.target.value)}
              className="px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF] bg-white"
            >
              <option value="technical">Technical</option>
              <option value="language">Programming Language</option>
              <option value="framework">Framework / Library</option>
              <option value="tools">Tool / Cloud</option>
            </select>
            <select
              value={skillProficiency}
              onChange={(e: any) => setSkillProficiency(e.target.value)}
              className="px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF] bg-white"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="expert">Expert</option>
            </select>
            <Button type="submit" variant="primary" className="text-xs py-2 px-3 flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" />
              Add Skill
            </Button>
          </form>

          {/* Skill Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {profile?.skills.map((skill) => (
              <span
                key={skill.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc]"
              >
                {skill.name}
                <span className="text-[10px] text-[#71717A] capitalize">({skill.proficiency})</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill.id)}
                  className="hover:text-red-500 font-bold ml-1 text-sm leading-none"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="w-5 h-5 text-[#D946EF]" />
              <h2 className="font-bold text-sm text-[#18181B]">Portfolio Projects</h2>
            </div>
            <Button
              variant="secondary"
              onClick={() => setShowAddProject(!showAddProject)}
              className="text-xs py-1.5 px-2.5 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5 text-[#D946EF]" />
              {showAddProject ? 'Cancel' : 'Add Project'}
            </Button>
          </div>

          {/* New Project Form */}
          {showAddProject && (
            <form onSubmit={handleAddProject} className="p-4 bg-[#FAFAFC] border border-border rounded-xl space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Project Title (e.g. AI Search Engine)"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                />
                <input
                  type="url"
                  placeholder="GitHub URL (optional)"
                  value={projectGithub}
                  onChange={(e) => setProjectGithub(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Description of the project, problem solved, and architecture..."
                value={projectDesc}
                onChange={(e) => setProjectDesc(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
              <input
                type="text"
                placeholder="Technologies used (comma separated, e.g. Python, FastAPI, Docker)"
                value={projectTech}
                onChange={(e) => setProjectTech(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
              <Button type="submit" variant="primary" className="text-xs py-1.5">
                Save Project
              </Button>
            </form>
          )}

          {/* Projects List */}
          <div className="space-y-3">
            {profile?.projects && profile.projects.length > 0 ? (
              profile.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="flex items-start justify-between p-4 border border-border rounded-xl bg-[#FAFAFC] hover:border-[#D946EF] transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-[#18181B]">{proj.title}</h4>
                      {proj.github_url && (
                        <a
                          href={proj.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#D946EF] hover:underline text-xs flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Code
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-[#71717A] max-w-2xl">{proj.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[10px] font-medium bg-white border border-border text-[#18181B]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemoveProject(proj.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#71717A] italic">No projects added yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
