import { j as e } from "../node_modules/react/jsx-runtime.mjs";
import a, { css as i, withTheme as n } from "styled-components";
import "../node_modules/grommet/utils/index.mjs";
import { __exports as t } from "../_virtual/index.mjs";
const l = i`
  ${({ theme: o }) => `color: ${t.normalizeColor(
  o.message && o.message.color || "text",
  o
)};`};
  ${({ theme: o, color: s }) => `background-color: ${o.global.colors[s] || t.normalizeColor(
  o.message && o.message.color || "control",
  o
)}`};
`, g = a.div`
  position: relative;
  ${l};
  padding: 1rem;
  border-radius: ${({ theme: o }) => o.message && o.message.radius || ".5rem"};
`, m = a.div`
  position: absolute;
  height: 1rem;
  width: 1rem;
  top: 100%;
  transform: translateY(-50%) rotate(45deg);
  ${({ right: o }) => o ? "right: 2rem;" : "left: 2rem;"};
  ${l};
`, d = ({
  right: o = !1,
  children: s,
  ...r
}) => /* @__PURE__ */ e.jsxs(g, { ...r, children: [
  s,
  /* @__PURE__ */ e.jsx(m, { right: o, ...r })
] }), b = n(d);
export {
  b as default
};
