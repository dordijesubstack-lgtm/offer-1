const paths = {
  pin: '<path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  message:
    '<path d="M21.5 11.6a9.4 9.4 0 0 1-13.3 8.6L2 22l1.8-6a9.5 9.5 0 1 1 17.7-4.4Z"/><path d="M8 12h.1m3.9 0h.1m3.9 0h.1" stroke-width="2.3"/>',
  whatsapp:
    '<path d="M22 11.8a10 10 0 0 1-14.7 8.8L2 22l1.4-5.2A10 10 0 1 1 22 11.8Z"/><path fill="currentColor" stroke="none" d="M8 6.7h1c.3 0 .5.2.7.6l1 2.4c.2.5-.2.9-1 1.8.7 1.5 1.8 2.5 3.5 3.2l1.1-1.3q.3-.4.9-.1l2.4 1.1c.5.3.1 1.7-.4 2.2-2.8 2.8-9.2-2.4-10.3-6-.5-1.6.2-3.4 1.1-3.9"/>',
  viber:
    '<path d="M6 19c-3-1-4-3-4-8S3 2 12 2s10 4 10 9-1 8-9 9h-2l-4 3v-4Z"/><path d="M12 6q5 .2 5 5m-5-2.5q2.4 0 2.6 2.5"/><path fill="currentColor" stroke="none" d="M8.4 6.8c-1-.3-2.9 1-2.1 3.2 1.2 3.2 3.6 5.5 6.8 6.8 2 .8 3.8-1.2 3.1-2.2l-2-1.7c-.7-.6-1.6.2-2.1.9-1.3-.5-2.3-1.5-2.8-2.8.7-.5 1.5-1.2.9-2Z"/>',
  instagram:
    '<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.4"/><circle cx="18" cy="6" r=".7"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  prev: '<path d="m15 5-7 7 7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  copy: '<rect x="8" y="8" width="13" height="14" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10q0 2 2 2"/>',
  zoom: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  star: '<path stroke-width="2.8" stroke-linecap="butt" d="M12 0v24M0 12h24M3.5 3.5l17 17m0-17-17 17"/>',
}
export const icon = (key) =>
  `<svg class="icon ${key}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">${paths[key]}</svg>`

export function seal(name, descriptor) {
  return `<svg viewBox="0 0 120 120" class="seal" aria-hidden="true">
    <circle cx="60" cy="60" r="60" fill="var(--lime)"/>
    <defs>
      <path id="upper" d="M14 60a46 46 0 1 1 92 0"/>
      <path id="lower" d="M7 60a53 53 0 0 0 106 0"/>
    </defs>
    <text><textPath href="#upper" startOffset="50%">${name}</textPath></text>
    <text><textPath href="#lower" startOffset="50%">${descriptor}</textPath></text>
    <circle cx="11" cy="57" r="2.3"/><circle cx="109" cy="57" r="2.3"/>
    <g fill="none" stroke="currentColor" stroke-width="2.2">
    ${Array.from({ length: 8 }, (_, i) => `<ellipse transform="rotate(${i * 45} 60 60)" cx="60" cy="41" rx="8.2" ry="16"/>`).join('')}
    </g></svg>`
}
