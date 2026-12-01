import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import {
  SITE_METADATA,
  LINKS_PAGE_METADATA,
  ARTICLES,
  FAQS,
  COMPARATIVE_TABLE,
  CHECKLIST_TIA_MEIRI,
} from '../lib/site-data'
import { generateHomeJsonLd, generateArticleJsonLd } from '../lib/json-ld'

describe('Padrão 100/100 de SEO Técnico, Geo-SEO, GEO e Social Preview — Dra. Meiriélen Lopes', () => {
  it('1. Deve ter <title> estritamente entre 50 e 60 caracteres na Home, /links e nos artigos', () => {
    const homeTitleLen = SITE_METADATA.title.length
    expect(homeTitleLen, `Home title tem ${homeTitleLen} chars`).toBeGreaterThanOrEqual(50)
    expect(homeTitleLen, `Home title tem ${homeTitleLen} chars`).toBeLessThanOrEqual(60)

    const linksTitleLen = LINKS_PAGE_METADATA.title.length
    expect(linksTitleLen, `/links title tem ${linksTitleLen} chars`).toBeGreaterThanOrEqual(50)
    expect(linksTitleLen, `/links title tem ${linksTitleLen} chars`).toBeLessThanOrEqual(60)

    for (const article of ARTICLES) {
      const artTitleLen = article.title.length
      expect(
        artTitleLen,
        `Artigo "${article.slug}" title tem ${artTitleLen} chars (esperado 50-60)`
      ).toBeGreaterThanOrEqual(50)
      expect(
        artTitleLen,
        `Artigo "${article.slug}" title tem ${artTitleLen} chars (esperado 50-60)`
      ).toBeLessThanOrEqual(60)
    }
  })

  it('2. Deve ter <meta name="description"> estritamente entre 120 e 160 caracteres na Home, /links e nos artigos', () => {
    const homeDescLen = SITE_METADATA.description.length
    expect(homeDescLen, `Home desc tem ${homeDescLen} chars`).toBeGreaterThanOrEqual(120)
    expect(homeDescLen, `Home desc tem ${homeDescLen} chars`).toBeLessThanOrEqual(160)

    const linksDescLen = LINKS_PAGE_METADATA.description.length
    expect(linksDescLen, `/links desc tem ${linksDescLen} chars`).toBeGreaterThanOrEqual(120)
    expect(linksDescLen, `/links desc tem ${linksDescLen} chars`).toBeLessThanOrEqual(160)

    for (const article of ARTICLES) {
      const artDescLen = article.description.length
      expect(
        artDescLen,
        `Artigo "${article.slug}" desc tem ${artDescLen} chars (esperado 120-160)`
      ).toBeGreaterThanOrEqual(120)
      expect(
        artDescLen,
        `Artigo "${article.slug}" desc tem ${artDescLen} chars (esperado 120-160)`
      ).toBeLessThanOrEqual(160)
    }
  })

  it('3. Deve ter imagens OpenGraph otimizadas em JPEG dentro dos limites para WhatsApp', () => {
    const ogCoverPath = path.resolve('public/images/og-cover.jpg')
    const ogSquarePath = path.resolve('public/images/og-square.jpg')

    expect(fs.existsSync(ogCoverPath)).toBe(true)
    expect(fs.existsSync(ogSquarePath)).toBe(true)

    const coverStat = fs.statSync(ogCoverPath)
    const squareStat = fs.statSync(ogSquarePath)

    expect(coverStat.size).toBeLessThan(250 * 1024)
    expect(squareStat.size).toBeLessThan(150 * 1024)
  })

  it('4. Deve possuir favicons completos e manifest.webmanifest', () => {
    expect(fs.existsSync(path.resolve('public/favicon.ico'))).toBe(true)
    expect(fs.existsSync(path.resolve('public/icon.png'))).toBe(true)
    expect(fs.existsSync(path.resolve('public/apple-touch-icon.png'))).toBe(true)
    expect(fs.existsSync(path.resolve('src/app/manifest.ts'))).toBe(true)
  })

  it('5. Deve ter arquivos llms.txt e llms-full.txt atualizados para citação por IAs (GEO)', () => {
    const llmsPath = path.resolve('public/llms.txt')
    const llmsFullPath = path.resolve('public/llms-full.txt')

    expect(fs.existsSync(llmsPath)).toBe(true)
    expect(fs.existsSync(llmsFullPath)).toBe(true)

    const llmsContent = fs.readFileSync(llmsPath, 'utf-8')
    expect(llmsContent).toContain('Dra. Meiriélen Lopes')
    expect(llmsContent).toContain('CRO/RS 34.132')
    expect(llmsContent).toContain('Torres')
    expect(llmsContent).toContain('Tia Meiri')
    expect(llmsContent).toContain('Pixirica Tecnologias')
  })

  it('6. Deve conter todos os 10 rastreadores de IA explicitamente no robots.ts', () => {
    const robotsPath = path.resolve('src/app/robots.ts')
    expect(fs.existsSync(robotsPath)).toBe(true)
    const robotsContent = fs.readFileSync(robotsPath, 'utf-8')

    const requiredBots = [
      'GPTBot',
      'ChatGPT-User',
      'OAI-SearchBot',
      'ClaudeBot',
      'Claude-Web',
      'anthropic-ai',
      'PerplexityBot',
      'CCBot',
      'Google-Extended',
      'Applebot-Extended',
    ]

    for (const bot of requiredBots) {
      expect(robotsContent).toContain(bot)
    }
  })

  it('7. Schema JSON-LD deve conter @graph completo e assinatura da Pixirica Tecnologias', () => {
    const homeJsonLd = generateHomeJsonLd()
    expect(homeJsonLd['@context']).toBe('https://schema.org')
    expect(Array.isArray(homeJsonLd['@graph'])).toBe(true)

    const types = homeJsonLd['@graph'].map((item: { '@type': string }) => item['@type'])
    expect(types).toContain('Organization')
    expect(types).toContain('Dentist')
    expect(types).toContain('Person')
    expect(types).toContain('WebSite')
    expect(types).toContain('FAQPage')

    const dentist = homeJsonLd['@graph'].find((item) => item['@type'] === 'Dentist') as
      | Record<string, any>
      | undefined
    expect(dentist).toBeDefined()
    expect(dentist?.geo?.latitude).toBeCloseTo(-29.3391, 4)
    expect(dentist?.geo?.longitude).toBeCloseTo(-49.727, 4)
    expect(dentist?.address?.addressLocality).toBe('Torres')
    expect(dentist?.address?.addressRegion).toBe('RS')
    expect(dentist?.aggregateRating?.ratingValue).toBe(5.0)
    expect(dentist?.aggregateRating?.reviewCount).toBe(8)

    const website = homeJsonLd['@graph'].find((item) => item['@type'] === 'WebSite') as
      | Record<string, any>
      | undefined
    expect(website?.creator?.name).toBe('Pixirica Tecnologias')
    expect(website?.publisher?.name).toBe('Pixirica Tecnologias')
    expect(website?.potentialAction?.['@type']).toBe('SearchAction')

    const articleSchema = generateArticleJsonLd(ARTICLES[0])
    expect(articleSchema.creator.name).toBe('Pixirica Tecnologias')
    expect(articleSchema.author.identifier).toBe('CRO/RS 34.132')
  })

  it('8. Deve conter tabela semântica, checklist semântico e FAQ completo', () => {
    expect(COMPARATIVE_TABLE.columns.length).toBeGreaterThanOrEqual(5)
    expect(COMPARATIVE_TABLE.rows.length).toBeGreaterThanOrEqual(5)
    expect(CHECKLIST_TIA_MEIRI.length).toBe(5)
    expect(FAQS.length).toBeGreaterThanOrEqual(6)
  })

  it('9. Deve possuir dados reais verificados e zero resíduos da lead anterior', () => {
    expect(fs.existsSync(path.resolve('src/app/links/page.tsx'))).toBe(true)
    expect(SITE_METADATA.phoneRaw).toBe('5551980551893')
    expect(SITE_METADATA.instagram).toBe('https://www.instagram.com/drameirielenlopes')
    expect(SITE_METADATA.cro).toBe('CRO/RS 34.132')
    expect(SITE_METADATA.address.fullFormatted).toContain('R. XV de Novembro, 212')

    const filesToScan = [
      'src/lib/site-data.ts',
      'src/lib/json-ld.ts',
      'src/app/layout.tsx',
      'src/app/page.tsx',
      'src/app/links/page.tsx',
      'src/app/manifest.ts',
      'public/llms.txt',
      'public/llms-full.txt',
    ]

    for (const relPath of filesToScan) {
      const content = fs.readFileSync(path.resolve(relPath), 'utf-8')
      expect(content, `Resíduo "Daiane" encontrado em ${relPath}`).not.toMatch(/Daiane/i)
      expect(content, `Resíduo "24960" encontrado em ${relPath}`).not.toContain('24960')
      expect(content, `Resíduo "Nereu Ramos" encontrado em ${relPath}`).not.toMatch(/Nereu Ramos/i)
    }
  })
})
