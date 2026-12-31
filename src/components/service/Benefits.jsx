import styles from './Benefits.module.css'

/* Photos above eight gains: one wide photo, or a large one with two small ones beside it.
   photos: [address, what it shows]. items: [name, address of the icon] */
export default function Benefits({ photos, items }) {
  return (
    <section className={styles.benefits} aria-label="What you gain">
      <div className="page-container">
        <div className={styles.photos}>
          {photos.map(([photo, alt], index) => (
            <div key={photo} data-open={index ? 'middle' : 'sides'} data-delay={index * 0.4}>
              <img loading="lazy" src={photo} alt={alt} />
            </div>
          ))}
        </div>
        <ul>
          {items.map(([name, icon], index) => (
            <li key={name}>
              <span data-pop data-end="bottom 12%" data-delay={(index % 4) * 0.3}>
                <img loading="lazy" src={icon} alt="" width="50" height="50" />
              </span>
              <h3 data-fade="up">{name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
