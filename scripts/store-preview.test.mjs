import assert from 'node:assert/strict'
import test from 'node:test'
import { classifyPreview } from './store-preview.mjs'

test('a production bundle is identified from hashed entry assets without development markers', () => {
  assert.deepEqual(classifyPreview(['/assets/index-Ab12cd34.js']), {
    mode: 'production-bundle',
    description: 'Production-bundle browser preview (hashed /assets/ JavaScript, no Vite development markers); not a native capture',
    evidence: ['/assets/index-Ab12cd34.js'],
  })
})

test('development markers take precedence over production-looking assets', () => {
  for (const marker of ['/@vite/client', '/@react-refresh', '/src/main.tsx']) {
    const result = classifyPreview(['/assets/index-Ab12cd34.js', marker])
    assert.equal(result.mode, 'development')
    assert.deepEqual(result.evidence, [marker])
  }
})

test('absence of a development client alone does not establish a production build', () => {
  assert.equal(classifyPreview(['/scripts/app.js']).mode, 'unverified')
  assert.equal(classifyPreview([]).mode, 'unverified')
})
