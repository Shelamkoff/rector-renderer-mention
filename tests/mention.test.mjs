import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { JSDOM } from 'jsdom'
import { createMentionRenderer } from '@shelamkoff/rector-renderer-mention'

const { window } = new JSDOM()
const { document: ownerDocument } = window
after(() => window.close())

test('a mention displays the name and keeps the user ID separate from the widget ID', () => {
  const renderer = createMentionRenderer()
  const tag = renderer.render('widget-1', { id: 'user-42', name: 'Ada' }, { ownerDocument })
  assert.equal(tag.textContent, '@Ada')
  assert.equal(tag.dataset.value, 'user-42')
  assert.equal(tag.tabIndex, -1)
})

test('the trigger accepts one Unicode code point, including a supplementary character', () => {
  const renderer = createMentionRenderer('💬')
  const tag = renderer.render('widget-2', { id: 'user-7', name: '李' }, { ownerDocument })
  assert.equal(tag.textContent, '💬李')
  assert.throws(() => createMentionRenderer('@@'), TypeError)
  assert.throws(() => createMentionRenderer(''), TypeError)
})
