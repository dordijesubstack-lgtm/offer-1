import test from 'node:test'
import assert from 'node:assert/strict'
import { salon } from '../src/salon.js'
import { destination, channels, messageFor, validate } from '../src/contact.js'
import { copy } from '../src/copy.js'

function fixture() {
  const s = structuredClone(salon)
  // Offline fixtures only. Never rendered or contacted.
  s.contact.whatsapp = '12025550111'
  s.contact.viber = 'https://chats.viber.com/test-fixture?ref=a%20b'
  s.contact.instagram = 'https://www.instagram.com/test-fixture'
  s.contact.phone = '+12025550111'
  s.contact.buttons.phone = true
  return s
}
test('demo blocks all destinations even with populated settings', () => {
  const s = fixture()
  s.mode = 'demo'
  for (const key of Object.keys(s.contact.buttons)) assert.equal(destination(s, key), null)
  assert.equal(destination({ ...s, mode: 'unknown' }, 'whatsapp'), null)
})
test('live destinations retain supplied business URL and encode localized text', () => {
  const s = fixture()
  s.mode = 'live'
  validate(s)
  for (const lang of ['en', 'sr']) {
    for (const [type, items] of [
      ['service', s.services],
      ['look', s.gallery],
    ]) {
      for (const item of items) {
        const name = item.name[lang] + ' & č #?'
        const text = messageFor(s, lang, type, name)
        assert.ok(text.includes(name))
        assert.equal(
          destination(s, 'whatsapp', text),
          'https://wa.me/12025550111?text=' + encodeURIComponent(text),
        )
        assert.equal(destination(s, 'viber', text), s.contact.viber)
      }
    }
  }
  assert.equal(destination(s, 'phone'), 'tel:+12025550111')
  assert.equal(destination(s, 'instagram'), s.contact.instagram)
})
test('invalid and disabled channels cannot launch', () => {
  const s = fixture()
  s.mode = 'live'
  s.contact.whatsapp = '00123'
  s.contact.viber = 'https://viber.com.fake.invalid/example'
  assert.throws(() => validate(s))
  assert.deepEqual(channels(s), [])
  s.contact.viber = 'javascript:alert(0)'
  assert.equal(destination(s, 'viber'), null)
  s.contact.viber = 'viber://pa?chatURI=offline-fixture'
  s.contact.buttons.whatsapp = false
  validate(s)
  assert.deepEqual(channels(s), ['viber'])
})
test('interface and salon translations have matching structure', () => {
  function shape(o) {
    return typeof o === 'object' && o
      ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, shape(v)]))
      : typeof o
  }
  assert.deepEqual(shape(copy.en), shape(copy.sr))
  function check(obj) {
    if (!obj || typeof obj !== 'object') return
    if ('en' in obj || 'sr' in obj) assert.deepEqual(shape(obj.en), shape(obj.sr))
    Object.values(obj).forEach(check)
  }
  check(salon)
})
