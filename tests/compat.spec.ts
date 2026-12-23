import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
  engines: { dsh: string }
  peerDependencies: Record<string, string>
  devDependencies: Record<string, string>
}

const segments = (range: string): string[] => range.split('||').map(part => part.trim())

describe('DSH compatibility declaration', () => {
  it('engines.dsh covers the 0.3.0 rc line and 0.4.0-alpha.1 together', () => {
    expect(segments(manifest.engines.dsh)).toEqual(['^0.3.0-rc.1', '^0.4.0-alpha.1'])
  })

  it('every dsh peer keeps the 0.3.0 rc line while adding 0.4.0-alpha.1', () => {
    const peers = Object.entries(manifest.peerDependencies).filter(([name]) => name.startsWith('@deepseek-ai/dsh-'))
    expect(peers).toHaveLength(47)
    for (const [, range] of peers) expect(segments(range)).toEqual(['^0.3.0-rc.1', '^0.4.0-alpha.1'])
  })

  it('dsh devDependencies mirror the dual-range declaration', () => {
    const dev = Object.entries(manifest.devDependencies).filter(([name]) => name.startsWith('@deepseek-ai/dsh-'))
    expect(dev).toHaveLength(15)
    for (const [, range] of dev) expect(segments(range)).toEqual(['^0.3.0-rc.1', '^0.4.0-alpha.1'])
  })
})
