import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import './sections.css'
import { PDF_TITLE, PRINT } from './components/ui'

if (PRINT) {
  document.documentElement.classList.add('print')
  document.title = PDF_TITLE
  // 'PDF 다운로드' 버튼으로 열린 탭: 글꼴·이미지가 모두 뜬 뒤 인쇄(PDF로 저장) 창을 띄우고, 닫으면 탭도 닫는다
  if (new URLSearchParams(window.location.search).has('download')) {
    window.addEventListener('load', async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images, (img) => img.complete ? null : new Promise((r) => { img.onload = img.onerror = r })))
      setTimeout(() => {
        window.addEventListener('afterprint', () => window.close())
        window.print()
      }, 400)
    })
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
