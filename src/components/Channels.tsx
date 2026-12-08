import { BRANDS, CHANNELS, CHANNEL_WHY, LOGO, PUSH_SENDER, type Channel } from '../data'
import { Reveal, SectionHead } from './ui'

function ChannelPhone({ c }: { c: Channel }) {
  return (
    <div className={`chphone ch-${c.key}`}>
      <div className="chscr">
        <div className="chbar">
          <span className="back">‹</span>
          <span className="av" style={{ background: c.avatar.bg }}>
            {c.avatar.logo ? <img src={BRANDS[c.key].logo} alt="" /> : c.avatar.text}
          </span>
          <b className="nm">{c.sender}</b>
        </div>
        <div className="chmeta">[Web발신]</div>
        <div className="chmsg">
          <div className="chban" />
          <div className="chtx">
            <h5>{c.title}</h5>
            <p>{c.body}</p>
            <div className="chbt">{c.button}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PushPhone() {
  return (
    <div className="chphone">
      <div className="chscr lock">
        <div className="lk-time"><small>12월 8일 월요일</small><b>12:30</b></div>
        <div className="lk-noti">
          <img src={LOGO.paybook} alt="" />
          <div>
            <div className="lk-hd"><span>{PUSH_SENDER}</span><small>지금</small></div>
            <b>(광고) OO브랜드 첫 구매 혜택</b>
            <p>고객님만을 위한 20% 할인 쿠폰이 도착했어요</p>
          </div>
        </div>
        <div className="lk-noti dim">
          <img src={LOGO.paybook} alt="" />
          <div><div className="lk-hd"><span>{PUSH_SENDER}</span><small>3분 전</small></div><p>결제 알림 · 12,000원 승인</p></div>
        </div>
      </div>
    </div>
  )
}

export function Channels() {
  return (
    <section className="sec" id="channels">
      <div className="wrap">
        <SectionHead
          eyebrow="02 · Official Channel"
          title={<><em>각 제휴사의 공식 채널</em>로 도착합니다</>}
          lead={'제휴사의 공식 채널로 집행되어 보다 신뢰성 있는 광고 집행이 가능합니다.'}
        />

        <div className="chgrid">
          {CHANNELS.map((c, i) => (
            <Reveal key={c.key} delay={i + 1} className="chcol">
              <span className="chmedia">{BRANDS[c.key].name}</span>
              <ChannelPhone c={c} />
            </Reveal>
          ))}
          <Reveal delay={3} className="chcol">
            <span className="chmedia">앱푸시 · {PUSH_SENDER} 등 제휴 앱</span>
            <PushPhone />
          </Reveal>
        </div>

        <div className="chwhy">
          {CHANNEL_WHY.map((w, i) => (
            <Reveal key={w.title} delay={i}><b>{w.title}</b><p>{w.desc}</p></Reveal>
          ))}
        </div>
        <p className="note">메시지 화면은 이해를 돕기 위한 예시입니다. 실제 발신 표시와 형식은 매체 정책에 따라 다를 수 있습니다.</p>
      </div>
    </section>
  )
}
