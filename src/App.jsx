import { useEffect, useState } from 'react'
import Envelope from './components/Envelope'
import Welcome from './components/Welcome'
import TheDate from './components/TheDate'
import Invitation from './components/Invitation'
import Schedule from './components/Schedule'
import Countdown from './components/Countdown'
import Venue from './components/Venue'
// import DressCode from './components/DressCode'
import Closing from './components/Closing'
import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  return (
    <>
      {!opened && <Envelope onOpened={() => setOpened(true)} />}

      {/* Once the envelope opens, lock scroll until it fades out */}
      <div
        style={{
          opacity: opened ? 1 : 0,
          transition: 'opacity 0.9s ease',
          pointerEvents: opened ? 'auto' : 'none',
        }}
        aria-hidden={!opened}
      >
        <main>
          <Welcome />
          <TheDate />
          <Invitation />
          <Schedule />
          <Countdown />
          <Venue />
          {/* <DressCode /> */}
          <Closing />
        </main>
      </div>

      <MusicPlayer startSignal={opened} />
    </>
  )
}
