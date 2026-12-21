import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import { nativeBuildNumber } from './native-build-number.mjs'

test('migrated counters exceed the old store builds and increase with workflow runs', () => {
  for (const platform of ['android', 'ios']) {
    assert.equal(nativeBuildNumber(platform, '1000', '1'), 1001)
    assert.equal(nativeBuildNumber(platform, '1000', '2'), 1002)
  }
  assert.throws(() => nativeBuildNumber('android', '1', '6'), /exceed migrated build 7/)
  assert.throws(() => nativeBuildNumber('ios', '1', '2'), /exceed migrated build 3/)
})

test('counters reject missing, malformed, unsafe and out-of-range values', () => {
  for (const value of [undefined, '', '0', '-1', '1.5', '1e3', ' 1000', '9007199254740992', '1\nOTHER=value']) {
    assert.throws(() => nativeBuildNumber('android', value, '1'), /positive safe integer/)
    assert.throws(() => nativeBuildNumber('android', '1000', value), /positive safe integer/)
  }
  assert.equal(nativeBuildNumber('android', '2099999999', '1'), 2100000000)
  assert.throws(() => nativeBuildNumber('android', '2100000000', '1'), /at most/)
  assert.equal(nativeBuildNumber('ios', '9998', '1'), 9999)
  assert.throws(() => nativeBuildNumber('ios', '9999', '1'), /at most/)
  assert.throws(() => nativeBuildNumber('other', '1000', '1'), /platform/)
})

test('CLI exports the computed number to following workflow steps', () => {
  const directory = mkdtempSync(join(tmpdir(), 'lisan-build-number-'))
  try {
    const environmentFile = join(directory, 'env')
    const result = spawnSync(process.execPath, ['scripts/native-build-number.mjs', 'android'], {
      encoding: 'utf8',
      env: { ...process.env, NATIVE_BUILD_NUMBER_OFFSET: '1000', GITHUB_RUN_NUMBER: '1', GITHUB_ENV: environmentFile },
    })
    assert.equal(result.status, 0, result.stderr)
    assert.equal(readFileSync(environmentFile, 'utf8'), 'NATIVE_BUILD_NUMBER=1001\n')
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})
