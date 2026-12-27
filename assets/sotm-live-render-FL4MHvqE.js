import{A as e,C as t,M as n,T as r,j as i,w as a}from"./main-qRn34WmE.js";import{S as o,g as s,h as c,m as l,v as u}from"./menu-core-yNut0Lj6.js";import{a as d}from"./sauces-CFCZcOVy.js";import{c as f,l as p,o as m,r as h}from"./parts-D3C3Dcmc.js";function g(e){return!!(e.SITE_FORMS&&e.SUPABASE_URL&&e.SUPABASE_ANON_KEY)}var _=e=>e.menu.monthBallot&&e.menu.monthBallot.weeks.length?e.menu.monthBallot:null,v=(e,t,n)=>d(e,t,{sizes:n});function y(e){let t=e.lastMonth;if(!t?.winnerId||s(t.month)!==e.menu.month)return null;let n=e.menu.recipesById.get(t.winnerId);return n&&n.category!==`anchor`?n:null}var b=(e,t)=>t.recipeIds.flatMap(t=>e.menu.recipesById.get(t)&&t!==y(e)?.id?[e.menu.recipesById.get(t)]:[]),x=(e,t)=>t.recipeIds.includes(y(e)?.id??``),S=`See its pizzas in the Slicio app.`,C=e=>`${e} ${e===1?`pizza`:`pizzas`}`,w=e=>`${e.week?`Week ${e.week} · `:``}${n(e.start)}`,T=r(`<svg class="bweek__lock" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`);function E(e,n,r,o){if(!n.revealed)return t`<li class="bweek bweek--locked" style="--i:${r}" data-reveal data-week="${n.start}">
<div class="bweek__head">
<span class="bweek__when">${w(n)}</span>
<span class="bweek__theme">${i(n.start)}</span>
<span class="bweek__count">Its pizzas join the ballot then.</span>
${T}
</div>
</li>`;if(n.unknown)return t`<li class="bweek bweek--locked" style="--i:${r}" data-reveal data-week="${n.start}">
<div class="bweek__head">
<span class="bweek__when">${w(n)}</span>
<span class="bweek__theme">${S}</span>
</div>
</li>`;let s=b(e,n);return t`<li class="bweek" style="--i:${r}" data-reveal data-week="${n.start}">
<details class="bweek__box"${o?t` open`:``}>
<summary class="bweek__head">
<span class="bweek__when">${w(n)}</span>
<span class="bweek__theme">${n.theme||`This week`}</span>
<span class="bweek__count">${C(s.length)}</span>
<span class="bweek__minis" aria-hidden="true">${a(s.map(t=>v(e,t,`42px`)))}</span>
<span class="faq__icon bweek__icon" aria-hidden="true"></span>
</summary>
<ul class="bweek__list">${a(s.map(n=>{let r=p({kind:`recipe`,recipe:n},e);return t`<li class="bpizza">
<span class="bpizza__art">${v(e,n,`70px`)}</span>
<span class="bpizza__text"><h3 class="bpizza__name">${f(e,r)}</h3><span class="bpizza__tag">${r.tagline}</span></span>
</li>`}))}</ul>
${x(e,n)?t`<p class="bweek__note">The Slice of the Month is from this week too. It is at the top of the ballot.</p>`:``}
</details>
</li>`}var D=(e,t)=>`Members vote for any pizza from ${c(e)}’s boards${t?`, or for ${c(u(e))}’s winner`:``}. Voting is in the Slicio app, ${o(e)}.`;function O(e,n){let r=p({kind:`recipe`,recipe:n},e);return t`<div class="bchamp" data-champion="${n.id}">
<span class="bpizza__art">${v(e,n,`70px`)}</span>
<span class="bpizza__text"><span class="bchamp__when">${c(u(e.menu.month))} winner</span><h3 class="bpizza__name">${f(e,r)}</h3><span class="bpizza__tag">${r.tagline}</span></span>
</div>`}function k(n){let{menu:r}=n,i=_(n),o=g(n.cfg)&&!!i?.candidates.length,s=y(n),l=i?i.weeks.filter(e=>e.revealed).at(-1)?.start:void 0,u=i?i.weeks.some(e=>!e.revealed):!1,d=c(r.month);return{empty:o||!i,html:t`<div class="wrap" data-sotm="candidates" data-sotm-at="${e(r.month,i,s?.id??null)}">
<h2 class="display-m" id="cand-title">${i?`The ${d} ballot`:`This month’s ballot`}</h2>
${i?t`<p class="candidates__window">${D(r.month,s)}${u?` A new week joins every Sunday at noon.`:``}</p>`:``}
${i&&s?O(n,s):``}
<ol class="ballot-weeks" aria-label="The weeks of ${d}">${a((i?.weeks??[]).map((e,t)=>E(n,e,t,e.start===l)))}</ol>
${r.isSample?t`<p class="sample-flag" role="note">Placeholder menu data. The real ballot is still being written.</p>`:``}
</div>`}}function A(e){let n=_(e)?`${c(e.menu.month)} ballot`:`Slice of the Month`;return t`<span data-sotm="eyebrow" data-sotm-at="${e.menu.month}">${n}</span>`}function j(e){let n=e.lastMonth;if(!n)return null;let r=c(n.month),i=c(s(n.month)),o=_(e)?c(e.menu.month):``,u=n.winnerId?e.menu.recipesById.get(n.winnerId):void 0,d=!!n.known,m=n=>{if(!n.length)return t``;let i=n.flatMap(t=>{let n=e.menu.recipesById.get(t);return n?[p({kind:`recipe`,recipe:n},e)]:[]});return t`<ul class="winner__ballot" aria-label="The ${r} ballot">${a(i.map(n=>t`<li>${f(e,n)}</li>`))}</ul>`},h;if(u){let n=p({kind:`recipe`,recipe:u},e);h=t`<div class="winner">
<div class="winner__art">${n.art}</div>
<div class="winner__copy">
<p class="winner__badge">${r} winner</p>
<h3 class="display-m winner__name">${f(e,n)}</h3>
<p class="lead">${n.tagline}.</p>
<p>Crust Club members picked it on the ${r} ballot in the Slicio app. It’s the Slice of the Month for ${i}.</p>
</div>
</div>`}else h=n.ballot&&d?t`<p class="lead">Nobody voted on the ${r} ballot, so there’s no ${r} winner. The Slice of the Month slot stays a member vote.</p>
${m(n.ballot)}`:n.ballot?t`<p class="lead">The ${r} winner shows here once the vote closes and is counted. No vote counts are shown, only the winner.</p>
${m(n.ballot)}`:t`<p class="lead">${o?`${o} is our first ballot`:`Our first ballot is coming`}. Its winner gets posted here once that vote closes, and it comes back as the Slice of the Month for the whole next month.</p>`;let g=u?`The ${r} winner`:n.ballot?d?`No ${r} winner`:`${r}’s winner: coming soon`:`First winner: coming soon`;return t`<div data-sotm="last" data-sotm-at="${l(n.month,u?.id??null,d)}">
<p class="eyebrow">Last month</p>
<h2 class="display-m" id="last-title">${g}</h2>
${h}
</div>`}function M(e,n,r){if(!n.revealed)return t`<li class="hweek hweek--locked" style="--i:${r}" data-reveal><span class="hweek__when">${w(n)}</span><span class="hweek__theme">${i(n.start)}</span>${T}</li>`;if(n.unknown)return t`<li class="hweek hweek--locked" style="--i:${r}" data-reveal><span class="hweek__when">${w(n)}</span><span class="hweek__theme">${S}</span></li>`;let a=b(e,n),o=a[0];return t`<li class="hweek" style="--i:${r}" data-reveal>
<span class="hweek__when">${w(n)}</span>
<span class="hweek__theme">${n.theme||`This week`}</span>
${o?t`<span class="hweek__minis" aria-hidden="true">${v(e,o,`46px`)}</span>`:``}
<span class="hweek__names">${a.map(e=>e.name).join(` · `)}</span>
</li>`}function N(n){let{menu:r}=n,i=_(n),o=y(n);return{empty:!i,html:t`<div data-sotm="home-ballot" data-sotm-at="${e(r.month,i,o?.id??null)}">
${i&&o?t`<p class="hweek hweek--champ" data-champion="${o.id}"><span class="hweek__when">${c(u(r.month))} winner</span><span class="hweek__theme">${o.name}</span><span class="hweek__minis" aria-hidden="true">${v(n,o,`46px`)}</span></p>`:``}
<ol class="sotm__weeks">${a((i?.weeks??[]).map((e,t)=>M(n,e,t)))}</ol>
<p class="sotm__fine">${i?D(r.month,o):``}</p>
</div>`}}[`(function(){try{var w=window.slicioWeek,t=Date.now(),b=JSON.parse(document.getElementById('sotm-baked').textContent),p={},a,i,c,d,m;`,`a=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'2-digit'}).formatToParts(new Date(t));`,`for(i=0;i<a.length;i++)p[a[i].type]=a[i].value;c=p.year+'-'+p.month;d=w&&w.menuDay?w.menuDay(t):null;`,`m=w&&w.shows&&w.shows(t)&&b.nextMonth?b.nextMonth:b.month;`,`if(m&&(c!==m||(d&&d.slice(0,7)!==m)))document.documentElement.classList.add('sotm-pending')}catch(e){}})();`].join(``);function P(e,t,n){return{cfg:{SUPABASE_URL:`https://ryfkixeedzsusjilkbcv.supabase.co`,SUPABASE_ANON_KEY:`sb_publishable_CSJqPLz9NTRGRKtz6glsGw_HRm0Rk1M`,WAITLIST_FORM_URL:``,CATERING_FORM_URL:``,SITE_URL:`https://sliciopizza.com/`,APP_INSTALL_URL:`https://apps.apple.com/us/app/slicio/id6822590650`,APP_STORE_ID:`6822590650`,CONTACT_EMAIL:`sliciopizza@gmail.com`,SITE_FORMS:!1,EMAIL_SIGN_IN:!1,PASSWORD_SIGN_IN:!0,PASSWORD_RESET:!1,APPLE_WEB_SIGN_IN:!0,INDEXABLE:!0,UMAMI_WEBSITE_ID:`e21ee1cf-b9c6-4207-ae83-cb3e0c432fba`,TURNSTILE_SITE_KEY:``,SHOW_PLANNED_PRICES:!1,ORDERING:!1},menu:{isSample:e.sample,month:t.month,recipesById:n,saucesById:new Map(e.sauces.map(e=>[e.id,e])),sauces:e.sauces,pricing:e.pricing,monthBallot:t.view??null},page:e.page,built:new Date,slicePages:new Set(e.slicePages),lastMonth:{month:t.last,ballot:t.lastBallot===void 0?[]:t.lastBallot,winnerId:t.lastWinner,known:t.lastKnown}}}function F(e,t){let n=document.createElement(`template`);n.innerHTML=t.trim();let r=[...n.content.childNodes],i=new Map([...e.querySelectorAll(`[data-week]`)].flatMap(e=>{let t=e.querySelector(`details`);return t?[[e.dataset.week,t.open]]:[]}));for(let e of r)if(e instanceof HTMLElement){e.hasAttribute(`data-reveal`)&&e.classList.add(`is-in`);for(let t of e.querySelectorAll(`[data-reveal]`))t.classList.add(`is-in`);for(let t of e.querySelectorAll(`[data-week]`)){let e=t.querySelector(`details`);e&&i.has(t.dataset.week)&&(e.open=i.get(t.dataset.week))}}e.replaceWith(...r)}function I(e,t,n,r){let i=P(e,t,n),a=t.slotWinner?n.get(t.slotWinner):void 0,o=a?{kind:`sotm`,month:t.slotVote,winner:a}:{kind:`sotm`,month:t.slotVote};for(let e of r){let t=e.dataset.sotmPlace??``;switch(e.dataset.sotm){case`lineup`:F(e,m(o,Number(t)||0,i).toString());break;case`board`:F(e,h(o,t,i).toString());break;case`eyebrow`:F(e,A(i).toString());break;case`last`:{let t=j(i);t&&F(e,t.toString());break}case`candidates`:{let t=k(i);t.empty||F(e,t.html.toString());break}case`home-ballot`:{let t=N(i);t.empty||F(e,t.html.toString());break}}}}export{I as drawSotm};