import { Card } from '../../ui/Card'
import { Badge } from '../../ui/Badge'

export default function KnowledgeBase() {
  return (
    <div className="space-y-6">
      <Card>
        <h3 className="font-medium mb-2">Ask a question</h3>
        <input className="w-full rounded-md border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500" placeholder="e.g., What's our pricing strategy?" />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h4 className="font-medium mb-3">Sample Queries</h4>
          <ul className="text-sm space-y-2">
            <li>What's our pricing strategy?</li>
            <li>How do we handle privacy compliance?</li>
          </ul>
        </Card>
        <Card>
          <h4 className="font-medium mb-3">Recent Answers</h4>
          <div className="space-y-3 text-sm">
            <div>
              <div className="flex items-center justify-between">
                <div className="font-medium">Pricing strategy overview</div>
                <Badge variant="success">92% confident</Badge>
              </div>
              <p className="text-slate-600 dark:text-gray-300">We use value-based pricing with tiered plans...</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
