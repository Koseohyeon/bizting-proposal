import { Fragment } from 'react'
import { CONTACT, LOGO } from '../data'
import { downloadPdf, Lines, Reveal, SectionHead } from './ui'

export function Api() {
  const arch = [
    { title: '서비스 이용자', desc: '우리 서비스 화면에서\n고객 조건·예산 선택' },
    { title: '우리 서비스 · 시스템', desc: '화면 · 결제 · 고객 관리\n비즈팅 기능을 그대로 연결' },
    { title: '비즈팅 API', desc: '광고 발송 · 승인 연결\n발송·읽음·클릭 결과', core: true },
    { title: '광고 동의한 SKT 고객', desc: '원하는 고객에게 도착' },
  ]
  const outcome = [
    { t: '승인은 빠르게, 입력은 간단하게', d: '미리 승인받은 문구를 활용하여 승인 기간을 단축하고,\n바뀌는 내용(이름·혜택 등)만 입력하여\n간편하게 설정하고 집행할 수 있습니다.' },
    { t: '우리 매장 근처 고객에게 바로', d: '매장 위치만 있다면 반경⁠·⁠머문 시간⁠·⁠성별⁠·⁠연령을 정해 근처에 있는 고객에게 실시간으로 보낼 수 있습니다.' },
    { t: '예산에 맞춰 부담 없이', d: '금액이나 건수를 정해 한 번만 보내거나, 소액으로 정기적으로 보낼 수 있습니다.' },
    { t: '우리 서비스의 새로운 강점', d: '이용 고객에게 광고 기능을 제공해 서비스 가치를 높이고, 새로운 수익을 만들 수 있습니다.' },
  ]
  return (
    <section className="sec" id="api">
      <div className="wrap">
        <SectionHead eyebrow="06 · How to Use" title={<>우리에게 맞는 <em>이용 방법</em>을 선택하세요</>} />
        <div className="api">
          <Reveal className="mode"><h4>직접 발송</h4><p>비즈팅 사이트에서 고객 조건과 문구를 정하고, 포인트를 충전해 바로 보낼 수 있습니다.</p><div className="who">추천 · 소상공인, 매장, 마케터</div></Reveal>
          <Reveal delay={1} className="mode"><h4>대행 발송</h4><p>고객 조건 설정부터 문구, 승인, 발송, 결과 리포트까지 비즈팅이 모두 맡아 드립니다.</p><div className="who">추천 · 분양, 대형 캠페인, 첫 집행</div></Reveal>
          <Reveal delay={2} className="mode hl"><span className="lb">협의 도입</span><h4>API 연동</h4><p>비즈팅 API(연결 기능)를 우리 서비스에 붙여, 고객에게 광고 기능을 직접 제공할 수 있습니다.</p><div className="who">추천 · 우리 서비스에 광고 기능을 더하고 싶은 기업</div></Reveal>
        </div>

        <h3 className="api-sub"><em>API 연동</em>으로 우리 서비스에 광고 기능을 더할 수 있습니다</h3>
        <Reveal className="arch">
          {arch.map((a, i) => (
            <Fragment key={a.title}>
              {i > 0 && <div className="pipe" />}
              <div className={`an${a.core ? ' core' : ''}`}><h5>{a.title}</h5><p><Lines text={a.desc} /></p></div>
            </Fragment>
          ))}
        </Reveal>

        <div className="outcome">
          {outcome.map((o, i) => <Reveal key={o.t} delay={i}><b>{o.t}</b><p><Lines text={o.d} /></p></Reveal>)}
        </div>
        <p className="note">도입 범위·사양·정산·최소 발송 기준은 협의로 정합니다.</p>
      </div>
    </section>
  )
}

export function Addon() {
  return (
    <section className="sec tint" id="addon">
      <div className="wrap">
        <SectionHead eyebrow="07 · Add-on" title={<>반응을 더 키우는 <em>추가 서비스</em></>} />
        <div className="addon">
          <Reveal className="ao np">
            <div className="ao-t">
              <span className="pill">추가 서비스 01</span>
              <h4>N-pass</h4>
              <p><Lines text={'문자 광고는 보통 누가 보고\n반응했는지 알기 어렵습니다.\nN-pass는 별도 추적 장치 없이도\n네이버 간편 로그인으로\n광고로 들어온 고객을 알려 줍니다.'} /></p>
              <p className="res"><Lines text={'광고로 들어온 고객이 누구인지 알고,\n고객 정보까지 직접 모을 수 있습니다.'} /></p>
            </div>
            <ol className="ao-flow" aria-hidden>
              <li><i>1</i>광고 메시지 속 링크 클릭</li>
              <li><i>2</i>네이버 간편 로그인</li>
              <li><i>3</i>광고로 들어온 고객 확인 · 정보 확보</li>
            </ol>
          </Reveal>
          <Reveal delay={1} className="ao wb">
            <div className="ao-t">
              <span className="pill">추가 서비스 02</span>
              <h4>웹페이지 제작</h4>
              <p><Lines text={'메시지를 누르면 열리는\n이벤트 안내 페이지를 함께 만들어 드립니다.\n홈페이지가 없어도 바로 시작할 수 있습니다.'} /></p>
              <ul><li>이벤트·할인 안내 페이지</li><li>고객마다 다른 바코드·쿠폰번호 넣기</li></ul>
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
          <Reveal delay={2} className="ao rg">
            <div className="ao-t">
              <span className="pill">추가 서비스 03</span>
              <h4>정기 발송</h4>
              <p><Lines text={'원하는 예산을 정해 두면,\n고객 맞춤 광고를 정기적으로 이어서 보냅니다.\n한 번으로 끝내지 않고 꾸준히 고객을 만날 수 있습니다.'} /></p>
              <ul><li>원하는 예산으로 부담 없이 시작</li><li>꾸준한 고객 만남</li></ul>
            </div>
            <ol className="ao-flow" aria-hidden>
              <li><i>1</i>원하는 예산 설정</li>
              <li><i>2</i>맞춤 광고 정기 발송</li>
              <li><i>3</i>결과 리포트 확인</li>
            </ol>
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
          <Reveal as="h2"><span className="ln">우리 브랜드의 다음 고객,</span><br /><span className="ln">비즈팅이 찾아 드립니다</span></Reveal>
          <Reveal as="p" delay={1}>도입 문의나 미팅 요청, 편하게 남겨 주세요.<br /><span className="ln">업종과 목표에 맞는 매체와 고객 조건을 함께 정해 드립니다.</span></Reveal>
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
