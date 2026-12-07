import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { CogniaProvider } from './context/CogniaContext';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { ElderDashboard } from './pages/ElderDashboard';
import { GamesLibraryPage } from './pages/GamesLibraryPage';
import { MemoryMatchGame } from './pages/MemoryMatchGame';
import { PatternRecallGame } from './pages/PatternRecallGame';
import { CaregiverDashboard } from './pages/CaregiverDashboard';

export default function App() {
  return (
    <AccessibilityProvider>
      <CogniaProvider>
        <BrowserRouter>
          <Routes>
            {/* Landing page */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/landing" element={<LandingPage />} />

            {/* Authentication */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<LoginPage />} />

            {/* Senior / Elder Experience */}
            <Route path="/elder" element={<ElderDashboard />} />

            {/* Cognitive Mind Games */}
            <Route path="/games" element={<GamesLibraryPage />} />
            <Route path="/games/memory-match" element={<MemoryMatchGame />} />
            <Route path="/games/pattern-recall" element={<PatternRecallGame />} />

            {/* Caregiver Portal */}
            <Route path="/caregiver" element={<CaregiverDashboard />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CogniaProvider>
    </AccessibilityProvider>
  );
}

