import { useState } from 'react'
import { Plus, Pencil, TrendingDown, TrendingUp, BarChart2 } from 'lucide-react'
import { expenses, fmt } from '../data'
import { StatCard, Badge, Modal, Field, Input, Select, FormRow, Table, Tr, Td, showToast, s } from '../components/UI'

export default function Expenses() {
  const [addOpen, setAddOpen] = useState(false)
  const [expenseList, setExpenseList] = useState(expenses)

  const totalExp = expenseList.reduce((a, e) => a + e.amount, 0)
  const revenue = 2340000
  const profit = revenue - totalExp

  return (
    <div>
      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'14px', marginBottom:'20px' }}>
        <StatCard
          icon={<TrendingDown size={18} color="white" />}
          bg="linear-gradient(135deg,var(--red),#a83250)"
          value={fmt(totalExp)} label="Расходов за март"
          growth="↑ +8% к февралю" up={false}
        />
        <StatCard
          icon={<TrendingUp size={18} color="white" />}
          bg="linear-gradient(135deg,var(--grn),#0faa77)"
          value={fmt(revenue)} label="Выручка за март"
          growth="↑ +22%" up
        />
        <StatCard
          icon={<BarChart2 size={18} color="white" />}
          bg="linear-gradient(135deg,var(--ac3),#1a66e8)"
          value={fmt(profit)} label="Чистая прибыль"
          growth={`${Math.round(profit / revenue * 100)}% маржа`} up
        />
      </div>

      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
        <span style={{ color:'var(--tx2)', fontSize:'13px' }}>Все статьи расходов за март 2026</span>
        <button onClick={() => setAddOpen(true)} style={s.btnPrimary}><Plus size={13} /> Добавить расход</button>
      </div>

      <div style={{ ...s.card, padding:0 }}>
        <Table headers={['Наименование','Сумма','Дата','Категория','Тип','']}>
          {expenseList.map(e => (
            <Tr key={e.id}>
              <Td><span style={{ fontWeight:600 }}>{e.name}</span></Td>
              <Td><span style={{ fontWeight:700, color:'var(--red)' }}>{fmt(e.amount)}</span></Td>
              <Td><span style={{ fontSize:'12px', color:'var(--tx2)' }}>{e.date}</span></Td>
              <Td><Badge v="gray">{e.category}</Badge></Td>
              <Td>
                {e.recurring
                  ? <Badge v="blue">Регулярный</Badge>
                  : <Badge v="gray">Разовый</Badge>}
              </Td>
              <Td>
                <button style={s.iconBtn} onClick={() => showToast(`Редактирование: ${e.name}`)}>
                  <Pencil size={13} />
                </button>
              </Td>
            </Tr>
          ))}
        </Table>
      </div>

      {/* Summary */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'10px', marginTop:'14px' }}>
        {Object.entries(
          expenseList.reduce((acc, e) => {
            acc[e.category] = (acc[e.category] || 0) + e.amount
            return acc
          }, {} as Record<string, number>)
        ).map(([cat, total]) => (
          <div key={cat} style={{ ...s.cardSm, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <div style={{ fontSize:'12px', color:'var(--tx2)' }}>{cat}</div>
              <div style={{ fontWeight:700, fontSize:'14px', marginTop:'2px' }}>{fmt(total)}</div>
            </div>
            <div style={{ fontSize:'11px', color:'var(--tx2)' }}>
              {Math.round(total / totalExp * 100)}%
            </div>
          </div>
        ))}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Добавить расход"
        footer={
          <>
            <button onClick={() => setAddOpen(false)} style={s.btnOutline}>Отмена</button>
            <button onClick={() => { showToast('Расход добавлен'); setAddOpen(false) }} style={s.btnPrimary}>Сохранить</button>
          </>
        }
      >
        <Field label="Наименование"><Input placeholder="Описание расхода" /></Field>
        <FormRow>
          <Field label="Сумма (сом)"><Input type="number" placeholder="0" /></Field>
          <Field label="Дата"><Input type="date" defaultValue="2026-03-16" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Категория">
            <Select>
              <option>Аренда</option><option>Зарплата</option><option>Оборудование</option>
              <option>Бар</option><option>Маркетинг</option><option>Коммунальные</option><option>Прочее</option>
            </Select>
          </Field>
          <Field label="Тип">
            <Select><option>Разовый</option><option>Регулярный</option></Select>
          </Field>
        </FormRow>
      </Modal>
    </div>
  )
}
