import { useState, useEffect } from 'react'
import { Monitor, Plus, Trash2, PenLine, Eye, EyeOff, MoveUp, MoveDown, X, Check } from 'lucide-react'

interface Ad {
  id: number
  title: string
  description: string
  image_url: string
  link_url: string
  link_text: string
  bg_color: string
  active: boolean
}

const STORAGE_KEY = 'kinomir_ads'

const DEFAULT_ADS: Ad[] = [
  {
    id: 1,
    title: '🍿 Бар «КиноМир» — скидка 15%',
    description: 'Попкорн, напитки и снеки по специальной цене при покупке билета онлайн.',
    image_url: '',
    link_url: '#',
    link_text: 'Подробнее',
    bg_color: 'linear-gradient(90deg, #1a0010 0%, #3d0020 50%, #1a0010 100%)',
    active: true,
  },
]

const BG_PRESETS = [
  { label: 'Красный', value: 'linear-gradient(90deg, #1a0010 0%, #3d0020 50%, #1a0010 100%)' },
  { label: 'Синий', value: 'linear-gradient(90deg, #00112b 0%, #002860 50%, #00112b 100%)' },
  { label: 'Тёмно-зелёный', value: 'linear-gradient(90deg, #011a10 0%, #013d20 50%, #011a10 100%)' },
  { label: 'Пурпурный', value: 'linear-gradient(90deg, #130026 0%, #2d0055 50%, #130026 100%)' },
  { label: 'Золотой', value: 'linear-gradient(90deg, #1a1200 0%, #3d2a00 50%, #1a1200 100%)' },
  { label: 'Тёмный', value: 'linear-gradient(90deg, #0d0d0d 0%, #1a1a1a 50%, #0d0d0d 100%)' },
]

const EMPTY_AD: Omit<Ad, 'id'> = {
  title: '',
  description: '',
  image_url: '',
  link_url: '',
  link_text: 'Подробнее',
  bg_color: BG_PRESETS[0].value,
  active: true,
}

function S(style: React.CSSProperties): React.CSSProperties { return style }

export default function Ads() {
  const [ads, setAds] = useState<Ad[]>([])
  const [editing, setEditing] = useState<Ad | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      setAds(stored ? JSON.parse(stored) : DEFAULT_ADS)
    } catch {
      setAds(DEFAULT_ADS)
    }
  }, [])

  const persist = (updated: Ad[]) => {
    setAds(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    // Уведомляем другие вкладки (сайт)
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY, newValue: JSON.stringify(updated) }))
  }

  const saveEdit = () => {
    if (!editing) return
    if (!editing.title.trim()) return
    const updated = isNew
      ? [...ads, { ...editing, id: Date.now() }]
      : ads.map(a => a.id === editing.id ? editing : a)
    persist(updated)
    setEditing(null)
    setIsNew(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const deleteAd = (id: number) => {
    persist(ads.filter(a => a.id !== id))
  }

  const toggleActive = (id: number) => {
    persist(ads.map(a => a.id === id ? { ...a, active: !a.active } : a))
  }

  const moveUp = (idx: number) => {
    if (idx === 0) return
    const next = [...ads]
    ;[next[idx - 1], next[idx]] = [next[idx], next[idx - 1]]
    persist(next)
  }

  const moveDown = (idx: number) => {
    if (idx === ads.length - 1) return
    const next = [...ads]
    ;[next[idx], next[idx + 1]] = [next[idx + 1], next[idx]]
    persist(next)
  }

  const startNew = () => {
    setEditing({ ...EMPTY_AD, id: 0 })
    setIsNew(true)
  }

  const cancelEdit = () => {
    setEditing(null)
    setIsNew(false)
  }

  return (
    <div>
      {/* Header row */}
      <div style={S({ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'24px' })}>
        <div>
          <h1 style={S({ fontSize:'20px', fontWeight:800, letterSpacing:'-0.4px', marginBottom:'4px' })}>Рекламные баннеры</h1>
          <p style={S({ fontSize:'13px', color:'var(--tx2)' })}>Баннеры отображаются на сайте под шапкой. Изменения применяются сразу.</p>
        </div>
        <div style={S({ display:'flex', gap:'8px', alignItems:'center' })}>
          {saved && (
            <span style={S({ display:'flex', alignItems:'center', gap:'5px', fontSize:'12px', color:'var(--grn)', fontWeight:600 })}>
              <Check size={13} /> Сохранено
            </span>
          )}
          <button
            onClick={startNew}
            style={S({ display:'inline-flex', alignItems:'center', gap:'6px', padding:'9px 18px', borderRadius:'9px', fontSize:'13px', fontWeight:700, background:'linear-gradient(135deg,var(--ac),var(--ac2))', color:'white', border:'none', cursor:'pointer', fontFamily:'var(--fn)' })}
          >
            <Plus size={14} /> Добавить баннер
          </button>
        </div>
      </div>

      {/* Preview strip */}
      {ads.filter(a => a.active).length > 0 && (
        <div style={S({ marginBottom:'24px', borderRadius:'12px', overflow:'hidden', border:'1px solid var(--br1)' })}>
          <div style={S({ fontSize:'11px', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase', color:'var(--tx2)', padding:'8px 16px', background:'var(--sf1)', borderBottom:'1px solid var(--br0)' })}>
            Предпросмотр (первый активный)
          </div>
          {(() => {
            const ad = ads.find(a => a.active)
            if (!ad) return null
            return (
              <div style={S({ background: ad.bg_color, padding:'10px 20px', display:'flex', alignItems:'center', gap:'12px', flexWrap:'wrap' })}>
                {ad.image_url && <img src={ad.image_url} alt="" style={S({ height:'30px', borderRadius:'4px', objectFit:'contain' })} />}
                <span style={S({ fontSize:'11px', color:'#888', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', padding:'1px 6px', borderRadius:'3px', letterSpacing:'1px', textTransform:'uppercase' })}>Реклама</span>
                <strong style={S({ fontSize:'13px', color:'#fff', fontWeight:700 })}>{ad.title}</strong>
                {ad.description && <span style={S({ fontSize:'12px', color:'#ccc' })}>{ad.description}</span>}
                {ad.link_text && (
                  <span style={S({ fontSize:'12px', fontWeight:700, padding:'4px 12px', borderRadius:'6px', background:'#e8192c', color:'#fff' })}>{ad.link_text}</span>
                )}
              </div>
            )
          })()}
        </div>
      )}

      {/* List */}
      {ads.length === 0 ? (
        <div style={S({ textAlign:'center', padding:'60px 20px', color:'var(--tx2)' })}>
          <Monitor size={40} style={S({ margin:'0 auto 12px', opacity:.3 })} />
          <div style={S({ fontSize:'14px' })}>Баннеров пока нет</div>
          <div style={S({ fontSize:'12px', marginTop:'4px' })}>Нажмите «Добавить баннер» чтобы создать первый</div>
        </div>
      ) : (
        <div style={S({ display:'flex', flexDirection:'column', gap:'10px' })}>
          {ads.map((ad, idx) => (
            <div
              key={ad.id}
              style={S({
                background:'var(--sf0)', border:`1px solid ${ad.active ? 'var(--br1)' : 'var(--br0)'}`,
                borderRadius:'12px', overflow:'hidden', opacity: ad.active ? 1 : 0.55,
                transition:'opacity .2s',
              })}
            >
              {/* Color strip */}
              <div style={S({ height:'4px', background: ad.bg_color })} />
              <div style={S({ padding:'14px 16px', display:'flex', alignItems:'center', gap:'12px' })}>
                {/* Order buttons */}
                <div style={S({ display:'flex', flexDirection:'column', gap:'2px', flexShrink:0 })}>
                  <button onClick={() => moveUp(idx)} disabled={idx===0} style={S({ background:'none', border:'none', padding:'2px', cursor:'pointer', color: idx===0 ? 'var(--br2)' : 'var(--tx2)', display:'flex' })}>
                    <MoveUp size={13} />
                  </button>
                  <button onClick={() => moveDown(idx)} disabled={idx===ads.length-1} style={S({ background:'none', border:'none', padding:'2px', cursor:'pointer', color: idx===ads.length-1 ? 'var(--br2)' : 'var(--tx2)', display:'flex' })}>
                    <MoveDown size={13} />
                  </button>
                </div>

                {/* Info */}
                <div style={S({ flex:1, minWidth:0 })}>
                  <div style={S({ display:'flex', alignItems:'center', gap:'8px', marginBottom:'2px' })}>
                    <span style={S({ fontSize:'14px', fontWeight:700, color:'var(--tx)' })}>{ad.title || <em style={S({color:'var(--tx2)'})}>(без названия)</em>}</span>
                    {!ad.active && <span style={S({ fontSize:'10px', letterSpacing:'1px', textTransform:'uppercase', color:'var(--tx2)', background:'var(--sf2)', padding:'1px 6px', borderRadius:'4px' })}>скрыт</span>}
                  </div>
                  {ad.description && <div style={S({ fontSize:'12px', color:'var(--tx2)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' })}>{ad.description}</div>}
                  {ad.link_url && <div style={S({ fontSize:'11px', color:'var(--ac3)', marginTop:'2px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' })}>{ad.link_url}</div>}
                </div>

                {/* Actions */}
                <div style={S({ display:'flex', gap:'6px', flexShrink:0 })}>
                  <button
                    onClick={() => toggleActive(ad.id)}
                    title={ad.active ? 'Скрыть' : 'Показать'}
                    style={S({ width:'32px', height:'32px', borderRadius:'8px', background:'var(--sf2)', border:'1px solid var(--br1)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color: ad.active ? 'var(--grn)' : 'var(--tx2)' })}
                  >
                    {ad.active ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                  <button
                    onClick={() => { setEditing(ad); setIsNew(false) }}
                    title="Редактировать"
                    style={S({ width:'32px', height:'32px', borderRadius:'8px', background:'var(--sf2)', border:'1px solid var(--br1)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--tx2)' })}
                  >
                    <PenLine size={14} />
                  </button>
                  <button
                    onClick={() => deleteAd(ad.id)}
                    title="Удалить"
                    style={S({ width:'32px', height:'32px', borderRadius:'8px', background:'var(--sf2)', border:'1px solid var(--br1)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--red)' })}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div
          style={S({ position:'fixed', inset:0, background:'rgba(0,0,0,0.6)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:999, padding:'20px' })}
          onClick={e => { if (e.target === e.currentTarget) cancelEdit() }}
        >
          <div style={S({ background:'var(--sf0)', border:'1px solid var(--br1)', borderRadius:'16px', width:'100%', maxWidth:'560px', overflow:'hidden', boxShadow:'0 24px 80px rgba(0,0,0,0.6)' })}>
            {/* Modal header */}
            <div style={S({ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 22px', borderBottom:'1px solid var(--br0)' })}>
              <div style={S({ fontWeight:800, fontSize:'16px' })}>{isNew ? 'Новый баннер' : 'Редактировать баннер'}</div>
              <button onClick={cancelEdit} style={S({ background:'none', border:'none', cursor:'pointer', color:'var(--tx2)', display:'flex' })}>
                <X size={18} />
              </button>
            </div>

            {/* Preview */}
            <div style={S({ background: editing.bg_color, padding:'10px 20px', display:'flex', alignItems:'center', gap:'10px', flexWrap:'wrap', borderBottom:'1px solid var(--br0)' })}>
              {editing.image_url && <img src={editing.image_url} alt="" style={S({ height:'28px', borderRadius:'4px', objectFit:'contain' })} onError={e => { (e.target as HTMLImageElement).style.display='none' }} />}
              <span style={S({ fontSize:'10px', color:'#888', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', padding:'1px 5px', borderRadius:'3px', letterSpacing:'1px', textTransform:'uppercase' })}>Реклама</span>
              <strong style={S({ fontSize:'13px', color:'#fff', fontWeight:700 })}>{editing.title || 'Заголовок'}</strong>
              {editing.description && <span style={S({ fontSize:'12px', color:'#ccc' })}>{editing.description}</span>}
              {editing.link_text && <span style={S({ fontSize:'12px', fontWeight:700, padding:'3px 10px', borderRadius:'5px', background:'#e8192c', color:'#fff' })}>{editing.link_text}</span>}
            </div>

            {/* Form */}
            <div style={S({ padding:'22px', display:'flex', flexDirection:'column', gap:'14px' })}>
              {/* Title */}
              <label style={S({ display:'flex', flexDirection:'column', gap:'5px' })}>
                <span style={S({ fontSize:'11px', fontWeight:700, letterSpacing:'0.8px', color:'var(--tx2)', textTransform:'uppercase' })}>Заголовок *</span>
                <input
                  value={editing.title}
                  onChange={e => setEditing({...editing, title: e.target.value})}
                  placeholder="🍿 Пример: Скидка 20% в баре"
                  style={S({ background:'var(--sf2)', border:'1px solid var(--br1)', borderRadius:'8px', padding:'9px 12px', fontSize:'13px', color:'var(--tx)', outline:'none', fontFamily:'var(--fn)' })}
                />
              </label>

              {/* Description */}
              <label style={S({ display:'flex', flexDirection:'column', gap:'5px' })}>
                <span style={S({ fontSize:'11px', fontWeight:700, letterSpacing:'0.8px', color:'var(--tx2)', textTransform:'uppercase' })}>Описание</span>
                <input
                  value={editing.description}
                  onChange={e => setEditing({...editing, description: e.target.value})}
                  placeholder="Краткий текст под заголовком"
                  style={S({ background:'var(--sf2)', border:'1px solid var(--br1)', borderRadius:'8px', padding:'9px 12px', fontSize:'13px', color:'var(--tx)', outline:'none', fontFamily:'var(--fn)' })}
                />
              </label>

              {/* Link row */}
              <div style={S({ display:'grid', gridTemplateColumns:'1fr auto', gap:'10px' })}>
                <label style={S({ display:'flex', flexDirection:'column', gap:'5px' })}>
                  <span style={S({ fontSize:'11px', fontWeight:700, letterSpacing:'0.8px', color:'var(--tx2)', textTransform:'uppercase' })}>Ссылка (URL)</span>
                  <input
                    value={editing.link_url}
                    onChange={e => setEditing({...editing, link_url: e.target.value})}
                    placeholder="https://... или #"
                    style={S({ background:'var(--sf2)', border:'1px solid var(--br1)', borderRadius:'8px', padding:'9px 12px', fontSize:'13px', color:'var(--tx)', outline:'none', fontFamily:'var(--fn)' })}
                  />
                </label>
                <label style={S({ display:'flex', flexDirection:'column', gap:'5px' })}>
                  <span style={S({ fontSize:'11px', fontWeight:700, letterSpacing:'0.8px', color:'var(--tx2)', textTransform:'uppercase' })}>Текст кнопки</span>
                  <input
                    value={editing.link_text}
                    onChange={e => setEditing({...editing, link_text: e.target.value})}
                    placeholder="Подробнее"
                    style={S({ background:'var(--sf2)', border:'1px solid var(--br1)', borderRadius:'8px', padding:'9px 12px', fontSize:'13px', color:'var(--tx)', outline:'none', fontFamily:'var(--fn)', width:'130px' })}
                  />
                </label>
              </div>

              {/* Image URL */}
              <label style={S({ display:'flex', flexDirection:'column', gap:'5px' })}>
                <span style={S({ fontSize:'11px', fontWeight:700, letterSpacing:'0.8px', color:'var(--tx2)', textTransform:'uppercase' })}>URL изображения (необязательно)</span>
                <input
                  value={editing.image_url}
                  onChange={e => setEditing({...editing, image_url: e.target.value})}
                  placeholder="https://example.com/logo.png"
                  style={S({ background:'var(--sf2)', border:'1px solid var(--br1)', borderRadius:'8px', padding:'9px 12px', fontSize:'13px', color:'var(--tx)', outline:'none', fontFamily:'var(--fn)' })}
                />
              </label>

              {/* BG presets */}
              <div>
                <div style={S({ fontSize:'11px', fontWeight:700, letterSpacing:'0.8px', color:'var(--tx2)', textTransform:'uppercase', marginBottom:'7px' })}>Цвет фона</div>
                <div style={S({ display:'flex', gap:'8px', flexWrap:'wrap' })}>
                  {BG_PRESETS.map(p => (
                    <button
                      key={p.value}
                      onClick={() => setEditing({...editing, bg_color: p.value})}
                      title={p.label}
                      style={S({
                        width:'32px', height:'32px', borderRadius:'8px', background: p.value, border: editing.bg_color === p.value ? '2px solid var(--ac)' : '2px solid transparent',
                        cursor:'pointer', flexShrink:0, transition:'border .15s',
                      })}
                    />
                  ))}
                </div>
              </div>

              {/* Active toggle */}
              <label style={S({ display:'flex', alignItems:'center', gap:'10px', cursor:'pointer', userSelect:'none' })}>
                <div
                  onClick={() => setEditing({...editing, active: !editing.active})}
                  style={S({
                    width:'38px', height:'22px', borderRadius:'11px', background: editing.active ? 'var(--grn)' : 'var(--sf3)',
                    position:'relative', transition:'background .2s', cursor:'pointer', flexShrink:0,
                    border:'1px solid var(--br1)',
                  })}
                >
                  <span style={S({ position:'absolute', top:'3px', left: editing.active ? '17px' : '3px', width:'14px', height:'14px', borderRadius:'50%', background:'white', transition:'left .2s' })} />
                </div>
                <span style={S({ fontSize:'13px', color:'var(--tx3)' })}>Показывать на сайте</span>
              </label>
            </div>

            {/* Footer */}
            <div style={S({ padding:'14px 22px', borderTop:'1px solid var(--br0)', display:'flex', justifyContent:'flex-end', gap:'8px' })}>
              <button onClick={cancelEdit} style={S({ padding:'8px 18px', borderRadius:'8px', fontSize:'13px', fontWeight:600, background:'var(--sf2)', border:'1px solid var(--br1)', color:'var(--tx2)', cursor:'pointer', fontFamily:'var(--fn)' })}>
                Отмена
              </button>
              <button
                onClick={saveEdit}
                disabled={!editing.title.trim()}
                style={S({ padding:'8px 20px', borderRadius:'8px', fontSize:'13px', fontWeight:700, background:'linear-gradient(135deg,var(--ac),var(--ac2))', color:'white', border:'none', cursor: editing.title.trim() ? 'pointer' : 'not-allowed', opacity: editing.title.trim() ? 1 : 0.5, fontFamily:'var(--fn)' })}
              >
                {isNew ? 'Добавить' : 'Сохранить'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
