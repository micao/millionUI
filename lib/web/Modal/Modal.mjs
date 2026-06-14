import { j as o } from "../node_modules/react/jsx-runtime.mjs";
import c, { withTheme as h } from "styled-components";
import { Layer as p } from "../node_modules/grommet/components/Layer/index.mjs";
import { Box as e } from "../node_modules/grommet/components/Box/index.mjs";
import { Button as x } from "../Button/index.mjs";
import f from "../Icon/Icon.mjs";
const j = c.div`
  position: absolute;
  top: 0.25rem;
  right: 0.25rem;
`, C = ({
  color: k,
  closeHandler: r,
  header: t = () => null,
  body: l = () => null,
  size: s = "medium",
  background: m = "dark-1",
  closeIconColor: a = "white",
  closeIconHoverColor: d = "dark-3",
  fill: i = !1,
  ...n
}) => /* @__PURE__ */ o.jsx(
  p,
  {
    onClickOutside: r,
    onEsc: r,
    full: i,
    modal: !0,
    ...n,
    children: /* @__PURE__ */ o.jsxs(e, { height: "100%", width: s, fill: i, background: m, children: [
      /* @__PURE__ */ o.jsx(j, { children: /* @__PURE__ */ o.jsx(x, { plain: !0, onClick: r, children: ({ hover: u }) => /* @__PURE__ */ o.jsx(e, { pad: "small", children: /* @__PURE__ */ o.jsx(
        f,
        {
          size: "large",
          icon: "times",
          color: u ? a : d,
          a11yTitle: "Close"
        }
      ) }) }) }),
      t(),
      /* @__PURE__ */ o.jsx(e, { pad: "medium", overflow: "auto", children: l() })
    ] })
  }
), E = h(C);
export {
  E as default
};
