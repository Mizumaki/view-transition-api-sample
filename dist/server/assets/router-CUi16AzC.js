import { createRootRoute, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { c as createServerFn, a as createServerRpc } from "../server.js";
import * as fs from "node:fs";
import { s as staticFunctionMiddleware } from "./staticFunctionMiddleware-DR4m00cE.js";
const Route$3 = createRootRoute({
  head: () => ({
    meta: [{
      charSet: "utf-8"
    }, {
      name: "viewport",
      content: "width=device-width, initial-scale=1"
    }, {
      title: "TanStack Start Starter"
    }]
  }),
  component: RootComponent
});
function RootComponent() {
  return /* @__PURE__ */ jsx(RootDocument, { children: /* @__PURE__ */ jsx(Outlet, {}) });
}
function RootDocument({
  children
}) {
  return /* @__PURE__ */ jsxs("html", { children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
const $$splitComponentImporter$2 = () => import("./index-Ba0YC_kF.js");
const filePath = "count.txt";
async function readCount() {
  return parseInt(await fs.promises.readFile(filePath, "utf-8").catch(() => "0"));
}
const getCount_createServerFn_handler = createServerRpc("src_routes_index_tsx--getCount_createServerFn_handler", (opts, signal) => {
  return getCount.__executeServer(opts, signal);
});
const getCount = createServerFn({
  method: "GET"
}).handler(getCount_createServerFn_handler, () => {
  return readCount();
});
const updateCount_createServerFn_handler = createServerRpc("src_routes_index_tsx--updateCount_createServerFn_handler", (opts, signal) => {
  return updateCount.__executeServer(opts, signal);
});
const updateCount = createServerFn({
  method: "POST"
}).inputValidator((d) => d).handler(updateCount_createServerFn_handler, async ({
  data
}) => {
  const count = await readCount();
  await fs.promises.writeFile(filePath, `${count + data}`);
});
const Route$2 = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  loader: async () => await getCount()
});
const $$splitComponentImporter$1 = () => import("./index-dLiQkKy0.js");
const getAllSlugs_createServerFn_handler = createServerRpc("src_routes_posts_index_tsx--getAllSlugs_createServerFn_handler", (opts, signal) => {
  return getAllSlugs.__executeServer(opts, signal);
});
const getAllSlugs = createServerFn({
  method: "GET"
}).middleware([staticFunctionMiddleware]).handler(getAllSlugs_createServerFn_handler, async () => {
  return ["XXX", "YYY"];
});
const Route$1 = createFileRoute("/posts/")({
  loader: async () => {
    const slugs = await getAllSlugs();
    return slugs;
  },
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./_id-Bf9U7jYl.js");
const Route = createFileRoute("/posts/$id")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const IndexRoute = Route$2.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$3
});
const PostsIndexRoute = Route$1.update({
  id: "/posts/",
  path: "/posts/",
  getParentRoute: () => Route$3
});
const PostsIdRoute = Route.update({
  id: "/posts/$id",
  path: "/posts/$id",
  getParentRoute: () => Route$3
});
const rootRouteChildren = {
  IndexRoute,
  PostsIdRoute,
  PostsIndexRoute
};
const routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
function getRouter() {
  const router2 = createRouter({
    routeTree,
    scrollRestoration: true
  });
  return router2;
}
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$1 as R,
  Route as a,
  router as r
};
