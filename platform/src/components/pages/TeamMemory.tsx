import { Card } from '../../ui/Card'
import { Badge } from '../../ui/Badge'

export default function TeamMemory() {
  return (
    <div className="space-y-6">
      <Card>
        <h3 className="font-medium mb-2">Capture Idea</h3>
        <div className="flex gap-2">
          <input className="flex-1 rounded-md border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500" placeholder="Your idea..." />
          <button className="rounded-md px-4 py-2 bg-teal-500 text-cream-50">Add</button>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <div className="flex items-center justify-between mb-2">
            <div className="font-medium">Implement dark mode for accessibility</div>
            <Badge variant="success">89%</Badge>
          </div>
          <div className="text-xs text-slate-500">worth-developing</div>
        </Card>
        <Card>
          <div className="flex items-center justify-between mb-2">
            <div className="font-medium">Consider GraphQL for API queries</div>
            <Badge variant="info">68%</Badge>
          </div>
          <div className="text-xs text-slate-500">needs-review</div>
        </Card>
      </div>
    </div>
  )
}
