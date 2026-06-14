"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const i=require("../node_modules/react/jsx-runtime.js"),u=require("react"),a=require("styled-components");require("../node_modules/grommet/utils/index.js");const b=require("../Icon/Icon.js"),g=require("../_virtual/index.js"),d=[{label:"0",value:"0"},...[...Array(9).keys()].map(e=>({label:String(e+1),value:String(e+1)}))],s={label:e=>i.jsxRuntimeExports.jsx(b,{icon:"backspace",color:e.keypad.keys.del.icon.color,a11yTitle:"Delete"}),transform:e=>e.length>0?e.slice(0,-1):e,color:"error"},p={label:".",value:".",disabled:e=>/\./g.test(e)},E=[...d,s],_=[...d,p,s],v=e=>{const o={xsmall:"10px",small:"16px",medium:"20px",large:"26px",xlarge:"32px"};return e?o[e]:o.medium},K=a.div`
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  flex: 1 1 auto;
  max-width: 100%;
  font-size: ${({size:e})=>v(e)};
  justify-content: space-evenly;
`,$=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: .35em;
  border-radius: 50%;
  height: 3em;
  width: 3em;
  flex: 0 0 3em;
  ${({disabled:e})=>e?"opacity: .5;":`
          cursor: pointer;
          transition: .2s;
          &:hover {
            opacity: .8;
          }
        `}
  ${({theme:e})=>{var o,r;return`color: ${g.__exports.normalizeColor(((r=(o=e.keypad)==null?void 0:o.key)==null?void 0:r.label)||"text",e)};`}}
  ${({background:e})=>`background-color: ${e}`}
`,j=({keys:e=[],onChange:o,disabled:r=!1,size:x="medium",theme:l})=>{const[n,c]=u.useState("");u.useEffect(()=>{o(n)},[n]);const m=t=>{t.value?c(f=>f+t.value):t.transform&&c(t.transform)};return i.jsxRuntimeExports.jsx(K,{size:x,children:e.map(t=>i.jsxRuntimeExports.jsx($,{disabled:r||(t.disabled?t.disabled(n):void 0),onClick:r?void 0:()=>m(t),background:t.background?t.background(l):l.keypad.background,children:typeof t.label=="function"?t.label(l):t.label},typeof t.label=="function"?t.value||"del":t.label))})},y=a.withTheme(j);exports.DEL_KEY=s;exports.DOT_KEY=p;exports.FLOAT_KEYPAD=_;exports.INT_KEYPAD=E;exports.default=y;
