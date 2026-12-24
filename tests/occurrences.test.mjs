import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createMentionRenderer } from '@shelamkoff/rector-renderer-mention'

test('one mention definition renders independent occurrences into distinct documents', t => {
  const a = new JSDOM()
  const b = new JSDOM()
  t.after(() => { a.window.close(); b.window.close() })
  const renderer = createMentionRenderer('#')
  const data = Object.freeze({ id: 'team', name: 'R&D <West>' })
  const first = renderer.render('a', data, { ownerDocument: a.window.document })
  const second = renderer.render('b', data, { ownerDocument: b.window.document })
  first.textContent = 'Other'
  assert.equal(second.ownerDocument, b.window.document)
  assert.equal(second.textContent, '#R&D <West>')
  assert.equal(second.childElementCount, 0)
  assert.equal(second.dataset.value, 'team')
})
