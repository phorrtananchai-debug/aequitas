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

const initialForm = {
  name: '',
  contact: '',
  experience: 'มือใหม่',
  assets: '',
  painPoint: '',
  aiLevel: 'ใช้บ้างเป็นครั้งคราว',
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
    'aiLevel',
    'interest',
  ]

  const escapeCell = (value) => `"${String(value || '').replaceAll('"', '""')}"`

  return [
    headers.join(','),
    ...rows.map((row) => headers.map((header) => escapeCell(row[header])).join(',')),
  ].join('\n')
}

function HomePage() {
  const [waitlistEntries, setWaitlistEntries] = useState(() => loadWaitlist())
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')

  useEffect(() => {
    window.localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(waitlistEntries))
  }, [waitlistEntries])

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.name.trim() || !form.contact.trim()) {
      setMessage('กรุณากรอกชื่อและอีเมลหรือ LINE ID ก่อนส่ง')
      return
    }

    const entry = {
      ...form,
      id: `waitlist-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    }

    setWaitlistEntries((current) => [entry, ...current])
    setForm(initialForm)
    setMessage('บันทึกลง waitlist ในเครื่องเรียบร้อยแล้ว')
  }

  function exportCsv() {
    if (!waitlistEntries.length) {
      setMessage('ยังไม่มีรายชื่อใน waitlist ให้ส่งออก')
      return
    }

    const blob = new Blob([toCsv(waitlistEntries)], { type: 'text/csv;charset=utf-8;' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `aequitas-waitlist-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    window.URL.revokeObjectURL(url)
    setMessage('ส่งออก waitlist CSV เรียบร้อยแล้ว')
  }

  return (
    <section className="py-10 sm:py-14">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#738781]">
            Aequitas Beta
          </p>
          <h1 className="mt-5 max-w-4xl font-serif-display text-5xl leading-[0.96] tracking-[-0.05em] text-[#16343d] sm:text-7xl">
            วางแผนพอร์ตแบบ local-first ด้วย AI ที่ช่วยคิด แต่ให้คุณเป็นคนยืนยันเองทุกครั้ง
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-9 text-[#556a71]">
            Aequitas คือ no-API AI Investment OS สำหรับนักลงทุนไทยที่อยากจัดระเบียบพอร์ต วางแผน DCA และเก็บบันทึกการตัดสินใจอย่างสงบ โดยไม่เชื่อม broker account, ไม่เป็น trading bot และไม่ใช่คำแนะนำการลงทุน
          </p>
          <div id="beta-cta" className="mt-8 flex flex-wrap gap-3">
            <a
              href="#waitlist"
              className="min-h-12 rounded-full bg-[#173940] px-6 py-3 text-sm font-medium text-[#edf3ef] transition hover:bg-[#102a30]"
            >
              Join Beta
            </a>
            <Link
              to="/beginner"
              className="min-h-12 rounded-full border border-[#bfd0ca] bg-white/70 px-6 py-3 text-sm font-medium text-[#173940] transition hover:border-[#173940]"
            >
              Try Beginner Mode
            </Link>
            <a
              href="#waitlist"
              className="min-h-12 rounded-full border border-[#bfd0ca] bg-white/70 px-6 py-3 text-sm font-medium text-[#173940] transition hover:border-[#173940]"
            >
              Request Demo
            </a>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <StatCard key={metric.label} {...metric} />
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-x-[14%] top-[8%] h-28 rounded-full bg-[#f7fbf8] blur-3xl" />
          <HeroOrbit />
        </div>
      </div>

      <div id="approach" className="mt-24 grid gap-7 lg:grid-cols-2">
        {principles.map((principle) => (
          <FeatureCard key={principle.title} {...principle} />
        ))}
      </div>

      <div className="mt-24 rounded-[2.5rem] border border-white/60 bg-white/76 p-8 shadow-[0_28px_80px_rgba(18,37,41,0.08)] backdrop-blur lg:p-10">
        <SectionIntro
          eyebrow="Beta CTA"
          title="เข้าร่วม beta ในแบบที่เหมาะกับจังหวะของคุณ"
          description="ไม่ว่าคุณอยากลองใช้เองก่อน ขอ demo แบบสั้น ๆ หรือเข้ามาช่วยให้ feedback ภายหลัง เราออกแบบทางเข้าไว้ให้ชัดและไม่กดดัน"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {betaCtas.map((item) => {
            const className =
              item.style === 'primary'
                ? 'border-[#173940] bg-[#173940] text-[#edf3ef]'
                : 'border-[#d6e1dc] bg-[#eef4f1] text-[#173940]'

            return item.href.startsWith('/') ? (
              <Link
                key={item.title}
                to={item.href}
                className={`rounded-[1.75rem] border p-6 shadow-[0_18px_55px_rgba(18,37,41,0.05)] ${className}`}
              >
                <p className="text-lg font-semibold">{item.title}</p>
                <p className="mt-3 text-sm leading-7">{item.description}</p>
              </Link>
            ) : (
              <a
                key={item.title}
                href={item.href}
                className={`rounded-[1.75rem] border p-6 shadow-[0_18px_55px_rgba(18,37,41,0.05)] ${className}`}
              >
                <p className="text-lg font-semibold">{item.title}</p>
                <p className="mt-3 text-sm leading-7">{item.description}</p>
              </a>
            )
          })}
        </div>
      </div>

      <div className="mt-24 grid gap-8 rounded-[2.5rem] border border-white/60 bg-white/76 p-8 shadow-[0_28px_80px_rgba(18,37,41,0.08)] backdrop-blur lg:grid-cols-[0.95fr_1.05fr] lg:p-10">
        <div>
          <SectionIntro
            eyebrow="Built for Thai investors"
            title="ออกแบบแบบ privacy-first สำหรับนักลงทุนที่ใช้ชีตและข้อมูลของตัวเองอยู่แล้ว"
            description="Aequitas เหมาะกับนักลงทุนไทยที่ใช้ DCA, ETF, US stocks, Thai funds, RMF และ Google Sheets แต่อยากได้พื้นที่ที่สงบกว่าเดิมในการดูพอร์ตและคิดต่อ"
          />
          <div className="mt-8 space-y-4">
            {proofPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-4 rounded-[1.5rem] border border-[#d6e1dc] bg-[#eef4f1] px-5 py-4"
              >
                <span className="h-3 w-3 rounded-full bg-[#8ea9a1]" />
                <p className="text-sm leading-7 text-[#23444d]">{point}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {betaHighlights.map((item) => (
              <div key={item} className="rounded-[1.4rem] bg-[#f4f7f4] px-4 py-4 text-sm text-[#24454c]">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div id="waitlist" className="rounded-[2rem] border border-[#d6e1dc] bg-[#eef4f1] p-6 shadow-[0_18px_55px_rgba(18,37,41,0.05)] sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#728782]">
            Waitlist
          </p>
          <h2 className="mt-4 font-serif-display text-4xl leading-tight tracking-[-0.04em] text-[#16343d]">
            เข้าร่วม waitlist ของ Aequitas beta
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#556970]">
            ข้อมูลจะถูกเก็บไว้ในเครื่องนี้ก่อน เพื่อใช้ทดสอบ funnel และ export รายชื่อสำหรับ beta โดยยังไม่มี backend
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="ชื่อ"
              className="min-h-12 w-full rounded-full border border-[#c7d6cf] bg-white px-4 py-3 text-sm text-[#173940] outline-none"
            />
            <input
              value={form.contact}
              onChange={(event) => updateField('contact', event.target.value)}
              placeholder="อีเมล หรือ LINE ID"
              className="min-h-12 w-full rounded-full border border-[#c7d6cf] bg-white px-4 py-3 text-sm text-[#173940] outline-none"
            />
            <select
              value={form.experience}
              onChange={(event) => updateField('experience', event.target.value)}
              className="min-h-12 w-full rounded-full border border-[#c7d6cf] bg-white px-4 py-3 text-sm text-[#173940] outline-none"
            >
              <option>มือใหม่</option>
              <option>พอมีประสบการณ์</option>
              <option>ลงทุนมาสักพักแล้ว</option>
            </select>
            <input
              value={form.assets}
              onChange={(event) => updateField('assets', event.target.value)}
              placeholder="สินทรัพย์ที่ถืออยู่ตอนนี้ เช่น ETF, กองทุนไทย, หุ้น US"
              className="min-h-12 w-full rounded-full border border-[#c7d6cf] bg-white px-4 py-3 text-sm text-[#173940] outline-none"
            />
            <textarea
              value={form.painPoint}
              onChange={(event) => updateField('painPoint', event.target.value)}
              rows={4}
              placeholder="ตอนนี้อะไรคือ pain point หลักของคุณในการจัดพอร์ตหรือทบทวนการลงทุน"
              className="w-full rounded-[1.5rem] border border-[#c7d6cf] bg-white p-4 text-sm leading-7 text-[#173940] outline-none"
            />
            <select
              value={form.aiLevel}
              onChange={(event) => updateField('aiLevel', event.target.value)}
              className="min-h-12 w-full rounded-full border border-[#c7d6cf] bg-white px-4 py-3 text-sm text-[#173940] outline-none"
            >
              <option>ยังไม่ค่อยใช้ AI</option>
              <option>ใช้บ้างเป็นครั้งคราว</option>
              <option>ใช้ประจำอยู่แล้ว</option>
            </select>
            <select
              value={form.interest}
              onChange={(event) => updateField('interest', event.target.value)}
              className="min-h-12 w-full rounded-full border border-[#c7d6cf] bg-white px-4 py-3 text-sm text-[#173940] outline-none"
            >
              <option value="beta">สนใจเข้าร่วม beta</option>
              <option value="demo">สนใจขอ demo</option>
              <option value="feedback">สนใจช่วยให้ feedback</option>
            </select>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="min-h-12 rounded-full bg-[#173940] px-5 py-3 text-sm font-medium text-[#edf3ef] transition hover:bg-[#102b31]"
              >
                Join Beta
              </button>
              <button
                type="button"
                onClick={exportCsv}
                className="min-h-12 rounded-full border border-[#c7d6cf] bg-white px-5 py-3 text-sm font-medium text-[#173940] transition hover:border-[#173940]"
              >
                Export Waitlist CSV
              </button>
            </div>
          </form>

          <div className="mt-5 rounded-[1.4rem] bg-white/80 px-4 py-4 text-sm leading-7 text-[#5e726b]">
            รายชื่อที่บันทึกในเครื่องแล้ว: {waitlistEntries.length} รายการ
          </div>
          {message ? <p className="mt-4 text-sm text-[#5e726b]">{message}</p> : null}
        </div>
      </div>

      <div
        id="disclaimer"
        className="mt-24 rounded-[2.5rem] border border-[#d6e1dc] bg-[#eef4f1] p-8 shadow-[0_18px_55px_rgba(18,37,41,0.05)] lg:p-10"
      >
        <SectionIntro
          eyebrow="Disclaimer"
          title="Aequitas เป็นเครื่องมือสำหรับวางแผนพอร์ตและบันทึกการลงทุน"
          description="Aequitas is a portfolio planning and journaling tool. It does not provide personalized financial advice, does not connect to broker accounts, and does not execute trades."
        />
      </div>
    </section>
  )
}

export default HomePage
