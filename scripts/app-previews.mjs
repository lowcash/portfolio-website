#!/usr/bin/env node
// Captures a preview image for every app card on the home page.
// Each live app is opened at 1280x800, then resized to 640x400 and saved as webp (under 60 KB) in public/work/apps/.
// Usage: node scripts/app-previews.mjs

import { execFile } from 'node:child_process'
import { mkdir, rm, stat } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

import { chromium } from 'playwright'

const run = promisify(execFile)
const here = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(here, '..', 'public', 'work', 'apps')
const tmpDir = path.join(os.tmpdir(), 'app-previews-' + process.pid)

const IDS = [
  'dj-library-sync',
  'playlist-editor',
  'music-scout',
  'music-fix',
  'dj-coach',
  'composer',
  'audio-mastering',
  'video-editor',
  'land-of-machala',
  'breath',
  'design-lab',
]

const MAX_BYTES = 60 * 1024
const QUALITIES = [80, 70, 60, 50, 40, 30]

async function encodeWebp(srcPng, dstWebp) {
  for (const q of QUALITIES) {
    await run('cwebp', ['-quiet', '-q', String(q), '-resize', '640', '400', srcPng, '-o', dstWebp])
    const { size } = await stat(dstWebp)
    if (size <= MAX_BYTES) return { quality: q, size }
  }
  const { size } = await stat(dstWebp)
  throw new Error(`still ${size} bytes at quality ${QUALITIES.at(-1)}`)
}

async function main() {
  await mkdir(outDir, { recursive: true })
  await mkdir(tmpDir, { recursive: true })
  const browser = await chromium.launch()
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const failures = []
  try {
    for (const id of IDS) {
      const url = `https://${id}.132-226-195-7.sslip.io/`
      const page = await context.newPage()
      const pngPath = path.join(tmpDir, `${id}.png`)
      const webpPath = path.join(outDir, `${id}.webp`)
      try {
        await page.goto(url, { waitUntil: 'load', timeout: 60000 })
        await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {})
        await page.waitForTimeout(1500)
        await page.screenshot({ path: pngPath, type: 'png' })
        const { quality, size } = await encodeWebp(pngPath, webpPath)
        console.log(`${id}: ok webp q${quality} ${size} B`)
      } catch (error) {
        failures.push(id)
        console.log(`${id}: FAILED ${error.message}`)
      } finally {
        await page.close()
      }
    }
  } finally {
    await context.close()
    await browser.close()
    await rm(tmpDir, { recursive: true, force: true })
  }
  if (failures.length > 0) {
    process.exitCode = 1
    console.log(`failed: ${failures.join(', ')}`)
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
