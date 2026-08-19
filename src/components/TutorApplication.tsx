import React, { useState, useRef } from 'react';
import {
  ArrowRight, ArrowLeft, CheckCircle2, Upload, AlertCircle
} from 'lucide-react';

interface Props {
  onBackToHome: () => void;
}

const ETHIOPIAN_SUBJECTS = [
  'Mathematics', 'English', 'Amharic', 'Physics', 'Chemistry', 'Biology',
  'Geography', 'History', 'Economics', 'General Science', 'Social Studies',
  'Environmental Science', 'ICT / Information Technology', 'Civics & Ethics',
  'Arabic', 'French', 'Tigrinya', 'Afaan Oromoo',
  'Agriculture / Technical', 'Business & Entrepreneurship',
];

const GRADE_LEVELS = [
  'Grades 1–4 (Lower Primary)',
  'Grades 5–6 (Upper Primary)',
  'Grades 7–8 (Middle School)',
  'Grades 9–10 (General Secondary)',
  'Grades 11–12 Natural Science',
  'Grades 11–12 Social Science',
  'Adult / Language Learners',
];

const LANGUAGES_LIST = [
  'Amharic', 'English', 'Afaan Oromoo', 'Tigrinya', 'Arabic', 'French', 'Spanish', 'German', 'Other'
];

const EDUCATION_LEVELS = [
  'Diploma (10+2 / 10+3)',
  "Bachelor's Degree",
  "Master's Degree",
  'PhD / Doctorate',
];

const HOW_DID_YOU_HEAR = [
  'Social Media (Facebook, Telegram)',
  'Friend or Colleague',
  'Online Search (Google)',
  'Job Board / Indeed',
  'University / College Notice',
  'Other',
];

const validatePhone = (val: string): string => {
  if (!val) return 'Phone number is required';
  if (!/^\d{9}$/.test(val)) return 'Enter exactly 9 digits after +251';
  if (!val.startsWith('7') && !val.startsWith('9')) return 'Number must start with 7 or 9';
  return '';
};

const validateEmail = (val: string): string => {
  if (!val) return 'Email is required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email address';
  return '';
};

/* ── Section header sub-component ── */
const SectionHeader: React.FC<{ icon: string; title: string }> = ({ icon, title }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '12px',
    padding: '16px 32px', background: '#F8FAFC',
    borderTop: '2px solid #F1F5F9', borderBottom: '2px solid #F1F5F9',
  }}>
    <span style={{ fontSize: '1.3rem' }}>{icon}</span>
    <span style={{
      fontWeight: 900, fontSize: '1rem', color: '#0F172A',
      fontFamily: 'var(--font-heading)',
    }}>{title}</span>
  </div>
);

export const TutorApplication: React.FC<Props> = ({ onBackToHome }) => {
  /* ── State ── */
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');

  const [educationLevel, setEducationLevel] = useState('');
  const [fieldOfStudy, setFieldOfStudy] = useState('');
  const [institution, setInstitution] = useState('');
  const [graduationYear, setGraduationYear] = useState('');

  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [yearsExperience, setYearsExperience] = useState('');
  const [teachesInEnglish, setTeachesInEnglish] = useState<boolean | null>(null);
  const [gradeLevels, setGradeLevels] = useState<string[]>([]);

  const [cvFile, setCvFile] = useState<File | null>(null);
  const [degreeFile, setDegreeFile] = useState<File | null>(null);
  const cvRef = useRef<HTMLInputElement>(null);
  const degreeRef = useRef<HTMLInputElement>(null);

  // Language Teacher states
  const [isLanguageTeacher, setIsLanguageTeacher] = useState<boolean | null>(null);
  const [languagesTaught, setLanguagesTaught] = useState<string[]>([]);
  const [otherLanguage, setOtherLanguage] = useState('');
  const [languageCertFile, setLanguageCertFile] = useState<File | null>(null);
  const langCertRef = useRef<HTMLInputElement>(null);

  const [bio, setBio] = useState('');
  const [howHeard, setHowHeard] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  /* ── Helpers ── */
  const toggleSubject = (s: string) =>
    setSelectedSubjects(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const toggleGrade = (g: string) =>
    setGradeLevels(prev => prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]);

  const toggleLanguage = (lang: string) =>
    setLanguagesTaught(prev => prev.includes(lang) ? prev.filter(x => x !== lang) : [...prev, lang]);

  const handleLangCertUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setErrors(p => ({ ...p, langCert: 'File must be under 5MB' })); return; }
    setLanguageCertFile(file);
    setErrors(p => ({ ...p, langCert: '' }));
  };

  const handleCvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setErrors(p => ({ ...p, cv: 'File must be under 5MB' })); return; }
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(file.type)) { setErrors(p => ({ ...p, cv: 'Only PDF or Word documents accepted' })); return; }
    setCvFile(file);
    setErrors(p => ({ ...p, cv: '' }));
  };

  const handleDegreeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setErrors(p => ({ ...p, degree: 'File must be under 5MB' })); return; }
    setDegreeFile(file);
    setErrors(p => ({ ...p, degree: '' }));
  };

  const validate = (): Record<string, string> => {
    const e: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) e.fullName = 'Full name must be at least 2 characters';
    const phoneErr = validatePhone(phone);
    if (phoneErr) e.phone = phoneErr;
    const emailErr = validateEmail(email);
    if (emailErr) e.email = emailErr;
    if (!city.trim()) e.city = 'Please enter your city';
    if (!educationLevel) e.educationLevel = 'Please select your education level';
    if (!fieldOfStudy.trim()) e.fieldOfStudy = 'Field of study is required';
    if (!institution.trim()) e.institution = 'Institution name is required';
    const yr = parseInt(graduationYear, 10);
    if (!graduationYear || !/^\d{4}$/.test(graduationYear) || yr < 1970 || yr > new Date().getFullYear())
      e.graduationYear = 'Enter a valid graduation year (e.g. 2019)';
    
    // Subjects are optional if they are applying as a Language Teacher
    if (!isLanguageTeacher && selectedSubjects.length === 0) {
      e.subjects = 'Select at least one subject';
    }
    
    if (isLanguageTeacher === null) {
      e.isLanguageTeacher = 'Please select whether you are applying as a language teacher';
    } else if (isLanguageTeacher) {
      if (languagesTaught.length === 0) {
        e.languagesTaught = 'Select at least one language you teach';
      }
      if (languagesTaught.includes('Other') && !otherLanguage.trim()) {
        e.otherLanguage = 'Please specify other language(s)';
      }
      if (!languageCertFile) {
        e.languageCert = 'Proof of language certificate is required';
      }
    }

    if (!yearsExperience) e.yearsExperience = 'Please select years of experience';
    if (teachesInEnglish === null) e.teachesInEnglish = 'Please select Yes or No';
    if (gradeLevels.length === 0) e.gradeLevels = 'Select at least one grade level';
    if (!cvFile) e.cv = 'CV / Resume is required';
    if (bio.length < 50) e.bio = `Bio must be at least 50 characters (${bio.length}/50)`;
    if (bio.length > 500) e.bio = 'Bio must be under 500 characters';
    if (!howHeard) e.howHeard = 'Please tell us how you heard about us';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.values(errs).some(v => v)) {
      document.querySelector('[data-has-error="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => { setIsSubmitting(false); setSubmitted(true); }, 1800);
  };

  /* ── Shared styles ── */
  const base: React.CSSProperties = {
    width: '100%', padding: '12px 16px', borderRadius: '14px',
    border: '2px solid #E2E8F0', background: '#FFFFFF',
    fontSize: '0.95rem', color: '#0F172A', fontFamily: 'inherit',
    outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s',
  };
  const inp = (key: string): React.CSSProperties =>
    errors[key] ? { ...base, border: '2px solid #EF4444' } : base;

  const labelStyle: React.CSSProperties = {
    fontWeight: 700, fontSize: '0.82rem', color: '#374151', marginBottom: '6px',
    display: 'block', textTransform: 'uppercase', letterSpacing: '0.04em',
  };

  const ErrMsg = ({ k }: { k: string }) => errors[k] ? (
    <div data-has-error="true" style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
      <AlertCircle size={12} /> {errors[k]}
    </div>
  ) : null;

  const selectStyle = (key: string): React.CSSProperties => ({
    ...inp(key),
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24'%3E%3Cpath fill='%2364748B' d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
    paddingRight: '36px',
    cursor: 'pointer',
  });

  /* ─────────────── SUCCESS SCREEN ─────────────── */
  if (submitted) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 50%, #F0FDFA 100%)',
        padding: '40px 20px',
      }}>
        <div style={{ textAlign: 'center', maxWidth: '580px' }}>
          <div style={{
            width: '100px', height: '100px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #059669, #0D9488)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 28px', boxShadow: '0 20px 50px rgba(5,150,105,0.3)',
          }}>
            <CheckCircle2 size={56} color="#FFFFFF" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.6rem', fontWeight: 900, color: '#0F172A', marginBottom: '16px' }}>
            Application Received! 🎉
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.75, marginBottom: '10px' }}>
            Thank you, <strong>{fullName}</strong>. Your tutor application has been submitted to Yeneta Learning.
          </p>
          <p style={{ fontSize: '1rem', color: '#64748B', lineHeight: 1.75, marginBottom: '32px' }}>
            If you are selected for an interview, our team will contact you at{' '}
            <strong style={{ color: '#0D9488' }}>+251 {phone}</strong> by phone within{' '}
            <strong>3–7 business days</strong>.
          </p>
          <div style={{
            background: '#FEF3C7', border: '2px solid #FDE68A', borderRadius: '20px',
            padding: '22px 26px', marginBottom: '32px', textAlign: 'left',
          }}>
            <div style={{ fontWeight: 900, color: '#92400E', marginBottom: '10px', fontSize: '0.95rem' }}>
              📋 What happens next?
            </div>
            <ul style={{ color: '#78350F', fontSize: '0.9rem', lineHeight: 2, paddingLeft: '18px', margin: 0 }}>
              <li>Our admin team reviews your application &amp; CV</li>
              <li>If selected, you'll receive a <strong>phone call</strong> for an interview</li>
              <li>After hiring, Admin creates your login credentials</li>
              <li>You can <strong>change your password</strong> after your first login</li>
            </ul>
          </div>
          <button onClick={onBackToHome} style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '16px 36px', borderRadius: '9999px',
            background: 'linear-gradient(135deg, #059669, #0D9488)',
            color: '#FFFFFF', fontWeight: 900, fontSize: '1.05rem',
            border: 'none', cursor: 'pointer',
            boxShadow: '0 10px 30px rgba(5,150,105,0.3)',
          }}>
            Back to Home <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  /* ─────────────── FORM PAGE ─────────────── */
  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', paddingBottom: '80px' }}>

      {/* ── Beautiful Matching Header ── */}
      <div style={{
        background: 'linear-gradient(135deg, #F0FDF4 0%, #FFFBEB 100%)',
        padding: '48px 24px 80px', position: 'relative', overflow: 'hidden',
        borderBottom: '2px solid #E2E8F0',
      }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '320px', height: '320px', borderRadius: '50%', background: 'rgba(13,148,136,0.12)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(217,119,6,0.12)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '780px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <button onClick={onBackToHome} style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            padding: '8px 18px', borderRadius: '9999px', color: '#475569',
            fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', marginBottom: '28px',
            boxShadow: 'var(--shadow-sm)', transition: 'all 0.2s',
          }}>
            <ArrowLeft size={14} /> Back to Home
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
            <div style={{
              width: '52px', height: '52px', borderRadius: '16px',
              background: 'linear-gradient(135deg, #059669 0%, #D97706 50%, #DC2626 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.7rem', fontWeight: 900, color: '#FFFFFF',
            }}>የ</div>
            <span style={{ color: '#0D9488', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.07em' }}>YENETA LEARNING</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.8rem', fontWeight: 900, color: '#0F172A', marginBottom: '10px', lineHeight: 1.1 }}>
            Become a Tutor
          </h1>
          <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.65, maxWidth: '560px', fontWeight: 500 }}>
            Join Ethiopia's premier 1-on-1 online tutoring platform. Our team will review your application 
            and <strong style={{ color: '#059669' }}>call you if selected for an interview</strong>.
          </p>
        </div>
      </div>

      {/* ── Form Card ── */}
      <div style={{ maxWidth: '780px', margin: '-32px auto 0', padding: '0 24px', position: 'relative', zIndex: 2 }}>
        <form onSubmit={handleSubmit} noValidate>
          <div style={{
            background: '#FFFFFF', borderRadius: '28px',
            boxShadow: '0 24px 64px rgba(15,23,42,0.1)',
            border: '2px solid #F1F5F9', overflow: 'hidden',
          }}>

            {/* ── SECTION 1: PERSONAL INFO ── */}
            <SectionHeader icon="👤" title="Personal Information" />
            <div style={{ padding: '28px 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Full Name *</label>
                <input style={inp('fullName')} placeholder="e.g. Tigist Haile"
                  value={fullName} onChange={e => setFullName(e.target.value)}
                  onBlur={() => setErrors(p => ({ ...p, fullName: !fullName.trim() || fullName.trim().length < 2 ? 'Full name must be at least 2 characters' : '' }))}
                />
                <ErrMsg k="fullName" />
              </div>

              <div>
                <label style={labelStyle}>Phone Number *</label>
                <div style={{ display: 'flex' }}>
                  <div style={{
                    padding: '12px 14px', background: '#F1F5F9',
                    border: `2px solid ${errors.phone ? '#EF4444' : '#E2E8F0'}`, borderRight: 'none',
                    borderRadius: '14px 0 0 14px', fontWeight: 800, color: '#374151',
                    fontSize: '0.95rem', whiteSpace: 'nowrap',
                  }}>+251</div>
                  <input style={{ ...inp('phone'), borderRadius: '0 14px 14px 0', borderLeft: 'none' }}
                    placeholder="9XXXXXXXX" maxLength={9}
                    value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                    onBlur={() => setErrors(p => ({ ...p, phone: validatePhone(phone) }))}
                  />
                </div>
                <ErrMsg k="phone" />
              </div>

              <div>
                <label style={labelStyle}>Email Address *</label>
                <input style={inp('email')} type="email" placeholder="you@example.com"
                  value={email} onChange={e => setEmail(e.target.value)}
                  onBlur={() => setErrors(p => ({ ...p, email: validateEmail(email) }))}
                />
                <ErrMsg k="email" />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>City / Location in Ethiopia *</label>
                <input style={inp('city')} placeholder="e.g. Addis Ababa, Bahir Dar, Hawassa…"
                  value={city} onChange={e => setCity(e.target.value)}
                  onBlur={() => setErrors(p => ({ ...p, city: city.trim() ? '' : 'Please enter your city' }))}
                />
                <ErrMsg k="city" />
              </div>
            </div>

            {/* ── SECTION 2: EDUCATION ── */}
            <SectionHeader icon="🎓" title="Education Background" />
            <div style={{ padding: '28px 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={labelStyle}>Highest Education Level *</label>
                <select style={selectStyle('educationLevel')} value={educationLevel}
                  onChange={e => { setEducationLevel(e.target.value); setErrors(p => ({ ...p, educationLevel: '' })); }}>
                  <option value="">Select level…</option>
                  {EDUCATION_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                <ErrMsg k="educationLevel" />
              </div>

              <div>
                <label style={labelStyle}>Graduation Year *</label>
                <input style={inp('graduationYear')} placeholder="e.g. 2019" maxLength={4}
                  value={graduationYear} onChange={e => setGraduationYear(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  onBlur={() => {
                    const yr = parseInt(graduationYear, 10);
                    setErrors(p => ({ ...p, graduationYear: (!graduationYear || !/^\d{4}$/.test(graduationYear) || yr < 1970 || yr > new Date().getFullYear()) ? 'Enter a valid graduation year (e.g. 2019)' : '' }));
                  }}
                />
                <ErrMsg k="graduationYear" />
              </div>

              <div>
                <label style={labelStyle}>Field of Study / Major *</label>
                <input style={inp('fieldOfStudy')} placeholder="e.g. Mathematics, Physics, English…"
                  value={fieldOfStudy} onChange={e => setFieldOfStudy(e.target.value)}
                  onBlur={() => setErrors(p => ({ ...p, fieldOfStudy: fieldOfStudy.trim() ? '' : 'Field of study is required' }))}
                />
                <ErrMsg k="fieldOfStudy" />
              </div>

              <div>
                <label style={labelStyle}>University / Institution *</label>
                <input style={inp('institution')} placeholder="e.g. Addis Ababa University"
                  value={institution} onChange={e => setInstitution(e.target.value)}
                  onBlur={() => setErrors(p => ({ ...p, institution: institution.trim() ? '' : 'Institution name is required' }))}
                />
                <ErrMsg k="institution" />
              </div>
            </div>

            {/* ── SECTION 3: TEACHING ── */}
            <SectionHeader icon="📚" title="Teaching Expertise" />
            <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
              
              {/* Language Teacher Check */}
              <div>
                <label style={labelStyle}>Are you applying as a Language Teacher? *</label>
                <div style={{ display: 'flex', gap: '10px', marginTop: '6px', marginBottom: '14px' }}>
                  {([true, false] as const).map(v => (
                    <button key={String(v)} type="button"
                      onClick={() => { 
                        setIsLanguageTeacher(v); 
                        setErrors(p => ({ ...p, isLanguageTeacher: '' })); 
                        if (!v) {
                          setLanguagesTaught([]);
                          setOtherLanguage('');
                          setLanguageCertFile(null);
                        }
                      }}
                      style={{
                        flex: 1, padding: '12px', borderRadius: '14px', fontWeight: 800,
                        cursor: 'pointer', fontSize: '0.95rem', transition: 'all 0.15s',
                        border: isLanguageTeacher === v ? '2px solid #0D9488' : '2px solid #E2E8F0',
                        background: isLanguageTeacher === v ? '#CCFBF1' : '#F8FAFC',
                        color: isLanguageTeacher === v ? '#0F766E' : '#475569',
                      }}>
                      {v ? '✓ Yes, I teach languages' : '✗ No, I teach academic subjects'}
                    </button>
                  ))}
                </div>
                <ErrMsg k="isLanguageTeacher" />

                {/* Friendly Tip Box */}
                <div style={{
                  background: '#F0FDF4', border: '1.5px solid #DCFCE7', borderRadius: '16px',
                  padding: '14px 18px', fontSize: '0.88rem', color: '#166534', lineHeight: 1.5,
                  marginTop: '10px'
                }}>
                  💡 <strong>Language Teacher Info:</strong> Native speakers and certified language tutors are highly welcome! 
                  You <strong>do not</strong> necessarily have to teach school curriculum subjects (like Mathematics or Physics) to apply.
                </div>
              </div>

              {/* Conditional Language Selection Fields */}
              {isLanguageTeacher && (
                <div style={{ background: '#F8FAFC', padding: '20px', borderRadius: '20px', border: '1.5px solid #F1F5F9' }}>
                  <label style={labelStyle}>Which language(s) do you teach? * <span style={{ fontWeight: 500, textTransform: 'none' }}>(select all that apply)</span></label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px', marginBottom: '14px' }}>
                    {LANGUAGES_LIST.map(lang => {
                      const active = languagesTaught.includes(lang);
                      return (
                        <button key={lang} type="button"
                          onClick={() => { toggleLanguage(lang); setErrors(p => ({ ...p, languagesTaught: '' })); }}
                          style={{
                            padding: '8px 16px', borderRadius: '9999px', cursor: 'pointer',
                            fontWeight: 700, fontSize: '0.85rem', transition: 'all 0.15s',
                            border: active ? '2px solid #0D9488' : '2px solid #E2E8F0',
                            background: active ? '#CCFBF1' : '#FFFFFF',
                            color: active ? '#0F766E' : '#475569',
                          }}>
                          {active ? '✓ ' : '+ '}{lang}
                        </button>
                      );
                    })}
                  </div>
                  <ErrMsg k="languagesTaught" />

                  {/* Specify Other Language */}
                  {languagesTaught.includes('Other') && (
                    <div style={{ marginTop: '14px', marginBottom: '14px' }}>
                      <label style={labelStyle}>Specify other language(s) *</label>
                      <input style={inp('otherLanguage')} placeholder="e.g. Oromiffa, Somali, Italian..."
                        value={otherLanguage} onChange={e => setOtherLanguage(e.target.value)}
                        onBlur={() => setErrors(p => ({ ...p, otherLanguage: otherLanguage.trim() ? '' : 'Please specify other languages' }))}
                      />
                      <ErrMsg k="otherLanguage" />
                    </div>
                  )}

                  {/* Language Certificate Upload */}
                  <div style={{ marginTop: '16px' }}>
                    <label style={labelStyle}>Proof of Language Certificate * <span style={{ fontWeight: 500, textTransform: 'none', color: '#64748B' }}>(PDF or Image, max 5MB)</span></label>
                    <input ref={langCertRef} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleLangCertUpload} style={{ display: 'none' }} />
                    <div onClick={() => langCertRef.current?.click()} style={{
                      border: `2px dashed ${errors.langCert ? '#EF4444' : languageCertFile ? '#059669' : '#CBD5E1'}`,
                      borderRadius: '18px', padding: '20px', textAlign: 'center', cursor: 'pointer',
                      background: languageCertFile ? '#F0FDF4' : '#FFFFFF', transition: 'all 0.2s',
                    }}>
                      {languageCertFile ? (
                        <div style={{ color: '#059669', fontWeight: 700 }}>
                          <CheckCircle2 size={24} style={{ margin: '0 auto 6px', display: 'block' }} />
                          <div style={{ fontSize: '0.9rem' }}>{languageCertFile.name}</div>
                          <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '4px' }}>{(languageCertFile.size / 1024).toFixed(0)} KB · Click to replace</div>
                        </div>
                      ) : (
                        <div>
                          <Upload size={24} style={{ margin: '0 auto 8px', display: 'block', color: '#94A3B8' }} />
                          <div style={{ fontWeight: 700, color: '#374151', fontSize: '0.9rem' }}>Click to upload proof of language certificate</div>
                        </div>
                      )}
                    </div>
                    <ErrMsg k="langCert" />
                  </div>
                </div>
              )}

              <div>
                <label style={labelStyle}>
                  School Subjects You Can Teach {isLanguageTeacher ? '(Optional)' : '*'} 
                  <span style={{ fontWeight: 500, textTransform: 'none' }}> (select all that apply)</span>
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
                  {ETHIOPIAN_SUBJECTS.map(s => {
                    const active = selectedSubjects.includes(s);
                    return (
                      <button key={s} type="button"
                        onClick={() => { toggleSubject(s); setErrors(p => ({ ...p, subjects: '' })); }}
                        style={{
                          padding: '8px 16px', borderRadius: '9999px', cursor: 'pointer',
                          fontWeight: 700, fontSize: '0.85rem', transition: 'all 0.15s',
                          border: active ? '2px solid #0D9488' : '2px solid #E2E8F0',
                          background: active ? '#CCFBF1' : '#F8FAFC',
                          color: active ? '#0F766E' : '#475569',
                        }}>
                        {active ? '✓ ' : '+ '}{s}
                      </button>
                    );
                  })}
                </div>
                <ErrMsg k="subjects" />
              </div>

              <div>
                <label style={labelStyle}>Grade Levels You Can Teach * <span style={{ fontWeight: 500, textTransform: 'none' }}>(select all that apply)</span></label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
                  {GRADE_LEVELS.map(g => {
                    const active = gradeLevels.includes(g);
                    return (
                      <button key={g} type="button"
                        onClick={() => { toggleGrade(g); setErrors(p => ({ ...p, gradeLevels: '' })); }}
                        style={{
                          padding: '8px 16px', borderRadius: '9999px', cursor: 'pointer',
                          fontWeight: 700, fontSize: '0.85rem', transition: 'all 0.15s',
                          border: active ? '2px solid #7C3AED' : '2px solid #E2E8F0',
                          background: active ? '#EDE9FE' : '#F8FAFC',
                          color: active ? '#6B21A8' : '#475569',
                        }}>
                        {active ? '✓ ' : '+ '}{g}
                      </button>
                    );
                  })}
                </div>
                <ErrMsg k="gradeLevels" />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={labelStyle}>Years of Teaching Experience *</label>
                  <select style={selectStyle('yearsExperience')} value={yearsExperience}
                    onChange={e => { setYearsExperience(e.target.value); setErrors(p => ({ ...p, yearsExperience: '' })); }}>
                    <option value="">Select…</option>
                    <option value="0">No formal experience yet</option>
                    <option value="1">Less than 1 year</option>
                    <option value="2">1–2 years</option>
                    <option value="3">3–5 years</option>
                    <option value="4">6–10 years</option>
                    <option value="5">10+ years</option>
                  </select>
                  <ErrMsg k="yearsExperience" />
                </div>

                <div>
                  <label style={labelStyle}>Can teach in English? *</label>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '2px' }}>
                    {([true, false] as const).map(v => (
                      <button key={String(v)} type="button"
                        onClick={() => { setTeachesInEnglish(v); setErrors(p => ({ ...p, teachesInEnglish: '' })); }}
                        style={{
                          flex: 1, padding: '12px', borderRadius: '14px', fontWeight: 800,
                          cursor: 'pointer', fontSize: '0.95rem', transition: 'all 0.15s',
                          border: teachesInEnglish === v ? '2px solid #059669' : '2px solid #E2E8F0',
                          background: teachesInEnglish === v ? '#DCFCE7' : '#F8FAFC',
                          color: teachesInEnglish === v ? '#15803D' : '#475569',
                        }}>
                        {v ? '✓ Yes' : '✗ No'}
                      </button>
                    ))}
                  </div>
                  <ErrMsg k="teachesInEnglish" />
                </div>
              </div>
            </div>

            {/* ── SECTION 4: DOCUMENTS ── */}
            <SectionHeader icon="📎" title="Documents" />
            <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={labelStyle}>CV / Resume * <span style={{ fontWeight: 500, textTransform: 'none', color: '#64748B' }}>(PDF or Word, max 5MB)</span></label>
                <input ref={cvRef} type="file" accept=".pdf,.doc,.docx" onChange={handleCvUpload} style={{ display: 'none' }} />
                <div onClick={() => cvRef.current?.click()} style={{
                  border: `2px dashed ${errors.cv ? '#EF4444' : cvFile ? '#059669' : '#CBD5E1'}`,
                  borderRadius: '18px', padding: '28px', textAlign: 'center', cursor: 'pointer',
                  background: cvFile ? '#F0FDF4' : '#F8FAFC', transition: 'all 0.2s',
                }}>
                  {cvFile ? (
                    <div style={{ color: '#059669', fontWeight: 700 }}>
                      <CheckCircle2 size={32} style={{ margin: '0 auto 10px', display: 'block' }} />
                      <div style={{ fontSize: '0.95rem' }}>{cvFile.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '4px' }}>{(cvFile.size / 1024).toFixed(0)} KB · Click to replace</div>
                    </div>
                  ) : (
                    <div>
                      <Upload size={32} style={{ margin: '0 auto 10px', display: 'block', color: '#94A3B8' }} />
                      <div style={{ fontWeight: 700, color: '#374151', fontSize: '0.95rem' }}>Click to upload your CV / Resume</div>
                      <div style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '6px' }}>PDF or Word (.doc, .docx) · Max 5MB</div>
                    </div>
                  )}
                </div>
                <ErrMsg k="cv" />
              </div>

              <div>
                <label style={labelStyle}>University Degree / Certificate <span style={{ fontWeight: 500, textTransform: 'none', color: '#64748B' }}>(Optional)</span></label>
                <input ref={degreeRef} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleDegreeUpload} style={{ display: 'none' }} />
                <div onClick={() => degreeRef.current?.click()} style={{
                  border: `2px dashed ${errors.degree ? '#EF4444' : degreeFile ? '#059669' : '#CBD5E1'}`,
                  borderRadius: '18px', padding: '20px', textAlign: 'center', cursor: 'pointer',
                  background: degreeFile ? '#F0FDF4' : '#F8FAFC', transition: 'all 0.2s',
                }}>
                  {degreeFile ? (
                    <div style={{ color: '#059669', fontWeight: 700 }}>
                      <CheckCircle2 size={24} style={{ margin: '0 auto 6px', display: 'block' }} />
                      <div style={{ fontSize: '0.9rem' }}>{degreeFile.name}</div>
                    </div>
                  ) : (
                    <div style={{ color: '#64748B', fontSize: '0.9rem' }}>
                      <Upload size={24} style={{ margin: '0 auto 8px', display: 'block', color: '#94A3B8' }} />
                      <div style={{ fontWeight: 700, color: '#374151' }}>Upload degree certificate (optional)</div>
                    </div>
                  )}
                </div>
                <ErrMsg k="degree" />
              </div>
            </div>

            {/* ── SECTION 5: ADDITIONAL ── */}
            <SectionHeader icon="✍️" title="Additional Information" />
            <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label style={{ ...labelStyle, marginBottom: 0 }}>Brief Introduction / Bio *</label>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: bio.length > 500 ? '#EF4444' : bio.length >= 50 ? '#059669' : '#94A3B8' }}>
                    {bio.length} / 500
                  </span>
                </div>
                <textarea
                  style={{ ...inp('bio'), resize: 'vertical', minHeight: '130px', lineHeight: 1.65 } as React.CSSProperties}
                  placeholder="Tell us about your teaching style, academic background, and why you'd like to join Yeneta Learning… (minimum 50 characters)"
                  value={bio}
                  onChange={e => { setBio(e.target.value); if (errors.bio && e.target.value.length >= 50 && e.target.value.length <= 500) setErrors(p => ({ ...p, bio: '' })); }}
                  onBlur={() => {
                    if (bio.length < 50) setErrors(p => ({ ...p, bio: `Bio must be at least 50 characters (${bio.length}/50)` }));
                    else if (bio.length > 500) setErrors(p => ({ ...p, bio: 'Bio must be under 500 characters' }));
                    else setErrors(p => ({ ...p, bio: '' }));
                  }}
                />
                <ErrMsg k="bio" />
              </div>

              <div>
                <label style={labelStyle}>How did you hear about Yeneta Learning? *</label>
                <select style={selectStyle('howHeard')} value={howHeard}
                  onChange={e => { setHowHeard(e.target.value); setErrors(p => ({ ...p, howHeard: '' })); }}>
                  <option value="">Select an option…</option>
                  {HOW_DID_YOU_HEAR.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
                <ErrMsg k="howHeard" />
              </div>
            </div>

            {/* ── SUBMIT ── */}
            <div style={{ padding: '24px 32px 36px', borderTop: '2px solid #F1F5F9' }}>
              {Object.values(errors).some(v => v) && (
                <div style={{
                  background: '#FEF2F2', border: '2px solid #FECACA', borderRadius: '14px',
                  padding: '12px 18px', marginBottom: '18px', color: '#DC2626',
                  fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '10px',
                }}>
                  <AlertCircle size={18} /> Please fix the highlighted errors above before submitting.
                </div>
              )}
              <button type="submit" disabled={isSubmitting} style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '10px', padding: '18px', borderRadius: '9999px',
                background: isSubmitting ? '#94A3B8' : 'linear-gradient(135deg, #059669 0%, #0D9488 100%)',
                color: '#FFFFFF', fontWeight: 900, fontSize: '1.1rem',
                border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer',
                boxShadow: isSubmitting ? 'none' : '0 10px 30px rgba(5,150,105,0.3)',
                transition: 'all 0.2s',
              }}>
                {isSubmitting ? '⏳ Submitting Application…' : <><span>Submit Application</span> <ArrowRight size={20} /></>}
              </button>
              <p style={{ textAlign: 'center', color: '#94A3B8', fontSize: '0.82rem', marginTop: '14px', lineHeight: 1.5 }}>
                By submitting, you agree that Yeneta Learning may contact you via phone for interview purposes.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
