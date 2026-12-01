'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import confetti from 'canvas-confetti'
import {
  MessageCircle,
  Smile,
  Sparkles,
  Heart,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Calendar,
  Star,
  ArrowRight,
  Globe,
} from 'lucide-react'
import { InstagramIcon } from '@/components/Icons'
import { SITE_METADATA, WHATSAPP_LINKS, QUICK_LINKS } from '@/lib/site-data'
import TiltCard3D from './TiltCard3D'

const ACCENT_MAP = {
  ouro: {
    iconBg: 'bg-ouro/15 border-ouro/35',
    badge: 'bg-ouro/20 text-ouro-light border-ouro/35',
    hoverBorder: 'hover:border-ouro',
  },
  rosa: {
    iconBg: 'bg-jaleco-rosa/15 border-jaleco-rosa/35',
    badge: 'bg-jaleco-rosa/15 text-jaleco-rosa border-jaleco-rosa/35',
    hoverBorder: 'hover:border-jaleco-rosa/70',
  },
  ceu: {
    iconBg: 'bg-jaleco-ceu/15 border-jaleco-ceu/35',
    badge: 'bg-jaleco-ceu/15 text-jaleco-ceu border-jaleco-ceu/35',
    hoverBorder: 'hover:border-jaleco-ceu/70',
  },
  lavanda: {
    iconBg: 'bg-jaleco-lavanda/15 border-jaleco-lavanda/35',
    badge: 'bg-jaleco-lavanda/15 text-jaleco-lavanda border-jaleco-lavanda/35',
    hoverBorder: 'hover:border-jaleco-lavanda/70',
  },
  sol: {
    iconBg: 'bg-jaleco-sol/15 border-jaleco-sol/35',
    badge: 'bg-jaleco-sol/15 text-jaleco-sol border-jaleco-sol/35',
    hoverBorder: 'hover:border-jaleco-sol/70',
  },
  menta: {
    iconBg: 'bg-jaleco-menta/15 border-jaleco-menta/35',
    badge: 'bg-jaleco-menta/15 text-jaleco-menta border-jaleco-menta/35',
    hoverBorder: 'hover:border-jaleco-menta/70',
  },
}

export default function BioLinkHub() {
  const [bookedMode, setBookedMode] = useState<'kids' | 'adult' | null>(null)

  const handleQuickBook = (mode: 'kids' | 'adult') => {
    setBookedMode(mode)
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.55 },
      colors: ['#D4AF37', '#FF6B9D', '#FFD166', '#4CC9F0', '#38E4AE', '#B388FF'],
    })

    const targetUrl = mode === 'kids' ? WHATSAPP_LINKS.kids : WHATSAPP_LINKS.hof
    setTimeout(() => {
      window.open(targetUrl, '_blank', 'noopener,noreferrer')
    }, 550)
  }

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageCircle':
        return <MessageCircle className="w-6 h-6 text-emerald-400" />
      case 'Smile':
        return <Smile className="w-6 h-6 text-jaleco-rosa" />
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-jaleco-ceu" />
      case 'Heart':
        return <Heart className="w-6 h-6 text-jaleco-lavanda" />
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-jaleco-sol" />
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-jaleco-menta" />
      case 'Instagram':
        return <InstagramIcon className="w-6 h-6 text-jaleco-rosa" />
      default:
        return <ArrowRight className="w-6 h-6 text-ouro" />
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      {/* Profile Header */}
      <div className="relative flex flex-col items-center text-center mb-6">
        <div className="relative group">
          <div className="absolute -inset-1 rounded-full jaleco-ribbon opacity-90 blur-[2px] group-hover:opacity-100 transition duration-300" />
          <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-obsidian-950 shadow-gold-glow">
            <Image
              src="/images/dra-meirielen-avatar.jpg"
              alt="Dra. Meiriélen Lopes - Cirurgiã-Dentista e Odontopediatra em Torres/RS"
              width={160}
              height={160}
              priority
              className="w-full h-full object-cover object-center"
            />
          </div>
          <span
            className="absolute bottom-1 right-2 w-5 h-5 bg-emerald-500 border-2 border-obsidian-950 rounded-full flex items-center justify-center shadow-md"
            title="Atendimento em Torres/RS"
          >
            <span className="w-2 h-2 bg-white rounded-full animate-ping" />
          </span>
        </div>

        <div className="mt-4 flex flex-col items-center w-full px-5 py-4 rounded-3xl bg-obsidian-950/80 backdrop-blur-md border border-ouro/30 shadow-3d-lift">
          <div className="flex items-center gap-1.5">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-marfim-50 tracking-tight">
              {SITE_METADATA.name}
            </h1>
            <CheckCircle2 className="w-5 h-5 text-ouro inline fill-ouro/20" />
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wider uppercase bg-ouro/20 text-ouro-light border border-ouro/40">
              {SITE_METADATA.cro}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-jaleco-rosa/20 text-jaleco-rosa border border-jaleco-rosa/40">
              Tia Meiri • Odontopediatria
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-jaleco-sol/20 text-jaleco-sol border border-jaleco-sol/40 inline-flex items-center gap-1">
              <Star className="w-3 h-3 fill-jaleco-sol" /> 5,0 Google
            </span>
          </div>

          <p className="mt-2.5 text-sm text-marfim-100 max-w-md font-medium leading-relaxed">
            Odontologia, Ortodontia, Harmonização Orofacial, Aparelho na Infância &amp; Laserterapia em Torres/RS.
          </p>

          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-marfim-200">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-ouro-light" /> Centro, Torres / RS
            </span>
            <span className="text-ouro/50">•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-jaleco-ceu" /> Passo de Torres / SC
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Dual Shortcut Card (Infantil vs. Estética) */}
      <div className="w-full mb-6">
        <TiltCard3D maxTilt={5} scale={1.01} className="w-full rounded-2xl">
          <div className="relative overflow-hidden rounded-2xl p-5 jaleco-card-frame">
            <div className="h-1 w-full jaleco-ribbon absolute top-0 inset-x-0" />
            <div className="flex items-start gap-3.5 pt-1">
              <div className="w-11 h-11 rounded-xl bg-ouro/15 flex items-center justify-center shrink-0 border border-ouro/35">
                <Calendar className="w-5 h-5 text-ouro-light" />
              </div>
              <div className="flex-1">
                <span className="text-xs font-bold uppercase tracking-wider text-ouro-light">
                  Agendamento Personalizado
                </span>
                <p className="mt-1 text-sm md:text-base font-semibold text-marfim-50 leading-snug">
                  Para quem você gostaria de agendar hoje?
                </p>
                <p className="text-xs text-marfim-300 mt-0.5">
                  Escolha abaixo para falar direto no WhatsApp com mensagem pronta:
                </p>

                <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleQuickBook('kids')}
                    className="py-2.5 px-3.5 rounded-xl font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 bg-gradient-to-r from-jaleco-rosa to-jaleco-coral hover:brightness-110 active:scale-95 text-obsidian-950 shadow-sm"
                  >
                    <Smile className="w-4 h-4" />
                    <span>
                      {bookedMode === 'kids' ? 'Abrindo WhatsApp...' : 'Para Meu Pequeno'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickBook('adult')}
                    className="py-2.5 px-3.5 rounded-xl font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 bg-gradient-to-r from-ouro to-ouro-light hover:brightness-110 active:scale-95 text-obsidian-950 shadow-sm"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {bookedMode === 'adult' ? 'Abrindo WhatsApp...' : 'Estética & Botox'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </TiltCard3D>
      </div>

      {/* Main Linktree Action Buttons */}
      <div className="w-full space-y-3.5">
        {QUICK_LINKS.map((link) => {
          const style = ACCENT_MAP[link.accent]
          return (
            <TiltCard3D
              key={link.title}
              maxTilt={4}
              scale={1.012}
              className="w-full rounded-2xl"
            >
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between p-4 rounded-2xl border backdrop-blur-md transition-all duration-300 shadow-md ${
                  link.highlight
                    ? 'bg-gradient-to-r from-ouro/25 via-obsidian-800/95 to-jaleco-rosa/20 text-marfim-50 border-ouro shadow-gold-glow hover:border-ouro-light'
                    : `bg-obsidian-900/85 hover:bg-obsidian-800/95 text-marfim-50 border-ouro/20 ${style.hoverBorder}`
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-110 ${style.iconBg}`}
                  >
                    {getIcon(link.icon)}
                  </div>
                  <div className="text-left">
                    <span className="font-semibold text-sm md:text-base leading-tight tracking-tight text-marfim-50 group-hover:text-ouro-light transition-colors">
                      {link.title}
                    </span>
                    <p className="text-xs mt-0.5 line-clamp-1 text-marfim-300">
                      {link.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 ml-2">
                  {link.badge && (
                    <span
                      className={`hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase border ${style.badge}`}
                    >
                      {link.badge}
                    </span>
                  )}
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-obsidian-800 border border-ouro/25 text-ouro-light transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            </TiltCard3D>
          )
        })}

        {/* Link to Full Landing Page */}
        <TiltCard3D maxTilt={4} scale={1.012} className="w-full rounded-2xl">
          <Link
            href="/"
            className="group flex items-center justify-between p-4 rounded-2xl border backdrop-blur-md bg-gradient-to-r from-obsidian-800/95 to-obsidian-900/95 hover:from-obsidian-700/95 hover:to-obsidian-800/95 text-marfim-50 border-ouro/45 hover:border-ouro shadow-gold-glow transition-all duration-300"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-ouro/20 border border-ouro/40 transition-transform duration-300 group-hover:scale-110">
                <Globe className="w-6 h-6 text-ouro-light" />
              </div>
              <div className="text-left">
                <span className="font-semibold text-sm md:text-base leading-tight tracking-tight text-ouro-light">
                  Acessar Site Completo &amp; Tratamentos
                </span>
                <p className="text-xs mt-0.5 line-clamp-1 text-marfim-300">
                  Cantinho da Tia Meiri, resultados reais, depoimentos e artigos
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-2">
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase bg-ouro text-obsidian-950">
                Site Oficial
              </span>
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-ouro/20 text-ouro-light transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </TiltCard3D>
      </div>
    </div>
  )
}
