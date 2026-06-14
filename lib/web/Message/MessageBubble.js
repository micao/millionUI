"use strict";const t=require("../node_modules/react/jsx-runtime.js"),s=require("styled-components");require("../node_modules/grommet/utils/index.js");const i=require("../_virtual/index.js"),a=s.css`
  ${({theme:e})=>`color: ${i.__exports.normalizeColor(e.message&&e.message.color||"text",e)};`};
  ${({theme:e,color:r})=>`background-color: ${e.global.colors[r]||i.__exports.normalizeColor(e.message&&e.message.color||"control",e)}`};
`,n=s.div`
  position: relative;
  ${a};
  padding: 1rem;
  border-radius: ${({theme:e})=>e.message&&e.message.radius||".5rem"};
`,l=s.div`
  position: absolute;
  height: 1rem;
  width: 1rem;
  top: 100%;
  transform: translateY(-50%) rotate(45deg);
  ${({right:e})=>e?"right: 2rem;":"left: 2rem;"};
  ${a};
`,c=({right:e=!1,children:r,...o})=>t.jsxRuntimeExports.jsxs(n,{...o,children:[r,t.jsxRuntimeExports.jsx(l,{right:e,...o})]}),g=s.withTheme(c);module.exports=g;
