import crm from '@/assets/icons/odoo/crm.svg'
import inventory from '@/assets/icons/odoo/stock.svg'
import invoicing from '@/assets/icons/odoo/account.svg'
import project from '@/assets/icons/odoo/project.svg'
import sales from '@/assets/icons/odoo/sale_management.svg'

export const SCREEN = { width: 480, height: 300 }

const MENU = [sales, crm, inventory, invoicing, project]
const BARS = [46, 68, 56, 88, 74, 104, 122]
const ROWS = [120, 92, 106]
const TREND = [262, 260, 246, 250, 254, 240, 236, 226, 224, 212]

function loadImage(src) {
  return new Promise((resolve) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = src
  })
}

export const loadMenuIcons = () => Promise.all(MENU.map(loadImage))

/* 0 to 1 for a part that starts later than the others and slows down at the end. */
function part(progress, start, length) {
  const time = Math.min(1, Math.max(0, (progress - start) / length))
  return 1 - (1 - time) ** 3
}

/* Draws the business dashboard on the laptop screen. progress: 0 is empty, 1 is complete. */
export function drawDashboard(context, icons, progress) {
  const box = (x, y, width, height, radius, color) => {
    context.fillStyle = color
    context.beginPath()
    context.roundRect(x, y, width, height, radius)
    context.fill()
  }

  box(0, 0, SCREEN.width, SCREEN.height, 0, '#f1ebff')
  box(0, 0, 64, SCREEN.height, 0, '#ffffff')
  icons.forEach((icon, index) => {
    if (icon) context.drawImage(icon, 18, 22 + index * 54, 28, 28)
  })

  box(84, 20, 226, 164, 12, '#ffffff')
  BARS.forEach((full, index) => {
    const height = Math.max(1, full * part(progress, index * 0.06, 0.5))
    box(102 + index * 28, 168 - height, 18, height, 5, index === 6 ? '#7028e0' : '#c9b2fa')
  })

  box(326, 20, 134, 164, 12, '#ffffff')
  const ring = (share, color) => {
    context.strokeStyle = color
    context.lineWidth = 18
    context.beginPath()
    context.arc(393, 102, 42, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * share)
    context.stroke()
  }
  const filled = part(progress, 0.15, 0.7)
  ring(1, '#e8deff')
  ring(0.62 * filled, '#1ad3bb')
  ring(0.27 * filled, '#081870')

  box(84, 200, 172, 80, 12, '#ffffff')
  ROWS.forEach((width, index) => {
    box(99, 215 + index * 20, 10, 10, 5, '#fbb945')
    box(118, 216 + index * 20, Math.max(8, width * part(progress, 0.3 + index * 0.1, 0.4)), 8, 4, '#d9cbfb')
  })

  box(272, 200, 188, 80, 12, '#ffffff')
  context.save()
  context.beginPath()
  context.rect(272, 200, 188 * part(progress, 0.3, 0.7), 80)
  context.clip()
  context.strokeStyle = '#7028e0'
  context.lineWidth = 5
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.beginPath()
  TREND.forEach((y, index) => context.lineTo(288 + index * 17, y))
  context.stroke()
  context.restore()
}
