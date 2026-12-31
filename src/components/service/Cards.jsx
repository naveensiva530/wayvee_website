import { Link } from 'react-router'
import styles from './Cards.module.css'

/* Photos with a name and a text, tall and low in turns. items: three or four of { name, text, photo, to }; "to" adds a link */
export default function Cards({ items }) {
  return (
    <ul className={styles.cards} data-cards={items.length}>
      {items.map(({ name, text, photo, to }, index) => (
        <li key={name}>
          <div className={styles.photo} data-open={index % 2 ? 'middle' : 'sides'} data-delay={index * 0.2}>
            <img loading="lazy" src={photo} alt="" />
          </div>
          <h3 data-fade="up">{name}</h3>
          <p data-fade="up">{text}</p>
          {to && (
            <Link to={to} data-fade="up" aria-label={`See details of ${name}`}>
              See details
            </Link>
          )}
        </li>
      ))}
    </ul>
  )
}
