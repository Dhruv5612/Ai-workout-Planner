import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tilt3DCard } from './motion/MotionPrimitives';

function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Yo! I am your AI Coach ✦ Ask me anything about form cues, rep ranges, or macro nutrition.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: `Solid question! For ${userMsg.toLowerCase().includes('protein') ? 'protein synthesis' : 'optimal hypertrophy'}, focus on hitting 1.6-2.2g/kg bodyweight and train within 1-2 RIR with strict tempo. You got this! ⚡`
        }
      ]);
    }, 700);
  };

  return (
    <Tilt3DCard maxTilt={6} glareColor="rgba(0, 245, 255, 0.15)">
      <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '420px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <motion.span
            style={{ fontSize: '1.5rem', display: 'inline-block' }}
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            🤖
          </motion.span>
          <div>
            <h4 style={{ margin: 0, color: '#f8fafc', fontSize: '1.1rem', fontWeight: '800' }}>Planfit AI Trainer</h4>
            <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: '700' }}>● ONLINE & READY</span>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem', paddingRight: '0.5rem' }}>
          <AnimatePresence initial={false}>
            {messages.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  background: m.sender === 'user' ? 'linear-gradient(135deg, #e6c86e, #c59b27)' : 'rgba(255, 255, 255, 0.06)',
                  color: m.sender === 'user' ? '#09090b' : '#fafaf9',
                  fontWeight: m.sender === 'user' ? '700' : '500',
                  padding: '0.75rem 1.1rem',
                  borderRadius: m.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  maxWidth: '80%',
                  fontSize: '0.92rem',
                  lineHeight: '1.5'
                }}
              >
                {m.text}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask AI trainer for cues or advice..."
            style={{
              flex: 1,
              padding: '0.75rem 1.1rem',
              borderRadius: '9999px',
              background: 'rgba(24, 24, 29, 0.85)',
              border: '1px solid rgba(226, 232, 240, 0.16)',
              color: '#f8fafc',
              outline: 'none',
              fontSize: '0.92rem'
            }}
          />
          <motion.button
            type="submit"
            className="spatial-btn-primary"
            style={{ padding: '0.75rem 1.4rem' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
          >
            Send ✦
          </motion.button>
        </form>
      </div>
    </Tilt3DCard>
  );
}

export default Chatbot;
