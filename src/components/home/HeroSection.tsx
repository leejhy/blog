import { useEffect, useRef, useState, type AnimationEvent, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { SignalBadge, Tile } from '../../data/home'

type HeroSectionProps = {
  signalBadges: SignalBadge[]
  tiles: Tile[]
  stacks: string[]
}

type FloatingChip = 'animation' | 'realtime'

const CHIP_RESPAWN_MS = 20_000

function HeroSection({ signalBadges, tiles, stacks }: HeroSectionProps) {
  const [hiddenChips, setHiddenChips] = useState<Record<FloatingChip, boolean>>({
    animation: false,
    realtime: false,
  })
  const [burstingChips, setBurstingChips] = useState<Record<FloatingChip, boolean>>({
    animation: false,
    realtime: false,
  })
  const respawnTimeouts =
    useRef<Partial<Record<FloatingChip, ReturnType<typeof window.setTimeout>>>>({})

  useEffect(() => {
    return () => {
      Object.values(respawnTimeouts.current).forEach((timer) => {
        if (timer !== undefined) {
          window.clearTimeout(timer)
        }
      })
    }
  }, [])

  const handleChipClick = (chip: FloatingChip) => {
    if (hiddenChips[chip] || burstingChips[chip]) {
      return
    }

    setBurstingChips((current) => ({ ...current, [chip]: true }))
  }

  const handleChipBurstEnd = (chip: FloatingChip, event: AnimationEvent<HTMLButtonElement>) => {
    if (
      event.currentTarget !== event.target ||
      event.animationName !== 'chip-pop' ||
      !burstingChips[chip]
    ) {
      return
    }

    setBurstingChips((current) => ({ ...current, [chip]: false }))
    setHiddenChips((current) => ({ ...current, [chip]: true }))

    const existingTimer = respawnTimeouts.current[chip]
    if (existingTimer !== undefined) {
      window.clearTimeout(existingTimer)
    }

    respawnTimeouts.current[chip] = window.setTimeout(() => {
      setHiddenChips((current) => ({ ...current, [chip]: false }))
    }, CHIP_RESPAWN_MS)
  }

  return (
    <section className="relative rounded-[26px] border border-white/45 bg-white/74 p-4 shadow-soft backdrop-blur-lg xs:rounded-[28px] xs:p-5 sm:rounded-[30px] sm:p-7 md:rounded-[32px] md:p-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px] xs:rounded-[28px] sm:rounded-[30px] md:rounded-[32px]">
        <div className="orb -left-20 -top-16" />
        <div className="orb secondary right-6 top-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(91,111,214,0.12),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.08))]" />
      </div>
      <div className="relative grid gap-4 xs:gap-5 sm:gap-6 md:grid-cols-[1.04fr_0.96fr] md:items-center md:gap-7">
        <div className="content-auto space-y-5 xs:space-y-6 sm:space-y-7">
          <span className="pill fade-up">Modern React + motion</span>
          <h1 className="font-display text-[1.95rem] leading-tight text-slate-900 xs:text-3xl sm:text-[2.65rem] md:text-[3.35rem]">
            블로그 테스트
          </h1>
          <p className="max-w-2xl text-base text-slate-600 sm:text-lg md:max-w-xl">
            전략부터 전달까지 빠르게 돌며, 모션과 성능을 함께 챙기는 인터페이스를 만듭니다.
            첫 화면에서 바로 움직이는 프로토타입으로 신뢰를 쌓아요.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              className="btn-primary inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 active:scale-[0.99]"
            >
              프로젝트 문의
            </a>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center rounded-full border border-white/70 bg-white/70 px-7 py-3 text-sm font-semibold text-slate-800 shadow-soft transition hover:-translate-y-0.5"
            >
              최신 데모 보기
            </Link>
          </div>
          <div className="signal-grid">
            {signalBadges.map((signal) => (
              <div
                key={signal.label}
                className="floating rounded-2xl border border-white/55 bg-white/82 p-4 text-sm text-slate-700 shadow-[0_8px_20px_rgba(15,23,42,0.05)]"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  {signal.label}
                </p>
                <p className="mt-2 text-base font-semibold text-slate-900">
                  {signal.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative isolate overflow-visible rounded-[24px] sm:rounded-[26px] md:rounded-[28px]">
          <div className="relative z-10 overflow-hidden rounded-[24px] border border-white/55 bg-white/82 p-5 shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur-md sm:rounded-[26px] sm:p-5 md:rounded-[28px] md:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-md">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                  Live preview
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">
                  Motion-first dashboard
                </h3>
                <p className="text-sm text-slate-600">
                  Interaction, animation, 그리고 접근성까지 한 번에 보여주는 샘플 화면
                </p>
              </div>
              <div
                className="pulse-glow grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#5b6fd6] to-[#9aa8ff] text-white sm:h-12 sm:w-12"
                aria-hidden="true"
              >
                ⚡️
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:mt-6 sm:gap-4">
              {tiles.map((tile) => (
                <div
                  key={tile.title}
                  className="relative overflow-hidden rounded-2xl border border-white/60 bg-white/82 p-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
                    <span>{tile.title}</span>
                    <span className="text-[#5b6fd6]">{tile.metric}</span>
                  </div>
                  <p className="text-xs text-slate-500">{tile.detail}</p>
                  <div className="chart-bar mt-3">
                    <span style={{ '--target': tile.width } as CSSProperties} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {stacks.map((stack) => (
                <span key={stack} className="stack-tag">
                  {stack}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleChipClick('animation')}
            onAnimationEnd={(event) => handleChipBurstEnd('animation', event)}
            aria-label="Dismiss animation chip"
            className={[
              'floating-chip floating delay-1 absolute -bottom-10 -left-7 z-30 hidden w-32 appearance-none rounded-2xl p-4 text-left text-xs font-semibold text-slate-800 sm:block',
              burstingChips.animation ? 'bursting' : '',
              hiddenChips.animation ? 'chip-hidden' : '',
            ].join(' ')}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Animation</p>
            <div className="mt-2 h-2 rounded-full bg-gradient-to-r from-[#5b6fd6] via-[#9aa8ff] to-transparent" />
            <p className="mt-3 text-[11px] text-slate-600">Easing presets pre-wired</p>
          </button>

          <button
            type="button"
            onClick={() => handleChipClick('realtime')}
            onAnimationEnd={(event) => handleChipBurstEnd('realtime', event)}
            aria-label="Dismiss realtime chip"
            className={[
              'floating-chip floating delay-2 absolute -right-8 -top-9 z-30 hidden w-36 appearance-none rounded-2xl p-4 text-left text-xs font-semibold text-slate-800 sm:block',
              burstingChips.realtime ? 'bursting' : '',
              hiddenChips.realtime ? 'chip-hidden' : '',
            ].join(' ')}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Realtime</p>
            <p className="mt-2 text-base md:text-lg">+128%</p>
            <p className="text-[11px] text-slate-600">Live conversions vs baseline</p>
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
