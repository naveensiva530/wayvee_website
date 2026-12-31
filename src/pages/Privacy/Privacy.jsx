import { useRef } from 'react'
import { Link } from 'react-router'
import people from '@/assets/images/hero/people.webp'
import StageHero from '@/components/hero/StageHero'
import { CONTACT } from '@/constants/contact'
import { PATHS } from '@/constants/navigation'
import useMotion from '@/hooks/useMotion'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import styles from './Privacy.module.css'

const mail = <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>

/* Must stay true: change it when the website starts to use visitor statistics, ads or cookies. */
export default function Privacy() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <div ref={ref}>
      <StageHero
        title={['Privacy Policy', 'Your Details, Handled With Care']}
        actions={[
          { to: PATHS.contact, label: 'Contact us' },
          { to: PATHS.home, label: 'Back to home' },
        ]}
        picture={{ src: people, alt: 'Three colleagues working together at a laptop' }}
      />
      <section className={styles.policy}>
        <p>
          This page explains what WayVee Private Limited does with the details you give us on this website. Last changed:
          31 December 2026.
        </p>

        <h2>What we ask for</h2>
        <p>
          In our forms you can give your name, phone number, mail address, company, team size, the service you are
          interested in and a message. We also receive the address of the page on which you filled in the form. You decide
          what you send.
        </p>

        <h2>What we use it for</h2>
        <p>
          We use these details to answer your enquiry, to prepare your consultation and to stay in contact with you about
          it. We do not sell them.
        </p>

        <h2>Who receives it</h2>
        <p>
          The forms are sent by mail to our team. The companies that run our website and our mailbox process them for us.
          If you choose to write to us on WhatsApp, the privacy policy of WhatsApp applies as well.
        </p>

        <h2>Cookies and visitor statistics</h2>
        <p>
          This website does not set cookies and does not follow you with advertising. The server may keep ordinary
          technical records, such as your IP address and the time of a visit, to keep the website safe.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep your details for as long as we need them for your enquiry or our work together, or for as long as the law
          requires.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask us which details we have about you, and have them corrected or deleted. You can also take back your
          consent at any time. Write to {mail} or call <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>.
        </p>

        <p>
          Any other question? <Link to={PATHS.contact}>Contact us</Link>.
        </p>
      </section>
    </div>
  )
}
