import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LandingPage } from './components/LandingPage';
import { AuthForm } from './components/AuthForm';
import { WorkerDashboard } from './components/WorkerDashboard';
import { EmployerDashboard } from './components/EmployerDashboard';

function AppContent() {
  const { user, profile, loading } = useAuth();
  const [showAuthForm, setShowAuthForm] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user || !profile) {
    return (
      <>
        <LandingPage onGetStarted={() => setShowAuthForm(true)} />
        {showAuthForm && <AuthForm onClose={() => setShowAuthForm(false)} />}
      </>
    );
  }

  if (profile.user_type === 'worker') {
    return <WorkerDashboard />;
  }

  return <EmployerDashboard />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
