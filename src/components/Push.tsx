import { PUSH_CASES, PUSH_MAU, PUSH_MOMENTS } from '../data'
import { Counter, PRINT, Reveal, SectionHead, useInView } from './ui'

const MAX_MAU = Math.max(...PUSH_MAU.map(([, v]) => v))
const MAX_MOMENT = 12

export function AppPush() {
  const [mauRef, mauIn] = useInView<HTMLDivElement>()
  const [momRef, momIn] = useInView<HTMLDivElement>()

  const head = (
    <SectionHead
      eyebrow="03 · App Push"
      title={<>카드·페이 앱 이용자 2,900만 명 중,<br /><em>반응할 고객에게, 반응할 순간에</em></>}
      lead={'카드·결제·리워드 앱의 알림으로 광고를 보냅니다. 고객이 휴대폰을 보는 순간, 화면 맨 위에 바로 뜹니다.'}
    />
  )

  /* 매체 네트워크 */
  const net = (
    <div className="pnet">
      <div className="pnet-total" ref={mauRef}>
        <small>매체 앱 월 이용자 합계</small>
        <b><Counter to={2900} run={mauIn} />만+</b>
        <p>여러 앱에 한 번에 보내도 계약은 한 번, 리포트도 한 장이면 끝납니다.</p>
      </div>
      <div className="pnet-bars">
        {PUSH_MAU.map(([name, v], i) => (
          <div key={name} className="pb">
            <span>{name}</span>
            <div className="pt"><i style={{ width: mauIn ? `${(v / MAX_MAU) * 100}%` : 0, transitionDelay: `${i * 80}ms` }} /></div>
            <b>{v}만</b>
          </div>
        ))}
        <p className="note">월 이용자 수: 각 사 공표치 · 리워드 앱은 매체 제공 수치</p>
      </div>
    </div>
  )

  /* 노출 방식 두 가지 */
  const modes = (
    <div className="pmode">
      <Reveal className="pm pm-rt">
        <span className="pill">① 지금 이 순간 보내기</span>
        <h4>고객이 관심을 보인 바로 그 순간</h4>
        <p>경쟁 앱에 들어가거나, 장바구니에 담거나, 관련 앱을 설치한 직후에도 상황에 딱 맞는 알림을 바로 보낼 수 있습니다.</p>
        <div className="fit">이럴 때 좋아요 · 상담 신청 받기, 구매 늘리기, 경쟁사 고객 데려오기</div>
      </Reveal>
      <Reveal delay={1} className="pm pm-seg">
        <span className="pill">② 조건 맞춤 보내기</span>
        <h4>고객이 폰을 보는 순간</h4>
        <p>카드 결제 알림을 확인하고 앱을 닫는 순간, 조건에 맞는 고객에게 알림을 맨 위에 띄울 수 있습니다.</p>
        <div className="fit">이럴 때 좋아요 · 앱 설치, 신규 가입, 첫 구매</div>
      </Reveal>
    </div>
  )

  /* 보내는 순간에 따라 달라지는 반응 */
  const moments = (
    <div className="pmom" ref={momRef}>
      <div className="pmom-head">
        <h4>같은 고객도 <em>보내는 순간</em>에 따라 반응이 2~3배 달라집니다</h4>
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
      <p className="note">수치는 반응률(클릭률) 기준, 실제로 보낸 사례입니다.</p>
    </div>
  )

  /* 성과 사례 */
  const cases = (
    <div className="pcase">
      {PUSH_CASES.map((c, i) => (
        <Reveal key={c.tag} delay={i} className="pc">
          <span className="tag">{c.tag}</span>
          <b>{c.value}</b>
          <p>{c.desc}</p>
        </Reveal>
      ))}
    </div>
  )

  const foot = <p className="note">광고 받기에 동의한 기기에만 발송합니다. 결과는 목표·고객 조건·메시지 내용에 따라 달라질 수 있습니다.</p>

  /* PDF: 한 쪽에 다 넣으면 글씨가 너무 작아져 두 쪽으로 나눈다 (매체·보내는 방식 | 순간별 반응·성과) */
  if (PRINT) {
    return (
      <>
        <section className="sec push-sec push-a" id="push">
          <div className="wrap">{head}{net}{modes}</div>
        </section>
        <section className="sec push-sec push-b">
          <div className="wrap">
            <SectionHead
              eyebrow="03 · App Push · 성과"
              title={<>같은 고객도 <em>보내는 순간</em>에 따라<br /><span className="ln">반응이 2~3배 달라집니다</span></>}
            />
            {moments}{cases}{foot}
          </div>
        </section>
      </>
    )
  }

  return (
    <section className="sec push-sec" id="push">
      <div className="wrap">
        {head}{net}{modes}{moments}{cases}{foot}
      </div>
    </section>
  )
}
