const files = import.meta.glob('@/assets/icons/odoo/*.svg', { eager: true, import: 'default', query: '?url' })

/* Address of the icon of an Odoo app, by its technical module name. */
export const odooIcon = (module) => files[`/src/assets/icons/odoo/${module}.svg`]
