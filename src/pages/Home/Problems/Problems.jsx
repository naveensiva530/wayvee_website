import after from '@/assets/images/home/photos/colleagues.webp'
import before from '@/assets/images/home/photos/paper-files.webp'
import SectionTitle from '@/components/ui/SectionTitle'
import { SERVICES } from '@/constants/services'
import styles from './Problems.module.css'

/* The day of a customer without and with Wayvee, by the id of the service that changes it. */
const CHANGES = {
  'odoo-erp': ['Stock in one file, sales in another', 'Sales, stock and accounts in one system'],
  sap: ['Every branch sends a different report', 'One set of figures for every branch'],
  hrms: ['Payroll takes days every month', 'Attendance goes straight into payroll'],
  'digital-marketing': ['Good work that few people know about', 'A clear brand in front of the right people'],
}

/* "Before" is small and grey, "with Wayvee" large and in colour. The small photo opens first. */
export default function Problems() {
  return (
    <section className={styles.problems} aria-labelledby="problems-title">
      <div className="page-container">
        <SectionTitle
          id="problems-title"
          label="Before and after"
          first="From piles of files"
          second="to one clear system"
          onDark
        />
        <div className={styles.columns}>
          <div className={styles.past}>
            <div className={styles.picture} data-open="middle" data-start="top 65%">
              <img loading="lazy" src={before} alt="A tall pile of paper files" />
            </div>
            <h3 data-fade="up">Before Wayvee</h3>
            <ul>
              {SERVICES.map(({ id }) => (
                <li key={id} data-fade="up">
                  {CHANGES[id][0]}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.present}>
            <div className={styles.picture} data-open="sides" data-start="top 55%" data-delay="0.5">
              <img loading="lazy" src={after} alt="Two smiling colleagues working on one laptop" />
            </div>
            <h3 data-fade="up">With Wayvee</h3>
            <ul>
              {SERVICES.map(({ id, name }) => (
                <li key={id} data-fade="up">
                  {CHANGES[id][1]}
                  <small>{name}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
