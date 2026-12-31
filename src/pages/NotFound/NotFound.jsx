import { useRef } from 'react'
import people from '@/assets/images/hero/people.webp'
import StageHero from '@/components/hero/StageHero'
import { PATHS } from '@/constants/navigation'
import useMotion from '@/hooks/useMotion'
import useSmoothScroll from '@/hooks/useSmoothScroll'

export default function NotFound() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <div ref={ref}>
      <StageHero
        title={['Page Not Found', 'Let’s Get You Back']}
        actions={[
          { to: PATHS.home, label: 'Back to home' },
          { to: PATHS.contact, label: 'Contact us' },
        ]}
        picture={{ src: people, alt: 'Three colleagues working together at a laptop' }}
      />
    </div>
  )
}
