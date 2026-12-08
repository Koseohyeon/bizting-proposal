import { PUSH_CASES, PUSH_MAU, PUSH_MOMENTS } from '../data'
import { Counter, Reveal, SectionHead, useInView } from './ui'

const MAX_MAU = Math.max(...PUSH_MAU.map(([, v]) => v))
const MAX_MOMENT = 12

export function AppPush() {
  const [mauRef, mauIn] = useInView<HTMLDivElement>()
  const [momRef, momIn] = useInView<HTMLDivElement>()

  return (
    <section className="sec push-sec" id="push">
      <div className="wrap">
        <SectionHead
          eyebrow="05 · App Push"
          title={<>카드·페이 앱 유저 2,900만 중,<br /><em>반응할 사람에게 반응할 순간에</em></>}
          lead={'카드·결제·리워드 앱의 푸시 알림으로 광고를 보냅니다.\n돈을 쓰고 확인하러 들어오는 앱이라,\n고객이 휴대폰을 보고 있는 순간 화면 맨 위에 뜹니다.'}
        />

        {/* 매체 네트워크 */}
        <div className="pnet">
          <div className="pnet-total" ref={mauRef}>
            <small>매체 앱 합산 MAU</small>
            <b><Counter to={2900} run={mauIn} />만+</b>
            <p>한 캠페인을 여러 앱에 걸쳐 한 번의 계약, 한 장의 리포트로 운영합니다.</p>
          </div>
          <div className="pnet-bars">
            {PUSH_MAU.map(([name, v], i) => (
              <div key={name} className="pb">
                <span>{name}</span>
                <div className="pt"><i style={{ width: mauIn ? `${(v / MAX_MAU) * 100}%` : 0, transitionDelay: `${i * 80}ms` }} /></div>
                <b>{v}만</b>
              </div>
            ))}
            <p className="note">MAU: 모바일인덱스 2025~26 · 각 사 공표치 · 리워드 앱은 매체 제공 수치</p>
          </div>
        </div>

        {/* 노출 방식 두 가지 */}
        <div className="pmode">
          <Reveal className="pm pm-rt">
            <span className="pill">① 실시간 타겟팅</span>
            <h4>매체 앱 밖에서 맥락이 생긴 순간</h4>
            <p>경쟁 앱에 들어가거나, 장바구니에 담거나, 관련 앱을 설치한 직후. 그 맥락에 맞춘 알림을 바로 보냅니다.</p>
            <div className="fit">맞는 목표 · DB 신청, 구매 전환, 갈아타기</div>
          </Reveal>
          <Reveal delay={1} className="pm pm-seg">
            <span className="pill">② 세그먼트 타겟팅</span>
            <h4>폰을 보고 있는 순간</h4>
            <p>카드 결제 알림 → 매체 앱 확인 → 앱을 닫는 순간, 조건에 맞는 고객에게 최상단 알림으로 보냅니다.</p>
            <div className="fit">맞는 목표 · 앱 설치, 신규 가입, 첫 구매</div>
          </Reveal>
        </div>

        {/* 보내는 순간에 따라 달라지는 반응 */}
        <div className="pmom" ref={momRef}>
          <div className="pmom-head">
            <h4>같은 사람도 <em>보내는 순간</em>에 따라 2~3배 다르게 반응합니다</h4>
            <div className="legend"><span><i className="lg-a" />그 순간 발송</span><span><i className="lg-b" />비교 시점</span></div>
          </div>
          <div className="pmom-grid">
            {PUSH_MOMENTS.map((m, i) => (
              <div key={m.label} className="mo">
                <small>{m.label}</small>
                <b>{m.value}%</b>
                <div className="mbars">
                  <div className="mb a"><i style={{ width: momIn ? `${(m.value / MAX_MOMENT) * 100}%` : 0, transitionDelay: `${i * 120}ms` }} /></div>
                  <div className="mb b"><i style={{ width: momIn ? `${(m.base / MAX_MOMENT) * 100}%` : 0, transitionDelay: `${i * 120 + 200}ms` }} /><em>{m.base}%</em></div>
                </div>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
          <p className="note">수치는 반응률(CTR) 기준 실제 집행 사례입니다.</p>
        </div>

        {/* 성과 사례 */}
        <div className="pcase">
          {PUSH_CASES.map((c, i) => (
            <Reveal key={c.tag} delay={i} className="pc">
              <span className="tag">{c.tag}</span>
              <b>{c.value}</b>
              <p>{c.desc}</p>
            </Reveal>
          ))}
        </div>

        <p className="note">고객사명은 블라인드 처리했습니다. 같은 기기·같은 캠페인은 1회만, 마케팅 수신 동의 기기에만 발송합니다. 성과는 캠페인 목표·타겟·소재에 따라 달라질 수 있습니다.</p>
      </div>
    </section>
  )
}
