import { useEffect, useState } from 'react'
import { BRANDS, CHANNELS, MEDIA, PUSH_SENDER, SKT_CARD, SKT_TARGETS, type MediaKey } from '../data'
import { ChannelPhone, PushPhone } from './Channels'
import { MediaLogo } from './ui'

/** 시뮬레이션에 보여 줄 매체. SKT가 추천 매체라 맨 앞 */
const SIM_KEYS: MediaKey[] = ['skt', 'kb', 'cj', 'lp', 'push']

const MEDIA_LIST: { key: MediaKey; sender: string; tag?: string }[] = SIM_KEYS.map((key) => {
  if (key === 'push') return { key, sender: PUSH_SENDER }
  const c = CHANNELS.find((x) => x.key === key)!
  return { key, sender: c.sender, tag: BRANDS[key].short }
})

/** 문자(LMS·MMS)와 앱푸시는 도착 방식이 다르다 */
const ARRIVE = { msg: '매체 공식 채널로 도착', push: '앱 알림으로 도착' }

/** 매체 특성: 어떤 고객을 찾을 수 있는지 */
function traitOf(k: MediaKey) {
  if (k === 'skt') {
    return {
      title: SKT_CARD.title,
      members: `광고 동의 고객 ${BRANDS.skt.members}`,
      points: ['지금 머무는 위치', ...SKT_TARGETS.map((t) => t.title)],
      segments: [] as string[],
    }
  }
  const m = MEDIA.find((x) => x.key === k)!
  const b = k === 'push' ? null : BRANDS[k]
  return { title: m.title, members: b ? `광고 동의 고객 ${b.members}` : (m.members ?? ''), points: m.points, segments: m.segments }
}

/** 매체마다 쓸 수 있는 데이터가 다르다. 위치(실시간 체류)는 SKT만 가능 */
const CONDS_BY: Record<MediaKey, { k: string; v: string; ex?: string }[]> = {
  skt: [
    { k: '세부 조건', v: '매장 반경 500m · 10분 이상 머문 고객' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
  kb: [
    { k: '세부 조건', v: '관련 업종 결제 고객' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
  cj: [
    { k: '세부 조건', v: 'CJ ONE 포인트 제휴 브랜드 이용 고객', ex: 'ex. 올리브영, 빕스 등' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
  lp: [
    { k: '세부 조건', v: '관심사가 맞는 고객군' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
  push: [
    { k: '세부 조건', v: '관련 앱 설치·이용 고객' },
    { k: '성별 · 연령', v: '여성 25~39세' },
  ],
}
export function TargetSim() {
  const [mi, setMi] = useState(0)

  // 첫 화면의 매체 카드를 누르면 해당 매체가 선택된다
  useEffect(() => {
    const onSelect = (e: Event) => {
      const i = MEDIA_LIST.findIndex((x) => x.key === (e as CustomEvent<MediaKey>).detail)
      if (i >= 0) setMi(i)
    }
    window.addEventListener('select-media', onSelect)
    return () => window.removeEventListener('select-media', onSelect)
  }, [])
  const m = MEDIA_LIST[mi]
  const isPush = m.key === 'push'
  const channel = CHANNELS.find((x) => x.key === m.key)
  const t = traitOf(m.key)

  return (
    <div className="sim">
      <div className="sim-media">
        <span className="lb">매체마다 다른 강점으로 딱 맞는 고객 찾기<small>매체를 눌러 비교해 보세요</small></span>
        <div className="logos">
          {MEDIA_LIST.map((x, i) => (
            <button key={x.key} type="button" className={i === mi ? 'on' : ''} aria-pressed={i === mi} onClick={() => setMi(i)}>
              <MediaLogo k={x.key} />
              {x.key === 'skt' && <em className="main-tag">추천</em>}
            </button>
          ))}
        </div>
      </div>

      <div className="sim-body">
        {/* 매체 특성 + 예시 조건 */}
        <div className="sim-cond">
          <div className="si-trait">
            <div className="si-head"><div><small>이런 조건으로 고객을 찾을 수 있습니다</small><h4>{t.title}</h4></div><span>{t.members}</span></div>
            <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
            {t.segments.length > 0 && <div className="si-seg">{t.segments.map((x) => <span key={x}>{x}</span>)}</div>}
          </div>
          <div className="si-ex">
            <div className="sim-brand"><small>예시 조건</small><b>OO브랜드 · 신규 고객 모집</b></div>
            <ol>
              {CONDS_BY[m.key].map((c) => (
                <li key={c.k} className="done">
                  <em>✓</em>
                  <div><small>{c.k}</small><b>{c.v}</b>{c.ex && <span className="ex">{c.ex}</span>}</div>
                </li>
              ))}
              <li className="send done">
                <em>→</em>
                <div><small>조건에 맞는 고객에게만 발송</small><b>{isPush ? ARRIVE.push : ARRIVE.msg}</b></div>
              </li>
            </ol>
          </div>
        </div>

        {/* 휴대폰 */}
        <div className="sim-phone-wrap">
          {isPush || !channel ? <PushPhone /> : <ChannelPhone c={channel} key={m.key} />}
        </div>
      </div>
    </div>
  )
}

/** PDF용: 매체 5개를 한 장에 나란히 (웹에서는 숨김) */
export function TargetSimAll() {
  return (
    <div className="sim-all">
      <p className="sa-head">이런 조건으로 고객을 찾을 수 있습니다</p>
      {MEDIA_LIST.map((x) => {
        const t = traitOf(x.key)
        const channel = CHANNELS.find((c) => c.key === x.key)
        return (
          <div className="sa-col" key={x.key}>
            <div className="sa-logo"><MediaLogo k={x.key} />{x.key === 'skt' && <em>추천</em>}</div>
            <div className="sa-phone">{x.key === 'push' || !channel ? <PushPhone /> : <ChannelPhone c={channel} />}</div>
            <div className="sa-trait">
              <b>{t.title}</b>
              <small>{t.members}</small>
              <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {t.segments.length > 0 && <div className="sa-seg">{t.segments.map((g) => <span key={g}>{g}</span>)}</div>}
            </div>
            <div className="sa-ex">
              <small>예시 조건 · OO브랜드 신규 고객 모집</small>
              {CONDS_BY[x.key].map((c) => <p key={c.k}><i>{c.k}</i>{c.v}</p>)}
            </div>
          </div>
        )
      })}
    </div>
  )
}
