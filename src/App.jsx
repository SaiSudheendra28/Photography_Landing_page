import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import OtpVerificationPage from './pages/OtpVerificationPage';
import CreateNewPasswordPage from './pages/CreateNewPasswordPage';
import PasswordResetSuccessPage from './pages/PasswordResetSuccessPage';
import DashboardApp from './dashboard/DashboardApp';

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [journey, setJourney] = useState(null);
  const [resetEmail, setResetEmail] = useState('');

  const goHome = () => {
    setScreen('landing');
  };

  const goLogin = (selectedJourney = journey) => {
    if (selectedJourney !== undefined) {
      setJourney(selectedJourney);
    }
    setScreen('login');
  };

  if (screen === 'landing') {
    return (
      <LandingPage
        onNavigateLogin={(selectedJourney) => goLogin(selectedJourney)}
      />
    );
  }

  if (screen === 'login') {
    return (
      <LoginPage
        journey={journey}
        onBackHome={goHome}
        onNavigateSignup={() => setScreen('signup')}
        onNavigateForgot={() => setScreen('forgot')}
        onLoginSuccess={() => setScreen('dashboard')}
      />
    );
  }

  if (screen === 'signup') {
    return (
      <SignupPage
        journey={journey}
        onBackHome={goHome}
        onNavigateLogin={() => setScreen('login')}
        onSignupSuccess={() => setScreen('dashboard')}
      />
    );
  }

  if (screen === 'forgot') {
    return (
      <ForgotPasswordPage
        journey={journey}
        initialEmail={resetEmail}
        onBackHome={goHome}
        onBackLogin={() => setScreen('login')}
        onSendOtp={(email) => {
          setResetEmail(email);
          setScreen('otp');
        }}
      />
    );
  }

  if (screen === 'otp') {
    return (
      <OtpVerificationPage
        journey={journey}
        email={resetEmail}
        onBackHome={goHome}
        onChangeEmail={() => setScreen('forgot')}
        onBackLogin={() => setScreen('login')}
        onVerified={() => setScreen('reset-password')}
      />
    );
  }

  if (screen === 'reset-password') {
    return (
      <CreateNewPasswordPage
        journey={journey}
        email={resetEmail}
        onBackHome={goHome}
        onBackLogin={() => setScreen('login')}
        onResetSuccess={() => setScreen('reset-success')}
      />
    );
  }

  if (screen === 'reset-success') {
    return (
      <PasswordResetSuccessPage
        journey={journey}
        onBackHome={goHome}
        onContinueLogin={() => setScreen('login')}
      />
    );
  }

  if (screen === 'dashboard') {
    return <DashboardApp onSignOut={goHome} />;
  }

  return null;
}
