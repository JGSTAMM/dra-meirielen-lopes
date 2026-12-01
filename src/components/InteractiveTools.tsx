'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import confetti from 'canvas-confetti'
import { Check, Sparkles, Award, Heart, Smile } from 'lucide-react'
import { CHECKLIST_TIA_MEIRI } from '@/lib/site-data'
import TiltCard3D from './TiltCard3D'

type ResultCaseKey = 'clareamento' | 'labios-antes-depois' | 'labios-delicado'

interface ResultCase {
  key: ResultCaseKey
  label: string
  badge: string
  badgeColor: string
  image: string
  alt: string
  caption: string
  aspect: string
}

const CLINICAL_CASES: ResultCase[] = [
  {
    key: 'clareamento',
    label: 'Clareamento',
    badge: 'Autoestima & Técnica',
    badgeColor: 'bg-ouro text-obsidian-950',
    image: '/images/clareamento-antes-depois.jpg',
    alt: 'Antes e depois de clareamento dental de consultório realizado pela Dra. Meiriélen Lopes CRO/RS 34.132 em Torres',
    caption:
      'Clareamento de consultório real: um sorriso mais branco começa com cuidado, técnica e preservação do esmalte.',
    aspect: 'aspect-[4/4.4]',
  },
  {
    key: 'labios-antes-depois',
    label: 'Lábios (Antes/Depois)',
    badge: 'Harmonização Natural',
    badgeColor: 'bg-jaleco-rosa text-obsidian-950',
    image: '/images/preenchimento-labial-antes-depois.jpg',
    alt: 'Antes e depois de preenchimento labial delicado realizado pela Dra. Meiriélen Lopes em Torres/RS',
    caption:
      'Preenchimento labial com hidratação, contorno suave e volume proporcional para realçar a beleza natural.',
    aspect: 'aspect-[4/4.4]',
  },
  {
    key: 'labios-delicado',
    label: 'Delicado & Harmônico',
    badge: 'Toque Suave',
    badgeColor: 'bg-jaleco-lavanda text-obsidian-950',
    image: '/images/preenchimento-labial-delicado.jpg',
    alt: 'Resultado delicado e harmônico de preenchimento labial conduzido pela Dra. Meiriélen Lopes',
    caption:
      'Resultado delicado e harmônico que respeita a identidade facial em todas as fases da vida.',
    aspect: 'aspect-[4/4.4]',
  },
]

const ACCENT_STYLES: Record<
  'rosa' | 'sol' | 'ceu' | 'menta' | 'lavanda',
  { ring: string; pill: string; check: string }
> = {
  rosa: {
    ring: 'border-jaleco-rosa/45 bg-jaleco-rosa/10',
    pill: 'text-jaleco-rosa',
    check: 'bg-jaleco-rosa text-obsidian-950',
  },
  sol: {
    ring: 'border-jaleco-sol/45 bg-jaleco-sol/10',
    pill: 'text-jaleco-sol',
    check: 'bg-jaleco-sol text-obsidian-950',
  },
  ceu: {
    ring: 'border-jaleco-ceu/45 bg-jaleco-ceu/10',
    pill: 'text-jaleco-ceu',
    check: 'bg-jaleco-ceu text-obsidian-950',
  },
  menta: {
    ring: 'border-jaleco-menta/45 bg-jaleco-menta/10',
    pill: 'text-jaleco-menta',
    check: 'bg-jaleco-menta text-obsidian-950',
  },
  lavanda: {
    ring: 'border-jaleco-lavanda/45 bg-jaleco-lavanda/10',
    pill: 'text-jaleco-lavanda',
    check: 'bg-jaleco-lavanda text-obsidian-950',
  },
}

export function ClinicalResultsShowcase() {
  const [activeKey, setActiveKey] = useState<ResultCaseKey>('clareamento')
  const activeIndex = Math.max(
    0,
    CLINICAL_CASES.findIndex((item) => item.key === activeKey)
  )
  const activeCase = CLINICAL_CASES[activeIndex]

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      const next = CLINICAL_CASES[(idx + 1) % CLINICAL_CASES.length]
      setActiveKey(next.key)
      document.getElementById(`tab-${next.key}`)?.focus()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      const prev =
        CLINICAL_CASES[(idx - 1 + CLINICAL_CASES.length) % CLINICAL_CASES.length]
      setActiveKey(prev.key)
      document.getElementById(`tab-${prev.key}`)?.focus()
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Interactive Case Switcher (WAI-ARIA Tablist + WCAG 1.4.1 shape indicator) */}
      <div
        role="tablist"
        aria-label="Selecionar resultado clínico real"
        className="flex items-center justify-center gap-2 mb-4 overflow-x-auto pb-1"
      >
        {CLINICAL_CASES.map((item, idx) => {
          const isActive = item.key === activeKey
          return (
            <button
              key={item.key}
              id={`tab-${item.key}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveKey(item.key)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`relative shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors duration-200 border ${
                isActive
                  ? 'bg-gradient-to-r from-ouro to-ouro-light text-obsidian-950 border-ouro-light shadow-gold-glow after:content-[""] after:absolute after:inset-x-3 after:-bottom-1 after:border-b-[3px] after:border-jaleco-rosa'
                  : 'bg-obsidian-800/85 text-marfim-200 border-ouro/25 hover:border-ouro/60 hover:text-marfim-50'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        aria-labelledby={`tab-${activeCase.key}`}
        tabIndex={0}
      >
        <TiltCard3D
          maxTilt={4}
          scale={1.01}
          className="w-full rounded-3xl overflow-hidden shadow-3d-lift border border-ouro/35"
        >
          <div
            className={`relative w-full ${activeCase.aspect} overflow-hidden bg-obsidian-900`}
          >
            <Image
              src={activeCase.image}
              alt={activeCase.alt}
              fill
              className="object-cover object-center transition-all duration-500"
              sizes="(max-width: 768px) 100vw, 560px"
            />

            <div className="absolute top-3 left-3 z-10">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-obsidian-950/85 backdrop-blur-md text-marfim-50 border border-ouro/40 shadow-md">
                Caso Clínico Real
              </span>
            </div>

            <div className="absolute top-3 right-3 z-10">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1 ${activeCase.badgeColor}`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {activeCase.badge}
              </span>
            </div>
          </div>
        </TiltCard3D>

        <p className="mt-3.5 text-center text-xs sm:text-sm text-marfim-100 leading-relaxed bg-obsidian-950/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-ouro/25">
          {activeCase.caption}
        </p>
      </div>
    </div>
  )
}

export function TiaMeiriChecklistInteractive() {
  const [checkedItems, setCheckedItems] = useState<number[]>([1, 2])
  const [isAllCompleted, setIsAllCompleted] = useState(false)

  const toggleItem = (step: number) => {
    const next = checkedItems.includes(step)
      ? checkedItems.filter((s) => s !== step)
      : [...checkedItems, step]

    setCheckedItems(next)

    if (next.length === CHECKLIST_TIA_MEIRI.length) {
      setIsAllCompleted(true)
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#FF6B9D', '#FFD166', '#4CC9F0', '#38E4AE', '#B388FF'],
      })
    } else {
      setIsAllCompleted(false)
    }
  }

  const progressPercent = Math.round(
    (checkedItems.length / CHECKLIST_TIA_MEIRI.length) * 100
  )

  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl p-6 md:p-8 jaleco-card-frame">
      {/* Header with live colorful progress ring */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-ouro/20">
        <div>
          <span className="text-xs font-bold tracking-wider uppercase text-jaleco-sol flex items-center gap-1.5">
            <Smile className="w-4 h-4 text-jaleco-rosa" /> Missão Sorriso da Tia Meiri
          </span>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-marfim-50 mt-1">
            Checklist de Prevenção Infantil &amp; Família
          </h3>
          <p className="text-xs md:text-sm text-marfim-200 mt-0.5">
            Marque os hábitos que vocês já praticam em casa e ganhe a estrelinha da Tia Meiri:
          </p>
        </div>

        <div className="flex items-center gap-3 bg-obsidian-950/90 px-4 py-2.5 rounded-2xl border border-ouro/30 shrink-0">
          <div className="text-right">
            <span className="block text-[11px] font-semibold text-marfim-300 uppercase tracking-wider">
              Proteção
            </span>
            <span className="text-lg font-bold text-ouro-light tabular-nums">
              {progressPercent}%
            </span>
          </div>
          <div className="w-12 h-12 relative flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-obsidian-700"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-jaleco-menta transition-all duration-500 ease-out"
                strokeDasharray={`${progressPercent}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[10px] font-bold text-marfim-50 tabular-nums">
              {checkedItems.length}/5
            </span>
          </div>
        </div>
      </div>

      {/* Semantic Checklist List */}
      <ul className="mt-6 space-y-3.5">
        {CHECKLIST_TIA_MEIRI.map((item) => {
          const isChecked = checkedItems.includes(item.step)
          const style = ACCENT_STYLES[item.accent]
          return (
            <li key={item.step}>
              <button
                type="button"
                onClick={() => toggleItem(item.step)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-start gap-4 ${
                  isChecked
                    ? `${style.ring} shadow-sm`
                    : 'bg-obsidian-900/75 hover:bg-obsidian-800/85 border-ouro/15'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 ${
                    isChecked
                      ? `${style.check} shadow-sm scale-105`
                      : 'border-2 border-marfim-400/50 bg-obsidian-950'
                  }`}
                >
                  {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-xs font-bold tabular-nums ${style.pill}`}>
                      Missão 0{item.step}
                    </span>
                    <span className="font-bold text-sm md:text-base text-marfim-50">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-marfim-200 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </button>
            </li>
          )
        })}
      </ul>

      {isAllCompleted && (
        <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-jaleco-menta/15 via-ouro/15 to-jaleco-rosa/15 border border-jaleco-menta/40 text-marfim-50 flex items-center gap-3 animate-fade-in">
          <Award className="w-6 h-6 text-jaleco-sol shrink-0" />
          <p className="text-xs md:text-sm font-semibold">
            Parabéns! Sorriso Nota 10 aprovado pela Tia Meiri! Continue cuidando com amor e mantenha a revisão semestral em dia.
          </p>
          <Heart className="w-5 h-5 text-jaleco-rosa shrink-0 hidden sm:block" />
        </div>
      )}
    </div>
  )
}
