import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, Info } from 'lucide-react'
import { films, sessions, halls, fmt, getFilm, getHall } from '../data'
import { Modal, Field, Input, Select, FormRow, Badge, showToast, s } from '../components/UI'

const TIMES = ['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00']

export default function Schedule() {
  const [addOpen, setAddOpen] = useState(false)
  const [viewSession, setViewSession] = useState<typeof sessions[0] | null>(null)

  const todaySessions = sessions.filter(s => s.date === '2026-03-16')

  const handleAdd = () => {
    showToast('Сеанс добавлен!')
    setAddOpen(false)
  }

  return (
    <div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
          <button style={{ ...s.iconBtn }}><ChevronLeft size={15} /></button>
          <span style={{ fontSize:'16px', fontWeight:700, letterSpacing:'-0.3px' }}>16 марта 2026</span>
          <button style={{ ...s.iconBtn }}><ChevronRight size={15} /></button>
        </div>
        <button onClick={() => setAddOpen(true)} style={{ ...s.btnPrimary }}>
          <Plus size={14} /> Добавить сеанс
        </button>
      </div>

      {/* GRID */}
      <div style={{ ...s.card, padding:0, overflow:'hidden' }}>
        {/* Header */}
        <div style={{ display:'grid', gridTemplateColumns:`72px repeat(${halls.length},1fr)`, borderBottom:'2px solid var(--br1)' }}>
          <div style={{ padding:'12px 10px', fontSize:'10px', fontWeight:700, letterSpacing:'1.2px', textTransform:'uppercase', color:'var(--tx2)' }}>Время</div>
          {halls.map(h => (
            <div key={h.id} style={{ padding:'12px 14px', borderLeft:'1px solid var(--br0)' }}>
              <div style={{ fontWeight:700, fontSize:'13px' }}>{h.name}</div>
              <div style={{ fontSize:'11px', color:'var(--tx2)' }}>{h.rows * h.cols} мест · {h.type}</div>
            </div>
          ))}
        </div>

        {/* Rows */}
        {TIMES.map(time => (
          <div
            key={time}
            style={{ display:'grid', gridTemplateColumns:`72px repeat(${halls.length},1fr)`, borderBottom:'1px solid var(--br0)', minHeight:'58px' }}
          >
            <div style={{ padding:'8px 10px', fontSize:'12px', fontWeight:600, color:'var(--tx2)', display:'flex', alignItems:'center' }}>
              {time}
            </div>
            {halls.map(h => {
              const sess = todaySessions.find(x => x.time === time && x.hallId === h.id)
              if (sess) {
                const film = getFilm(sess.filmId)
                const tot = h.rows * h.cols
                const pct = Math.round(sess.sold / tot * 100)
                const clr = pct >= 100 ? 'var(--red)' : pct > 70 ? 'var(--ylw)' : 'var(--grn)'
                return (
                  <div
                    key={h.id}
                    style={{ borderLeft:'1px solid var(--br0)', padding:'5px', cursor:'pointer' }}
                    onClick={() => setViewSession(sess)}
                  >
                    <div style={{ background:'var(--sf2)', borderRadius:'8px', padding:'6px 10px', borderLeft:`3px solid ${clr}`, height:'100%' }}>
                      <div style={{ fontWeight:700, fontSize:'12px', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                        {film?.icon} {film?.title}
                      </div>
                      <div style={{ fontSize:'11px', color:'var(--tx2)', marginTop:'2px' }}>
                        {fmt(sess.price)} · {sess.sold}/{tot}
                      </div>
                    </div>
                  </div>
                )
              }
              return (
                <div
                  key={h.id}
                  style={{ borderLeft:'1px solid var(--br0)', cursor:'pointer', transition:'background .15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(217,79,142,0.04)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '')}
                  onClick={() => setAddOpen(true)}
                />
              )
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{ display:'flex', gap:'16px', marginTop:'12px', alignItems:'center' }}>
        {[['var(--grn)','до 70%'],['var(--ylw)','>70%'],['var(--red)','Аншлаг']].map(([c, l]) => (
          <span key={l} style={{ display:'inline-flex', alignItems:'center', gap:'6px', fontSize:'12px', color:'var(--tx2)' }}>
            <span style={{ width:'16px', height:'3px', background:c, borderRadius:'2px', display:'inline-block' }} />
            {l}
          </span>
        ))}
      </div>

      {/* ADD MODAL */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Новый сеанс"
        footer={
          <>
            <button onClick={() => setAddOpen(false)} style={s.btnOutline}>Отмена</button>
            <button onClick={handleAdd} style={s.btnPrimary}>Создать сеанс</button>
          </>
        }
      >
        <FormRow>
          <Field label="Фильм">
            <Select><option>-- Выберите --</option>{films.filter(f => f.status !== 'archive').map(f => <option key={f.id}>{f.icon} {f.title}</option>)}</Select>
          </Field>
          <Field label="Зал">
            <Select>{halls.map(h => <option key={h.id}>{h.name}</option>)}</Select>
          </Field>
        </FormRow>
        <FormRow>
          <Field label="Дата"><Input type="date" defaultValue="2026-03-16" /></Field>
          <Field label="Время"><Input type="time" defaultValue="14:00" /></Field>
        </FormRow>
        <Field label="Цена билета (сом)"><Input type="number" defaultValue="650" /></Field>
      </Modal>

      {/* VIEW MODAL */}
      {viewSession && (() => {
        const film = getFilm(viewSession.filmId)
        const hall = getHall(viewSession.hallId)
        const tot = (hall?.rows || 0) * (hall?.cols || 0) || 375
        const pct = Math.round(viewSession.sold / tot * 100)
        return (
          <Modal open onClose={() => setViewSession(null)} title={`${film?.icon} ${film?.title}`}
            footer={
              <>
                <button onClick={() => setViewSession(null)} style={s.btnOutline}>Закрыть</button>
                <button onClick={() => { setViewSession(null); showToast('Переход к продаже…') }} style={s.btnPrimary}>
                  <Plus size={13} /> Продать билет
                </button>
              </>
            }
          >
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginBottom:'16px' }}>
              {[['Зал', hall?.name || ''], ['Время', `${viewSession.date} ${viewSession.time}`], ['Цена', fmt(viewSession.price)], ['Продано', `${viewSession.sold} / ${tot} мест`]].map(([k, v]) => (
                <div key={k} style={{ background:'var(--sf2)', borderRadius:'8px', padding:'11px' }}>
                  <div style={{ fontSize:'11px', color:'var(--tx2)', marginBottom:'4px' }}>{k}</div>
                  <div style={{ fontWeight:700 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:'12px', marginBottom:'8px' }}>
              <span>Заполняемость</span><span style={{ fontWeight:700 }}>{pct}%</span>
            </div>
            <div style={{ height:'8px', background:'var(--sf2)', borderRadius:'4px', overflow:'hidden', marginBottom:'16px' }}>
              <div style={{ height:'100%', width:`${pct}%`, background:'linear-gradient(90deg,var(--ac),var(--ac2))', borderRadius:'4px' }} />
            </div>
            <div style={{ background:'var(--sf2)', borderRadius:'10px', padding:'16px', textAlign:'center' }}>
              <div style={{ fontSize:'11px', color:'var(--tx2)', marginBottom:'4px' }}>Выручка сеанса</div>
              <div style={{ fontSize:'26px', fontWeight:800, letterSpacing:'-0.5px' }}>{fmt(viewSession.sold * viewSession.price)}</div>
            </div>
          </Modal>
        )
      })()}
    </div>
  )
}
