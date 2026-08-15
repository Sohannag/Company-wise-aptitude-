import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CheatsheetModal } from './components/CheatsheetModal';

// Pages
import { Home } from './pages/Home';
import { Practice } from './pages/Practice';
import { TestScreen } from './pages/TestScreen';
import { Results } from './pages/Results';
import { Analytics } from './pages/Analytics';
import { QuestionsBank } from './pages/QuestionsBank';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

export function App() {
  const [isCheatsheetOpen, setIsCheatsheetOpen] = useState(false);

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-600 selection:text-white font-sans antialiased">
          <Navbar onOpenCheatsheet={() => setIsCheatsheetOpen(true)} />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5">
            <Routes>
              <Route path="/" element={<Home onOpenCheatsheet={() => setIsCheatsheetOpen(true)} />} />
              <Route path="/practice" element={<Practice />} />
              <Route path="/test/start" element={<TestScreen />} />
              <Route path="/results/:id" element={<Results onOpenCheatsheet={() => setIsCheatsheetOpen(true)} />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/questions" element={<QuestionsBank />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />

          {/* Global Aptitude Cheatsheet Modal */}
          <CheatsheetModal
            isOpen={isCheatsheetOpen}
            onClose={() => setIsCheatsheetOpen(false)}
          />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
