import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  MapPin,
  Clock,
  Phone,
  Sparkles,
  ShieldCheck,
  Check,
  ArrowRight,
  HelpCircle,
  BookOpen,
  Heart,
  Award,
  MessageCircle,
  Link2,
  Star,
  Smile,
  Puzzle,
  Quote,
} from 'lucide-react'
import { InstagramIcon } from '@/components/Icons'
import {
  SITE_METADATA,
  WHATSAPP_LINKS,
  PROCEDURES,
  TESTIMONIALS,
  COMPARATIVE_TABLE,
  FAQS,
  ARTICLES,
} from '@/lib/site-data'
import { generateHomeJsonLd } from '@/lib/json-ld'
import DentalScene3D from '@/components/DentalScene3D'
import TiltCard3D from '@/components/TiltCard3D'
import {
  ClinicalResultsShowcase,
  TiaMeiriChecklistInteractive,
} from '@/components/InteractiveTools'
import StickyMobileCta from '@/components/StickyMobileCta'

const PROCEDURE_ACCENT_STYLES = {
  rosa: {
    pill: 'bg-jaleco-rosa/15 text-jaleco-rosa border-jaleco-rosa/35',
    check: 'text-jaleco-rosa',
    border: 'hover:border-jaleco-rosa/65',
    dot: 'bg-jaleco-rosa',
  },
  ceu: {
    pill: 'bg-jaleco-ceu/15 text-jaleco-ceu border-jaleco-ceu/35',
    check: 'text-jaleco-ceu',
    border: 'hover:border-jaleco-ceu/65',
    dot: 'bg-jaleco-ceu',
  },
  ouro: {
    pill: 'bg-ouro/20 text-ouro-light border-ouro/40',
    check: 'text-ouro-light',
    border: 'hover:border-ouro',
    dot: 'bg-ouro',
  },
  sol: {
    pill: 'bg-jaleco-sol/15 text-jaleco-sol border-jaleco-sol/35',
    check: 'text-jaleco-sol',
    border: 'hover:border-jaleco-sol/65',
    dot: 'bg-jaleco-sol',
  },
  menta: {
    pill: 'bg-jaleco-menta/15 text-jaleco-menta border-jaleco-menta/35',
    check: 'text-jaleco-menta',
    border: 'hover:border-jaleco-menta/65',
    dot: 'bg-jaleco-menta',
  },
  lavanda: {
    pill: 'bg-jaleco-lavanda/15 text-jaleco-lavanda border-jaleco-lavanda/35',
    check: 'text-jaleco-lavanda',
    border: 'hover:border-jaleco-lavanda/65',
    dot: 'bg-jaleco-lavanda',
  },
}

export default function HomePage() {
  const jsonLd = generateHomeJsonLd()

  return (
    <>
      {/* Structured Data JSON-LD Schema (@graph) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Main Obsidian Noir & Champagne Gold Container */}
      <div className="relative min-h-screen flex flex-col bg-obsidian-950 text-marfim-50 pb-20 lg:pb-0">
        {/* Accessible Skip Link (WCAG 2.4.1 / Modern Web Guidance) */}
        <a
          href="#conteudo-principal"
          className="visually-hidden fixed top-3 left-3 z-50 px-4 py-2.5 rounded-xl bg-ouro text-obsidian-950 font-extrabold text-xs shadow-gold-glow"
        >
          Pular para o conteúdo principal
        </a>

        {/* Top Colorful Jaleco-Gold Hairline Ribbon */}
        <div aria-hidden="true" className="relative z-30 h-1 w-full jaleco-ribbon" />

        {/* Subtle Ambient Golden Dot Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:28px_28px]"
        />

        {/* Subtle Colorful Jaleco Ambient Aura Blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-24 -right-24 z-0 w-96 h-96 rounded-full bg-ouro/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-1/2 -left-32 z-0 w-80 h-80 rounded-full bg-jaleco-rosa/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 right-1/4 z-0 w-96 h-96 rounded-full bg-jaleco-ceu/8 blur-3xl"
        />

        {/* Full-Page Lively Animated 3D Tooth Background */}
        <DentalScene3D variant="landing" />

        {/* Top Announcement Bar */}
        <div className="relative z-20 w-full py-2 px-4 bg-obsidian-900/95 text-marfim-200 text-xs font-medium text-center border-b border-ouro/25">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-1.5 text-ouro-light font-semibold">
              <span className="w-2 h-2 rounded-full bg-jaleco-menta animate-pulse" />
              Centro de Torres/RS &amp; Passo de Torres/SC
            </span>
            <span className="hidden md:inline text-ouro/40">•</span>
            <span>R. XV de Novembro, 212 - Centro</span>
            <span className="hidden md:inline text-ouro/40">•</span>
            <span className="inline-flex items-center gap-1 text-jaleco-sol font-bold">
              <Star className="w-3.5 h-3.5 fill-jaleco-sol" /> 5,0 no Google
            </span>
            <span className="hidden md:inline text-ouro/40">•</span>
            <a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              className="text-jaleco-menta hover:underline font-bold"
            >
              WhatsApp: {SITE_METADATA.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Sticky Navigation Bar */}
        <header className="sticky top-0 z-30 w-full bg-obsidian-950/82 backdrop-blur-md border-b border-ouro/25 shadow-lg">
          <nav
            aria-label="Navegação Principal"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
          >
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-full p-[1.5px] jaleco-ribbon shrink-0">
                <div className="w-full h-full rounded-full overflow-hidden bg-obsidian-950 relative">
                  <Image
                    src="/images/dra-meirielen-avatar.jpg"
                    alt="Dra. Meiriélen Lopes"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="leading-tight">
                <span className="block font-serif font-bold text-base sm:text-lg text-marfim-50">
                  Dra. Meiriélen Lopes
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-ouro-light">
                  {SITE_METADATA.cro} • Tia Meiri
                </span>
              </div>
            </Link>

            <ul className="hidden lg:flex items-center gap-5 text-xs font-semibold text-marfim-200">
              <li>
                <a href="#conheca" className="hover:text-ouro-light transition-colors">
                  Quem Sou Eu
                </a>
              </li>
              <li>
                <a href="#tia-meiri" className="hover:text-jaleco-rosa transition-colors">
                  Tia Meiri (Kids)
                </a>
              </li>
              <li>
                <a href="#especialidades" className="hover:text-ouro-light transition-colors">
                  Especialidades
                </a>
              </li>
              <li>
                <a href="#resultados" className="hover:text-ouro-light transition-colors">
                  Resultados
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-jaleco-sol transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-ouro-light transition-colors">
                  Localização
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-ouro-light transition-colors">
                  Dúvidas
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/links"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-obsidian-800/90 hover:bg-obsidian-700 text-marfim-50 border border-ouro/40 shadow-sm transition-all"
              >
                <Link2 className="w-3.5 h-3.5 text-jaleco-rosa" />
                <span>Bio / Links</span>
              </Link>

              <a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-ouro to-ouro-light hover:brightness-110 text-obsidian-950 shadow-gold-glow transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Agendar</span>
              </a>
            </div>
          </nav>
        </header>

        {/* SECTION 1: HERO EDITORIAL WITH LIVELY ANIMATED 3D TOOTH STAGE */}
        <main id="conteudo-principal" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative z-10 w-full min-h-[calc(100vh-7rem)] flex items-center py-10 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            {/* Left Column: Proposal, Duality Badges, CTAs & Portrait Showcase */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-ouro/15 backdrop-blur-md text-ouro-light border border-ouro/45 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-ouro" /> Estética, Ortodontia &amp; Harmonização
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-jaleco-rosa/15 text-jaleco-rosa border border-jaleco-rosa/40 shadow-sm">
                  <Smile className="w-3.5 h-3.5" /> Tia Meiri • Odontopediatria
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-obsidian-800/90 text-marfim-100 border border-ouro/30">
                  {SITE_METADATA.cro}
                </span>
              </div>

              {/* Strict Single H1 */}
              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-serif font-bold text-marfim-50 tracking-tight leading-[1.1]">
                Dra. Meiriélen Lopes{' '}
                <span className="text-gold-gradient">
                  | Dentista e Odontopediatra em Torres/RS
                </span>
              </h1>

              <p className="text-base sm:text-lg text-marfim-200 max-w-2xl leading-relaxed bg-obsidian-950/55 backdrop-blur-sm rounded-2xl p-2">
                Elegância, precisão digital e acolhimento real para toda a família. Do{' '}
                <strong className="text-jaleco-rosa">
                  cuidado lúdico e inclusivo da Tia Meiri para os pequenos
                </strong>{' '}
                até{' '}
                <strong className="text-ouro-light">
                  Harmonização Orofacial delicada, Aparelho na Infância, Clareamento e Scanner 3D
                </strong>{' '}
                no Centro de Torres/RS.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={WHATSAPP_LINKS.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-jaleco-menta hover:brightness-110 text-obsidian-950 font-extrabold text-sm shadow-lg transition-all active:scale-95"
                >
                  <MessageCircle className="w-5 h-5 fill-obsidian-950/15" />
                  <span>Agendar Avaliação no WhatsApp</span>
                </a>

                <a
                  href="#tia-meiri"
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bg-obsidian-900/85 backdrop-blur-md hover:bg-obsidian-800 text-marfim-50 font-bold text-sm border border-jaleco-rosa/45 hover:border-jaleco-rosa shadow-sm transition-all"
                >
                  <Smile className="w-4 h-4 text-jaleco-rosa" />
                  <span>Cantinho da Tia Meiri</span>
                </a>

                <Link
                  href="/links"
                  className="inline-flex items-center gap-1.5 px-4 py-4 rounded-2xl text-xs font-bold text-ouro-light hover:text-marfim-50 underline underline-offset-4"
                >
                  <Link2 className="w-4 h-4" />
                  <span>Abrir Bio Oficial</span>
                </Link>
              </div>

              {/* Doctor Dual-Personality Showcase Card */}
              <TiltCard3D maxTilt={4} scale={1.01} className="rounded-3xl max-w-2xl">
                <div className="p-4 sm:p-5 rounded-3xl jaleco-card-frame flex flex-col sm:flex-row items-center gap-5">
                  <div className="flex items-center -space-x-4 shrink-0">
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-ouro/60 shadow-gold-glow z-10">
                      <Image
                        src="/images/dra-meirielen-avatar.jpg"
                        alt="Dra. Meiriélen Lopes em retrato elegante de blazer preto e dourado"
                        fill
                        priority
                        className="object-cover"
                        sizes="120px"
                      />
                    </div>
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-jaleco-rosa/70 shadow-joy-glow mt-6">
                      <Image
                        src="/images/tia-meiri-jaleco-menina.jpg"
                        alt="Tia Meiri com seu jaleco colorido atendendo paciente infantil em Torres RS"
                        fill
                        priority
                        className="object-cover"
                        sizes="100px"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-center sm:text-left">
                    <p className="text-sm sm:text-base font-serif italic font-semibold text-marfim-50">
                      &ldquo;Antes de ser dentista, sou alguém apaixonada por cuidar de pessoas — com mãos leves, paciência e carinho.&rdquo;
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                      <span className="px-2.5 py-1 rounded-lg bg-jaleco-sol/15 text-[11px] font-bold text-jaleco-sol border border-jaleco-sol/35 inline-flex items-center gap-1">
                        <Star className="w-3 h-3 fill-jaleco-sol" /> 5,0 Google (8)
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-jaleco-rosa/15 text-[11px] font-bold text-jaleco-rosa border border-jaleco-rosa/35">
                        Inclusão TEA
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-jaleco-ceu/15 text-[11px] font-bold text-jaleco-ceu border border-jaleco-ceu/35">
                        Scanner 3D &amp; Laser
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </div>

            {/* Right Column: Open Stage Highlighting the Lively Animated 3D Tooth */}
            <div className="hidden lg:flex lg:col-span-5 flex-col justify-between min-h-[500px] relative pointer-events-none select-none">
              <div className="flex justify-end">
                <div className="px-4 py-2 rounded-2xl glass-obsidian border border-ouro/40 shadow-gold-glow flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-jaleco-rosa animate-ping" />
                  <span className="text-xs font-bold text-marfim-50">
                    Dente 3D Animado • Mova o mouse, role ou clique!
                  </span>
                </div>
              </div>

              <div className="space-y-3 self-end max-w-xs mt-auto">
                <div className="p-3.5 rounded-2xl glass-obsidian border border-jaleco-rosa/35 shadow-lg flex items-center gap-3">
                  <Smile className="w-5 h-5 text-jaleco-rosa shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-marfim-50">
                      Jaleco Colorido &amp; Mãos de Fada
                    </span>
                    <span className="block text-[11px] text-marfim-300">
                      Crianças amam voltar na Tia Meiri
                    </span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl glass-obsidian border border-ouro/35 shadow-lg flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-ouro-light shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-marfim-50">
                      R. XV de Novembro, 212
                    </span>
                    <span className="block text-[11px] text-marfim-300">
                      Centro, Torres/RS • Fácil acesso
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: QUEM SOU EU — DRA. MEIRI / TIA MEIRI */}
        <section
          id="conheca"
          className="relative z-10 w-full py-16 lg:py-24 bg-obsidian-900/80 backdrop-blur-md border-y border-ouro/20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 flex justify-center">
                <TiltCard3D
                  maxTilt={6}
                  className="rounded-3xl overflow-hidden shadow-3d-lift border-2 border-ouro/40 max-w-md w-full"
                >
                  <div className="relative aspect-[4/5] w-full bg-obsidian-950">
                    <Image
                      src="/images/dra-meirielen-historia.jpg"
                      alt="Dra. Meiriélen Lopes sorrindo - Dra. Meiri ou Tia Meiri como os pequenos a chamam em Torres RS"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 450px"
                    />
                  </div>
                </TiltCard3D>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-ouro/15 text-ouro-light border border-ouro/35">
                  <Heart className="w-3.5 h-3.5 text-jaleco-rosa" /> Dra. Meiri • Ou Tia Meiri
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 leading-tight">
                  Antes de ser dentista, sou apaixonada por cuidar de pessoas
                </h2>

                <p className="text-base text-marfim-200 leading-relaxed">
                  Sou a <strong className="text-ouro-light">{SITE_METADATA.fullName}</strong> ({SITE_METADATA.cro}), cirurgiã-dentista em{' '}
                  <strong>Torres/RS</strong>. Com o passar dos anos, descobri que meu maior propósito é{' '}
                  <strong>escutar, acolher e cuidar de cada paciente com paciência e carinho</strong> — seja uma criança em sua primeira consulta com a Tia Meiri ou uma mulher buscando elevar sua autoestima com naturalidade.
                </p>

                <p className="text-base text-marfim-200 leading-relaxed">
                  No meu consultório no Centro de Torres, unimos o lado lúdico, colorido e inclusivo da{' '}
                  <strong className="text-jaleco-rosa">Odontopediatria e do Aparelho na Infância</strong> com recursos de alta precisão como{' '}
                  <strong className="text-jaleco-ceu">Scanner Intraoral 3D</strong>,{' '}
                  <strong className="text-jaleco-menta">Laserterapia</strong>,{' '}
                  <strong className="text-ouro-light">Clareamento</strong> e{' '}
                  <strong className="text-ouro-light">Harmonização Orofacial</strong> com toque gentil e zero pressa.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <li className="flex items-center gap-2.5 p-3.5 rounded-xl bg-obsidian-950/80 border border-jaleco-rosa/30">
                    <Check className="w-4 h-4 text-jaleco-rosa shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-marfim-100">
                      Odontopediatria lúdica e inclusiva (TEA)
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5 p-3.5 rounded-xl bg-obsidian-950/80 border border-ouro/30">
                    <Check className="w-4 h-4 text-ouro-light shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-marfim-100">
                      Harmonização facial delicada e natural
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5 p-3.5 rounded-xl bg-obsidian-950/80 border border-jaleco-ceu/30">
                    <Check className="w-4 h-4 text-jaleco-ceu shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-marfim-100">
                      Scanner 3D (sem massinha) &amp; Laserterapia
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5 p-3.5 rounded-xl bg-obsidian-950/80 border border-jaleco-sol/30">
                    <Check className="w-4 h-4 text-jaleco-sol shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-marfim-100">
                      Avaliação 5,0 ★ no Google • {SITE_METADATA.cro}
                    </span>
                  </li>
                </ul>

                <div className="pt-3 flex flex-wrap gap-3">
                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-ouro to-ouro-light hover:brightness-110 text-obsidian-950 font-extrabold text-sm shadow-gold-glow transition-all active:scale-95"
                  >
                    <span>Falar com a Dra. Meiriélen</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: CANTINHO DA TIA MEIRI — PERSONALIDADE COLORIDA DO JALECO & INCLUSÃO */}
        <section
          id="tia-meiri"
          className="relative z-10 w-full py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="rounded-[2rem] p-6 sm:p-10 lg:p-12 jaleco-card-frame overflow-hidden">
            <div className="h-1.5 w-full jaleco-ribbon absolute top-0 inset-x-0" />

            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-jaleco-rosa/15 text-jaleco-rosa border border-jaleco-rosa/40">
                <Smile className="w-4 h-4" /> Cantinho da Tia Meiri • Jaleco Colorido &amp; Muito Afeto
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-3">
                Cuidar do Sorriso do Seu Pequeno é um Ato de Amor
              </h2>
              <p className="mt-3 text-sm sm:text-base text-marfim-200 leading-relaxed">
                Aqui as crianças encontram um universo acolhedor: jaleco estampado cheio de personagens, óculos divertidos, kits de escovação e tempo de sobra para criar confiança — com carinho redobrado para{' '}
                <strong className="text-jaleco-ceu">crianças autistas (TEA)</strong> e pequenos com medo de dentista.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Pediatric Card 1: Jaleco Colorido & Kit */}
              <TiltCard3D maxTilt={5} className="rounded-3xl h-full">
                <div className="h-full flex flex-col rounded-3xl overflow-hidden bg-obsidian-950/90 border border-jaleco-rosa/40 shadow-lg">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/tia-meiri-jaleco-menina.jpg"
                      alt="Dra. Meiriélen com seu jaleco colorido abraçando paciente infantil sorrindo com escova e livrinho"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 380px"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-jaleco-rosa text-obsidian-950 shadow">
                      Consulta Lúdica
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-marfim-50">
                        Primeira Consulta Sem Medo
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-marfim-200 leading-relaxed">
                        Jaleco divertido, conversas no ritmo da criança e incentivos positivos que transformam a ida à dentista em uma memória feliz.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-jaleco-sol">
                      ★ Acolhimento desde os primeiros dentinhos
                    </span>
                  </div>
                </div>
              </TiltCard3D>

              {/* Pediatric Card 2: Atendimento Inclusivo (TEA) */}
              <TiltCard3D maxTilt={5} className="rounded-3xl h-full">
                <div className="h-full flex flex-col rounded-3xl overflow-hidden bg-obsidian-950/90 border border-jaleco-ceu/40 shadow-lg">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/tia-meiri-inclusivo-menino.jpg"
                      alt="Tia Meiri de jaleco colorido com menino sorrindo usando cordão de quebra-cabeça de inclusão autismo TEA"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 380px"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-jaleco-ceu text-obsidian-950 shadow inline-flex items-center gap-1">
                      <Puzzle className="w-3.5 h-3.5" /> Inclusão TEA
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-marfim-50">
                        Atendimento Inclusivo &amp; Paciente
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-marfim-200 leading-relaxed">
                        Respeito sensorial, previsibilidade e afeto genuíno para crianças neurodivergentes (TEA) de Torres/RS e Passo de Torres/SC.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-jaleco-ceu">
                      ★ Cada criança respeitada no seu próprio tempo
                    </span>
                  </div>
                </div>
              </TiltCard3D>

              {/* Pediatric Card 3: Prevenção Mancha Branca + Óculos Divertidos */}
              <TiltCard3D maxTilt={5} className="rounded-3xl h-full">
                <div className="h-full flex flex-col rounded-3xl overflow-hidden bg-obsidian-950/90 border border-jaleco-sol/40 shadow-lg">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/odontopediatria-mancha-branca.jpg"
                      alt="Menino usando óculos vermelhos divertidos no consultório com orientação educativa sobre lesão de mancha branca e cárie"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 380px"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-jaleco-sol text-obsidian-950 shadow">
                      Alerta Precoce
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-marfim-50">
                        Prevenção de Mancha Branca &amp; Cárie
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-marfim-200 leading-relaxed">
                        Identificamos o primeiro sinal da cárie antes de virar cavidade ou dor, além de acompanhar o momento certo do aparelho infantil.
                      </p>
                    </div>
                    <Link
                      href="/artigos/lesao-mancha-branca-carie-infantil-torres"
                      className="inline-flex items-center gap-1 text-xs font-bold text-jaleco-menta hover:underline"
                    >
                      <span>Ler guia sobre Mancha Branca</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </TiltCard3D>
            </div>

            <div className="mt-8 flex justify-center">
              <a
                href={WHATSAPP_LINKS.kids}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-jaleco-rosa via-jaleco-coral to-jaleco-sol hover:brightness-110 text-obsidian-950 font-extrabold text-sm shadow-joy-glow transition-all active:scale-95"
              >
                <Smile className="w-5 h-5" />
                <span>Agendar Consulta com a Tia Meiri</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 4: ESPECIALIDADES COMPLETAS (PRETO, DOURADO + ACENTOS COLORIDOS) */}
        <section
          id="especialidades"
          className="relative z-10 w-full py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-12 glass-obsidian rounded-3xl p-5">
            <span className="text-xs font-bold tracking-wider uppercase text-ouro-light">
              Tratamentos Completos para Crianças &amp; Adultos
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
              Especialidades com Sofisticação, Tecnologia e Conforto
            </h2>
            <p className="mt-2 text-sm sm:text-base text-marfim-200">
              Cada protocolo une ciência atualizada, mão leve e atenção genuína aos detalhes do seu sorriso.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCEDURES.map((proc) => {
              const accentStyle = PROCEDURE_ACCENT_STYLES[proc.accent]
              return (
                <TiltCard3D key={proc.id} maxTilt={5} className="h-full rounded-3xl">
                  <div
                    className={`h-full flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-obsidian-900/88 backdrop-blur-md border border-ouro/25 ${accentStyle.border} shadow-3d-lift transition-all duration-300`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border ${accentStyle.pill}`}
                        >
                          {proc.subtitle}
                        </span>
                        {proc.featured && (
                          <span className="text-xs font-bold text-ouro-light flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" /> Destaque
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-serif font-bold text-marfim-50">
                        {proc.name}
                      </h3>

                      <p className="mt-2.5 text-xs sm:text-sm text-marfim-200 leading-relaxed">
                        {proc.description}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-ouro/15 pt-4">
                        {proc.benefits.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs text-marfim-100 font-medium"
                          >
                            <Check
                              className={`w-3.5 h-3.5 ${accentStyle.check} shrink-0 mt-0.5 stroke-[3]`}
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-ouro/15">
                      <a
                        href={WHATSAPP_LINKS[proc.whatsappKey]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 bg-obsidian-800 hover:bg-ouro hover:text-obsidian-950 text-ouro-light border border-ouro/35 transition-all duration-200"
                      >
                        <span>Agendar ou tirar dúvidas</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </TiltCard3D>
              )
            })}
          </div>
        </section>

        {/* SECTION 5: RESULTADOS REAIS & MISSÃO SORRISO DA TIA MEIRI */}
        <section
          id="resultados"
          className="relative z-10 w-full py-16 lg:py-24 bg-obsidian-900/82 backdrop-blur-md border-y border-ouro/20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold tracking-wider uppercase text-ouro-light">
                Resultados Reais &amp; Cuidado Interativo
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
                Autoestima com Técnica e Prevenção Divertida
              </h2>
              <p className="mt-2 text-sm sm:text-base text-marfim-200">
                Navegue pelos casos clínicos reais da Dra. Meiriélen e complete a Missão Sorriso com as crianças.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <div className="flex flex-col items-center">
                <div className="mb-4 text-center">
                  <h3 className="text-xl font-serif font-bold text-marfim-50">
                    Casos Reais: Clareamento &amp; Lábios
                  </h3>
                  <p className="text-xs text-marfim-300">
                    Alterne entre os tratamentos para ver resultados delicados e harmônicos.
                  </p>
                </div>
                <ClinicalResultsShowcase />
              </div>

              <div className="flex flex-col items-center">
                <div className="mb-4 text-center">
                  <h3 className="text-xl font-serif font-bold text-marfim-50">
                    Rotina de Proteção dos Pequenos
                  </h3>
                  <p className="text-xs text-marfim-300">
                    Complete os 5 passos com a Tia Meiri e celebre com confetes coloridos!
                  </p>
                </div>
                <TiaMeiriChecklistInteractive />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: DEPOIMENTOS REAIS ("MÃOS DE FADA & ZERO DOR") */}
        <section
          id="depoimentos"
          className="section-defer-render relative z-10 w-full py-16 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-12 glass-obsidian rounded-3xl p-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-jaleco-sol">
              <Star className="w-4 h-4 fill-jaleco-sol" /> 5,0 Estrelas no Google • Mãos de Fada
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
              O Que as Pacientes Sentem nas Mãos da Dra. Meiriélen
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-marfim-200">
              Mensagens reais de quem confiou e descobriu um atendimento sem dor, com calma e cuidado em cada detalhe.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((item) => (
              <TiltCard3D key={item.id} maxTilt={4} className="rounded-3xl h-full">
                <div className="h-full rounded-3xl overflow-hidden jaleco-card-frame flex flex-col">
                  <div className="relative aspect-[4/4.3] w-full bg-obsidian-950">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 520px"
                    />
                  </div>
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-ouro-light flex items-center gap-1.5">
                          <Quote className="w-3.5 h-3.5 text-jaleco-rosa" />
                          {item.context}
                        </span>
                        <span className="text-jaleco-sol text-xs font-bold">★★★★★</span>
                      </div>
                      <h3 className="text-lg font-serif font-bold text-marfim-50">
                        {item.highlight}
                      </h3>
                      <p className="text-xs sm:text-sm text-marfim-200 italic leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* SECTION 7: TABELA COMPARATIVA SEMÂNTICA (GEO 100/100) */}
        <section className="relative z-10 w-full py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 glass-obsidian rounded-3xl p-5">
            <span className="text-xs font-bold tracking-wider uppercase text-ouro-light">
              Transparência Clínica
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
              Tabela Comparativa de Tratamentos em Torres/RS
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-marfim-200">
              Compare indicações, duração média, tecnologias empregadas e retorno recomendado para cada cuidado.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-ouro/35 shadow-gold-glow bg-obsidian-900/92 backdrop-blur-md">
            <table className="w-full text-left border-collapse">
              <caption className="visually-hidden">
                Tabela comparativa de tratamentos odontológicos e harmonização orofacial da Dra. Meiriélen Lopes em Torres/RS
              </caption>
              <thead>
                <tr className="bg-obsidian-950 text-ouro-light text-xs sm:text-sm font-serif">
                  {COMPARATIVE_TABLE.columns.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="py-4 px-4 sm:px-6 font-bold tracking-wide border-b border-ouro/30"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ouro/15 text-xs sm:text-sm text-marfim-200">
                {COMPARATIVE_TABLE.rows.map((row, idx) => {
                  const dotColors = [
                    'bg-jaleco-rosa',
                    'bg-jaleco-ceu',
                    'bg-ouro',
                    'bg-jaleco-sol',
                    'bg-jaleco-menta',
                    'bg-jaleco-lavanda',
                  ]
                  return (
                    <tr
                      key={row.procedimento}
                      className={
                        idx % 2 === 0
                          ? 'bg-obsidian-900/70 hover:bg-obsidian-800/90'
                          : 'bg-obsidian-950/60 hover:bg-obsidian-800/90'
                      }
                    >
                      <td className="py-4 px-4 sm:px-6 font-bold text-marfim-50 flex items-center gap-2.5">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            dotColors[idx % dotColors.length]
                          }`}
                        />
                        <span>{row.procedimento}</span>
                      </td>
                      <td className="py-4 px-4 sm:px-6">{row.indicacao}</td>
                      <td className="py-4 px-4 sm:px-6 tabular-nums text-ouro-light">
                        {row.duracao}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-marfim-100">{row.tecnica}</td>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-jaleco-menta">
                        {row.frequencia}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 8: LOCALIZAÇÃO EM TORRES/RS & PASSO DE TORRES/SC (GEO-SEO) */}
        <section
          id="localizacao"
          className="relative z-10 w-full py-16 lg:py-24 bg-obsidian-900/82 backdrop-blur-md border-y border-ouro/20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 flex justify-center">
                <TiltCard3D
                  maxTilt={5}
                  className="rounded-3xl overflow-hidden shadow-3d-lift border border-ouro/40 max-w-md w-full"
                >
                  <div className="relative aspect-[4/5] w-full bg-obsidian-950">
                    <Image
                      src="/images/dra-meirielen-hero.jpg"
                      alt="Dra. Meiriélen Lopes Cirurgiã-Dentista em Torres RS - Consultório na Rua XV de Novembro 212"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 420px"
                    />
                    <div className="absolute bottom-3 inset-x-3 bg-obsidian-950/85 backdrop-blur-md border border-ouro/40 rounded-xl p-2.5 text-center">
                      <span className="block text-xs font-bold text-ouro-light">
                        ★ 5,0 no Google • Centro de Torres/RS
                      </span>
                      <span className="block text-[11px] text-marfim-200">
                        R. XV de Novembro, 212 • CEP 95560-000
                      </span>
                    </div>
                  </div>
                </TiltCard3D>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-ouro/15 text-ouro-light border border-ouro/35">
                  <MapPin className="w-3.5 h-3.5 text-jaleco-rosa" /> Localização Central em Torres/RS
                </span>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 leading-tight">
                  Consultório no Coração de Torres/RS, Pertinho de Passo de Torres/SC
                </h2>

                <p className="text-sm sm:text-base text-marfim-200 leading-relaxed">
                  Estamos localizados na <strong>{SITE_METADATA.address.street}</strong>, no Centro de <strong>Torres/RS</strong> — fácil de chegar para famílias de Torres, Passo de Torres/SC e de todo o Litoral Norte.
                </p>

                <div className="p-5 rounded-2xl bg-obsidian-950/90 border border-ouro/30 space-y-3 text-xs sm:text-sm text-marfim-200">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-jaleco-rosa shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-marfim-50">Endereço:</strong>{' '}
                      {SITE_METADATA.address.fullFormatted}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-ouro-light shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-marfim-50">Horários:</strong>{' '}
                      {SITE_METADATA.hours}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-jaleco-menta shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-marfim-50">WhatsApp:</strong>{' '}
                      {SITE_METADATA.phone}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={SITE_METADATA.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-5 rounded-2xl bg-obsidian-800 hover:bg-obsidian-700 text-marfim-50 border border-ouro/45 font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
                  >
                    <MapPin className="w-4 h-4 text-jaleco-ceu" />
                    <span>Abrir Rota no Google Maps</span>
                  </a>

                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-jaleco-menta hover:brightness-110 text-obsidian-950 font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
                  >
                    <span>Agendar pelo WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 9: ARTIGOS EDUCATIVOS INDEXÁVEIS */}
        <section
          id="artigos"
          className="relative z-10 w-full py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-12 glass-obsidian rounded-3xl p-5">
            <span className="text-xs font-bold tracking-wider uppercase text-ouro-light flex items-center justify-center gap-1.5">
              <BookOpen className="w-4 h-4 text-jaleco-ceu" /> Conteúdo Educativo
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
              Artigos e Orientações da Dra. Meiriélen Lopes
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-marfim-200">
              Guias práticos sobre saúde bucal infantil, aparelho na infância e estética facial natural.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES.map((art) => {
              const catColor =
                art.accentColor === 'rosa'
                  ? 'text-jaleco-rosa'
                  : art.accentColor === 'ceu'
                  ? 'text-jaleco-ceu'
                  : 'text-ouro-light'
              return (
                <TiltCard3D key={art.slug} maxTilt={5} className="h-full rounded-3xl">
                  <article className="h-full flex flex-col justify-between p-6 rounded-3xl bg-obsidian-900/88 backdrop-blur-md border border-ouro/25 hover:border-ouro/60 shadow-3d-lift transition-all duration-300">
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold mb-2.5">
                        <span className={catColor}>{art.category}</span>
                        <span className="text-marfim-300">{art.readingTime}</span>
                      </div>

                      <h3 className="text-lg font-serif font-bold text-marfim-50 leading-snug">
                        <Link
                          href={`/artigos/${art.slug}`}
                          className="hover:text-ouro-light transition-colors"
                        >
                          {art.title}
                        </Link>
                      </h3>

                      <p className="mt-2.5 text-xs sm:text-sm text-marfim-200 leading-relaxed">
                        {art.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-ouro/15">
                      <Link
                        href={`/artigos/${art.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-ouro-light hover:text-jaleco-sol transition-colors"
                      >
                        <span>Ler guia completo</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                </TiltCard3D>
              )
            })}
          </div>
        </section>

        {/* SECTION 10: PERGUNTAS FREQUENTES (FAQ VISÍVEL + SCHEMA FAQPAGE) */}
        <section
          id="faq"
          className="section-defer-render relative z-10 w-full py-16 lg:py-24 bg-obsidian-900/80 backdrop-blur-md border-t border-ouro/20"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-bold tracking-wider uppercase text-ouro-light flex items-center justify-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-jaleco-sol" /> Tire Suas Dúvidas
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
                Perguntas Frequentes
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-marfim-200">
                Respostas diretas sobre odontopediatria, inclusão TEA, aparelho na infância e harmonização facial.
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div
                  key={faq.question}
                  className="p-5 sm:p-6 rounded-2xl bg-obsidian-950/90 border border-ouro/25 shadow-md"
                >
                  <h3 className="text-base sm:text-lg font-serif font-bold text-marfim-50 flex items-start gap-3">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-ouro/20 text-ouro-light border border-ouro/35 shrink-0 mt-1 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-marfim-200 leading-relaxed pl-10">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        </main>

        {/* SECTION 11: FOOTER INSTITUCIONAL & ASSINATURA OBRIGATÓRIA PIXIRICA TECNOLOGIAS */}
        <footer className="relative z-10 w-full bg-obsidian-950 text-marfim-200 pt-16 pb-12 border-t border-ouro/35">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-ouro/20">
              {/* Col 1: Doctor Info */}
              <div className="md:col-span-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-ouro" />
                  <span className="text-lg font-serif font-bold text-marfim-50 tracking-wide">
                    {SITE_METADATA.fullName}
                  </span>
                </div>
                <p className="text-xs text-ouro-light font-bold uppercase tracking-widest">
                  {SITE_METADATA.cro} • Cirurgiã-Dentista • Tia Meiri
                </p>
                <p className="text-xs text-marfim-300 leading-relaxed max-w-sm">
                  Odontopediatria lúdica e inclusiva (TEA), Aparelho na Infância, Ortodontia, Harmonização Orofacial, Clareamento e Laserterapia em Torres/RS e Passo de Torres/SC.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={SITE_METADATA.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-obsidian-800 hover:bg-jaleco-rosa hover:text-obsidian-950 border border-ouro/30 flex items-center justify-center transition-colors text-marfim-50"
                    aria-label="Instagram oficial da Dra. Meiriélen Lopes"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_METADATA.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-obsidian-800 hover:bg-ouro hover:text-obsidian-950 border border-ouro/30 flex items-center justify-center transition-colors text-marfim-50"
                    aria-label="Localização do consultório no Google Maps em Torres RS"
                  >
                    <MapPin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Col 2: Quick Links */}
              <div className="md:col-span-3 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-ouro-light">
                  Links Rápidos
                </h3>
                <ul className="space-y-1.5 text-xs text-marfim-300">
                  <li>
                    <Link
                      href="/links"
                      className="hover:text-ouro-light transition-colors font-semibold text-jaleco-rosa"
                    >
                      Bio Oficial / Linktree
                    </Link>
                  </li>
                  <li>
                    <a href="#tia-meiri" className="hover:text-marfim-50 transition-colors">
                      Cantinho da Tia Meiri
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_LINKS.kids}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-marfim-50 transition-colors"
                    >
                      Odontopediatria &amp; Inclusão
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_LINKS.hof}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-marfim-50 transition-colors"
                    >
                      Harmonização Orofacial
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_METADATA.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-marfim-50 transition-colors"
                    >
                      Rota no Google Maps
                    </a>
                  </li>
                  <li>
                    <Link href="/llms.txt" className="hover:text-marfim-50 transition-colors">
                      Arquivo llms.txt (IA)
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Direct Contact */}
              <div className="md:col-span-4 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-ouro-light">
                  Atendimento &amp; Endereço
                </h3>
                <p className="text-xs text-marfim-300 leading-relaxed">
                  {SITE_METADATA.address.fullFormatted}
                </p>
                <p className="text-xs text-marfim-300">{SITE_METADATA.hours}</p>
                <div className="pt-2">
                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-jaleco-menta hover:text-emerald-300"
                  >
                    <span>WhatsApp: {SITE_METADATA.phoneDisplay}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright & Mandatory Pixirica Tecnologias Signature */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-marfim-400">
              <p>
                © {new Date().getFullYear()} {SITE_METADATA.fullName} ({SITE_METADATA.cro}). Todos os direitos reservados.
              </p>
              <p className="font-medium text-marfim-200">
                Desenvolvido com excelência por{' '}
                <a
                  href={SITE_METADATA.developer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-ouro-light hover:underline"
                >
                  {SITE_METADATA.developer.name}
                </a>
              </p>
            </div>
          </div>
        </footer>

        {/* Sticky Mobile Bottom CTA Bar */}
        <StickyMobileCta />
      </div>
    </>
  )
}
