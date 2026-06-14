import { j as i } from "../node_modules/react/jsx-runtime.mjs";
import { useState as f, useEffect as x } from "react";
import s, { withTheme as b } from "styled-components";
import "../node_modules/grommet/utils/index.mjs";
import g from "../Icon/Icon.mjs";
import { __exports as v } from "../_virtual/index.mjs";
const c = [
  {
    label: "0",
    value: "0"
  },
  ...[...Array(9).keys()].map((e) => ({
    label: String(e + 1),
    value: String(e + 1)
  }))
], d = {
  label: (e) => /* @__PURE__ */ i.jsx(
    g,
    {
      icon: "backspace",
      color: e.keypad.keys.del.icon.color,
      a11yTitle: "Delete"
    }
  ),
  transform: (e) => e.length > 0 ? e.slice(0, -1) : e,
  color: "error"
}, y = {
  label: ".",
  value: ".",
  disabled: (e) => /\./g.test(e)
}, T = [...c, d], Y = [...c, y, d], E = (e) => {
  const t = {
    xsmall: "10px",
    small: "16px",
    medium: "20px",
    large: "26px",
    xlarge: "32px"
  };
  return e ? t[e] : t.medium;
}, h = s.div`
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  flex: 1 1 auto;
  max-width: 100%;
  font-size: ${({ size: e }) => E(e)};
  justify-content: space-evenly;
`, K = s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: .35em;
  border-radius: 50%;
  height: 3em;
  width: 3em;
  flex: 0 0 3em;
  ${({ disabled: e }) => e ? "opacity: .5;" : `
          cursor: pointer;
          transition: .2s;
          &:hover {
            opacity: .8;
          }
        `}
  ${({ theme: e }) => {
  var t, l;
  return `color: ${v.normalizeColor(
    ((l = (t = e.keypad) == null ? void 0 : t.key) == null ? void 0 : l.label) || "text",
    e
  )};`;
}}
  ${({ background: e }) => `background-color: ${e}`}
`, $ = ({
  keys: e = [],
  onChange: t,
  disabled: l = !1,
  size: m = "medium",
  theme: r
}) => {
  const [a, n] = f("");
  x(() => {
    t(a);
  }, [a]);
  const p = (o) => {
    o.value ? n((u) => u + o.value) : o.transform && n(o.transform);
  };
  return /* @__PURE__ */ i.jsx(h, { size: m, children: e.map((o) => /* @__PURE__ */ i.jsx(
    K,
    {
      disabled: l || (o.disabled ? o.disabled(a) : void 0),
      onClick: l ? void 0 : () => p(o),
      background: o.background ? o.background(r) : r.keypad.background,
      children: typeof o.label == "function" ? o.label(r) : o.label
    },
    typeof o.label == "function" ? o.value || "del" : o.label
  )) });
}, A = b($);
export {
  d as DEL_KEY,
  y as DOT_KEY,
  Y as FLOAT_KEYPAD,
  T as INT_KEYPAD,
  A as default
};
