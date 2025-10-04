import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { Button } from '../../ui/Button'

export function GlobalChatWidget() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open ? (
        <div className="w-80 h-96 bg-cream-100 dark:bg-charcoal-800 border border-brown-600/20 dark:border-white/10 rounded-lg shadow-lg flex flex-col">
          <div className="h-10 flex items-center justify-between px-3 border-b border-black/10 dark:border-white/10">
            <div className="text-sm font-medium">Assistant</div>
            <button className="text-slate-500 hover:text-slate-900" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={16} />
            </button>
          </div>
          <div className="flex-1 p-3 text-sm text-slate-600 dark:text-gray-300 overflow-auto">
            Ask me anything about your team knowledge.
          </div>
          <div className="p-3 border-t border-black/10 dark:border-white/10">
            <Button className="w-full" onClick={() => setOpen(false)}>Close</Button>
          </div>
        </div>
      ) : (
        <button
          className="w-12 h-12 rounded-full bg-teal-500 text-cream-50 flex items-center justify-center shadow-lg hover:bg-teal-500/90"
          onClick={() => setOpen(true)}
          aria-label="Open chat"
        >
          <MessageCircle />
        </button>
      )}
    </div>
  )
}
