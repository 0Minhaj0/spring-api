import { useCallback, useEffect, useRef, useState } from 'react'

const hoverDialogues = [
  'Your HIV is Aladeen!',
  'Pointy is scary.',
  'Why did I do that?',
  "Indulge me. For one second, pretend that I'm an idiot.",
]

export default function AllisonBurgus() {
  const [introStage, setIntroStage] = useState(null)
  const [hoverDialogue, setHoverDialogue] = useState('')
  const timersRef = useRef([])
  const dialogueIndexRef = useRef(0)

  const clearAutomaticTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
    timersRef.current = []
  }, [])

  const startIntroductionCycle = useCallback(() => {
    clearAutomaticTimers()
    setIntroStage(null)

    const introductionTimer = window.setTimeout(() => {
      setIntroStage('first-line')
      const secondLineTimer = window.setTimeout(() => {
        setIntroStage('both-lines')
        const hideTimer = window.setTimeout(() => {
          setIntroStage(null)
          startIntroductionCycle()
        }, 10000)
        timersRef.current.push(hideTimer)
      }, 10000)
      timersRef.current.push(secondLineTimer)
    }, 15000)
    timersRef.current.push(introductionTimer)
  }, [clearAutomaticTimers])

  useEffect(() => {
    startIntroductionCycle()
    return clearAutomaticTimers
  }, [clearAutomaticTimers, startIntroductionCycle])

  function handleMouseEnter() {
    clearAutomaticTimers()
    setIntroStage(null)
    setHoverDialogue(hoverDialogues[dialogueIndexRef.current])
    dialogueIndexRef.current = (dialogueIndexRef.current + 1) % hoverDialogues.length
  }

  function handleMouseLeave() {
    setHoverDialogue('')
    startIntroductionCycle()
  }

  const isVisible = Boolean(hoverDialogue || introStage)

  return (
    <div className="allison-region" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {isVisible && (
        <div className="allison-speech" role="status" aria-live="polite">
          {hoverDialogue ? <p>{hoverDialogue}</p> : <><p>My name is Allison Burgus.</p>{introStage === 'both-lines' && <p>Actually, it&apos;s my made-up name 😁</p>}</>}
        </div>
      )}
      <img className="allison-mascot" src="/images/allison-burgus.png" alt="Allison Burgus" draggable="false" />
    </div>
  )
}
