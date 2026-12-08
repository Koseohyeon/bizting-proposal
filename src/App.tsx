import { Hero, Nav, PartnerStrip } from './components/Top'
import { About, Media, Skt, Why } from './components/Service'
import { Channels } from './components/Channels'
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
        <Channels />
        <Media />
        <Skt />
        <Report />
        <AppPush />
        <Cases />
        <Api />
        <Addon />
      </main>
      <Contact />
    </>
  )
}
