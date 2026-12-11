import { REPORT_ACCESS, REPORT_ITEMS, type ReportViz } from '../data'
import { Lines, Reveal, SectionHead } from './ui'

// 항목별 성격만 보여 주는 작은 장식 그래픽 (실제 수치 아님)
function Viz({ type }: { type: ReportViz }) {
  switch (type) {
    case 'meter':
      return <div className="rv-meter"><i style={{ width: '66%' }} /><i style={{ width: '38%' }} /></div>
    case 'bars':
      return <div className="rv-bars">{[45, 75, 100].map((h) => <i key={h} style={{ height: `${h}%` }} />)}</div>
    case 'rank':
      return <div className="rv-rank">{[100, 78, 60, 44].map((w) => <i key={w} style={{ width: `${w}%` }} />)}</div>
    case 'donut':
      return <div className="rv-donut" />
    case 'chips':
      return <div className="rv-chips"><span>연령</span><span>지역</span><span>발송 시각</span></div>
  }
}

export function Report() {
  return (
    <section className="sec report-sec" id="report">
      <div className="wrap">
        <SectionHead
          eyebrow="04 · Real-time Report"
          title={<>보내고 기다리지 마세요.<br /><span className="ln"><em>실시간으로</em> 확인하세요</span></>}
        />
        <div className="rp-intro">
          <Reveal as="p" delay={2} className="lead"><Lines text={'오늘 보낸 광고의 결과부터 연령·성별, 지역별 통계까지 한눈에 확인하세요!'} /></Reveal>
          <Reveal delay={2} className="excl">SKT 발송 전용 실시간 리포트</Reveal>
        </div>

        <Reveal className="rp-access">
          {REPORT_ACCESS.map((a) => <div key={a.t}><b>{a.t}</b><span>{a.d}</span></div>)}
        </Reveal>

        <div className="rp-items">
          {REPORT_ITEMS.map((it, i) => (
            <Reveal key={it.t} delay={i} className={`ri${it.viz === 'chips' ? ' hl' : ''}`}>
              <div className="ri-viz" aria-hidden><Viz type={it.viz} /></div>
              <span className="no">{String(i + 1).padStart(2, '0')}</span>
              <h4>{it.t}</h4>
              <p>{it.d}</p>
              <ul>{it.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </Reveal>
          ))}
        </div>
        <p className="note">지역·연령·성별 통계는 발송 후 96시간 동안 모입니다.</p>
      </div>
    </section>
  )
}
