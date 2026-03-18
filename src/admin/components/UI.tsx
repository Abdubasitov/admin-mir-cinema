import React, { useState, ReactNode } from 'react'

// ─── STYLES ─────────────────────────────────────────────────────────────────
export const s: Record<string, React.CSSProperties> = {
  // Card
  card: { background:'var(--sf1)', border:'1px solid var(--br1)', borderRadius:'var(--rl)', padding:'20px 22px' },
  cardSm: { background:'var(--sf1)', border:'1px solid var(--br1)', borderRadius:'var(--rl)', padding:'16px 18px' },
  cardTitle: { fontSize:'15px', fontWeight:700, letterSpacing:'-0.3px', marginBottom:'16px', color:'var(--tx)' },

  // Buttons
  btnPrimary: { display:'inline-flex', alignItems:'center', gap:'7px', padding:'9px 18px', borderRadius:'var(--r)', fontSize:'13px', fontWeight:600, background:'linear-gradient(135deg, var(--ac), var(--ac2))', color:'white', border:'none', cursor:'pointer', letterSpacing:'-0.1px', transition:'all .18s', fontFamily:'var(--fn)' },
  btnOutline: { display:'inline-flex', alignItems:'center', gap:'7px', padding:'9px 18px', borderRadius:'var(--r)', fontSize:'13px', fontWeight:600, background:'transparent', border:'1px solid var(--br2)', color:'var(--tx3)', cursor:'pointer', transition:'all .18s', fontFamily:'var(--fn)' },
  btnSm: { padding:'6px 13px', fontSize:'12px', gap:'5px' },
  btnDanger: { display:'inline-flex', alignItems:'center', gap:'6px', padding:'7px 14px', borderRadius:'var(--r)', fontSize:'12px', fontWeight:600, background:'rgba(240,79,106,.12)', border:'1px solid rgba(240,79,106,.3)', color:'var(--red)', cursor:'pointer', transition:'all .18s', fontFamily:'var(--fn)' },

  // Form
  label: { display:'block', fontSize:'10px', fontWeight:700, color:'var(--tx2)', marginBottom:'5px', letterSpacing:'0.8px', textTransform:'uppercase' as const },
  input: { width:'100%', background:'var(--sf2)', border:'1px solid var(--br1)', color:'var(--tx)', padding:'9px 12px', borderRadius:'var(--r)', fontSize:'13px', fontFamily:'var(--fn)', outline:'none' },

  // Table
  th: { textAlign:'left' as const, padding:'10px 14px', fontSize:'10px', fontWeight:700, letterSpacing:'1.2px', textTransform:'uppercase' as const, color:'var(--tx2)', borderBottom:'1px solid var(--br0)' },
  td: { padding:'11px 14px', fontSize:'13px', borderBottom:'1px solid var(--br0)', color:'var(--tx)' },
  table: { width:'100%', borderCollapse:'collapse' as const },

  // Icon btn
  iconBtn: { width:'30px', height:'30px', background:'var(--sf2)', border:'1px solid var(--br1)', borderRadius:'8px', display:'inline-flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--tx3)', transition:'all .18s' },
}

// ─── BADGE ─────────────────────────────────────────────────────────────────
type BadgeVariant = 'green'|'red'|'yellow'|'blue'|'gray'|'pink'|'orange'
const BADGE_COLORS: Record<BadgeVariant, [string,string]> = {
  green: ['rgba(32,218,168,.12)','var(--grn)'],
  red: ['rgba(240,79,106,.12)','var(--red)'],
  yellow: ['rgba(245,200,66,.12)','var(--ylw)'],
  blue: ['rgba(91,156,246,.12)','var(--ac3)'],
  gray: ['rgba(116,128,160,.15)','var(--tx3)'],
  pink: ['rgba(217,79,142,.12)','var(--ac)'],
  orange: ['rgba(240,115,64,.12)','var(--ac2)'],
}
export function Badge({ v, children }: { v: BadgeVariant; children: ReactNode }) {
  const [bg, color] = BADGE_COLORS[v]
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:'4px', padding:'3px 9px', borderRadius:'20px', fontSize:'11px', fontWeight:600, background:bg, color }}>
      {children}
    </span>
  )
}

// ─── STAT CARD ─────────────────────────────────────────────────────────────
export function StatCard({ icon, bg, value, label, growth, up }: { icon: ReactNode; bg: string; value: string|number; label: string; growth?: string; up?: boolean }) {
  return (
    <div style={{ ...s.cardSm, transition:'border-color .2s' }}>
      <div style={{ width:'42px', height:'42px', borderRadius:'11px', background:bg, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'14px' }}>
        {icon}
      </div>
      <div style={{ fontSize:'22px', fontWeight:800, letterSpacing:'-0.5px', lineHeight:1 }}>{value}</div>
      <div style={{ fontSize:'11px', color:'var(--tx2)', marginTop:'5px', fontWeight:500 }}>{label}</div>
      {growth && (
        <div style={{ fontSize:'11px', marginTop:'5px', fontWeight:600, color: up ? 'var(--grn)' : 'var(--red)', display:'flex', alignItems:'center', gap:'3px' }}>
          {growth}
        </div>
      )}
    </div>
  )
}

// ─── MODAL ─────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  if (!open) return null
  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.72)', backdropFilter:'blur(8px)', zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', padding:'20px' }}
    >
      <div style={{ background:'var(--sf1)', border:'1px solid var(--br2)', borderRadius:'20px', width:'100%', maxWidth:'500px', maxHeight:'90vh', overflowY:'auto', animation:'mIn .2s ease' }}>
        <style>{`@keyframes mIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}`}</style>
        <div style={{ padding:'22px 22px 14px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid var(--br0)' }}>
          <div style={{ fontSize:'16px', fontWeight:700, letterSpacing:'-0.3px' }}>{title}</div>
          <button onClick={onClose} style={{ ...s.iconBtn, fontSize:'16px' }}>✕</button>
        </div>
        <div style={{ padding:'18px 22px' }}>{children}</div>
        {footer && <div style={{ padding:'14px 22px', borderTop:'1px solid var(--br0)', display:'flex', justifyContent:'flex-end', gap:'8px' }}>{footer}</div>}
      </div>
    </div>
  )
}

// ─── FORM FIELD ────────────────────────────────────────────────────────────
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ marginBottom:'14px' }}>
      <label style={s.label}>{label}</label>
      {children}
    </div>
  )
}
export function Input({ ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} style={{ ...s.input, ...props.style }} />
}
export function Select({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return (
    <select {...props} style={{ ...s.input, ...props.style }}>
      {children}
    </select>
  )
}
export function Textarea({ ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} style={{ ...s.input, resize:'vertical', ...props.style }} />
}
export function FormRow({ children }: { children: ReactNode }) {
  return <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>{children}</div>
}

// ─── TABLE ─────────────────────────────────────────────────────────────────
export function Table({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div style={{ overflowX:'auto' }}>
      <table style={s.table}>
        <thead>
          <tr>{headers.map(h => <th key={h} style={s.th}>{h}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}
export function Tr({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  const [hov, setHov] = useState(false)
  return (
    <tr
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
      style={{ background: hov ? 'rgba(255,255,255,.02)' : 'transparent', cursor: onClick ? 'pointer' : 'default', transition:'background .12s' }}
    >
      {children}
    </tr>
  )
}
export function Td({ children, style }: { children?: ReactNode; style?: React.CSSProperties }) {
  return <td style={{ ...s.td, ...style }}>{children}</td>
}

// ─── PROGRESS ──────────────────────────────────────────────────────────────
export function Progress({ value, color }: { value: number; color?: string }) {
  return (
    <div style={{ height:'5px', background:'var(--sf2)', borderRadius:'3px', overflow:'hidden' }}>
      <div style={{ height:'100%', width:`${value}%`, background: color || 'linear-gradient(90deg,var(--ac),var(--ac2))', borderRadius:'3px', transition:'width .4s' }} />
    </div>
  )
}

// ─── PERIOD TABS ────────────────────────────────────────────────────────────
export function PeriodTabs({ active, onChange }: { active: string; onChange: (v: string) => void }) {
  const tabs = [['day','Сегодня'],['week','Неделя'],['month','Месяц']]
  return (
    <div style={{ display:'flex', gap:'3px', background:'var(--sf2)', padding:'3px', borderRadius:'10px', width:'fit-content', marginBottom:'18px' }}>
      {tabs.map(([v, label]) => (
        <button
          key={v}
          onClick={() => onChange(v)}
          style={{ padding:'6px 14px', borderRadius:'8px', fontSize:'12px', fontWeight:600, cursor:'pointer', border:'none', fontFamily:'var(--fn)', transition:'all .18s', background: active === v ? 'var(--sf1)' : 'transparent', color: active === v ? 'var(--tx)' : 'var(--tx2)' }}
        >{label}</button>
      ))}
    </div>
  )
}

// ─── SEARCH ────────────────────────────────────────────────────────────────
export function SearchBox({ placeholder, onSearch }: { placeholder?: string; onSearch: (q: string) => void }) {
  return (
    <div style={{ position:'relative', display:'inline-flex', alignItems:'center' }}>
      <svg width="15" height="15" fill="none" stroke="var(--tx2)" strokeWidth="2" style={{ position:'absolute', left:'10px', pointerEvents:'none' }} viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <input
        type="text"
        placeholder={placeholder || 'Поиск…'}
        onChange={e => onSearch(e.target.value)}
        style={{ ...s.input, paddingLeft:'32px', width:'240px' }}
      />
    </div>
  )
}

// ─── TOAST HOOK ─────────────────────────────────────────────────────────────
let _toastSetFn: ((msg: string, type?: 'success'|'error') => void) | null = null
export function useToastFn() { return _toastSetFn }

export function ToastProvider() {
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null)
  React.useEffect(() => {
    _toastSetFn = (msg, type = 'success') => {
      setToast({ msg, type })
      setTimeout(() => setToast(null), 3000)
    }
  }, [])
  if (!toast) return null
  return (
    <div style={{
      position:'fixed', bottom:'20px', right:'20px', background:'var(--sf2)', border:`1px solid var(--br2)`,
      borderLeft: `3px solid ${toast.type === 'success' ? 'var(--grn)' : 'var(--red)'}`,
      borderRadius:'10px', padding:'12px 18px', fontSize:'13px', fontWeight:500, zIndex:999,
      display:'flex', alignItems:'center', gap:'8px', animation:'tin .22s ease', maxWidth:'300px',
    }}>
      <style>{`@keyframes tin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <span style={{ color: toast.type === 'success' ? 'var(--grn)' : 'var(--red)', fontSize:'16px' }}>
        {toast.type === 'success' ? '✓' : '✕'}
      </span>
      {toast.msg}
    </div>
  )
}
export const showToast = (msg: string, type?: 'success'|'error') => _toastSetFn?.(msg, type)
