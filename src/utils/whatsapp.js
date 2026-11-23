export const WHATSAPP_NUMBER = '9779761811558'
export const WHATSAPP_DISPLAY = '+977 9761811558'

export function getWhatsAppUrl(message = 'Hello Playzone Dhangadhi! I would like to book passes, birthday parties, or inquire about visiting.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
