import{j as s}from"../assets/jsx-runtime.js";import{r as i}from"../useScreenInit.js";/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),w=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,r,o)=>o?o.toUpperCase():r.toLowerCase()),d=t=>{const e=w(t);return e.charAt(0).toUpperCase()+e.slice(1)},m=(...t)=>t.filter((e,r,o)=>!!e&&e.trim()!==""&&o.indexOf(e)===r).join(" ").trim(),b=t=>{for(const e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var j={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=i.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:r=2,absoluteStrokeWidth:o,className:a="",children:n,iconNode:u,...l},x)=>i.createElement("svg",{ref:x,...j,width:e,height:e,stroke:t,strokeWidth:o?Number(r)*24/Number(e):r,className:m("lucide",a),...!n&&!b(l)&&{"aria-hidden":"true"},...l},[...u.map(([f,h])=>i.createElement(f,h)),...Array.isArray(n)?n:[n]]));/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c=(t,e)=>{const r=i.forwardRef(({className:o,...a},n)=>i.createElement(v,{ref:n,iconNode:e,className:m(`lucide-${p(d(t))}`,`lucide-${t}`,o),...a}));return r.displayName=d(t),r};/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["path",{d:"M5 12h14",key:"1ays0h"}]],k=c("minus",g);/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],C=c("square",y);/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],W=c("x",N);function $({title:t,children:e,className:r="",icon:o,onClose:a}){return s.jsxs("div",{className:`bevel-window flex flex-col ${r}`,children:[s.jsxs("div",{className:"bg-gradient-to-r from-[#000080] to-[#1084d0] p-1 flex justify-between items-center select-none",children:[s.jsxs("div",{className:"flex items-center gap-2 text-white font-mono text-sm px-1",children:[o&&s.jsx("span",{className:"w-4 h-4 flex items-center justify-center",children:o}),s.jsx("span",{className:"font-bold tracking-wider",children:t})]}),s.jsxs("div",{className:"flex gap-1",children:[s.jsx("button",{className:"bevel-button w-5 h-5 flex items-center justify-center",children:s.jsx(k,{size:12,strokeWidth:3})}),s.jsx("button",{className:"bevel-button w-5 h-5 flex items-center justify-center",children:s.jsx(C,{size:10,strokeWidth:3})}),s.jsx("button",{className:"bevel-button w-5 h-5 flex items-center justify-center font-bold",onClick:a,children:s.jsx(W,{size:12,strokeWidth:3})})]})]}),s.jsx("div",{className:"p-4 bg-[#1a0f24] text-[#c0c8d8] flex-1 overflow-auto",children:e})]})}export{$ as W,c};
