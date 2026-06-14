import { j as e } from "../../node_modules/react/jsx-runtime.mjs";
import { useState as m } from "react";
import { Select as a } from "../../node_modules/grommet/components/Select/index.mjs";
import { withTheme as c } from "styled-components";
import { Box as r } from "../../node_modules/grommet/components/Box/index.mjs";
import { Text as p } from "../../node_modules/grommet/components/Text/index.mjs";
import x from "../../Icon/Icon.mjs";
const f = ({ value: t, placeholder: n, theme: s, ...l }) => {
  const [i, o] = m(!1);
  return /* @__PURE__ */ e.jsx(r, { children: /* @__PURE__ */ e.jsx(
    a,
    {
      icon: !1,
      margin: "none",
      plain: !0,
      onOpen: () => o(!0),
      onClose: () => o(!1),
      valueLabel: /* @__PURE__ */ e.jsxs(
        r,
        {
          margin: "none",
          overflow: "hidden",
          pad: { horizontal: "medium", vertical: "small" },
          direction: "row",
          align: "center",
          gap: "xsmall",
          children: [
            /* @__PURE__ */ e.jsx(p, { size: "small", children: t || n }),
            /* @__PURE__ */ e.jsx(
              x,
              {
                icon: i ? "chevron-up" : "chevron-down",
                size: "small",
                a11yTitle: "Toggle options",
                color: s.select.icons.color
              }
            )
          ]
        }
      ),
      ...l
    }
  ) });
}, v = c(f);
export {
  v as Select
};
