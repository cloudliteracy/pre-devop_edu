import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setupMFA, verifySetup } from '../services/mfaService';

const MFASetup = () => {
  const [step, setStep] = useState(1);
  const [qrCode, setQrCode] = useState('');
  const [secret, setSecret] = useState('');
  const [manualKey, setManualKey] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [backupCodes, setBackupCodes] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSetup = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await setupMFA();
      setQrCode(data.qrCode);
      setSecret(data.secret);
      setManualKey(data.manualEntryKey);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Setup failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await verifySetup(secret, verificationCode);
      setBackupCodes(data.backupCodes);
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const downloadBackupCodes = () => {
    const text = `CloudLiteracy MFA Backup Codes\n\nGenerated: ${new Date().toLocaleString()}\n\n${backupCodes.join('\n')}\n\nKeep these codes safe! Each code can only be used once.`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cloudliteracy-backup-codes.txt';
    a.click();
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {step === 1 && (
          <>
            <h2 style={styles.title}>Enable Two-Factor Authentication</h2>
            <p style={styles.text}>
              Add an extra layer of security to your account. You'll need an authenticator app like:
            </p>
            <ul style={styles.list}>
              <li>Google Authenticator</li>
              <li>Microsoft Authenticator</li>
              <li>Authy</li>
            </ul>
            <button onClick={handleSetup} disabled={loading} style={styles.button}>
              {loading ? 'Setting up...' : 'Get Started'}
            </button>
            <button onClick={() => navigate(-1)} style={styles.linkButton}>
              Cancel
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <h2 style={styles.title}>Scan QR Code</h2>
            <p style={styles.text}>
              Scan this QR code with your authenticator app:
            </p>
            {qrCode && <img src={qrCode} alt="QR Code" style={styles.qrCode} />}
            
            <div style={styles.manualEntry}>
              <p style={styles.smallText}>Can't scan? Enter this key manually:</p>
              <code style={styles.code}>{manualKey}</code>
            </div>

            <form onSubmit={handleVerify} style={styles.form}>
              <p style={styles.text}>Enter the 6-digit code from your app:</p>
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                maxLength={6}
                style={styles.input}
                autoFocus
              />
              {error && <div style={styles.error}>{error}</div>}
              <button type="submit" disabled={loading} style={styles.button}>
                {loading ? 'Verifying...' : 'Verify & Enable'}
              </button>
            </form>
          </>
        )}

        {step === 3 && (
          <>
            <h2 style={styles.title}>✓ MFA Enabled Successfully!</h2>
            <p style={styles.text}>
              Save these backup codes in a safe place. You can use them to access your account if you lose your phone.
            </p>
            <div style={styles.backupCodes}>
              {backupCodes.map((code, index) => (
                <div key={index} style={styles.backupCode}>{code}</div>
              ))}
            </div>
            <button onClick={downloadBackupCodes} style={styles.button}>
              Download Backup Codes
            </button>
            <button onClick={() => navigate('/modules')} style={styles.linkButton}>
              Continue to Dashboard
            </button>
          </>
        )}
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
    maxWidth: '500px',
    width: '100%'
  },
  title: {
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: '20px',
    fontSize: '24px'
  },
  text: {
    color: '#fff',
    marginBottom: '15px',
    lineHeight: '1.6'
  },
  smallText: {
    color: '#fff',
    fontSize: '12px',
    marginBottom: '5px'
  },
  list: {
    color: '#fff',
    marginBottom: '20px',
    paddingLeft: '20px'
  },
  qrCode: {
    display: 'block',
    margin: '20px auto',
    maxWidth: '250px',
    border: '5px solid #fff',
    borderRadius: '10px'
  },
  manualEntry: {
    background: '#000',
    padding: '15px',
    borderRadius: '5px',
    marginTop: '20px',
    marginBottom: '20px'
  },
  code: {
    color: '#FFD700',
    fontSize: '14px',
    wordBreak: 'break-all',
    display: 'block',
    fontFamily: 'monospace'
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
    marginTop: '10px'
  },
  linkButton: {
    background: 'transparent',
    color: '#FFD700',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    textDecoration: 'underline',
    marginTop: '10px'
  },
  backupCodes: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
    margin: '20px 0',
    padding: '20px',
    background: '#000',
    borderRadius: '5px'
  },
  backupCode: {
    color: '#FFD700',
    fontFamily: 'monospace',
    fontSize: '16px',
    textAlign: 'center',
    padding: '10px',
    background: '#1a1a1a',
    borderRadius: '5px'
  },
  error: {
    color: '#ff4444',
    textAlign: 'center',
    fontSize: '14px'
  }
};

export default MFASetup;
