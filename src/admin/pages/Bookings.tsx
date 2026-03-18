import { useState } from 'react'
import { Download, Plus, Printer } from 'lucide-react'
import { bookings, sessions, films, fmt, getFilm, getSession } from '../data'
import { Modal, Field, Input, Select, FormRow, Badge, SearchBox, Table, Tr, Td, showToast, s } from '../components/UI'

const STATUS_BADGE: Record<string, [string, string]> = {
  confirmed: ['green', '✓ Подтверждён'],
  paid: ['blue', '💳 Оплачен'],
  booked: ['yellow', '📌 Забронирован'],
  cancelled: ['red', '✕ Отменён'],
}

export default function Bookings() {
  const [search, setSearch] = useState('')
  const [sellOpen, setSellOpen] = useState(false)

  const filtered = bookings.filter(b =>
    b.client.toLowerCase().includes(search.toLowerCase()) ||
    b.phone.includes(search)
  )

  const handleSell = () => {
    showToast('Билет продан!')
    setSellOpen(false)
  }

  return (
    <div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px' }}>
        <SearchBox placeholder="Поиск по клиенту или телефону…" onSearch={setSearch} />
        <div style={{ display:'flex', gap:'8px' }}>
          <button style={{ ...s.btnOutline, ...s.btnSm }}>
            <Download size={13} /> Экспорт
          </button>
          <button onClick={() => setSellOpen(true)} style={s.btnPrimary}>
            <Plus size={13} /> Продать билет
          </button>
        </div>
      </div>

      <div style={{ ...s.card, padding:0 }}>
        <Table headers={['#','Клиент','Телефон','Фильм / Сеанс','Места','Кол.','Сумма','Статус','Дата','']}>
          {filtered.map(b => {
            const sess = getSession(b.sessionId)
            const film = sess ? getFilm(sess.filmId) : null
            const [bv, bl] = STATUS_BADGE[b.status] || ['gray', b.status]
            return (
              <Tr key={b.id}>
                <Td><span style={{ color:'var(--tx2)', fontSize:'12px' }}>#{b.id}</span></Td>
                <Td><span style={{ fontWeight:600 }}>{b.client}</span></Td>
                <Td><span style={{ fontSize:'12px', color:'var(--tx2)' }}>{b.phone}</span></Td>
                <Td>
                  <span style={{ fontSize:'12px' }}>{film?.icon} {film?.title || '—'}</span>
                  <br />
                  <span style={{ fontSize:'11px', color:'var(--tx2)' }}>{sess?.time} {sess?.date}</span>
                </Td>
                <Td><span style={{ fontSize:'12px' }}>{b.seats}</span></Td>
                <Td><span style={{ fontWeight:600 }}>{b.tickets}</span></Td>
                <Td><span style={{ fontWeight:700 }}>{fmt(b.total)}</span></Td>
                <Td><Badge v={bv as any}>{bl}</Badge></Td>
                <Td><span style={{ fontSize:'12px', color:'var(--tx2)' }}>{b.date}</span></Td>
                <Td>
                  <button
                    onClick={() => showToast(`Билет #${b.id} отправлен на печать`)}
                    style={{ ...s.iconBtn }}
                    title="Печать"
                  >
                    <Printer size={13} />
                  </button>
                </Td>
              </Tr>
            )
          })}
        </Table>
      </div>

      <Modal open={sellOpen} onClose={() => setSellOpen(false)} title="Продажа билета"
        footer={
          <>
            <button onClick={() => setSellOpen(false)} style={s.btnOutline}>Отмена</button>
            <button onClick={handleSell} style={s.btnPrimary}>✓ Продать</button>
          </>
        }
      >
        <Field label="Клиент"><Input placeholder="Имя или телефон" /></Field>
        <Field label="Сеанс">
          <Select>
            {sessions.filter(s => s.date === '2026-03-16').map(sess => {
              const f = getFilm(sess.filmId)
              const h = sess.hallId === 1 ? 'IMAX' : sess.hallId === 2 ? 'VIP' : sess.hallId === 3 ? 'Зал №3' : '4DX'
              return <option key={sess.id}>{f?.title} · {sess.time} · {h} · {fmt(sess.price)}</option>
            })}
          </Select>
        </Field>
        <FormRow>
          <Field label="Ряд"><Input placeholder="A" /></Field>
          <Field label="Место(а)"><Input placeholder="5, 6" /></Field>
        </FormRow>
        <Field label="Оплата">
          <Select>
            <option>Наличные</option>
            <option>Карта</option>
            <option>QR / Mbank</option>
            <option>Онлайн</option>
          </Select>
        </Field>
      </Modal>
    </div>
  )
}
