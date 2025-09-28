import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import clsx from "clsx";
const container = "_container_kxhg0_1";
const orange = "_orange_kxhg0_9";
const mini = "_mini_kxhg0_13";
const fullVH = "_fullVH_kxhg0_18";
const fullScreen = "_fullScreen_kxhg0_22";
const styles = {
  container,
  orange,
  mini,
  fullVH,
  fullScreen
};
const Card = ({
  mini: mini2,
  fullVH: fullVH2,
  fullScreen: fullScreen2,
  vtTarget,
  backButton,
  onClick,
  orange: orange2,
  imgSrc,
  description
}) => {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: clsx(styles["container"], {
        [styles["mini"]]: mini2,
        [styles["fullVH"]]: fullVH2,
        [styles["fullScreen"]]: fullScreen2,
        [styles["orange"]]: orange2
      }),
      style: vtTarget ? {
        viewTransitionName: `card`,
        contain: "paint"
      } : void 0,
      onClick,
      children: [
        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
          "img",
          {
            src: imgSrc,
            style: vtTarget ? {
              viewTransitionName: `card-img`,
              contain: "paint"
            } : void 0
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { children: description }),
          backButton && /* @__PURE__ */ jsx(Link, { to: "/posts", viewTransition: { types: ["card-zoom"] }, children: "一覧に戻る" })
        ] })
      ]
    }
  );
};
export {
  Card as C
};
