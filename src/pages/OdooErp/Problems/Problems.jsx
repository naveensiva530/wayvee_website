import files from '@/assets/images/odoo/files.webp'
import manual from '@/assets/images/odoo/manual.webp'
import oldComputer from '@/assets/images/odoo/old-computer.webp'
import report from '@/assets/images/odoo/report.webp'
import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import styles from './Problems.module.css'

const PROBLEMS = [
  {
    name: 'Data in too many places',
    text: 'Sales, stock and accounts live in separate spreadsheets and apps that never agree.',
    photo: files,
  },
  {
    name: 'Manual, repeated work',
    text: 'Teams re-enter the same data, and errors creep into orders, invoices and payroll.',
    photo: manual,
  },
  {
    name: 'No real-time view',
    text: 'Decisions wait for month-end reports instead of live numbers.',
    photo: report,
  },
  {
    name: 'Stuck on an old Odoo ERP version',
    text: 'Upgrading feels risky because of custom code and years of data.',
    photo: oldComputer,
  },
]

export default function Problems() {
  return (
    <section className={styles.problems} aria-labelledby="problems-title">
      <div className="page-container">
        <SectionTitle
          id="problems-title"
          label="Sound familiar?"
          first="Disconnected tools are"
          second="slowing your business down"
          centred
        />
        <ul className={styles.cards}>
          {PROBLEMS.map(({ name, text, photo }, index) => (
            <li key={name}>
              <div className={styles.photo} data-open={index % 2 ? 'middle' : 'sides'} data-delay={index * 0.2}>
                <img src={photo} alt="" />
              </div>
              <h3 data-fade="up">{name}</h3>
              <p data-fade="up">{text}</p>
            </li>
          ))}
        </ul>
        <div className={styles.action} data-fade="up">
          <PillLink to={CONSULTATION}>Fix this with Odoo ERP</PillLink>
        </div>
      </div>
    </section>
  )
}
