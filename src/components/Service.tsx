import type { CSSProperties } from 'react'
import { BRANDS, MEDIA, SKT_CARD, SKT_TARGETS, STRENGTHS, TARGETING, type Price } from '../data'
import { Counter, Lines, MediaLogo, Reveal, SectionHead, useInView } from './ui'
import { TargetSim } from './Sim'

export function Why() {
  return (
    <section className="sec why" id="why">
      <div className="wrap">
        <SectionHead
          eyebrow="Why Bizting"
          title={<>고객 DB가 없어도,<br /><em>원하는 고객</em>을 찾아 보냅니다</>}
          lead={'비즈팅은 매체사가 가진 데이터로 고객을 찾습니다.\n우리 고객 명단 없이도, 조건에 맞는 고객에게 바로 메시지를 보낼 수 있습니다.'}
        />
        <div className="why-str">
          {STRENGTHS.map((x, i) => (
            <Reveal key={x.t} delay={i} className="ws"><span>{String(i + 1).padStart(2, '0')}</span><b>{x.t}</b><p>{x.d}</p></Reveal>
          ))}
        </div>

        <Reveal className="why-tg">
          <div className="hd"><h3>이런 타겟팅이 가능합니다</h3></div>
          <div className="grid">
            {TARGETING.map((g) => (
              <div key={g.group} className="tg">
                <h4>{g.group}</h4>
                <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <div className="md">{g.media.map((m) => <span key={m}>{m}</span>)}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SectionHead
          eyebrow="01 · What is Bizting"
          title={<><em>조건만 고르면</em><br />매체 데이터가 고객을 찾습니다</>}
          lead={'우리 업체와 맞는 조건을 고르면 맞는 고객에게만 매체의 공식 채널로 메시지가 갑니다.'}
        />
        <Reveal delay={2}><TargetSim /></Reveal>
      </div>
    </section>
  )
}

function PriceBox({ min, lms, mms, count }: Price) {
  return (
    <div className="pricebox">
      <small className="vat">VAT 별도</small>
      <div className={count ? 'price3 two' : 'price3'}>
        <div><small>최소 발송</small><b>{min}</b></div>
        {count ? (
          <div><small>발송 건수</small><b>{count}</b></div>
        ) : (
          <>
            <div><small>LMS(텍스트)</small><b>{lms}</b></div>
            <div><small>MMS(이미지)</small><b>{mms}</b></div>
          </>
        )}
      </div>
    </div>
  )
}

export function Media() {
  return (
    <section className="sec tint" id="media">
      <div className="wrap">
        <SectionHead
          eyebrow="03 · Media & Price"
          title={<>목적에 맞는 <em>매체</em>와 <em>단가</em>를 한눈에</>}
          lead={'지금 근처에 있는 고객, 실제로 결제한 고객, 관심사가 맞는 고객, 앱을 쓰는 순간의 고객까지.\n매체마다 찾을 수 있는 고객이 다릅니다.'}
        />

        <div className="media">
          <Reveal as="a" href="#skt" className="mc mc-skt">
            <div className="skt-logo"><MediaLogo k="skt" /></div>
            <div>
              <span className="tag solid">추천 · {BRANDS.skt.type}</span>
              <h4>{SKT_CARD.title}</h4>
              <p>{SKT_CARD.desc}</p>
            </div>
            <PriceBox {...SKT_CARD.price} />
          </Reveal>

          {MEDIA.map((m, i) => {
            const brand = m.key === 'push' ? null : BRANDS[m.key]
            return (
              <Reveal key={m.key} delay={i} className={`mc ${m.key}`}>
                <div className="top"><MediaLogo k={m.key} /><span className="type">{brand?.type ?? '앱 광고'}</span></div>
                <h4>{m.title}</h4>
                <div className="num">{brand ? <>수신 동의 <b>{brand.members}</b></> : <b>{m.members}</b>}</div>
                <ul>{m.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="seg">{m.segments.map((x) => <span key={x}>{x}</span>)}</div>
                <PriceBox {...m.price} />
              </Reveal>
            )
          })}
        </div>
        <p className="note">단가는 모두 VAT 별도입니다. <strong>분양 광고는 SKT 최소 2만 건 이상, 대행 발송으로만 진행합니다.</strong> 앱푸시는 최소 집행 금액 50만 원부터입니다.</p>
      </div>
    </section>
  )
}

const STAY: [number, number, number][] = [[98, 84, 0], [170, 88, 0.7], [96, 158, 1.4], [184, 150, 2.1]]
const BLOCKS = [[14, 14, 70, 52], [96, 14, 92, 52], [214, 14, 56, 52], [14, 92, 70, 70], [214, 92, 56, 70], [14, 188, 70, 40], [96, 188, 92, 40], [214, 188, 56, 40]]
const ROADS = 'M0 78H280M0 174H280M90 0V230M202 0V230'

function MapRadar() {
  return (
    <div className="mapr" aria-hidden>
      <svg viewBox="0 0 280 230">
        <defs><clipPath id="mclip"><rect width="280" height="230" rx="22" /></clipPath></defs>
        <g clipPath="url(#mclip)">
          <rect width="280" height="230" fill="#eef3ff" />
          {BLOCKS.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="7" fill="#f7f9fd" />)}
          <path d={ROADS} stroke="#fff" strokeWidth="12" />
          <path d={ROADS} stroke="#dfe7f5" strokeWidth="1" strokeDasharray="5 6" />
          <circle className="zone-pulse" cx="140" cy="115" r="74" />
          <circle cx="140" cy="115" r="74" fill="rgba(93,135,255,.10)" />
          <circle className="zone" cx="140" cy="115" r="74" />
          <path d="M140 115H214" stroke="#9bb4ff" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="180" y="109" className="dist">500m</text>
          {[1, 2, 3].map((w) => <circle key={w} className={`walk w${w}`} r="5" />)}
          {STAY.map(([x, y, d], i) => (
            <g key={i} className="stay" style={{ '--d': `${d}s` } as CSSProperties}>
              <circle className="tm" cx={x} cy={y} r="10" />
              <circle className="pp" cx={x} cy={y} r="5.5" />
              <g className="mail" style={{ transformOrigin: `${x}px ${y - 18}px` }}>
                <rect x={x - 9} y={y - 25} width="18" height="13" rx="3" fill="#5d87ff" />
                <path d={`M${x - 6} ${y - 22}l6 4 6-4`} stroke="#fff" strokeWidth="1.4" fill="none" />
              </g>
            </g>
          ))}
          <g className="pin">
            <path d="M140 118c-7-9-11-14-11-20a11 11 0 1 1 22 0c0 6-4 11-11 20z" fill="#3f68e8" />
            <circle cx="140" cy="98" r="4.2" fill="#fff" />
          </g>
          <rect x="113" y="122" width="54" height="20" rx="10" fill="#fff" stroke="#d9e2fb" />
          <text x="140" y="136" className="pinl">OO매장</text>
        </g>
      </svg>
      <div className="mapr-lg">
        <span><i className="g" />지나가는 고객</span>
        <span><i className="b" />10분 이상 머문 고객 → 발송</span>
      </div>
    </div>
  )
}

export function Skt() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section className="sec skt" id="skt">
      <div className="wrap">
        <div className="head">
          <div>
            <Reveal className="badge"><MediaLogo k="skt" /><span className="rec">비즈팅 추천</span></Reveal>
            <Reveal as="h2" delay={1} className="h2">단말기 특성의 압도적인 타겟팅,<br /><em>SKT 타겟팅</em></Reveal>
            <Reveal as="p" delay={2} className="lead"><Lines text={'단말기 데이터 특성을 살려 실시간 위치, 웹·앱 접속 이력, 통화 이력,\n오프라인 방문 이력, 관심사 등 세밀한 타겟팅이 가능합니다.'} /></Reveal>
          </div>
          <div className="big1700" ref={ref}><Counter to={1700} run={inView} />만+<small>SKT 마케팅 수신 동의 고객</small></div>
        </div>

        <div className="tgrid">
          <Reveal className="tile feat">
            <div>
              <div className="no">TARGET 01 · 가장 많이 쓰는 조건</div>
              <h4>실시간 체류 위치</h4>
              <p>특정 장소 반경 안에 정해진 시간 이상 머문 고객에게 바로 메시지를 보냅니다. 매장·행사장·경쟁사 주변을 지나는 고객을 놓치지 마세요.</p>
              <div className="ex">예) 영등포역 반경 500m · 10분 이상 체류 · 20~40대</div>
            </div>
            <MapRadar />
          </Reveal>
          {SKT_TARGETS.map((t, i) => (
            <Reveal key={t.no} delay={(i % 3) + 1} className="tile">
              <div className="no">TARGET {t.no}</div>
              <h4>{t.title}</h4>
              <p>{t.desc}</p>
              <div className="ex">예) {t.ex}</div>
            </Reveal>
          ))}
          <Reveal delay={1} className="tile tile-base">
            <div className="no">+ 기본 조건</div>
            <h4>성별 · 연령</h4>
            <p>모든 조건에 성별·연령을 함께 걸 수 있습니다.</p>
            <div className="ex">예) 여성 · 25~44세</div>
          </Reveal>
        </div>
        <Reveal as="a" href="#report" className="skt-next">
          <span className="ic" aria-hidden>↓</span>
          <span><b>발송 후에는 실시간 리포트까지</b>읽음·반응부터 연령·성비, 지역 통계까지 바로 확인할 수 있습니다.</span>
        </Reveal>
      </div>
    </section>
  )
}
