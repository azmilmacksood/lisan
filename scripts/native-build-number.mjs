import { appendFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

export function nativeBuildNumber(platform, offset, runNumber) {
  const limits = { android: [7, 2100000000], ios: [3, 9999] }
  if (!Object.hasOwn(limits, platform)) throw new Error('Expected native platform android or ios')
  for (const [name, value] of [['NATIVE_BUILD_NUMBER_OFFSET', offset], ['GITHUB_RUN_NUMBER', runNumber]]) {
    if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) {
      throw new Error(`${name} must be a positive safe integer`)
    }
  }
  const number = Number(offset) + Number(runNumber)
  const [previous, maximum] = limits[platform]
  if (!Number.isSafeInteger(number) || number <= previous || number > maximum) {
    throw new Error(`${platform} build number must exceed migrated build ${previous} and be at most ${maximum}`)
  }
  return number
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const number = nativeBuildNumber(process.argv[2], process.env.NATIVE_BUILD_NUMBER_OFFSET, process.env.GITHUB_RUN_NUMBER)
  if (!process.env.GITHUB_ENV) throw new Error('GITHUB_ENV is required to export the native build number')
  appendFileSync(process.env.GITHUB_ENV, `NATIVE_BUILD_NUMBER=${number}\n`)
  console.log(`Native build number: ${number}`)
}
