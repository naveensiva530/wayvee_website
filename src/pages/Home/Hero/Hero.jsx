import people from '@/assets/images/hero/people.webp'
import StageHero from '@/components/hero/StageHero'
import { PATHS } from '@/constants/navigation'

export default function Hero() {
  return (
    <StageHero
      title={['Building Digital Solutions', 'for a Smarter Future']}
      actions={[
        { to: PATHS.services, label: 'Explore Our Services' },
        { to: PATHS.contact, label: 'Book a Consultation' },
      ]}
      picture={{ src: people, alt: 'Three colleagues working together at a laptop' }}
    />
  )
}
