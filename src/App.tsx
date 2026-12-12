import { MotionConfig } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CorgiCompanion } from './components/ui/CorgiCompanion';
import { CorgiProvider, useCorgi } from './context/CorgiContext';
import { LanguageProvider } from './context/LanguageContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';

function AppRoutes() {
  const { corgiVisible } = useCorgi();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/labs" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {corgiVisible && <CorgiCompanion />}
    </BrowserRouter>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <CorgiProvider>
          <AppRoutes />
        </CorgiProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
