import { jsx } from "react/jsx-runtime";
import { a as createServerRpc, c as createServerFn } from "../server.js";
import { createFileRoute } from "@tanstack/react-router";
import { L as ListPageTemplate } from "./index-C8xwmt3G.js";
import { s as staticFunctionMiddleware } from "./staticFunctionMiddleware-DR4m00cE.js";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core";
import "node:async_hooks";
import "@tanstack/router-core/ssr/server";
import "h3";
import "tiny-invariant";
import "seroval";
import "@tanstack/react-router/ssr/server";
import "./index-BLeB1SN_.js";
import "clsx";
import "react";
import "node:fs/promises";
import "node:path";
const getAllSlugs_createServerFn_handler = createServerRpc("src_routes_posts_index_tsx--getAllSlugs_createServerFn_handler", (opts, signal) => {
  return getAllSlugs.__executeServer(opts, signal);
});
const getAllSlugs = createServerFn({
  method: "GET"
}).middleware([staticFunctionMiddleware]).handler(getAllSlugs_createServerFn_handler, async () => {
  return ["XXX", "YYY"];
});
const Route = createFileRoute("/posts/")({
  loader: async () => {
    const slugs = await getAllSlugs();
    return slugs;
  },
  component: PostsPage
});
function PostsPage() {
  const slugs = Route.useLoaderData();
  return /* @__PURE__ */ jsx(ListPageTemplate, { slugs });
}
export {
  getAllSlugs_createServerFn_handler
};
