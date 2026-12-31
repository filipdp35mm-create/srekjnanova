import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Eye, EyeOff, Heart, LockKeyhole, Sparkles, Stars } from 'lucide-react'

import { FallingPetals } from '@/components/falling-petals'
import { Button } from '@/components/ui/button'
import { content } from '@/content'

export const Route = createFileRoute('/')({
  component: Home,
})

const roseUrl = (width: number) =>
  `/.netlify/images?url=/img/rose-night.png&w=${width}&fm=webp`

type Phase = 'intro' | 'answer' | 'handoff' | 'guess' | 'reveal' | 'finished'

function Home() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [round, setRound] = useState(0)
  const [answer, setAnswer] = useState<string | null>(null)
  const [guess, setGuess] = useState<string | null>(null)
  const [scores, setScores] = useState([0, 0])
  const [saidYes, setSaidYes] = useState(false)
  const [noStep, setNoStep] = useState(0)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const answerer = round % 2
  const guesser = 1 - answerer
  const question = content.game.questions[round]
  const correct = answer !== null && answer === guess

  useEffect(() => {
    if (phase === 'reveal' || phase === 'finished') {
      headingRef.current?.focus({ preventScroll: true })
    }
  }, [phase])

  function handleNo() {
    if (noStep === content.noSteps.length - 1) setSaidYes(true)
    else setNoStep((current) => current + 1)
  }

  function startGame() {
    setRound(0)
    setAnswer(null)
    setGuess(null)
    setScores([0, 0])
    setPhase('answer')
  }

  function lockAnswer() {
    if (!answer) return
    setPhase('handoff')
  }

  function revealGuess() {
    if (!guess) return
    if (guess === answer) {
      setScores((current) => {
        const next = [...current]
        next[guesser] += 1
        return next
      })
    }
    setPhase('reveal')
  }

  function nextRound() {
    if (round === content.game.questions.length - 1) {
      setPhase('finished')
      return
    }
    setRound((current) => current + 1)
    setAnswer(null)
    setGuess(null)
    setPhase('answer')
  }

  function resetToGift() {
    setPhase('intro')
    setSaidYes(false)
    setNoStep(0)
  }

  return (
    <main className="mystery-page relative mx-auto flex min-h-svh w-full max-w-none flex-col items-center justify-center overflow-hidden px-5 py-10 sm:px-8">
      {(phase === 'reveal' || phase === 'finished') && <FallingPetals />}
      <div className="mystery-grain" aria-hidden="true" />
      <header className="relative z-10 mb-8 flex items-center gap-3 text-center">
        <span className="h-px w-8 bg-rose-300/40" />
        <span className="eyebrow tracking-[0.28em]">{content.game.eyebrow}</span>
        <span className="h-px w-8 bg-rose-300/40" />
      </header>

      {phase === 'intro' && (
        <section className="relative z-10 grid w-full items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
          <div className="relative mx-auto w-full max-w-[250px] md:max-w-sm">
            <div className="rose-halo" />
            <img
              src={roseUrl(640)}
              srcSet={`${roseUrl(320)} 320w, ${roseUrl(640)} 640w`}
              sizes="(min-width: 768px) 30vw, 70vw"
              alt="A red rose with a ribbon"
              className="rose mystery-rose relative z-10 mx-auto max-h-[42svh] w-auto object-contain"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="eyebrow mb-4">{content.game.newYearSecret}</p>
            <h1 className="mystery-title text-6xl leading-[0.9] sm:text-7xl lg:text-8xl">
              {content.greeting}
              <span className="block text-rose-300">{content.name}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-rose-50/75 md:mx-0 md:text-lg">
              {content.wish}
            </p>
            <div className="mystery-panel mx-auto mt-8 max-w-lg p-5 text-center md:mx-0 md:p-6">
              <div className="mb-3 flex items-center justify-center gap-2 text-rose-200">
                <LockKeyhole size={16} />
                <span className="eyebrow">{content.game.oneQuestion}</span>
              </div>
              <h2 className="mystery-title text-4xl text-rose-100">{content.question}</h2>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button className="mystery-primary h-12 rounded-full px-8 text-base" onClick={() => setSaidYes(true)}>
                  {content.yes}
                  <Heart className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" className="mystery-secondary h-12 rounded-full px-7" onClick={handleNo}>
                  {content.noSteps[noStep]}
                </Button>
              </div>
              {saidYes && (
                <div className="answer mt-5 border-t border-rose-200/15 pt-5">
                  <h3 className="mystery-title text-4xl text-rose-200">{content.answerTitle}</h3>
                  <p className="mt-1 text-sm text-rose-50/70">{content.answerText}</p>
                  <Button className="mystery-primary mt-5 h-12 rounded-full px-7" onClick={startGame}>
                    {content.game.openGame} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {phase !== 'intro' && (
        <section className="relative z-10 w-full max-w-2xl">
          <div className="mb-6 flex items-center justify-between gap-4">
            <button className="mystery-back" onClick={resetToGift} aria-label={content.game.back}>
              <ArrowLeft size={16} /> <span>{content.game.back}</span>
            </button>
            <span className="eyebrow">{content.game.progress} · {phase === 'finished' ? content.game.complete : `${round + 1} / ${content.game.questions.length}`}</span>
          </div>
          <div className="mb-5 flex gap-2" aria-label={`Round ${round + 1} of ${content.game.questions.length}`}>
            {content.game.questions.map((item, index) => (
              <span key={item.category} className={`h-1.5 flex-1 rounded-full ${index <= round ? 'bg-rose-300' : 'bg-rose-100/10'}`} />
            ))}
          </div>

          {phase === 'answer' && question && (
            <div className="mystery-panel p-6 sm:p-9">
              <div className="mb-5 flex items-center gap-2 text-rose-200"><EyeOff size={17} /><span className="eyebrow">{question.category}</span></div>
              <p className="eyebrow mb-3 text-rose-100/55">{content.game.players[answerer]}, {content.game.yourTurn}</p>
              <h2 className="mystery-title text-4xl leading-tight sm:text-5xl">{question.prompt}</h2>
              <p className="mt-3 text-sm text-rose-50/60">{content.game.choosePrompt}</p>
              <div className="mt-7 grid gap-3">
                {question.choices.map((choice, index) => (
                  <button key={choice.id} onClick={() => setAnswer(choice.id)} className={`mystery-choice ${answer === choice.id ? 'is-selected' : ''}`}>
                    <span className="choice-number">0{index + 1}</span><span>{choice.label}</span>
                  </button>
                ))}
              </div>
              <Button disabled={!answer} className="mystery-primary mt-7 h-12 w-full rounded-full text-base" onClick={lockAnswer}>
                {content.game.lock} <LockKeyhole className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          {phase === 'handoff' && (
            <div className="mystery-panel flex min-h-[390px] flex-col items-center justify-center p-7 text-center sm:p-10">
              <div className="mystery-seal mb-7"><LockKeyhole size={28} /></div>
              <p className="eyebrow mb-3">{content.game.answerSealed}</p>
              <h2 className="mystery-title text-5xl">{content.game.passPhone}</h2>
              <p className="mt-4 max-w-sm text-rose-50/70">{content.game.players[guesser]}, {content.game.handoff}</p>
              <Button className="mystery-primary mt-8 h-12 rounded-full px-8" onClick={() => setPhase('guess')}>{content.game.ready} <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
          )}

          {phase === 'guess' && question && (
            <div className="mystery-panel p-6 sm:p-9">
              <div className="mb-5 flex items-center gap-2 text-rose-200"><Eye size={17} /><span className="eyebrow">{content.game.readMind}</span></div>
              <p className="eyebrow mb-3 text-rose-100/55">{content.game.players[guesser]}, WHAT DID {content.game.players[answerer].toUpperCase()} CHOOSE?</p>
              <h2 className="mystery-title text-4xl leading-tight sm:text-5xl">{question.prompt}</h2>
              <div className="mt-7 grid gap-3">
                {question.choices.map((choice, index) => (
                  <button key={choice.id} onClick={() => setGuess(choice.id)} className={`mystery-choice ${guess === choice.id ? 'is-selected' : ''}`}>
                    <span className="choice-number">0{index + 1}</span><span>{choice.label}</span>
                  </button>
                ))}
              </div>
              <Button disabled={!guess} className="mystery-primary mt-7 h-12 w-full rounded-full text-base" onClick={revealGuess}>{content.game.truth} <Sparkles className="ml-2 h-4 w-4" /></Button>
            </div>
          )}

          {phase === 'reveal' && question && (
            <div className="mystery-panel p-6 text-center sm:p-9">
              <div className="mystery-seal mx-auto mb-5"><Stars size={27} /></div>
              <p className="eyebrow mb-3">{content.game.truthOut}</p>
              <h2 ref={headingRef} tabIndex={-1} className="mystery-title text-5xl outline-none">{correct ? content.game.correctTitle : content.game.wrongTitle}</h2>
              <p className="mt-3 text-rose-50/70">{correct ? `${content.game.players[guesser]} ${content.game.correctMessage}` : content.game.wrongMessage}</p>
              <div className="mt-7 grid gap-3 text-left sm:grid-cols-2">
                <div className="reveal-card"><span className="eyebrow">{content.game.players[answerer]} {content.game.actual}</span><p className="mt-2 text-lg font-semibold">{question.choices.find((choice) => choice.id === answer)?.label}</p></div>
                <div className="reveal-card"><span className="eyebrow">{content.game.players[guesser]} {content.game.guessed}</span><p className="mt-2 text-lg font-semibold">{question.choices.find((choice) => choice.id === guess)?.label}</p></div>
              </div>
              <div className="mt-6 flex justify-center gap-8 text-sm text-rose-100/70">
                <span>{content.game.players[0]} <strong className="ml-1 text-rose-200">{scores[0]} pts</strong></span>
                <span>{content.game.players[1]} <strong className="ml-1 text-rose-200">{scores[1]} pts</strong></span>
              </div>
              <Button className="mystery-primary mt-7 h-12 w-full rounded-full text-base" onClick={nextRound}>{round === content.game.questions.length - 1 ? content.game.result : content.game.next} <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
          )}

          {phase === 'finished' && (
            <div className="mystery-panel p-7 text-center sm:p-10">
              <div className="mystery-seal mx-auto mb-5"><Heart size={28} /></div>
              <p className="eyebrow mb-3">{content.game.allRevealed}</p>
              <h2 ref={headingRef} tabIndex={-1} className="mystery-title text-5xl outline-none sm:text-6xl">{content.game.finalTitle}</h2>
              <p className="mx-auto mt-4 max-w-md text-rose-50/70">{content.game.finalMessage}</p>
              <div className="my-8 grid grid-cols-2 gap-3">
                <div className="reveal-card"><span className="eyebrow">{content.game.players[0].toUpperCase()}</span><p className="mystery-title mt-1 text-5xl text-rose-200">{scores[0]}</p><span className="text-xs text-rose-50/50">{content.game.points}</span></div>
                <div className="reveal-card"><span className="eyebrow">{content.game.players[1].toUpperCase()}</span><p className="mystery-title mt-1 text-5xl text-rose-200">{scores[1]}</p><span className="text-xs text-rose-50/50">{content.game.points}</span></div>
              </div>
              <p className="mystery-title text-3xl text-rose-200">{content.game.finalGreeting}</p>
              <p className="mt-2 text-sm text-rose-50/60">{content.game.finalWish}</p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Button className="mystery-primary h-12 rounded-full px-7" onClick={startGame}>{content.game.playAgain} <ArrowRight className="ml-2 h-4 w-4" /></Button>
                <Button variant="outline" className="mystery-secondary h-12 rounded-full px-7" onClick={resetToGift}>{content.game.back}</Button>
              </div>
            </div>
          )}
        </section>
      )}

      <footer className="relative z-10 mt-8 text-center text-[10px] tracking-[0.24em] text-rose-100/35">{content.game.madeWithLove}</footer>
    </main>
  )
}
