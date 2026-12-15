// 비즈팅 서비스 소개서 PDF 만들기
//   npm run pdf            → ../비즈팅 서비스 소개서.pdf 생성
//   npm run pdf -- out.pdf → 경로 지정
// 사이트의 'PDF 다운로드' 버튼과 같은 인쇄 레이아웃(?print, A4)을 Edge/Chrome 헤드리스로 저장한다.
import { createServer } from 'vite'
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(process.argv[2] ?? join(root, '..', '비즈팅 서비스 소개서.pdf'))

const browsers = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
]
// PDF_BROWSER 로 브라우저를 직접 지정할 수 있다 (Edge 업데이트 대기 중 인쇄가 막히면 Chrome으로)
const exe = process.env.PDF_BROWSER ?? browsers.find((p) => existsSync(p))
if (!exe) { console.error('Edge 또는 Chrome을 찾지 못했습니다.'); process.exit(1) }

// 빌드 없이 개발 서버로 띄운다 (실행 중인 5180 서버와 겹치지 않는 포트)
const server = await createServer({ root, server: { port: 5189, strictPort: false }, logLevel: 'warn' })
await server.listen()
const url = (server.resolvedUrls?.local?.[0] ?? 'http://localhost:5189/') + '?print'

const profile = mkdtempSync(join(tmpdir(), 'bizting-pdf-'))
const PORT = 9341
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
// 인쇄 화면(@media print, 1600px 폭)으로 에뮬레이션한 상태에서 쪽마다 자동 맞춤(fitSlides)이 돌게 하려고
// 개발자 도구 프로토콜(CDP)로 브라우저를 직접 제어해 PDF를 저장한다.
const browser = spawn(exe, [
  '--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${profile}`,
  `--remote-debugging-port=${PORT}`, 'about:blank',
], { stdio: 'ignore' })
let ok = false
try {
  let target
  for (let i = 0; i < 60 && !target; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
      target = list.find((t) => t.type === 'page')
    } catch { /* 아직 뜨는 중 */ }
    if (!target) await sleep(250)
  }
  if (!target) throw new Error('브라우저에 연결하지 못했습니다')
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })
  let id = 0
  const pending = new Map()
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id) } }
  const send = (method, params = {}) => new Promise((res) => { const n = ++id; pending.set(n, res); ws.send(JSON.stringify({ id: n, method, params })) })
  await send('Emulation.setDeviceMetricsOverride', { width: 2400, height: 1350, deviceScaleFactor: 1, mobile: false })
  await send('Emulation.setEmulatedMedia', { media: 'print' })
  await send('Page.navigate', { url })
  // 쪽 맞춤은 0·0.6·2·5초에 돈다. 끝난 표시가 뜬 뒤 마지막 실행까지 기다린다
  for (let i = 0; i < 60; i++) {
    const r = await send('Runtime.evaluate', { expression: "document.body && document.body.dataset.fit === 'done'" })
    if (r.result?.result?.value) break
    await sleep(500)
  }
  await sleep(6000)
  await send('Emulation.clearDeviceMetricsOverride')
  await sleep(500)
  const pdf = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true })
  if (!pdf.result) throw new Error(JSON.stringify(pdf.error))
  writeFileSync(out, Buffer.from(pdf.result.data, 'base64'))
  // 사이트의 'PDF 다운로드' 버튼이 내려주는 파일도 같이 갱신 (배포 시 함께 올라간다)
  if (!process.argv[2]) writeFileSync(join(root, 'src', 'assets', 'bizting-service-intro.pdf'), Buffer.from(pdf.result.data, 'base64'))
  ws.close()
  ok = existsSync(out)
} catch (e) {
  console.error(String(e))
}
spawn('taskkill', ['/PID', String(browser.pid), '/T', '/F'], { stdio: 'ignore' })
await sleep(800)
try { rmSync(profile, { recursive: true, force: true }) } catch { /* 잠겨 있으면 임시 폴더에 남겨 둔다 */ }
console.log(ok ? `PDF 저장: ${out}` : 'PDF 생성 실패')
// Windows + Node 24에서 vite 서버를 정상 종료하면 프로세스가 비정상 종료 코드로 끝나는 일이 있어 바로 끝낸다
process.exit(ok ? 0 : 1)
