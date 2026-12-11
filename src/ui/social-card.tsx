'use client'

import { useEffect, useRef, useState, type ComponentProps } from 'react'
import { money, percent, total, type Fund } from '../model'
import { Button } from './primitives'

const cardSize = 180
const padding = 16
const contentWidth = cardSize - padding * 2
const font = '"Inter Variable", Inter, sans-serif'
const logoFont = '700 15.6px ' + font
const titleFont = '600 14px ' + font
const amountFont = '400 13px ' + font
const logoMark = '/figma/0f74acf72650be8f.svg'
const gap = 10

function getAmount(fund: Fund) {
  return money(total(fund)) + (fund.goal ? ' из ' + money(fund.goal) : '')
}

function titleLines(ctx: CanvasRenderingContext2D, title: string) {
  const lines: string[] = []
  let line = ''
  for (const word of title.trim().split(/\s+/)) {
    const next = line ? line + ' ' + word : word
    if (line && ctx.measureText(next).width > contentWidth) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  if (lines.length <= 4) return lines

  const result = lines.slice(0, 4)
  let last = result[3]
  while (ctx.measureText(last + '…').width > contentWidth) last = last.slice(0, -1)
  result[3] = last + '…'
  return result
}

async function drawCard(canvas: HTMLCanvasElement, fund: Fund, scale: number) {
  const mark = new Image()
  mark.src = logoMark
  const amount = getAmount(fund)
  await Promise.all([
    mark.decode(),
    document.fonts.load(logoFont, 'складн'),
    document.fonts.load(titleFont, fund.title),
    document.fonts.load(amountFont, amount),
  ])

  canvas.width = canvas.height = cardSize * scale
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is unavailable')

  ctx.scale(scale, scale)
  ctx.beginPath()
  ctx.roundRect(0, 0, cardSize, cardSize, 12)
  ctx.fillStyle = '#002d46'
  ctx.fill()

  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#ffffff'
  ctx.font = logoFont
  ctx.letterSpacing = '-0.468px'
  const logoCenter = padding + 9.5
  ctx.fillText('складн', padding, logoCenter)
  ctx.drawImage(mark, padding + ctx.measureText('складн').width, logoCenter - mark.height / 2)
  ctx.letterSpacing = '0px'

  ctx.font = titleFont
  const lineHeight = 14 * 1.45
  const lines = titleLines(ctx, fund.title)
  const titleTop = padding + 19 + gap
  lines.forEach((line, index) => ctx.fillText(line, padding, titleTop + (index + 0.5) * lineHeight, contentWidth))

  ctx.font = amountFont
  const barHeight = 8
  const amountHeight = 13 * 1.45
  const barTop = Math.min(titleTop + lines.length * lineHeight + gap + amountHeight + gap, cardSize - padding - barHeight)
  ctx.fillText(amount, padding, barTop - gap - amountHeight / 2, contentWidth)

  ctx.beginPath()
  ctx.roundRect(padding, barTop, contentWidth, barHeight, 4)
  ctx.fillStyle = '#dbedf8'
  ctx.fill()
  const progressWidth = contentWidth * Math.min(100, percent(fund)) / 100
  if (progressWidth > 0) {
    ctx.beginPath()
    ctx.roundRect(padding, barTop, progressWidth, barHeight, 4)
    ctx.fillStyle = '#ef4524'
    ctx.fill()
  }
}

export function SocialCardPreview({ fund }: { fund: Fund }) {
  const preview = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (preview.current) void drawCard(preview.current, fund, 2).catch(() => {})
  }, [fund])
  return <canvas ref={preview} className="social-card" role="img"
    aria-label={'Складно. ' + fund.title + '. ' + getAmount(fund)} />
}

type DownloadProps = Pick<ComponentProps<typeof Button>, 'variant' | 'size'> & { fund: Fund; children: React.ReactNode }

export function SocialCardDownload({ fund, variant, size, children }: DownloadProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)

  async function download() {
    setBusy(true)
    setError(false)
    try {
      const canvas = document.createElement('canvas')
      await drawCard(canvas, fund, 6)
      const link = document.createElement('a')
      link.href = canvas.toDataURL('image/png')
      link.download = 'skladno-' + fund.id + '.png'
      link.click()
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }

  return <div className="grid gap-1">
    <Button variant={variant} size={size} disabled={busy} onClick={download}>{children}</Button>
    {error && <p className="field-error" role="status">Не удалось скачать карточку. Попробуйте ещё раз.</p>}
  </div>
}
