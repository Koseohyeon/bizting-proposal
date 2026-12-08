import { useState } from 'react'
import { CONTACT, CASES, INDUSTRIES, type CaseItem, type Industry } from '../data'
import { PRINT, Reveal, SectionHead, useInView } from './ui'

/** 성과 막대 한 줄. pct 는 막대 길이(0~100) */
function Rate({ label, value, pct, run, pending, alt }: { label: string; value: number; pct: number; run: boolean; pending?: boolean; alt?: boolean }) {
  return (
    <div className="r">
      <span>{label}</span>
      <div className="t"><div className={`f${alt ? ' alt' : ''}`} style={{ width: run ? `${pct}%` : 0 }} /></div>
      <b>{pending ? '--%' : `${value}%`}</b>
    </div>
  )
}

function CaseCard({ c }: { c: CaseItem }) {
  const [ref, inView] = useInView<HTMLElement>(0.15)
  return (
    <article ref={ref} className={`case rv${inView ? ' in' : ''}`}>
      <div className="pf">
        <div className="vp"><img src={c.image} alt={`${c.tag} 발송 메시지`} /></div>
        <span className="hint">↕ 마우스를 올려 전체 보기</span>
      </div>
      <div>
        <div className="ind">
          <span className="tag">{c.tag}</span>
          <span className="tag">{c.channel}</span>
        </div>
        <h3>{c.title}</h3>
        <div className="meta2">{c.meta}</div>

        <div className={`split${c.split.length === 1 ? ' one' : ''}`}>
          {c.split.map((x) => (
            <div key={x.title} className="s">
              <h6>{x.title}</h6>
              <div className="bars">
                <Rate label="읽음률" value={x.read} pct={x.read} run={inView} pending={c.pending} />
                <Rate label="반응률" value={x.react} pct={x.react} run={inView} pending={c.pending} alt />
              </div>
            </div>
          ))}
        </div>
        {c.conds && (
          <dl className="conds">
            <dt>타겟 조건</dt>
            {c.conds.map(([k, v]) => <dd key={k}><b>{k}</b><span>{v}</span></dd>)}
          </dl>
        )}
        {/* CHALLENGE · BIZTING · RESULT 카드는 숨김 (읽음률·반응률만 표시). 데이터는 data.ts에 그대로 둠
        <div className="story">
          <div><h6>CHALLENGE</h6><p>{c.story.challenge}</p></div>
          <div><h6>BIZTING</h6><p>{c.story.bizting}</p></div>
          <div><h6>RESULT</h6><p>{c.story.result}</p></div>
        </div>
        */}
      </div>
    </article>
  )
}

const match = (k: Industry | 'all') => (x: { industry: Industry }) => k === 'all' || x.industry === k
const counts = Object.fromEntries(
  INDUSTRIES.map(({ key }) => [key, CASES.filter(match(key)).length]),
) as Record<Industry | 'all', number>

/** 처음에 보여 줄 사례 수, 더보기 한 번에 늘어나는 수 */
const PAGE = 2
/** PDF에 싣는 사례: data.ts에서 print 값이 있는 것만, 그 순서대로 */
const PRINT_LIST = CASES.filter((c) => c.print).sort((a, b) => (a.print ?? 0) - (b.print ?? 0))

export function Cases() {
  const [filter, setFilter] = useState<Industry | 'all'>('all')
  const [shown, setShown] = useState(PAGE)
  const list = CASES.filter(match(filter))
  // PDF(인쇄)에는 고른 대표 사례 3개만 한 쪽에 싣는다
  const visible = PRINT ? PRINT_LIST : list.slice(0, shown)
  const rest = list.length - visible.length

  return (
    <section className="sec tint" id="cases">
      <div className="wrap">
        <SectionHead
          eyebrow="06 · References"
          title={<>업종을 가리지 않고<br /><em>결과로 증명</em>했습니다</>}
          lead={'다양한 업종의 광고주가 비즈팅으로 고객을 찾고 있습니다.\n아래는 업종별 대표 사례 일부입니다.'}
        />

        <Reveal className="filters">
          {INDUSTRIES.map((ind) => (
            <button key={ind.key} className={filter === ind.key ? 'on' : ''} onClick={() => { setFilter(ind.key); setShown(PAGE) }}>
              {ind.label}{counts[ind.key] > 0 && <sup>{counts[ind.key]}</sup>}
            </button>
          ))}
        </Reveal>

        <div className="cases">
          {visible.map((c) => <CaseCard key={c.title} c={c} />)}
          {list.length === 0 && (
            <div className="ph"><b>이 업종 레퍼런스는 곧 추가됩니다</b>사례를 정리하고 있습니다.</div>
          )}
        </div>

        {rest > 0 && (
          <button className="more" onClick={() => setShown(shown + PAGE)}>
            레퍼런스 더보기
          </button>
        )}

        <Reveal className="more-cases">
          <div><b>이 밖에도 더 많은 업종별 사례가 있습니다</b><span>우리 업종과 비슷한 사례와 성과를 미팅에서 자세히 소개해 드립니다.</span></div>
          <a href={CONTACT.meetingMail} className="btn pri">업종별 사례 요청하기 →</a>
        </Reveal>

        <p className="note">
          *읽음률: 메시지를 열어본 비율<br />
          *반응률(클릭률): 메시지 본문 내 URL 혹은 버튼을 클릭한 비율
        </p>
      </div>
    </section>
  )
}
