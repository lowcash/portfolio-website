#!/usr/bin/env node
// Captures a preview image for every app card on the home page, with each app doing its job on synthetic demo data.
// Media is generated with ffmpeg in a temp folder, which is removed afterwards; no personal file is read.
// Sibling repos next to this one are only read: dj-library-sync (the desktop app page with its fake bridge),
// music-fix (its CLI output) and land-of-machala-engine (copied to the temp folder and served from there).
// Images are 640x400 webp (under 60 KB) in public/work/apps/. A failed capture removes the old image.
// Needs Google Chrome, ffmpeg and cwebp. Usage: node scripts/app-previews.mjs [id ...]
// KEEP_PNG=<dir> also saves the full-size screenshots there, for checking.
// Apps are captured in the dark theme; they all follow the system colour scheme.
import { execFile, spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { cp, mkdir, mkdtemp, readFile, rm, stat, symlink, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import { chromium } from 'playwright'

const run = promisify(execFile)
const here = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(here, '..', 'public', 'work', 'apps')
const repos = path.resolve(here, '..', '..')
const hosted = (id, query = '') => `https://${id}.132-226-195-7.sslip.io/${query}`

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

const ffmpeg = (...args) => run('ffmpeg', ['-v', 'error', '-y', ...args])

// A drum loop with a bass note, loudness changing over time so waveforms have a shape.
function beat(bpm, seconds) {
  const b = (60 / bpm).toFixed(6)
  const expr = [
    `0.6*sin(2*PI*55*t)*exp(-18*mod(t\\,${b}))`,
    `0.25*(random(0)-0.5)*exp(-30*mod(t+${b}/2\\,${b}))`,
    `0.18*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*t/13))`,
  ].join('+')
  return ['-f', 'lavfi', '-i', `aevalsrc=(${expr})*(0.55+0.45*sin(2*PI*t/29+1)):s=44100:d=${seconds}`]
}

async function tempMp3(file, { bpm, key, title, artist }) {
  const meta = { title, artist, TBPM: String(bpm), TKEY: key }
  const tags = Object.entries(meta).flatMap(([name, value]) => ['-metadata', `${name}=${value}`])
  await ffmpeg(...beat(bpm, 20), '-ac', '2', '-af', 'volume=3', '-b:a', '128k', '-id3v2_version', '3', ...tags, file)
}

// A moving colour field, standing in for camera footage.
const picture = (colors, seconds) => [
  '-f',
  'lavfi',
  '-i',
  `gradients=s=640x360:r=15:d=${seconds}:speed=0.03:n=3:${colors.map((c, i) => `c${i}=${c}`).join(':')}`,
]

async function serveDir(root) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css' }
  const server = createServer(async (req, res) => {
    const rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const file = path.join(root, rel === '/' ? 'index.html' : rel)
    try {
      if (!file.startsWith(root + path.sep)) throw new Error('outside root')
      const body = await readFile(file)
      res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' })
      res.end(body)
    } catch {
      res.writeHead(404).end()
    }
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  return { url: `http://127.0.0.1:${server.address().port}/`, stop: () => server.close() }
}

// folder, title, artist, BPM, key
const LIBRARY = [
  ['Late room', 'Harbour Lights', 'North Pier', 172, '8A'],
  ['Late room', 'Night Tram', 'Vela Nord', 174, '9A'],
  ['Late room', 'Glass Hour', 'Mira Sol', 173, '8B'],
  ['Crate', 'Copper Sky', 'Tide Unit', 174, '8A'],
  ['Crate', 'Slow Signal', 'North Pier', 172, '7A'],
  ['Crate', 'Paper Moon Dub', 'Kite Theory', 173, '9A'],
  ['Crate', 'Low Orbit', 'Vela Nord', 175, '8B'],
  ['Crate', 'Red Lantern', 'Mira Sol', 171, '10A'],
  ['Crate', 'Undertow', 'Tide Unit', 174, '9B'],
  ['Crate', 'Far Shore', 'Kite Theory', 126, '3B'],
]

// title, artist, BPM, start in the set (mm:ss)
const SET = [
  ['Harbour Lights', 'North Pier', 172, '00:05'],
  ['Night Tram', 'Vela Nord', 174, '00:17'],
  ['Copper Sky', 'Tide Unit', 174, '00:29'],
  ['Low Orbit', 'Vela Nord', 175, '00:41'],
  ['Undertow', 'Tide Unit', 174, '00:52'],
]

// id -> drive(page, dir, defer) leaves the page showing the app at work. `viewport` overrides 1280x800.
const APPS = {
  // The hosted page is only the download page, so the desktop app's page runs from the repo with its own fake bridge.
  'dj-library-sync': {
    viewport: { width: 1024, height: 640 },
    async drive(page, dir, defer) {
      const repo = path.join(repos, 'dj-library-sync')
      const { bridgeScript } = await import(pathToFileURL(path.join(repo, 'tools', 'ui-gate-world.mjs')).href)
      const site = await serveDir(repo)
      defer(site.stop)
      await page.addInitScript({ content: bridgeScript({ outFile: true, playlists: 2, picked: true }) })
      await page.goto(`${site.url}index.html`)
      await page.locator('#app[data-ready]').waitFor()
      await page.locator('#sourceSteps input[data-focus="traktor/collection.nml|root"]').check()
      // leaving the focus would keep a tooltip over the list
      await page.evaluate(() => document.activeElement?.blur())
      await page.mouse.move(1000, 620)
      await page.waitForTimeout(800)
    },
  },

  'playlist-editor': {
    async drive(page, dir) {
      const video = path.join(dir, 'set.webm')
      await ffmpeg(
        ...picture(['0x1b1035', '0xb0306a', '0x1f6f8b'], 64),
        ...beat(172, 64),
        ...['-c:v', 'libvpx-vp9', '-b:v', '300k', '-deadline', 'realtime', '-c:a', 'libopus', '-shortest', video],
      )
      const rows = SET.map(
        ([title, artist, bpm, at]) =>
          `<tr><td>${title}</td><td>${artist}</td><td>${bpm}</td><td>2026/1/10 21:${at}</td><td>00:12</td></tr>`,
      )
      const history = path.join(dir, 'history.html')
      await writeFile(
        history,
        `<table><tr><th>Title</th><th>Artist</th><th>BPM</th><th>Start Time</th><th>Duration</th></tr>${rows.join('')}</table>`,
      )
      await page.goto(hosted('playlist-editor'))
      await page.locator('#local-files').setInputFiles(history)
      await page.waitForTimeout(2000)
      await page.locator('#video-file').setInputFiles(video)
      await page.waitForTimeout(3000)
      await page.locator('#video-el').evaluate((el) => {
        el.currentTime = 25
      })
      await page.waitForTimeout(1500)
    },
  },

  'music-scout': {
    async drive(page, dir) {
      const library = path.join(dir, 'Library')
      for (const [folder, title, artist, bpm, key] of LIBRARY) {
        await mkdir(path.join(library, folder), { recursive: true })
        await tempMp3(path.join(library, folder, `${artist} - ${title}.mp3`), { bpm, key, title, artist })
      }
      await page.goto(hosted('music-scout'))
      await page.locator('#library-input').setInputFiles(library)
      await page.locator('#playlist option').first().waitFor({ state: 'attached' })
      await page.evaluate(() => {
        const select = document.querySelector('#playlist')
        select.value = 'Late room'
        select.dispatchEvent(new Event('change', { bubbles: true }))
      })
      await page.locator('html[data-state="ready"]').waitFor()
      await page.waitForTimeout(1000)
    },
  },

  // A command-line tool: the picture is its real output for a small folder with two damaged files.
  'music-fix': {
    viewport: { width: 960, height: 600 },
    async drive(page, dir) {
      const music = path.join(dir, 'demo')
      await mkdir(music)
      for (const [, title, artist, bpm, key] of LIBRARY.slice(0, 6)) {
        await tempMp3(path.join(music, `${artist} - ${title}.mp3`), { bpm, key, title, artist })
      }
      for (const name of ['North Pier - Harbour Lights.mp3', 'Tide Unit - Copper Sky.mp3']) {
        const file = path.join(music, name)
        const bytes = await readFile(file)
        randomBytes(6000).copy(bytes, Math.floor(bytes.length / 2))
        await writeFile(file, bytes)
      }
      const cli = path.join(repos, 'music-fix', 'bin', 'music-fix.js')
      // Exit code 1 means damaged files were found, which is the expected result here.
      const { stdout } = await run(process.execPath, [cli, 'check', music]).catch((error) => error)
      const text = stdout.replaceAll(music, '~/Music/demo').trim()
      if (!text) throw new Error('music-fix printed nothing')
      const escaped = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
      await page.setContent(
        `<body style="margin:0;background:#14161a;color:#e6e4df;font:18px/1.6 Menlo,monospace">
         <pre style="margin:0;padding:32px;white-space:pre-wrap"><span style="color:#8fbf8f">$</span> music-fix check ~/Music/demo\n\n${escaped}</pre>`,
      )
    },
  },

  // Built-in demo state with fixture data.
  'dj-coach': {
    viewport: { width: 1024, height: 640 },
    async drive(page) {
      await page.goto(hosted('dj-coach', '?state=drill'))
      await page.waitForTimeout(2500)
    },
  },

  // Built-in demo song.
  composer: {
    viewport: { width: 1024, height: 640 },
    async drive(page) {
      await page.goto(hosted('composer', '?state=song'))
      await page.locator('#play').click()
      await page.waitForTimeout(4000)
    },
  },

  'audio-mastering': {
    async drive(page, dir) {
      const track = path.join(dir, 'demo set.wav')
      await ffmpeg(...beat(172, 45), '-ac', '2', '-af', 'volume=0.5', track)
      await page.goto(hosted('audio-mastering'))
      await page.locator('#file-input').setInputFiles(track)
      await page.locator('#master-btn:enabled').click({ timeout: 90000 })
      await page.locator('#play-master:enabled').waitFor({ timeout: 120000 })
      await page.waitForTimeout(1500)
    },
  },

  'video-editor': {
    async drive(page, dir) {
      const master = path.join(dir, 'master.wav')
      // aperiodic gates, so each camera has exactly one matching offset
      const expr =
        '0.8*(random(0)-0.5)*gt(sin(2*PI*0.0021*t*t)\\,0.2)+0.5*sin(2*PI*220*t)*gt(sin(2*PI*0.0017*t*t+1)\\,0.3)+0.03*(random(0)-0.5)'
      // the cameras hear a longer recording than the master, so they cover it from start to end
      const room = path.join(dir, 'room.wav')
      await ffmpeg('-f', 'lavfi', '-i', `aevalsrc=${expr}:s=44100:d=130`, '-ac', '2', room)
      await ffmpeg('-i', room, '-t', '95', master)
      const encode = [
        ...['-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p'],
        ...['-c:a', 'aac', '-b:a', '96k', '-t', '110'],
      ]
      const booth = path.join(dir, 'booth.mp4')
      const crowd = path.join(dir, 'crowd.mp4')
      const delayed = ['-af', 'adelay=3250|3250']
      await ffmpeg(...picture(['0x1b1035', '0xb0306a', '0xf2a65a'], 110), '-i', room, ...delayed, ...encode, booth)
      await ffmpeg(...picture(['0x06283d', '0x1f8a8b', '0x7b2cbf'], 110), '-ss', '2', '-i', room, ...encode, crowd)
      await page.goto(hosted('video-editor'))
      await page.locator('#files').setInputFiles([master, booth, crowd])
      await page.locator('#sync-btn:enabled').click({ timeout: 90000 })
      await page.locator('#plan-btn:enabled').click({ timeout: 120000 })
      await page.waitForTimeout(4000)
      // down to the cut preview and its timeline
      await page.mouse.move(640, 400)
      await page.mouse.wheel(0, 640)
      await page.waitForTimeout(800)
    },
  },

  // The hosted game asks for a token. A throwaway copy of the engine runs here with a random token of its own.
  'land-of-machala': {
    async drive(page, dir, defer) {
      const source = path.join(repos, 'land-of-machala-engine')
      const copy = path.join(dir, 'engine')
      const skip = new Set(['node_modules', 'tmp', 'history', '.git', '.local', '.env', 'docs'])
      await cp(source, copy, {
        recursive: true,
        filter: (from) => !skip.has(path.relative(source, from).split(path.sep)[0]),
      })
      await symlink(path.join(source, 'node_modules'), path.join(copy, 'node_modules'))
      const token = randomBytes(24).toString('hex')
      const port = 5600 + Math.floor(Math.random() * 300)
      const server = spawn(process.execPath, ['server/http/dev.js'], {
        cwd: copy,
        env: { PATH: process.env.PATH, HOME: dir, ADMIN_TOKEN: token, PORT: String(port) },
        stdio: 'ignore',
      })
      defer(() => server.kill())
      const url = `http://127.0.0.1:${port}/`
      for (let i = 0; ; i += 1) {
        try {
          await fetch(url)
          break
        } catch (error) {
          if (i > 100) throw error
          await new Promise((resolve) => setTimeout(resolve, 200))
        }
      }
      await page.goto(url)
      await page.locator('#login-token').fill(token)
      await page.locator('#login-token').press('Enter')
      // the game opens on the map; the frame holds the view switch
      await page.waitForTimeout(3000)
      await page.frameLocator('iframe').getByText('scene', { exact: true }).click()
      await page.waitForTimeout(15000)
    },
  },

  breath: {
    async drive(page) {
      await page.goto(hosted('breath'))
      await page.locator('#start').click()
      await page.mouse.move(640, 760)
      await page.waitForTimeout(3500)
    },
  },

  'design-lab': {
    async drive(page) {
      await page.goto(hosted('design-lab'))
      await page.waitForLoadState('networkidle').catch(() => {})
      await page.waitForTimeout(2000)
    },
  },
}

async function main() {
  const ids = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(APPS)
  await mkdir(outDir, { recursive: true })
  const tmpDir = await mkdtemp(path.join(os.tmpdir(), 'app-previews-'))
  // Google Chrome, not the bundled Chromium: the video editor needs the H.264 and AAC decoders.
  const browser = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] })
  const failures = []
  try {
    for (const id of ids) {
      const app = APPS[id]
      if (!app) throw new Error(`unknown app ${id}`)
      const dir = path.join(tmpDir, id)
      await mkdir(dir)
      const cleanups = []
      const context = await browser.newContext({
        viewport: app.viewport ?? { width: 1280, height: 800 },
        colorScheme: 'dark',
      })
      const page = await context.newPage()
      page.setDefaultTimeout(60000)
      const pngPath = path.join(dir, 'shot.png')
      const webpPath = path.join(outDir, `${id}.webp`)
      try {
        await app.drive(page, dir, (fn) => cleanups.push(fn))
        await page.screenshot({ path: pngPath, type: 'png' })
        if (process.env.KEEP_PNG) await cp(pngPath, path.join(process.env.KEEP_PNG, `${id}.png`))
        const { quality, size } = await encodeWebp(pngPath, webpPath)
        console.log(`${id}: ok webp q${quality} ${size} B`)
      } catch (error) {
        failures.push(id)
        await rm(webpPath, { force: true })
        console.log(`${id}: FAILED ${error.message}`)
        if (process.env.KEEP_PNG) await page.screenshot({ path: path.join(process.env.KEEP_PNG, `${id}.png`) })
      } finally {
        await context.close()
        for (const cleanup of cleanups) cleanup()
      }
    }
  } finally {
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
