import React from 'react'
import { renderToString } from 'react-dom/server'

// React suppresses <noscript> children in client-side renders (jsdom).
// We use server-side renderToString to verify the noscript markup.

function render(id?: string) {
  let html = ''
  jest.isolateModules(() => {
    if (id !== undefined) jest.doMock('@/lib/analytics.config', () => ({ GTM_ID: id }))
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { GoogleTagManagerNoScript } = require('../../src/components/google-tag-manager')
    html = renderToString(<GoogleTagManagerNoScript />)
  })
  jest.dontMock('@/lib/analytics.config')
  return html
}

describe('GoogleTagManagerNoScript component', () => {
  it('renders nothing on this site, which has no tag of its own', () => {
    expect(render()).toBe('')
  })

  it('renders a hidden, titled iframe once an id is set', () => {
    const html = render('GTM-TEST123')
    expect(html).toContain('<noscript>')
    expect(html).toContain('googletagmanager.com/ns.html?id=GTM-TEST123')
    expect(html).toContain('height="0"')
    expect(html).toContain('width="0"')
    expect(html).toContain('title="Google Tag Manager"')
  })
})
