import { useState } from 'react'
import { Plus, Star, Trash2, Save, PlayCircle, ExternalLink } from 'lucide-react'
import { films, Film } from '../data'
import { Modal, Field, Input, Select, Textarea, FormRow, Badge, showToast, s } from '../components/UI'

const STATUS_MAP = { active: ['green','В прокате'], upcoming: ['blue','Скоро'], archive: ['gray','Архив'] } as const

// ─── Утилита: YouTube/Vimeo → embed URL ─────────────────────────────────────
function getEmbedUrl(url: string): string | null {
  if (!url) return null
  // YouTube: youtu.be/ID  или  youtube.com/watch?v=ID  или  youtube.com/embed/ID
  const ytShort = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/)
  const ytLong  = url.match(/youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/)
  const ytEmbed = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/)
  const ytId = (ytShort || ytLong || ytEmbed)?.[1]
  if (ytId) return `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`

  // Vimeo: vimeo.com/ID
  const vimeo = url.match(/vimeo\.com\/(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`

  return null
}

// ─── Компонент модала трейлера ───────────────────────────────────────────────
function TrailerModal({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  const embedUrl = getEmbedUrl(url)
  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position:'fixed', inset:0,
        background:'rgba(0,0,0,0.92)',
        backdropFilter:'blur(10px)',
        zIndex:300,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        padding:'24px',
        animation:'mIn .2s ease',
      }}
    >
      <style>{`@keyframes mIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}`}</style>

      {/* Header */}
      <div style={{ width:'100%', maxWidth:'900px', display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'14px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
          <PlayCircle size={20} color="var(--ac)" />
          <span style={{ fontSize:'15px', fontWeight:700 }}>{title} — Трейлер</span>
        </div>
        <button
          onClick={onClose}
          style={{ background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.15)', color:'var(--tx)', width:'34px', height:'34px', borderRadius:'8px', cursor:'pointer', fontSize:'16px', display:'flex', alignItems:'center', justifyContent:'center' }}
        >
          ✕
        </button>
      </div>

      {/* Player */}
      <div style={{ width:'100%', maxWidth:'900px', aspectRatio:'16/9', borderRadius:'14px', overflow:'hidden', background:'#000', boxShadow:'0 0 60px rgba(217,79,142,0.25)' }}>
        {embedUrl ? (
          <iframe
            src={embedUrl}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            style={{ width:'100%', height:'100%', border:'none' }}
            title={`Трейлер: ${title}`}
          />
        ) : (
          // Не удалось распознать — предложим открыть напрямую
          <div style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'16px', color:'var(--tx3)' }}>
            <PlayCircle size={48} color="var(--tx2)" />
            <p style={{ fontSize:'14px' }}>Не удалось встроить видео</p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'9px 18px', borderRadius:'8px', background:'linear-gradient(135deg,var(--ac),var(--ac2))', color:'white', fontWeight:600, fontSize:'13px', textDecoration:'none' }}
            >
              <ExternalLink size={14} /> Открыть в новой вкладке
            </a>
          </div>
        )}
      </div>

      <p style={{ marginTop:'12px', fontSize:'11px', color:'var(--tx2)' }}>
        Нажмите за пределами видео или ✕ чтобы закрыть
      </p>
    </div>
  )
}

export default function Films() {
  const [editing, setEditing] = useState<Film | null>(null)
  const [editTrailer, setEditTrailer] = useState('')
  const [addOpen, setAddOpen] = useState(false)
  const [addTrailer, setAddTrailer] = useState('')
  const [trailerPreview, setTrailerPreview] = useState<{ url: string; title: string } | null>(null)

  const active = films.filter(f => f.status === 'active')
  const upcoming = films.filter(f => f.status === 'upcoming')

  const openEdit = (film: Film) => {
    setEditing(film)
    setEditTrailer(film.trailer || '')
  }

  const FilmCard = ({ film }: { film: Film }) => {
    const [sv, sl] = STATUS_MAP[film.status]
    return (
      <div
        onClick={() => openEdit(film)}
        style={{ background:'var(--sf1)', border:'1px solid var(--br1)', borderRadius:'var(--rl)', overflow:'hidden', cursor:'pointer', transition:'all .2s', position:'relative' }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'rgba(217,79,142,0.3)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = '' }}
      >
        <div style={{ height:'150px', background:'var(--sf2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'56px', borderBottom:'1px solid var(--br0)', position:'relative' }}>
          {film.icon}
          {/* Play overlay если есть трейлер */}
          {film.trailer && (
            <div
              onClick={e => { e.stopPropagation(); setTrailerPreview({ url: film.trailer!, title: film.title }) }}
              style={{
                position:'absolute', inset:0,
                background:'rgba(0,0,0,0)', display:'flex', alignItems:'center', justifyContent:'center',
                transition:'background .2s', borderRadius:'0',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.55)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,0,0,0)')}
            >
              <div style={{ opacity:0, transition:'opacity .2s' }}
                ref={el => {
                  if (!el) return
                  const parent = el.parentElement!
                  parent.onmouseenter = () => { el.style.opacity = '1' }
                  parent.onmouseleave = () => { el.style.opacity = '0' }
                }}
              >
                <PlayCircle size={44} color="white" style={{ filter:'drop-shadow(0 2px 8px rgba(0,0,0,0.6))' }} />
              </div>
            </div>
          )}
        </div>
        <div style={{ padding:'14px' }}>
          <div style={{ fontSize:'15px', fontWeight:700, letterSpacing:'-0.3px', marginBottom:'8px' }}>{film.title}</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'5px' }}>
            <Badge v={sv as any}>{sl}</Badge>
            <Badge v="gray">{film.age}</Badge>
            <Badge v="gray">{film.duration} мин</Badge>
            {film.trailer && <Badge v="pink"><PlayCircle size={9} /> Трейлер</Badge>}
          </div>
          {film.rating > 0 && (
            <div style={{ marginTop:'8px' }}>
              <Badge v="yellow"><Star size={9} /> {film.rating}</Badge>
            </div>
          )}
        </div>
      </div>
    )
  }

  const SectionLabel = ({ text }: { text: string }) => (
    <div style={{ fontSize:'11px', fontWeight:700, letterSpacing:'1.5px', textTransform:'uppercase', color:'var(--tx2)', marginBottom:'14px' }}>
      {text}
    </div>
  )

  return (
    <div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px' }}>
        <div style={{ display:'flex', gap:'7px' }}>
          <Badge v="green">В прокате: {active.length}</Badge>
          <Badge v="blue">Скоро: {upcoming.length}</Badge>
        </div>
        <button onClick={() => setAddOpen(true)} style={s.btnPrimary}><Plus size={14} /> Добавить фильм</button>
      </div>

      <div style={{ marginBottom:'28px' }}>
        <SectionLabel text="В прокате" />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(195px,1fr))', gap:'14px' }}>
          {active.map(f => <FilmCard key={f.id} film={f} />)}
        </div>
      </div>

      {upcoming.length > 0 && (
        <div>
          <SectionLabel text="Скоро в кино" />
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(195px,1fr))', gap:'14px' }}>
            {upcoming.map(f => <FilmCard key={f.id} film={f} />)}
          </div>
        </div>
      )}

      {/* ── EDIT MODAL ─────────────────────────────────────────────────────── */}
      {editing && (
        <Modal open onClose={() => setEditing(null)} title={`${editing.icon} ${editing.title}`}
          footer={
            <>
              <button onClick={() => { setEditing(null); showToast('Фильм удалён', 'error') }} style={s.btnDanger}><Trash2 size={13} /> Удалить</button>
              <button onClick={() => setEditing(null)} style={s.btnOutline}>Отмена</button>
              <button onClick={() => { showToast('Фильм сохранён'); setEditing(null) }} style={s.btnPrimary}><Save size={13} /> Сохранить</button>
            </>
          }
        >
          <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginBottom:'14px' }}>
            <Badge v="blue">{editing.genre}</Badge>
            <Badge v="gray">{editing.duration} мин</Badge>
            <Badge v="orange">{editing.age}</Badge>
            {editing.rating > 0 && <Badge v="yellow"><Star size={9} /> {editing.rating}</Badge>}
          </div>
          <p style={{ fontSize:'13px', color:'var(--tx3)', marginBottom:'16px' }}>{editing.desc}</p>
          <Field label="Название"><Input defaultValue={editing.title} /></Field>
          <FormRow>
            <Field label="Жанр"><Input defaultValue={editing.genre} /></Field>
            <Field label="Длительность (мин)"><Input type="number" defaultValue={editing.duration} /></Field>
          </FormRow>
          <FormRow>
            <Field label="Возраст">
              <Select defaultValue={editing.age}>
                {['6+','12+','16+','18+'].map(a => <option key={a}>{a}</option>)}
              </Select>
            </Field>
            <Field label="Статус">
              <Select defaultValue={editing.status}>
                <option value="active">В прокате</option>
                <option value="upcoming">Скоро</option>
                <option value="archive">Архив</option>
              </Select>
            </Field>
          </FormRow>

          {/* Trailer field */}
          <Field label="Ссылка на трейлер (YouTube / Vimeo)">
            <div style={{ display:'flex', gap:'8px' }}>
              <Input
                type="url"
                value={editTrailer}
                onChange={e => setEditTrailer(e.target.value)}
                placeholder="https://youtu.be/dQw4w9WgXcQ"
                style={{ flex:1 }}
              />
              {editTrailer && getEmbedUrl(editTrailer) && (
                <button
                  type="button"
                  onClick={() => setTrailerPreview({ url: editTrailer, title: editing.title })}
                  style={{ ...s.btnPrimary, ...s.btnSm, flexShrink:0, whiteSpace:'nowrap' }}
                  title="Смотреть трейлер"
                >
                  <PlayCircle size={14} /> Смотреть
                </button>
              )}
            </div>
            {editTrailer && !getEmbedUrl(editTrailer) && (
              <div style={{ marginTop:'5px', fontSize:'11px', color:'var(--red)' }}>
                ⚠ Вставьте ссылку YouTube или Vimeo
              </div>
            )}
            {editTrailer && getEmbedUrl(editTrailer) && (
              <div style={{ marginTop:'5px', fontSize:'11px', color:'var(--grn)' }}>
                ✓ Ссылка распознана — трейлер готов к показу
              </div>
            )}
          </Field>
        </Modal>
      )}

      {/* ── ADD MODAL ──────────────────────────────────────────────────────── */}
      <Modal open={addOpen} onClose={() => { setAddOpen(false); setAddTrailer('') }} title="Добавить фильм"
        footer={
          <>
            <button onClick={() => { setAddOpen(false); setAddTrailer('') }} style={s.btnOutline}>Отмена</button>
            <button
              onClick={() => { showToast('Фильм добавлен!'); setAddOpen(false); setAddTrailer('') }}
              style={s.btnPrimary}
            >
              <Plus size={13} /> Добавить
            </button>
          </>
        }
      >
        <Field label="Название"><Input placeholder="Название фильма" /></Field>
        <FormRow>
          <Field label="Жанр"><Input placeholder="Фантастика" /></Field>
          <Field label="Длительность (мин)"><Input type="number" placeholder="120" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Возраст"><Select><option>6+</option><option>12+</option><option>16+</option><option>18+</option></Select></Field>
          <Field label="Рейтинг"><Input type="number" placeholder="7.5" step="0.1" /></Field>
        </FormRow>
        <Field label="Описание"><Textarea rows={3} placeholder="Краткое описание…" /></Field>
        <Field label="Статус"><Select><option>В прокате</option><option>Скоро</option></Select></Field>

        {/* Trailer field with live validation */}
        <Field label="Ссылка на трейлер (YouTube / Vimeo)">
          <div style={{ display:'flex', gap:'8px' }}>
            <Input
              type="url"
              value={addTrailer}
              onChange={e => setAddTrailer(e.target.value)}
              placeholder="https://youtu.be/dQw4w9WgXcQ"
              style={{ flex:1 }}
            />
            {addTrailer && getEmbedUrl(addTrailer) && (
              <button
                type="button"
                onClick={() => setTrailerPreview({ url: addTrailer, title: 'Новый фильм' })}
                style={{ ...s.btnPrimary, ...s.btnSm, flexShrink:0, whiteSpace:'nowrap' }}
              >
                <PlayCircle size={14} /> Смотреть
              </button>
            )}
          </div>
          {addTrailer && !getEmbedUrl(addTrailer) && (
            <div style={{ marginTop:'5px', fontSize:'11px', color:'var(--red)' }}>
              ⚠ Вставьте ссылку YouTube или Vimeo
            </div>
          )}
          {addTrailer && getEmbedUrl(addTrailer) && (
            <div style={{ marginTop:'5px', fontSize:'11px', color:'var(--grn)' }}>
              ✓ Ссылка распознана
            </div>
          )}
        </Field>
      </Modal>

      {/* ── TRAILER MODAL ──────────────────────────────────────────────────── */}
      {trailerPreview && (
        <TrailerModal
          url={trailerPreview.url}
          title={trailerPreview.title}
          onClose={() => setTrailerPreview(null)}
        />
      )}
    </div>
  )
}
