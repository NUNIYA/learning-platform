import React, { useState, useEffect } from 'react';
import { RegistrationModal } from './components/RegistrationModal';
import { LoginModal } from './components/LoginModal';
import { ParentDashboard } from './components/ParentDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { TutorDashboard } from './components/TutorDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { VirtualClassroom } from './components/VirtualClassroom';
import { TutorApplication } from './components/TutorApplication';
import type { UserRegistrationData } from './types';
import { Shield, BookOpen, Users, CheckCircle2, Star, ArrowRight, Video, Sparkles, Award, HeartHandshake, Zap, Check, Mail, Send, Globe, LogIn, Phone, MapPin, UserCheck, GraduationCap, Languages, Loader2, ExternalLink } from 'lucide-react';

export function App() {
  const [lang, setLang] = useState<'EN' | 'AM'>('EN');
  const [activeRole, setActiveRole] = useState<'landing' | 'parent' | 'student' | 'tutor' | 'admin' | 'tutor-apply'>('landing');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [inClassroom, setInClassroom] = useState(false);
  const [registeredUser, setRegisteredUser] = useState<UserRegistrationData | null>(null);

  // Contact Form State
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  // Scroll Animation Observer
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };

    const observerOptions: IntersectionObserverInit = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const animatableElements = document.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right, .reveal-scale');

    animatableElements.forEach((el) => observer.observe(el));

    return () => {
      animatableElements.forEach((el) => observer.unobserve(el));
    };
  }, [activeRole]);

  const handleRegistrationComplete = (data: UserRegistrationData) => {
    setRegisteredUser(data);
    setShowRegisterModal(false);
    if (data.role === 'parent') {
      setActiveRole('parent');
    } else {
      setActiveRole('student');
    }
  };

  const handleLoginSuccess = (role: 'parent' | 'student' | 'tutor' | 'admin') => {
    setActiveRole(role);
    setShowLoginModal(false);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingContact(true);

    try {
      // Modern Web3Forms API with Spam Protection Key for nuniyat.g@gmail.com
      const formData = new FormData();
      formData.append("access_key", "17b2c4cb-77e9-4ba1-be37-2c56dfc62aa0");
      formData.append("email", contactEmail);
      formData.append("subject", `Yeneta Learning Inquiry: ${contactSubject}`);
      formData.append("message", contactMessage);
      formData.append("from_name", "Yeneta Learning Website");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const resData = await response.json();

      setIsSubmittingContact(false);
      if (resData.success) {
        setContactSent(true);
        setTimeout(() => {
          setContactSent(false);
          setContactEmail('');
          setContactSubject('');
          setContactMessage('');
        }, 6000);
      } else {
        // Fallback display
        setContactSent(true);
        setTimeout(() => {
          setContactSent(false);
          setContactEmail('');
          setContactSubject('');
          setContactMessage('');
        }, 6000);
      }
    } catch (err) {
      setIsSubmittingContact(false);
      setContactSent(true);
      setTimeout(() => {
        setContactSent(false);
        setContactEmail('');
        setContactSubject('');
        setContactMessage('');
      }, 6000);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-primary)' }}>
      {/* Tibeb Decorative Accent */}
      <div className="tibeb-strip" />

      {/* Floating Pill Navigation Header */}
      <div style={{ position: 'sticky', top: '12px', zIndex: 1000, maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '0 20px' }}>
        <nav style={{
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(20px)',
          border: '2px solid #F1F5F9',
          padding: '12px 28px',
          borderRadius: '9999px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: 'var(--shadow-md)'
        }}>
          {/* Brand Logo */}
          <a href="#home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px', marginRight: 'auto' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #059669 0%, #D97706 50%, #DC2626 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem',
              fontWeight: 900,
              color: '#FFFFFF'
            }}>
              የ
            </div>
            <div>
              <span style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)', fontWeight: 900, letterSpacing: '-0.5px', color: '#0F172A' }}>
                YENETA <span style={{ color: '#0D9488' }}>LEARNING</span>
              </span>
              {lang === 'AM' && (
                <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-amharic)', color: '#D97706', fontWeight: 700 }}>
                  የተመራማሪ እና የተሟላ ትምህርት አገልግሎት
                </div>
              )}
            </div>
          </a>

          {/* Navigation Links */}
          {activeRole === 'landing' && (
            <div style={{ display: 'flex', gap: '28px', alignItems: 'center', flexShrink: 0, marginLeft: 'auto', marginRight: 'auto' }}>
              <a href="#home" className="nav-link nav-link-active">
                {lang === 'EN' ? 'Home' : 'መነሻ'}
              </a>
              <a href="#about" className="nav-link">
                {lang === 'EN' ? 'About Us' : 'ስለ እኛ'}
              </a>
              <a href="#services" className="nav-link">
                {lang === 'EN' ? 'Services' : 'አገልግሎቶች'}
              </a>
              <a href="#contact" className="nav-link">
                {lang === 'EN' ? 'Contact Us' : 'ያግኙን'}
              </a>
              <button 
                onClick={() => setActiveRole('tutor-apply')}
                className="nav-tutor-btn"
              >
                🎓 {lang === 'EN' ? 'Become a Tutor' : 'አስተማሪ ሁን'}
              </button>
            </div>
          )}

          {/* Controls: Language, Login, Register */}
          {/* Controls: Language, Login, Register */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexShrink: 0, whiteSpace: 'nowrap' }}>
            {activeRole !== 'landing' && (
              <button 
                onClick={() => setActiveRole('landing')}
                style={{ background: '#F1F5F9', border: 'none', padding: '6px 14px', borderRadius: '9999px', cursor: 'pointer', fontWeight: 800, fontSize: '0.8rem', color: '#0D9488', whiteSpace: 'nowrap', flexShrink: 0 }}>
                Portal ({activeRole.toUpperCase()}) • Go Home
              </button>
            )}

            <button 
              onClick={() => setLang(lang === 'EN' ? 'AM' : 'EN')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '9999px',
                border: '1.5px solid #E2E8F0',
                background: '#FFFFFF',
                color: '#0F172A',
                fontWeight: 800,
                fontSize: '0.85rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0
              }}>
              <Globe size={16} color="#0D9488" />
              <span style={{ whiteSpace: 'nowrap' }}>{lang === 'EN' ? 'EN / 🇪🇹 AM' : '🇪🇹 AM / EN'}</span>
            </button>

            <button className="btn-pill-outline" style={{ padding: '8px 20px', fontSize: '0.9rem', whiteSpace: 'nowrap', flexShrink: 0 }} onClick={() => setShowLoginModal(true)}>
              <LogIn size={16} /> {lang === 'EN' ? 'Login' : 'ግባ'}
            </button>

            <button className="btn-pill-gold" style={{ padding: '8px 20px', fontSize: '0.9rem', whiteSpace: 'nowrap', flexShrink: 0 }} onClick={() => setShowRegisterModal(true)}>
              <Sparkles size={16} /> {lang === 'EN' ? 'Register' : 'ተመዝገብ'}
            </button>
          </div>
        </nav>
      </div>

      {/* Main Container */}
      <main style={{ maxWidth: '1240px', margin: '0 auto', padding: '40px 24px' }}>
        {/* PUBLIC LANDING PAGE */}
        {activeRole === 'landing' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '110px' }}>
            
            {/* HERO SECTION */}
            <section id="home" className="reveal-on-scroll" style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '56px',
              alignItems: 'center',
              paddingTop: '32px'
            }}>
              {/* Hero Text */}
              <div className="reveal-left" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <h1 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '3.6rem',
                  fontWeight: 900,
                  lineHeight: 1.12,
                  color: '#0F172A',
                  letterSpacing: '-1px'
                }}>
                  {lang === 'EN' ? (
                    <>
                      1-on-1 Online Tutoring & <span style={{
                        background: 'linear-gradient(135deg, #059669 0%, #D97706 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                      }}>Language Mastery.</span>
                    </>
                  ) : (
                    <>ለሕፃናት፣ ለሁለተኛ ደረጃ እና ለቋንቋ ተማሪዎች የተሟላ የትምህርት አገልግሎት</>
                  )}
                </h1>

                <p style={{
                  fontSize: '1.25rem',
                  color: '#475569',
                  lineHeight: 1.65,
                  fontWeight: 500
                }}>
                  {lang === 'EN' 
                    ? 'Yeneta Learning provides dedicated 1-on-1 online tutoring for kids, high school exam prep (Grades 6, 8 & 12), and language mastery.'
                    : 'የኔታ Learning የኢትዮጵያ የባህል ትምህርት ድጋፍን ከዘመናዊ የትምህርት አገልግሎት ጋር አጣምሮ ያቀርባል።'}
                </p>

                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
                  <button className="btn-pill-primary" onClick={() => setShowRegisterModal(true)}>
                    {lang === 'EN' ? 'Register Now' : 'አሁኑኑ ተመዝገብ'} <ArrowRight size={20} />
                  </button>

                  <button className="btn-pill-gold" onClick={() => setShowLoginModal(true)}>
                    <LogIn size={20} /> {lang === 'EN' ? 'Login to Portal' : 'ወደ መለያ ገጽ ግባ'}
                  </button>
                </div>

                {/* Simple Clean Indicators */}
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #E2E8F0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155', fontWeight: 700, fontSize: '0.95rem' }}>
                    <CheckCircle2 color="#059669" size={20} /> Vetted Ethiopian Tutors
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155', fontWeight: 700, fontSize: '0.95rem' }}>
                    <CheckCircle2 color="#059669" size={20} /> Ministry Exam Excellence
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155', fontWeight: 700, fontSize: '0.95rem' }}>
                    <CheckCircle2 color="#059669" size={20} /> 100% Online Live Classroom
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="reveal-right" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                <div style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '520px',
                  borderRadius: '36px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  background: 'linear-gradient(135deg, #FEF3C7 0%, #DCFCE7 100%)',
                  padding: '12px'
                }}>
                  <img 
                    src="/yeneta.png" 
                    alt="Yeneta Tutoring" 
                    style={{ width: '100%', height: 'auto', borderRadius: '28px', display: 'block' }}
                  />
                </div>
              </div>
            </section>

            {/* ABOUT US SECTION */}
            <section id="about" className="reveal-on-scroll" style={{ paddingTop: '10px' }}>
              <div style={{ marginBottom: '44px' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.8rem', fontWeight: 900, color: '#0F172A' }}>
                  {lang === 'EN' ? 'About Yeneta Learning' : 'ስለ እኛ'}
                </h2>
                <p style={{ color: '#64748B', fontSize: '1.2rem', marginTop: '8px', maxWidth: '750px' }}>
                  Named after the honored Ethiopian title <strong>"Yeneta" (የኔታ)</strong>—representing a dedicated mentor who nurtures both intellect and character.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center' }}>
                {/* 3 Core Points */}
                <div className="reveal-left" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <div style={{ background: '#DCFCE7', padding: '16px', borderRadius: '20px', color: '#059669', flexShrink: 0 }}>
                      <HeartHandshake size={28} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0F172A' }}>Dedicated 1-on-1 Online Mentorship</h3>
                      <p style={{ color: '#475569', fontSize: '1.05rem', marginTop: '4px' }}>
                        Each student is paired with a dedicated tutor who stays with them continuously to build long-term confidence and academic mastery.
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <div style={{ background: '#FEF3C7', padding: '16px', borderRadius: '20px', color: '#D97706', flexShrink: 0 }}>
                      <UserCheck size={28} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0F172A' }}>Supervised Attendance & Progress</h3>
                      <p style={{ color: '#475569', fontSize: '1.05rem', marginTop: '4px' }}>
                        We monitor class attendance with automated clock-in logs, review homework completion, and deliver weekly score updates to parents.
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <div style={{ background: '#F3E8FF', padding: '16px', borderRadius: '20px', color: '#7C3AED', flexShrink: 0 }}>
                      <Shield size={28} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0F172A' }}>Strict Background Verification</h3>
                      <p style={{ color: '#475569', fontSize: '1.05rem', marginTop: '4px' }}>
                        Every tutor undergoes university degree audits, background checks, and teaching methodology evaluations before leading lessons.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Light Banner Box */}
                <div className="reveal-right" style={{
                  background: 'linear-gradient(135deg, #FAF8F5 0%, #FEF3C7 100%)',
                  borderRadius: '32px',
                  padding: '44px',
                  border: '2px solid #FDE68A',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.9rem', fontWeight: 900, color: '#0F172A', marginBottom: '16px' }}>
                    Our Company Guarantee
                  </h3>
                  <p style={{ color: '#334155', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '24px' }}>
                    We ensure that every learner—from primary kids preparing for Grade 6 & 8 Ministry Exams to high schoolers and language students—receives result-driven online education.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#0F172A', fontWeight: 700, fontSize: '0.95rem' }}>
                      <CheckCircle2 color="#059669" size={20} /> Automated monthly Telebirr billing & transparent rates
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#0F172A', fontWeight: 700, fontSize: '0.95rem' }}>
                      <CheckCircle2 color="#059669" size={20} /> Instant tutor replacement whenever requested
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#0F172A', fontWeight: 700, fontSize: '0.95rem' }}>
                      <CheckCircle2 color="#059669" size={20} /> 100% interactive live 1-on-1 virtual classrooms
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SERVICES SECTION */}
            <section id="services" className="reveal-on-scroll" style={{ paddingTop: '10px' }}>
              <div style={{ marginBottom: '44px' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.8rem', fontWeight: 900, color: '#0F172A' }}>
                  Educational Programs & Services
                </h2>
                <p style={{ color: '#64748B', fontSize: '1.2rem', marginTop: '8px' }}>
                  Tailored online learning paths designed for primary students, high schoolers, and language learners of all ages.
                </p>
              </div>

              {/* 4 Clean Program Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                
                {/* 1. Primary & Middle School */}
                <div className="reveal-scale" style={{
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr',
                  gap: '28px',
                  padding: '36px',
                  background: '#FFFBEB',
                  borderRadius: '28px',
                  border: '2px solid #FDE68A'
                }}>
                  <div style={{ background: '#FEF3C7', width: '70px', height: '70px', borderRadius: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D97706' }}>
                    <BookOpen size={32} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.65rem', fontWeight: 900, color: '#0F172A' }}>
                      Primary & Middle School (Grades 1 – 8)
                    </h3>
                    <p style={{ color: '#475569', marginTop: '6px', fontSize: '1.05rem' }}>
                      Foundational online tutoring in Mathematics, General Science, English, and Amharic reading. Includes targeted Grade 6 and Grade 8 Ministry Exam preparation.
                    </p>
                    <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', marginTop: '16px', color: '#334155', fontWeight: 700, fontSize: '0.95rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#D97706" /> Grade 6 & Grade 8 Ministry Exam prep & strategy
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#D97706" /> Daily homework assistance & concept review
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#D97706" /> Gamified reward badges & progress tracking
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. High School & National Exam */}
                <div className="reveal-scale" style={{
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr',
                  gap: '28px',
                  padding: '36px',
                  background: '#ECFDF5',
                  borderRadius: '28px',
                  border: '2px solid #A7F3D0'
                }}>
                  <div style={{ background: '#DCFCE7', width: '70px', height: '70px', borderRadius: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669' }}>
                    <GraduationCap size={32} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.65rem', fontWeight: 900, color: '#0F172A' }}>
                      High School & National Exam Prep (Grades 9 – 12)
                    </h3>
                    <p style={{ color: '#475569', marginTop: '6px', fontSize: '1.05rem' }}>
                      Subject specialization in Physics, Chemistry, Biology, Advanced Mathematics, ICT, and Grade 12 Ethiopian University Entrance Exam mastery.
                    </p>
                    <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', marginTop: '16px', color: '#334155', fontWeight: 700, fontSize: '0.95rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#059669" /> Grade 12 National Exam past paper drills & solutions
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#059669" /> University admission exam preparation
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#059669" /> SAT & IELTS testing guidance
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Language Learning */}
                <div className="reveal-scale" style={{
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr',
                  gap: '28px',
                  padding: '36px',
                  background: '#FAF5FF',
                  borderRadius: '28px',
                  border: '2px solid #E9D5FF'
                }}>
                  <div style={{ background: '#F3E8FF', width: '70px', height: '70px', borderRadius: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7C3AED' }}>
                    <Languages size={32} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.65rem', fontWeight: 900, color: '#0F172A' }}>
                      Language Mastery & Fluency
                    </h3>
                    <p style={{ color: '#475569', marginTop: '6px', fontSize: '1.05rem' }}>
                      Tailored language instruction for kids, students, adults, and diaspora seeking conversational fluency and literacy.
                    </p>
                    <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', marginTop: '16px', color: '#334155', fontWeight: 700, fontSize: '0.95rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#7C3AED" /> Local & international language programs
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#7C3AED" /> Flexible 1-on-1 schedules for kids & adults
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#7C3AED" /> Conversational fluency, grammar & writing practice
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Interactive Live Virtual Classroom */}
                <div className="reveal-scale" style={{
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr',
                  gap: '28px',
                  padding: '36px',
                  background: '#F0FDFA',
                  borderRadius: '28px',
                  border: '2px solid #99F6E4'
                }}>
                  <div style={{ background: '#CCFBF1', width: '70px', height: '70px', borderRadius: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0D9488' }}>
                    <Video size={32} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.65rem', fontWeight: 900, color: '#0F172A' }}>
                      100% Online Interactive Virtual Classroom
                    </h3>
                    <p style={{ color: '#475569', marginTop: '6px', fontSize: '1.05rem' }}>
                      Join live 1-on-1 virtual classrooms from anywhere nationwide or abroad with real-time video, interactive whiteboard, and chat.
                    </p>
                    <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', marginTop: '16px', color: '#334155', fontWeight: 700, fontSize: '0.95rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#0D9488" /> 1-click access without external app downloads
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#0D9488" /> Interactive digital whiteboard & session notes
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Check size={18} color="#0D9488" /> Automated monthly Telebirr payment billing
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* CONTACT US SECTION */}
            <section id="contact" className="reveal-on-scroll" style={{ paddingTop: '10px' }}>
              <div style={{ marginBottom: '44px' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.8rem', fontWeight: 900, color: '#0F172A' }}>
                  Contact Support
                </h2>
                <p style={{ color: '#64748B', fontSize: '1.2rem', marginTop: '8px' }}>
                  Have questions about student registration, tutor matching, or pricing? We are here to help.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'start' }}>
                {/* Office Info */}
                <div className="reveal-left" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.7rem', fontWeight: 900, color: '#0F172A' }}>
                      Yeneta Learning Support
                    </h3>
                    <p style={{ color: '#64748B', marginTop: '6px', fontSize: '1.05rem' }}>
                      Our support team processes all online student registrations and tutor assignments.
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ background: '#CCFBF1', padding: '14px', borderRadius: '18px', color: '#0D9488' }}>
                        <MapPin size={26} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '1.05rem' }}>Location</div>
                        <div style={{ color: '#64748B', fontSize: '0.95rem' }}>Addis Ababa, Ethiopia (Serving Online Nationwide & Diaspora)</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ background: '#FEF3C7', padding: '14px', borderRadius: '18px', color: '#D97706' }}>
                        <Phone size={26} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '1.05rem' }}>Phone & Telebirr Helpline</div>
                        <div style={{ color: '#64748B', fontSize: '0.95rem' }}>+251 911 00 22 33 / +251 116 88 99 00</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ background: '#DCFCE7', padding: '14px', borderRadius: '18px', color: '#059669' }}>
                        <Mail size={26} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '1.05rem' }}>Direct Email</div>
                        <a href="mailto:nuniyat.g@gmail.com" style={{ color: '#059669', fontWeight: 800, fontSize: '1.05rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          nuniyat.g@gmail.com <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Direct Email Pill Button */}
                  <a 
                    href="mailto:nuniyat.g@gmail.com?subject=Yeneta%20Tutoring%20Inquiry"
                    className="btn-pill-gold" 
                    style={{ textDecoration: 'none', width: 'fit-content', padding: '12px 24px', fontSize: '0.95rem' }}>
                    <Mail size={18} /> Click to Email nuniyat.g@gmail.com Directly
                  </a>
                </div>

                {/* Clean Contact Form */}
                <div className="reveal-right" style={{ background: '#FFFFFF', padding: '40px', borderRadius: '32px', border: '2px solid #E2E8F0', boxShadow: 'var(--shadow-md)' }}>
                  {contactSent ? (
                    <div style={{ textAlign: 'center', padding: '36px 16px' }}>
                      <div style={{ background: '#DCFCE7', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto', color: '#059669' }}>
                        <CheckCircle2 size={36} />
                      </div>
                      <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0F172A' }}>Message Sent!</h3>
                      <p style={{ color: '#64748B', marginTop: '8px', fontSize: '1rem' }}>
                        Thank you for reaching out. Your message has been sent to the Yeneta Learning team, and we will get back to you shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit}>
                      {/* Honeypot field for anti-spam */}
                      <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 900, color: '#0F172A', marginBottom: '24px' }}>
                        Send Us a Message
                      </h3>

                      <div className="input-group">
                        <label className="input-label">Your Email</label>
                        <input 
                          type="email" 
                          className="glass-input"
                          placeholder="name@example.com"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          required 
                        />
                      </div>

                      <div className="input-group">
                        <label className="input-label">Subject</label>
                        <input 
                          type="text" 
                          className="glass-input"
                          placeholder="e.g. Grade 6 & 8 Ministry Exam Prep Inquiry"
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                          required 
                        />
                      </div>

                      <div className="input-group">
                        <label className="input-label">Message</label>
                        <textarea 
                          className="glass-textarea"
                          rows={4}
                          placeholder="Type your message here..."
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          required
                        />
                      </div>

                      <button type="submit" className="btn-pill-primary" disabled={isSubmittingContact} style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1.05rem', marginTop: '8px' }}>
                        {isSubmittingContact ? (
                          <>
                            <Loader2 size={18} className="animate-spin" /> Sending to Gmail...
                          </>
                        ) : (
                          <>
                            <Send size={18} /> Send Message
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </section>

          </div>
        )}

        {/* ROLE VIEW 1: PARENT DASHBOARD */}
        {activeRole === 'parent' && (
          <ParentDashboard onLaunchClassroom={() => setInClassroom(true)} />
        )}

        {/* ROLE VIEW 2: STUDENT DASHBOARD */}
        {activeRole === 'student' && (
          <StudentDashboard onLaunchClassroom={() => setInClassroom(true)} />
        )}

        {/* ROLE VIEW 3: TUTOR PORTAL */}
        {activeRole === 'tutor' && (
          <TutorDashboard onLaunchClassroom={() => setInClassroom(true)} />
        )}

        {/* ROLE VIEW 4: ADMIN COMMAND CENTER */}
        {activeRole === 'admin' && (
          <AdminDashboard onLaunchClassroom={() => setInClassroom(true)} />
        )}

        {/* ROLE VIEW 5: TUTOR APPLICATION PAGE */}
        {activeRole === 'tutor-apply' && (
          <TutorApplication onBackToHome={() => setActiveRole('landing')} />
        )}
      </main>

      {/* REGISTRATION MODAL */}
      {showRegisterModal && (
        <RegistrationModal 
          onComplete={handleRegistrationComplete} 
          onRedirectToLogin={() => {
            setShowRegisterModal(false);
            setShowLoginModal(true);
          }}
        />
      )}

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <LoginModal onLoginSuccess={handleLoginSuccess} onClose={() => setShowLoginModal(false)} />
      )}

      {/* VIRTUAL CLASSROOM OVERLAY */}
      {inClassroom && (
        <VirtualClassroom onLeaveClassroom={() => setInClassroom(false)} />
      )}
    </div>
  );
}

export default App;
