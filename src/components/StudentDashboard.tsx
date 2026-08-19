import React, { useState } from 'react';
import { BookOpen, Calendar, CheckCircle2, Clock, Award, FileText, Send, Video, Sparkles } from 'lucide-react';

interface Props {
  onLaunchClassroom: () => void;
}

export const StudentDashboard: React.FC<Props> = ({ onLaunchClassroom }) => {
  const [homeworkSubmitted, setHomeworkSubmitted] = useState(false);
  const [notes, setNotes] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Student Welcome Header */}
      <div className="glass-card-gold" style={{
        padding: '32px',
        background: 'linear-gradient(135deg, #FEF3C7 0%, #FFFFFF 100%)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        border: '2px solid #FDE68A'
      }}>
        <div>
          <span className="amharic-tag">የተማሪ መማሪያ ገጽ</span>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '4px' }}>
            Welcome, Samuel Abebe! 🎓
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            Grade 8 • Dedicated Tutor: <strong>Tr. Hana Worku</strong> (Mathematics & Science)
          </p>
        </div>

        <button className="btn-gold" style={{ padding: '14px 28px', fontSize: '1.05rem' }} onClick={onLaunchClassroom}>
          <Video size={20} /> Join Live Virtual Classroom
        </button>
      </div>

      {/* Hero Live Session Countdown */}
      <div className="glass-card-gold" style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'rgba(0, 229, 255, 0.15)',
            color: 'var(--ethio-emerald)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Clock size={28} />
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>Next Class Starts Today at 5:00 PM</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Subject: <strong>Grade 8 Mathematics — Quadratic Factoring & Equations</strong>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="badge badge-green">🟢 Tr. Hana is Online</span>
          <button className="btn-primary" onClick={onLaunchClassroom}>
            Enter Classroom
          </button>
        </div>
      </div>

      {/* Student Streaks & Achievements */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <div className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
          <Sparkles size={32} color="var(--ethio-gold)" style={{ marginBottom: '8px' }} />
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>12 Classes Streak</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Perfect Attendance This Month! 🔥</div>
        </div>

        <div className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
          <Award size={32} color="var(--ethio-emerald)" style={{ marginBottom: '8px' }} />
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>+24% Score Boost</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>From 54% to 78% in Algebra</div>
        </div>

        <div className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
          <CheckCircle2 size={32} color="var(--ethio-green)" style={{ marginBottom: '8px' }} />
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>8 Homeworks Done</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>All reviewed by Tr. Hana</div>
        </div>
      </div>

      {/* Two Column Grid: Homework Submitter & Saved Notes */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Homework Submitter */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px' }}>
            Current Assignment & Homework
          </h3>

          <div style={{
            background: 'rgba(9, 23, 27, 0.6)',
            border: '1px solid var(--glass-border)',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '16px'
          }}>
            <div style={{ fontWeight: 700, color: 'var(--ethio-gold)', fontSize: '0.95rem' }}>
              Assigned by Tr. Hana (Due Today)
            </div>
            <p style={{ fontSize: '0.9rem', marginTop: '4px', color: 'var(--text-primary)' }}>
              Complete 5 word problems on page 42 of Grade 8 Mathematics textbook.
            </p>
          </div>

          {!homeworkSubmitted ? (
            <div>
              <div className="input-group">
                <label className="input-label">Submit Homework Notes / Answers</label>
                <textarea 
                  className="glass-textarea"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Type your homework answers or paste link to worksheet..."
                />
              </div>

              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setHomeworkSubmitted(true)}>
                <Send size={16} /> Submit Assignment to Tutor
              </button>
            </div>
          ) : (
            <div style={{
              background: 'rgba(0, 230, 118, 0.1)',
              border: '1px solid rgba(0, 230, 118, 0.3)',
              borderRadius: '12px',
              padding: '16px',
              textAlign: 'center',
              color: 'var(--ethio-green)'
            }}>
              <CheckCircle2 size={32} style={{ marginBottom: '8px' }} />
              <div style={{ fontWeight: 700 }}>Homework Submitted Successfully!</div>
              <div style={{ fontSize: '0.85rem', marginTop: '2px', color: 'var(--text-secondary)' }}>
                Tr. Hana will review it during today's 5:00 PM session.
              </div>
            </div>
          )}
        </div>

        {/* Saved Classroom Notes & Downloads */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px' }}>
            Whiteboard Notes & Materials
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
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Quadratic Factoring Whiteboard PDF</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Saved from Session #22</div>
              </div>
              <button className="btn-glass" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                <FileText size={14} /> Download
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
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>English Grammar & Essay Guide</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Saved from Session #20</div>
              </div>
              <button className="btn-glass" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                <FileText size={14} /> Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
