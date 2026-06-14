"use strict";const l=require("../node_modules/react/jsx-runtime.js"),a=require("styled-components"),r=a.a`
  display: inline-block;
  flex: 0 0 auto;
  vertical-align: text-bottom;
  ${({size:o="medium",theme:s})=>{var i,n;return`
    font-size: ${((n=(i=s==null?void 0:s.text)==null?void 0:i[o])==null?void 0:n.size)||o};
  `}};
  ${({color:o,theme:s})=>{var i;return`${o?`color: ${(i=s==null?void 0:s.global)==null?void 0:i.colors[o]}`:""}`}};
  ${({theme:o})=>{var s;return o&&((s=o==null?void 0:o.icon)==null?void 0:s.extend)}};
`,$=({icon:o,size:s,a11yTitle:i,light:n,color:c})=>l.jsxRuntimeExports.jsx(r,{className:`fa${n?"l":""} fa-${o} fa-fw`,"aria-label":i,size:s,color:c}),t=a.withTheme($);module.exports=t;
