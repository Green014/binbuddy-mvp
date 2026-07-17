import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { demoService } from './services/demoService'
import type { AssistanceNeed, Booking, BookingStatus, Locale, NewBooking, Role, ServiceType } from './types'

const copy = {
  en: {
    tagline: 'Cleaner blocks, healthier homes', resident: 'Resident', manager: 'Management', crew: 'Service crew',
    book: 'Book a service', bookings: 'My bookings', help: 'Help', overview: 'Overview', requests: 'Requests', tasks: 'My tasks',
    hero: 'Waste collection, without the trip downstairs.', heroSub: 'Request a collection anytime and follow every step from your phone.',
    newRequest: 'New request', viewBookings: 'View my bookings', nextCollection: 'Next collection window', today: 'Today',
    how: 'How BinBuddy works', step1: 'Choose a service', step2: 'Pick a suitable time', step3: 'Track your request',
    service: 'Service type', address: 'Collection address', schedule: 'Preferred schedule', details: 'Item details', review: 'Review & submit',
    continue: 'Continue', back: 'Back', submit: 'Submit request', block: 'Block', floor: 'Floor', unit: 'Unit', date: 'Preferred date', time: 'Time window',
    quantity: 'What should we collect or clean?', notes: 'Notes for the crew', assistance: 'I need help moving items from my unit',
    pending: 'Request submitted', confirmed: 'Confirmed', assigned: 'Crew assigned', arrived: 'Crew arrived', in_progress: 'Service in progress', completed: 'Completed', cancelled: 'Cancelled',
    bulky: 'Bulky item', household: 'Household waste', recycle: 'Recyclables', cleaning: 'Cleaning request',
    noBookings: 'No requests found.', cancel: 'Cancel request', success: 'Request received!', successSub: 'Management will review it and keep you updated.',
    done: 'Done', open: 'Open requests', completion: 'Completion rate', adoption: 'Household adoption', litter: 'Litter reduction target',
    all: 'All', assign: 'Assign crew', approve: 'Confirm request', arrive: 'Confirm arrival', start: 'Start service', complete: 'Mark complete', reset: 'Reset demo data',
    backHome: 'Back to home', backOverview: 'Back to overview', statusProgress: 'Request progress',
    demo: 'Demo workspace', provider: 'Provider API: demo adapter', urgentHelp: 'Need help booking?', call: 'Call management', guide: 'Simple booking guide',
    helpText: 'A community volunteer or management staff can submit a request for you. Keep your block and unit number ready.',
    privacy: 'Your contact details are only shown to authorised management and service crew.', greeting: 'Good morning, Aisyah',
    accessibility: 'Accessibility', largeText: 'Larger text', highContrast: 'High contrast', skipContent: 'Skip to main content',
    formHelp: 'Complete one short step at a time. Required fields are marked clearly.', required: 'Required', whoFor: 'Who is this request for?',
    myself: 'Myself', someoneElse: 'Someone else', residentName: 'Resident name', phone: 'Contact number',
    assistanceOptions: 'Collection assistance', doorstep: 'Collect from my unit door', move_items: 'Help me move the items', call_arrival: 'Call me when the crew arrives',
    fieldError: 'Please check the highlighted fields.', enterFloor: 'Enter the floor number.', enterUnit: 'Enter the unit number.', enterName: 'Enter the resident name.', enterPhone: 'Enter a contact number.', enterDetails: 'Describe what should be collected or cleaned.',
  },
  ms: {
    tagline: 'Blok bersih, rumah lebih sihat', resident: 'Penduduk', manager: 'Pengurusan', crew: 'Krew perkhidmatan',
    book: 'Tempah perkhidmatan', bookings: 'Tempahan saya', help: 'Bantuan', overview: 'Ringkasan', requests: 'Permintaan', tasks: 'Tugas saya',
    hero: 'Kutipan sampah, tanpa perlu turun ke bawah.', heroSub: 'Mohon kutipan pada bila-bila masa dan ikuti status melalui telefon anda.',
    newRequest: 'Permintaan baharu', viewBookings: 'Lihat tempahan', nextCollection: 'Waktu kutipan seterusnya', today: 'Hari ini',
    how: 'Cara BinBuddy berfungsi', step1: 'Pilih perkhidmatan', step2: 'Pilih masa sesuai', step3: 'Jejak permintaan',
    service: 'Jenis perkhidmatan', address: 'Alamat kutipan', schedule: 'Jadual pilihan', details: 'Maklumat barangan', review: 'Semak & hantar',
    continue: 'Teruskan', back: 'Kembali', submit: 'Hantar permintaan', block: 'Blok', floor: 'Tingkat', unit: 'Unit', date: 'Tarikh pilihan', time: 'Waktu',
    quantity: 'Apakah yang perlu dikutip atau dibersihkan?', notes: 'Catatan untuk krew', assistance: 'Saya perlukan bantuan mengalihkan barangan dari unit',
    pending: 'Permintaan dihantar', confirmed: 'Disahkan', assigned: 'Krew ditugaskan', arrived: 'Krew telah tiba', in_progress: 'Perkhidmatan berjalan', completed: 'Selesai', cancelled: 'Dibatalkan',
    bulky: 'Barang besar', household: 'Sampah isi rumah', recycle: 'Bahan kitar semula', cleaning: 'Permintaan pembersihan',
    noBookings: 'Tiada permintaan dijumpai.', cancel: 'Batalkan', success: 'Permintaan diterima!', successSub: 'Pengurusan akan menyemaknya dan memberi kemas kini.',
    done: 'Selesai', open: 'Permintaan aktif', completion: 'Kadar selesai', adoption: 'Penggunaan isi rumah', litter: 'Sasaran pengurangan sampah',
    all: 'Semua', assign: 'Tugaskan krew', approve: 'Sahkan permintaan', arrive: 'Sahkan ketibaan', start: 'Mulakan servis', complete: 'Tandakan selesai', reset: 'Set semula data demo',
    backHome: 'Kembali ke laman utama', backOverview: 'Kembali ke ringkasan', statusProgress: 'Kemajuan permintaan',
    demo: 'Ruang demo', provider: 'API pembekal: penyesuai demo', urgentHelp: 'Perlukan bantuan menempah?', call: 'Hubungi pengurusan', guide: 'Panduan tempahan ringkas',
    helpText: 'Sukarelawan komuniti atau kakitangan pengurusan boleh menghantar permintaan bagi pihak anda. Sediakan nombor blok dan unit.',
    privacy: 'Maklumat hubungan hanya dilihat oleh pengurusan dan krew yang dibenarkan.', greeting: 'Selamat pagi, Aisyah',
    accessibility: 'Kebolehcapaian', largeText: 'Teks lebih besar', highContrast: 'Kontras tinggi', skipContent: 'Langkau ke kandungan utama',
    formHelp: 'Lengkapkan satu langkah ringkas pada satu masa. Medan wajib ditandakan dengan jelas.', required: 'Wajib', whoFor: 'Permintaan ini untuk siapa?',
    myself: 'Diri sendiri', someoneElse: 'Orang lain', residentName: 'Nama penduduk', phone: 'Nombor telefon',
    assistanceOptions: 'Bantuan kutipan', doorstep: 'Kutip dari pintu unit saya', move_items: 'Bantu saya mengalihkan barang', call_arrival: 'Hubungi saya apabila krew tiba',
    fieldError: 'Sila semak medan yang ditandakan.', enterFloor: 'Masukkan nombor tingkat.', enterUnit: 'Masukkan nombor unit.', enterName: 'Masukkan nama penduduk.', enterPhone: 'Masukkan nombor telefon.', enterDetails: 'Terangkan apa yang perlu dikutip atau dibersihkan.',
  },
} as const

type View = 'home' | 'book' | 'bookings' | 'help' | 'overview' | 'requests' | 'tasks'
type TextKey = keyof typeof copy.en

const serviceIcons: Record<ServiceType, string> = { bulky: '▰', household: '●', recycle: '♻', cleaning: '✦' }
const progressStatuses: BookingStatus[] = ['pending', 'confirmed', 'assigned', 'arrived', 'in_progress', 'completed']
const today = new Date().toISOString().slice(0, 10)

function App() {
  const [locale, setLocale] = useState<Locale>('en')
  const [role, setRole] = useState<Role>('resident')
  const [view, setView] = useState<View>('home')
  const [items, setItems] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const [largeText, setLargeText] = useState(() => localStorage.getItem('binbuddy-large-text') === 'true')
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('binbuddy-high-contrast') === 'true')
  const mainRef = useRef<HTMLElement>(null)
  const hasRenderedInitialView = useRef(false)
  const t = (key: TextKey) => copy[locale][key]

  const refresh = async () => {
    setLoading(true)
    setItems(await demoService.listBookings())
    setLoading(false)
  }
  useEffect(() => { void refresh() }, [])
  useEffect(() => {
    document.documentElement.lang = locale === 'ms' ? 'ms' : 'en'
  }, [locale])
  useEffect(() => {
    localStorage.setItem('binbuddy-large-text', String(largeText))
    localStorage.setItem('binbuddy-high-contrast', String(highContrast))
    document.documentElement.classList.toggle('large-text', largeText)
    document.documentElement.classList.toggle('high-contrast', highContrast)
  }, [largeText, highContrast])
  useEffect(() => {
    if (loading) return
    if (hasRenderedInitialView.current) mainRef.current?.focus()
    else hasRenderedInitialView.current = true
  }, [view, role, loading])

  const showToast = (message: string) => {
    setToast(message)
    setAnnouncement(message)
    window.setTimeout(() => setToast(''), 2600)
  }
  const update = async (id: string, patch: Partial<Booking>, message: string) => {
    await demoService.updateBooking(id, patch)
    await refresh()
    showToast(message)
  }
  const changeRole = (next: Role) => {
    setRole(next)
    setView(next === 'resident' ? 'home' : next === 'manager' ? 'overview' : 'tasks')
  }

  return (
    <div className={`app-shell${largeText ? ' large-text' : ''}${highContrast ? ' high-contrast' : ''}`}>
      <a className="skip-link" href="#main-content">{t('skipContent')}</a>
      <header className="topbar">
        <button className="brand" onClick={() => setView(role === 'resident' ? 'home' : role === 'manager' ? 'overview' : 'tasks')} aria-label="BinBuddy home">
          <span className="brand-mark">B</span><span><strong>BinBuddy</strong><small>{t('tagline')}</small></span>
        </button>
        <div className="top-actions">
          <span className="api-pill"><i />{t('provider')}</span>
          <label className="sr-only" htmlFor="language">Language</label>
          <select id="language" className="language" value={locale} onChange={(e) => setLocale(e.target.value as Locale)}>
            <option value="en">EN</option><option value="ms">BM</option>
          </select>
          <AccessibilityControls largeText={largeText} highContrast={highContrast} setLargeText={setLargeText} setHighContrast={setHighContrast} t={t} />
          <RoleSwitcher role={role} setRole={changeRole} t={t} />
        </div>
      </header>

      <main id="main-content" className="page" ref={mainRef} tabIndex={-1}>
        {loading ? <Loading /> : role === 'resident' ? (
          <ResidentApp view={view} setView={setView} items={items} refresh={refresh} update={update} t={t} locale={locale} />
        ) : role === 'manager' ? (
          <ManagerApp view={view} setView={setView} items={items} update={update} refresh={refresh} showToast={showToast} t={t} />
        ) : (
          <CrewApp items={items} update={update} t={t} />
        )}
      </main>

      <BottomNav role={role} view={view} setView={setView} t={t} />
      {toast && <div className="toast" aria-hidden="true"><span>✓</span>{toast}</div>}
      <div className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</div>
    </div>
  )
}

function AccessibilityControls({ largeText, highContrast, setLargeText, setHighContrast, t }: { largeText: boolean, highContrast: boolean, setLargeText: (value: boolean) => void, setHighContrast: (value: boolean) => void, t: (k: TextKey) => string }) {
  return <details className="accessibility-menu"><summary aria-label={t('accessibility')}><span aria-hidden="true">Aa</span><span className="accessibility-label">{t('accessibility')}</span></summary>
    <div className="accessibility-popover"><strong>{t('accessibility')}</strong><label><input type="checkbox" checked={largeText} onChange={(event) => setLargeText(event.target.checked)} /><span>{t('largeText')}</span></label><label><input type="checkbox" checked={highContrast} onChange={(event) => setHighContrast(event.target.checked)} /><span>{t('highContrast')}</span></label></div>
  </details>
}

function RoleSwitcher({ role, setRole, t }: { role: Role, setRole: (r: Role) => void, t: (k: TextKey) => string }) {
  return <details className="role-menu"><summary><span className="avatar" aria-hidden="true">{role === 'resident' ? 'AR' : role === 'manager' ? 'MG' : 'CA'}</span><span className="role-label">{t(role)}</span><span aria-hidden="true">⌄</span></summary>
    <div className="role-popover"><small>{t('demo')}</small>{(['resident', 'manager', 'crew'] as Role[]).map((r) => <button className={role === r ? 'active' : ''} aria-current={role === r ? 'true' : undefined} onClick={() => setRole(r)} key={r}><span aria-hidden="true">{r === 'resident' ? '⌂' : r === 'manager' ? '▦' : '✓'}</span>{t(r)}</button>)}</div>
  </details>
}

function ResidentApp({ view, setView, items, refresh, update, t, locale }: { view: View, setView: (v: View) => void, items: Booking[], refresh: () => Promise<void>, update: (id: string, p: Partial<Booking>, m: string) => Promise<void>, t: (k: TextKey) => string, locale: Locale }) {
  if (view === 'book') return <BookingForm onBack={() => setView('home')} onCreated={async () => { await refresh(); setView('bookings') }} t={t} locale={locale} />
  if (view === 'bookings') return <ResidentBookings items={items} update={update} onBack={() => setView('home')} t={t} />
  if (view === 'help') return <Help onBack={() => setView('home')} t={t} />
  const mine = items.filter((item) => item.residentName === 'Aisyah Rahman' || item.bookedBy === 'Aisyah Rahman')
  const upcoming = mine.find((item) => !['completed', 'cancelled'].includes(item.status))
  return <>
    <section className="resident-welcome"><p className="eyebrow">DESA MENTARI 2 · BLOCKS 9 & 10</p><h1>{t('greeting')}</h1></section>
    <section className="hero-card">
      <div><span className="hero-icon">♻</span><h2>{t('hero')}</h2><p>{t('heroSub')}</p><div className="button-row"><button className="primary" onClick={() => setView('book')}>＋ {t('newRequest')}</button><button className="secondary" onClick={() => setView('bookings')}>{t('viewBookings')} →</button></div></div>
      <div className="hero-art" aria-hidden="true"><div className="building"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="truck">▰<span>♻</span></div></div>
    </section>
    <section className="home-grid">
      <div className="section-card next-card"><div className="section-title"><div><p className="eyebrow">{t('nextCollection')}</p><h3>{upcoming ? formatDate(upcoming.preferredDate, locale) : '—'}</h3></div><span className="calendar-icon">▣</span></div>{upcoming ? <><p>{upcoming.timeSlot} · Block {upcoming.block}</p><StatusPill status={upcoming.status} t={t} /></> : <p>{t('noBookings')}</p>}</div>
      <div className="section-card"><div className="section-title"><div><p className="eyebrow">{t('how')}</p><h3>Three easy steps</h3></div></div><ol className="steps"><li><b>1</b>{t('step1')}</li><li><b>2</b>{t('step2')}</li><li><b>3</b>{t('step3')}</li></ol></div>
    </section>
    <section className="help-strip"><span className="help-icon">?</span><div><strong>{t('urgentHelp')}</strong><p>{t('helpText')}</p></div><button className="secondary" onClick={() => setView('help')}>{t('call')} →</button></section>
  </>
}

function BookingForm({ onBack, onCreated, t, locale }: { onBack: () => void, onCreated: () => Promise<void>, t: (k: TextKey) => string, locale: Locale }) {
  const [step, setStep] = useState(1)
  const [done, setDone] = useState<Booking | null>(null)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState<NewBooking>({ residentName: 'Aisyah Rahman', phone: '012-345 6789', bookedBy: 'Aisyah Rahman', bookedFor: 'self', assistanceNeeds: [], block: '9', floor: '12', unit: '12-03', serviceType: 'bulky', preferredDate: dateAfter(1), timeSlot: '09:00–12:00', quantity: '', notes: '', needsAssistance: false })
  const set = <K extends keyof NewBooking>(key: K, value: NewBooking[K]) => {
    setForm((old) => ({ ...old, [key]: value }))
    setErrors((current) => { const next = { ...current }; delete next[String(key)]; return next })
  }
  const focusFirstError = () => window.requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
  const goNext = () => {
    const nextErrors: Record<string, string> = {}
    if (step === 2) {
      if (!form.residentName.trim()) nextErrors.residentName = t('enterName')
      if (!form.phone.trim()) nextErrors.phone = t('enterPhone')
      if (!form.floor.trim()) nextErrors.floor = t('enterFloor')
      if (!form.unit.trim()) nextErrors.unit = t('enterUnit')
    }
    if (step === 4 && !form.quantity.trim()) nextErrors.quantity = t('enterDetails')
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) { focusFirstError(); return }
    setStep((current) => current + 1)
  }
  const chooseBookingFor = (bookedFor: 'self' | 'other') => {
    setErrors({})
    setForm((current) => ({ ...current, bookedFor, residentName: bookedFor === 'self' ? 'Aisyah Rahman' : '', phone: bookedFor === 'self' ? '012-345 6789' : '' }))
  }
  const toggleAssistance = (need: AssistanceNeed) => setForm((current) => {
    const assistanceNeeds = current.assistanceNeeds.includes(need) ? current.assistanceNeeds.filter((item) => item !== need) : [...current.assistanceNeeds, need]
    return { ...current, assistanceNeeds, needsAssistance: assistanceNeeds.includes('doorstep') || assistanceNeeds.includes('move_items') }
  })
  const submit = async (event: FormEvent) => { event.preventDefault(); setSaving(true); try { const booking = await demoService.createBooking(form); setDone(booking) } finally { setSaving(false) } }
  if (done) return <section className="success-card"><div className="success-check">✓</div><p className="eyebrow">{done.id}</p><h1>{t('success')}</h1><p>{t('successSub')}</p><div className="summary-box"><span>{serviceIcons[done.serviceType]}</span><div><strong>{t(done.serviceType)}</strong><p>Block {done.block} · {done.unit} · {formatDate(done.preferredDate, locale)}</p></div></div><button className="primary" onClick={() => void onCreated()}>{t('viewBookings')}</button></section>
  return <section className="form-page"><button className="text-button" onClick={step === 1 ? onBack : () => { setErrors({}); setStep(step - 1) }}>← {t('back')}</button><p className="eyebrow">NEW SERVICE REQUEST</p><h1>{[t('service'), t('address'), t('schedule'), t('details'), t('review')][step - 1]}</h1><p id="form-help" className="form-help">{t('formHelp')}</p><Progress step={step} locale={locale} />
    <form onSubmit={submit} className="booking-form" noValidate aria-describedby="form-help">
      {Object.keys(errors).length > 0 && <div className="error-summary" role="alert"><strong>{t('fieldError')}</strong></div>}
      {step === 1 && <fieldset className="plain-fieldset"><legend className="sr-only">{t('service')}</legend><div className="service-grid">{(['bulky', 'household', 'recycle', 'cleaning'] as ServiceType[]).map((type) => <button type="button" key={type} aria-pressed={form.serviceType === type} className={`service-option ${form.serviceType === type ? 'selected' : ''}`} onClick={() => set('serviceType', type)}><span aria-hidden="true">{serviceIcons[type]}</span><strong>{t(type)}</strong><small>{type === 'cleaning' ? 'Demo provider' : 'Collection service'}</small></button>)}</div></fieldset>}
      {step === 2 && <div className="fields">
        <fieldset className="field-group"><legend>{t('whoFor')}</legend><div className="segmented"><button type="button" aria-pressed={form.bookedFor === 'self'} className={form.bookedFor === 'self' ? 'selected' : ''} onClick={() => chooseBookingFor('self')}>{t('myself')}</button><button type="button" aria-pressed={form.bookedFor === 'other'} className={form.bookedFor === 'other' ? 'selected' : ''} onClick={() => chooseBookingFor('other')}>{t('someoneElse')}</button></div></fieldset>
        {form.bookedFor === 'other' && <div className="field-row"><label className="field" htmlFor="resident-name">{t('residentName')} <small>{t('required')}</small><input id="resident-name" autoComplete="name" aria-invalid={Boolean(errors.residentName)} aria-describedby={errors.residentName ? 'resident-name-error' : undefined} value={form.residentName} onChange={(e) => set('residentName', e.target.value)} />{errors.residentName && <FieldError id="resident-name-error" message={errors.residentName} />}</label><label className="field" htmlFor="resident-phone">{t('phone')} <small>{t('required')}</small><input id="resident-phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'resident-phone-error' : undefined} value={form.phone} onChange={(e) => set('phone', e.target.value)} />{errors.phone && <FieldError id="resident-phone-error" message={errors.phone} />}</label></div>}
        <fieldset className="field-group"><legend>{t('block')}</legend><div className="segmented">{(['9','10'] as const).map((b) => <button type="button" aria-pressed={form.block === b} className={form.block === b ? 'selected' : ''} onClick={() => set('block', b)} key={b}>Block {b}</button>)}</div></fieldset>
        <div className="field-row"><label className="field" htmlFor="floor">{t('floor')} <small>{t('required')}</small><input id="floor" inputMode="numeric" aria-invalid={Boolean(errors.floor)} aria-describedby={errors.floor ? 'floor-error' : undefined} value={form.floor} onChange={(e) => set('floor', e.target.value)} />{errors.floor && <FieldError id="floor-error" message={errors.floor} />}</label><label className="field" htmlFor="unit">{t('unit')} <small>{t('required')}</small><input id="unit" aria-invalid={Boolean(errors.unit)} aria-describedby={errors.unit ? 'unit-error' : undefined} value={form.unit} onChange={(e) => set('unit', e.target.value)} />{errors.unit && <FieldError id="unit-error" message={errors.unit} />}</label></div>
      </div>}
      {step === 3 && <div className="fields"><label className="field" htmlFor="preferred-date">{t('date')} <small>{t('required')}</small><input id="preferred-date" type="date" min={today} value={form.preferredDate} onChange={(e) => set('preferredDate', e.target.value)} /></label><fieldset className="field-group"><legend>{t('time')}</legend><div className="segmented vertical">{['09:00–12:00','14:00–17:00','18:00–20:00'].map((slot) => <button type="button" aria-pressed={form.timeSlot === slot} className={form.timeSlot === slot ? 'selected' : ''} onClick={() => set('timeSlot', slot)} key={slot}>{slot}</button>)}</div></fieldset></div>}
      {step === 4 && <div className="fields"><label className="field" htmlFor="quantity">{t('quantity')} <small>{t('required')}</small><input id="quantity" placeholder="e.g. 1 mattress or 3 bags" aria-invalid={Boolean(errors.quantity)} aria-describedby={errors.quantity ? 'quantity-error' : undefined} value={form.quantity} onChange={(e) => set('quantity', e.target.value)} />{errors.quantity && <FieldError id="quantity-error" message={errors.quantity} />}</label><label className="field" htmlFor="crew-notes">{t('notes')}<textarea id="crew-notes" rows={4} placeholder="Access details or anything the crew should know" value={form.notes} onChange={(e) => set('notes', e.target.value)} /></label><fieldset className="field-group assistance-group"><legend>{t('assistanceOptions')}</legend>{(['doorstep','move_items','call_arrival'] as AssistanceNeed[]).map((need) => <label className="check-row" key={need}><input type="checkbox" checked={form.assistanceNeeds.includes(need)} onChange={() => toggleAssistance(need)} /><span><strong>{t(need)}</strong></span></label>)}</fieldset></div>}
      {step === 5 && <div className="review-card"><ReviewRow label={t('whoFor')} value={form.bookedFor === 'self' ? t('myself') : `${t('someoneElse')}: ${form.residentName}`} /><ReviewRow label={t('service')} value={t(form.serviceType)} /><ReviewRow label={t('address')} value={`Block ${form.block}, Floor ${form.floor}, Unit ${form.unit}`} /><ReviewRow label={t('schedule')} value={`${formatDate(form.preferredDate, locale)} · ${form.timeSlot}`} /><ReviewRow label={t('details')} value={form.quantity} /><ReviewRow label={t('assistanceOptions')} value={form.assistanceNeeds.length ? form.assistanceNeeds.map((need) => t(need)).join(', ') : 'None'} /><p className="privacy-note">◆ {t('privacy')}</p></div>}
      <div className="form-actions">{step < 5 ? <button type="button" className="primary" onClick={goNext}>{t('continue')} →</button> : <button type="submit" className="primary" disabled={saving}>{saving ? 'Submitting…' : t('submit')}</button>}</div>
    </form>
  </section>
}

function ResidentBookings({ items, update, onBack, t }: { items: Booking[], update: (id: string, p: Partial<Booking>, m: string) => Promise<void>, onBack: () => void, t: (k: TextKey) => string }) {
  const [filter, setFilter] = useState<'active'|'past'>('active')
  const mine = items.filter((item) => item.residentName === 'Aisyah Rahman' || item.bookedBy === 'Aisyah Rahman')
  const shown = mine.filter((item) => filter === 'active' ? !['completed','cancelled'].includes(item.status) : ['completed','cancelled'].includes(item.status))
  return <section><PageBack onClick={onBack} label={t('backHome')} /><p className="eyebrow">RESIDENT PORTAL</p><h1>{t('bookings')}</h1><div className="tabs"><button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Active <span>{mine.filter(i => !['completed','cancelled'].includes(i.status)).length}</span></button><button className={filter === 'past' ? 'active' : ''} onClick={() => setFilter('past')}>Past</button></div><div className="booking-list">{shown.length ? shown.map((item) => <BookingCard key={item.id} item={item} t={t} showProgress>{['pending','confirmed'].includes(item.status) && <button className="danger-link" onClick={() => void update(item.id, { status: 'cancelled' }, 'Request cancelled')}>{t('cancel')}</button>}</BookingCard>) : <Empty text={t('noBookings')} />}</div></section>
}

function ManagerApp({ view, setView, items, update, refresh, showToast, t }: { view: View, setView: (v: View) => void, items: Booking[], update: (id: string, p: Partial<Booking>, m: string) => Promise<void>, refresh: () => Promise<void>, showToast: (m: string) => void, t: (k: TextKey) => string }) {
  const open = items.filter((i) => !['completed','cancelled'].includes(i.status)).length
  const completed = items.filter((i) => i.status === 'completed').length
  const completion = Math.round((completed / Math.max(items.length, 1)) * 100)
  if (view === 'requests') return <RequestBoard items={items} update={update} onBack={() => setView('overview')} t={t} />
  const reset = async () => { await demoService.resetDemo(); await refresh(); showToast('Demo data restored') }
  return <section><div className="dashboard-head"><div><p className="eyebrow">BLOCKS 9 & 10 · LIVE OPERATIONS</p><h1>Community dashboard</h1><p>Monitor requests, crew workload and project outcomes.</p></div><button className="secondary" onClick={() => void reset()}>↻ {t('reset')}</button></div>
    <div className="metric-grid"><Metric label={t('open')} value={String(open)} note="2 need attention" tone="green" /><Metric label={t('completion')} value={`${completion}%`} note={`${completed} requests completed`} tone="blue" /><Metric label={t('adoption')} value="64%" note="Target: 80%" tone="amber" /><Metric label={t('litter')} value="−38%" note="6-month target: −60%" tone="purple" /></div>
    <div className="dashboard-grid"><div className="section-card"><div className="section-title"><div><p className="eyebrow">RECENT ACTIVITY</p><h3>Latest requests</h3></div><button className="text-button" onClick={() => setView('requests')}>View all →</button></div><div className="compact-list">{items.slice(0,4).map((item) => <div key={item.id}><span className="service-mini">{serviceIcons[item.serviceType]}</span><div><strong>{item.residentName}</strong><p>{item.id} · Block {item.block}-{item.unit}</p></div><StatusPill status={item.status} t={t} /></div>)}</div></div>
      <div className="section-card"><p className="eyebrow">PROJECT OUTCOME</p><h3>6-month progress</h3><div className="goal"><div><strong>Household adoption</strong><span>64 / 80%</span></div><div className="bar"><i style={{width:'80%'}} /></div></div><div className="goal"><div><strong>Visible awning litter</strong><span>38 / 60%</span></div><div className="bar blue"><i style={{width:'63%'}} /></div></div><p className="muted-note">Based on demo registration and monthly visual inspection records.</p></div></div>
  </section>
}

function RequestBoard({ items, update, onBack, t }: { items: Booking[], update: (id: string, p: Partial<Booking>, m: string) => Promise<void>, onBack: () => void, t: (k: TextKey) => string }) {
  const [filter, setFilter] = useState<BookingStatus|'all'>('all')
  const filtered = filter === 'all' ? items : items.filter((i) => i.status === filter)
  return <section><PageBack onClick={onBack} label={t('backOverview')} /><p className="eyebrow">OPERATIONS</p><h1>Service requests</h1><div className="filter-row">{(['all','pending','confirmed','assigned','arrived','in_progress','completed'] as const).map((s) => <button className={filter === s ? 'active' : ''} onClick={() => setFilter(s)} key={s}>{s === 'all' ? t('all') : t(s)}</button>)}</div><div className="booking-list manager-list">{filtered.map((item) => <BookingCard key={item.id} item={item} t={t}><div className="card-actions">{item.status === 'pending' && <button className="small-primary" onClick={() => void update(item.id,{status:'confirmed'},'Request confirmed')}>{t('approve')}</button>}{item.status === 'confirmed' && <button className="small-primary" onClick={() => void update(item.id,{status:'assigned',crew:'Crew A'},'Assigned to Crew A')}>{t('assign')}</button>}</div></BookingCard>)}</div></section>
}

function CrewApp({ items, update, t }: { items: Booking[], update: (id: string, p: Partial<Booking>, m: string) => Promise<void>, t: (k: TextKey) => string }) {
  const tasks = items.filter((i) => i.crew === 'Crew A' && !['completed','cancelled'].includes(i.status))
  return <section><div className="crew-head"><div><p className="eyebrow">CREW A · {new Date().toLocaleDateString('en-MY',{weekday:'long',day:'numeric',month:'long'})}</p><h1>{t('tasks')}</h1><p>{tasks.length} active task{tasks.length === 1 ? '' : 's'} assigned today.</p></div><span className="online">● Online</span></div><div className="route-note"><span>↗</span><div><strong>Route tip</strong><p>Start with Block 10, then continue to Block 9 to reduce lift trips.</p></div></div><div className="booking-list crew-list">{tasks.length ? tasks.map((item, index) => <BookingCard key={item.id} item={item} t={t} order={index + 1}><div className="card-actions">{item.status === 'assigned' && <button className="small-primary" onClick={() => void update(item.id,{status:'arrived'},'Resident notified: crew has arrived')}>{t('arrive')}</button>}{item.status === 'arrived' && <button className="small-primary" onClick={() => void update(item.id,{status:'in_progress'},'Service started')}>{t('start')}</button>}{item.status === 'in_progress' && <button className="small-primary" onClick={() => void update(item.id,{status:'completed',completionNote:'Completed by Crew A.'},'Task completed')}>{t('complete')}</button>}</div></BookingCard>) : <Empty text="All assigned tasks are complete." />}</div></section>
}

function BookingCard({ item, t, children, order, showProgress = false }: { item: Booking, t: (k: TextKey) => string, children?: ReactNode, order?: number, showProgress?: boolean }) {
  return <article className="booking-card">{order && <span className="task-order" aria-label={`Task ${order}`}>{order}</span>}<div className="booking-card-head"><div className="service-heading"><span aria-hidden="true">{serviceIcons[item.serviceType]}</span><div><small>{item.id}</small><h3>{t(item.serviceType)}</h3></div></div><StatusPill status={item.status} t={t} /></div>{showProgress && <StatusTimeline status={item.status} t={t} />}<div className="booking-details"><p><b aria-hidden="true">⌂</b><span>Block {item.block} · Floor {item.floor} · Unit {item.unit}<small>{item.residentName} · {item.phone}</small></span></p><p><b aria-hidden="true">◷</b><span>{formatDate(item.preferredDate, 'en')} · {item.timeSlot}</span></p><p><b aria-hidden="true">▤</b><span>{item.quantity}<small>{item.notes || 'No additional notes'}</small></span></p>{item.assistanceNeeds?.map((need) => <p className="assist" key={need}><b aria-hidden="true">!</b><span>{t(need)}</span></p>)}{!item.assistanceNeeds?.length && item.needsAssistance && <p className="assist"><b aria-hidden="true">!</b><span>Resident needs help moving items</span></p>}{item.bookedFor === 'other' && <p><b aria-hidden="true">♙</b><span>Booked by {item.bookedBy}</span></p>}{item.crew && <p><b aria-hidden="true">✓</b><span>Assigned to {item.crew}</span></p>}</div>{children}</article>
}

function Help({ onBack, t }: { onBack: () => void, t: (k: TextKey) => string }) {
  return <section><PageBack onClick={onBack} label={t('backHome')} /><p className="eyebrow">COMMUNITY SUPPORT</p><h1>{t('help')}</h1><div className="help-grid"><div className="section-card"><span className="large-icon">☎</span><h3>{t('call')}</h3><p>{t('helpText')}</p><a className="primary link-button" href="tel:+60300000000">Call 03-0000 0000</a></div><div className="section-card"><span className="large-icon">123</span><h3>{t('guide')}</h3><ol className="guide-list"><li>Scan the QR code or open BinBuddy.</li><li>Choose the service and collection time.</li><li>Keep the request number and check its status.</li></ol></div></div><p className="privacy-note">◆ {t('privacy')}</p></section>
}

function BottomNav({ role, view, setView, t }: { role: Role, view: View, setView: (v: View) => void, t: (k: TextKey) => string }) {
  const links: {view: View, icon: string, label: TextKey}[] = role === 'resident' ? [{view:'home',icon:'⌂',label:'resident'},{view:'book',icon:'＋',label:'book'},{view:'bookings',icon:'▤',label:'bookings'},{view:'help',icon:'?',label:'help'}] : role === 'manager' ? [{view:'overview',icon:'▦',label:'overview'},{view:'requests',icon:'▤',label:'requests'}] : [{view:'tasks',icon:'✓',label:'tasks'}]
  return <nav className="bottom-nav" aria-label="Primary navigation">{links.map((item) => <button key={item.view} className={view === item.view ? 'active' : ''} aria-current={view === item.view ? 'page' : undefined} onClick={() => setView(item.view)}><span aria-hidden="true">{item.icon}</span>{t(item.label)}</button>)}</nav>
}

function Progress({ step, locale }: { step: number, locale: Locale }) { const label = locale === 'ms' ? `Langkah ${step} daripada 5` : `Step ${step} of 5`; return <div className="progress-wrap"><strong>{label}</strong><div className="progress" aria-hidden="true">{[1,2,3,4,5].map((n) => <i key={n} className={n <= step ? 'active' : ''} />)}</div></div> }
function ReviewRow({ label, value }: { label: string, value: string }) { return <div className="review-row"><span>{label}</span><strong>{value}</strong></div> }
function FieldError({ id, message }: { id: string, message: string }) { return <span id={id} className="field-error"><span aria-hidden="true">!</span>{message}</span> }
function PageBack({ onClick, label }: { onClick: () => void, label: string }) { return <button className="page-back" onClick={onClick}><span aria-hidden="true">←</span>{label}</button> }
function StatusTimeline({ status, t }: { status: BookingStatus, t: (k: TextKey) => string }) {
  if (status === 'cancelled') return <div className="status-timeline cancelled-timeline"><strong>{t('statusProgress')}</strong><p>{t('cancelled')}</p></div>
  const current = progressStatuses.indexOf(status)
  return <div className="status-timeline" aria-label={`${t('statusProgress')}: ${t(status)}`}><strong>{t('statusProgress')}</strong><ol>{progressStatuses.map((step, index) => <li key={step} aria-current={index === current ? 'step' : undefined} className={index < current ? 'done' : index === current ? 'current' : ''}><i aria-hidden="true">{index < current ? '✓' : index + 1}</i><span>{t(step)}</span></li>)}</ol></div>
}
function StatusPill({ status, t }: { status: BookingStatus, t: (k: TextKey) => string }) { return <span className={`status ${status}`}><i aria-hidden="true" />{t(status)}</span> }
function Metric({ label, value, note, tone }: { label: string, value: string, note: string, tone: string }) { return <div className={`metric ${tone}`}><p>{label}</p><strong>{value}</strong><small>{note}</small></div> }
function Empty({ text }: { text: string }) { return <div className="empty"><span>♻</span><h3>{text}</h3><p>New requests will appear here.</p></div> }
function Loading() { return <div className="loading"><span /><p>Loading BinBuddy…</p></div> }
function dateAfter(days: number) { const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString().slice(0,10) }
function formatDate(date: string, locale: Locale) { return new Date(`${date}T12:00:00`).toLocaleDateString(locale === 'ms' ? 'ms-MY' : 'en-MY', {day:'numeric',month:'short',year:'numeric'}) }

export default App
