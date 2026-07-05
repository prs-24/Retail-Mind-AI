import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { Dashboard } from '@/pages/Dashboard';
import { EnterpriseChat } from '@/pages/EnterpriseChat';
import { KnowledgeBase } from '@/pages/KnowledgeBase';
import { Analytics } from '@/pages/Analytics';
import { Documents } from '@/pages/Documents';
import { Settings } from '@/pages/Settings';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/chat" element={<EnterpriseChat />} />
        <Route path="/knowledge-base" element={<KnowledgeBase />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
