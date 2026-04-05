import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ModuleList from './pages/ModuleList';
import ModuleDetail from './pages/ModuleDetail';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentCancel from './pages/PaymentCancel';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AdminDashboard from './pages/AdminDashboard';
import ForcePasswordChange from './pages/ForcePasswordChange';
import ResetPassword from './pages/ResetPassword';
import Chat from './pages/Chat';
import Polls from './pages/Polls';
import Announcements from './pages/Announcements';
import Vouchers from './pages/Vouchers';
import Testimonials from './pages/Testimonials';
import Profile from './pages/Profile';
import PartnerPackages from './pages/PartnerPackages';
import MoMoTest from './pages/MoMoTest';
import AIQR from './pages/AIQR';
import MFAVerification from './pages/MFAVerification';
import MFASetup from './pages/MFASetup';
import MFASettings from './pages/MFASettings';
import socketService from './services/socket';
import pwaService from './services/pwaService';

function AppContent() {
  const { user, logout } = useAuth();
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    // Register PWA Service Worker
    if (import.meta.env.PROD) {
      pwaService.register().then(() => {
        console.log('[App] PWA Service Worker registered');
      }).catch((error) => {
        console.error('[App] PWA registration failed:', error);
      });
    }

    // Handle install prompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      // Show install prompt if not already installed
      if (!pwaService.isInstalled()) {
        setShowInstallPrompt(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Handle app installed
    window.addEventListener('appinstalled', () => {
      console.log('[App] PWA installed');
      setShowInstallPrompt(false);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  useEffect(() => {
    if (user) {
      socketService.connect({
        userId: user.id,
        userName: user.name,
        userEmail: user.email
      });

      // Listen for admin suspension
      socketService.onAdminSuspended((data) => {
        if (data.email === user.email) {
          alert('Your account has been suspended by the administrator. You will be logged out.');
          logout();
          window.location.href = '/login';
        }
      });

      // Listen for user suspension
      socketService.onUserSuspended((data) => {
        if (data.email === user.email) {
          alert('Your account has been suspended by the administrator. You will be logged out.');
          logout();
          window.location.href = '/login';
        }
      });
    }

    return () => {
      if (user) {
        socketService.offAdminSuspended();
        socketService.offUserSuspended();
        socketService.disconnect();
      }
    };
  }, [user, logout]);

  // Handle PWA install
  const handleInstallClick = async () => {
    if (deferredPrompt) {
      const installed = await pwaService.promptInstall(deferredPrompt);
      if (installed) {
        setShowInstallPrompt(false);
        setDeferredPrompt(null);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* PWA Install Prompt */}
      {showInstallPrompt && (
        <div style={styles.installBanner}>
          <div style={styles.installContent}>
            <span style={styles.installIcon}>☁️</span>
            <div style={styles.installText}>
              <strong>Install CloudLiteracy</strong>
              <p style={styles.installSubtext}>Get the app experience with offline access!</p>
            </div>
            <button onClick={handleInstallClick} style={styles.installButton}>
              Install
            </button>
            <button onClick={() => setShowInstallPrompt(false)} style={styles.dismissButton}>
              ×
            </button>
          </div>
        </div>
      )}
      
      <Navbar />
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/mfa-verify" element={<MFAVerification />} />
          <Route path="/mfa-setup" element={<MFASetup />} />
          <Route path="/mfa-settings" element={<MFASettings />} />
          <Route path="/modules" element={<ModuleList />} />
          <Route path="/module/:id" element={<ModuleDetail />} />
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/cancel" element={<PaymentCancel />} />
          <Route path="/payment/momo-test" element={<MoMoTest />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/polls" element={<Polls />} />
          <Route path="/vouchers" element={<Vouchers />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/announcements-management" element={<Announcements />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/ai-qr" element={<AIQR />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin/change-password-required" element={<ForcePasswordChange />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/partner-packages" element={<PartnerPackages />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <ErrorBoundary>
          <AppContent />
        </ErrorBoundary>
      </Router>
    </AuthProvider>
  );
}

const styles = {
  installBanner: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
    zIndex: 9999,
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
  },
  installContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '15px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  installIcon: {
    fontSize: '32px'
  },
  installText: {
    flex: 1,
    color: '#000'
  },
  installSubtext: {
    margin: '2px 0 0 0',
    fontSize: '13px',
    opacity: 0.8
  },
  installButton: {
    background: '#000',
    color: '#FFD700',
    border: 'none',
    padding: '10px 25px',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.3s'
  },
  dismissButton: {
    background: 'transparent',
    border: 'none',
    color: '#000',
    fontSize: '28px',
    cursor: 'pointer',
    padding: '0 10px',
    lineHeight: 1
  }
};

export default App;
