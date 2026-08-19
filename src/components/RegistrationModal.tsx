import React, { useState } from 'react';
import type { UserRegistrationData } from '../types';
import {
  CheckCircle2, BookOpen, ArrowRight, Smartphone, X,
  GraduationCap, Languages, UserCheck, Check
} from 'lucide-react';

interface Props {
  onComplete: (data: UserRegistrationData) => void;
  onRedirectToLogin: () => void;
}

// ─────────────────────────────────────────────
// Ethiopian Ministry Curriculum Subject Map
// ─────────────────────────────────────────────
type GradeKey =
  | 'primary_1_6'
  | 'middle_7_8'
  | 'secondary_9_10'
  | 'upper_natural'
  | 'upper_social';

const GRADE_SUBJECT_MAP: Record<GradeKey, string[]> = {
  primary_1_6: [
    'Mathematics',
    'English',
    'Amharic',
    'Environmental Science',
    'Moral Education (Gibre Geb)',
    'Performing & Visual Arts',
    'Health & Physical Education',
  ],
  middle_7_8: [
    'Mathematics',
    'English',
    'Amharic',
    'General Science',
    'Social Studies',
    'Citizenship Education',
    'Information Technology (IT)',
    'Performing & Visual Arts',
    'Health & Physical Education',
    'Career & Technical Education (CTE)',
  ],
  secondary_9_10: [
    'Mathematics',
    'English',
    'Amharic',
    'Physics',
    'Chemistry',
    'Biology',
    'Geography',
    'History',
    'Citizenship Education',
    'Information Technology (IT)',
    'Career & Technical Education / Agriculture',
    'Health & Physical Education',
  ],
  upper_natural: [
    // Common Core (both streams)
    'English',
    'Mathematics',
    'ICT (Information & Communications Technology)',
    'Civics & Ethical Education',
    'Amharic',
    // Natural Science Specializations
    'Physics',
    'Chemistry',
    'Biology',
    'Agriculture / Technical Elective',
  ],
  upper_social: [
    // Common Core (both streams)
    'English',
    'Mathematics',
    'ICT (Information & Communications Technology)',
    'Civics & Ethical Education',
    'Amharic',
    // Social Science Specializations
    'Geography',
    'History',
    'Economics',
    'General Business / Entrepreneurship',
  ],
};

const LANGUAGE_OPTIONS = [
  'English',
  'Arabic',
  'Amharic',
  'Afaan Oromoo',
  'Tigrinya',
  'French',
];

export const RegistrationModal: React.FC<Props> = ({ onComplete, onRedirectToLogin }) => {
  const [step, setStep] = useState<number>(1);
  const [role, setRole] = useState<'parent' | 'student' | 'language'>('parent');

  // Contact & Credentials
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [studentName, setStudentName] = useState('');

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [passwordStrength, setPasswordStrength] = useState<'Weak' | 'Fair' | 'Strong' | 'Very Strong'>('Weak');

  // Grade Selection
  const [grade, setGrade] = useState<GradeKey>('primary_1_6');
  const [stream, setStream] = useState<'natural' | 'social'>('natural'); // for Grade 11-12

  // Subject & Language Selection
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['Mathematics', 'English']);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(['English']);

  // Schedule
  const [preferredDays, setPreferredDays] = useState<string[]>(['Tue', 'Thu']);
  const [hoursPerSession, setHoursPerSession] = useState<number>(1);
  const [preferredStartTime, setPreferredStartTime] = useState<string>('4:00 PM');

  const hourlyRatePerSubject = 250; // ETB per subject per hour (academic)
  const languageRatePerLang = 1000; // ETB flat per language per month (base: 1hr, 2 days/wk)
  const registrationFee = 200;

  // Telebirr
  const [telebirrPhone, setTelebirrPhone] = useState('');
  const [pinSent, setPinSent] = useState(false);
  const [userPin, setUserPin] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  // Resolve current subject list (Grade 11-12 depends on stream)
  const getCurrentSubjects = (): string[] => {
    if (grade === 'upper_natural') return GRADE_SUBJECT_MAP.upper_natural;
    if (grade === 'upper_social') return GRADE_SUBJECT_MAP.upper_social;
    return GRADE_SUBJECT_MAP[grade] ?? [];
  };

  const currentSubjectsList = getCurrentSubjects();

  const handleSelectAllSubjects = () => {
    if (selectedSubjects.length === currentSubjectsList.length) {
      setSelectedSubjects(['Mathematics', 'English']);
    } else {
      setSelectedSubjects([...currentSubjectsList]);
    }
  };

  const handleSubjectToggle = (subj: string) => {
    setSelectedSubjects(prev =>
      prev.includes(subj) ? prev.filter(s => s !== subj) : [...prev, subj]
    );
  };

  const handleLanguageToggle = (lang: string) => {
    setSelectedLanguages(prev =>
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    );
  };

  const handleDayToggle = (day: string) => {
    setPreferredDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  // Academic: tiered flat hourly rate based on number of subjects
  // ≤ 3 subjects → 250 ETB/hr | 4+ subjects → 300 ETB/hr
  // Formula: tieredRate × hours/session × days/week × 4 weeks
  const getAcademicHourlyRate = () => selectedSubjects.length > 3 ? 300 : 250;

  const calculateAcademicMonthly = () => {
    const days = preferredDays.length || 1;
    return getAcademicHourlyRate() * hoursPerSession * days * 4;
  };

  // Language: 1,000 ETB/hr per language × hours/session × days/week × 4 weeks
  const calculateLanguageMonthly = () => {
    const langs = selectedLanguages.length || 1;
    const days = preferredDays.length || 1;
    return languageRatePerLang * langs * hoursPerSession * days * 4;
  };

  const calculateMonthlyTuition = () =>
    role === 'language' ? calculateLanguageMonthly() : calculateAcademicMonthly();

  // Field validation checks
  const validatePhone = (val: string) => {
    if (!val) return 'Phone number is required';
    if (!/^\d{9}$/.test(val)) return 'Enter exactly 9 digits after +251';
    if (!val.startsWith('7') && !val.startsWith('9')) return 'Number must start with 7 or 9';
    return '';
  };

  const validatePassword = (val: string) => {
    if (!val) return 'Password is required';
    if (val.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(val)) return 'Must contain at least 1 uppercase letter';
    if (!/[a-z]/.test(val)) return 'Must contain at least 1 lowercase letter';
    if (!/\d/.test(val)) return 'Must contain at least 1 digit';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(val)) return 'Must contain at least 1 special character';
    return '';
  };

  const calculatePasswordStrength = (val: string) => {
    if (!val) return 'Weak';
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[a-z]/.test(val)) score++;
    if (/\d/.test(val)) score++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(val)) score++;

    if (score <= 2) return 'Weak';
    if (score === 3) return 'Fair';
    if (score === 4) return 'Strong';
    return 'Very Strong';
  };

  const handlePasswordChange = (val: string) => {
    setPassword(val);
    setPasswordStrength(calculatePasswordStrength(val));
    setErrors(prev => ({ ...prev, password: validatePassword(val) }));
  };

  const handleSendPin = () => {
    const pNum = telebirrPhone || phone;
    const err = validatePhone(pNum);
    if (err) {
      setErrors(prev => ({ ...prev, telebirrPhone: err }));
      return;
    }
    setErrors(prev => ({ ...prev, telebirrPhone: '' }));
    setIsProcessing(true);
    setTimeout(() => { setIsProcessing(false); setPinSent(true); }, 1000);
  };

  const handleVerifyPayment = () => {
    if (userPin.length < 4) return;
    setIsProcessing(true);
    setPaymentError('');
    setTimeout(() => {
      setIsProcessing(false);
      // Simulate 80% success, 20% balance/payment error
      const isSuccessful = Math.random() > 0.2;
      if (isSuccessful) {
        setRegistrationSuccess(true);
        setTimeout(() => {
          onComplete({
            role: role === 'parent' ? 'parent' : 'student',
            parentName: fullName,
            parentPhone: '+251' + phone,
            studentName: studentName || fullName,
            grade: grade,
            selectedSubjects: role === 'language' ? selectedLanguages : selectedSubjects,
            preferredSchedule: `${preferredDays.length} days/week (${preferredDays.join(', ')}) • ${hoursPerSession} hr/session`,
            paymentReference: `TLB-${Math.floor(100000 + Math.random() * 900000)}`
          });
          onRedirectToLogin();
        }, 1800);
      } else {
        setPaymentError('Telebirr Payment Failed: Insufficient balance or transaction limit exceeded. Please check your account and try again.');
      }
    }, 1200);
  };

  // Grade option label helpers
  const gradeLabel = (g: GradeKey) => {
    const labels: Record<GradeKey, string> = {
      primary_1_6: 'Grades 1 – 6  Primary Foundations',
      middle_7_8: 'Grades 7 – 8  Middle School',
      secondary_9_10: 'Grades 9 – 10  General Secondary',
      upper_natural: 'Grades 11 – 12  Natural Science Stream 🧬',
      upper_social: 'Grades 11 – 12  Social Science Stream 🌍',
    };
    return labels[g];
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0,
      width: '100vw', height: '100vh',
      background: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(10px)',
      zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px'
    }}>
      {/* SOLID WHITE CONTAINER */}
      <div style={{
        maxWidth: '740px', width: '100%',
        maxHeight: '92vh', overflowY: 'auto',
        padding: '40px', position: 'relative',
        background: '#FFFFFF', borderRadius: '32px',
        border: '3px solid #0D9488',
        boxShadow: 'var(--shadow-lg)', color: '#0F172A'
      }}>
        {/* Close */}
        <button
          onClick={() => onComplete({ role: 'student', parentName: '', parentPhone: '', studentName: '', grade: '', subjects: [], goals: '', preferredDays: [], preferredTime: '', tutoringType: 'subject_specific', telebirrPhone: '', telebirrPinVerified: false })}
          style={{ position: 'absolute', top: '20px', right: '20px', background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748B' }}>
          <X size={20} />
        </button>

        {/* Header */}
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>Yeneta Registration Wizard</span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.9rem', fontWeight: 900, color: '#0F172A', marginTop: '4px' }}>
            {step === 1 && 'Step 1: Who Are You?'}
            {step === 2 && 'Step 2: Account Credentials'}
            {step === 3 && 'Step 3: Subjects & Schedule'}
            {step === 4 && 'Step 4: Pricing & Registration Fee'}
          </h2>
          <div style={{ display: 'flex', gap: '10px', marginTop: '16px', justifyContent: 'center' }}>
            {[1, 2, 3, 4].map(s => (
              <div key={s} style={{ height: '8px', width: '64px', borderRadius: '9999px', background: step >= s ? '#0D9488' : '#E2E8F0', transition: 'all 0.3s ease' }} />
            ))}
          </div>
        </div>

        {/* ── STEP 1: WHO ARE YOU ─────────────────────────────── */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p style={{ color: '#475569', textAlign: 'center', fontSize: '1.05rem', fontWeight: 500 }}>
              Select your profile type to register your account:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
              {/* Parent */}
              <div onClick={() => setRole('parent')} style={{ padding: '24px', borderRadius: '24px', border: role === 'parent' ? '3px solid #0D9488' : '2px solid #E2E8F0', background: role === 'parent' ? '#F0FDFA' : '#FFFFFF', cursor: 'pointer', transition: 'all 0.2s ease' }}>
                <div style={{ background: '#CCFBF1', width: '48px', height: '48px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0D9488', marginBottom: '12px' }}><UserCheck size={26} /></div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0F172A' }}>Parent / Guardian</h3>
                <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '4px' }}>Registering a child for Grades 1–10 or exam prep.</p>
              </div>

              {/* Student */}
              <div onClick={() => setRole('student')} style={{ padding: '24px', borderRadius: '24px', border: role === 'student' ? '3px solid #D97706' : '2px solid #E2E8F0', background: role === 'student' ? '#FFFBEB' : '#FFFFFF', cursor: 'pointer', transition: 'all 0.2s ease' }}>
                <div style={{ background: '#FEF3C7', width: '48px', height: '48px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D97706', marginBottom: '12px' }}><GraduationCap size={26} /></div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0F172A' }}>High School Student</h3>
                <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '4px' }}>Grades 9–12 STEM or Social Science stream & National Exam prep.</p>
              </div>

              {/* Language Learner */}
              <div onClick={() => setRole('language')} style={{ padding: '24px', borderRadius: '24px', border: role === 'language' ? '3px solid #7C3AED' : '2px solid #E2E8F0', background: role === 'language' ? '#FAF5FF' : '#FFFFFF', cursor: 'pointer', transition: 'all 0.2s ease' }}>
                <div style={{ background: '#F3E8FF', width: '48px', height: '48px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7C3AED', marginBottom: '12px' }}><Languages size={26} /></div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0F172A' }}>Language Learner</h3>
                <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '4px' }}>English, Arabic, Amharic, French & more — for kids, adults & diaspora.</p>
              </div>

            </div>
            <button className="btn-pill-primary" style={{ justifyContent: 'center', padding: '16px', marginTop: '12px' }} onClick={() => setStep(2)}>
              Continue <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* ── STEP 2: ACCOUNT CREDENTIALS ─────────────────────── */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="input-group">
              <label className="input-label">Full Name *</label>
              <input 
                type="text" 
                className="glass-input" 
                placeholder="e.g. Abebe Kebede" 
                value={fullName} 
                onChange={e => {
                  setFullName(e.target.value);
                  setErrors(prev => ({ ...prev, fullName: e.target.value.trim().length < 2 ? 'Name must be at least 2 characters' : '' }));
                }} 
                required 
              />
              {errors.fullName && <p style={{ color: '#DC2626', fontSize: '0.8rem', marginTop: '4px' }}>{errors.fullName}</p>}
            </div>
            
            <div className="input-group">
              <label className="input-label">Phone Number (Your Login ID & Telebirr) *</label>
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
                  onChange={e => {
                    const val = e.target.value.replace(/\D/g, '');
                    setPhone(val);
                    setTelebirrPhone(val);
                    setErrors(prev => ({ ...prev, phone: validatePhone(val) }));
                  }} 
                  required 
                />
              </div>
              {errors.phone && <p style={{ color: '#DC2626', fontSize: '0.8rem', marginTop: '4px' }}>{errors.phone}</p>}
            </div>

            <div className="input-group">
              <label className="input-label">Create Login Password *</label>
              <input 
                type="password" 
                className="glass-input" 
                placeholder="Create a password for login" 
                value={password} 
                onChange={e => handlePasswordChange(e.target.value)} 
                required 
              />
              {/* Strength Indicator */}
              <div style={{ marginTop: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700 }}>
                  <span>Password Strength:</span>
                  <span style={{
                    color: passwordStrength === 'Very Strong' ? '#059669' :
                           passwordStrength === 'Strong' ? '#0D9488' :
                           passwordStrength === 'Fair' ? '#D97706' : '#DC2626'
                  }}>{passwordStrength}</span>
                </div>
                <div style={{ height: '6px', background: '#E2E8F0', borderRadius: '3px', marginTop: '4px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: passwordStrength === 'Very Strong' ? '100%' :
                           passwordStrength === 'Strong' ? '75%' :
                           passwordStrength === 'Fair' ? '50%' : '25%',
                    background: passwordStrength === 'Very Strong' ? '#059669' :
                                passwordStrength === 'Strong' ? '#0D9488' :
                                passwordStrength === 'Fair' ? '#D97706' : '#DC2626',
                    transition: 'all 0.3s ease'
                  }} />
                </div>
              </div>
              {errors.password && <p style={{ color: '#DC2626', fontSize: '0.8rem', marginTop: '4px' }}>{errors.password}</p>}
            </div>

            {role === 'parent' && (
              <div className="input-group">
                <label className="input-label">Child / Student Name *</label>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="e.g. Samuel Abebe" 
                  value={studentName} 
                  onChange={e => {
                    setStudentName(e.target.value);
                    setErrors(prev => ({ ...prev, studentName: e.target.value.trim().length < 2 ? 'Child name must be at least 2 characters' : '' }));
                  }} 
                  required 
                />
                {errors.studentName && <p style={{ color: '#DC2626', fontSize: '0.8rem', marginTop: '4px' }}>{errors.studentName}</p>}
              </div>
            )}
            
            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              <button className="btn-pill-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(1)}>Back</button>
              <button 
                className="btn-pill-primary" 
                style={{ flex: 1, justifyContent: 'center' }} 
                onClick={() => {
                  const phoneErr = validatePhone(phone);
                  const passErr = validatePassword(password);
                  const nameErr = fullName.trim().length < 2 ? 'Name must be at least 2 characters' : '';
                  const childErr = role === 'parent' && studentName.trim().length < 2 ? 'Child name must be at least 2 characters' : '';

                  if (phoneErr || passErr || nameErr || childErr) {
                    setErrors({
                      phone: phoneErr,
                      password: passErr,
                      fullName: nameErr,
                      studentName: childErr
                    });
                    return;
                  }
                  setStep(3);
                }} 
                disabled={!fullName || !phone || !password || (role === 'parent' && !studentName)}
              >
                Next: Subjects & Schedule <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 3: LANGUAGE LEARNER PATH ─────────────────────── */}
        {step === 3 && role === 'language' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Language Selection — no grade dropdown for language learners */}
            <div className="input-group">
              <label className="input-label">Select Language(s) to Learn</label>
              <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '2px', marginBottom: '10px' }}>
                Choose one or more languages. We offer 1-on-1 live instruction for all ages.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {LANGUAGE_OPTIONS.map(lang => {
                  const active = selectedLanguages.includes(lang);
                  return (
                    <button key={lang} type="button" onClick={() => handleLanguageToggle(lang)}
                      style={{
                        padding: '10px 20px', borderRadius: '9999px',
                        border: active ? '2px solid #7C3AED' : '2px solid #E2E8F0',
                        background: active ? '#EDE9FE' : '#FFFFFF',
                        color: active ? '#6B21A8' : '#475569',
                        fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
                      }}>
                      {active ? '✓ ' : '+ '}{lang}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Days per Week */}
            <div className="input-group">
              <label className="input-label">Preferred Days Per Week</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                  const active = preferredDays.includes(day);
                  return (
                    <button key={day} type="button" onClick={() => handleDayToggle(day)}
                      style={{ width: '44px', height: '44px', borderRadius: '50%', border: active ? '2px solid #7C3AED' : '2px solid #E2E8F0', background: active ? '#7C3AED' : '#FFFFFF', color: active ? '#FFFFFF' : '#475569', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer' }}>
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hours per Session */}
            <div className="input-group">
              <label className="input-label">Hours Per Session</label>
              <div style={{ display: 'flex', gap: '12px' }}>
                {[1, 1.5, 2].map(hrs => (
                  <button key={hrs} type="button" onClick={() => setHoursPerSession(hrs)}
                    style={{ flex: 1, padding: '12px', borderRadius: '16px', border: hoursPerSession === hrs ? '2px solid #7C3AED' : '2px solid #E2E8F0', background: hoursPerSession === hrs ? '#EDE9FE' : '#FFFFFF', color: hoursPerSession === hrs ? '#6B21A8' : '#475569', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer' }}>
                    {hrs} Hour{hrs > 1 ? 's' : ''} / session
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Start Time — Language */}
            <div className="input-group">
              <label className="input-label">Preferred Class Start Time</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                {['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
                  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
                  '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'].map(t => {
                  const active = preferredStartTime === t;
                  return (
                    <button key={t} type="button" onClick={() => setPreferredStartTime(t)}
                      style={{
                        padding: '8px 14px', borderRadius: '9999px',
                        border: active ? '2px solid #7C3AED' : '2px solid #E2E8F0',
                        background: active ? '#EDE9FE' : '#FFFFFF',
                        color: active ? '#6B21A8' : '#475569',
                        fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer'
                      }}>
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              <button className="btn-pill-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(2)}>Back</button>
              <button className="btn-pill-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(4)}>
                Next: Pricing & Payment <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 3: ACADEMIC PATH (Grades) ─────────────────────── */}
        {step === 3 && role !== 'language' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Grade Level */}
            <div className="input-group">
              <label className="input-label">Select Grade Level</label>
              <select className="glass-select" value={grade} onChange={e => {
                const g = e.target.value as GradeKey;
                setGrade(g);
                const defaults: Record<GradeKey, string[]> = {
                  primary_1_6: ['Mathematics', 'English', 'Environmental Science'],
                  middle_7_8: ['Mathematics', 'English', 'General Science', 'Social Studies'],
                  secondary_9_10: ['Mathematics', 'English', 'Physics', 'Chemistry'],
                  upper_natural: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology'],
                  upper_social: ['English', 'Mathematics', 'Geography', 'History', 'Economics'],
                };
                setSelectedSubjects(defaults[g]);
              }}>
                <option value="primary_1_6">Grades 1 – 6  Primary Foundations</option>
                <option value="middle_7_8">Grades 7 – 8  Middle School</option>
                <option value="secondary_9_10">Grades 9 – 10  General Secondary</option>
                <option value="upper_natural">Grades 11 – 12  Natural Science Stream 🧬</option>
                <option value="upper_social">Grades 11 – 12  Social Science Stream 🌍</option>
              </select>
            </div>

            {/* Stream banner for Grade 11-12 */}
            {(grade === 'upper_natural' || grade === 'upper_social') && (
              <div style={{ background: '#F0FDFA', padding: '14px 18px', borderRadius: '16px', border: '1px solid #99F6E4', fontSize: '0.9rem', color: '#0F766E', fontWeight: 700 }}>
                ℹ️ Grade 11–12 subjects include <strong>5 Common Core courses</strong> (shared by both streams) plus <strong>stream-specific specializations</strong> below.
              </div>
            )}

            {/* Subject Selection */}
            <div className="input-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label className="input-label">Select Subjects Needed</label>
                <button type="button" onClick={handleSelectAllSubjects}
                  style={{ background: selectedSubjects.length === currentSubjectsList.length ? '#CCFBF1' : '#F1F5F9', color: selectedSubjects.length === currentSubjectsList.length ? '#0F766E' : '#475569', border: 'none', padding: '4px 12px', borderRadius: '9999px', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer' }}>
                  {selectedSubjects.length === currentSubjectsList.length ? '✓ All Subjects Selected' : '✨ Select All Subjects'}
                </button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {currentSubjectsList.map(subj => {
                  const active = selectedSubjects.includes(subj);
                  return (
                    <button key={subj} type="button" onClick={() => handleSubjectToggle(subj)}
                      style={{ padding: '8px 16px', borderRadius: '9999px', border: active ? '2px solid #0D9488' : '2px solid #E2E8F0', background: active ? '#CCFBF1' : '#FFFFFF', color: active ? '#0F766E' : '#475569', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}>
                      {active ? '✓ ' : '+ '}{subj}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Days */}
            <div className="input-group">
              <label className="input-label">Select Days Per Week</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                  const active = preferredDays.includes(day);
                  return (
                    <button key={day} type="button" onClick={() => handleDayToggle(day)}
                      style={{ width: '44px', height: '44px', borderRadius: '50%', border: active ? '2px solid #0D9488' : '2px solid #E2E8F0', background: active ? '#0D9488' : '#FFFFFF', color: active ? '#FFFFFF' : '#475569', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer' }}>
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hours per Session */}
            <div className="input-group">
              <label className="input-label">Hours Per Session</label>
              <div style={{ display: 'flex', gap: '12px' }}>
                {[1, 1.5, 2].map(hrs => (
                  <button key={hrs} type="button" onClick={() => setHoursPerSession(hrs)}
                    style={{ flex: 1, padding: '12px', borderRadius: '16px', border: hoursPerSession === hrs ? '2px solid #0D9488' : '2px solid #E2E8F0', background: hoursPerSession === hrs ? '#CCFBF1' : '#FFFFFF', color: hoursPerSession === hrs ? '#0F766E' : '#475569', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer' }}>
                    {hrs} Hour{hrs > 1 ? 's' : ''} / session
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Start Time — Academic */}
            <div className="input-group">
              <label className="input-label">Preferred Class Start Time</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                {['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
                  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
                  '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'].map(t => {
                  const active = preferredStartTime === t;
                  return (
                    <button key={t} type="button" onClick={() => setPreferredStartTime(t)}
                      style={{
                        padding: '8px 14px', borderRadius: '9999px',
                        border: active ? '2px solid #0D9488' : '2px solid #E2E8F0',
                        background: active ? '#CCFBF1' : '#FFFFFF',
                        color: active ? '#0F766E' : '#475569',
                        fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer'
                      }}>
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              <button className="btn-pill-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(2)}>Back</button>
              <button className="btn-pill-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(4)}>
                Next: Pricing & Payment <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 4: PRICING + TELEBIRR FEE ─────────────────────── */}
        {step === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {registrationSuccess ? (
              <div style={{ textAlign: 'center', padding: '32px 16px' }}>
                <div style={{ background: '#DCFCE7', width: '72px', height: '72px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto', color: '#059669' }}>
                  <CheckCircle2 size={40} />
                </div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A' }}>Registration Successful!</h3>
                <p style={{ color: '#475569', marginTop: '8px', fontSize: '1.05rem' }}>
                  Your account is active and your 200 ETB registration fee is confirmed. Redirecting you to Login…
                </p>
              </div>
            ) : (
              <>
                {/* SEPARATE PRICING CARDS */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {/* Monthly Tuition */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#F0FDFA', padding: '16px 20px', borderRadius: '18px', border: '2px solid #99F6E4' }}>
                    <div>
                      <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '1rem' }}>Estimated Monthly Tuition</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
                        {role === 'language'
                          ? `1,000 ETB/hr × ${selectedLanguages.length} language${selectedLanguages.length !== 1 ? 's' : ''} × ${hoursPerSession} hr${hoursPerSession > 1 ? 's' : ''}/session × ${preferredDays.length} days/wk × 4 wks`
                          : `${getAcademicHourlyRate()} ETB/hr (${selectedSubjects.length > 3 ? '4+ subjects rate' : '1–3 subjects rate'}) × ${hoursPerSession} hr${hoursPerSession > 1 ? 's' : ''}/session × ${preferredDays.length} days/wk × 4 wks`
                        }
                      </div>
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0D9488' }}>
                      {calculateMonthlyTuition().toLocaleString()} ETB<span style={{ fontSize: '0.8rem', fontWeight: 600 }}>/mo</span>
                    </div>
                  </div>

                  {/* Registration Fee */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#FFFBEB', padding: '16px 20px', borderRadius: '18px', border: '2px solid #FDE68A' }}>
                    <div>
                      <div style={{ fontWeight: 800, color: '#92400E', fontSize: '1rem' }}>One-Time Registration & Assessment Fee</div>
                      <div style={{ fontSize: '0.8rem', color: '#B45309' }}>
                        Due now via Telebirr to activate your account & begin tutor matching
                      </div>
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#D97706' }}>
                      200 ETB
                    </div>
                  </div>
                </div>

                {/* Telebirr Payment for Registration Fee Only */}
                <div style={{ background: '#F8FAFC', padding: '20px', borderRadius: '20px', border: '2px solid #E2E8F0' }}>
                  <div style={{ fontWeight: 800, color: '#0F172A', marginBottom: '14px', fontSize: '1rem' }}>
                    Pay 200 ETB Registration Fee via Telebirr
                  </div>
                  <div className="input-group">
                    <label className="input-label">Telebirr Mobile Number *</label>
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
                        value={telebirrPhone || phone}
                        onChange={e => {
                          const val = e.target.value.replace(/\D/g, '');
                          setTelebirrPhone(val);
                          setErrors(prev => ({ ...prev, telebirrPhone: validatePhone(val) }));
                        }}
                      />
                    </div>
                    {errors.telebirrPhone && <p style={{ color: '#DC2626', fontSize: '0.8rem', marginTop: '4px' }}>{errors.telebirrPhone}</p>}
                  </div>

                  {paymentError && (
                    <div style={{ background: '#FEE2E2', border: '1px solid #FCA5A5', color: '#BE123C', padding: '12px', borderRadius: '12px', marginTop: '12px', fontSize: '0.85rem', fontWeight: 700 }}>
                      ⚠️ {paymentError}
                    </div>
                  )}

                  {!pinSent ? (
                    <button
                      className="btn-pill-gold"
                      style={{ justifyContent: 'center', padding: '14px', width: '100%', marginTop: '12px' }}
                      onClick={handleSendPin}
                      disabled={isProcessing || (!telebirrPhone && !phone) || !!errors.telebirrPhone}>
                      {isProcessing ? 'Sending Telebirr Prompt…' : '📱 Pay 200 ETB Registration Fee via Telebirr'}
                    </button>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                      <div style={{ fontSize: '0.85rem', color: '#0F172A', fontWeight: 700 }}>
                        Enter Telebirr PIN or Password sent to +251 {telebirrPhone || phone}:
                      </div>
                      <input
                        type="password"
                        maxLength={8}
                        className="glass-input"
                        placeholder="••••"
                        style={{ textAlign: 'center', letterSpacing: '8px', fontSize: '1.4rem', fontWeight: 800 }}
                        value={userPin}
                        onChange={e => setUserPin(e.target.value)}
                      />
                      <button
                        className="btn-pill-primary"
                        style={{ justifyContent: 'center', padding: '14px', fontSize: '1.05rem' }}
                        onClick={handleVerifyPayment}
                        disabled={isProcessing || userPin.length < 4}>
                        {isProcessing ? 'Verifying Payment…' : 'Complete Registration & Proceed to Login'}
                      </button>
                      {paymentError && (
                        <button
                          type="button"
                          className="btn-pill-outline"
                          style={{ justifyContent: 'center', padding: '10px', fontSize: '0.9rem' }}
                          onClick={() => {
                            setPaymentError('');
                            handleVerifyPayment();
                          }}
                        >
                          🔄 Retry Payment
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <button className="btn-pill-outline" style={{ border: 'none' }} onClick={() => {
                    setPinSent(false);
                    setPaymentError('');
                    setStep(3);
                  }}>
                    Back to Subjects & Schedule
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
