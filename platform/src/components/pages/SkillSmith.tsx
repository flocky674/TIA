import { Card } from '../../ui/Card'
import { ProgressBar } from '../../ui/ProgressBar'

export default function SkillSmith() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-medium mb-2">Frontend Developer</h3>
          <ProgressBar value={67} />
          <div className="text-xs text-slate-500 mt-2">67% complete</div>
        </Card>
        <Card>
          <h3 className="font-medium mb-2">Product Manager</h3>
          <ProgressBar value={34} />
          <div className="text-xs text-slate-500 mt-2">34% complete</div>
        </Card>
      </div>

      <Card>
        <h3 className="font-medium mb-3">Next Module</h3>
        <div className="text-sm text-slate-600 dark:text-gray-300">React performance (25 minutes)</div>
      </Card>
    </div>
  )
}
