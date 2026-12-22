import{C as e,D as t,E as n,O as r,T as i,k as a,w as o}from"./main-rx2fRgRe.js";import{c as s,i as c,n as l,o as u,r as d,t as f}from"./sauces-aS1oDy36.js";var p=(e,t)=>`${n(t)}${e.pricing.draft?` planned`:``}`;function m(t,n,r){return e`<li class="order-row" data-order-row>
<div class="order-row__art" aria-hidden="true">${u(r,t,n,{group:c(t),sizes:`4.5rem`})??i(s(n.visual,{seed:n.id}))}</div>
<div class="order-row__body">
<h3 class="order-row__name">${n.name}</h3>
<p class="order-row__tag">${n.tagline}</p>
<p class="order-row__price">${p(t,a(t,n))}</p>
<p class="allergens">${f(n.contains)}</p>
</div>
${l(`slice`,n.id,n.name,a(t,n))}
</li>`}function h(t,n,i){return e`<li class="order-row order-row--sauce" data-order-row style="--sauce:${n.color}">
<div class="order-row__art order-row__art--sauce" aria-hidden="true">${d(n,i)}</div>
<div class="order-row__body">
<h3 class="order-row__name">${n.name}${n.seasonal?e` <span class="tag">Seasonal</span>`:``}</h3>
<p class="order-row__tag">${n.short}</p>
<p class="order-row__price">${p(t,r(t))}</p>
<p class="allergens">${f(n.contains)}</p>
</div>
${l(`sauce`,n.id,n.name,r(t))}
</li>`}var g=(e,n)=>o(t(e).map(t=>m(e,t,n))),_=(e,t)=>o(e.sauces.map(n=>h(e,n,t)));function v(e,t){let n=(e,t)=>{for(let n of document.querySelectorAll(e))n.innerHTML=t};n(`[data-order-slices]`,g(e,t).toString()),n(`[data-order-sauces]`,_(e,t).toString())}export{v as drawOrderMenu};