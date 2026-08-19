import React, { useState } from 'react';
import { Users, Activity, DollarSign, Award, CheckCircle2, AlertTriangle, Search, Filter, Shield, UserCheck, RefreshCw } from 'lucide-react';

interface Props {
  onLaunchClassroom: () => void;
}

export const AdminDashboard: React.FC<Props> = ({ onLaunchClassroom }) => {
  const [activeTab, setActiveTab] = useState<'monitor' | 'matcher' | 'revenue' | 'tutors'>('monitor');
  
  // Smart Matcher State
  const [selectedStudent, setSelectedStudent] = useState('Samuel Abebe (Grade 8 Math)');
  const [assignedTutor, setAssignedTutor] = useState('');
  const [matchSuccess, setMatchSuccess] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Admin Command Center Header */}
      <div className="glass-card" style={{
        padding: '32px',
        background: 'linear-gradient(135deg, #FFE4E6 0%, #FFFFFF 100%)',
        border: '2px solid #FECDD3',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <span className="amharic-tag">የአስተዳዳሪ ማዕከል</span>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '4px' }}>
            Yeneta Operations Command Center
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            Managed Education Operations • Real-time Monitoring, Tutor Matching & Financial Ledger
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className={activeTab === 'monitor' ? 'btn-primary' : 'btn-glass'}
            onClick={() => setActiveTab('monitor')}>
            Live Class Monitor
          </button>
          <button 
            className={activeTab === 'matcher' ? 'btn-gold' : 'btn-glass'}
            onClick={() => setActiveTab('matcher')}>
            Smart Matcher
          </button>
          <button 
            className={activeTab === 'revenue' ? 'btn-primary' : 'btn-glass'}
            onClick={() => setActiveTab('revenue')}>
            Financial Ledger
          </button>
        </div>
      </div>

      {/* Financial Overview Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>TOTAL RECURRING REVENUE (MONTHLY)</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--ethio-green)', margin: '8px 0' }}>
            5,000,000 ETB
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>500 Active Managed Students</div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>COMPANY 20% GROSS SHARE</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--ethio-emerald)', margin: '8px 0' }}>
            1,000,000 ETB
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Excludes 200 ETB registration fee pool</div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>200 ETB REGISTRATION POOL</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--ethio-gold)', margin: '8px 0' }}>
            200,000 ETB
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>1,000 Total Student Assessments</div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>TUTOR COMPENSATION POOL</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#FF9800', margin: '8px 0' }}>
            4,000,000 ETB
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Allocated by Performance Engine</div>
        </div>
      </div>

      {/* TAB 1: LIVE CLASSROOM MONITOR */}
      {activeTab === 'monitor' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Live Active Virtual Classrooms Right Now</h3>
            <span className="badge badge-green">14 Active Sessions Now</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Active Room 1 */}
            <div style={{
              padding: '16px',
              background: 'rgba(9, 23, 27, 0.6)',
              borderRadius: '12px',
              border: '1px solid var(--ethio-emerald)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>Room #102: Samuel Abebe & Tr. Hana Worku</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Subject: Grade 8 Mathematics • Scheduled: 5:00 PM – 6:00 PM
                </div>
                <div style={{ fontSize: '0.8rem', marginTop: '6px', color: 'var(--ethio-green)' }}>
                  🟢 Attendance: Tutor Joined 5:01 PM | Student Joined 5:03 PM (Both Present)
                </div>
              </div>

              <button className="btn-primary" onClick={onLaunchClassroom}>
                Spectate / Enter Room
              </button>
            </div>

            {/* Active Room 2 (Alert Demo) */}
            <div style={{
              padding: '16px',
              background: 'rgba(255, 77, 77, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 77, 77, 0.3)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--ethio-crimson)' }}>
                  ⚠️ Alert Room #108: Grade 10 Physics
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Student: Bethlehem Tadesse • Tutor: Tr. Henok Tadesse
                </div>
                <div style={{ fontSize: '0.8rem', marginTop: '6px', color: 'var(--ethio-crimson)' }}>
                  🔴 Attendance Alert: Tutor is 12 mins late. Admin SMS alert sent to Tutor phone (0911XXXXXX).
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn-glass" style={{ color: 'var(--ethio-crimson)' }} onClick={() => alert("SMS Warning Sent to Tutor!")}>
                  Ping Tutor SMS
                </button>
                <button className="btn-gold" onClick={() => setActiveTab('matcher')}>
                  Assign Backup Tutor
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SMART TUTOR MATCHER */}
      {activeTab === 'matcher' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '8px' }}>
            Managed Matching Engine (Student ➔ Tutor Assignment)
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
            Filter available verified tutors based on subject qualifications, grade experience, availability matrix, and performance score.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            {/* Left: Student Selection */}
            <div>
              <div className="input-group">
                <label className="input-label">Select Registered Student Needing Tutor *</label>
                <select 
                  className="glass-select"
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}>
                  <option value="Samuel Abebe">Samuel Abebe (Grade 8 • Math + Science + ICT • 5:00 PM Slot)</option>
                  <option value="Kidus Yilma">Kidus Yilma (Grade 12 • Physics Specialist • 6:00 PM Slot)</option>
                  <option value="Sara Tesfaye">Sara Tesfaye (Specialized Arabic Language • Weekend Slot)</option>
                </select>
              </div>

              <div style={{
                background: 'rgba(9, 23, 27, 0.6)',
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)'
              }}>
                <div style={{ fontWeight: 700, color: 'var(--ethio-gold)' }}>Student Assessment Profile</div>
                <ul style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', paddingLeft: '20px', lineHeight: 1.6 }}>
                  <li>Reg Fee: <strong>200 ETB PAID (Txn #TEL-9481)</strong></li>
                  <li>Grade: Grade 8 Junior High</li>
                  <li>Goal: 85%+ score in Ministry exam</li>
                  <li>Preferred Tutor: Qualified Multi-Subject Tutor (350-400 ETB/hr)</li>
                </ul>
              </div>
            </div>

            {/* Right: Available Tutor Match Suggestions */}
            <div>
              <label className="input-label">System Recommended Matching Tutors</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
                <div 
                  onClick={() => setAssignedTutor('Tr. Hana Worku')}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: assignedTutor === 'Tr. Hana Worku' ? '1px solid var(--ethio-emerald)' : '1px solid var(--glass-border)',
                    background: assignedTutor === 'Tr. Hana Worku' ? 'rgba(0, 229, 255, 0.1)' : 'rgba(9, 23, 27, 0.6)',
                    cursor: 'pointer'
                  }}>
                  <div style={{ fontWeight: 700 }}>Tr. Hana Worku (Score: 94.8%)</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Grade 7-8 Multi-Subject Specialist • Free Tuesdays 5 PM
                  </div>
                </div>

                <div 
                  onClick={() => setAssignedTutor('Tr. Henok Tadesse')}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: assignedTutor === 'Tr. Henok Tadesse' ? '1px solid var(--ethio-emerald)' : '1px solid var(--glass-border)',
                    background: assignedTutor === 'Tr. Henok Tadesse' ? 'rgba(0, 229, 255, 0.1)' : 'rgba(9, 23, 27, 0.6)',
                    cursor: 'pointer'
                  }}>
                  <div style={{ fontWeight: 700 }}>Tr. Henok Tadesse (Score: 91.2%)</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Highschool Math & Physics • Free Tuesdays 5 PM
                  </div>
                </div>
              </div>

              {!matchSuccess ? (
                <button 
                  className="btn-gold" 
                  style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }}
                  disabled={!assignedTutor}
                  onClick={() => setMatchSuccess(true)}>
                  Confirm Match & Assign Dedicated Tutor
                </button>
              ) : (
                <div style={{
                  marginTop: '20px',
                  padding: '12px',
                  background: 'rgba(0, 230, 118, 0.1)',
                  border: '1px solid rgba(0, 230, 118, 0.3)',
                  borderRadius: '10px',
                  color: 'var(--ethio-green)',
                  textAlign: 'center',
                  fontWeight: 700
                }}>
                  ✓ {selectedStudent} successfully assigned to {assignedTutor}! Classroom created.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
