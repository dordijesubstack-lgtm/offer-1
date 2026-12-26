import { salon as s } from './salon.js'
import { icon, seal } from './icons.js'
import { copy } from './copy.js'
import { apps, channels, destination } from './contact.js'

export const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const title = (lang) => s.brand.name + ' — ' + s.brand.descriptor[lang]
export const theme = Object.entries({ ...s.brand.colors, font: s.brand.font })
  .map(([k, v]) => `--${k}:${v}`)
  .join(';')

export function render(lang) {
  const c = copy[lang],
    demo = s.mode === 'demo'
  const local = (field) => escape(field[lang])
  const brand = `<a class="brand" href="#top"><img src="${escape(s.brand.logo)}" alt="" width="48" height="48">
    <span>${escape(s.brand.name)}<small>${local(s.brand.descriptor)}</small></span></a>`
  const nav = Object.entries(c.sections)
    .map(([id, label]) => `<a href="#${id}">${label}</a>`)
    .join('')
  const ask = `<button class="primary" data-ask>${icon('message')}${c.ask}</button>`
  const shortcuts = channels(s)
    .map((key) => `<button data-channel="${key}">${icon(key)}${apps[key]}</button>`)
    .join('')
  const phone = destination(s, 'phone')
  const instagram = destination(s, 'instagram')
  const social = instagram
    ? `<a href="${escape(instagram)}">${icon('instagram')}Instagram</a>`
    : demo && s.contact.buttons.instagram
      ? `<button data-social>${icon('instagram')}${c.instagram}</button>`
      : ''
  const heading = (label) => `<h2>${icon('star')}${label}</h2>`
  const lines = s.headline[lang]
  const sample = demo || s.map.sample
  const location = sample ? c.sampleLocation : c.location
  const address = [s.address[lang], s.city[lang]].filter(Boolean).join(', ')
  const mapQuery = encodeURIComponent(s.map.query || address)
  const mapLang = lang === 'sr' ? 'sr-Latn' : 'en'
  return `<a href="#main" class="skip">${c.skip}</a>
  <header><div class="wrap bar">
    ${brand}
    <nav id="nav" aria-label="${c.menu}">${nav}</nav>
    <div class="language" role="group" aria-label="${c.language}">${icon('globe')}
      <button lang="en" data-lang="en" aria-pressed="${lang === 'en'}">English</button>
      <span aria-hidden="true">/</span>
      <button lang="sr-Latn" data-lang="sr" aria-pressed="${lang === 'sr'}">Srpski</button>
    </div>
    <button class="toggle" aria-controls="nav" aria-expanded="false" aria-label="${c.menu}">${icon('menu')}${icon('close')}</button>
  </div></header>
  <main id="main">
    <div class="wrap hero">
      <div class="intro">
        <p class="eyebrow">${icon('pin')}${local(s.city)}${demo ? `<span>${c.concept}</span>` : ''}</p>
        <h1>${escape(lines[0])} <br>${escape(lines[1].replace(/\.$/, ''))}${lines[1].endsWith('.') ? '<span>.</span>' : ''}</h1>
        <p class="lead">${local(s.introduction)}</p>
        <div class="hero-actions">${ask}<div class="quick">${shortcuts}</div></div>
      </div>
      <div class="cover">
        <button class="featured" data-look="-1" aria-label="${c.view} · ${local(s.hero.alt)}">
          <picture>${s.hero.mobile ? `<source media="(max-width: 780px)" srcset="${escape(s.hero.mobile)}">` : ''}
          <img fetchpriority="high" width="1254" height="1254" src="${escape(s.hero.image)}" alt="${local(s.hero.alt)}"></picture>
        </button>
        ${seal(escape(s.brand.name), local(s.brand.descriptor))}
      </div>
    </div>
    <section id="services" class="wrap block">
      <div class="section-head">${heading(c.sections.services)}<p>${demo ? c.sample : c.prices} ${escape(s.currency)}</p></div>
      <div class="treatments">${s.services
        .map(
          (
            service,
            i,
          ) => `<button class="treatment" data-service="${i}" aria-haspopup="dialog"><span class="visually-hidden">${c.askService}</span>
        <span class="service-name">${local(service.name)}</span>
        <span id="details-${i}" class="details"><span>${local(service.description)}</span>
        <span class="meta">${new Intl.NumberFormat(lang === 'sr' ? 'sr-Latn-RS' : 'en-GB').format(service.price)} ${escape(s.currency)} <i></i> ${service.minutes} ${c.duration}</span></span>
        <span class="circle">${icon('message')}</span>
      </button>`,
        )
        .join('')}</div>
    </section>
    <section id="gallery" class="wrap block">
      ${heading(c.sections.gallery)}
      <div class="looks">${s.gallery
        .map(
          (item, i) => `<button data-look="${i}" aria-label="${c.view} · ${local(item.name)}">
        <span class="frame"><img src="${escape(item.image)}" alt="${local(item.alt)}" loading="lazy" width="504" height="504"></span>
        <span class="caption">${local(item.name)} ${icon('zoom')}</span></button>`,
        )
        .join('')}</div>
    </section>
    <section id="about" class="wrap block about">
      <div>${heading(local(s.about.title))}${s.about.paragraphs.map((line) => `<p>${local(line)}</p>`).join('')}</div>
      <img src="${escape(s.about.image)}" alt="${local(s.about.alt)}" width="1140" height="855" loading="lazy">
    </section>
    <section class="steps"><div class="wrap">
      ${heading(c.stepsTitle)}
      <ol>${c.steps.map(([label, description]) => `<li><h3>${label}</h3><p>${description}</p></li>`).join('')}</ol>
    </div></section>
    <section id="contact" class="wrap block">
      ${heading(c.sections.contact)}
      <div class="contact-grid">
        <div class="choices">${shortcuts}${phone ? `<a href="${phone}">${c.call} ${escape(s.contact.phone)}</a>` : ''}</div>
        <div><h3>${location}</h3><p>${escape(address)}</p></div>
        <div><h3>${c.hours}</h3><dl>${s.hours.map((row) => `<div><dt>${local(row.days)}</dt><dd>${escape(row.time || c.closed)}</dd></div>`).join('')}</dl></div>
      </div>
      <div class="map">
        <div class="map-info">
          <p>${icon('pin')}${sample ? escape(c.sampleWarning.replace('{studio}', s.brand.name)) : escape(address)}</p>
          <a class="map-link" href="https://www.google.com/maps/search/?api=1&amp;query=${mapQuery}&amp;hl=${mapLang}"
            target="_blank" rel="noopener noreferrer">${c.openMap}</a>
        </div>
        <div class="map-view">
          <button class="primary" data-load-map="https://www.google.com/maps?q=${mapQuery}&amp;z=${s.map.zoom}&amp;hl=${mapLang}&amp;output=embed"
            data-title="${location} · ${escape(address)}" aria-describedby="map-privacy">${c.loadMap}</button>
          <p id="map-privacy">${c.mapPrivacy}</p>
        </div>
      </div>
      ${demo ? `<p class="notice"><strong>${c.concept}.</strong> ${c.notice}</p>` : ''}
    </section>
  </main>
  <footer class="wrap">${brand}${demo ? `<span>${c.concept}</span>` : ''}${social}<a href="#top">${c.back}</a></footer>
  <div class="dock">${ask}</div>
  <dialog aria-labelledby="dialog-title"></dialog>`
}
