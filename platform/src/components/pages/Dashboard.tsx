import { MetricCard } from '../../ui/MetricCard'
import { Card } from '../../ui/Card'
import { Brain, Boxes, Lightbulb, Search } from 'lucide-react'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={<Brain />} value={89} label="Knowledge health" trend="up" trendValue={3} />
        <MetricCard icon={<Search />} value={34} label="Queries today" trend="stable" trendValue={0} />
        <MetricCard icon={<Boxes />} value={67} label="Learning progress" trend="up" trendValue={5} />
        <MetricCard icon={<Lightbulb />} value={12} label="Ideas captured" trend="down" trendValue={2} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-medium mb-3">Recent Activity</h3>
          <ul className="text-sm space-y-2 text-slate-600 dark:text-gray-300">
            <li>2m • Answered pricing strategy with 91% confidence</li>
            <li>15m • New idea added: GraphQL for API queries</li>
            <li>1h • Synced Notion documents (247 docs)</li>
          </ul>
        </Card>

        <Card>
          <h3 className="font-medium mb-3">AI Suggestions</h3>
          <ul className="text-sm space-y-2 text-slate-600 dark:text-gray-300">
            <li>Review privacy compliance docs for onboarding</li>
            <li>Continue learning: React performance optimizations</li>
            <li>Consider integrating Slack for notifications</li>
          </ul>
        </Card>
      </div>

      <Card>
        <h3 className="font-medium mb-3">Architecture Visualization</h3>
        <div className="h-48 rounded-md bg-slate-900/5 dark:bg-white/5" />
      </Card>
    </div>
  )
}
