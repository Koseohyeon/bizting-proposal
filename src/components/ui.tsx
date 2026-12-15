import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { BRANDS, type MediaKey } from '../data'
import pdfFile from '../assets/bizting-service-intro.pdf?url'

/** 주소 끝에 ?print 를 붙이면 애니메이션 없이 모든 요소를 최종 상태로 보여 준다 (PDF 저장용) */
export const PRINT = new URLSearchParams(window.location.search).has('print')

/** PDF 파일 이름(브라우저 'PDF로 저장' 기본 이름)과 문서 제목 */
export const PDF_TITLE = '비즈팅 서비스 소개서'

/** 사이트에서 내려받는 슬라이드 PDF (npm run pdf 가 src/assets 에도 복사한다) */
// src/assets 에서 import 하면 빌드 때 파일 이름에 내용 해시가 붙는다 → PDF를 고치면 주소가 바뀌어 사파리 등이 예전 PDF를 다시 쓰지 않는다
export const PDF_URL = pdfFile

/** 'PDF 다운로드': 미리 만든 PDF 파일을 바로 내려받는다.
 *  (예전 방식인 새 탭 + 자동 인쇄 창은 맥 Safari에서 막히거나 탭이 바로 닫혀 쓰지 않는다) */
export function downloadPdf() {
  const a = document.createElement('a')
  a.href = PDF_URL
  a.download = `${PDF_TITLE}.pdf`
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
}

/** 화면에 한 번 들어오면 true가 되는 훅 */
export function useInView<T extends Element>(threshold = 0.18) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(PRINT)
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect() }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [inView, threshold])
  return [ref, inView] as const
}

/** 0 → to 로 부드럽게 올라가는 숫자 */
export function Counter({ to, run, ms = 1600 }: { to: number; run: boolean; ms?: number }) {
  const [v, setV] = useState(PRINT ? to : 0)
  useEffect(() => {
    if (!run || PRINT) return
    let raf = 0
    let start: number | null = null
    const step = (t: number) => {
      start ??= t
      const p = Math.min((t - start) / ms, 1)
      setV(to * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [to, run, ms])
  return <>{Math.round(v).toLocaleString()}</>
}

interface RevealProps {
  as?: ElementType
  delay?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
  href?: string
}

/** 스크롤하면 아래에서 떠오르는 블록. delay 는 0~5 (넘으면 나머지) */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>()
  const d = delay % 6
  const cls = ['rv', d ? `d${d}` : '', inView ? 'in' : '', className].filter(Boolean).join(' ')
  return <Tag ref={ref} className={cls} {...rest}>{children}</Tag>
}

/** \n 자리에서 줄을 바꾼다. 모바일(560px 이하)에서는 줄바꿈을 풀어 자연스럽게 흐르게 한다 */
export function Lines({ text }: { text: string }) {
  const parts = text.split('\n')
  return <>{parts.map((t, i) => <span key={i} className="ln">{t}{i < parts.length - 1 && <> <br className="br" /></>}</span>)}</>
}

/** 섹션 머리말: 작은 제목 + 큰 제목 + 설명(문자열이면 \n 에서 줄바꿈) */
export function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <>
      <Reveal as="span" className="eyebrow">{eyebrow}</Reveal>
      <Reveal as="h2" delay={1} className="h2">{title}</Reveal>
      {lead && <Reveal as="p" delay={2} className="lead">{typeof lead === 'string' ? <Lines text={lead} /> : lead}</Reveal>}
    </>
  )
}

/** 매체 로고. 앱푸시는 글자 로고 */
export function MediaLogo({ k }: { k: MediaKey }) {
  return k === 'push' ? <span className="pushlogo">APP PUSH</span> : <img src={BRANDS[k].logo} alt={BRANDS[k].name} />
}

/** 문자 화면 위쪽의 발신 표시 줄: [Web발신] (광고) + 확인된 발송번호 */
export function MsgMeta() {
  return (
    <>
      <span>[Web발신] (광고)</span>
      <span className="verified">
        <svg viewBox="0 0 16 16" aria-hidden><path d="M8 1.2l5.6 2v4.3c0 3.3-2.3 5.7-5.6 7.3C4.7 13.2 2.4 10.8 2.4 7.5V3.2z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><path d="M5.5 8l1.8 1.8L10.7 6.4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        확인된 발송번호
      </span>
    </>
  )
}
