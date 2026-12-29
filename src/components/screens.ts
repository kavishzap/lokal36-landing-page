import { CanvasTexture, SRGBColorSpace } from 'three'
import type { Copy } from '../content'
import type { Lang } from '../lang'
import { ITEMS, rs } from '../order'
import { FOOD_ICONS } from './foodIcons'

/** Screens for the 3D devices, drawn with the colours of the real apps. */
const C = { bg: '#f8fafc', card: '#ffffff', ink: '#0f172a', blue: '#2563eb', line: '#e2e8f0', muted: '#64748b', navy: '#0f172a', green: '#16a34a', amber: '#f59e0b', red: '#dc2626' }
const FONT = '"Red Hat Text Variable", sans-serif'
const TINTS = ['#fde7b0', '#ffd5c8', '#cdeedd', '#ffdcbf', '#d8e4ff', '#ead9c8']

const INKS = ['#7a4a06', '#9a2f14', '#0b6241', '#93440a', '#1e40af', '#5b3420']

/** Draws dish icon `i` as a square of `size` at x, y. */
function food(ctx: CanvasRenderingContext2D, i: number, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(size / 24, size / 24)
  ctx.strokeStyle = INKS[i]
  ctx.lineWidth = 1.6
  ctx.lineCap = ctx.lineJoin = 'round'
  for (const line of FOOD_ICONS[i]) ctx.stroke(new Path2D(line))
  ctx.restore()
}

type Pen = {
  box: (x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) => void
  text: (value: string, x: number, y: number, size: number, fill?: string, weight?: number, align?: CanvasTextAlign, max?: number) => void
}

function texture(w: number, h: number, draw: (pen: Pen, ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  draw(
    {
      box: (x, y, bw, bh, r, fill, stroke) => {
        ctx.beginPath()
        ctx.roundRect(x, y, bw, bh, r)
        ctx.fillStyle = fill
        ctx.fill()
        if (stroke) {
          ctx.strokeStyle = stroke
          ctx.lineWidth = 3
          ctx.stroke()
        }
      },
      text: (value, x, y, size, fill = C.ink, weight = 600, align = 'left', max) => {
        ctx.font = `${weight} ${size}px ${FONT}`
        ctx.fillStyle = fill
        ctx.textAlign = align
        ctx.fillText(value, x, y, max)
      },
    },
    ctx,
  )
  const result = new CanvasTexture(canvas)
  result.colorSpace = SRGBColorSpace
  result.anisotropy = 8
  return result
}

export function makeScreens(t: Copy, lang: Lang) {
  const menu = ITEMS.restaurant

  const till = texture(1600, 1000, ({ box, text }, ctx) => {
    box(0, 0, 1600, 1000, 0, C.bg)
    box(0, 0, 120, 1000, 0, C.card, C.line)
    for (let i = 0; i < 6; i++) {
      if (i === 1) box(18, 118 + i * 108, 84, 84, 20, '#dbeafe')
      box(42, 142 + i * 108, 36, 36, 9, i === 1 ? C.blue : '#94a3b8')
    }
    box(34, 28, 52, 52, 14, C.blue)
    text('L', 60, 67, 36, '#fff', 800, 'center')
    text(t.hero.table, 160, 74, 42, C.ink, 800)
    text(`${t.journey.floor.terrace} · ORD-1042`, 160, 114, 26, C.muted)
    menu.forEach((item, i) => {
      const x = 156 + (i % 3) * 306
      const y = 150 + Math.floor(i / 3) * 408
      box(x, y, 286, 384, 24, C.card, C.line)
      box(x + 16, y + 16, 254, 206, 16, TINTS[i])
      food(ctx, i, x + 78, y + 54, 130)
      text(item[lang], x + 20, y + 272, 27, C.ink, 700, 'left', 246)
      text(rs(item.price), x + 20, y + 338, 32, C.blue, 800)
    })
    box(1086, 0, 514, 1000, 0, C.card, C.line)
    text(t.hero.total, 1126, 74, 40, C.ink, 800)
    ;[[menu[0], 2], [menu[4], 1]].forEach(([item, qty], i) => {
      const row = item as (typeof menu)[number]
      const y = 118 + i * 140
      box(1118, y, 450, 118, 18, C.bg)
      text(row[lang], 1140, y + 48, 27, C.ink, 700, 'left', 400)
      text(`${qty} × ${row.price}`, 1140, y + 90, 26, C.muted)
      text(rs(row.price * Number(qty)), 1546, y + 90, 29, C.ink, 800, 'right')
    })
    text(t.hero.total, 1126, 784, 34, C.muted)
    text('Rs 670', 1564, 790, 60, C.ink, 800, 'right')
    box(1118, 836, 450, 122, 24, C.blue)
    text(t.hero.pay, 1343, 912, 42, '#fff', 800, 'center')
  })

  const kitchen = texture(1500, 960, ({ box, text }) => {
    box(0, 0, 1500, 960, 0, '#0b1220')
    text(t.journey.screen, 44, 84, 52, '#fff', 800)
    text('19:42', 1456, 84, 48, '#94a3b8', 700, 'right')
    const cards: [string, string, string, string, [number, number][]][] = [
      ['Table 2', '21:44', t.journey.late, C.red, [[1, 1], [2, 5]]],
      [t.hero.table, '02:10', t.journey.preparing, C.amber, [[2, 0], [1, 4]]],
      ['Table 4', '00:35', t.journey.open, C.blue, [[1, 3], [1, 2], [2, 5]]],
    ]
    cards.forEach(([table, time, status, color, lines], i) => {
      const x = 40 + i * 480
      box(x, 130, 456, 780, 28, '#fff')
      box(x, 130, 456, 116, 28, color)
      box(x, 200, 456, 46, 0, color)
      text(table, x + 28, 206, 46, '#fff', 800)
      text(time, x + 428, 206, 42, '#fff', 700, 'right')
      lines.forEach(([qty, index], n) => {
        text(String(qty), x + 32, 324 + n * 104, 48, C.ink, 800)
        text(menu[index][lang], x + 84, 322 + n * 104, 34, C.ink, 700, 'left', 344)
      })
      box(x + 28, 794, 400, 90, 20, '#eef2f7')
      text(status, x + 228, 852, 38, color, 800, 'center')
    })
  })

  const laptop = texture(1600, 1000, ({ box, text }, ctx) => {
    box(0, 0, 1600, 1000, 0, C.bg)
    box(0, 0, 290, 1000, 0, C.navy)
    box(30, 34, 60, 60, 16, C.blue)
    text('L360', 108, 78, 34, '#fff', 800)
    t.bill.groups.slice(0, 5).forEach((group, i) => {
      if (i === 3) box(18, 142 + i * 76, 254, 62, 14, C.blue)
      text(group.name, 38, 182 + i * 76, 24, i === 3 ? '#fff' : '#cbd5e1', 600, 'left', 220)
    })
    text(t.journey.today, 330, 82, 44, C.ink, 800)
    ;[[t.journey.today, 'Rs 19,120'], [t.journey.tickets, '42'], [t.journey.average, 'Rs 455']].forEach(([label, value], i) => {
      box(330 + i * 416, 122, 392, 168, 22, C.card, C.line)
      text(label, 356 + i * 416, 174, 27, C.muted)
      text(value, 356 + i * 416, 250, 52, C.ink, 800)
    })
    box(330, 320, 1224, 640, 22, C.card, C.line)
    text(t.journey.week, 362, 380, 32, C.ink, 700)
    ;[190, 220, 155, 260, 390, 450, 300].forEach((height, i) => {
      ctx.globalAlpha = i === 5 ? 1 : 0.45
      box(380 + i * 165, 890 - height, 104, height, 12, C.blue)
      ctx.globalAlpha = 1
      text(t.journey.days[i], 432 + i * 165, 932, 26, C.muted, 600, 'center')
    })
  })

  const phone = texture(520, 1080, ({ box, text }, ctx) => {
    box(0, 0, 520, 1080, 0, C.bg)
    box(0, 0, 520, 170, 0, C.blue)
    text(t.hero.table, 34, 124, 50, '#fff', 800)
    menu.slice(0, 5).forEach((item, i) => {
      box(24, 196 + i * 142, 472, 124, 22, C.card, C.line)
      box(40, 212 + i * 142, 92, 92, 18, TINTS[i])
      food(ctx, i, 58, 230 + i * 142, 56)
      text(item[lang], 152, 252 + i * 142, 27, C.ink, 700, 'left', 260)
      text(rs(item.price), 152, 294 + i * 142, 25, C.muted)
      box(424, 230 + i * 142, 56, 56, 28, i % 4 ? '#e2e8f0' : C.blue)
      text(i % 4 ? '+' : i ? '1' : '2', 452, 270 + i * 142, 34, i % 4 ? C.ink : '#fff', 800, 'center')
    })
    box(24, 936, 472, 112, 28, C.green)
    text('Rs 670', 260, 1006, 42, '#fff', 800, 'center')
  })

  const receipt = texture(420, 760, ({ box, text }) => {
    box(0, 0, 420, 760, 0, '#fdfdf8')
    text('LOKAL360', 210, 78, 46, '#111', 800, 'center')
    text('ORD-1042', 210, 122, 28, '#333', 600, 'center')
    box(30, 150, 360, 3, 0, '#888')
    text(`2 × ${menu[0][lang]}`, 30, 212, 25, '#111', 600, 'left', 262)
    text('550', 390, 212, 27, '#111', 700, 'right')
    text(`1 × ${menu[4][lang]}`, 30, 264, 25, '#111', 600, 'left', 262)
    text('120', 390, 264, 27, '#111', 700, 'right')
    box(30, 296, 360, 3, 0, '#888')
    text(t.hero.total, 30, 356, 38, '#111', 800)
    text('Rs 670', 390, 356, 38, '#111', 800, 'right')
    text(t.hero.thanks, 210, 430, 24, '#333', 600, 'center', 360)
  })

  const notes = ['#c0785a', '#5a88b8', '#5d9a74', '#b89a4e'].map((color, i) =>
    texture(256, 512, ({ box, text }) => {
      box(0, 0, 256, 512, 0, color)
      box(14, 14, 228, 484, 10, '#ffffff30')
      box(58, 176, 140, 170, 70, '#ffffff55')
      text(['100', '200', '500', '1000'][i], 128, 96, 60, '#ffffffdd', 800, 'center')
    }),
  )

  return { till, kitchen, laptop, phone, receipt, notes }
}
