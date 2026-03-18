import { useState } from 'react'
import { Plus, Pencil, Popcorn, Coins, Percent } from 'lucide-react'
import { BarChart, Bar as ReBar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { barItems, fmt } from '../data'
import { StatCard, Badge, Progress, Modal, Field, Input, Select, FormRow, Table, Tr, Td, showToast, s } from '../components/UI'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background:'var(--sf2)', border:'1px solid var(--br2)', borderRadius:'8px', padding:'8px 12px', fontSize:'12px' }}>
      <div style={{ color:'var(--tx2)', marginBottom:'2px' }}>{label}</div>
      <div style={{ fontWeight:700 }}>{fmt(payload[0].value * 100)}</div>
    </div>
  )
}

export default function Bar() {
  const [addOpen, setAddOpen] = useState(false)

  const totalRev = barItems.reduce((a, i) => a + i.price * Math.round(i.sold * 0.15), 0)
  const totalProfit = barItems.reduce((a, i) => a + (i.price - i.cost) * Math.round(i.sold * 0.15), 0)
  const margin = Math.round(totalProfit / totalRev * 100)

  const chartData = [...barItems]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5)
    .map(i => ({
      name: i.name.split(' ')[0],
      value: Math.round(i.price * Math.round(i.sold * 0.15) / 100),
    }))

  const sortedItems = [...barItems].sort((a, b) => b.sold - a.sold)
  const maxSold = Math.round(sortedItems[0].sold * 0.15)

  return (
    <div>
      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'14px', marginBottom:'20px' }}>
        <StatCard icon={<Popcorn size={18} color="white" />} bg="linear-gradient(135deg,var(--ac2),#c45b20)" value={fmt(totalRev)} label="Выручка бара сегодня" growth="↑ +12%" up />
        <StatCard icon={<Coins size={18} color="white" />} bg="linear-gradient(135deg,var(--grn),#0faa77)" value={fmt(totalProfit)} label="Прибыль бара" growth="↑ +9%" up />
        <StatCard icon={<Percent size={18} color="white" />} bg="linear-gradient(135deg,var(--ac3),#1a66e8)" value={`${margin}%`} label="Маржинальность" growth="Выше нормы" up />
      </div>

      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
        <span style={{ color:'var(--tx2)', fontSize:'13px' }}>Меню бара и продажи за сегодня</span>
        <button onClick={() => setAddOpen(true)} style={s.btnPrimary}><Plus size={13} /> Добавить позицию</button>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px', marginBottom:'14px' }}>
        {/* Menu table */}
        <div style={{ ...s.card, padding:0 }}>
          <div style={{ padding:'16px 18px', borderBottom:'1px solid var(--br0)', fontSize:'14px', fontWeight:700, letterSpacing:'-0.2px' }}>
            Меню
          </div>
          <Table headers={['Позиция','Кат.','Цена','Себест.','Наценка','']}>
            {barItems.map(item => (
              <Tr key={item.id}>
                <Td><span style={{ fontWeight:600 }}>{item.name}</span></Td>
                <Td><Badge v="gray">{item.category}</Badge></Td>
                <Td><span style={{ fontWeight:700 }}>{fmt(item.price)}</span></Td>
                <Td><span style={{ fontSize:'12px', color:'var(--tx2)' }}>{fmt(item.cost)}</span></Td>
                <Td><Badge v="green">+{Math.round((item.price - item.cost) / item.cost * 100)}%</Badge></Td>
                <Td>
                  <button style={s.iconBtn} onClick={() => showToast(`Редактирование: ${item.name}`)}>
                    <Pencil size={13} />
                  </button>
                </Td>
              </Tr>
            ))}
          </Table>
        </div>

        {/* Top sales */}
        <div style={s.card}>
          <div style={{ ...s.cardTitle, marginBottom:'16px' }}>Топ продаж сегодня</div>
          {sortedItems.map((item, idx) => {
            const sold = Math.round(item.sold * 0.15)
            const pct = Math.round(sold / maxSold * 100)
            const gradients = [
              'linear-gradient(90deg,var(--ac),var(--ac2))',
              'linear-gradient(90deg,var(--ac3),#1a66e8)',
              'linear-gradient(90deg,var(--grn),#0faa77)',
            ]
            return (
              <div key={item.id} style={{ marginBottom: idx < sortedItems.length - 1 ? '14px' : 0 }}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'13px', marginBottom:'5px' }}>
                  <span style={{ fontWeight:600 }}>{item.name}</span>
                  <span style={{ color:'var(--tx2)' }}>{sold} шт · {fmt(item.price * sold)}</span>
                </div>
                <Progress value={pct} color={gradients[idx % 3]} />
              </div>
            )
          })}
        </div>
      </div>

      {/* Chart */}
      <div style={s.card}>
        <div style={{ ...s.cardTitle, marginBottom:'16px' }}>Выручка по позициям (тыс. сом)</div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={chartData} margin={{ top:0, right:0, left:-30, bottom:0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--br0)" vertical={false} />
            <XAxis dataKey="name" tick={{ fill:'var(--tx2)', fontSize:11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill:'var(--tx2)', fontSize:10 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <ReBar dataKey="value" fill="var(--ac2)" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Добавить позицию в бар"
        footer={
          <>
            <button onClick={() => setAddOpen(false)} style={s.btnOutline}>Отмена</button>
            <button onClick={() => { showToast('Позиция добавлена!'); setAddOpen(false) }} style={s.btnPrimary}>Добавить</button>
          </>
        }
      >
        <Field label="Название"><Input placeholder="Попкорн XXL" /></Field>
        <FormRow>
          <Field label="Категория">
            <Select><option>Еда</option><option>Напиток</option><option>Комбо</option><option>Кофе</option></Select>
          </Field>
          <Field label="Цена продажи (сом)"><Input type="number" placeholder="300" /></Field>
        </FormRow>
        <Field label="Себестоимость (сом)"><Input type="number" placeholder="100" /></Field>
      </Modal>
    </div>
  )
}
