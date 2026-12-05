import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Sparkles,
  ArrowRight,
  FileCheck,
  CheckCircle,
  Bot,
  Map,
  Compass,
  Briefcase,
  ChevronDown,
  Layers,
  Award,
  Zap,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Button from '../components/ui/Button'
import { internshipService } from '../services/api'
import type { Internship } from '../types'
import { InternshipCard } from '../components/internship/InternshipCard'

export default function LandingPage() {
  const navigate = useNavigate()
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [featuredJobs, setFeaturedJobs] = useState<Internship[]>([])

  useEffect(() => {
    internshipService
      .getInternships({}, 1, 3)
      .then((data) => setFeaturedJobs(data.items || []))
      .catch(() => {})
  }, [])

  const stats = [
    { label: 'Internships Indexed', value: '12,500+', note: 'Live Google Jobs via Apify' },
    { label: 'Skills Analyzed', value: '50,000+', note: 'Standardized tech taxonomy' },
    { label: 'Recommendation Accuracy', value: '94%', note: 'Explainable AI scoring' },
    { label: 'Average Time Saved', value: '15 hrs/wk', note: 'Curated direct applications' },
  ]

  const howItWorks = [
    {
      step: '01',
      title: 'Upload Your Resume',
      desc: 'Our PyMuPDF engine extracts your skills, education, projects, and certifications in seconds.',
      icon: FileCheck,
    },
    {
      step: '02',
      title: 'Gemini AI Profiling',
      desc: 'Google Gemini creates a structured profile, scores your resume strengths, and suggests improvements.',
      icon: Bot,
    },
    {
      step: '03',
      title: 'Multi-Factor Recommendation',
      desc: '40% skills + 25% eligibility + 15% projects + 10% interest + 10% preference weighted compatibility.',
      icon: Sparkles,
    },
    {
      step: '04',
      title: 'Apply & Track Progress',
      desc: 'Apply directly via verified job links and manage your interviews on an interactive Kanban board.',
      icon: Briefcase,
    },
  ]

  const features = [
    {
      icon: FileCheck,
      title: 'AI Resume Analyzer',
      desc: 'Instant PDF parsing with PyMuPDF and Gemini. Get a 0-100 strength score, strengths, weakness analysis, and keyword gaps.',
    },
    {
      icon: Sparkles,
      title: 'Smart Recommendation Engine',
      desc: 'Explainable compatibility scoring across real internships. Every top match tells you exactly why you qualify.',
    },
    {
      icon: Map,
      title: 'Skill Gap & Learning Roadmap',
      desc: 'Discover high-demand missing skills for your dream roles with a structured, step-by-step learning progression.',
    },
    {
      icon: Briefcase,
      title: 'Application Kanban Tracker',
      desc: 'Track every opportunity from Saved to Applied, Assessment, Interview, and Offer with notes and deadlines.',
    },
    {
      icon: Bot,
      title: 'Conversational Career Assistant',
      desc: 'Gemini-powered 24/7 career mentor for mock interview questions, portfolio guidance, and cover letter advice.',
    },
    {
      icon: Compass,
      title: 'Real Apify Google Jobs Data',
      desc: 'Direct aggregation of active tech internships across India and globally with verified application URLs.',
    },
  ]

  const faqs = [
    {
      q: 'How does the recommendation algorithm calculate match scores?',
      a: 'We use a multi-factor weighted scoring model: 40% skills similarity (with canonical alias normalization), 25% eligibility (education, graduation year), 15% project relevance, 10% career interest alignment, and 10% location/remote preference. Gemini AI then explains why you match.',
    },
    {
      q: 'Is a resume strictly required to use the platform?',
      a: 'No. While uploading a resume enables automatic profiling and scoring, you can manually build your profile with skills, projects, and career preferences at any time.',
    },
    {
      q: 'Where do the internship listings originate from?',
      a: 'Internships are indexed from real search feeds using our backend Apify Google Jobs Scraper pipeline, deduplicated, normalized, and verified before being presented to students.',
    },
    {
      q: 'How is Google Gemini integrated into the platform?',
      a: 'Gemini 1.5 Pro powers resume extraction, qualitative resume feedback, personalized match explanations, customized learning roadmaps, and the interactive career chat assistant.',
    },
    {
      q: 'Is my resume data private and protected?',
      a: 'Yes. All student data, uploaded resumes, and profile information are isolated per student account and secured with JWT encryption. Data is never shared with third parties.',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 overflow-hidden">
        {/* Soft Pink Background Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-[#FDF2F8] to-[#FAF5FF] blur-3xl opacity-70 -z-10 rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDF2F8] border border-[#f0abfc] text-xs font-bold text-[#C026D3] mb-8 animate-fade-in shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Gen AI Internship Discovery Platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#18181B] tracking-tight leading-[1.1] max-w-4xl mx-auto">
            Find Internships That Match Your{' '}
            <span className="bg-gradient-magenta bg-clip-text text-transparent">
              Potential.
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-base sm:text-lg text-[#71717A] max-w-2xl mx-auto leading-relaxed">
            Discover tech internships tailored to your skills, projects, education, and career ambitions — powered by real Google Jobs scraping and Google Gemini intelligence.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/register')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 text-base px-8 py-3.5 shadow-magenta"
            >
              Analyze My Resume Free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/internships')}
              className="w-full sm:w-auto text-base px-8 py-3.5"
            >
              Explore 12,000+ Internships
            </Button>
          </div>

          {/* Floating UI Hero Card Showcase */}
          <div className="mt-16 sm:mt-24 relative max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl border border-border shadow-2xl p-6 sm:p-8 text-left relative overflow-hidden">
              <div className="flex items-center justify-between pb-6 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-magenta text-white flex items-center justify-center font-bold">
                    IM
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#18181B]">Live Recommendations Feed</h4>
                    <p className="text-xs text-[#71717A]">Personalized matching for your profile</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc]">
                  Gemini Active
                </span>
              </div>

              {/* Mock Recommended Item */}
              <div className="mt-6 p-4 rounded-2xl bg-[#FAFAFC] border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base text-[#18181B]">AI / ML Research Intern</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700">
                      96% Match
                    </span>
                  </div>
                  <p className="text-xs text-[#71717A]">Google DeepMind • Bangalore / Remote • ₹80,000/mo</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-50 text-green-700 border border-green-200">
                      ✓ Python
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-50 text-green-700 border border-green-200">
                      ✓ PyTorch
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-50 text-green-700 border border-green-200">
                      ✓ LLM Fine-tuning
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
                    Quick Apply
                  </Button>
                </div>
              </div>
            </div>

            {/* Floating Pill Badges */}
            <div className="hidden lg:flex absolute -top-6 -left-8 bg-white border border-border shadow-lg rounded-2xl px-4 py-2.5 items-center gap-2.5 animate-float">
              <span className="w-3 h-3 rounded-full bg-[#16A34A] animate-ping" />
              <span className="text-xs font-bold text-[#18181B]">96% Compatibility Match</span>
            </div>

            <div className="hidden lg:flex absolute -bottom-6 -right-8 bg-white border border-border shadow-lg rounded-2xl px-4 py-2.5 items-center gap-2.5 animate-float delay-1000">
              <Sparkles className="w-4 h-4 text-[#D946EF]" />
              <span className="text-xs font-bold text-[#18181B]">Gemini Skill Gap Analysis</span>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics / Stats */}
      <section className="py-16 bg-[#FAFAFC] border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                  {item.value}
                </div>
                <div className="text-xs font-bold text-[#D946EF] uppercase tracking-wider mt-1">
                  {item.label}
                </div>
                <div className="text-[11px] text-[#71717A] mt-1">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#D946EF] uppercase tracking-wider">
              Step-by-Step
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] mt-2">
              How InternMatch AI Works
            </h2>
            <p className="text-sm text-[#71717A] mt-3">
              From uploading your resume to receiving curated, explainable internship recommendations in under two minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {howItWorks.map((step, idx) => {
              const Icon = step.icon
              return (
                <div
                  key={idx}
                  className="relative bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-card-hover transition-all"
                >
                  <div className="text-2xl font-black text-[#D946EF]/20 mb-3">{step.step}</div>
                  <div className="w-10 h-10 rounded-xl bg-[#FDF2F8] text-[#D946EF] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#18181B]">{step.title}</h3>
                  <p className="text-xs text-[#71717A] mt-2 leading-relaxed">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-[#FAFAFC] border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#D946EF] uppercase tracking-wider">
              Platform Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] mt-2">
              Every Tool You Need to Land Your Dream Internship
            </h2>
            <p className="text-sm text-[#71717A] mt-3">
              A complete AI suite designed to accelerate your career trajectory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon
              return (
                <div
                  key={idx}
                  className="bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-card-hover hover:-translate-y-1 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FDF2F8] text-[#D946EF] flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-base text-[#18181B]">{feat.title}</h3>
                  <p className="text-xs text-[#71717A] mt-2 leading-relaxed">{feat.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Internships from Database */}
      <section className="py-24 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold text-[#D946EF] uppercase tracking-wider">
                Live Opportunities
              </span>
              <h2 className="text-3xl font-extrabold text-[#18181B] mt-2">
                Featured Tech Internships
              </h2>
              <p className="text-sm text-[#71717A] mt-2">
                Real-time active roles aggregated and normalized from Google Jobs.
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() => navigate('/internships')}
              className="text-xs flex items-center gap-2 self-start sm:self-auto"
            >
              Explore All Internships
              <ArrowRight className="w-3.5 h-3.5 text-[#D946EF]" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <InternshipCard
                key={job.id}
                internship={job}
                isSaved={false}
                onSave={() => navigate('/login')}
                onUnsave={() => {}}
                onClick={() => navigate('/login')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-24 bg-white border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-[#D946EF] uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl font-extrabold text-[#18181B] mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={idx}
                  className="border border-border rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-sm text-[#18181B] hover:text-[#D946EF] bg-white transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D946EF]' : 'text-[#71717A]'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-5 pt-0 text-xs text-[#71717A] leading-relaxed bg-white border-t border-border/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-magenta flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-lg text-[#18181B]">
                InternMatch <span className="text-[#D946EF]">AI</span>
              </span>
            </div>

            <p className="text-xs text-[#71717A]">
              © {new Date().getFullYear()} InternMatch AI. Built with Google Gemini & Apify. All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-xs text-[#71717A]">
              <Link to="/internships" className="hover:text-[#D946EF]">
                Internships
              </Link>
              <Link to="/login" className="hover:text-[#D946EF]">
                Sign In
              </Link>
              <Link to="/register" className="hover:text-[#D946EF]">
                Register
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
