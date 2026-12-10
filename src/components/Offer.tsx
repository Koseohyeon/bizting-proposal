import { Fragment } from 'react'
import { CONTACT, LOGO } from '../data'
import { downloadPdf, Reveal, SectionHead } from './ui'

export function Api() {
  const arch = [
    { title: '점주 · 본사', desc: '파트너 화면에서\n매장·타겟·예산 선택' },
    { title: '파트너 서비스', desc: '화면 · 결제 · 고객 관리\n매장 정보 + API 연동' },
    { title: '비즈팅 API', desc: '타겟 집행 · 검수 연계\n발송·읽음·클릭 결과', core: true },
    { title: 'SKT 수신 동의 고객', desc: '타겟 고객군에게 도달' },
  ]
  const outcome = [
    { t: '사전 승인 템플릿', d: '승인된 틀에 매장명·혜택만 넣으면 됩니다. 검수 약 1영업일 이내 (일반 개별 문구는 5영업일).' },
    { t: '매장 주변 실시간 체류', d: '등록된 매장 위치를 기준으로 반경·체류 시간·성별·연령을 정합니다.' },
    { t: '예산 기반 집행', d: '금액 또는 건수로, 한 번 또는 소액 정기로 집행합니다.' },
    { t: '파트너 신규 수익', d: '점주에게는 새 고객을, 파트너에게는 광고 부가 매출을 만듭니다.' },
  ]
  return (
    <section className="sec" id="api">
      <div className="wrap">
        <SectionHead eyebrow="06 · How to Use" title={<>우리에게 맞는 <em>이용 방법</em>을 선택하세요</>} />
        <div className="api">
          <Reveal className="mode"><h4>직접 발송</h4><p>비즈팅 사이트에서 타겟·문구를 정하고 포인트를 충전해 바로 보냅니다.</p><div className="who">추천 · 소상공인, 매장, 마케터</div></Reveal>
          <Reveal delay={1} className="mode"><h4>대행 발송</h4><p>타겟 설계부터 문구, 검수, 발송, 결과 리포트까지 비즈팅이 맡습니다.</p><div className="who">추천 · 분양, 대형 캠페인, 첫 집행</div></Reveal>
          <Reveal delay={2} className="mode hl"><span className="lb">파트너용</span><h4>API 연동</h4><p>파트너 플랫폼에 비즈팅 API를 연동하여 점주·고객사에게 서비스로 제공합니다.</p><div className="who">추천 · POS·예약 SaaS, 프랜차이즈 플랫폼, 소상공인 서비스 등 롱테일 플랫폼</div></Reveal>
        </div>

        <h3 className="api-sub"><em>API 연동</em>은 이렇게 동작합니다</h3>
        <Reveal className="arch">
          {arch.map((a, i) => (
            <Fragment key={a.title}>
              {i > 0 && <div className="pipe" />}
              <div className={`an${a.core ? ' core' : ''}`}><h5>{a.title}</h5><p>{a.desc}</p></div>
            </Fragment>
          ))}
        </Reveal>

        <div className="outcome">
          {outcome.map((o, i) => <Reveal key={o.t} delay={i}><b>{o.t}</b><p>{o.d}</p></Reveal>)}
        </div>
        <p className="note">API 사양, 정산·수익 배분, 최소 집행 기준은 양사가 협의해 정합니다.</p>
      </div>
    </section>
  )
}

export function Addon() {
  return (
    <section className="sec tint" id="addon">
      <div className="wrap">
        <SectionHead eyebrow="07 · Add-on" title={<>반응을 더 키우는 <em>부가 상품</em></>} />
        <div className="addon">
          <Reveal className="ao np">
            <div className="ao-t">
              <span className="pill">부가 상품 01</span>
              <h4>N-pass</h4>
              <p>네이버 간편 로그인으로 캠페인의 실 전환율을 확인합니다.</p>
              <p className="res">진행한 캠페인으로 전환된 고객 데이터를 확보할 수 있습니다.</p>
            </div>
            <ol className="ao-flow" aria-hidden>
              <li><i>1</i>광고 메시지 내 URL 클릭</li>
              <li><i>2</i>네이버 간편 로그인</li>
              <li><i>3</i>실 전환 고객 정보 확보</li>
            </ol>
          </Reveal>
          <Reveal delay={1} className="ao wb">
            <div className="ao-t">
              <span className="pill">부가 상품 02</span>
              <h4>웹페이지 제작</h4>
              <p>메시지를 누르면 열리는 이벤트·랜딩 페이지를 함께 만들어 드립니다. 홈페이지가 없어도 바로 시작할 수 있습니다.</p>
              <ul><li>이벤트·프로모션 랜딩</li><li>개별 바코드 혹은 쿠폰번호 삽입</li></ul>
            </div>
            <div className="lp" aria-hidden>
              <div className="lp-bar"><i /><i /><i /></div>
              <div className="lp-body">
                <small>EVENT</small>
                <b>이번 주말 한정<br />방문 혜택</b>
                <div className="lp-cp"><span>쿠폰번호</span><em>0000-0000-0000</em></div>
                <div className="lp-bt">쿠폰 받기</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="wrap">
          <div className="clogo">
            <span className="cic"><img src={LOGO.icon} alt="" /></span>
            <img className="cwm" src={LOGO.wordmarkWhite} alt="비즈팅" />
          </div>
          <Reveal as="h2">우리 브랜드의 다음 고객,<br />비즈팅이 찾아 드립니다</Reveal>
          <Reveal as="p" delay={1}>도입 문의나 미팅 요청, 편하게 남겨 주세요.<br />업종과 목표에 맞는 매체와 타겟 조건을 함께 설계해 드립니다.</Reveal>
          <Reveal delay={2} className="cbtns">
            <a href={CONTACT.form} target="_blank" rel="noopener noreferrer" className="btn pri">도입 문의 남기기 →</a>
            <a href={CONTACT.meetingMail} className="btn line">미팅 요청 메일 보내기</a>
            <button type="button" className="btn line" onClick={downloadPdf}>서비스 소개서 PDF ↓</button>
          </Reveal>
          <Reveal delay={3} className="cinfo">
            <a href={`mailto:${CONTACT.email}`}><small>이메일</small>{CONTACT.email}</a>
            <a href={`https://${CONTACT.web}`} target="_blank" rel="noopener noreferrer"><small>웹사이트</small>{CONTACT.web}</a>
          </Reveal>
        </div>
      </section>
      <footer>© BIZTALK Corp.</footer>
    </>
  )
}
