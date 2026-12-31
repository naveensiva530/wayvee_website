import clinic from '@/assets/images/home/photos/clinic.webp'
import construction from '@/assets/images/home/photos/construction.webp'
import factory from '@/assets/images/home/photos/factory.webp'
import office from '@/assets/images/home/photos/office.webp'
import shop from '@/assets/images/home/photos/shop.webp'
import warehouse from '@/assets/images/home/photos/warehouse.webp'
import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { PATHS } from '@/constants/navigation'
import styles from './Industries.module.css'

/* Three columns of two photos, one tall and one low.
   "focus" keeps the person in view where the photo is cut. */
const COLUMNS = [
  [
    { name: 'Manufacturing', text: 'Orders, materials and machines in one plan', photo: factory },
    { name: 'Construction', text: 'Site costs, materials and workers in one view', photo: construction },
  ],
  [
    { name: 'Retail', text: 'Every sale reaches your stock and accounts', photo: shop },
    { name: 'Trading and distribution', text: 'Purchase, stock and delivery in one place', photo: warehouse },
  ],
  [
    { name: 'Healthcare', text: 'Staff shifts, supplies and billing together', photo: clinic, focus: '52% 50%' },
    { name: 'Professional services', text: 'Projects, people and invoices in one system', photo: office },
  ],
]

export default function Industries() {
  return (
    <section className={styles.industries} aria-labelledby="industries-title">
      <div className="page-container">
        <div className={styles.top}>
          <SectionTitle
            id="industries-title"
            label="Who it is for"
            first="Made to fit"
            second="your kind of business"
          />
          <div className={styles.ask} data-fade="up">
            <p>Is your business not here? Tell us how you work and we will show you what fits.</p>
            <PillLink to={PATHS.contact}>Talk to us</PillLink>
          </div>
        </div>
        <div className={styles.columns}>
          {COLUMNS.map((column, index) => (
            <div key={column[0].name} className={styles.column} data-lag={index === 1 || undefined}>
              {column.map(({ name, text, photo, focus }) => (
                <article key={name}>
                  <div
                    className={styles.photo}
                    data-open={index === 1 ? 'middle' : 'sides'}
                    data-delay={index * 0.2}
                  >
                    <img loading="lazy" src={photo} alt="" width="1280" height="960" style={{ objectPosition: focus }} />
                  </div>
                  <h3 data-fade="up">{name}</h3>
                  <p data-fade="up" data-delay="0.1">{text}</p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
