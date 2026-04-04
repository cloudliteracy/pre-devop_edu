import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMFAStatus, disableMFA, regenerateBackupCodes } from '../services/mfaService';

const MFASettings = () => {
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [backupCodesCount, setBackupCodesCount] = useState(0);
  const [showDisableModal, setShowDisableModal] = useState(false);
  const [showRegenerateModal, setShowRegenerateModal] = useState(false);
  const [password, setPassword] = useState('');
  const [newBackupCodes, setNewBackupCodes] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadMFAStatus();
  }, []);

  const loadMFAStatus = async () => {
    try {
      const data = await getMFAStatus();
      setMfaEnabled(data.mfaEnabled);
      setBackupCodesCount(data.backupCodesCount);
    } catch (err) {
      console.error('Failed to load MFA status:', err);
    }
  };

  const handleDisable = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await disableMFA(password);
      setMfaEnabled(false);
      setShowDisableModal(false);
      setPassword('');
      alert('MFA disabled successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to disable MFA');
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await regenerateBackupCodes(password);
      setNewBackupCodes(data.backupCodes);
      setBackupCodesCount(data.backupCodes.length);
      setPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to regenerate codes');
    } finally {
      setLoading(false);
    }
  };

  const downloadBackupCodes = () => {
    const text = `CloudLiteracy MFA Backup Codes\n\nGenerated: ${new Date().toLocaleString()}\n\n${newBackupCodes.join('\n')}\n\nKeep these codes safe! Each code can only be used once.`;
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
        <h2 style={styles.title}>Two-Factor Authentication</h2>

        <div style={styles.statusSection}>
          <div style={styles.statusRow}>
            <span style={styles.label}>Status:</span>
            <span style={mfaEnabled ? styles.enabled : styles.disabled}>
              {mfaEnabled ? '✓ Enabled' : '✗ Disabled'}
            </span>
          </div>
          {mfaEnabled && (
            <div style={styles.statusRow}>
              <span style={styles.label}>Backup Codes:</span>
              <span style={styles.value}>{backupCodesCount} remaining</span>
            </div>
          )}
        </div>

        {!mfaEnabled ? (
          <div style={styles.section}>
            <p style={styles.text}>
              Two-factor authentication adds an extra layer of security to your account.
            </p>
            <button onClick={() => navigate('/mfa-setup')} style={styles.button}>
              Enable MFA
            </button>
          </div>
        ) : (
          <div style={styles.section}>
            <button 
              onClick={() => setShowRegenerateModal(true)} 
              style={styles.button}
            >
              Regenerate Backup Codes
            </button>
            <button 
              onClick={() => setShowDisableModal(true)} 
              style={styles.dangerButton}
            >
              Disable MFA
            </button>
          </div>
        )}

        <button onClick={() => navigate(-1)} style={styles.linkButton}>
          Back
        </button>

        {/* Disable Modal */}
        {showDisableModal && (
          <div style={styles.modal}>
            <div style={styles.modalContent}>
              <h3 style={styles.modalTitle}>Disable Two-Factor Authentication</h3>
              <p style={styles.text}>Enter your password to confirm:</p>
              <form onSubmit={handleDisable}>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  style={styles.input}
                  autoFocus
                />
                {error && <div style={styles.error}>{error}</div>}
                <div style={styles.modalButtons}>
                  <button type="submit" disabled={loading} style={styles.dangerButton}>
                    {loading ? 'Disabling...' : 'Disable MFA'}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => {
                      setShowDisableModal(false);
                      setPassword('');
                      setError('');
                    }} 
                    style={styles.cancelButton}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Regenerate Modal */}
        {showRegenerateModal && (
          <div style={styles.modal}>
            <div style={styles.modalContent}>
              {newBackupCodes.length === 0 ? (
                <>
                  <h3 style={styles.modalTitle}>Regenerate Backup Codes</h3>
                  <p style={styles.text}>
                    This will invalidate your old backup codes. Enter your password to confirm:
                  </p>
                  <form onSubmit={handleRegenerate}>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      style={styles.input}
                      autoFocus
                    />
                    {error && <div style={styles.error}>{error}</div>}
                    <div style={styles.modalButtons}>
                      <button type="submit" disabled={loading} style={styles.button}>
                        {loading ? 'Generating...' : 'Generate New Codes'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setShowRegenerateModal(false);
                          setPassword('');
                          setError('');
                        }} 
                        style={styles.cancelButton}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <>
                  <h3 style={styles.modalTitle}>New Backup Codes</h3>
                  <p style={styles.text}>Save these codes in a safe place:</p>
                  <div style={styles.backupCodes}>
                    {newBackupCodes.map((code, index) => (
                      <div key={index} style={styles.backupCode}>{code}</div>
                    ))}
                  </div>
                  <button onClick={downloadBackupCodes} style={styles.button}>
                    Download Codes
                  </button>
                  <button 
                    onClick={() => {
                      setShowRegenerateModal(false);
                      setNewBackupCodes([]);
                    }} 
                    style={styles.linkButton}
                  >
                    Done
                  </button>
                </>
              )}
            </div>
          </div>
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
    marginBottom: '30px',
    fontSize: '24px'
  },
  statusSection: {
    background: '#000',
    padding: '20px',
    borderRadius: '5px',
    marginBottom: '30px'
  },
  statusRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px'
  },
  label: {
    color: '#fff',
    fontSize: '16px'
  },
  value: {
    color: '#FFD700',
    fontSize: '16px'
  },
  enabled: {
    color: '#4CAF50',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  disabled: {
    color: '#ff4444',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  text: {
    color: '#fff',
    lineHeight: '1.6',
    marginBottom: '10px'
  },
  button: {
    padding: '15px',
    background: '#FFD700',
    color: '#000',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  dangerButton: {
    padding: '15px',
    background: '#ff4444',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  cancelButton: {
    padding: '15px',
    background: '#666',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  linkButton: {
    background: 'transparent',
    color: '#FFD700',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    textDecoration: 'underline',
    marginTop: '20px'
  },
  input: {
    padding: '15px',
    border: '2px solid #FFD700',
    borderRadius: '5px',
    background: '#000',
    color: '#fff',
    fontSize: '16px',
    marginBottom: '15px',
    width: '100%'
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modalContent: {
    background: '#1a1a1a',
    padding: '30px',
    borderRadius: '10px',
    border: '2px solid #FFD700',
    maxWidth: '500px',
    width: '90%'
  },
  modalTitle: {
    color: '#FFD700',
    marginBottom: '20px',
    fontSize: '20px'
  },
  modalButtons: {
    display: 'flex',
    gap: '10px'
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
    marginBottom: '15px',
    fontSize: '14px'
  }
};

export default MFASettings;
