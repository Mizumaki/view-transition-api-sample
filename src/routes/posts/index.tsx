import { createFileRoute } from '@tanstack/react-router'
import { ListPageTemplate } from '~/components/templates/ListPageTemplate'
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions'
import { createServerFn } from '@tanstack/react-start'

const getAllSlugs = createServerFn({ method: 'GET' })
  // @ts-ignore TODO: どうやらまだ experimental https://tanstack.com/start/latest/docs/framework/react/static-server-functions
  .middleware([staticFunctionMiddleware])
  .handler(async () => {
    // TODO: 本来は DB などから取得
    return ['XXX', 'YYY']
  })

export const Route = createFileRoute('/posts/')({
  loader: async () => {
    const slugs = await getAllSlugs()
    return slugs
  },
  component: PostsPage,
})

function PostsPage() {
  const slugs = Route.useLoaderData()
  return <ListPageTemplate slugs={slugs} />
}
