const files = import.meta.glob('@/assets/icons/sap/*.svg', { eager: true, import: 'default', query: '?url' })

/* Address of an SAP icon, by its name in the SAP icon set. */
export const sapIcon = (name) => files[`/src/assets/icons/sap/${name}.svg`]
