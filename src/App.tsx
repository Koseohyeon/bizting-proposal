import { Hero, Nav, PartnerStrip } from './components/Top'
import { About, Media, Skt, Why } from './components/Service'
import { AppPush } from './components/Push'
import { Cases } from './components/Proof'
import { Report } from './components/Report'
import { Addon, Api, Contact } from './components/Offer'

export default function App() {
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
