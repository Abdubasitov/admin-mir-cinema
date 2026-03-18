import { ReactNode, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, CalendarDays, Ticket, Film, Armchair, Tag,
  Users, Megaphone, Receipt, Popcorn, Bell, Plus, ChevronRight, Clapperboard, Monitor
} from 'lucide-react'
import { ToastProvider } from './UI'

const NAV = [
  { section: 'Главное', items: [
    { to: 'dashboard', label: 'Панель управления', Icon: LayoutDashboard },
    { to: 'schedule', label: 'Расписание сеансов', Icon: CalendarDays },
    { to: 'bookings', label: 'Бронирования', Icon: Ticket },
  ]},
  { section: 'Контент', items: [
    { to: 'films', label: 'Фильмы', Icon: Film },
    { to: 'halls', label: 'Залы и кресла', Icon: Armchair },
    { to: 'prices', label: 'Цены и категории', Icon: Tag },
    { to: 'ads', label: 'Рекламные баннеры', Icon: Monitor },
  ]},
  { section: 'Клиенты', items: [
    { to: 'clients', label: 'База клиентов', Icon: Users },
    { to: 'mailings', label: 'Рассылки', Icon: Megaphone },
  ]},
  { section: 'Финансы', items: [
    { to: 'expenses', label: 'Учёт расходов', Icon: Receipt },
    { to: 'bar', label: 'Бар / Допродажи', Icon: Popcorn },
  ]},
]

const PAGE_TITLES: Record<string, string> = {
  dashboard:'Панель управления', schedule:'Расписание сеансов', bookings:'Бронирования',
  films:'Фильмы', halls:'Залы и кресла', prices:'Цены и категории',
  clients:'База клиентов', mailings:'Рассылки', expenses:'Учёт расходов', bar:'Бар / Допродажи',
  ads:'Рекламные баннеры',
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const path = window.location.pathname.split('/admin/')[1] || 'dashboard'
  const [, rerender] = useState(0)

  return (
    <div style={{ display:'flex', minHeight:'100vh' }}>
      {/* SIDEBAR */}
      <aside style={{
        width:'258px', background:'var(--sf0)', borderRight:'1px solid var(--br0)',
        display:'flex', flexDirection:'column', position:'fixed', top:0, left:0, height:'100vh', zIndex:100,
      }}>
        {/* Logo */}
        <div style={{ padding:'22px 18px 18px', display:'flex', alignItems:'center', gap:'10px', borderBottom:'1px solid var(--br0)' }}>
          <div style={{ width:'36px', height:'36px', background:'linear-gradient(135deg,var(--ac),var(--ac2))', borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <Clapperboard size={18} color="white" />
          </div>
          <div>
            <div style={{ fontFamily:'var(--fn)', fontWeight:800, fontSize:'17px', letterSpacing:'-0.5px', lineHeight:1 }}>
              Кино
              <span style={{ fontFamily:'var(--fs)', fontStyle:'italic', fontWeight:400, fontSize:'20px', color:'var(--ac)' }}>Мир</span>
            </div>
            <div style={{ fontSize:'10px', color:'var(--tx2)', letterSpacing:'1px', marginTop:'2px' }}>ADMIN PANEL</div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex:1, padding:'10px 8px', overflowY:'auto' }}>
          {NAV.map(({ section, items }) => (
            <div key={section} style={{ marginBottom:'4px' }}>
              <div style={{ fontSize:'10px', fontWeight:700, letterSpacing:'1.8px', color:'var(--tx2)', textTransform:'uppercase', padding:'12px 10px 5px' }}>
                {section}
              </div>
              {items.map(({ to, label, Icon }) => (
                <NavLink
                  key={to}
                  to={`/admin/${to}`}
                  onClick={() => rerender(n => n + 1)}
                  style={({ isActive }) => ({
                    display:'flex', alignItems:'center', gap:'9px', padding:'9px 10px',
                    borderRadius:'9px', cursor:'pointer', fontSize:'13px', fontWeight:500,
                    transition:'all .18s', textDecoration:'none', marginBottom:'1px',
                    position:'relative',
                    color: isActive ? 'var(--tx)' : 'var(--tx2)',
                    background: isActive ? 'var(--sf2)' : 'transparent',
                  })}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span style={{ position:'absolute', left:0, top:'50%', transform:'translateY(-50%)', width:'3px', height:'18px', background:'linear-gradient(var(--ac),var(--ac2))', borderRadius:'0 3px 3px 0' }} />
                      )}
                      <Icon size={16} color={isActive ? 'var(--ac)' : 'var(--tx2)'} />
                      {label}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding:'10px', borderTop:'1px solid var(--br0)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'9px', padding:'9px', borderRadius:'9px', background:'var(--sf2)', cursor:'pointer' }}>
            <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:'linear-gradient(135deg,var(--ac),var(--ac2))', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'12px', flexShrink:0 }}>
              АД
            </div>
            <div>
              <div style={{ fontSize:'13px', fontWeight:600 }}>Администратор</div>
              <div style={{ fontSize:'10px', color:'var(--tx2)', marginTop:'1px' }}>Полный доступ</div>
            </div>
            <ChevronRight size={13} color="var(--tx2)" style={{ marginLeft:'auto' }} />
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div style={{ marginLeft:'258px', flex:1, display:'flex', flexDirection:'column' }}>
        {/* Topbar */}
        <header style={{ height:'60px', background:'var(--sf0)', borderBottom:'1px solid var(--br0)', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 26px', position:'sticky', top:0, zIndex:90 }}>
          <div style={{ fontSize:'15px', fontWeight:700, letterSpacing:'-0.2px' }}>
            {PAGE_TITLES[path] || 'КиноМир Admin'}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
            <button
              style={{ position:'relative', width:'34px', height:'34px', background:'var(--sf2)', border:'1px solid var(--br1)', borderRadius:'9px', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--tx2)' }}
              title="Уведомления"
            >
              <Bell size={15} />
              <span style={{ position:'absolute', top:'7px', right:'8px', width:'6px', height:'6px', background:'var(--ac)', borderRadius:'50%', border:'1.5px solid var(--sf0)' }} />
            </button>
            <button
              onClick={() => { navigate('/admin/schedule') }}
              style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'7px 14px', borderRadius:'8px', fontSize:'12px', fontWeight:600, background:'var(--sf2)', border:'1px solid var(--br1)', color:'var(--tx3)', cursor:'pointer', fontFamily:'var(--fn)' }}
            >
              <Plus size={13} /> Новый сеанс
            </button>
            <button
              onClick={() => { navigate('/admin/bookings') }}
              style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'8px 16px', borderRadius:'8px', fontSize:'13px', fontWeight:600, background:'linear-gradient(135deg,var(--ac),var(--ac2))', color:'white', border:'none', cursor:'pointer', fontFamily:'var(--fn)' }}
            >
              <Ticket size={13} /> Продать билет
            </button>
          </div>
        </header>

        {/* Content */}
        <main style={{ padding:'24px 28px', flex:1, animation:'pfade .2s ease' }}>
          <style>{`@keyframes pfade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>
          {children}
        </main>
      </div>

      <ToastProvider />
    </div>
  )
}
