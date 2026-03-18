import { useState } from 'react'
import { Plus, Pencil, Map } from 'lucide-react'
import { halls } from '../data'
import { Modal, Field, Input, Select, FormRow, Badge, Progress, StatCard, showToast, s } from '../components/UI'
import { Building2, Ticket, BarChart2 } from 'lucide-react'

export default function Halls() {
  const [addOpen, setAddOpen] = useState(false)
  const pcts = [80, 65, 72, 55]
  const todaySold = [280, 65, 150, 100]

  const getSeatMap = () =>
    Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 16 }, (_, c) => ({
        key: `${r}-${c}`,
        sold: Math.random() > 0.38,
      }))
    )

  const seatMap = getSeatMap()

  return (
    <div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px' }}>
        <span style={{ color:'var(--tx2)', fontSize:'13px' }}>Управление залами и конфигурацией мест</span>
        <button onClick={() => setAddOpen(true)} style={s.btnPrimary}><Plus size={14} /> Добавить зал</button>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'14px', marginBottom:'20px' }}>
        {halls.map((h, i) => (
          <div key={h.id} style={s.card}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
              <div>
                <div style={{ fontSize:'18px', fontWeight:800, letterSpacing:'-0.4px' }}>{h.name}</div>
                <div style={{ marginTop:'4px' }}><Badge v="blue">{h.type}</Badge></div>
              </div>
              <div style={{ display:'flex', gap:'6px' }}>
                <button style={s.iconBtn} onClick={() => showToast('Редактирование зала…')}><Pencil size={13} /></button>
                <button style={s.iconBtn} onClick={() => showToast('Карта зала…')}><Map size={13} /></button>
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'10px', marginBottom:'16px' }}>
              {[
                ['Всего мест', h.rows * h.cols],
                ['Продано сегодня', todaySold[i]],
                ['Загрузка', `${pcts[i]}%`],
              ].map(([label, val]) => (
                <div key={label as string} style={{ background:'var(--sf2)', borderRadius:'8px', padding:'12px', textAlign:'center' }}>
                  <div style={{ fontSize:'20px', fontWeight:800, letterSpacing:'-0.3px' }}>{val}</div>
                  <div style={{ fontSize:'11px', color:'var(--tx2)', marginTop:'3px' }}>{label}</div>
                </div>
              ))}
            </div>

            <div style={{ fontSize:'12px', color:'var(--tx2)', marginBottom:'6px' }}>
              Заполняемость {pcts[i]}%
            </div>
            <Progress value={pcts[i]} />
          </div>
        ))}
      </div>

      {/* Seat Map */}
      <div style={s.card}>
        <div style={s.cardTitle as any}>Схема зала — IMAX (наглядный вид)</div>
        <div style={{ textAlign:'center' }}>
          <div style={{
            display:'inline-flex', alignItems:'center', justifyContent:'center',
            background:'var(--sf2)', borderRadius:'7px 7px 0 0', width:'220px', height:'28px',
            fontSize:'11px', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase',
            color:'var(--tx2)', marginBottom:'18px', borderBottom:'2px solid var(--ac)',
          }}>
            🎬 Экран
          </div>

          {seatMap.map((row, ri) => (
            <div key={ri} style={{ display:'flex', justifyContent:'center', gap:'3px', marginBottom:'3px' }}>
              {row.map(seat => (
                <div
                  key={seat.key}
                  title={seat.sold ? 'Продано' : 'Свободно'}
                  style={{
                    width:'22px', height:'16px', borderRadius:'4px 4px 0 0', cursor:'pointer',
                    background: seat.sold
                      ? 'linear-gradient(135deg,var(--ac),var(--ac2))'
                      : 'var(--sf3)',
                    transition:'transform .1s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.15)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = '')}
                />
              ))}
            </div>
          ))}

          <div style={{ display:'flex', justifyContent:'center', gap:'20px', marginTop:'14px' }}>
            {[
              ['var(--sf3)', 'Свободно'],
              ['linear-gradient(135deg,var(--ac),var(--ac2))', 'Продано'],
            ].map(([bg, label]) => (
              <span key={label} style={{ display:'inline-flex', alignItems:'center', gap:'6px', fontSize:'12px', color:'var(--tx2)' }}>
                <span style={{ width:'18px', height:'12px', borderRadius:'3px 3px 0 0', background:bg, display:'inline-block' }} />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Добавить зал"
        footer={
          <>
            <button onClick={() => setAddOpen(false)} style={s.btnOutline}>Отмена</button>
            <button onClick={() => { showToast('Зал добавлен!'); setAddOpen(false) }} style={s.btnPrimary}>Создать</button>
          </>
        }
      >
        <Field label="Название"><Input placeholder="Зал № 5" /></Field>
        <FormRow>
          <Field label="Тип">
            <Select><option>Стандарт</option><option>IMAX</option><option>VIP</option><option>4DX</option></Select>
          </Field>
          <Field label="Рядов"><Input type="number" defaultValue="10" /></Field>
        </FormRow>
        <Field label="Мест в ряду"><Input type="number" defaultValue="20" /></Field>
      </Modal>
    </div>
  )
}
