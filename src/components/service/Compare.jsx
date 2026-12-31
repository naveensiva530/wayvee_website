import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import styles from './Compare.module.css'

/* columns: [full name, short name for phones]. rows: [topic, address of the icon, one text per column] */
export default function Compare({ label, title: [first, second], columns, rows, advice, action }) {
  return (
    <section className={styles.compare} aria-labelledby="compare-title">
      <div className="page-container">
        <SectionTitle
          id="compare-title"
          label={label}
          first={first}
          second={second}
          centred
        />
        <table className={styles.table} data-columns={columns.length}>
          <thead>
            <tr>
              <th scope="col">Compare</th>
              {columns.map(([name]) => (
                <th key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([topic, icon, ...cells]) => (
              <tr key={topic} data-fade="up">
                <th scope="row">
                  <span>
                    <img loading="lazy" src={icon} alt="" width="50" height="50" />
                    {topic}
                  </span>
                </th>
                {cells.map((cell, index) => (
                  <td key={columns[index][1]} data-column={columns[index][1]}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className={styles.ask} data-fade="up">
          <p>{advice}</p>
          <PillLink to={CONSULTATION}>{action}</PillLink>
        </div>
      </div>
    </section>
  )
}
