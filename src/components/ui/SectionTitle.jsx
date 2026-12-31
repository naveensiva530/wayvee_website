import styles from './SectionTitle.module.css'

/* A label, then a large title in two parts. The second part is in italics. */
export default function SectionTitle({ id, label, first, second, centred, onDark }) {
  return (
    <div className={`${styles.block} ${centred ? styles.centred : ''} ${onDark ? styles.dark : ''}`}>
      <p className={styles.label} data-fade="up">
        {label}
      </p>
      <h2 id={id} className={styles.title} data-chars>
        {first} <em>{second}</em>
      </h2>
    </div>
  )
}
