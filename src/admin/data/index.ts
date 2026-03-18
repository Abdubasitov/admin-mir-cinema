export interface Film {
  id: number; title: string; genre: string; duration: number
  age: string; status: 'active' | 'upcoming' | 'archive'
  icon: string; rating: number; desc: string
  trailer?: string   // YouTube / Vimeo URL
}
export interface Hall {
  id: number; name: string; rows: number; cols: number; type: string
}
export interface Session {
  id: number; filmId: number; hallId: number; date: string
  time: string; price: number; sold: number; status: string
}
export interface Booking {
  id: number; client: string; phone: string; sessionId: number
  seats: string; total: number; status: 'confirmed'|'paid'|'booked'|'cancelled'
  date: string; tickets: number
}
export interface Client {
  id: number; name: string; phone: string; visits: number
  spent: number; last: string; segment: 'vip'|'regular'|'lost'; source: string
}
export interface Expense {
  id: number; name: string; amount: number; date: string
  category: string; recurring: boolean
}
export interface BarItem {
  id: number; name: string; price: number; sold: number; cost: number; category: string
}

export const films: Film[] = [
  { id:1, title:'Дюна: Часть 3', genre:'Фантастика', duration:155, age:'12+', status:'active', icon:'🏜️', rating:8.4, desc:'Эпическое завершение саги о планете Арракис.', trailer:'https://www.youtube.com/watch?v=8g18jFHCLXk' },
  { id:2, title:'Джокер 2', genre:'Триллер', duration:138, age:'18+', status:'active', icon:'🃏', rating:7.1, desc:'Возвращение Артура Флека в новом образе.', trailer:'https://www.youtube.com/watch?v=xa9ENy5BBHo' },
  { id:3, title:'Трансформеры 8', genre:'Боевик', duration:147, age:'12+', status:'active', icon:'🤖', rating:6.8, desc:'Новое поколение автоботов и десептиконов.' },
  { id:4, title:'Аватар 3', genre:'Фантастика', duration:190, age:'6+', status:'upcoming', icon:'🌿', rating:0, desc:'Третья часть саги о планете Пандора.' },
  { id:5, title:'Мастер и Маргарита 2', genre:'Драма', duration:160, age:'16+', status:'active', icon:'🌙', rating:8.0, desc:'Продолжение культового российского фильма.', trailer:'https://www.youtube.com/watch?v=mFGzns_E4sc' },
  { id:6, title:'Дедпул & Росомаха 2', genre:'Комедия', duration:127, age:'18+', status:'active', icon:'⚔️', rating:7.9, desc:'Болтливый наёмник снова в деле.', trailer:'https://www.youtube.com/watch?v=73_1biulkYk' },
]

export const halls: Hall[] = [
  { id:1, name:'IMAX-зал', rows:15, cols:25, type:'IMAX' },
  { id:2, name:'VIP-зал', rows:8, cols:10, type:'VIP' },
  { id:3, name:'Зал № 3', rows:12, cols:20, type:'Стандарт' },
  { id:4, name:'4DX-зал', rows:10, cols:18, type:'4DX' },
]

export const sessions: Session[] = [
  { id:1, filmId:1, hallId:1, date:'2026-03-16', time:'10:00', price:650, sold:280, status:'active' },
  { id:2, filmId:2, hallId:2, date:'2026-03-16', time:'12:30', price:1200, sold:65, status:'active' },
  { id:3, filmId:3, hallId:3, date:'2026-03-16', time:'14:00', price:500, sold:150, status:'active' },
  { id:4, filmId:1, hallId:1, date:'2026-03-16', time:'16:30', price:700, sold:375, status:'full' },
  { id:5, filmId:5, hallId:4, date:'2026-03-16', time:'19:00', price:900, sold:100, status:'active' },
  { id:6, filmId:2, hallId:2, date:'2026-03-16', time:'21:00', price:1200, sold:40, status:'active' },
  { id:7, filmId:6, hallId:3, date:'2026-03-17', time:'13:00', price:550, sold:80, status:'active' },
  { id:8, filmId:4, hallId:1, date:'2026-03-17', time:'16:00', price:650, sold:0, status:'upcoming' },
]

export const bookings: Booking[] = [
  { id:1, client:'Акылбек Жороев', phone:'+996 700 112 233', sessionId:1, seats:'A5, A6', total:1300, status:'confirmed', date:'16 мар', tickets:2 },
  { id:2, client:'Айгуль Мамытова', phone:'+996 555 987 654', sessionId:2, seats:'VIP 3', total:1200, status:'paid', date:'16 мар', tickets:1 },
  { id:3, client:'Тимур Садыков', phone:'+996 770 445 566', sessionId:3, seats:'H12–H14', total:1500, status:'booked', date:'16 мар', tickets:3 },
  { id:4, client:'Нурия Асанова', phone:'+996 500 223 344', sessionId:1, seats:'D8, D9', total:1400, status:'confirmed', date:'16 мар', tickets:2 },
  { id:5, client:'Баирбек Тенизов', phone:'+996 706 334 455', sessionId:4, seats:'B2', total:700, status:'cancelled', date:'16 мар', tickets:1 },
  { id:6, client:'Жанара Ибраева', phone:'+996 772 556 677', sessionId:5, seats:'G1–G3', total:2700, status:'paid', date:'16 мар', tickets:3 },
  { id:7, client:'Санжар Кулов', phone:'+996 550 667 788', sessionId:6, seats:'VIP 7, VIP 8', total:2400, status:'booked', date:'16 мар', tickets:2 },
]

export const clients: Client[] = [
  { id:1, name:'Акылбек Жороев', phone:'+996 700 112 233', visits:12, spent:18600, last:'16 мар', segment:'vip', source:'WhatsApp' },
  { id:2, name:'Айгуль Мамытова', phone:'+996 555 987 654', visits:7, spent:9800, last:'16 мар', segment:'regular', source:'Сайт' },
  { id:3, name:'Тимур Садыков', phone:'+996 770 445 566', visits:3, spent:4200, last:'15 мар', segment:'regular', source:'Касса' },
  { id:4, name:'Нурия Асанова', phone:'+996 500 223 344', visits:21, spent:33400, last:'16 мар', segment:'vip', source:'Instagram' },
  { id:5, name:'Баирбек Тенизов', phone:'+996 706 334 455', visits:1, spent:700, last:'20 янв', segment:'lost', source:'Сайт' },
  { id:6, name:'Жанара Ибраева', phone:'+996 772 556 677', visits:9, spent:14000, last:'16 мар', segment:'vip', source:'WhatsApp' },
  { id:7, name:'Санжар Кулов', phone:'+996 550 667 788', visits:5, spent:7200, last:'10 мар', segment:'regular', source:'Касса' },
  { id:8, name:'Гульмира Темирова', phone:'+996 701 778 899', visits:0, spent:0, last:'—', segment:'lost', source:'Instagram' },
]

export const expenses: Expense[] = [
  { id:1, name:'Аренда помещения', amount:280000, date:'01 мар', category:'Аренда', recurring:true },
  { id:2, name:'Зарплата персонала', amount:120000, date:'05 мар', category:'Зарплата', recurring:true },
  { id:3, name:'Закупка проектора', amount:450000, date:'10 мар', category:'Оборудование', recurring:false },
  { id:4, name:'Бар — закупка', amount:35000, date:'12 мар', category:'Бар', recurring:false },
  { id:5, name:'Реклама Instagram', amount:18000, date:'14 мар', category:'Маркетинг', recurring:true },
  { id:6, name:'Коммунальные', amount:22000, date:'01 мар', category:'Коммунальные', recurring:true },
]

export const barItems: BarItem[] = [
  { id:1, name:'Попкорн большой', price:280, sold:142, cost:80, category:'Еда' },
  { id:2, name:'Попкорн малый', price:180, sold:215, cost:50, category:'Еда' },
  { id:3, name:'Кола 0,5 л', price:150, sold:310, cost:45, category:'Напиток' },
  { id:4, name:'Комбо (попкорн+кола)', price:380, sold:95, cost:130, category:'Комбо' },
  { id:5, name:'Начос', price:220, sold:67, cost:70, category:'Еда' },
  { id:6, name:'Капучино', price:200, sold:43, cost:60, category:'Кофе' },
]

export const prices = [
  { id:1, type:'Стандарт', weekday:500, weekend:650, morning:350 },
  { id:2, type:'IMAX', weekday:750, weekend:900, morning:500 },
  { id:3, type:'VIP', weekday:1100, weekend:1400, morning:800 },
  { id:4, type:'4DX', weekday:850, weekend:1050, morning:600 },
]

export const revenueWeekly = [
  { day:'Пн', value:820 }, { day:'Вт', value:750 }, { day:'Ср', value:940 },
  { day:'Чт', value:1100 }, { day:'Пт', value:890 }, { day:'Сб', value:1250 }, { day:'Вс', value:1420 },
]

export const fmt = (n: number) => (n || 0).toLocaleString('ru-RU') + ' сом'
export const getFilm = (id: number) => films.find(f => f.id === id)
export const getHall = (id: number) => halls.find(h => h.id === id)
export const getSession = (id: number) => sessions.find(s => s.id === id)
