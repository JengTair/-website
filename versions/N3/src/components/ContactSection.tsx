'use client';

import { useState } from 'react';

const NAVY = '#132440';
const NAVY_D = '#16476A';
const TEAL = '#3B9797';
const BG_LIGHT = '#F7F8FA';
const BORDER = '#E2E5EA';
const G900 = '#1A1C20';
const SILVER = '#6B7A8D';
const WHITE = '#FFFFFF';
const SUCCESS = '#2E7D32';

interface ContactInfo {
  title: string;
  subtitle: string;
  address?: string;
  phone?: string;
  email: string;
  website?: string;
}

interface ContactSectionProps { contact: ContactInfo; }

export default function ContactSection({ contact }: ContactSectionProps) {
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production: POST to /api/contact
    setSubmitted(true);
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', boxSizing: 'border-box',
    border: `1px solid ${BORDER}`,
    borderRadius: 4,
    padding: '11px 14px',
    fontSize: 14,
    color: G900,
    background: WHITE,
    outline: 'none',
    transition: 'border-color .2s',
    fontFamily: 'inherit',
  };

  return (
    <section id="contact" style={{ backgroundColor: BG_LIGHT, backgroundImage: 'radial-gradient(circle, #C8D8EC 1px, transparent 1px)', backgroundSize: '28px 28px', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '88px 40px' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: NAVY, marginBottom: 12 }}>
            Contact
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 900, letterSpacing: '-1px', color: G900, lineHeight: 1.15, marginBottom: 16 }}>
            {contact.title}
          </h2>
          <p style={{ fontSize: 15, color: SILVER, maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
            {contact.subtitle}
          </p>
        </div>

        {/* 2-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 56, alignItems: 'start' }}>

          {/* Left: Contact info */}
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: G900, marginBottom: 28 }}>
              公司聯絡資訊
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {contact.email && (
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(30,58,95,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: SILVER, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 4 }}>Email</div>
                    <a href={`mailto:${contact.email}`} style={{ fontSize: 15, color: G900, textDecoration: 'none', fontWeight: 500 }}>{contact.email}</a>
                  </div>
                </div>
              )}
              {contact.address && (
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(30,58,95,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: SILVER, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 4 }}>地址</div>
                    <div style={{ fontSize: 15, color: G900, fontWeight: 500 }}>{contact.address}</div>
                  </div>
                </div>
              )}
              {contact.website && (
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(30,58,95,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: SILVER, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 4 }}>Website</div>
                    <a href={contact.website} target="_blank" rel="noopener noreferrer" style={{ fontSize: 15, color: G900, textDecoration: 'none', fontWeight: 500 }}>{contact.website.replace('http://', '').replace('https://', '')}</a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ background: WHITE, border: `1px solid ${BORDER}`, borderRadius: 8, padding: '40px 36px' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(46,125,50,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={SUCCESS} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: G900, marginBottom: 8 }}>成功傳送！</h3>
                <p style={{ fontSize: 14, color: SILVER, lineHeight: 1.7 }}>感謝您的詢問，我們將在一個工作日內回覆。</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: G900, marginBottom: 24 }}>發起詢問</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: SILVER, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>姓名 *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="您的姓名" style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = NAVY)}
                      onBlur={e => (e.target.style.borderColor = BORDER)}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: SILVER, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>公司名稱</label>
                    <input name="company" value={form.company} onChange={handleChange} placeholder="公司 / 品牌名稱" style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = NAVY)}
                      onBlur={e => (e.target.style.borderColor = BORDER)}
                    />
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: SILVER, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = NAVY)}
                    onBlur={e => (e.target.style.borderColor = BORDER)}
                  />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: SILVER, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>詢問內容 *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={4}
                    placeholder="請說明您的產品需求、數量、規格等..."
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
                    onFocus={e => (e.target.style.borderColor = NAVY)}
                    onBlur={e => (e.target.style.borderColor = BORDER)}
                  />
                </div>
                <button type="submit" style={{
                  width: '100%',
                  background: NAVY, color: WHITE,
                  padding: '13px 0', borderRadius: 4,
                  fontWeight: 700, fontSize: 15,
                  border: 'none', cursor: 'pointer',
                  transition: 'background .2s',
                  fontFamily: 'inherit',
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = NAVY_D)}
                  onMouseLeave={e => (e.currentTarget.style.background = NAVY)}
                >
                  傳送詢問
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
