import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { verifyLogin, completeMFALogin } from '../services/mfaService';
import { useAuth } from '../context/AuthContext';

const MFAVerification = () => {
  const [code, setCode] = useState('');
  const [useBackupCode, setUseBackupCode] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const userId = location.state?.userId;

  if (!userId) {
    navigate('/login');
    return null;
  }

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const verifyResult = await verifyLogin(userId, code, useBackupCode);
      
      if (verifyResult.verified) {
        const loginResult = await completeMFALogin(userId);
        login(loginResult.token, loginResult.user);
        
        if (loginResult.user.mustChangePassword) {
          navigate('/change-password');
        } else if (loginResult.user.role === 'admin' || loginResult.user.isSuperAdmin) {
          navigate('/admin');
        } else {
          navigate('/modules');
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Two-Factor Authentication</h2>
        <p style={styles.subtitle}>
          {useBackupCode 
            ? 'Enter one of your backup codes' 
            : 'Enter the 6-digit code from your authenticator app'}
        </p>

        <form onSubmit={handleVerify} style={styles.form}>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\s/g, ''))}
            placeholder={useBackupCode ? 'Backup Code' : '000000'}
            maxLength={useBackupCode ? 8 : 6}
            style={styles.input}
            autoFocus
          />

          {error && <div style={styles.error}>{error}</div>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Verifying...' : 'Verify'}
          </button>

          <button
            type="button"
            onClick={() => {
              setUseBackupCode(!useBackupCode);
              setCode('');
              setError('');
            }}
            style={styles.linkButton}
          >
            {useBackupCode ? 'Use authenticator code' : 'Use backup code'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/login')}
            style={styles.linkButton}
          >
            Back to login
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
    padding: '20px'
  },
  card: {
    background: '#1a1a1a',
    padding: '40px',
    borderRadius: '10px',
    border: '2px solid #FFD700',
    maxWidth: '400px',
    width: '100%'
  },
  title: {
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: '10px',
    fontSize: '24px'
  },
  subtitle: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: '30px',
    fontSize: '14px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  input: {
    padding: '15px',
    fontSize: '24px',
    textAlign: 'center',
    letterSpacing: '8px',
    border: '2px solid #FFD700',
    borderRadius: '5px',
    background: '#000',
    color: '#fff',
    fontFamily: 'monospace'
  },
  button: {
    padding: '15px',
    background: '#FFD700',
    color: '#000',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  linkButton: {
    background: 'transparent',
    color: '#FFD700',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    textDecoration: 'underline'
  },
  error: {
    color: '#ff4444',
    textAlign: 'center',
    fontSize: '14px'
  }
};

export default MFAVerification;
