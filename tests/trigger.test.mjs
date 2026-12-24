import test from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { createMentionRenderer } from '@shelamkoff/rector-renderer-mention'

test('a non-BMP trigger is a single prefix and a mention never captures the next Tab stop', t => {
  const { window } = new JSDOM()
  t.after(() => window.close())
  const renderer = createMentionRenderer('🌀')
  const data = Object.freeze({ id: 'zero', name: 'Élodie 🐟' })
  const label = renderer.render('left', data, { ownerDocument: window.document })
  assert.equal(label.textContent, '🌀Élodie 🐟')
  assert.equal(label.dataset.value, 'zero')
  assert.equal(label.tabIndex, -1)
  assert.throws(() => createMentionRenderer('🌀@'), TypeError)
})
