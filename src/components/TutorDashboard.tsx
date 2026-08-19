import React, { useState } from 'react';
import type { TutorProfile } from '../types';
import { Award, CheckCircle2, Clock, DollarSign, Star, FileEdit, Users, TrendingUp, ChevronRight } from 'lucide-react';

interface Props {
  onLaunchClassroom: () => void;
}

export const TutorDashboard: React.FC<Props> = ({ onLaunchClassroom }) => {
  const [tutor, setTutor] = useState<TutorProfile>({
    id: 'TUT-192',
    name: 'Tr. Hana Worku',
    level: 'Senior',
    subjects: ['Grade 7-8 Mathematics', 'English', 'Science', 'ICT'],
    performanceScore: 94.8,
    punctualityScore: 98.0,
    attendanceScore: 100.0,
    studentProgressScore: 92.5,
    parentFeedbackScore: 96.0,
    activeStudentsCount: 5,
    monthlyHoursCompleted: 112,
    estimatedEarnings: 35840
  });

  const [loggedNote, setLoggedNote] = useState('');
  const [logSuccess, setLogSuccess] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Tutor Profile Banner Header */}
      <div className="glass-card" style={{
        padding: '32px',
        background: 'linear-gradient(135deg, #DCFCE7 0%, #FFFFFF 100%)',
        border: '2px solid #BBF7D0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <span className="amharic-tag">የመምህር መቆጣጠሪያ ገጽ</span>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '4px' }}>
            Welcome back, {tutor.name}! 👨‍🏫
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            Level: <strong style={{ color: 'var(--ethio-gold)' }}>{tutor.level} Tutor</strong> • Performance Score: <strong style={{ color: 'var(--ethio-green)' }}>{tutor.performanceScore}%</strong>
          </p>
        </div>

        <button className="btn-primary" onClick={onLaunchClassroom}>
          Launch Virtual Classroom <ChevronRight size={18} />
        </button>
      </div>

      {/* Performance Score Engine Bar */}
      <div className="glass-card-gold" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Tutor Performance Engine & Tier</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Your monthly payout bonus is calculated dynamically from objective platform metrics.
            </p>
          </div>
          <span className="badge badge-gold" style={{ fontSize: '1rem', padding: '6px 16px' }}>
            Senior Level (+15% Payout Bonus)
          </span>
        </div>

        {/* 6 Category Weighted Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
          <div style={{ background: 'rgba(9, 23, 27, 0.6)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>PUNCTUALITY (20%)</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--ethio-green)', marginTop: '4px' }}>
              {tutor.punctualityScore}%
            </div>
          </div>

          <div style={{ background: 'rgba(9, 23, 27, 0.6)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ATTENDANCE (20%)</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--ethio-emerald)', marginTop: '4px' }}>
              {tutor.attendanceScore}%
            </div>
          </div>

          <div style={{ background: 'rgba(9, 23, 27, 0.6)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>STUDENT PROGRESS (25%)</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--ethio-gold)', marginTop: '4px' }}>
              {tutor.studentProgressScore}%
            </div>
          </div>

          <div style={{ background: 'rgba(9, 23, 27, 0.6)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>PARENT RATING (15%)</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FFD700', marginTop: '4px' }}>
              {tutor.parentFeedbackScore}%
            </div>
          </div>
        </div>
      </div>

      {/* Earnings & Assigned Students Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Left Column: Earnings Breakdown */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
            Monthly Compensation Pool
          </h3>

          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--ethio-green)', marginBottom: '8px' }}>
            {tutor.estimatedEarnings.toLocaleString()} ETB
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Includes Base Pay (112 Hours) + 15% Senior Tier Performance Bonus
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Base Tutoring Pool:</span>
              <strong>31,160 ETB</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Performance Bonus (Punctuality & Progress):</span>
              <strong style={{ color: 'var(--ethio-gold)' }}>+4,680 ETB</strong>
            </div>
            <div style={{ height: '1px', background: 'var(--glass-border)', margin: '4px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: 800 }}>
              <span>Total Estimated Payout:</span>
              <span style={{ color: 'var(--ethio-green)' }}>{tutor.estimatedEarnings.toLocaleString()} ETB</span>
            </div>
          </div>
        </div>

        {/* Right Column: Assigned Active Students */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
            My Active Assigned Students (5)
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 16px',
              background: 'rgba(9, 23, 27, 0.6)',
              borderRadius: '12px',
              border: '1px solid var(--ethio-emerald)'
            }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Samuel Abebe</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Grade 8 • Next: Today 5:00 PM</div>
              </div>
              <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={onLaunchClassroom}>
                Join Class
              </button>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 16px',
              background: 'rgba(9, 23, 27, 0.6)',
              borderRadius: '12px',
              border: '1px solid var(--glass-border)'
            }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Bethlehem Tadesse</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Grade 7 • Tomorrow 4:00 PM</div>
              </div>
              <span className="badge badge-gold">Scheduled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
