import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

/* How far a picture is closed before it opens. */
const CLOSED = { sides: 'inset(0% 50% 0% 50% round 24px)', middle: 'inset(50% 0% 50% 0% round 24px)' }
const SIDES = { up: { y: 40 }, left: { x: -40 }, right: { x: 40 } }

/* The delays in the pages are written for calm motion; everything runs much faster now. */
const delayOf = (el) => Number(el.dataset.delay ?? 0) * 0.2

/* Scroll motion for everything inside "ref". Elements ask for it with an attribute:
   data-chars            letters slide in from the right, one after the other
   data-fade="up"        fades in from below, "left" or "right"; data-delay in seconds
   data-open="sides"     a picture opens from its centre to the sides, "middle" up and down;
                         the element inside it zooms out at the same time;
                         data-start changes the place where it begins
   data-pop              grows from nothing; data-end changes the place where it closes
                         both close again when they leave the screen, and open on return
   data-drift="left"     moves sideways from that side while scrolling, or "right"
   data-spin             turns while scrolling; [data-still] inside stays upright
   data-parallax         the picture inside moves slower than the page, not on touch screens
   data-grow             opens from left to right
   data-draw             a line (with pathLength 1) draws itself while scrolling, "play" by itself once in view
   data-leave="fade"     rises and fades while its section leaves at the top, "near" comes closer
                         (not on touch screens)
   data-lag              a column that moves against the ones beside it, only where columns are side by side
   data-count            the number inside counts up
   Sections in [data-under] stand still: they are uncovered by the one above, see Curtains.
   With reduced motion nothing moves and everything is visible. */
export default function useMotion(ref) {
  useEffect(() => {
    const root = ref.current
    const media = gsap.matchMedia()
    let stopPreparing = () => {}

    media.add(
      '(prefers-reduced-motion: no-preference)',
      (context) => {
        /* Phones: less to paint while the finger scrolls. */
        const touch = matchMedia('(pointer: coarse)').matches
        /* Where everything stands in one column there is no room to come in from the side:
           the words would be cut off at the edge of the screen. */
        const narrow = window.innerWidth < 1000
        /* The part of the page that is being prepared, see "prepare" below. */
        let part = root
        const each = (name, run) => {
          const wanted = `[data-${name}]`
          const found = [...part.querySelectorAll(wanted)]
          if (part.matches(wanted)) found.unshift(part)
          found.forEach((el) => {
            if (!el.closest('[data-under]')) run(el, el.dataset[name])
          })
        }
        const scrub = (trigger, start = 'top bottom', end = 'bottom top') => ({
          trigger,
          start,
          end,
          scrub: 0.1,
        })

        /* Plays while the trigger is on screen and runs backwards, a little faster, when it leaves
           at the top or at the bottom. On touch screens it starts sooner and closes out of sight. */
        const whileSeen = (animation, trigger, start, end = 'bottom 35%') =>
          ScrollTrigger.create({
            trigger,
            start: touch ? 'top 95%' : start,
            end: touch ? 'bottom top' : end,
            onToggle: ({ isActive }) =>
              isActive ? animation.timeScale(1).play() : animation.timeScale(1.4).reverse(),
          })

        /* Taking a title apart is slow, so it waits, unseen, until its turn has come. */
        const splits = []
        const slideIn = (el) => {
          const split = new SplitText(el, { type: 'words,chars' })
          splits.push(split)
          gsap.set(el, { clearProps: 'opacity' })
          /* Not with GSAP: it reads the style of every letter first, which stops the scrolling
             for up to half a second. The browser moves them without that. */
          split.chars.forEach((char, index) =>
            char.animate([{ opacity: 0, transform: 'translateX(50px)' }, { opacity: 1, transform: 'none' }], {
              duration: 170,
              delay: index * 4,
              easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)',
              fill: 'backwards',
            }),
          )
        }

        const moveAll = () => {
          each('chars', (el) => {
            gsap.set(el, { opacity: 0 })
            ScrollTrigger.create({
              trigger: el,
              start: 'top 90%',
              once: true,
              onEnter: () => context.add(() => slideIn(el)),
            })
          })

          each('fade', (el, side) => {
            gsap.from(el, {
              ...SIDES[narrow ? 'up' : side],
              opacity: 0,
              duration: 0.3,
              delay: delayOf(el),
              ease: 'power2.out',
              scrollTrigger: { trigger: el, start: 'top 95%' },
            })
          })

          each('open', (el, way) => {
            const delay = delayOf(el)
            const opening = gsap
              .timeline({ paused: true, defaults: { duration: 0.45, ease: 'power2.out' } })
              .fromTo(
                el,
                { clipPath: CLOSED[way] },
                { clipPath: 'inset(0% 0% 0% 0% round 24px)', clearProps: 'clipPath' },
                delay,
              )
              .from(el.firstElementChild, { scale: 1.3, duration: 0.55, ease: 'power2.out' }, delay)
            whileSeen(opening, el, el.dataset.start ?? 'top 80%')
          })

          each('pop', (el) => {
            const growing = gsap
              .timeline({ paused: true })
              .from(el, { scale: 0, duration: 0.3, ease: 'back.out(1.4)' }, delayOf(el))
            whileSeen(growing, el.parentElement, 'top 80%', el.dataset.end)
          })

          each('drift', (el, side) => {
            const from = side === 'left' ? -12 : 12
            gsap.fromTo(
              el,
              { xPercent: from },
              { xPercent: -from / 3, ease: 'none', scrollTrigger: scrub(el.parentElement) },
            )
          })

          each('spin', (el) => {
            const turn = { ease: 'none', scrollTrigger: scrub(el.parentElement) }
            gsap.fromTo(el, { rotate: 0 }, { rotate: 180, ...turn })
            const still = el.querySelector('[data-still]')
            if (still) gsap.fromTo(still, { rotate: 0 }, { rotate: -180, ...turn })
          })

          each('parallax', (el) => {
            if (touch) return
            gsap.fromTo(
              el.querySelector('img'),
              { yPercent: -8, scale: 1.18 },
              { yPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: scrub(el) },
            )
          })

          each('grow', (el) => {
            gsap.from(el, {
              clipPath: 'inset(0 100% 0 0 round 16px)',
              duration: 1,
              delay: delayOf(el),
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: { trigger: el.parentElement, start: 'top 80%' },
            })
          })

          each('draw', (el) => {
            /* "play" draws by itself once in view, and hides the dots of round line ends until then. */
            if (el.dataset.draw === 'play') {
              const delay = 0.1 + delayOf(el)
              const drawing = gsap
                .timeline({ paused: true })
                .from(el, { strokeDashoffset: 1, duration: 0.45, ease: 'power2.inOut' }, delay)
                .from(el, { opacity: 0, duration: 0.1 }, delay + 0.1)
              whileSeen(drawing, el.parentElement, 'top 92%')
              return
            }
            gsap.from(el, {
              strokeDashoffset: 1,
              ease: 'none',
              scrollTrigger: scrub(el.parentElement, 'top 85%', 'bottom 60%'),
            })
          })

          each('leave', (el, way) => {
            const fades = way === 'fade'
            if (touch && !fades) return
            gsap.to(el, {
              ...(fades ? { y: -60, opacity: 0 } : { scale: 1.09, transformOrigin: '50% 100%' }),
              ease: 'none',
              scrollTrigger: scrub(el.closest('section'), 'top top', fades ? 'bottom 45%' : 'bottom top'),
            })
          })

          each('lag', (el) => {
            if (window.innerWidth < 700) return
            gsap.fromTo(el, { y: 50 }, { y: -50, ease: 'none', scrollTrigger: scrub(el.parentElement) })
          })

          each('count', (el) => {
            gsap.from(el, {
              textContent: 0,
              snap: { textContent: 1 },
              duration: 1.6,
              ease: 'power1.out',
              scrollTrigger: { trigger: el, start: 'top 88%' },
            })
          })

        }

        /* A new page opens at once: only what is on screen is prepared before it is shown.
           The other sections follow one by one in the free moments right after. */
        const waiting = [...root.children]
        const prepare = (section) => {
          part = section
          context.add(moveAll)
        }
        const prepareNext = () => {
          if (!waiting.length) return
          prepare(waiting.shift())
          next = setTimeout(prepareNext, 16)
        }
        let next = 0
        const frame = requestAnimationFrame(() => {
          const isSeen = (section) => {
            const { top, bottom } = section.getBoundingClientRect()
            return bottom > 0 && top < window.innerHeight
          }
          const seen = waiting.filter(isSeen)
          seen.forEach((section) => waiting.splice(waiting.indexOf(section), 1))
          seen.forEach(prepare)
          next = setTimeout(prepareNext, 60)
        })

        stopPreparing = () => {
          cancelAnimationFrame(frame)
          clearTimeout(next)
        }

        return () => {
          stopPreparing()
          splits.forEach((split) => split.revert())
        }
      },
    )

    /* The fonts change the height of the page. */
    let alive = true
    document.fonts.ready.then(() => alive && ScrollTrigger.refresh())
    return () => {
      alive = false
      stopPreparing()
      /* Putting everything back takes time, and a page that is gone does not need it. */
      if (root.isConnected) media.revert()
      else media.kill()
    }
  }, [ref])
}
