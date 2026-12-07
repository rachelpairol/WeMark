export const WHATSAPP_NUMBER = "17543328861"

/** Free click-to-chat link (no WhatsApp API needed), optionally with a prefilled message. */
export function whatsappLink(message?: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`
}
