import { useState } from 'react'
import { Download, UserPlus, Eye, MessageCircle } from 'lucide-react'
import { clients, fmt } from '../data'
import { StatCard, Badge, SearchBox, Modal, Field, Input, Select, FormRow, Table, Tr, Td, showToast, s } from '../components/UI'
import { Crown, UserCheck, UserX } from 'lucide-react'

const SEG_BADGE: Record<string, [string, string]> = {
  vip: ['yellow', '👑 VIP'],
  regular: ['green', '✓ Активный'],
  lost: ['red', '⚠ Ушедший'],
}

export default function Clients() {
  const [search, setSearch] = useState('')
  const [viewing, setViewing] = useState<typeof clients[0] | null>(null)
  const [addOpen, setAddOpen] = useState(false)

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  )

  const vipCount = clients.filter(c => c.segment === 'vip').length
  const regCount = clients.filter(c => c.segment === 'regular').length
  const lostCount = clients.filter(c => c.segment === 'lost').length

  return (
    <div>
      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'14px', marginBottom:'20px' }}>
        <StatCard icon={<Crown size={18} color="white" />} bg="linear-gradient(135deg,var(--ylw),var(--ac2))" value={vipCount} label="VIP клиентов" />
        <StatCard icon={<UserCheck size={18} color="white" />} bg="linear-gradient(135deg,var(--grn),#0faa77)" value={regCount} label="Активных" />
        <StatCard icon={<UserX size={18} color="white" />} bg="linear-gradient(135deg,var(--red),#a83250)" value={lostCount} label="Ушедших" />
      </div>

      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
        <SearchBox placeholder="Поиск по имени или телефону…" onSearch={setSearch} />
        <div style={{ display:'flex', gap:'8px' }}>
          <button style={{ ...s.btnOutline, ...s.btnSm }}><Download size={13} /> CSV</button>
          <button onClick={() => setAddOpen(true)} style={s.btnPrimary}><UserPlus size={13} /> Добавить</button>
        </div>
      </div>

      <div style={{ ...s.card, padding:0 }}>
        <Table headers={['Клиент','Телефон','Визиты','Потрачено','Последний визит','Сегмент','Источник','']}>
          {filtered.map(c => {
            const [bv, bl] = SEG_BADGE[c.segment] || ['gray', c.segment]
            return (
              <Tr key={c.id}>
                <Td><span style={{ fontWeight:600 }}>{c.name}</span></Td>
                <Td><span style={{ fontSize:'12px', color:'var(--tx2)' }}>{c.phone}</span></Td>
                <Td><span style={{ fontWeight:600 }}>{c.visits}</span></Td>
                <Td><span style={{ fontWeight:700 }}>{c.spent ? fmt(c.spent) : '—'}</span></Td>
                <Td><span style={{ fontSize:'12px', color:'var(--tx2)' }}>{c.last}</span></Td>
                <Td><Badge v={bv as any}>{bl}</Badge></Td>
                <Td><Badge v="gray">{c.source}</Badge></Td>
                <Td>
                  <button style={s.iconBtn} onClick={() => setViewing(c)} title="Просмотр">
                    <Eye size={13} />
                  </button>
                </Td>
              </Tr>
            )
          })}
        </Table>
      </div>

      {/* VIEW MODAL */}
      {viewing && (
        <Modal open onClose={() => setViewing(null)} title={viewing.name}
          footer={
            <>
              <button onClick={() => setViewing(null)} style={s.btnOutline}>Закрыть</button>
              <button onClick={() => { showToast('Сообщение отправлено!'); setViewing(null) }} style={s.btnPrimary}>
                <MessageCircle size={13} /> WhatsApp
              </button>
            </>
          }
        >
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginBottom:'16px' }}>
            {[
              ['Телефон', viewing.phone],
              ['Источник', viewing.source],
              ['Визитов', String(viewing.visits)],
              ['Потрачено', viewing.spent ? fmt(viewing.spent) : '—'],
              ['Сегмент', viewing.segment],
              ['Последний визит', viewing.last],
            ].map(([k, v]) => (
              <div key={k} style={{ background:'var(--sf2)', borderRadius:'8px', padding:'11px' }}>
                <div style={{ fontSize:'11px', color:'var(--tx2)', marginBottom:'4px' }}>{k}</div>
                <div style={{ fontWeight:600, fontSize:'13px' }}>{v}</div>
              </div>
            ))}
          </div>

          <div style={{ height:'1px', background:'var(--br0)', margin:'14px 0' }} />
          <div style={{ fontWeight:700, fontSize:'13px', marginBottom:'10px' }}>История последних визитов</div>
          {[
            ['16 мар · Дюна: Часть 3', 1300],
            ['10 мар · Джокер 2', 1200],
            ['02 мар · Трансформеры 8', 1500],
          ].map(([t, v]) => (
            <div key={t as string} style={{ display:'flex', justifyContent:'space-between', fontSize:'13px', marginBottom:'8px' }}>
              <span style={{ color:'var(--tx2)' }}>{t}</span>
              <span style={{ fontWeight:700 }}>{fmt(v as number)}</span>
            </div>
          ))}
        </Modal>
      )}

      {/* ADD MODAL */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Новый клиент"
        footer={
          <>
            <button onClick={() => setAddOpen(false)} style={s.btnOutline}>Отмена</button>
            <button onClick={() => { showToast('Клиент добавлен'); setAddOpen(false) }} style={s.btnPrimary}>Сохранить</button>
          </>
        }
      >
        <FormRow>
          <Field label="Имя"><Input placeholder="Имя" /></Field>
          <Field label="Фамилия"><Input placeholder="Фамилия" /></Field>
        </FormRow>
        <Field label="Телефон"><Input type="tel" placeholder="+996 700 000 000" /></Field>
        <FormRow>
          <Field label="День рождения"><Input type="date" /></Field>
          <Field label="Источник">
            <Select>
              <option>Касса</option><option>Сайт</option>
              <option>WhatsApp</option><option>Instagram</option>
            </Select>
          </Field>
        </FormRow>
      </Modal>
    </div>
  )
}
