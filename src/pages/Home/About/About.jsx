import { useRef } from 'react'
import planning from '@/assets/images/home/photos/planning.webp'
import table from '@/assets/images/home/photos/table.webp'
import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { PATHS } from '@/constants/navigation'
import useResting from '@/hooks/useResting'
import useSeen from '@/hooks/useSeen'
import styles from './About.module.css'

/* The belief of the company. A line is drawn under its last words once it is seen. */
function Belief() {
  const ref = useRef(null)
  const seen = useSeen(ref, 0.9)

  return (
    <p ref={ref} className={`${styles.belief} ${seen ? styles.seen : ''}`} data-fade="up">
      <span className={styles.lead}>Our approach is driven by a simple belief:</span>{' '}
      <span className={styles.first}>Technology should not merely support progress.</span>{' '}
      <span className={styles.last}>
        It should{' '}
        <span className={styles.drawn}>
          help create it.
          <svg viewBox="0 0 200 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M3 9C45 3 120 2 197 6" pathLength="1" />
          </svg>
        </span>
      </span>
    </p>
  )
}

export default function About() {
  const ref = useRef(null)
  useResting(ref)

  return (
    <section ref={ref} className={styles.about} aria-labelledby="about-title">
      <div className="page-container">
        <div className={styles.intro}>
          <div className={styles.pictures}>
            <div className={styles.main} data-open="sides" data-parallax>
              <div>
                <img loading="lazy" src={planning} alt="" width="1100" height="1000" />
              </div>
            </div>
            <div className={styles.second} data-open="middle" data-delay="0.45" data-parallax>
              <div>
                <img loading="lazy" src={table} alt="" width="640" height="640" />
              </div>
            </div>
            <div className={styles.badge} data-pop data-delay="1.1">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <path id="badge-ring" d="M100 100m-79 0a79 79 0 1 1 158 0a79 79 0 1 1-158 0" fill="none" />
                <text textLength="490">
                  <textPath href="#badge-ring">Technology with purpose • Innovation with impact •</textPath>
                </text>
              </svg>
              <img loading="lazy" src="/favicon.png" alt="" />
            </div>
          </div>

          <div className={styles.content}>
            <SectionTitle
              id="about-title"
              label="About Wayvee"
              first="Technology with purpose."
              second="Innovation with impact."
            />
            <p className={styles.text} data-fade="up">
              WayVee Private Limited is a technology company committed to building digital solutions
              that address evolving organizational and business needs. We bring together technology,
              innovation, and practical <span>problem-solving</span> to create solutions that simplify processes,
              improve connectivity, and enable organizations to operate more effectively.
            </p>
            <Belief />
            <div data-fade="up">
              <PillLink to={PATHS.about}>More about us</PillLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
