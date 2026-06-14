import { j as s } from "../node_modules/react/jsx-runtime.mjs";
import c, { withTheme as r } from "styled-components";
const $ = c.a`
  display: inline-block;
  flex: 0 0 auto;
  vertical-align: text-bottom;
  ${({ size: o = "medium", theme: a }) => {
  var l, i;
  return `
    font-size: ${((i = (l = a == null ? void 0 : a.text) == null ? void 0 : l[o]) == null ? void 0 : i.size) || o};
  `;
}};
  ${({ color: o, theme: a }) => {
  var l;
  return `${o ? `color: ${(l = a == null ? void 0 : a.global) == null ? void 0 : l.colors[o]}` : ""}`;
}};
  ${({ theme: o }) => {
  var a;
  return o && ((a = o == null ? void 0 : o.icon) == null ? void 0 : a.extend);
}};
`, f = ({ icon: o, size: a, a11yTitle: l, light: i, color: n }) => /* @__PURE__ */ s.jsx(
  $,
  {
    className: `fa${i ? "l" : ""} fa-${o} fa-fw`,
    "aria-label": l,
    size: a,
    color: n
  }
), d = r(f);
export {
  d as default
};
