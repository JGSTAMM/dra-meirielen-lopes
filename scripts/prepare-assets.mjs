import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const uploadedDir =
  'C:/Users/Admin/.gemini/antigravity/brain/4c933d13-2e25-4116-904d-bf1f725b9a66/.user_uploaded'
const publicDir = path.resolve('public')
const imagesDir = path.join(publicDir, 'images')

// Clean old images to guarantee zero residual assets from previous project
if (fs.existsSync(imagesDir)) {
  for (const existing of fs.readdirSync(imagesDir)) {
    fs.rmSync(path.join(imagesDir, existing), { force: true })
  }
}
fs.mkdirSync(imagesDir, { recursive: true })

const imageMap = [
  { file: 'media_1796159746938_7d972527.jpg', dest: 'dra-meirielen-hero.jpg' },
  { file: 'media_1796159755386_39a6bf78.jpg', dest: 'dra-meirielen-historia.jpg' },
  { file: 'media_1796159670958_88703814.jpg', dest: 'dra-meirielen-editorial.jpg' },
  { file: 'media_1796159572386_11a4f0c2.jpg', dest: 'tia-meiri-jaleco-menina.jpg' },
  { file: 'media_1796159797757_900be823.jpg', dest: 'tia-meiri-inclusivo-menino.jpg' },
  { file: 'media_1796159811038_2fba3cb1.jpg', dest: 'odontopediatria-mancha-branca.jpg' },
  { file: 'media_1796159594704_c7653015.jpg', dest: 'clareamento-antes-depois.jpg' },
  { file: 'media_1796159586620_6e9d8792.jpg', dest: 'preenchimento-labial-antes-depois.jpg' },
  { file: 'media_1796159601498_2e2eba40.jpg', dest: 'preenchimento-labial-delicado.jpg' },
  { file: 'media_1796159689553_2cbec638.jpg', dest: 'depoimento-maos-de-fada.jpg' },
  { file: 'media_1796159699698_33c5237e.jpg', dest: 'depoimento-sem-dor.jpg' },
  { file: 'media_1796159612939_06895142.jpg', dest: 'google-avaliacoes-5estrelas.jpg' },
]

for (const item of imageMap) {
  const src = path.join(uploadedDir, item.file)
  const dest = path.join(imagesDir, item.dest)
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest)
    console.log(`Copied ${item.file} -> ${item.dest}`)
  } else {
    throw new Error(`Source not found: ${src}`)
  }
}

// 1. Dedicated clean square Avatar (400x400) from Dra. Meiriélen's black-blazer studio portrait (652x827)
const heroPath = path.join(imagesDir, 'dra-meirielen-hero.jpg')
const avatarDest = path.join(imagesDir, 'dra-meirielen-avatar.jpg')
await sharp(heroPath)
  .extract({ left: 105, top: 15, width: 440, height: 440 })
  .resize(400, 400)
  .jpeg({ quality: 90, progressive: true })
  .toFile(avatarDest)
console.log('Created dra-meirielen-avatar.jpg')

// Helper: rounded corner portrait buffer
async function createRoundedPortrait(srcPath, extractBox, targetW, targetH, radius) {
  const maskSvg = Buffer.from(`
    <svg width="${targetW}" height="${targetH}" viewBox="0 0 ${targetW} ${targetH}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${targetW}" height="${targetH}" rx="${radius}" ry="${radius}" fill="#fff" />
    </svg>
  `)
  return sharp(srcPath)
    .extract(extractBox)
    .resize(targetW, targetH, { fit: 'cover' })
    .composite([{ input: maskSvg, blend: 'dest-in' }])
    .png()
    .toBuffer()
}

// 2. OpenGraph Panoramic (1200x630, JPEG, < 250 KB) — Black & Gold + Jaleco Joy Accent Ribbon
const ogSvgBase = Buffer.from(`
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070605" />
      <stop offset="55%" stop-color="#14110E" />
      <stop offset="100%" stop-color="#1E1710" />
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F4DF9E" />
      <stop offset="50%" stop-color="#D4AF37" />
      <stop offset="100%" stop-color="#B38B2D" />
    </linearGradient>
    <linearGradient id="jalecoBar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D4AF37" />
      <stop offset="24%" stop-color="#FF6B9D" />
      <stop offset="48%" stop-color="#FFD166" />
      <stop offset="72%" stop-color="#38E4AE" />
      <stop offset="90%" stop-color="#4CC9F0" />
      <stop offset="100%" stop-color="#B388FF" />
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)" />

  <!-- Ambient subtle glow circles -->
  <circle cx="960" cy="140" r="220" fill="#D4AF37" opacity="0.11" />
  <circle cx="1100" cy="540" r="180" fill="#FF6B9D" opacity="0.10" />
  <circle cx="120" cy="560" r="150" fill="#4CC9F0" opacity="0.08" />

  <!-- Jaleco colorful top ribbon -->
  <rect x="0" y="0" width="1200" height="8" fill="url(#jalecoBar)" />

  <!-- Outer golden luxury frame -->
  <rect x="24" y="26" width="1152" height="580" rx="24" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.48" />

  <!-- Portrait golden frame on right -->
  <rect x="742" y="52" width="406" height="526" rx="28" fill="#181412" stroke="url(#gold)" stroke-width="3" opacity="0.88" />

  <!-- Left Content -->
  <g transform="translate(66, 76)">
    <!-- CRO & Rating badges -->
    <rect x="0" y="0" width="205" height="38" rx="19" fill="#D4AF37" fill-opacity="0.18" stroke="#D4AF37" stroke-width="1.5" />
    <text x="102" y="25" fill="#F4DF9E" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" letter-spacing="1">CRO/RS 34.132</text>

    <rect x="220" y="0" width="225" height="38" rx="19" fill="#FF6B9D" fill-opacity="0.16" stroke="#FF6B9D" stroke-width="1.5" />
    <text x="332" y="25" fill="#FFD6E4" font-family="system-ui, sans-serif" font-size="15" font-weight="bold" text-anchor="middle">★ 5,0 Google • Tia Meiri</text>

    <!-- Name & Subtitle -->
    <text x="0" y="102" fill="#FAF6EE" font-family="Georgia, serif" font-size="54" font-weight="bold">Dra. Meiriélen Lopes</text>
    <text x="0" y="148" fill="#F4DF9E" font-family="system-ui, sans-serif" font-size="24" font-weight="600">Cirurgiã-Dentista • Torres/RS &amp; Passo de Torres</text>

    <!-- Colorful Jaleco Accent Dots + Specialties -->
    <circle cx="8" cy="204" r="6" fill="#FF6B9D" />
    <text x="26" y="211" fill="#EFE7D8" font-family="system-ui, sans-serif" font-size="21">Odontopediatria Lúdica &amp; Atendimento Inclusivo (TEA)</text>

    <circle cx="8" cy="246" r="6" fill="#FFD166" />
    <text x="26" y="253" fill="#EFE7D8" font-family="system-ui, sans-serif" font-size="21">Aparelho na Infância, Ortodontia &amp; Scanner 3D</text>

    <circle cx="8" cy="288" r="6" fill="#4CC9F0" />
    <text x="26" y="295" fill="#EFE7D8" font-family="system-ui, sans-serif" font-size="21">Harmonização Orofacial (Botox &amp; Lábios) e Clareamento</text>

    <circle cx="8" cy="330" r="6" fill="#38E4AE" />
    <text x="26" y="337" fill="#EFE7D8" font-family="system-ui, sans-serif" font-size="21">Laserterapia &amp; Cuidado Sem Dor ("Mãos de Fada")</text>

    <!-- WhatsApp CTA Button -->
    <g transform="translate(0, 374)">
      <rect x="0" y="0" width="440" height="54" rx="16" fill="#25D366" />
      <text x="220" y="34" fill="#070605" font-family="system-ui, sans-serif" font-size="20" font-weight="bold" text-anchor="middle">Agendar WhatsApp: (51) 98055-1893</text>
    </g>

    <text x="0" y="464" fill="#D8CCB7" font-family="system-ui, sans-serif" font-size="16">R. XV de Novembro, 212 - Centro • Torres/RS • CEP 95560-000</text>
    <text x="0" y="492" fill="#D4AF37" font-family="system-ui, sans-serif" font-size="14">Desenvolvido com excelência por Pixirica Tecnologias</text>
  </g>
</svg>
`)

// Clean upper-body portrait without bottom text overlay
const portraitOgBuffer = await createRoundedPortrait(
  heroPath,
  { left: 60, top: 8, width: 470, height: 500 },
  392,
  418,
  22
)

// Small colorful pediatric badge photo inset (jaleco colorido com criança)
const jalecoKidPath = path.join(imagesDir, 'tia-meiri-jaleco-menina.jpg')
const kidInsetBuffer = await createRoundedPortrait(
  jalecoKidPath,
  { left: 100, top: 0, width: 480, height: 240 },
  368,
  112,
  16
)

const ogCoverDest = path.join(imagesDir, 'og-cover.jpg')
await sharp(ogSvgBase)
  .composite([
    { input: portraitOgBuffer, top: 58, left: 749 },
    { input: kidInsetBuffer, top: 458, left: 761 },
  ])
  .jpeg({ quality: 84, progressive: true })
  .toFile(ogCoverDest)

const ogCoverStat = fs.statSync(ogCoverDest)
console.log(
  `Generated og-cover.jpg: ${ogCoverStat.size} bytes (< 250 KB: ${
    ogCoverStat.size < 250 * 1024 ? 'PASS' : 'FAIL'
  })`
)

// 3. OpenGraph Square (600x600, JPEG, < 150 KB) — Mobile / WhatsApp fallback
const ogSquareSvg = Buffer.from(`
<svg width="600" height="600" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgSq" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070605" />
      <stop offset="100%" stop-color="#1E1710" />
    </linearGradient>
    <linearGradient id="jalecoSq" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D4AF37" />
      <stop offset="28%" stop-color="#FF6B9D" />
      <stop offset="56%" stop-color="#FFD166" />
      <stop offset="80%" stop-color="#4CC9F0" />
      <stop offset="100%" stop-color="#38E4AE" />
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bgSq)" />
  <rect x="0" y="0" width="600" height="8" fill="url(#jalecoSq)" />
  <rect x="18" y="22" width="564" height="560" rx="22" fill="none" stroke="#D4AF37" stroke-width="2" opacity="0.55" />
  <rect x="158" y="48" width="284" height="284" rx="142" fill="none" stroke="url(#jalecoSq)" stroke-width="5" />

  <text x="300" y="388" fill="#FAF6EE" font-family="Georgia, serif" font-size="34" font-weight="bold" text-anchor="middle">Dra. Meiriélen Lopes</text>
  <text x="300" y="424" fill="#F4DF9E" font-family="system-ui, sans-serif" font-size="18" font-weight="600" text-anchor="middle">CRO/RS 34.132 • Torres/RS</text>
  <text x="300" y="458" fill="#EFE7D8" font-family="system-ui, sans-serif" font-size="15" text-anchor="middle">Odontopediatria, Ortodontia &amp; Harmonização</text>

  <rect x="110" y="486" width="380" height="46" rx="23" fill="#25D366" />
  <text x="300" y="515" fill="#070605" font-family="system-ui, sans-serif" font-size="17" font-weight="bold" text-anchor="middle">WhatsApp: (51) 98055-1893</text>
  <text x="300" y="562" fill="#D4AF37" font-family="system-ui, sans-serif" font-size="12" text-anchor="middle">Desenvolvido por Pixirica Tecnologias</text>
</svg>
`)

const squarePortrait = await createRoundedPortrait(
  heroPath,
  { left: 105, top: 15, width: 440, height: 440 },
  272,
  272,
  136
)

const ogSquareDest = path.join(imagesDir, 'og-square.jpg')
await sharp(ogSquareSvg)
  .composite([{ input: squarePortrait, top: 54, left: 164 }])
  .jpeg({ quality: 82, progressive: true })
  .toFile(ogSquareDest)

const ogSquareStat = fs.statSync(ogSquareDest)
console.log(
  `Generated og-square.jpg: ${ogSquareStat.size} bytes (< 150 KB: ${
    ogSquareStat.size < 150 * 1024 ? 'PASS' : 'FAIL'
  })`
)

// 4. Favicons & App Icons (Gold Tooth + Colorful Sparkles on Obsidian)
const iconSvg = Buffer.from(`
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="toothGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF2C6" />
      <stop offset="45%" stop-color="#D4AF37" />
      <stop offset="100%" stop-color="#9A721C" />
    </linearGradient>
    <linearGradient id="ringJoy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D4AF37" />
      <stop offset="35%" stop-color="#FF6B9D" />
      <stop offset="70%" stop-color="#4CC9F0" />
      <stop offset="100%" stop-color="#38E4AE" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="116" fill="#0B0A09" />
  <rect x="18" y="18" width="476" height="476" rx="100" fill="none" stroke="url(#ringJoy)" stroke-width="10" opacity="0.85" />
  <path d="M180 116 C 136 116, 106 154, 106 202 C 106 258, 138 334, 184 422 C 202 456, 226 420, 236 364 C 246 308, 266 308, 276 364 C 286 420, 310 456, 328 422 C 374 334, 406 258, 406 202 C 406 154, 376 116, 332 116 C 298 116, 274 140, 256 154 C 238 140, 214 116, 180 116 Z" fill="url(#toothGold)" />
  <!-- Playful Jaleco Sparkles -->
  <circle cx="388" cy="120" r="18" fill="#FF6B9D" />
  <circle cx="122" cy="126" r="14" fill="#4CC9F0" />
  <circle cx="404" cy="366" r="15" fill="#FFD166" />
  <circle cx="114" cy="364" r="13" fill="#38E4AE" />
</svg>
`)

await sharp(iconSvg).resize(512, 512).png().toFile(path.join(publicDir, 'icon.png'))
await sharp(iconSvg).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'))
await sharp(iconSvg).resize(48, 48).png().toFile(path.join(publicDir, 'favicon.ico'))

console.log('Generated icon.png, apple-touch-icon.png, and favicon.ico')
