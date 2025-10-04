import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import Dashboard from './components/pages/Dashboard'
import KnowledgeBase from './components/pages/KnowledgeBase'
import SkillSmith from './components/pages/SkillSmith'
import TeamMemory from './components/pages/TeamMemory'
import Integrations from './components/pages/Integrations'
import { GlobalChatWidget } from './components/layout/GlobalChatWidget'
import { NotificationSystem } from './components/layout/NotificationSystem'

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/knowledge" element={<KnowledgeBase />} />
          <Route path="/skillsmith" element={<SkillSmith />} />
          <Route path="/memory" element={<TeamMemory />} />
          <Route path="/integrations" element={<Integrations />} />
        </Routes>
      </AppLayout>
      <GlobalChatWidget />
      <NotificationSystem />
    </BrowserRouter>
  )
}
