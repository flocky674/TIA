'use client'
import { useMemo, useState } from 'react'

type Tab = 'dashboard'|'knowledge'|'skillsmith'|'memory'

type Citation = { title?: string; source?: string; snippet?: string; url?: string }
type QA = { question: string; answer: string; confidence?: number; citations?: Citation[] }

const QUICK_QA: QA[] = [
  { question: 'Do we have launch checklist for frontend?', answer: 'Так. PR → Review → CI → Release. Див. чекліст у документації.', confidence: 0.82,
    citations: [{ title:'Release Checklist', source:'Google Doc', snippet:'Smoke tests, perf budget, roll-back plan…'}] },
  { question: 'Enterprise pricing?', answer:'Tiered + volume discounts, 500+ — custom.', confidence: 0.87,
    citations: [{ title:'Enterprise Pricing Strategy', source:'Notion', snippet:'Tiered pricing with 20%…'}] }
]

export default function Page(){
  const [tab,setTab] = useState<Tab>('dashboard')

  return (
    <main className="mx-auto max-w-6xl p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Team Intelligence Agent</h1>
        <nav className="flex gap-2">
          {(['dashboard','knowledge','skillsmith','memory'] as const).map(t=>(
            <button key={t} onClick={()=>setTab(t)}
              className={`px-3 py-1.5 rounded ${tab===t ? 'bg-black text-white' : 'bg-black/5'}`}>
              {t}
            </button>
          ))}
        </nav>
      </header>

      {tab==='dashboard' && <Dashboard />}
      {tab==='knowledge' && <Knowledge />}
      {tab==='skillsmith' && <SkillSmith />}
      {tab==='memory' && <TeamMemory />}
    </main>
  )
}

function Card({children}:{children:React.ReactNode}) {
  return <div className="rounded-2xl border border-gray-200 p-4">{children}</div>
}

function Dashboard(){
  return (
    <section className="grid gap-4 md:grid-cols-2">
      <Card>
        <div className="text-sm opacity-70">Features shipped</div>
        <div className="text-2xl font-semibold mt-1">24</div>
        <div className="mt-4 text-sm opacity-70">Test coverage</div>
        <div className="mt-1 h-2 rounded bg-black/10 overflow-hidden">
          <div className="h-full" style={{width:'78%', background:'black'}}/>
        </div>
      </Card>
      <Card>
        <div className="text-sm opacity-70">Integrations</div>
        <ul className="mt-2 space-y-2">
          {['Notion','Google Docs','Jira','Slack'].map(n=>(
            <li key={n} className="flex items-center justify-between">
              <span>{n}</span>
              <div className="flex gap-2">
                <button className="px-2 py-1 rounded bg-black text-white text-sm">Connect</button>
                <button className="px-2 py-1 rounded border text-sm">Sync</button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  )
}

function Knowledge(){
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(false)
  const [res, setRes] = useState<QA | null>(null)
  const quick = useMemo(()=>QUICK_QA,[])

  function ask(question: string){
    setQ(question); setLoading(true); setRes(null)
    setTimeout(()=>{
      const matched = quick.find(x => question.toLowerCase().includes(x.question.split(' ')[0].toLowerCase())) || quick[0]
      setRes(matched); setLoading(false)
    }, 500)
  }

  return (
    <section className="grid gap-4 mt-4">
      <Card>
        <div className="flex gap-2">
          <input className="flex-1 border rounded px-3 py-2" placeholder="Поставте питання…" value={q} onChange={e=>setQ(e.target.value)} />
          <button className="px-3 py-2 rounded bg-black text-white" onClick={()=>ask(q)} disabled={!q}>Запит</button>
        </div>
      </Card>

      <div className="grid gap-3 md:grid-cols-3">
        {quick.map((s,i)=>(
          <button key={i} className="rounded-2xl border p-4 text-left hover:shadow-sm" onClick={()=>ask(s.question)}>
            <div className="text-sm opacity-70">Швидкий запит</div>
            <div className="font-medium mt-1">{s.question}</div>
          </button>
        ))}
      </div>

      <Card>
        {loading && <div className="py-8 text-center">🔍 Шукаю…</div>}
        {!loading && res && (
          <div>
            <div className="font-medium">Відповідь</div>
            <div className="mt-1">{res.answer}</div>
            {typeof res.confidence==='number' && <div className="text-sm opacity-70 mt-1">Confidence: {res.confidence.toFixed(2)}</div>}
            {!!res.citations?.length && (
              <div className="mt-3">
                <div className="font-medium">Цитати:</div>
                <ul className="list-disc pl-5">
                  {res.citations!.map((c,idx)=>(
                    <li key={idx} className="mt-1">
                      <span className="font-medium">{c.title || c.source}</span>{c.snippet && <span className="opacity-70"> — {c.snippet}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        {!loading && !res && <div className="opacity-70">Оберіть один зі швидких запитів вище.</div>}
      </Card>
    </section>
  )
}

function SkillSmith(){
  return (
    <section className="grid gap-3 md:grid-cols-3 mt-4">
      {['React State Management','Effective Docs','Jira for PMs'].map((m,i)=>(
        <Card key={i}>
          <div className="font-medium">{m}</div>
          <div className="text-sm opacity-70 mt-1">≤ 30 хв</div>
          <button className="mt-3 px-3 py-1.5 rounded bg-black text-white text-sm">Почати</button>
        </Card>
      ))}
    </section>
  )
}

function TeamMemory(){
  const [text,setText] = useState(''); const [items,setItems] = useState<string[]>([])
  function add(){ const v=text.trim(); if(!v) return; setItems([v,...items]); setText('') }
  return (
    <section className="grid gap-4 mt-4">
      <Card>
        <div className="grid gap-2 md:grid-cols-6">
          <input className="border rounded px-3 py-2 md:col-span-5" placeholder="Ваша ідея…" value={text} onChange={e=>setText(e.target.value)} />
          <div className="md:col-span-1 text-right"><button className="px-3 py-2 rounded bg-black text-white" onClick={add}>Додати</button></div>
        </div>
      </Card>
      <div className="grid gap-3" style={{gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))'}}>
        {items.map((it,idx)=>(
          <Card key={idx}>
            <div className="font-medium">{it}</div>
            <div className="text-xs opacity-70 mt-1">{new Date().toISOString().slice(0,10)}</div>
          </Card>
        ))}
      </div>
    </section>
  )
}
