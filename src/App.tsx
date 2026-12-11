import { useEffect } from 'react'
import { PRINT } from './components/ui'
import { Hero, Nav, PartnerStrip } from './components/Top'
import { About, Media, Skt, Why } from './components/Service'
import { AppPush } from './components/Push'
import { Cases } from './components/Proof'
import { Report } from './components/Report'
import { Addon, Api, Contact } from './components/Offer'

/** PDF(?print): 슬라이드 한 장(1350px)에 내용이 꽉 차 보이도록 쪽마다 배율(--fit)을 자동으로 정한다 */
const TITLE_TOP = 205

function fitSlides() {
  const boxes = document.querySelectorAll<HTMLElement>('.hero > .wrap, .sec > .wrap, .contact > .wrap')
  boxes.forEach((w) => {
    const slide = w.parentElement as HTMLElement
    // 본문 쪽은 위 여백(padding-top)을 빼고 아래 60px을 남긴다
    const avail = slide.classList.contains('hero') ? slide.clientHeight - 60
      : slide.classList.contains('sec') ? slide.clientHeight - parseFloat(getComputedStyle(slide).paddingTop) - 60
      : slide.clientHeight - 168
    let pick = 0.5
    w.style.marginTop = '0px'
    for (let z = 1.9; z >= 0.5; z -= 0.01) {
      w.style.zoom = String(z)
      w.style.setProperty('--z', String(z))
      w.style.width = `${Math.min(2400, 2250 / z)}px`
      if (w.getBoundingClientRect().height <= avail) { pick = z; break }
    }
    w.style.zoom = String(pick)
    w.style.setProperty('--z', String(pick))
    // 본문 쪽: 제목(.h2) 윗변을 모든 쪽에서 같은 높이(TITLE_TOP)에 맞춘다. zoom이 걸린 상자의 margin은 배율만큼 커지므로 나눠 준다
    if (slide.classList.contains('sec')) {
      w.style.marginTop = '0px'
      const h = w.querySelector<HTMLElement>('.h2')
      if (h) {
        const d = TITLE_TOP - (h.getBoundingClientRect().top - slide.getBoundingClientRect().top)
        w.style.marginTop = `${d / pick}px`
      }
    }
    w.style.width = `${Math.min(2400, 2250 / pick)}px`
  })
  document.body.dataset.fit = 'done'
}

export default function App() {
  useEffect(() => {
    if (!PRINT) return
    const run = () => fitSlides()
    const t = [0, 600, 2000, 5000].map((ms) => window.setTimeout(run, ms))
    window.addEventListener('load', run)
    return () => { t.forEach(clearTimeout); window.removeEventListener('load', run) }
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PartnerStrip />
        <Why />
        <About />
        <Media />
        <Skt />
        <AppPush />
        <Report />
        <Cases />
        <Api />
        <Addon />
      </main>
      <Contact />
    </>
  )
}
