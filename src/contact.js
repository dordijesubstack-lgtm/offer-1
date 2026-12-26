export const apps = { whatsapp: 'WhatsApp', viber: 'Viber' }

export function messageFor(profile, lang, type = 'general', name = '') {
  const values = { name, studio: profile.brand.name }
  return profile.contact.messages[type][lang].replace(/\{(studio|name)\}/g, (_, key) => values[key])
}

function trustedLink(value, domain, allowViber = false) {
  try {
    const url = new URL(value)
    if (url.username || url.password || url.port) return null
    if (allowViber && url.protocol === 'viber:' && ['pa', 'chat'].includes(url.host) && url.search)
      return value
    if (
      allowViber &&
      url.protocol === 'https:' &&
      ['vb.me', 'viber.me'].includes(url.hostname) &&
      url.pathname.length > 1
    )
      return value
    if (
      url.protocol === 'https:' &&
      (url.hostname === domain || url.hostname.endsWith('.' + domain)) &&
      url.pathname.length > 1
    )
      return value
  } catch {
    /* Invalid or missing client configuration. */
  }
  return null
}

export function destination(profile, channel, message = '') {
  const contact = profile.contact
  if (profile.mode !== 'live' || !contact.buttons[channel]) return null
  const value = contact[channel]
  switch (channel) {
    case 'whatsapp':
      return /^[1-9]\d{6,14}$/.test(value)
        ? `https://wa.me/${value}?text=${encodeURIComponent(message)}`
        : null
    case 'viber':
      return trustedLink(value, 'viber.com', true)
    case 'instagram':
      return trustedLink(value, 'instagram.com')
    case 'phone':
      return /^\+[1-9]\d{6,14}$/.test(value) ? 'tel:' + value : null
    default:
      return null
  }
}

export function channels(profile) {
  return Object.keys(apps).filter(
    (key) => profile.contact.buttons[key] && (profile.mode === 'demo' || destination(profile, key)),
  )
}

export function validate(profile) {
  if (!['en', 'sr'].includes(profile.defaultLanguage)) throw Error('Select en or sr')
  if (!['demo', 'live'].includes(profile.mode)) throw Error('Select demo or live')
  if (!channels(profile).length) throw Error('Enable at least one messaging app with valid settings')
  if (profile.mode === 'live') {
    for (const [key, enabled] of Object.entries(profile.contact.buttons)) {
      if (enabled && !destination(profile, key)) throw Error(`Configure or disable ${key} before launch`)
    }
  }
}
