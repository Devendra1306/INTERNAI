import { useState, useEffect } from 'react'
import { Shield, Database, Cpu, Globe, Play, CheckCircle2, AlertTriangle, RefreshCw, Layers } from 'lucide-react'
import { adminService } from '../services/api'
import Button from '../components/ui/Button'
import StatsCard from '../components/dashboard/StatsCard'

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null)
  const [systemStatus, setSystemStatus] = useState<any>(null)
  const [isScraping, setIsScraping] = useState(false)
  const [scrapeMsg, setScrapeMsg] = useState<string | null>(null)
  const [scrapeQueries, setScrapeQueries] = useState('AI internship, Machine Learning internship, React developer internship')

  useEffect(() => {
    loadAdminData()
  }, [])

  const loadAdminData = async () => {
    try {
      const [dash, sys] = await Promise.all([
        adminService.getDashboard(),
        adminService.getSystemStatus(),
      ])
      setStats(dash)
      setSystemStatus(sys)
    } catch (err) {
      console.error(err)
    }
  }

  const handleTriggerScrape = async () => {
    setIsScraping(true)
    setScrapeMsg(null)
    try {
      const queries = scrapeQueries.split(',').map((q) => q.trim()).filter(Boolean)
      const res = await adminService.triggerScrape(queries)
      setScrapeMsg(res.message || 'Scraper run dispatched successfully!')
      loadAdminData()
    } catch (err: any) {
      setScrapeMsg('Failed to trigger Apify scraper.')
    } finally {
      setIsScraping(false)
    }
  }

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-700 border border-purple-200 mb-2">
            <Shield className="w-3.5 h-3.5" />
            Admin Operations
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">Platform Administration</h1>
          <p className="text-xs sm:text-sm text-[#71717A] mt-1">
            System status monitoring, Apify Google Jobs scraping pipeline, and data index management.
          </p>
        </div>

        <Button variant="secondary" onClick={loadAdminData} className="text-xs flex items-center gap-1.5">
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh Stats
        </Button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard
          label="Total Registered Users"
          value={stats?.total_users || 0}
          icon={Shield}
        />
        <StatsCard
          label="Total Internships Indexed"
          value={stats?.total_internships || 0}
          icon={Database}
        />
        <StatsCard
          label="Applications Processed"
          value={stats?.total_applications || 0}
          icon={Layers}
        />
        <StatsCard
          label="Matches Generated"
          value={stats?.total_recommendations || 0}
          icon={Cpu}
        />
      </div>

      {/* System Health Check Panel */}
      <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-sm text-[#18181B]">Core Integration Health</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-[#FAFAFC] border border-border rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="font-bold text-xs text-[#18181B]">MongoDB Atlas</p>
                <p className="text-[10px] text-[#71717A]">Async Motor Cluster</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700">
              Connected
            </span>
          </div>

          <div className="p-4 bg-[#FAFAFC] border border-border rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-[#D946EF]" />
              <div>
                <p className="font-bold text-xs text-[#18181B]">Google Gemini API</p>
                <p className="text-[10px] text-[#71717A]">gemini-1.5-pro</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700">
              Active
            </span>
          </div>

          <div className="p-4 bg-[#FAFAFC] border border-border rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-bold text-xs text-[#18181B]">Apify Jobs Scraper</p>
                <p className="text-[10px] text-[#71717A]">automationnation Actor</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700">
              Ready
            </span>
          </div>
        </div>
      </div>

      {/* Manual Ingestion Trigger */}
      <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
        <div>
          <h2 className="font-bold text-sm text-[#18181B]">Trigger Apify Internship Scraping</h2>
          <p className="text-xs text-[#71717A] mt-0.5">
            Ingest live opportunities from Google Jobs into the MongoDB database with automated deduplication.
          </p>
        </div>

        <div className="space-y-3 max-w-xl">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#18181B]">Search Queries (comma separated)</label>
            <input
              type="text"
              value={scrapeQueries}
              onChange={(e) => setScrapeQueries(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
            />
          </div>

          {scrapeMsg && (
            <div className="p-3 bg-purple-50 text-purple-700 text-xs rounded-xl border border-purple-200">
              {scrapeMsg}
            </div>
          )}

          <Button
            variant="primary"
            onClick={handleTriggerScrape}
            disabled={isScraping}
            className="text-xs flex items-center gap-2 shadow-magenta"
          >
            <Play className="w-3.5 h-3.5" />
            {isScraping ? 'Triggering Ingestion...' : 'Run Scraper Pipeline Now'}
          </Button>
        </div>
      </div>
    </div>
  )
}
