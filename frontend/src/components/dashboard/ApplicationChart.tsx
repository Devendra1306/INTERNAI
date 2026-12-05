import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts'

interface ApplicationChartProps {
  data: Array<{ status: string; count: number }>
}

const STATUS_COLORS: Record<string, string> = {
  saved: '#E5E7EB',
  applied: '#60A5FA',
  assessment: '#FBBF24',
  interview: '#D946EF',
  selected: '#34D399',
  rejected: '#F87171',
}

export default function ApplicationChart({ data }: ApplicationChartProps) {
  const chartData = [
    { name: 'Saved', count: data.find((d) => d.status === 'saved')?.count || 0, color: '#9CA3AF' },
    { name: 'Applied', count: data.find((d) => d.status === 'applied')?.count || 0, color: '#3B82F6' },
    { name: 'Assessment', count: data.find((d) => d.status === 'assessment')?.count || 0, color: '#F59E0B' },
    { name: 'Interview', count: data.find((d) => d.status === 'interview')?.count || 0, color: '#D946EF' },
    { name: 'Selected', count: data.find((d) => d.status === 'selected')?.count || 0, color: '#10B981' },
    { name: 'Rejected', count: data.find((d) => d.status === 'rejected')?.count || 0, color: '#EF4444' },
  ]

  const total = chartData.reduce((acc, curr) => acc + curr.count, 0)

  return (
    <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-bold text-sm text-[#18181B]">Application Funnel</h4>
          <p className="text-xs text-[#71717A]">Your active application pipeline breakdown</p>
        </div>
        <span className="text-xs font-bold text-[#D946EF] bg-[#FDF2F8] px-2.5 py-1 rounded-full border border-[#f0abfc]">
          {total} Total Tracked
        </span>
      </div>

      <div className="h-56 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#71717A' }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#71717A' }} />
            <Tooltip
              formatter={(val) => [val, 'Applications']}
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #E5E7EB',
                borderRadius: '0.75rem',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
