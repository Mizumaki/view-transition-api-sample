import { createFileRoute } from '@tanstack/react-router'
import { DetailPageTemplate } from '~/components/templates/DetailPageTemplate'

export const Route = createFileRoute('/posts/$id')({
  component: DetailPage,
})

function DetailPage() {
  const { id } = Route.useParams()
  return <DetailPageTemplate id={id} />
}
