import { useEffect, useRef, useState } from 'react'
import { BRANDS, BRAND_KEYS, CONTACT, LOGO, NAV } from '../data'
import { downloadPdf, Lines, Reveal } from './ui'

const FORM_LINK = { href: CONTACT.form, target: '_blank', rel: 'noopener noreferrer' } as const

export function Nav() {
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)
  const [atContact, setAtContact] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const vh = window.innerHeight
      const h = document.documentElement.scrollHeight - vh
      setProgress(h > 0 ? (y / h) * 100 : 0)
      setSolid(y > vh * 0.7)
      let cur = ''
      for (const n of NAV) {
        const el = document.getElementById(n.id)
        if (el && el.getBoundingClientRect().top < vh * 0.4) cur = n.id
      }
      setActive(cur)
      const ct = document.getElementById('contact')
      setAtContact(!!ct && ct.getBoundingClientRect().top < vh * 0.9)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <div className="progress" style={{ width: `${progress}%` }} />
      <nav className={`nav${solid ? ' solid' : ''}`}>
        <div className="wrap">
          <a href="#top" className="logo"><img src={LOGO.bizting} alt="비즈팅" /></a>
          <ul>
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className={active === n.id ? 'on' : ''}>{n.label}</a></li>
            ))}
          </ul>
          <div className="nav-r">
            <button type="button" className="pdf" onClick={downloadPdf}>PDF 다운로드</button>
            <a {...FORM_LINK} className="cta">도입 문의</a>
          </div>
        </div>
      </nav>
      <div className={`fcta${solid && !atContact ? ' on' : ''}`}>
        <a {...FORM_LINK} className="btn pri">도입 문의 남기기 →</a>
        <a href={CONTACT.meetingMail} className="btn ghost">미팅 요청</a>
      </div>
    </>
  )
}

export function Hero() {
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layers = Array.from(stage.current?.querySelectorAll<HTMLElement>('[data-depth]') ?? [])
    const onMove = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight) return
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      for (const el of layers) {
        const d = Number(el.dataset.depth)
        el.style.translate = `${-x * d}px ${-y * d}px`
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <span className="eyebrow">BIZTING · 데이터 타겟 메시지 광고</span>
          <h1>고객 DB 없이도<br /><span className="hl">관심 있는 고객</span>에게<br />정확히 닿습니다</h1>
          <p className="sub"><Lines text={'비즈팅은 통신사·카드사·포인트사의 데이터로\n우리 브랜드에 관심 가질 만한 고객을 찾아,\n광고 수신에 동의한 고객에게만 메시지를 보내는\n타겟 광고 서비스입니다.'} /></p>
          <div className="btns">
            <a href="#about" className="btn pri">서비스 알아보기 →</a>
            <a href="#cases" className="btn ghost">업종별 레퍼런스</a>
          </div>
        </div>

        <div className="stage" ref={stage}>
          <div className="float chip c1" data-depth="18"><i /><div>강남역 반경 500m<small>지금 10분 이상 머문 고객</small></div></div>
          <div className="float chip c2" data-depth="26"><i /><div>쇼핑 앱 접속 이력<small>최근 30일 · 30~40대 여성</small></div></div>
          <div className="float phone" data-depth="10">
            <div className="scr">
              <div className="bar"><i>T</i><div>SK텔레콤 제휴혜택알림</div></div>
              <div className="meta">[Web발신]</div>
              <div className="msg">
                <div className="ban"><small>OO BRAND</small><b>이번 주말만<br />최대 30% 할인</b></div>
                <div className="tx">
                  <h5>(광고)[SKT] OO매장 방문 혜택 안내</h5>
                  고객님, 안녕하세요.<br />지금 계신 곳 가까이에 OO매장이 있어요.<br /><br />■ 혜택<br />① 전 품목 최대 30% 할인<br />② 문자 제시 시 음료 증정
                  <div className="bt">혜택 자세히 보기</div>
                </div>
              </div>
            </div>
          </div>
          <div className="float c3" data-depth="30">
            <h6>실시간 반응률</h6>
            <div className="big">4.7%<small>▲ 실시간</small></div>
            <div className="spark">
              {[40, 62, 50, 80, 68, 95].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
            </div>
          </div>
          <div className="float chip c4" data-depth="22"><i /><div>읽음률 68.4%<small>건강기능식품 · 실제 발송 결과</small></div></div>
        </div>
      </div>
    </section>
  )
}

export function PartnerStrip() {
  return (
    <div className="strip">
      <div className="wrap">
        <Reveal className="box">
          {BRAND_KEYS.map((k) => {
            const b = BRANDS[k]
            return (
              <div key={k} className={`it${k === 'skt' ? ' main' : ''}`}>
                {k === 'skt' && <span className="badge">추천</span>}
                <div className="lg"><img src={b.logo} alt={b.name} /></div>
                <b>{b.members}</b><small>{b.type} · 수신 동의 고객</small>
              </div>
            )
          })}
          <div className="it">
            <div className="lg"><span className="pushlg">APP<span>PUSH</span></span></div>
            <b>6개+ 앱</b><small>카드·결제·리워드 앱</small>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
