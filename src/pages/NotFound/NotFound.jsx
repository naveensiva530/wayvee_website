import ButtonLink from '@/components/ui/ButtonLink'
import { PATHS } from '@/constants/navigation'

export default function NotFound() {
  return (
    <>
      <title>Page not found | Wayvee</title>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <ButtonLink to={PATHS.home}>Back to home</ButtonLink>
    </>
  )
}
