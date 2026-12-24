import{C as e,D as t,E as n,O as r,k as i,w as a}from"./main-BP3b5B-w.js";import{n as o,o as s,r as c,t as l}from"./sauces-DP9OUX7C.js";var u=(e,t)=>`${n(t)}${e.pricing.draft?` planned`:``}`;function d(t,n,r){return e`<li class="order-row" data-order-row>
<div class="order-row__art" aria-hidden="true">${s(r,n,{sizes:`4.5rem`})}</div>
<div class="order-row__body">
<h3 class="order-row__name">${n.name}</h3>
<p class="order-row__tag">${n.tagline}</p>
<p class="order-row__price">${u(t,i(t,n))}</p>
<p class="allergens">${l(n.contains)}</p>
</div>
${o(`slice`,n.id,n.name,i(t,n))}
</li>`}function f(t,n,i){return e`<li class="order-row order-row--sauce" data-order-row style="--sauce:${n.color}">
<div class="order-row__art order-row__art--sauce" aria-hidden="true">${c(n,i)}</div>
<div class="order-row__body">
<h3 class="order-row__name">${n.name}${n.seasonal?e` <span class="tag">Seasonal</span>`:``}</h3>
<p class="order-row__tag">${n.short}</p>
<p class="order-row__price">${u(t,r(t))}</p>
<p class="allergens">${l(n.contains)}</p>
</div>
${o(`sauce`,n.id,n.name,r(t))}
</li>`}var p=(e,n)=>a(t(e).map(t=>d(e,t,n))),m=(e,t)=>a(e.sauces.map(n=>f(e,n,t)));function h(e,t){let n=(e,t)=>{for(let n of document.querySelectorAll(e))n.innerHTML=t};n(`[data-order-slices]`,p(e,t).toString()),n(`[data-order-sauces]`,m(e,t).toString())}export{h as drawOrderMenu};