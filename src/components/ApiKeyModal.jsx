import React, { useState } from 'react';
import { StorageManager } from '../services/storage';
import { MovieAPI } from '../services/movieApi';

export function ApiKeyModal({ isOpen, onClose, onApiKeySaved, showToast }) {
  const [apiKeyInput, setApiKeyInput] = useState(StorageManager.getApiKey());
  const [isValidating, setIsValidating] = useState(false);
  const [validationMsg, setValidationMsg] = useState(null);

  if (!isOpen) return null;

  const handleTestAndSave = async () => {
    setIsValidating(true);
    setValidationMsg(null);

    const result = await MovieAPI.testApiKey(apiKeyInput);
    setIsValidating(false);

    if (result.valid) {
      StorageManager.setApiKey(apiKeyInput);
      setValidationMsg({ type: 'success', text: 'API Key is valid and saved!' });
      showToast('API Key saved successfully! 🔑', '✅');
      onApiKeySaved();
      setTimeout(() => onClose(), 1200);
    } else {
      setValidationMsg({ type: 'error', text: result.message || 'Invalid API Key' });
      showToast('Failed to validate API Key', '❌');
    }
  };

  const handleResetDefault = () => {
    StorageManager.setApiKey('');
    setApiKeyInput(StorageManager.DEFAULT_API_KEY);
    setValidationMsg({ type: 'info', text: 'Reset to default CineVerse API key' });
    showToast('Reset to default API key', 'ℹ️');
    onApiKeySaved();
  };

  return (
    <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && onClose()}>
      <div className="modal-card" style={{ maxWidth: '520px', padding: '32px' }}>
        <button className="modal-close-btn" onClick={onClose}>✕</button>
        
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🔑</div>
          <h2 className="modal-title" style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Cinema API Key</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Enter your custom OMDb or Cinema API key below to unlock direct live data access.
          </p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>
            Active API Key
          </label>
          <input 
            type="text" 
            className="search-input" 
            style={{ padding: '12px 16px' }}
            placeholder="e.g. a610dac9" 
            value={apiKeyInput}
            onChange={(e) => setApiKeyInput(e.target.value)}
          />
        </div>

        {validationMsg && (
          <div style={{ 
            padding: '10px 14px', 
            borderRadius: 'var(--radius-md)', 
            marginBottom: '20px',
            fontSize: '0.88rem',
            fontWeight: 600,
            background: validationMsg.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : validationMsg.type === 'error' ? 'rgba(236, 72, 153, 0.15)' : 'rgba(6, 182, 212, 0.15)',
            color: validationMsg.type === 'success' ? '#34d399' : validationMsg.type === 'error' ? '#f472b6' : '#38bdf8',
            border: `1px solid ${validationMsg.type === 'success' ? '#059669' : validationMsg.type === 'error' ? '#db2777' : '#0284c7'}`
          }}>
            {validationMsg.text}
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={handleTestAndSave} disabled={isValidating}>
            {isValidating ? 'Validating...' : 'Save & Verify Key'}
          </button>
          <button className="btn btn-secondary" onClick={handleResetDefault}>
            Reset Default
          </button>
        </div>
      </div>
    </div>
  );
}
