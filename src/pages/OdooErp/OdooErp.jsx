import Achievements from './Achievements/Achievements'
import Approach from './Approach/Approach'
import Modules from './Modules/Modules'
import Odoo from './Odoo/Odoo'
import Services from './Services/Services'
import Value from './Value/Value'
import WhyChooseUs from './WhyChooseUs/WhyChooseUs'

export default function OdooErp() {
  return (
    <>
      <title>Odoo ERP | Wayvee</title>
      <Odoo />
      <Services />
      <Modules />
      <Approach />
      <Value />
      <WhyChooseUs />
      <Achievements />
    </>
  )
}
