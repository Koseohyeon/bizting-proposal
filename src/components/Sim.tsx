import { useEffect, useState } from 'react'
import { BRANDS, CHANNELS, LOGO, PUSH_SENDER, type MediaKey } from '../data'
import { MediaLogo, PRINT, useInView } from './ui'

/** 시뮬레이션에 보여 줄 매체. SKT가 추천 매체라 맨 앞 */
const SIM_KEYS: MediaKey[] = ['skt', 'kb', 'cj', 'lp', 'push']

const MEDIA_LIST: { key: MediaKey; sender: string; tag?: string }[] = SIM_KEYS.map((key) => {
  if (key === 'push') return { key, sender: PUSH_SENDER }
  const c = CHANNELS.find((x) => x.key === key)!
  return { key, sender: c.sender, tag: BRANDS[key].short }
})

/** 문자(LMS·MMS)와 앱푸시는 도착 방식과 반응 지표가 다르다 */
const WORDS = {
  msg: { arrive: '매체 공식 채널로 도착', sent: '메시지 발송', react: '메시지를 열고 클릭한 고객', res: ['발송', '읽음', '클릭(반응)'], cap: '비즈팅 리포트는 발송·읽음·클릭(반응)까지 제공합니다' },
  push: { arrive: '앱 푸시 알림으로 도착', sent: '푸시 알림 발송', react: '푸시 알림을 누른 고객', res: ['푸시 발송', '알림 클릭'], cap: '앱푸시는 알림 발송·클릭 결과를 리포트로 제공합니다' },
}

/** 매체마다 쓸 수 있는 데이터가 다르다. 위치(실시간 체류)는 SKT만 가능 */
const CONDS_BY: Record<MediaKey, { k: string; v: string; ex?: string }[]> = {
  skt: [
    { k: '매체 데이터', v: '실시간 위치 · 웹/앱 접속 · 방문 이력' },
    { k: '세부 조건', v: '매장 반경 500m · 10분 이상 체류' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
  kb: [
    { k: '매체 데이터', v: '카드 결제 이력 · 관심 스토어' },
    { k: '세부 조건', v: '관련 업종 결제 고객' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
  cj: [
    { k: '매체 데이터', v: '제휴 브랜드 이용 · 소비 정보' },
    { k: '세부 조건', v: 'CJ ONE 포인트 제휴 브랜드 이용 고객', ex: 'ex. 올리브영, 빕스 등' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
  lp: [
    { k: '매체 데이터', v: '관심사 세그먼트 · 구매 이력' },
    { k: '세부 조건', v: '관심사가 맞는 고객군' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
  push: [
    { k: '매체 데이터', v: '앱 설치 · 앱 이용 행동 · 관심사' },
    { k: '세부 조건', v: '관련 앱 설치·이용 고객' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
}
const CONDS = CONDS_BY.skt

const COLS = 12
const ROWS = 8
const N = COLS * ROWS
const STEP_MS = 1150
const HOLD_MS = 2600

/** 결정적 의사난수 0~1 */
function rnd(i: number, k: number) {
  const x = Math.sin(i * 12.9898 + k * 78.233 + 37.719) * 43758.5453
  return x - Math.floor(x)
}

const n = CONDS.length
const SEND = n + 1
const REACT = n + 2
const KEEP = [0.5, 0.5, 0.56] // 조건마다 남는 비율

/** 고객마다 몇 번째 조건까지 통과하는지(lv)와 클릭 여부(win). 매번 같은 결과가 나온다 */
const PASS = Array.from({ length: N }, (_, i) => {
  let lv = 0
  while (lv < n && rnd(i, lv) < KEEP[lv]) lv++
  return { lv, win: rnd(i, 9) < 0.5 }
})

function Person() {
  return (
    <svg viewBox="0 0 20 24" aria-hidden>
      <circle cx="10" cy="6.5" r="4.6" />
      <path d="M2 23c0-5.2 3.6-8.6 8-8.6s8 3.4 8 8.6z" />
    </svg>
  )
}

export function TargetSim() {
  const [ref, inView] = useInView<HTMLDivElement>(0.25)
  const [mi, setMi] = useState(0)
  const [step, setStep] = useState(PRINT ? REACT : 0)
  const [picked, setPicked] = useState(false) // 매체를 직접 누르면 그 매체만 반복
  const m = MEDIA_LIST[mi]

  // 조건 하나씩 → 발송 → 반응, 한 바퀴 돌 때마다 발신 매체가 바뀜 (직접 고른 경우는 그대로)
  useEffect(() => {
    if (!inView || PRINT) return
    const t = setTimeout(() => {
      if (step < REACT) setStep(step + 1)
      else { if (!picked) setMi((mi + 1) % MEDIA_LIST.length); setStep(0) }
    }, step === REACT ? HOLD_MS : step === 0 ? 700 : STEP_MS)
    return () => clearTimeout(t)
  }, [inView, step, mi, picked])

  const pick = (i: number) => { setMi(i); setStep(0); setPicked(true) }

  const applied = Math.min(step, n)
  const isPush = m.key === 'push'
  const w = isPush ? WORDS.push : WORDS.msg
  const title = `(광고)${m.tag ? `[${m.tag}]` : ''} OO브랜드 첫 구매 혜택`

  return (
    <div className={`sim${inView ? ' run' : ''}`} ref={ref}>
      <div className="sim-media">
        <span className="lb">매체별 특성을 살린 정밀 타겟팅<small>매체를 눌러 비교해 보세요</small></span>
        <div className="logos">
          {MEDIA_LIST.map((x, i) => (
            <button key={x.key} type="button" className={i === mi ? 'on' : ''} aria-pressed={i === mi} onClick={() => pick(i)}>
              <MediaLogo k={x.key} />
              {x.key === 'skt' && <em className="main-tag">추천</em>}
            </button>
          ))}
        </div>
      </div>

      <div className="sim-body">
        {/* 1. 조건 */}
        <div className="sim-cond">
          <div className="sim-brand"><small>광고주</small><b>OO브랜드</b><span>신규 고객 모집</span></div>
          <ol>
            {CONDS_BY[m.key].map((c, k) => (
              <li key={c.k} className={step > k ? 'done' : ''}>
                <em>{step > k ? '✓' : k + 1}</em>
                <div><small>{c.k}</small><b>{c.v}</b>{c.ex && <span className="ex">{c.ex}</span>}</div>
              </li>
            ))}
            <li className={`send${step >= SEND ? ' done' : ''}`}>
              <em>{step >= SEND ? '✓' : '→'}</em>
              <div><small>발송</small><b>{w.arrive}</b></div>
            </li>
          </ol>
        </div>

        {/* 2. 고객 무리 */}
        <div className="sim-crowd">
          <div className="sim-count">
            <small>{step === 0 ? '매체의 수신 동의 고객' : step <= n ? '조건에 맞는 고객' : step === SEND ? w.sent : w.react}</small>
          </div>
          <div className="sim-grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
            {PASS.map((p, i) => {
              let cls = 'idle'
              if (step > 0) cls = p.lv >= applied ? 'on' : 'out'
              if (step >= SEND) cls = p.lv >= n ? 'hit' : 'out'
              if (step >= REACT && p.lv >= n && p.win) cls = 'win'
              return <i key={i} className={cls} style={{ transitionDelay: `${(i % COLS) * 18 + Math.floor(i / COLS) * 10}ms` }}><Person /></i>
            })}
          </div>
          <p className="sim-cap">점 하나 = 고객 한 명 (예시 표현) · {w.cap}</p>
        </div>

        {/* 연결선 */}
        <svg className={`sim-wire${step >= SEND ? ' on' : ''}`} viewBox="0 0 60 20" preserveAspectRatio="none" aria-hidden>
          <path d="M0 10H60" />
        </svg>

        {/* 3. 휴대폰 */}
        <div className="sim-phone-wrap">
          <div className={`sim-phone${isPush ? ' lock' : ''}`}>
            <div className="sp-top">{isPush ? '12:30' : <><span>‹</span><b>{m.sender}</b></>}</div>
            <div className={`sp-msg${step >= SEND ? ' in' : ''}`} key={m.key}>
              {isPush ? (
                <div className="sp-noti">
                  <img className="ap" src={LOGO.paybook} alt="" />
                  <div><small>{m.sender} · 지금</small><b>{title}</b><p>첫 구매 20% 할인 쿠폰이 도착했어요</p></div>
                </div>
              ) : (
                <div className="sp-bub">
                  <small>[Web발신]</small>
                  <b>{title}</b>
                  <p>{'고객님, 안녕하세요.\n■ 첫 구매 20% 할인'}</p>
                  <span className="bt">자세히 보기</span>
                </div>
              )}
            </div>
            {step < SEND && <div className="sp-wait">조건에 맞는 고객을 찾는 중…</div>}
          </div>
          <div className="sim-res">
            {w.res.map((r, i) => (
              <span key={r} className={step >= (i === 0 ? SEND : REACT) ? 'on' : ''} style={{ transitionDelay: `${i === 0 ? 0 : (i - 1) * 300}ms` }}>{r}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
