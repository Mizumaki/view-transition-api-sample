import { createFileRoute } from '@tanstack/react-router'
import { ListPageTemplate } from '~/components/templates/ListPageTemplate'

export const Route = createFileRoute('/posts/')({
  component: ListPageTemplate,
})
