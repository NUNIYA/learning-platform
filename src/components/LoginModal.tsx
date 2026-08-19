import React, { useState } from 'react';
import { User, Lock, ArrowRight, ShieldCheck, CheckCircle2, KeyRound, AlertCircle, HelpCircle } from 'lucide-react';

interface Props {
  onLoginSuccess: (role: 'parent' | 'student' | 'tutor' | 'admin') => void;
  onClose: () => void;
}

export const LoginModal: React.FC<Props> = ({ onLoginSuccess, onClose }) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Staff mode toggle
  const [isStaffMode, setIsStaffMode] = useState(false);
  const [staffRole, setStaffRole] = useState<'tutor' | 'admin'>('tutor');

  // Forgot Password State
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetPhone, setResetPhone] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(e.currentTarget !== null);
    setErrorMsg('');

    setTimeout(() => {
      setIsSubmitting(false);

      if (isStaffMode) {
        // Staff logs in directly using selected staffRole
        onLoginSuccess(staffRole);
      } else {
        // For general users, resolve role from registration or simulate role detection
        // Students and Language Learners both get mapped to 'student' portal
        // Parents get mapped to 'parent' portal
        // Custom logic: phone numbers starting with '8' map to parents, others map to students
        const role = phone.startsWith('8') ? 'parent' : 'student';
        onLoginSuccess(role);
      }
    }, 800);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setResetSent(true);
      setTimeout(() => {
        setResetSent(false);
        setShowForgotPassword(false);
        setResetPhone('');
      }, 4000);
    }, 1000);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(10px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      {/* SOLID OPAQUE WHITE CONTAINER */}
      <div style={{
        maxWidth: '480px',
        width: '100%',
        padding: '36px',
        position: 'relative',
        background: '#FFFFFF',
        borderRadius: '28px',
        border: '3px solid #0D9488',
        boxShadow: 'var(--shadow-lg)',
        color: '#0F172A'
      }}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: '#F1F5F9',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            fontWeight: 800,
            cursor: 'pointer',
            color: '#64748B'
          }}>
          ✕
        </button>

        {!showForgotPassword ? (
          <>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #0D9488, #059669)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px auto',
                color: '#FFFFFF',
                fontSize: '1.8rem',
                fontWeight: 900,
                boxShadow: '0 8px 20px rgba(13, 148, 136, 0.3)'
              }}>
                የ
              </div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 900, color: '#0F172A' }}>
                Login to Yeneta Learning
              </h2>
              <p style={{ color: '#64748B', fontSize: '0.95rem', marginTop: '4px' }}>
                Enter your credentials to access your portal
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">Phone Number *</label>
                <div style={{ display: 'flex' }}>
                  <span style={{ 
                    padding: '12px 16px', 
                    background: '#F1F5F9', 
                    border: '2px solid #E2E8F0', 
                    borderRight: 'none', 
                    borderRadius: '12px 0 0 12px', 
                    fontWeight: 800, 
                    color: '#475569',
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    +251
                  </span>
                  <input 
                    type="tel" 
                    className="glass-input" 
                    style={{ borderRadius: '0 12px 12px 0' }}
                    placeholder="911223344"
                    maxLength={9}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="input-label">Password *</label>
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    style={{ background: 'none', border: 'none', color: '#0D9488', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}>
                    Forgot Password?
                  </button>
                </div>
                <input 
                  type="password" 
                  className="glass-input" 
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* Staff login toggle */}
              <div style={{ margin: '14px 0', textAlign: 'right' }}>
                <button
                  type="button"
                  onClick={() => setIsStaffMode(!isStaffMode)}
                  style={{ background: 'none', border: 'none', color: '#64748B', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}>
                  {isStaffMode ? '← General User Login' : 'Staff / Tutor Login →'}
                </button>
              </div>

              {isStaffMode && (
                <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '12px', border: '1.5px dashed #E2E8F0', marginBottom: '16px' }}>
                  <label className="input-label" style={{ fontSize: '0.8rem', color: '#64748B' }}>Select Staff Role</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '4px' }}>
                    <button
                      type="button"
                      style={{
                        padding: '8px',
                        borderRadius: '8px',
                        border: staffRole === 'tutor' ? '2px solid #059669' : '2px solid #E2E8F0',
                        background: staffRole === 'tutor' ? '#DCFCE7' : '#FFFFFF',
                        color: staffRole === 'tutor' ? '#15803D' : '#475569',
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        cursor: 'pointer'
                      }}
                      onClick={() => setStaffRole('tutor')}>
                      👨‍🏫 Tutor Portal
                    </button>
                    <button
                      type="button"
                      style={{
                        padding: '8px',
                        borderRadius: '8px',
                        border: staffRole === 'admin' ? '2px solid #DC2626' : '2px solid #E2E8F0',
                        background: staffRole === 'admin' ? '#FEE2E2' : '#FFFFFF',
                        color: staffRole === 'admin' ? '#BE123C' : '#475569',
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        cursor: 'pointer'
                      }}
                      onClick={() => setStaffRole('admin')}>
                      👑 Admin Portal
                    </button>
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                className="btn-pill-primary" 
                style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: '4px', fontSize: '1.05rem' }}
                disabled={isSubmitting || phone.length < 9}>
                {isSubmitting ? "Logging In..." : "Log In to Portal"} <ArrowRight size={18} />
              </button>
            </form>
          </>
        ) : (
          /* FORGOT PASSWORD WORKFLOW */
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ background: '#FEF3C7', width: '56px', height: '56px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto', color: '#D97706' }}>
                <KeyRound size={28} />
              </div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 900, color: '#0F172A' }}>
                Reset Your Password
              </h2>
              <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '4px' }}>
                Enter your registered phone number to receive an SMS reset code.
              </p>
            </div>

            {resetSent ? (
              <div style={{ textAlign: 'center', padding: '20px 10px' }}>
                <div style={{ background: '#DCFCE7', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto', color: '#059669' }}>
                  <CheckCircle2 size={28} />
                </div>
                <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '1.1rem' }}>Reset SMS Code Sent!</div>
                <p style={{ color: '#64748B', fontSize: '0.85rem', marginTop: '6px' }}>
                  An SMS reset link has been dispatched to <strong>+251 {resetPhone}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleResetSubmit}>
                <div className="input-group">
                  <label className="input-label">Registered Phone Number *</label>
                  <div style={{ display: 'flex' }}>
                    <span style={{ 
                      padding: '12px 16px', 
                      background: '#F1F5F9', 
                      border: '2px solid #E2E8F0', 
                      borderRight: 'none', 
                      borderRadius: '12px 0 0 12px', 
                      fontWeight: 800, 
                      color: '#475569',
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      +251
                    </span>
                    <input 
                      type="tel" 
                      className="glass-input"
                      style={{ borderRadius: '0 12px 12px 0' }}
                      placeholder="911223344"
                      maxLength={9}
                      value={resetPhone}
                      onChange={(e) => setResetPhone(e.target.value.replace(/\D/g, ''))}
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn-pill-gold" 
                  style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: '12px' }}
                  disabled={isSubmitting || resetPhone.length < 9}>
                  {isSubmitting ? "Sending Reset Code..." : "Send Password Reset SMS"}
                </button>

                <div style={{ textAlign: 'center', marginTop: '16px' }}>
                  <button 
                    type="button" 
                    onClick={() => setShowForgotPassword(false)}
                    style={{ background: 'none', border: 'none', color: '#64748B', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}>
                    Back to Login
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
