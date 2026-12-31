const pictures = import.meta.glob(
  [
    '@/assets/images/hero/people.webp',
    '@/assets/images/about/team.webp',
    '@/assets/images/contact/people.webp',
    '@/assets/images/services/*.webp',
  ],
  { eager: true, import: 'default' },
)

/* Fetches the large picture at the top of every page in advance, so that a page is complete
   the moment it opens. Not for visitors who save data. */
export default function preloadHeroes() {
  if (navigator.connection?.saveData) return
  Object.values(pictures).forEach((address) => {
    const picture = new Image()
    picture.fetchPriority = 'low'
    picture.src = address
  })
}
