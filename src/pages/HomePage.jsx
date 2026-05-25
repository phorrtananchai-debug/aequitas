import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard.jsx'
import HeroOrbit from '../components/HeroOrbit.jsx'
import SectionIntro from '../components/SectionIntro.jsx'
import StatCard from '../components/StatCard.jsx'
import {
  betaCtas,
  betaHighlights,
  metrics,
  principles,
  proofPoints,
} from '../data/landing.js'

const WAITLIST_STORAGE_KEY = 'aequitas-beta-waitlist:v1'
const WAITLIST_WEBHOOK_URL = import.meta.env.VITE_AEQUITAS_WAITLIST_WEBHOOK_URL?.trim()

const initialForm = {
  name: '',
  contact: '',
  experience: 'มือใหม่',
  assets: '',
  painPoint: '',
  aiUsage: 'ใช้บ้างเป็นครั้งคราว',
  interest: 'beta',
}

function loadWaitlist() {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const saved = window.localStorage.getItem(WAITLIST_STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function toCsv(rows) {
  const headers = [
    'submittedAt',
    'name',
    'contact',
    'experience',
    'assets',
    'painPoint',
    'aiUsage',
    'interest',
    'source',
    'deliveryStatus',
  ]

  const escapeCell = (value) => `"${String(value || '').replaceAll('"', '""')}"`

  return [
    headers.join(','),
    ...rows.map((row) => headers.map((header) => escapeCell(row[header])).join(',')),
  ].join('\n')
}

function WaitlistField({ label, helper, children }) {
  return (
    <label className="stack-2">
      <span className="type-label">{label}</span>
      {children}
      {helper ? <span className="field-helper">{helper}</span> : null}
    </label>
  )
}

async function submitWaitlist(entry) {
  if (!WAITLIST_WEBHOOK_URL) {
    throw new Error('missing-webhook')
  }

  const response = await fetch(WAITLIST_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: entry.name,
      contact: entry.contact,
      experience: entry.experience,
      assets: entry.assets,
      painPoint: entry.painPoint,
      aiUsage: entry.aiUsage,
      interest: entry.interest,
      source: entry.source,
    }),
  })

  if (!response.ok) {
    throw new Error(`http-${response.status}`)
  }

  const payload = await response.json().catch(() => null)

  if (payload && payload.ok === false) {
    throw new Error(payload.error || 'submit-failed')
  }
}

function HomePage() {
  const [waitlistEntries, setWaitlistEntries] = useState(() => loadWaitlist())
  const [form, setForm] = useState(() => initialForm)
  const [message, setMessage] = useState('')
  const [submitState, setSubmitState] = useState('idle')

  useEffect(() => {
    window.localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(waitlistEntries))
  }, [waitlistEntries])

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!form.name.trim() || !form.contact.trim()) {
      setSubmitState('error')
      setMessage('ส่งไม่สำเร็จ ลองอีกครั้ง')
      return
    }

    const entry = {
      ...form,
      id: `waitlist-${Date.now()}`,
      source: 'Aequitas Website',
      submittedAt: new Date().toISOString(),
      deliveryStatus: 'pending',
    }

    setSubmitState('loading')
    setMessage('')

    try {
      await submitWaitlist(entry)
      setWaitlistEntries((current) => [{ ...entry, deliveryStatus: 'sent' }, ...current])
      setForm(initialForm)
      setSubmitState('success')
      setMessage('ส่งข้อมูลแล้ว')
    } catch (error) {
      console.error('Aequitas waitlist submission failed. Kept local backup.', error)
      setWaitlistEntries((current) => [{ ...entry, deliveryStatus: 'local-backup' }, ...current])
      setSubmitState('error')
      setMessage('ส่งไม่สำเร็จ ลองอีกครั้ง')
    }
  }

  function exportCsv() {
    if (!waitlistEntries.length) {
      setSubmitState('error')
      setMessage('ส่งไม่สำเร็จ ลองอีกครั้ง')
      return
    }

    const blob = new Blob([toCsv(waitlistEntries)], { type: 'text/csv;charset=utf-8;' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `aequitas-waitlist-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    window.URL.revokeObjectURL(url)
    setSubmitState('idle')
    setMessage('')
  }

  const submitLabel =
    submitState === 'loading'
      ? 'กำลังส่งข้อมูล...'
      : submitState === 'success'
        ? 'ส่งข้อมูลแล้ว'
        : 'เข้าร่วม Beta'

  return (
    <section className="stack-6 py-6 sm:py-10">
      <div className="grid items-start gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <div className="stack-6">
          <div className="stack-4">
            <p className="type-eyebrow">Aequitas Beta</p>
            <h1 className="type-display measure-reading-tight">
              พื้นที่สงบสำหรับจัดพอร์ต คิดทบทวน และใช้ AI ช่วยสรุปแบบที่คุณยังเป็นคนยืนยันทุกครั้ง
            </h1>
            <p className="type-body measure-reading">
              Aequitas คือ No-API AI Investment OS สำหรับนักลงทุนไทยที่อยากจัดระเบียบพอร์ตด้วยวิธี local-first
              ไม่เชื่อมบัญชีโบรกเกอร์ ไม่เป็น trading bot และไม่ได้ให้คำแนะนำการลงทุนส่วนบุคคล
            </p>
          </div>

          <div id="beta-cta" className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#waitlist" className="btn-base btn-primary">
              เข้าร่วม Beta
            </a>
            <Link to="/beginner" className="btn-base btn-secondary">
              ลอง Beginner Mode
            </Link>
            <a href="#waitlist" className="btn-base btn-secondary">
              ขอ Demo
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <StatCard key={metric.label} {...metric} />
            ))}
          </div>
        </div>

        <div className="surface-card-soft p-6 sm:p-8">
          <HeroOrbit />
        </div>
      </div>

      <div id="approach" className="grid gap-5 lg:grid-cols-2">
        {principles.map((principle) => (
          <FeatureCard key={principle.title} {...principle} />
        ))}
      </div>

      <div className="surface-card p-6 sm:p-8">
        <SectionIntro
          eyebrow="Beta CTA"
          title="เข้าร่วม beta ในแบบที่เหมาะกับจังหวะของคุณ"
          description="ไม่ว่าคุณอยากลองใช้เองก่อน ขอ demo แบบสั้น ๆ หรือเข้ามาช่วยให้ feedback ภายหลัง เราออกแบบทางเข้าไว้ให้ชัดและไม่กดดัน"
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {betaCtas.map((item) => {
            const className = item.style === 'primary' ? 'surface-card-soft' : 'surface-subcard'

            return item.href.startsWith('/') ? (
              <Link key={item.title} to={item.href} className={`${className} stack-3 p-6 transition hover:-translate-y-[1px]`}>
                <p className="type-card-title">{item.title}</p>
                <p className="type-caption">{item.description}</p>
              </Link>
            ) : (
              <a key={item.title} href={item.href} className={`${className} stack-3 p-6 transition hover:-translate-y-[1px]`}>
                <p className="type-card-title">{item.title}</p>
                <p className="type-caption">{item.description}</p>
              </a>
            )
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="surface-card p-6 sm:p-8">
          <SectionIntro
            eyebrow="Built for Thai investors"
            title="ออกแบบให้เหมาะกับคนที่ใช้ชีตของตัวเองอยู่แล้ว และอยากได้พื้นที่คิดที่สงบขึ้น"
            description="Aequitas เหมาะกับนักลงทุนไทยที่ใช้ DCA, ETF, US stocks, Thai funds, RMF หรือ Google Sheets อยู่แล้ว แต่อยากเห็นภาพรวมและเหตุผลการตัดสินใจในพื้นที่ที่อ่านง่ายกว่าเดิม"
          />

          <div className="mt-8 stack-3">
            {proofPoints.map((point) => (
              <div key={point} className="surface-subcard flex items-start gap-3 px-4 py-4">
                <span className="mt-2 h-2 w-2 rounded-full bg-[var(--ae-accent)]/55" />
                <p className="text-sm leading-7 text-[var(--ae-text-soft)]">{point}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {betaHighlights.map((item) => (
              <div key={item} className="surface-muted px-4 py-4 text-sm leading-7 text-[var(--ae-text-soft)]">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div id="waitlist" className="surface-card-soft p-6 sm:p-8">
          <div className="stack-3">
            <p className="type-eyebrow">Waitlist</p>
            <h2 className="type-section measure-reading-tight">เข้าร่วม waitlist ของ Aequitas beta</h2>
            <p className="type-caption measure-reading">
              ข้อมูลนี้ใช้เพื่อคัดเลือกและติดต่อผู้สนใจทดลอง Aequitas Beta เท่านั้น ไม่ใช่ข้อมูลพอร์ตการลงทุนของคุณ
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 stack-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <WaitlistField label="ชื่อ">
                <input
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  placeholder="ชื่อ"
                  className="field-input"
                />
              </WaitlistField>
              <WaitlistField label="อีเมล หรือ LINE ID">
                <input
                  value={form.contact}
                  onChange={(event) => updateField('contact', event.target.value)}
                  placeholder="you@example.com หรือ yourlineid"
                  className="field-input"
                />
              </WaitlistField>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <WaitlistField label="ประสบการณ์การลงทุน">
                <select
                  value={form.experience}
                  onChange={(event) => updateField('experience', event.target.value)}
                  className="field-select"
                >
                  <option>มือใหม่</option>
                  <option>พอมีประสบการณ์</option>
                  <option>ลงทุนมาสักพักแล้ว</option>
                </select>
              </WaitlistField>
              <WaitlistField label="ใช้ AI แค่ไหนตอนนี้">
                <select
                  value={form.aiUsage}
                  onChange={(event) => updateField('aiUsage', event.target.value)}
                  className="field-select"
                >
                  <option>ยังไม่ค่อยใช้ AI</option>
                  <option>ใช้บ้างเป็นครั้งคราว</option>
                  <option>ใช้ประจำอยู่แล้ว</option>
                </select>
              </WaitlistField>
            </div>

            <WaitlistField label="ตอนนี้ถือสินทรัพย์อะไรอยู่บ้าง" helper="เช่น ETF, กองทุนไทย, หุ้น US, RMF">
              <input
                value={form.assets}
                onChange={(event) => updateField('assets', event.target.value)}
                placeholder="บอกคร่าว ๆ ตามที่คุณถืออยู่จริง"
                className="field-input"
              />
            </WaitlistField>

            <WaitlistField label="Pain point หลักตอนนี้คืออะไร">
              <textarea
                value={form.painPoint}
                onChange={(event) => updateField('painPoint', event.target.value)}
                rows={5}
                placeholder="เล่าว่าตอนนี้อะไรทำให้การจัดพอร์ตหรือทบทวนการลงทุนยังไม่ลื่น"
                className="field-textarea"
              />
            </WaitlistField>

            <WaitlistField label="สนใจแบบไหน">
              <select
                value={form.interest}
                onChange={(event) => updateField('interest', event.target.value)}
                className="field-select"
              >
                <option value="beta">สนใจเข้าร่วม beta</option>
                <option value="demo">สนใจขอ demo</option>
                <option value="feedback">สนใจช่วยให้ feedback</option>
              </select>
            </WaitlistField>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" disabled={submitState === 'loading'} className="btn-base btn-primary">
                {submitLabel}
              </button>
              <button type="button" onClick={exportCsv} className="btn-base btn-secondary">
                Export Waitlist CSV
              </button>
            </div>
          </form>

          <div className="mt-6 surface-subcard px-4 py-4">
            <p className="type-caption">รายชื่อที่บันทึกในเครื่องแล้ว: {waitlistEntries.length} รายการ</p>
          </div>
          {message ? (
            <p className={`mt-4 type-helper ${submitState === 'error' ? 'text-[var(--ae-danger)]' : 'text-[var(--ae-accent)]'}`}>
              {message}
            </p>
          ) : null}
        </div>
      </div>

      <div id="disclaimer" className="surface-card-soft p-6 sm:p-8">
        <SectionIntro
          eyebrow="Disclaimer"
          title="Aequitas เป็นเครื่องมือสำหรับวางแผนพอร์ตและเก็บบันทึกการลงทุน"
          description="Aequitas is a portfolio planning and journaling tool. It does not provide personalized financial advice, does not connect to broker accounts, and does not execute trades."
        />
      </div>
    </section>
  )
}

export default HomePage
