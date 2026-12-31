const files = import.meta.glob('@/assets/icons/marketing/*.svg', { eager: true, import: 'default', query: '?url' })

/* Address of a brand logo or colour icon. */
export const marketingIcon = (name) => files[`/src/assets/icons/marketing/${name}.svg`]
