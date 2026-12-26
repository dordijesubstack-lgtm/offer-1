// Copy this profile for each salon. All of these values are public.
const t = (en, sr) => ({ en, sr })
export const salon = {
  mode: 'demo', // 'live' requires verified contact details. See README.
  defaultLanguage: 'en',
  currency: 'RSD',
  brand: {
    name: 'LINIJA',
    descriptor: t('Nail Studio', 'Studio za nokte'),
    logo: '/mark.svg',
    colors: { paper: '#F7F6F0', forest: '#355B4A', ink: '#27332D', lime: '#DCE7A3', clay: '#C76C50' },
    font: '"DM Sans", system-ui, sans-serif',
  },
  city: t('Belgrade, Serbia', 'Beograd, Srbija'),
  address: t('Trg Republike', 'Trg Republike'),
  map: { query: 'Trg Republike, Belgrade, Serbia', zoom: 16, sample: true },
  headline: t(['Small details.', 'Big mood.'], ['Mali detalji.', 'Veliki utisak.']),
  introduction: t(
    'A quiet nail studio in Belgrade for thoughtful manicures, natural nails and playful details.',
    'Miran kutak u Beogradu za pažljiv manikir, negu prirodnih noktiju i razigrane detalje.',
  ),
  hero: {
    image: '/images/olive.webp',
    mobile: '/images/olive-mobile.webp',
    name: t('Olive lines', 'Maslinaste linije'),
    alt: t(
      'Sheer almond nails with olive tips and fine ivory curves',
      'Providni nokti bademastog oblika sa maslinastim vrhovima i tankim belim linijama',
    ),
  },
  about: {
    title: t('Inside LINIJA', 'U studiju LINIJA'),
    image: '/images/studio.webp',
    alt: t(
      'A sunlit oak manicure table between two olive chairs',
      'Osunčan sto od hrastovine između dve maslinastozelene stolice',
    ),
    paragraphs: [
      t(
        'At LINIJA, a manicure starts with a conversation. We look at how you use your hands, the shapes you like and the colours you keep coming back to.',
        'U studiju LINIJA manikir počinje razgovorom. Zanima nas kako koristite ruke tokom dana, koji oblik noktiju volite i kojim bojama se rado vraćate.',
      ),
      t(
        'Our approach is simple. Gentle prep, careful shaping and time to try a shade in daylight. A fine line or a tiny dot can make the whole look yours.',
        'Nokte nežno pripremamo i pažljivo oblikujemo, a nijansu zajedno biramo na dnevnom svetlu. Ponekad su tanka linija ili mala tačka dovoljne za vaš lični pečat.',
      ),
    ],
  },
  services: [
    {
      name: t('Classic manicure', 'Klasični manikir'),
      price: 1800,
      minutes: 40,
      description: t(
        'Shaping, cuticle care and a choice of polish or a natural buff.',
        'Oblikovanje noktiju, nega zanoktica i lakiranje ili poliranje po izboru.',
      ),
    },
    {
      name: t('Gel polish', 'Trajni lak'),
      price: 2600,
      minutes: 60,
      description: t(
        'A full manicure finished with a glossy, single-colour gel polish.',
        'Kompletan manikir sa sjajnim trajnim lakom u jednoj boji.',
      ),
    },
    {
      name: t('Builder gel overlay', 'Ojačavanje gelom'),
      price: 3200,
      minutes: 75,
      description: t(
        'A thin layer of builder gel for extra strength at your natural length.',
        'Tanak sloj gradivnog gela za jače nokte prirodne dužine.',
      ),
    },
    {
      name: t('French manicure', 'Francuski manikir'),
      price: 3000,
      minutes: 70,
      description: t(
        'A sheer gel base with delicate white or coloured tips.',
        'Prozračna gel baza sa tankim belim vrhovima ili vrhovima u boji.',
      ),
    },
    {
      name: t('Minimal nail art', 'Diskretno ukrašavanje'),
      price: 700,
      minutes: 15,
      description: t(
        'Add fine lines, dots or small accents to your manicure.',
        'Dodatak uz manikir. Tanke linije, tačkice ili sitni ukrasi po izboru.',
      ),
    },
    {
      name: t('Gel removal', 'Skidanje gela'),
      price: 1200,
      minutes: 30,
      description: t(
        'Gentle removal, a tidy shape and nourishing cuticle oil.',
        'Pažljivo uklanjanje gela, oblikovanje noktiju i ulje za zanoktice.',
      ),
    },
  ],
  gallery: [
    {
      image: '/images/look-0.webp',
      name: t('Black cherry', 'Tamna višnja'),
      alt: t('Glossy cherry nails against cream knitwear', 'Sjajni nokti boje višnje na krem džemperu'),
    },
    {
      image: '/images/look-1.webp',
      name: t('Rose milk', 'Mlečnoroze'),
      alt: t(
        'Soft pink almond nails and a fine gold ring',
        'Nežnoružičasti bademasti nokti i tanak zlatni prsten',
      ),
    },
    {
      image: '/images/look-2.webp',
      name: t('Butter yellow', 'Pastelnožuta'),
      alt: t('Short lemon yellow nails against denim', 'Kratki svetložuti nokti na teksasu'),
    },
    {
      image: '/images/look-3.webp',
      name: t('Micro French', 'Mikro frenč'),
      alt: t('Natural nails with narrow white tips', 'Prirodni nokti sa tankim belim vrhovima'),
    },
    {
      image: '/images/look-4.webp',
      name: t('Deep forest', 'Šumskozelena'),
      alt: t('Glossy deep green nails in sunlight', 'Sjajni tamnozeleni nokti na suncu'),
    },
    {
      image: '/images/look-5.webp',
      name: t('Red dots', 'Crvene tačkice'),
      alt: t(
        'Tiny red dots at the base of translucent peach nails',
        'Sitne crvene tačke pri korenu noktiju boje breskve',
      ),
    },
  ],
  hours: [
    { days: t('Monday – Friday', 'Ponedeljak – petak'), time: '10:00 – 19:00' },
    { days: t('Saturday', 'Subota'), time: '10:00 – 15:00' },
    { days: t('Sunday', 'Nedelja'), time: null },
  ],
  contact: {
    whatsapp: '', // international digits only
    viber: '', // exact salon-supplied Viber Business link
    phone: '',
    instagram: '',
    buttons: { whatsapp: true, viber: true, phone: false, instagram: true },
    messages: {
      general: t(
        'Hello {studio}! When is your next available appointment for a manicure?',
        'Zdravo, {studio}! Kada imate prvi slobodan termin za manikir?',
      ),
      service: t(
        'Hello {studio}! I’m interested in this treatment: {name}. When is your next available appointment?',
        'Zdravo, {studio}! Zanima me tretman „{name}“. Kada imate prvi slobodan termin?',
      ),
      look: t(
        'Hello {studio}! I’d love to try the “{name}” look. Could you tell me the price and your next available appointment?',
        'Zdravo, {studio}! Želim manikir u stilu „{name}“. Koja je cena i kada imate prvi slobodan termin?',
      ),
    },
  },
}
