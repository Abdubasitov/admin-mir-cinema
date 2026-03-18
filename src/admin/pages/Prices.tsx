import { useState } from 'react'
import { Save, Plus } from 'lucide-react'
import { prices } from '../data'
import { Badge, showToast, s } from '../components/UI'

export default function Prices() {
  const [priceData, setPriceData] = useState(prices.map(p => ({ ...p })))

  const updatePrice = (id: number, field: 'weekday' | 'weekend' | 'morning', val: number) => {
    setPriceData(prev => prev.map(p => p.id === id ? { ...p, [field]: val } : p))
  }

  const discounts = [
    { icon: '👶', name: 'Детский билет', desc: '50% от базовой цены', active: true },
    { icon: '🎓', name: 'Студент (с уд.)', desc: '−30%', active: true },
    { icon: '👴', name: 'Пенсионер', desc: '−40%', active: true },
    { icon: '👨‍👩‍👧‍👦', name: 'Семейный (4 чел.)', desc: '−15%', active: false },
  ]

  const promos = [
    { name: 'Вторник — День кино', desc: '−20% на все', active: true },
    { name: 'Ночной сеанс (00:00+)', desc: '−10%', active: true },
    { name: 'День рождения (±7 дней)', desc: '−25%', active: false },
    { name: 'Флэш-акция (3 часа)', desc: '−30%', active: false },
  ]

  const [discountState, setDiscountState] = useState(discounts.map(d => d.active))
  const [promoState, setPromoState] = useState(promos.map(p => p.active))

  return (
    <div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px' }}>
        <span style={{ color:'var(--tx2)', fontSize:'13px' }}>Матрица цен по типам залов и времени суток</span>
        <button onClick={() => showToast('Все цены сохранены!')} style={s.btnPrimary}>
          <Save size={13} /> Сохранить все
        </button>
      </div>

      {/* Price Table */}
      <div style={{ ...s.card, marginBottom:'16px' }}>
        <div style={s.cardTitle as any}>Базовые цены (сом)</div>
        <div style={{ overflowX:'auto' }}>
          <table style={s.table}>
            <thead>
              <tr>
                {['Тип зала', 'Будни', 'Выходные', 'Утренние (до 12:00)', ''].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {priceData.map(p => (
                <tr key={p.id} style={{ borderBottom:'1px solid var(--br0)' }}>
                  <td style={{ ...s.td, fontWeight:700 }}>{p.type}</td>
                  <td style={s.td}>
                    <input
                      type="number"
                      value={p.weekday}
                      onChange={e => updatePrice(p.id, 'weekday', +e.target.value)}
                      style={{ ...s.input, width:'100px' }}
                    />
                  </td>
                  <td style={s.td}>
                    <input
                      type="number"
                      value={p.weekend}
                      onChange={e => updatePrice(p.id, 'weekend', +e.target.value)}
                      style={{ ...s.input, width:'100px' }}
                    />
                  </td>
                  <td style={s.td}>
                    <input
                      type="number"
                      value={p.morning}
                      onChange={e => updatePrice(p.id, 'morning', +e.target.value)}
                      style={{ ...s.input, width:'100px' }}
                    />
                  </td>
                  <td style={s.td}>
                    <button
                      onClick={() => showToast(`${p.type} — обновлено`)}
                      style={{ ...s.btnOutline, ...s.btnSm }}
                    >
                      <Save size={11} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
        {/* Discounts */}
        <div style={s.card}>
          <div style={s.cardTitle as any}>Льготные категории</div>
          {discounts.map((d, i) => (
            <div key={d.name} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: i < discounts.length - 1 ? '14px' : 0 }}>
              <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                <span style={{ fontSize:'20px' }}>{d.icon}</span>
                <div>
                  <div style={{ fontWeight:600, fontSize:'13px' }}>{d.name}</div>
                  <div style={{ fontSize:'11px', color:'var(--tx2)' }}>{d.desc}</div>
                </div>
              </div>
              <label style={{ display:'flex', alignItems:'center', gap:'6px', cursor:'pointer', fontSize:'12px' }}>
                <input
                  type="checkbox"
                  checked={discountState[i]}
                  onChange={() => setDiscountState(prev => prev.map((v, j) => j === i ? !v : v))}
                  style={{ width:'auto' }}
                />
                <span style={{ color: discountState[i] ? 'var(--grn)' : 'var(--tx2)' }}>
                  {discountState[i] ? 'Активно' : 'Выкл'}
                </span>
              </label>
            </div>
          ))}
        </div>

        {/* Promos */}
        <div style={s.card}>
          <div style={s.cardTitle as any}>Акции и скидки</div>
          {promos.map((p, i) => (
            <div key={p.name} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: i < promos.length - 1 ? '14px' : '12px' }}>
              <div>
                <div style={{ fontWeight:600, fontSize:'13px' }}>{p.name}</div>
                <div style={{ fontSize:'11px', color:'var(--tx2)' }}>{p.desc}</div>
              </div>
              <label style={{ display:'flex', alignItems:'center', gap:'6px', cursor:'pointer', fontSize:'12px' }}>
                <input
                  type="checkbox"
                  checked={promoState[i]}
                  onChange={() => setPromoState(prev => prev.map((v, j) => j === i ? !v : v))}
                  style={{ width:'auto' }}
                />
                <span style={{ color: promoState[i] ? 'var(--grn)' : 'var(--tx2)' }}>
                  {promoState[i] ? 'Вкл' : 'Выкл'}
                </span>
              </label>
            </div>
          ))}
          <button
            onClick={() => showToast('Функция в разработке')}
            style={{ ...s.btnOutline, width:'100%', justifyContent:'center', marginTop:'4px' }}
          >
            <Plus size={13} /> Создать акцию
          </button>
        </div>
      </div>
    </div>
  )
}
