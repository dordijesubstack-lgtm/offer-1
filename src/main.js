import { salon as profile } from './salon.js'
import { copy } from './copy.js'
import { icon } from './icons.js'
import { render, title, escape } from './render.js'
import { apps, channels, destination, messageFor } from './contact.js'

const root = document.getElementById('app')
const demo = profile.mode === 'demo'
const storageKey = 'nail-studio-language'
let lang = profile.defaultLanguage
let ui = copy[lang]
let modal = root.querySelector('dialog')
let currentLook = -1
let message = ''
let mapRequested = false

function loadMap(button, focus = false) {
  mapRequested = true
  const frame = document.createElement('iframe')
  frame.title = button.dataset.title
  frame.referrerPolicy = 'no-referrer'
  frame.allowFullscreen = true
  frame.src = button.dataset.loadMap
  button.parentElement.replaceChildren(frame)
  if (focus) frame.focus({ preventScroll: true })
}

function updateHeader() {
  // Separate thresholds prevent the height change from toggling itself.
  if (window.scrollY > 40) root.classList.add('scrolled')
  else if (window.scrollY < 8) root.classList.remove('scrolled')
}
window.addEventListener('scroll', updateHeader, { passive: true })
updateHeader()

function changeLanguage(value, focus = false) {
  if (!Object.hasOwn(copy, value)) return
  lang = value
  ui = copy[lang]
  document.documentElement.lang = lang === 'sr' ? 'sr-Latn' : 'en'
  document.title = title(lang)
  document.querySelector('meta[name=description]').content = profile.introduction[lang]
  root.innerHTML = render(lang)
  modal = root.querySelector('dialog')
  if (mapRequested) loadMap(root.querySelector('[data-load-map]'))
  if (focus) root.querySelector(`[data-lang="${lang}"]`).focus({ preventScroll: true })
}

try {
  const saved = localStorage.getItem(storageKey)
  if (saved && saved !== lang) changeLanguage(saved)
} catch {
  /* Storage is optional. */
}

function menu(open) {
  const button = root.querySelector('.toggle')
  button.setAttribute('aria-expanded', String(open))
  root.querySelector('nav').classList.toggle('expanded', open)
}

function show(kind, content) {
  modal.className = kind
  modal.innerHTML = `<div class="panel">
    <button class="close-button circle" data-close aria-label="${ui.close}">${icon('close')}</button>
    ${content}</div>`
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
  modal.querySelector('[data-close]').focus({ preventScroll: true })
}

function look(index) {
  return index === -1 ? profile.hero : profile.gallery[index]
}

function gallery(index) {
  currentLook = index
  const item = look(index)
  show(
    'lightbox',
    `<img class="large" src="${escape(item.image)}" alt="${escape(item.alt[lang])}">
    <div class="controls">
      <button class="circle" data-step="-1" aria-label="${ui.previous}">${icon('prev')}</button>
      <h2 id="dialog-title" aria-live="polite">${escape(item.name[lang])}</h2>
      <button class="circle" data-step="1" aria-label="${ui.next}">${icon('next')}</button>
    </div>
    <button class="primary" data-inquire>${icon('message')}${ui.askLook}</button>`,
  )
}

function step(direction) {
  const count = profile.gallery.length + 1
  gallery(((currentLook + 1 + direction + count) % count) - 1)
  modal.querySelector(`[data-step="${direction}"]`).focus({ preventScroll: true })
}

function contact(type, item, chosen) {
  message = messageFor(profile, lang, type, item?.name[lang])
  const buttons = channels(profile)
    .map((key) => `<button data-select="${key}" aria-pressed="false">${icon(key)}${apps[key]}</button>`)
    .join('')
  show(
    'chooser',
    `<h2 id="dialog-title">${ui.ask}</h2>
    <p class="hint">${demo ? ui.demoNote : ui.liveNote}</p>
    <div role="group" aria-label="${ui.choose}" class="platforms">${buttons}</div>
    <label for="text">${demo ? ui.preview : ui.message}</label>
    <textarea id="text" rows="4" readonly>${escape(message)}</textarea>
    <button class="copy-button" data-copy>${icon('copy')}${ui.copy}</button>
    <p role="status"></p><div class="outbound"></div>`,
  )
  if (chosen || channels(profile).length === 1) selectChannel(chosen || channels(profile)[0])
}

function selectChannel(key) {
  for (const option of modal.querySelectorAll('[data-select]')) {
    option.setAttribute('aria-pressed', String(option.dataset.select === key))
  }
  modal.querySelector('label').textContent = (demo ? ui.preview : ui.message) + ' · ' + apps[key]
  const url = destination(profile, key, message)
  modal.querySelector('.outbound').innerHTML = url
    ? `${key === 'viber' ? '<p>' + ui.paste + '</p>' : ''}<a class="primary" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${ui.open} ${apps[key]}</a>`
    : ''
}

async function copyText() {
  const text = modal.querySelector('textarea')
  const feedback = modal.querySelector('[role=status]')
  try {
    await navigator.clipboard.writeText(text.value)
    feedback.textContent = ui.copied
  } catch {
    text.focus()
    text.select()
    feedback.textContent = ui.manual
  }
}

root.addEventListener('click', (event) => {
  const target = event.target.closest('button,a')
  if (!event.target.closest('.bar')) menu(false)
  if (event.target === modal) modal.close()
  if (!target) return
  if (target.matches('.toggle')) {
    menu(target.getAttribute('aria-expanded') !== 'true')
    if (target.getAttribute('aria-expanded') === 'true') root.querySelector('nav a').focus({ preventScroll: true })
    return
  }
  menu(false)
  const data = target.dataset
  if (data.loadMap) return loadMap(target, true)
  if (data.lang) {
    changeLanguage(data.lang, true)
    try {
      localStorage.setItem(storageKey, lang)
    } catch {
      /* In-memory choice remains active. */
    }
  } else if ('close' in data) modal.close()
  else if ('look' in data) gallery(Number(data.look))
  else if (data.step) step(Number(data.step))
  else if ('inquire' in data) contact('look', look(currentLook))
  else if ('service' in data) contact('service', profile.services[data.service])
  else if ('ask' in data || data.channel) contact('general', null, data.channel)
  else if (data.select) selectChannel(data.select)
  else if ('copy' in data) copyText()
  else if ('social' in data) {
    show(
      'chooser',
      `<h2 id="dialog-title">${ui.instagram}</h2><p class="hint">${ui.instagramNote}</p>
      <a class="primary" href="#gallery" data-close>${ui.sections.gallery}</a>`,
    )
  }
})

document.addEventListener('keydown', (event) => {
  if (modal.open && modal.matches('.lightbox') && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
    event.preventDefault()
    step(event.key === 'ArrowRight' ? 1 : -1)
  }
  if (event.key === 'Escape' && root.querySelector('.expanded')) {
    menu(false)
    root.querySelector('.toggle').focus()
  }
})
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('.bar')) menu(false)
})
matchMedia('(min-width: 761px)').addEventListener('change', () => menu(false))
