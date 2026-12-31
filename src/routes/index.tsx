import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import { FallingPetals } from '@/components/falling-petals'
import { Button } from '@/components/ui/button'
import { content } from '@/content'

export const Route = createFileRoute('/')({
  component: Home,
})

const roseUrl = (width: number) =>
  `/.netlify/images?url=/img/rose.png&w=${width}&fm=webp`

function Home() {
  const [saidYes, setSaidYes] = useState(false)
  const [noStep, setNoStep] = useState(0)
  const answerRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (saidYes) answerRef.current?.focus({ preventScroll: true })
  }, [saidYes])

  function handleNo() {
    if (noStep === content.noSteps.length - 1) setSaidYes(true)
    else setNoStep(noStep + 1)
  }

  function reset() {
    setSaidYes(false)
    setNoStep(0)
  }

  return (
    <main className="mx-auto grid min-h-svh max-w-content content-center items-center gap-4 overflow-x-clip px-6 py-6 md:grid-cols-[2fr_3fr] md:gap-12">
      {saidYes && <FallingPetals />}

      <img
        src={roseUrl(640)}
        srcSet={`${roseUrl(320)} 320w, ${roseUrl(640)} 640w`}
        sizes="(min-width: 768px) 40vw, 200px"
        alt="A red rose with a red ribbon tied around its stem"
        className="rose mx-auto h-[30svh] w-auto object-contain md:h-[82svh]"
      />

      <div className="text-center md:text-left">
        <h1 className="font-display text-5xl leading-none sm:text-7xl lg:text-8xl">
          {content.greeting}
          <span className="block text-primary">{content.name}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-pretty md:mx-0 md:mt-8 md:text-xl">
          {content.wish}
        </p>

        <div className="mt-6 min-h-40 md:mt-12">
          {saidYes ? (
            <div className="answer">
              <h2
                ref={answerRef}
                tabIndex={-1}
                className="font-display text-5xl text-primary outline-none"
              >
                {content.answerTitle}
              </h2>
              <p className="mt-2 text-lg">{content.answerText}</p>
              <Button
                variant="link"
                className="mt-2 h-11 px-0 text-base underline"
                onClick={reset}
              >
                {content.askAgain}
              </Button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-extrabold md:text-3xl">
                {content.question}
              </h2>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-6 md:justify-start">
                <Button
                  className="h-14 origin-center rounded-full px-10 text-xl font-bold active:scale-95 motion-reduce:transition-none md:origin-left"
                  style={{ scale: 1 + noStep * 0.05 }}
                  onClick={() => setSaidYes(true)}
                >
                  {content.yes}
                </Button>
                <Button
                  variant="outline"
                  className="h-14 rounded-full border-2 border-primary px-8 text-lg font-bold text-primary shadow-none hover:text-primary active:scale-95 motion-reduce:transition-none"
                  onClick={handleNo}
                >
                  <span aria-live="polite">{content.noSteps[noStep]}</span>
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
