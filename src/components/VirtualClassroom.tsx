import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Video, VideoOff, Monitor, MessageSquare, Edit3, X, Check, Clock, Send, ShieldAlert, Award } from 'lucide-react';

interface Props {
  onLeaveClassroom: () => void;
}

export const VirtualClassroom: React.FC<Props> = ({ onLeaveClassroom }) => {
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [activeTab, setActiveTab] = useState<'whiteboard' | 'chat' | 'notes'>('whiteboard');

  // Attendance Clock-in Timestamps
  const [tutorJoinedTime] = useState('5:01:14 PM');
  const [studentJoinedTime] = useState('5:03:02 PM');
  const [sessionStartedTime] = useState('5:03:05 PM');
  
  // Timer count
  const [elapsedSeconds, setElapsedSeconds] = useState(1450); // ~24 mins elapsed

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Whiteboard drawings mock
  const [drawings, setDrawings] = useState<string[]>([
    "Equation: 2x² + 8x + 6 = 0",
    "Step 1: Divide by 2 ➔ x² + 4x + 3 = 0",
    "Step 2: Factoring ➔ (x + 3)(x + 1) = 0",
    "Roots: x = -3 or x = -1"
  ]);
  const [newText, setNewText] = useState('');

  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string; time: string }>>([
    { sender: 'Tr. Hana Worku', text: 'Welcome Samuel! Ready for factoring quadratic equations?', time: '5:03 PM' },
    { sender: 'Samuel Abebe', text: 'Yes teacher! I completed the word problems from last session.', time: '5:04 PM' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const sendChatMessage = () => {
    if (!chatInput) return;
    setChatMessages([...chatMessages, { sender: 'Samuel Abebe', text: chatInput, time: '5:24 PM' }]);
    setChatInput('');
  };

  const addWhiteboardLine = () => {
    if (!newText) return;
    setDrawings([...drawings, newText]);
    setNewText('');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: '#061114',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Top Header Bar & Attendance Tracker */}
      <div style={{
        padding: '16px 24px',
        background: '#FFFFFF',
        borderBottom: '2px solid #E2E8F0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--ethio-emerald)' }}>
            የኔታ Virtual Classroom
          </div>
          <div style={{ height: '20px', width: '1px', background: 'var(--glass-border)' }} />
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Room: <strong>Grade 8 Mathematics — Samuel & Tr. Hana</strong>
          </div>
        </div>

        {/* Live Attendance Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="glass-card" style={{ padding: '6px 16px', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '20px' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Live Attendance:</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--ethio-green)', fontWeight: 700 }}>
              🟢 Tutor ({tutorJoinedTime})
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--ethio-green)', fontWeight: 700 }}>
              🟢 Student ({studentJoinedTime})
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 183, 3, 0.15)',
            border: '1px solid rgba(255, 183, 3, 0.3)',
            padding: '6px 16px',
            borderRadius: '20px',
            color: 'var(--ethio-gold)',
            fontWeight: 800,
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <Clock size={16} /> Session Timer: {formatTime(elapsedSeconds)} / 60:00
          </div>

          <button 
            className="btn-glass" 
            style={{ color: 'var(--ethio-crimson)', borderColor: 'rgba(255, 77, 77, 0.3)' }}
            onClick={onLeaveClassroom}>
            Leave Room
          </button>
        </div>
      </div>

      {/* Main Classroom Body (Split View: Video & Interactive Whiteboard) */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left Side: Video Streams */}
        <div style={{ width: '320px', background: 'rgba(9, 23, 27, 0.9)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px', borderRight: '1px solid var(--glass-border)' }}>
          {/* Tutor Stream */}
          <div className="glass-card" style={{
            height: '200px',
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #092026, #051419)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderColor: 'var(--ethio-emerald)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #00E5FF, #008B99)',
                margin: '0 auto 8px auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 800,
                color: '#051419'
              }}>
                HW
              </div>
              <div style={{ fontWeight: 700 }}>Tr. Hana Worku</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--ethio-green)' }}>🟢 HD Video Stream Active</div>
            </div>
            <div style={{ position: 'absolute', bottom: '8px', left: '12px', fontSize: '0.75rem', background: 'rgba(0,0,0,0.6)', padding: '2px 8px', borderRadius: '4px' }}>
              Tutor Camera
            </div>
          </div>

          {/* Student Stream */}
          <div className="glass-card" style={{
            height: '200px',
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #201a09, #051419)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderColor: 'var(--ethio-gold)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #FFB703, #E69500)',
                margin: '0 auto 8px auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 800,
                color: '#051419'
              }}>
                SA
              </div>
              <div style={{ fontWeight: 700 }}>Samuel Abebe (You)</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--ethio-green)' }}>🟢 HD Video Stream Active</div>
            </div>
            <div style={{ position: 'absolute', bottom: '8px', left: '12px', fontSize: '0.75rem', background: 'rgba(0,0,0,0.6)', padding: '2px 8px', borderRadius: '4px' }}>
              Student Camera
            </div>
          </div>

          {/* Controls Panel */}
          <div style={{ marginTop: 'auto', display: 'flex', justifySelf: 'flex-end', gap: '8px', justifyContent: 'center' }}>
            <button className="btn-glass" onClick={() => setMicOn(!micOn)}>
              {micOn ? <Mic size={18} color="var(--ethio-green)" /> : <MicOff size={18} color="var(--ethio-crimson)" />}
            </button>
            <button className="btn-glass" onClick={() => setCameraOn(!cameraOn)}>
              {cameraOn ? <Video size={18} color="var(--ethio-green)" /> : <VideoOff size={18} color="var(--ethio-crimson)" />}
            </button>
            <button className="btn-glass" onClick={() => alert("Screen sharing activated!")}>
              <Monitor size={18} color="var(--ethio-emerald)" />
            </button>
          </div>
        </div>

        {/* Center/Right Workspace: Interactive Whiteboard & Chat */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
          {/* Workspace Tabs */}
          <div style={{
            display: 'flex',
            background: '#FFFFFF',
            borderBottom: '2px solid #E2E8F0',
            padding: '0 16px'
          }}>
            <button 
              style={{
                padding: '12px 20px',
                background: 'none',
                border: 'none',
                borderBottom: activeTab === 'whiteboard' ? '2px solid var(--ethio-emerald)' : 'none',
                color: activeTab === 'whiteboard' ? 'var(--ethio-emerald)' : 'var(--text-secondary)',
                fontWeight: 700,
                cursor: 'pointer'
              }}
              onClick={() => setActiveTab('whiteboard')}>
              <Edit3 size={16} /> Interactive Whiteboard
            </button>

            <button 
              style={{
                padding: '12px 20px',
                background: 'none',
                border: 'none',
                borderBottom: activeTab === 'chat' ? '2px solid var(--ethio-emerald)' : 'none',
                color: activeTab === 'chat' ? 'var(--ethio-emerald)' : 'var(--text-secondary)',
                fontWeight: 700,
                cursor: 'pointer'
              }}
              onClick={() => setActiveTab('chat')}>
              <MessageSquare size={16} /> Class Chat & Files
            </button>
          </div>

          {/* TAB CONTENT 1: WHITEBOARD */}
          {activeTab === 'whiteboard' && (
            <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="glass-card" style={{
                flex: 1,
                padding: '28px',
                background: '#FFFFFF',
                border: '2px dashed #0D9488',
                borderRadius: '24px',
                fontFamily: 'monospace',
                fontSize: '1.2rem',
                color: '#0F172A',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'sans-serif' }}>
                  ✏️ Live Shared Whiteboard (Tutor & Student can write simultaneously)
                </div>

                {drawings.map((line, idx) => (
                  <div key={idx} style={{
                    padding: '8px 12px',
                    background: 'rgba(0, 229, 255, 0.05)',
                    borderRadius: '8px',
                    borderLeft: '3px solid var(--ethio-emerald)'
                  }}>
                    {line}
                  </div>
                ))}
              </div>

              {/* Whiteboard Controls */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="Write equation or note onto live whiteboard..."
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addWhiteboardLine()}
                />
                <button className="btn-primary" onClick={addWhiteboardLine}>
                  Write on Whiteboard
                </button>
              </div>
            </div>
          )}

          {/* TAB CONTENT 2: CHAT */}
          {activeTab === 'chat' && (
            <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', marginBottom: '16px' }}>
                {chatMessages.map((msg, idx) => (
                  <div key={idx} style={{
                    alignSelf: msg.sender.includes('Samuel') ? 'flex-end' : 'flex-start',
                    maxWidth: '70%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: msg.sender.includes('Samuel') ? 'rgba(0, 229, 255, 0.15)' : 'rgba(255, 183, 3, 0.15)',
                    border: msg.sender.includes('Samuel') ? '1px solid rgba(0, 229, 255, 0.3)' : '1px solid rgba(255, 183, 3, 0.3)'
                  }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '2px' }}>
                      {msg.sender} • {msg.time}
                    </div>
                    <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="Send a question to your tutor..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                />
                <button className="btn-primary" onClick={sendChatMessage}>
                  <Send size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
