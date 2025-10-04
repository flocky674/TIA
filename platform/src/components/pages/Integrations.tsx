import { Card } from '../../ui/Card'

export default function Integrations() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="font-medium mb-1">Notion</div>
          <div className="text-xs text-teal-500">Connected • 247 docs synced</div>
        </Card>
        <Card>
          <div className="font-medium mb-1">Slack</div>
          <div className="text-xs text-slate-500">Pending connection</div>
        </Card>
        <Card>
          <div className="font-medium mb-1">Google Calendar</div>
          <div className="text-xs text-slate-500">Available</div>
        </Card>
      </div>

      <Card>
        <h3 className="font-medium mb-2">API Keys</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input className="rounded-md border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3 py-2 outline-none" placeholder="Notion API Key" />
          <input className="rounded-md border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3 py-2 outline-none" placeholder="Slack Bot Token" />
          <input className="rounded-md border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3 py-2 outline-none" placeholder="Google API Key" />
        </div>
      </Card>
    </div>
  )
}
