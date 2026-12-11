// 제안서에 들어가는 내용은 모두 이 파일에서 고칩니다.
// 레퍼런스를 추가하려면 CASES 배열에 항목을 하나 넣고, 블라인드 처리한 캡처를 public/assets/에 두세요.

export const LOGO = {
  bizting: 'assets/bizting_logo.png',
  icon: 'favicon.png',
  wordmarkWhite: 'assets/bizting_wordmark_white.png',
  paybook: 'assets/app_paybook.png',
} as const

// ───────── 매체 (이름·로고·회원 수는 여기 한 곳에서만 고칩니다) ─────────
export type BrandKey = 'skt' | 'kb' | 'cj' | 'lp'
export type MediaKey = BrandKey | 'push'

export const BRANDS: Record<BrandKey, { name: string; short: string; logo: string; type: string; members: string }> = {
  skt: { name: 'SK텔레콤', short: 'SKT', type: '통신사', members: '1,700만+', logo: 'https://www.bizting.co.kr/static/media/SK_logo.856e7791a6c7534e663a.png' },
  kb: { name: 'KB국민카드', short: 'KB국민카드', type: '카드사', members: '1,400만+', logo: 'https://www.bizting.co.kr/static/media/KBcard_logo.278eb3b631c10c29a68e.png' },
  cj: { name: 'CJ ONE', short: 'CJ ONE', type: '포인트사', members: '1,400만+', logo: 'https://www.bizting.co.kr/static/media/CJone_logo.7c0934eff31c6b95f72a.png' },
  lp: { name: 'L.POINT', short: 'L.POINT', type: '포인트사', members: '1,100만+', logo: 'https://www.bizting.co.kr/static/media/Lpoint_logo.ddb243cc05773d3726dc.png' },
}
export const BRAND_KEYS = Object.keys(BRANDS) as BrandKey[]

export const NAV = [
  { id: 'top', label: '서비스 소개' },
  { id: 'why', label: '강점' },
  { id: 'media', label: '매체·단가' },
  { id: 'report', label: '리포트' },
  { id: 'cases', label: '실제 사례' },
  { id: 'api', label: '이용 방법' },
] as const

// ───────── 왜 비즈팅인가: 강점 · 가능한 타겟팅 ─────────
export const TARGETING: { group: string; items: string[]; media: string[] }[] = [
  { group: '위치', items: ['지금 우리 매장 근처에 있는 고객', '특정 장소에 다녀간 고객', '우리 동네에 살거나 근처로 출근하는 고객', '특정 위치에 체류하고 있는 고객'], media: ['SKT'] },
  { group: '통화 이력', items: ['관련 업종에 전화 문의한 적 있는 고객', '경쟁사에 통화한 이력이 있는 고객'], media: ['SKT'] },
  { group: '앱 · 웹 이용', items: ['특정 사이트 · 앱을 이용한 고객', '경쟁사 · 비슷한 업종 앱 이용자', '앱을 새로 설치한 고객'], media: ['SKT', '앱푸시'] },
  { group: '결제 · 구매', items: ['원하는 업종 · 매장에서 카드를 쓴 고객', '제휴 브랜드를 이용 · 구매한 고객', '백화점 등 쇼핑몰을 이용한 고객'], media: ['KB국민카드', 'CJ ONE', 'L.POINT'] },
  { group: '관심사 · 생활', items: ['골프 · 육아 · 반려견 등 취향이 맞는 고객', '이사 · 결혼 · 여행 등 생활 변화를 앞둔 고객'], media: ['SKT', 'L.POINT', '앱푸시'] },
]

export const STRENGTHS = [
  { t: '고객 명단 없이 바로 시작', d: '우리 고객 명단이 없어도 괜찮아요. 매체사 광고 수신 동의 고객에게 우리 브랜드를 손쉽게 알릴 수 있습니다.' },
  { t: '조건을 섞어 딱 맞는 고객만', d: '위치 · 행동 · 결제 · 관심사에 성별 · 연령까지 더해, 우리 상품을 좋아할 고객만 골라 보낼 수 있습니다.' },
  { t: '5개 매체 공식 채널로 믿고 발송', d: '통신사 · 카드사 · 포인트사 · 앱의 공식 채널로 도착해, 고객이 안심하고 열어봅니다.' },
]

/** 문자 매체는 LMS·MMS 단가, 앱푸시는 발송 건수(count)만 표시 */
export interface Price { min: string; lms?: string; mms?: string; count?: string; countLabel?: string }

export const SKT_CARD = {
  title: '휴대폰 이용 데이터로 딱 맞는 고객 찾기',
  desc: '6가지 조건을 자유롭게 섞어 원하는 고객을 정확히 찾을 수 있습니다. 조건별 설명은 아래 SKT 타겟팅에서 확인하세요.',
  price: { min: '1천 건', lms: '120원', mms: '140원' } as Price,
}

export interface MediaCard {
  key: Exclude<MediaKey, 'skt'>
  title: string
  members?: string
  points: string[]
  segments: string[]
  price: Price
}

export const MEDIA: MediaCard[] = [
  {
    key: 'kb', title: '카드 결제 고객에게 바로',
    points: ['원하는 업종 · 매장에서 카드를 쓴 고객에게 보낼 수 있어요', '자주 찾는 브랜드 · 상품, 관심 스토어까지 반영', '개인사업자 고객에게 기업 대상 광고도 가능', '백화점 등 쇼핑몰 이용 고객에게도 도달'],
    segments: ['#결제고객', '#개인사업자', '#백화점이용'], price: { min: '3만 건', lms: '100원', mms: '180원' },
  },
  {
    key: 'cj', title: '제휴 브랜드 이용 고객에게 바로',
    points: ['CJ ONE 제휴 브랜드를 이용한 고객에게 바로 도달', '관심사 · 소비 성향별로 고객군 선택', '구매 이력으로 취향까지 반영해 정확하게'],
    segments: ['#제휴브랜드', '#소비성향', '#구매이력'], price: { min: '5만 건', lms: '100원', mms: '150원' },
  },
  {
    key: 'lp', title: '취향이 맞는 고객에게 바로',
    points: ['생활 취향 · 관심사별로 원하는 고객군 선택', '소비 성향 · 구매 이력으로 더 정확하게'],
    segments: ['롯데 임직원', '반려견족', '의료친화족', '파인다이닝_한식', '…'], price: { min: '3만 건', lms: '90원', mms: '150원' },
  },
  {
    key: 'push', title: '앱을 쓰는 바로 그 순간에', members: '월 이용자 2,900만+',
    points: ['페이북 · 하나Pay · 캐시워크 등 생활 앱 알림으로 도착', '앱 설치 · 이용 행동에 맞춰 알맞은 순간에 발송', '이사 · 결혼 · 여행 등 생활 변화를 앞둔 고객도 선택'],
    segments: ['#앱이용순간', '#설치이력', '#생활변화'], price: { min: '1만 건', count: '140원', countLabel: '건당 단가' },
  },
]

export const SKT_TARGETS = [
  { no: '02', title: '웹 · 앱 이용 이력', desc: '특정 사이트 · 앱을 이용한 고객에게 바로 보낼 수 있어요. 경쟁사 앱 이용자, 관련 업종에 관심 있는 고객을 정확히 만나세요.', ex: '부동산 앱 · 전시 예매 사이트 이용자' },
  { no: '03', title: '장소 방문 이력', desc: '백화점 · 전시장 · 병원 등 특정 장소에 실제로 다녀간 고객에게 보낼 수 있어요.', ex: '3개월 내 미술관 · 박물관 방문자' },
  { no: '04', title: '전화 이력', desc: '관련 업종 대표번호로 전화한 적 있는 고객에게 보낼 수 있어요. 구매 의향이 높은 고객군입니다.', ex: '인테리어 · 이사 업체에 전화한 고객' },
  { no: '05', title: '관심사', desc: '골프 · 육아 · 문화 등 평소 관심사가 맞는 고객을 골라 보낼 수 있어요.', ex: '서울 거주 + 문화 · 예술 관심 고객' },
  { no: '06', title: '사는 동네 · 직장 주변', desc: '사는 지역과 직장 지역으로 동네 단위 고객에게 보낼 수 있어요. 지자체 · 동네 상권 홍보에 알맞습니다.', ex: '○○시 거주 만 19세 이상' },
]

// ───────── 레퍼런스 ─────────
export type Industry = 'health' | 'franchise' | 'survey' | 'estate' | 'medical' | 'exhibit' | 'drive' | 'beauty' | 'travel' | 'shop'

export const INDUSTRIES: { key: Industry | 'all'; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'health', label: '건강기능식품' },
  { key: 'franchise', label: '프랜차이즈' },
  { key: 'survey', label: '설문조사' },
  { key: 'estate', label: '분양' },
  { key: 'medical', label: '의료' },
  { key: 'beauty', label: '뷰티' },
  { key: 'exhibit', label: '전시' },
  { key: 'drive', label: '시승 모집' },
  { key: 'travel', label: '여행·앱' },
  { key: 'shop', label: '쇼핑·백화점' },
]

export interface SplitResult { title: string; read: number; react: number }

export interface CaseItem {
  industry: Industry
  tag: string
  channel: string
  title: string
  meta: string
  image: string
  split: SplitResult[]
  story: { challenge: string; bizting: string; result: string }
  pending?: boolean
  /** 상세 타겟 조건 [구분, 내용] */
  conds?: [string, string][]
  /** PDF에 싣는 순서 (값이 있는 사례만 PDF에 들어감) */
  print?: number
}

/** 성과는 있지만 발송일은 아직 정리 전인 사례 카드 (스토리 칸은 화면에 숨김) */
function resultCase(industry: Industry, tag: string, title: string, cta: string, image: string, challenge: string,
  channel: string, target: string, read: number, react: number,
  opts: { conds?: [string, string][]; print?: number } = {}): CaseItem {
  return {
    industry, tag, title, image, channel, ...opts,
    meta: `메시지 버튼 「${cta}」`,
    split: [{ title: target, read, react }],
    story: { challenge, bizting: target, result: `읽음률 ${read}% · 반응률 ${react}%` },
  }
}

export const CASES: CaseItem[] = [
  {
    industry: 'health', tag: '건강기능식품', channel: 'SKT · 지금 머무는 위치',
    title: '명절 선물 프로모션',
    meta: '발송 2026.08.27 ~ 08.30',
    image: 'assets/case_health.jpg',
    split: [
      { title: '터미널·역 주변에 지금 머무는 고객', read: 68.4, react: 3.25 },
    ],
    conds: [['지금 위치', '터미널·역 등 이동이 많은 장소 주변에 머무는 고객']],
    story: {
      challenge: '명절 대목, 선물을 고민하는 고객에게 할인·적립 혜택을 빠르게 알려야 했습니다.',
      bizting: '터미널·역 등 이동이 많은 장소 주변에 머문 고객을 실시간으로 골라 일정별로 나눠 보냈습니다.',
      result: '받은 고객 3명 중 2명 이상이 메시지를 읽었습니다.',
    },
  },
  {
    industry: 'survey', tag: '설문조사 · 지자체', channel: 'SKT · 사는 지역(추정) + 지금 머무는 위치',
    title: '시민 인식 설문조사',
    meta: '발송 2026.12.02 · 두 가지 고객군으로 나눠 발송',
    image: 'assets/case_survey.jpg',
    split: [
      { title: 'G시 거주 추정 고객', read: 60.9, react: 4.36 },
      { title: 'G시 반경 3km 안에 지금 머무는 고객', read: 61.2, react: 4.74 },
    ],
    conds: [['사는 지역(추정)', 'G시에 사는 것으로 추정되는 고객'], ['지금 위치', 'G시 반경 3km 안에 머무는 고객']],
    story: {
      challenge: '지역 주민만 대상으로 짧은 기간에 설문 응답을 모아야 했습니다.',
      bizting: '사는 지역(추정) 타겟과 실시간 체류 타겟을 함께 써서 주민과 지역 방문객을 모두 찾았습니다.',
      result: '두 타겟 모두 반응률 4%대로, 일반 메시지 반응률(약 1%)의 4배 이상입니다.',
    },
  },
  {
    industry: 'franchise', tag: '프랜차이즈', channel: 'SKT · 전화 이력',
    title: '프랜차이즈 가맹점 모집',
    meta: '메시지 링크 「창업 혜택 및 출점 가능 지역 확인하기」',
    image: 'assets/case_franchise.jpg',
    split: [
      { title: '경쟁 브랜드 가맹 문의 전화 이력', read: 57.26, react: 2.85 },
    ],
    conds: [['전화 이력', '경쟁 프랜차이즈 브랜드의 가맹 모집 번호로 통화한 고객']],
    print: 3,
    story: {
      challenge: '창업에 관심 있는 예비 점주를 찾아 가맹 상담으로 연결해야 했습니다.',
      bizting: '경쟁 프랜차이즈 브랜드의 가맹 모집 번호로 통화한 고객에게 보냈습니다.',
      result: '읽음률 57.26% · 반응률 2.85%',
    },
  },
  // ↓ resultCase: 성과 있음(발송일 정리 전)
  resultCase('estate', '분양', '아파트 단지 분양 · 모델하우스 방문예약', '방문예약하기', 'assets/ex_estate.jpg', '분양 단지를 알리고 모델하우스 방문 예약을 받아야 했습니다.',
    'SKT · 사는 지역(추정)', 'C시 거주 추정 고객', 68.84, 1.87,
    { conds: [['사는 지역(추정)', '분양 단지가 있는 C시에 사는 것으로 추정되는 고객']] }),
  resultCase('medical', '의료 · 안과/피부과', '신규 개원 첫 방문 웰컴 이벤트', '이벤트 자세히 보기 · 전화 문의', 'assets/ex_clinic.jpg', '신규 개원을 알리고 첫 방문 고객을 모아야 했습니다.',
    'SKT · 전화 이력', '경쟁 병원 전화 이력 고객', 61.98, 2.15,
    { conds: [['전화 이력', '경쟁 안과·피부과 병원 대표번호로 통화한 고객']] }),
  resultCase('medical', '의료 · 치과', '공휴일·야간 진료 혜택 안내', '홈페이지 바로 가기 · 전화 문의', 'assets/ex_dental.jpg', '공휴일·야간 진료를 알려 평일 낮에 오기 어려운 고객을 모아야 했습니다.',
    'SKT · 전화 이력', '경쟁 치과 병원 전화 이력 고객', 60.27, 2.47,
    { conds: [['전화 이력', '경쟁 치과 병원 대표번호로 통화한 고객']] }),
  resultCase('beauty', '뷰티 · 속눈썹', '첫 방문 1만 원 할인 이벤트', '방문 예약 링크', 'assets/ex_beauty.jpg', '첫 방문 할인으로 신규 고객 예약을 받아야 했습니다.',
    'SKT · 사는 지역(추정) + 성·연령', '매장 인근 거주 추정 30~50대 여성', 65.77, 6.99,
    { conds: [['성별 · 연령', '여성 · 30~50대'], ['사는 지역(추정)', '매장이 있는 시·군·동에 사는 것으로 추정되는 고객']] }),
  resultCase('exhibit', '전시', '무료 전시 관람 안내', '자세히 보기', 'assets/ex_exhibit.jpg', '무료 전시를 알려 관람객을 모아야 했습니다.',
    'SKT · 지금 머무는 위치', '전시장 1km 안에 10분 이상 머문 고객', 49.77, 7.17,
    { conds: [['지금 위치', '전시장 반경 1km 안에 10분 이상 머무는 고객']] }),
  resultCase('drive', '시승 모집 · 자동차', '전시장 시승 행사 참여 모집', '시승 신청', 'assets/ex_drive.jpg', '전시장 시승 행사에 참여할 고객을 모집해야 했습니다.',
    'SKT · 사는 지역(추정) + 연령 + 앱/웹 이용', '서울 거주 35~59세 · 수입차 브랜드 앱/웹 이용 고객', 57.70, 2.23,
    { conds: [['사는 지역(추정)', '서울'], ['연령', '35~59세'], ['앱/웹 이용', '벤츠·렉서스·아우디·BMW MINI 등 수입차 브랜드 앱·웹 이용 고객']] }),
  resultCase('travel', '여행 · 앱', '항공권 특가 비교 서비스 안내', '앱에서 가격 보기', 'assets/ex_travel.jpg', '항공권 가격 비교 앱을 알리고 앱 이용을 늘려야 했습니다.',
    'SKT · 성·연령 + 앱/웹 이용', '20~40세 · 타 여행 앱 방문 고객 (자사 이용자 제외)', 59.91, 5.41,
    { print: 1, conds: [['성별 · 연령', '20~40세 남녀'], ['앱/웹 이용', '스카이스캐너·트립닷컴 등 항공권·여행 앱을 이용한 고객'], ['제외', '자사 서비스에 이미 접속한 고객']] }),
  resultCase('shop', '쇼핑 · 백화점', '백화점 방문 유도 · 겨울 할인 이벤트', '채널 추가하기', 'assets/ex_cafe.jpg', '겨울 할인을 알려 백화점 방문을 늘려야 했습니다.',
    'SKT · 지금 머무는 위치', '백화점 500m 안에 10분 이상 머문 고객', 59.80, 10.08,
    { print: 2, conds: [['지금 위치', '백화점 인근 500m 안에 10분 이상 머무는 고객']] }),
]

// ───────── 실시간 리포트 ─────────
// 실시간 리포트 받는 방법과 제공 항목
export const REPORT_ACCESS = [
  { t: '알림톡으로 리포트가 바로 도착', d: '발송일마다 보기 링크와 6자리 인증번호를 보내 드려요' },
  { t: '10일 동안 언제든 확인', d: 'PC · 모바일 어디서나 볼 수 있어요' },
  { t: '보내는 즉시 결과 확인', d: '발송 직후부터 결과가 실시간으로 쌓여요' },
]

export type ReportViz = 'meter' | 'bars' | 'rank' | 'donut' | 'chips'
export const REPORT_ITEMS: { t: string; d: string; items: string[]; viz: ReportViz }[] = [
  { t: '실시간 통계', viz: 'meter', d: '발송 직후부터 지금까지의 결과를 한눈에 확인할 수 있어요.', items: ['목표 대비 발송 성공 건수', '읽음률 · 반응률'] },
  { t: '연령 · 성별 통계', viz: 'donut', d: '누가 받고 누가 반응했는지 바로 알 수 있어요.', items: ['연령별 · 성별 받은 고객 비율', '연령별 반응률'] },
  { t: '지역 통계', viz: 'rank', d: '어느 지역에서 반응이 좋았는지 한눈에 알 수 있어요.', items: ['사는 지역(시 · 도)별 반응률 순위', '지역별 발송 비율'] },
  // 아직 반영 전이라 숨김. 반영되면 주석을 풀면 됩니다.
  // { t: '다음 발송 제안', viz: 'chips', d: '이번 결과를 근거로 다음 발송 설정을 제안합니다.', items: ['같은 발송유형 평균과 비교', '반응 좋은 연령 · 지역 · 발송 시각', '추천 발송 설정'] },
]

// ───────── 연락처 ─────────
const EMAIL = 'tf@biztalk.co.kr'
export const CONTACT = {
  email: EMAIL,
  web: 'www.bizting.co.kr',
  form: 'https://docs.google.com/forms/d/e/1FAIpQLSdcAdaBzAywgQiqdqFieCBmV6T0PNBXVblNU-dAwTsOOGLeoQ/viewform',
  meetingMail: `mailto:${EMAIL}`,
}

// ───────── 매체별 공식 발신 채널 ─────────
export interface Channel {
  key: BrandKey
  sender: string
  avatar: { bg: string; text?: string; logo?: boolean }
  title: string
  body: string
  button: string
}

export const CHANNELS: Channel[] = [
  {
    key: 'skt', sender: 'SK텔레콤 제휴혜택알림', avatar: { bg: '#3617ce', text: 'T' },
    title: '(광고)[SKT] OO매장 방문 혜택 안내', body: '고객님, 안녕하세요.\n지금 계신 곳 가까이에 OO매장이 있어요.\n■ 전 품목 최대 30% 할인', button: '혜택 자세히 보기',
  },
  {
    key: 'kb', sender: 'KB국민카드', avatar: { bg: '#fff', logo: true },
    title: '(광고)[KB국민카드] OO브랜드 결제 혜택', body: '고객님께만 드리는 혜택이에요.\nOO브랜드에서 KB국민카드로 결제 시\n■ 5,000원 즉시 할인', button: '혜택 받기',
  },
  {
    key: 'cj', sender: 'CJ ONE', avatar: { bg: '#fff', logo: true },
    title: '(광고)[CJ ONE] OO브랜드 신규 오픈', body: '고객님, 안녕하세요.\n자주 찾으시는 브랜드 소식을 전해요.\n■ 오픈 기념 첫 구매 20% 할인', button: '자세히 보기',
  },
  {
    key: 'lp', sender: 'L.POINT', avatar: { bg: '#fff', logo: true },
    title: '(광고)[L.POINT] OO브랜드 회원 혜택', body: '고객님, 안녕하세요.\n관심 있으실 브랜드 혜택을 전해요.\n■ 첫 방문 시 L.POINT 2배 적립', button: '혜택 확인하기',
  },
]
export const PUSH_SENDER = '페이북'

// ───────── 앱푸시 ─────────
export const PUSH_MAU: [string, number][] = [
  ['페이북', 791], ['하나Pay', 473], ['IBK i-ONE Bank', 451], ['캐시워크', 450], ['디지로카', 437], ['OK캐쉬백', 250], ['마이비', 25], ['캐시모어', 12],
]

export const PUSH_MOMENTS = [
  { label: '관련 앱에 들어간 순간', value: 5.3, base: 2.0, desc: '숙박 · 경쟁 숙박 앱에 들어갔을 때 vs 일반 시점' },
  { label: '관련 앱을 설치한 직후', value: 7.7, base: 3.8, desc: '렌탈 · 이사 앱을 설치한 지 7일 이내 vs 31일 이상' },
  { label: '실제 이용하는 시간대', value: 10.7, base: 3.6, desc: '대리운전 · 야간 발송 vs 주간' },
  { label: '매체 앱을 닫는 순간', value: 11.1, base: 3.3, desc: '쇼핑 · 결제 앱을 닫을 때 vs 캠페인 평균' },
]

export const PUSH_CASES = [
  { tag: '간편결제 · 앱 설치', value: '클릭률 11.5%', desc: '앱이 없거나 한동안 안 쓴 고객에게 결제 앱을 닫는 순간 발송. 클릭한 고객 중 12.1%가 앱 설치로 이어졌어요' },
  { tag: '카드사 · 앱 설치', value: '5.4배', desc: '기존 자사 마케팅 클릭률 1%보다 최고 5.40%로 높았고, 받은 고객의 앱 설치율은 안 받은 고객의 2.6배' },
  { tag: '카드사 · 대리 서비스', value: '5.3배', desc: '대리 앱에 들어간 순간 + 밤 시간대 발송으로 자사 발송 클릭률 0.86% → 4.59%' },
]
