import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { C as Card } from "./index-BLeB1SN_.js";
import { useState, useCallback, useEffect } from "react";
const container = "_container_g7rcn_1";
const styles = {
  container
};
let SELECTED = void 0;
const ListPageTemplate = ({ slugs: _ }) => {
  const [selected, setSelected] = useState(SELECTED);
  const xxxSelected = useCallback(() => setSelected("XXX"), []);
  const yyySelected = useCallback(() => setSelected("YYY"), []);
  useEffect(() => {
    SELECTED = selected;
  }, [selected]);
  return /* @__PURE__ */ jsx("div", { className: styles["container"], children: /* @__PURE__ */ jsxs("ul", { children: [
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/posts/$id",
        params: { id: "XXX" },
        viewTransition: { types: ["card-zoom"] },
        onClick: xxxSelected,
        children: /* @__PURE__ */ jsx(
          Card,
          {
            mini: true,
            vtTarget: selected === "XXX",
            imgSrc: "/images/fook-lam-moon.jpg",
            description: "香港旅行"
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/posts/$id",
        params: { id: "YYY" },
        viewTransition: { types: ["card-zoom"] },
        onClick: yyySelected,
        children: /* @__PURE__ */ jsx(
          Card,
          {
            mini: true,
            vtTarget: selected === "YYY",
            imgSrc: "/images/wine01.jpg",
            description: "ワインは美味い",
            orange: true
          }
        )
      }
    ) })
  ] }) });
};
export {
  ListPageTemplate as L
};
