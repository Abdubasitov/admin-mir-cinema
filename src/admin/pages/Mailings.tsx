import { useState } from 'react'
import { Link, Send, Eye, ExternalLink, TrendingUp, Clapperboard, Cake, Clock, Zap, CalendarDays, Bell } from 'lucide-react'
import { clients } from '../data'
import { Badge, Textarea, Field, Input, Select, FormRow, showToast, s } from '../components/UI'

const TRIGGERS = [
  { id: 'premiere', label: 'Анонс новой премьеры', desc: 'При добавлении нового фильма', Icon: Clapperboard, active: true },
  { id: 'birthday', label: 'День рождения', desc: 'Скидка 20% в день рождения', Icon: Cake, active: true },
  { id: 'lost_30', label: 'Не был 30 дней', desc: 'Напоминание неактивным клиентам', Icon: Clock, active: false },
  { id: 'promo', label: 'Флэш-акция', desc: 'Срочная рассылка об акции', Icon: Zap, active: true },
  { id: 'weekend', label: 'Афиша на выходные', desc: 'Каждую пятницу автоматически', Icon: CalendarDays, active: false },
  { id: 'reminder', label: 'Напоминание о сеансе', desc: 'За 2 часа до начала', Icon: Bell, active: true },
]

export default function Mailings() {
  const [triggerState, setTriggerState] = useState(TRIGGERS.map(t => t.active))
  const [instanceId, setInstanceId] = useState('')
  const [apiToken, setApiToken] = useState('')
  const [messageText, setMessageText] = useState('')
  const [audience, setAudience] = useState('all')
  const [channel, setChannel] = useState('WhatsApp')

  const toggleTrigger = (i: number) =>
    setTriggerState(prev => prev.map((v, j) => j === i ? !v : v))

  const stats = [
    { Icon: Send, label: 'Отправлено сегодня', value: '342' },
    { Icon: Eye, label: 'Открыто', value: '71%' },
    { Icon: ExternalLink, label: 'Переходы', value: '23%' },
    { Icon: TrendingUp, label: 'Продаж по рассылке', value: '48 000 сом' },
  ]

  const audienceCount = {
    all: clients.length,
    vip: clients.filter(c => c.segment === 'vip').length,
    regular: clients.filter(c => c.segment === 'regular').length,
    lost: clients.filter(c => c.segment === 'lost').length,
  }[audience] ?? clients.length

  return (
    <div>
      {/* Top row */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px', marginBottom:'16px' }}>
        {/* WhatsApp connect */}
        <div style={s.card}>
          <div style={s.cardTitle as any}>WhatsApp — Green API</div>
          <Field label="Instance ID">
            <Input value={instanceId} onChange={e => setInstanceId(e.target.value)} placeholder="1101XXXXXXXXX" />
          </Field>
          <Field label="API Token">
            <Input type="password" value={apiToken} onChange={e => setApiToken(e.target.value)} placeholder="••••••••••••••••" />
          </Field>
          <button
            onClick={() => showToast(instanceId && apiToken ? 'WhatsApp подключён!' : 'Введите Instance ID и Token', instanceId && apiToken ? 'success' : 'error')}
            style={{ ...s.btnPrimary, width:'100%', justifyContent:'center' }}
          >
            <Link size={14} /> Подключить WhatsApp
          </button>
        </div>

        {/* Stats */}
        <div style={s.card}>
          <div style={s.cardTitle as any}>Статистика рассылок</div>
          {stats.map(({ Icon, label, value }) => (
            <div key={label} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'14px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'9px' }}>
                <Icon size={14} color="var(--tx2)" />
                <span style={{ fontSize:'13px' }}>{label}</span>
              </div>
              <span style={{ fontWeight:700 }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Triggers */}
      <div style={{ ...s.card, marginBottom:'16px' }}>
        <div style={s.cardTitle as any}>Автоматические триггеры</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'12px' }}>
          {TRIGGERS.map(({ id, label, desc, Icon }, i) => {
            const on = triggerState[i]
            return (
              <div
                key={id}
                style={{
                  background:'var(--sf2)',
                  border:`1px solid ${on ? 'rgba(217,79,142,0.25)' : 'var(--br0)'}`,
                  borderRadius:'10px', padding:'14px',
                  display:'flex', gap:'12px', alignItems:'flex-start',
                  transition:'border-color .2s',
                }}
              >
                <div style={{
                  width:'34px', height:'34px',
                  background: on ? 'linear-gradient(135deg,var(--ac),var(--ac2))' : 'var(--sf3)',
                  borderRadius:'9px', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                  transition:'background .2s',
                }}>
                  <Icon size={16} color={on ? 'white' : 'var(--tx2)'} />
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:'13px', marginBottom:'3px' }}>{label}</div>
                  <div style={{ fontSize:'11px', color:'var(--tx2)', marginBottom:'8px' }}>{desc}</div>
                  <Badge v={on ? 'green' : 'gray'}>{on ? 'Активно' : 'Выкл'}</Badge>
                </div>
                <label style={{ cursor:'pointer', flexShrink:0 }}>
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggleTrigger(i)}
                    style={{ width:'auto', cursor:'pointer' }}
                  />
                </label>
              </div>
            )
          })}
        </div>
      </div>

      {/* Manual send */}
      <div style={s.card}>
        <div style={s.cardTitle as any}>Ручная рассылка</div>
        <FormRow>
          <Field label="Аудитория">
            <Select value={audience} onChange={e => setAudience(e.target.value)}>
              <option value="all">Все клиенты</option>
              <option value="vip">VIP</option>
              <option value="regular">Активные</option>
              <option value="lost">Неактивные 30+ дней</option>
            </Select>
          </Field>
          <Field label="Канал">
            <Select value={channel} onChange={e => setChannel(e.target.value)}>
              <option>WhatsApp</option>
              <option>SMS</option>
              <option>Email</option>
            </Select>
          </Field>
        </FormRow>
        <Field label="Текст сообщения">
          <Textarea
            rows={4}
            value={messageText}
            onChange={e => setMessageText(e.target.value)}
            placeholder="Привет, {имя}! 🎬 В КиноМир — новая премьера…"
          />
        </Field>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <span style={{ fontSize:'12px', color:'var(--tx2)' }}>
            Получателей: <strong style={{ color:'var(--tx)' }}>{audienceCount}</strong>
          </span>
          <button
            onClick={() => {
              if (!messageText.trim()) { showToast('Введите текст сообщения', 'error'); return }
              showToast(`Рассылка отправлена ${audienceCount} получателям!`)
              setMessageText('')
            }}
            style={s.btnPrimary}
          >
            <Send size={13} /> Отправить рассылку
          </button>
        </div>
      </div>
    </div>
  )
}
