// 비즈팅 서비스 소개서 PDF 만들기
//   npm run pdf            → ../비즈팅 서비스 소개서.pdf 생성
//   npm run pdf -- out.pdf → 경로 지정
// 사이트의 'PDF 다운로드' 버튼과 같은 인쇄 레이아웃(?print, A4)을 Edge/Chrome 헤드리스로 저장한다.
import { createServer } from 'vite'
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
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
const exe = browsers.find((p) => existsSync(p))
if (!exe) { console.error('Edge 또는 Chrome을 찾지 못했습니다.'); process.exit(1) }

// 빌드 없이 개발 서버로 띄운다 (실행 중인 5180 서버와 겹치지 않는 포트)
const server = await createServer({ root, server: { port: 5189, strictPort: false }, logLevel: 'warn' })
await server.listen()
const url = (server.resolvedUrls?.local?.[0] ?? 'http://localhost:5189/') + '?print'

const profile = mkdtempSync(join(tmpdir(), 'bizting-pdf-'))
// spawnSync를 쓰면 이벤트 루프가 막혀 같은 프로세스의 개발 서버가 응답하지 못한다
const status = await new Promise((done) => spawn(exe, [
  '--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${profile}`,
  '--no-pdf-header-footer', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=15000',
  `--print-to-pdf=${out}`, url,
], { stdio: 'ignore' }).on('exit', done).on('error', () => done(1)))
rmSync(profile, { recursive: true, force: true })
const ok = status === 0 && existsSync(out)
console.log(ok ? `PDF 저장: ${out}` : 'PDF 생성 실패')
// Windows + Node 24에서 vite 서버를 정상 종료하면 프로세스가 비정상 종료 코드로 끝나는 일이 있어 바로 끝낸다
process.exit(ok ? 0 : 1)
