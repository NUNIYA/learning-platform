import React, { useState } from 'react';
import type { StudentProfile } from '../types';
import { User, Calendar, CheckCircle2, Clock, FileText, AlertCircle, RefreshCw, CreditCard, ChevronRight } from 'lucide-react';

interface Props {
  onLaunchClassroom: () => void;
}

export const ParentDashboard: React.FC<Props> = ({ onLaunchClassroom }) => {
  const [student, setStudent] = useState<StudentProfile>({
    id: 'STU-9402',
    name: 'Samuel Abebe',
    grade: 'Grade 8',
    tutorName: 'Tr. Hana Worku',
    tutorRole: 'Grade 7-8 Multi-Subject Specialist (Math, English, ICT)',
    subjects: ['Mathematics', 'English', 'Science', 'ICT'],
    initialScore: 54,
    currentScore: 78,
    attendanceRate: 98,
    punctualityRate: 96,
    homeworkRate: 92,
    parentSatisfaction: 4.9,
    monthlyFee: 7200,
    paymentStatus: 'PAID',
    nextSessionTime: 'Today at 5:00 PM'
  });

  const [showReplacementModal, setShowReplacementModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);
  const [replacementReason, setReplacementReason] = useState('');
  const [replacementDone, setReplacementDone] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Banner Header */}
      <div className="glass-card" style={{
        padding: '32px',
        background: 'linear-gradient(135deg, #CCFBF1 0%, #FFFFFF 100%)',
        border: '2px solid #99F6E4',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <span className="amharic-tag">የወላጅ መቆጣጠሪያ ሰሌዳ</span>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginTop: '4px', color: '#0F172A' }}>
            Welcome back, Mr. Abebe Kebede!
          </h1>
          <p style={{ color: '#475569', marginTop: '4px', fontSize: '1.05rem' }}>
            Managing <strong>{student.name}</strong> ({student.grade}) • Dedicated Tutor: <strong>{student.tutorName}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn-gold" onClick={() => setShowPayModal(true)}>
            <CreditCard size={18} /> Pay Next Month (7,200 ETB)
          </button>
          <button className="btn-primary" onClick={onLaunchClassroom}>
            Enter Virtual Classroom <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Live Session Alert Banner */}
      <div className="glass-card" style={{
        padding: '20px 28px',
        borderColor: '#0D9488',
        background: '#E6FFFA',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: 'var(--ethio-green)',
            boxShadow: '0 0 10px var(--ethio-green)'
          }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>Next Scheduled Tutoring Session: {student.nextSessionTime}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Tutor: 🟢 Present & Ready • Room ID: yeneta-room-samuel-88
            </div>
          </div>
        </div>

        <button className="btn-glass" onClick={onLaunchClassroom} style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
          Join Classroom
        </button>
      </div>

      {/* Main Metrics Dashboard Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>ACADEMIC PROGRESS</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--ethio-emerald)', margin: '8px 0' }}>
            +{student.currentScore - student.initialScore}%
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Initial: <strong>{student.initialScore}%</strong> ➔ Current: <strong>{student.currentScore}%</strong>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>TUTOR ATTENDANCE RATE</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--ethio-green)', margin: '8px 0' }}>
            {student.attendanceRate}%
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Completed Sessions: <strong>23 / 24</strong>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>PUNCTUALITY RATE</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--ethio-gold)', margin: '8px 0' }}>
            {student.punctualityRate}%
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Arrived on time for 22 sessions
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>PARENT RATING</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FFD700', margin: '8px 0' }}>
            ★ {student.parentSatisfaction} / 5.0
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Very Satisfied with Tr. Hana
          </div>
        </div>
      </div>

      {/* Two Column Section: Dedicated Tutor & Progress Report */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Left Column: Dedicated Tutor Card */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Dedicated Assigned Tutor</h3>
            <span className="badge badge-emerald">Verified Active</span>
          </div>

          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00E5FF, #008B99)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem',
              fontWeight: 800,
              color: '#051419'
            }}>
              HW
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{student.tutorName}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{student.tutorRole}</p>
              <div style={{ fontSize: '0.8rem', color: 'var(--ethio-gold)', marginTop: '2px' }}>
                Senior Level Tutor • 99.2% Platform Rating
              </div>
            </div>
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.6 }}>
            Tr. Hana specializes in multi-subject coaching for Grade 7-8 students, preparing Samuel for both school exams and junior national standards.
          </p>

          <div style={{
            background: 'rgba(9, 23, 27, 0.6)',
            border: '1px solid var(--glass-border)',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '20px'
          }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--ethio-emerald)', marginBottom: '6px' }}>
              Tutor Note from Last Class:
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontStyle: 'italic' }}>
              "Samuel did exceptionally well on quadratic factoring today! We will focus on Word Problems in Science on Thursday."
            </p>
          </div>

          <button 
            className="btn-glass" 
            style={{ width: '100%', justifyContent: 'center', color: 'var(--ethio-crimson)', borderColor: 'rgba(255, 77, 77, 0.3)' }}
            onClick={() => setShowReplacementModal(true)}>
            <RefreshCw size={16} /> Request Tutor Replacement
          </button>
        </div>

        {/* Right Column: Monthly Progress Report & Invoices */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
            Monthly Managed Learning Report
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 16px',
              background: 'rgba(9, 23, 27, 0.5)',
              borderRadius: '10px',
              border: '1px solid var(--glass-border)'
            }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>August 2026 Monthly Progress Report</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>24 Tutoring Hours Completed • Score +24%</div>
              </div>
              <button className="btn-glass" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                <FileText size={14} /> PDF
              </button>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 16px',
              background: 'rgba(9, 23, 27, 0.5)',
              borderRadius: '10px',
              border: '1px solid var(--glass-border)'
            }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>July 2026 Progress Report</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>24 Hours Completed • Score +18%</div>
              </div>
              <button className="btn-glass" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                <FileText size={14} /> PDF
              </button>
            </div>
          </div>

          <h4 style={{ fontSize: '1rem', fontWeight: 700, marginTop: '24px', marginBottom: '12px' }}>
            Tutoring Package Billing Status
          </h4>

          <div style={{
            padding: '16px',
            background: 'rgba(0, 230, 118, 0.05)',
            border: '1px solid rgba(0, 230, 118, 0.2)',
            borderRadius: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>August 2026 Tutoring Invoice</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>24 Hours × 300 ETB/hr = 7,200 ETB</div>
            </div>
            <span className="badge badge-green">PAID via Telebirr</span>
          </div>
        </div>
      </div>

      {/* TUTOR REPLACEMENT MODAL */}
      {showReplacementModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(5, 15, 20, 0.85)',
          backdropFilter: 'blur(12px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="glass-card" style={{ maxWidth: '500px', width: '100%', padding: '28px' }}>
            {!replacementDone ? (
              <>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Request Tutor Replacement</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '6px' }}>
                  You don't need to search or negotiate! Yeneta Learning will automatically assign a new qualified tutor within 24 hours.
                </p>

                <div className="input-group" style={{ marginTop: '16px' }}>
                  <label className="input-label">Reason for Replacement Request</label>
                  <textarea 
                    className="glass-textarea" 
                    rows={4}
                    value={replacementReason}
                    onChange={(e) => setReplacementReason(e.target.value)}
                    placeholder="e.g. Schedule conflict, desire different teaching style, or specialized need..."
                  />
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  <button className="btn-glass" onClick={() => setShowReplacementModal(false)}>Cancel</button>
                  <button 
                    className="btn-primary" 
                    style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => {
                      setReplacementDone(true);
                      setTimeout(() => {
                        setStudent({ ...student, tutorName: 'Tr. Henok Tadesse (Assigned Replacement)' });
                      }, 2000);
                    }}>
                    Submit Request to Yeneta Admin
                  </button>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <CheckCircle2 size={48} color="var(--ethio-green)" style={{ marginBottom: '12px' }} />
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Replacement Request Submitted!</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '6px' }}>
                  Our admin team is matching Samuel with a new subject specialist. You will receive an alert shorty.
                </p>
                <button className="btn-primary" style={{ marginTop: '20px' }} onClick={() => {
                  setShowReplacementModal(false);
                  setReplacementDone(false);
                }}>
                  Back to Dashboard
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TELEBIRR PACKAGE RENEWAL MODAL */}
      {showPayModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(5, 15, 20, 0.85)',
          backdropFilter: 'blur(12px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="glass-card-gold" style={{ maxWidth: '480px', width: '100%', padding: '28px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Renew September Tutoring Package</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
              Student: Samuel Abebe • 24 Hours Monthly Package
            </p>

            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--ethio-gold)', margin: '16px 0' }}>
              7,200 ETB
            </div>

            <div className="input-group" style={{ textAlign: 'left' }}>
              <label className="input-label">Telebirr Account Number</label>
              <input type="text" className="glass-input" value="0911234567" readOnly />
            </div>

            <button className="btn-gold" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }} onClick={() => {
              alert("Telebirr 7,200 ETB payment authorized! Monthly invoice renewed.");
              setShowPayModal(false);
            }}>
              Pay 7,200 ETB via Telebirr USSD
            </button>

            <button className="btn-glass" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }} onClick={() => setShowPayModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
