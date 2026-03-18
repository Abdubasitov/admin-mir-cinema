import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts'
import { TrendingUp, Ticket, Receipt, Building2, ArrowUpRight, ArrowDownRight, ArrowRight } from 'lucide-react'
import { films, sessions, bookings, barItems, halls, revenueWeekly, fmt, getFilm, getHall } from '../data'
import { StatCard, Badge, Progress, PeriodTabs, s } from '../components/UI'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background:'var(--sf2)', border:'1px solid var(--br2)', borderRadius:'8px', padding:'8px 12px', fontSize:'12px' }}>
      <div style={{ color:'var(--tx2)', marginBottom:'3px' }}>{label}</div>
      <div style={{ fontWeight:700, color:'var(--tx)' }}>{payload[0].value}k сом</div>
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [period, setPeriod] = useState('month')

  const todaySessions = sessions.filter(s => s.date === '2026-03-16')
  const revToday = todaySessions.reduce((a, s) => a + s.sold * s.price, 0)
  const tickets = bookings.filter(b => b.status !== 'cancelled').reduce((a, b) => a + b.tickets, 0)
  const validB = bookings.filter(b => b.status !== 'cancelled')
  const avgCheck = validB.length ? Math.round(validB.reduce((a, b) => a + b.total, 0) / validB.length) : 0

  const hallUtil = halls.map((h, i) => ({
    ...h, pct: [80, 65, 72, 55][i], today: [280, 65, 150, 100][i]
  }))

  const filmRevData = revenueWeekly

  const statusBadge = (status: string) => {
    const map: Record<string, [string, string]> = {
      confirmed: ['green', '✓ Подтверждён'],
      paid: ['blue', '💳 Оплачен'],
      booked: ['yellow', '📌 Забронирован'],
      cancelled: ['red', '✕ Отменён'],
    }
    const [v, label] = map[status] || ['gray', status]
    return <Badge v={v as any}>{label}</Badge>
  }

  return (
    <div>
      <PeriodTabs active={period} onChange={setPeriod} />

      {/* STAT CARDS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'14px', marginBottom:'20px' }}>
        <StatCard
          icon={<TrendingUp size={18} color="white" />}
          bg="linear-gradient(135deg,var(--ac),var(--ac2))"
          value={fmt(revToday)} label="Выручка сегодня"
          growth="↑ +14% к вчера" up
        />
        <StatCard
          icon={<Ticket size={18} color="white" />}
          bg="linear-gradient(135deg,#5b9cf6,#1a66e8)"
          value={tickets} label="Продано билетов"
          growth="↑ +8 за час" up
        />
        <StatCard
          icon={<Receipt size={18} color="white" />}
          bg="linear-gradient(135deg,var(--grn),#0faa77)"
          value={fmt(avgCheck)} label="Средний чек"
          growth="↑ +5%" up
        />
        <StatCard
          icon={<Building2 size={18} color="white" />}
          bg="linear-gradient(135deg,var(--ylw),var(--ac2))"
          value="74%" label="Заполняемость залов"
          growth="↓ −3% от нормы" up={false}
        />
      </div>

      {/* CHARTS ROW */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:'14px', marginBottom:'20px' }}>
        <div style={s.card}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
            <div style={s.cardTitle as any}>Выручка по дням</div>
            <Badge v="green"><ArrowUpRight size={10} /> +18% за неделю</Badge>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={filmRevData} margin={{ top:0, right:0, left:-30, bottom:0 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--ac)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--ac)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--br0)" />
              <XAxis dataKey="day" tick={{ fill:'var(--tx2)', fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:'var(--tx2)', fontSize:10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="value" stroke="var(--ac)" strokeWidth={2} fill="url(#rev)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={s.card}>
          <div style={{ ...s.cardTitle }}>Заполняемость залов</div>
          {hallUtil.map((h, i) => (
            <div key={h.id} style={{ marginBottom: i < hallUtil.length - 1 ? '14px' : 0 }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'12px', marginBottom:'6px' }}>
                <span style={{ fontWeight:600 }}>{h.name}</span>
                <span style={{ color:'var(--tx2)' }}>{h.pct}%</span>
              </div>
              <Progress value={h.pct} />
            </div>
          ))}
        </div>
      </div>

      {/* TOP FILMS + TODAY SESSIONS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'14px', marginBottom:'20px' }}>
        <div style={s.card}>
          <div style={s.cardTitle as any}>Топ фильмы по выручке</div>
          <table style={s.table}>
            <thead>
              <tr>
                {['#','Фильм','Билетов','Выручка','Рейтинг'].map(h => <th key={h} style={s.th}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {films.filter(f => f.status === 'active').map((f, i) => {
                const tkts = [592, 105, 230, 100, 180, 95][i] || 0
                const rev = [384800, 126000, 115000, 90000, 162000, 76000][i] || 0
                return (
                  <tr key={f.id} style={{ borderBottom:'1px solid var(--br0)' }}>
                    <td style={s.td}><Badge v="pink">{i + 1}</Badge></td>
                    <td style={s.td}>
                      <div style={{ fontWeight:600 }}>{f.title}</div>
                      <div style={{ fontSize:'11px', color:'var(--tx2)' }}>{f.genre} · {f.duration} мин</div>
                    </td>
                    <td style={{ ...s.td, fontWeight:600 }}>{tkts}</td>
                    <td style={{ ...s.td, fontWeight:700 }}>{fmt(rev)}</td>
                    <td style={s.td}><Badge v="yellow">⭐ {f.rating}</Badge></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div style={s.card}>
          <div style={s.cardTitle as any}>Сеансы сегодня</div>
          {todaySessions.map((sess, i) => {
            const film = getFilm(sess.filmId)
            const hall = getHall(sess.hallId)
            const tot = (hall?.rows || 0) * (hall?.cols || 0) || 375
            const pct = Math.round(sess.sold / tot * 100)
            const bc = pct >= 100 ? 'red' : pct > 70 ? 'yellow' : 'green'
            return (
              <div key={sess.id} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingBottom:'12px', marginBottom: i < todaySessions.length - 1 ? '12px' : 0, borderBottom: i < todaySessions.length - 1 ? '1px solid var(--br0)' : 'none' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                  <span style={{ fontSize:'26px' }}>{film?.icon}</span>
                  <div>
                    <div style={{ fontWeight:600, fontSize:'13px' }}>{film?.title}</div>
                    <div style={{ fontSize:'11px', color:'var(--tx2)' }}>{sess.time} · {hall?.name}</div>
                  </div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontWeight:700, fontSize:'13px' }}>{sess.sold}/{tot}</div>
                  <Badge v={bc as any}>{pct}%</Badge>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* BOOKINGS + BAR */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'14px' }}>
        <div style={s.card}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
            <div style={s.cardTitle as any}>Последние бронирования</div>
            <button
              onClick={() => navigate('/admin/bookings')}
              style={{ display:'inline-flex', alignItems:'center', gap:'5px', padding:'6px 12px', borderRadius:'8px', fontSize:'12px', fontWeight:600, background:'transparent', border:'1px solid var(--br1)', color:'var(--tx2)', cursor:'pointer', fontFamily:'var(--fn)' }}
            >
              Все <ArrowRight size={12} />
            </button>
          </div>
          <table style={s.table}>
            <thead><tr>{['Клиент','Фильм','Сумма','Статус'].map(h => <th key={h} style={s.th}>{h}</th>)}</tr></thead>
            <tbody>
              {bookings.slice(0, 5).map(b => {
                const sess = sessions.find(s => s.id === b.sessionId)
                const film = sess ? getFilm(sess.filmId) : null
                return (
                  <tr key={b.id} style={{ borderBottom:'1px solid var(--br0)' }}>
                    <td style={{ ...s.td, fontWeight:600 }}>{b.client.split(' ').slice(0,2).join(' ')}</td>
                    <td style={{ ...s.td, fontSize:'12px' }}>{film?.title || '—'}</td>
                    <td style={{ ...s.td, fontWeight:700 }}>{fmt(b.total)}</td>
                    <td style={s.td}>{statusBadge(b.status)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div style={s.card}>
          <div style={s.cardTitle as any}>Продажи бара</div>
          {barItems.slice(0, 5).map(item => {
            const sold = Math.round(item.sold * 0.15)
            return (
              <div key={item.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'12px' }}>
                <div>
                  <div style={{ fontWeight:600, fontSize:'13px' }}>{item.name}</div>
                  <div style={{ fontSize:'11px', color:'var(--tx2)' }}>{item.category}</div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontWeight:700, fontSize:'13px' }}>{fmt(item.price * sold)}</div>
                  <div style={{ fontSize:'11px', color:'var(--tx2)' }}>{sold} шт</div>
                </div>
              </div>
            )
          })}
          <div style={{ height:'1px', background:'var(--br0)', margin:'12px 0' }} />
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ color:'var(--tx2)', fontSize:'12px' }}>Итого бар</span>
            <span style={{ fontWeight:800, fontSize:'15px' }}>{fmt(barItems.reduce((a, i) => a + i.price * Math.round(i.sold * 0.15), 0))}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
