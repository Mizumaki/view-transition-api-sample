import { jsx } from "react/jsx-runtime";
import { L as ListPageTemplate } from "./index-C8xwmt3G.js";
import { R as Route } from "./router-CUi16AzC.js";
import "@tanstack/react-router";
import "./index-BLeB1SN_.js";
import "clsx";
import "react";
import "../server.js";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core";
import "node:async_hooks";
import "@tanstack/router-core/ssr/server";
import "h3";
import "tiny-invariant";
import "seroval";
import "@tanstack/react-router/ssr/server";
import "node:fs";
import "./staticFunctionMiddleware-DR4m00cE.js";
import "node:fs/promises";
import "node:path";
function PostsPage() {
  const slugs = Route.useLoaderData();
  return /* @__PURE__ */ jsx(ListPageTemplate, { slugs });
}
export {
  PostsPage as component
};
