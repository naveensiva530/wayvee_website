import marketing from '@/assets/videos/services/digital-marketing.mp4'
import marketingPoster from '@/assets/videos/services/digital-marketing.webp'
import marketingSmall from '@/assets/videos/services/digital-marketing-small.mp4'
import hrms from '@/assets/videos/services/hrms.mp4'
import hrmsPoster from '@/assets/videos/services/hrms.webp'
import hrmsSmall from '@/assets/videos/services/hrms-small.mp4'
import odoo from '@/assets/videos/services/odoo-erp.mp4'
import odooPoster from '@/assets/videos/services/odoo-erp.webp'
import odooSmall from '@/assets/videos/services/odoo-erp-small.mp4'
import sap from '@/assets/videos/services/sap.mp4'
import sapPoster from '@/assets/videos/services/sap.webp'
import sapSmall from '@/assets/videos/services/sap-small.mp4'

/* Videos of each service, by service id: large, small for phones, and the first picture. */
export const VIDEOS = {
  'odoo-erp': { large: odoo, small: odooSmall, poster: odooPoster },
  sap: { large: sap, small: sapSmall, poster: sapPoster },
  hrms: { large: hrms, small: hrmsSmall, poster: hrmsPoster },
  'digital-marketing': { large: marketing, small: marketingSmall, poster: marketingPoster },
}
