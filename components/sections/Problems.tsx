'use client'

import { useCallback, useEffect, useId, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, X } from 'lucide-react'

import { ScrollReveal } from '@/components/motion/ScrollReveal'
import { CTAButton } from '@/components/ui/CTAButton'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'

const PROBLEMS = [
  {
    num: '01',
    title: 'No shared ledger',
    desc: 'HR, payroll and finance each keep their own version of the same company. Month-end is a negotiation.',
    service: 'Software Development',
    href: '/services/software-development',
    build: 'One platform where HR, payroll and finance work from the same records.',
    before: ['Three versions of the same numbers', 'Month-end spent reconciling', 'Compliance checked by hand'],
    after: ['One set of records for every team', 'Payroll and finance post to one ledger', 'KRA compliance built in'],
    stat: '12 weeks',
    statLabel: 'Eagle HR Consultants: six integrated modules, live.',
  },
  {
    num: '02',
    title: 'Excel is the integration layer',
    desc: 'Every report starts with an export. By the time the numbers agree, the decision has already been made.',
    service: 'System Integration',
    href: '/services/system-integration',
    build: 'Your systems connected, so reports update themselves.',
    before: ['Every report starts with an export', 'Numbers agree after the decision', 'One person holds the spreadsheet together'],
    after: ['Systems joined through APIs and data pipelines', 'M-Pesa, bank and KRA data in one place', 'Live reports, no re-keying'],
    stat: '3 APIs',
    statLabel: 'R4 Automotive: supplier systems connected to one checkout.',
  },
  {
    num: '03',
    title: 'Software bought for last year’s gap',
    desc: 'A tool for payroll. Another for leave. WhatsApp for the rest. None of them were designed to run the company.',
    service: 'IT Consulting',
    href: '/services/it-consulting',
    build: 'A clear plan for what to keep, what to replace and what to connect.',
    before: ['A different tool for every gap', 'Paying for features that overlap', 'No one owns the whole picture'],
    after: ['An architecture review of what you run today', 'A roadmap with costs before any build', 'One accountable technology partner'],
    stat: '48 hours',
    statLabel: 'From review to a written readout you can act on.',
  },
  {
    num: '04',
    title: 'Headcount as the workaround',
    desc: 'People hired to keep the old system running. The payroll grew. The system did not.',
    service: 'Digital Transformation',
    href: '/services/digital-transformation',
    build: 'The repeat work automated, so your team does the work that needs judgement.',
    before: ['People hired to move data between systems', 'Payroll grows, output does not', 'Know-how lives in a few heads'],
    after: ['Quotes, approvals and payments automated', 'Processes documented and owned', 'Growth without adding admin staff'],
    stat: '30 seconds',
    statLabel: 'R4 Automotive: quote time, down from 2 to 5 days.',
  },
] as const

type Problem = (typeof PROBLEMS)[number]

function ProblemPanel({
  problem,
  panelId,
  labelledBy,
  reduced,
}: {
  problem: Problem
  panelId: string
  labelledBy: string
  reduced: boolean | null
}) {
  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={labelledBy}
      className="overflow-hidden rounded-card border border-white/[0.08] bg-[#111111] shadow-[0_18px_50px_-38px_rgba(0,0,0,0.6)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={problem.num}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -4 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.25, ease: 'easeOut' }
          }
        >
          <div className="border-b border-white/[0.08] p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/50">
                What we build
              </span>
              <span className="border border-brand-500/35 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-500">
                {problem.service}
              </span>
            </div>
            <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.02em] text-white lg:text-3xl">
              {problem.build}
            </h3>
          </div>

          <div className="grid grid-cols-1 border-b border-white/[0.08] sm:grid-cols-2">
            <div className="border-b border-white/[0.08] px-9 py-7 sm:border-b-0 sm:border-r">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/50">
                Today
              </p>
              <ul className="mt-5 space-y-4">
                {problem.before.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <X
                      size={16}
                      strokeWidth={2}
                      className="mt-0.5 shrink-0 text-white/35"
                      aria-hidden
                    />
                    <span className="text-[15px] leading-snug text-white/60">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-9 py-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-brand-500">
                With Raven
              </p>
              <ul className="mt-5 space-y-4">
                {problem.after.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <Check
                      size={16}
                      strokeWidth={2.2}
                      className="mt-0.5 shrink-0 text-brand-500"
                      aria-hidden
                    />
                    <span className="text-[15px] font-normal leading-snug text-white">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-6 px-9 py-7 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-4xl font-bold tracking-[-0.03em] text-white tabular-nums">
                {problem.stat}
              </p>
              <p className="mt-2 max-w-sm text-sm text-white/60">{problem.statLabel}</p>
            </div>
            <Link
              href={problem.href}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 border border-white/[0.16] px-[18px] text-sm font-semibold text-brand-500 transition-colors hover:border-brand-500/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500"
            >
              View service
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function ProblemTab({
  problem,
  index,
  selected,
  onSelect,
  tabId,
  panelId,
}: {
  problem: Problem
  index: number
  selected: boolean
  onSelect: (index: number) => void
  tabId: string
  panelId: string
}) {
  const reduced = useReducedMotion()

  return (
    <button
      type="button"
      id={tabId}
      role="tab"
      aria-selected={selected}
      aria-controls={panelId}
      tabIndex={selected ? 0 : -1}
      onClick={() => onSelect(index)}
      className={`relative w-full border-b border-white/[0.08] py-6 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500 lg:py-7 ${
        selected ? 'text-white' : 'text-white/50'
      }`}
    >
      {selected ? (
        <motion.span
          className="absolute inset-x-0 top-0 h-px origin-left bg-brand-500"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 0.3, ease: 'easeOut' }}
          aria-hidden
        />
      ) : null}

      <div className="flex items-baseline gap-4">
        <span
          className={`font-mono text-xs font-semibold tabular-nums ${
            selected ? 'text-brand-500' : 'text-[#FFA91F]/70'
          }`}
        >
          {problem.num}
        </span>
        <span className="text-xl font-semibold tracking-tight lg:text-2xl">{problem.title}</span>
      </div>

      {selected ? (
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60 lg:text-base">
          {problem.desc}
        </p>
      ) : null}
    </button>
  )
}

export function Problems() {
  const [selected, setSelected] = useState(0)
  const reduced = useReducedMotion()
  const baseId = useId()
  const problem = PROBLEMS[selected] ?? PROBLEMS[0]

  const onSelect = useCallback((index: number) => {
    setSelected(index)
  }, [])

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    setSelected((current) => {
      const next =
        event.key === 'ArrowDown'
          ? (current + 1) % PROBLEMS.length
          : (current - 1 + PROBLEMS.length) % PROBLEMS.length
      return next
    })
  }, [])

  useEffect(() => {
    const desktop = document.getElementById(`${baseId}-tab-${selected}`)
    const mobile = document.getElementById(`${baseId}-tab-m-${selected}`)
    const active = window.matchMedia('(min-width: 1024px)').matches ? desktop : mobile
    if (active && document.activeElement?.getAttribute('role') === 'tab') {
      active.focus()
    }
  }, [baseId, selected])

  return (
    <section
      id="problems"
      aria-labelledby="problems-heading"
      className="relative isolate min-w-0 overflow-x-clip bg-[#0A0A0A] py-24 text-white lg:py-32"
    >
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-7xl px-5 md:px-8 lg:px-12">
        <ScrollReveal>
          <SectionEyebrow gutterBottom={false} className="mb-3">
            Where growth stalls
          </SectionEyebrow>
          <h2
            id="problems-heading"
            className="text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white md:text-4xl lg:text-5xl"
          >
            Where is your business stuck?
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 lg:text-lg">
            Pick the problem that sounds familiar. See what we build for it, and what it delivered for a
            client.
          </p>
        </ScrollReveal>

        {/* Desktop: side-by-side picker */}
        <div className="mt-16 hidden items-start gap-16 lg:mt-20 lg:grid lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Growth stall problems"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="col-span-5 border-t border-white/[0.08]"
          >
            {PROBLEMS.map((item, index) => (
              <ProblemTab
                key={item.num}
                problem={item}
                index={index}
                selected={selected === index}
                onSelect={onSelect}
                tabId={`${baseId}-tab-${index}`}
                panelId={`${baseId}-panel-desktop`}
              />
            ))}
          </div>

          <div className="col-span-7 min-w-0">
            <ProblemPanel
              problem={problem}
              panelId={`${baseId}-panel-desktop`}
              labelledBy={`${baseId}-tab-${selected}`}
              reduced={reduced}
            />
          </div>
        </div>

        {/* Mobile / tablet: accordion — panel under selected tab */}
        <div
          role="tablist"
          aria-label="Growth stall problems"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="mt-16 border-t border-white/[0.08] lg:mt-20 lg:hidden"
        >
          {PROBLEMS.map((item, index) => {
            const isSelected = selected === index
            return (
              <div key={item.num}>
                <ProblemTab
                  problem={item}
                  index={index}
                  selected={isSelected}
                  onSelect={onSelect}
                  tabId={`${baseId}-tab-m-${index}`}
                  panelId={`${baseId}-panel-m-${index}`}
                />
                {isSelected ? (
                  <div className="pb-8 pt-2">
                    <ProblemPanel
                      problem={item}
                      panelId={`${baseId}-panel-m-${index}`}
                      labelledBy={`${baseId}-tab-m-${index}`}
                      reduced={reduced}
                    />
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>

        <ScrollReveal className="mt-16 border-t border-white/[0.08] pt-10 lg:mt-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 max-w-xl">
              <p className="text-xl font-semibold tracking-tight text-white lg:text-2xl">
                Not sure which one is yours?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/60 lg:text-base">
                Thirty minutes is enough to find out, and to know if we are a fit.
              </p>
            </div>
            <CTAButton href="/book" variant="primary" className="shrink-0">
              Book 30 minutes
            </CTAButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
