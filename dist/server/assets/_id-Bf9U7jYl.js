import { jsx, jsxs } from "react/jsx-runtime";
import { C as Card } from "./index-BLeB1SN_.js";
import { useState, useCallback } from "react";
import { a as Route } from "./router-CUi16AzC.js";
import "@tanstack/react-router";
import "clsx";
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
const container = "_container_5ge9i_1";
const row = "_row_5ge9i_12";
const card = "_card_5ge9i_23";
const styles = {
  container,
  row,
  card
};
const DetailPageTemplate = ({ id }) => {
  const [fullScreen, setFullScreen] = useState(false);
  const toggleFH = useCallback(() => setFullScreen((prev) => !prev), []);
  switch (id) {
    case "XXX":
      return /* @__PURE__ */ jsxs("div", { className: styles["container"], children: [
        /* @__PURE__ */ jsxs("div", { className: styles["row"], children: [
          /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
            Card,
            {
              imgSrc: "/images/fook-lam-moon.jpg",
              description: "福臨門は美味い",
              fullVH: true,
              fullScreen,
              vtTarget: true,
              backButton: true,
              onClick: toggleFH
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
            Card,
            {
              imgSrc: "/images/dim-sum_fukahire.jpg",
              description: "フカヒレ餃子、魚翅灌湯餃",
              fullVH: true,
              fullScreen,
              onClick: toggleFH
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
            Card,
            {
              imgSrc: "/images/tsubame.jpg",
              description: "燕の巣入りココナッツミルク",
              fullVH: true,
              fullScreen,
              onClick: toggleFH
            }
          ) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: styles["row"], children: /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
          Card,
          {
            imgSrc: "/images/hongkong.jpg",
            description: "香港は謎に細長いマンションが多い。",
            fullVH: true,
            fullScreen,
            onClick: toggleFH
          }
        ) }) }),
        /* @__PURE__ */ jsx("div", { className: styles["row"], children: /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
          Card,
          {
            imgSrc: "/images/sake.jpg",
            description: "酒の文化はあまりない。",
            fullVH: true,
            fullScreen,
            onClick: toggleFH
          }
        ) }) })
      ] });
    case "YYY": {
      return /* @__PURE__ */ jsxs("div", { className: styles["container"], children: [
        /* @__PURE__ */ jsxs("div", { className: styles["row"], children: [
          /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
            Card,
            {
              imgSrc: "/images/wine01.jpg",
              description: "ワイン",
              fullVH: true,
              vtTarget: true,
              backButton: true,
              orange: true,
              fullScreen,
              onClick: toggleFH
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
            Card,
            {
              imgSrc: "/images/wine02.jpg",
              description: "ワイン",
              fullVH: true,
              fullScreen,
              onClick: toggleFH
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
            Card,
            {
              imgSrc: "/images/wine03.jpg",
              description: "ワイン",
              fullVH: true,
              fullScreen,
              onClick: toggleFH
            }
          ) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: styles["row"], children: /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
          Card,
          {
            imgSrc: "/images/whisky.jpg",
            description: "ウイスキー",
            fullVH: true,
            orange: true,
            fullScreen,
            onClick: toggleFH
          }
        ) }) }),
        /* @__PURE__ */ jsxs("div", { className: styles["row"], children: [
          /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
            Card,
            {
              imgSrc: "/images/cooktail01.jpg",
              description: "カクテル",
              fullVH: true,
              fullScreen,
              onClick: toggleFH
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: styles["card"], children: /* @__PURE__ */ jsx(
            Card,
            {
              imgSrc: "/images/cooktail02.jpg",
              description: "カクテル",
              fullVH: true,
              fullScreen,
              onClick: toggleFH
            }
          ) })
        ] })
      ] });
    }
    default:
      return /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("p", { children: "Not Found" }) });
  }
};
function DetailPage() {
  const {
    id
  } = Route.useParams();
  return /* @__PURE__ */ jsx(DetailPageTemplate, { id });
}
export {
  DetailPage as component
};
