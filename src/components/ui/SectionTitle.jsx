import styles from './SectionTitle.module.css'

/* A small label with a star, then a large title in two parts. The second part is in italics. */
export default function SectionTitle({ id, label, first, second, centred, onDark }) {
  return (
    <div className={`${styles.block} ${centred ? styles.centred : ''} ${onDark ? styles.dark : ''}`}>
      <p className={styles.label} data-fade="up">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0c1 7.5 4.5 11 12 12-7.5 1-11 4.5-12 12-1-7.5-4.5-11-12-12 7.5-1 11-4.5 12-12z" />
        </svg>
        {label}
      </p>
      <h2 id={id} className={styles.title} data-chars>
        {first} <em>{second}</em>
      </h2>
    </div>
  )
}
