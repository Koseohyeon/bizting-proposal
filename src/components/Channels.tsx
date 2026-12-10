import { BRANDS, LOGO, PUSH_SENDER, type Channel } from '../data'
import { MsgMeta } from './ui'

export function ChannelPhone({ c }: { c: Channel }) {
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
        <div className="chmeta"><MsgMeta /></div>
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

export function PushPhone() {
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
