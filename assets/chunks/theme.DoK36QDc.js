const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/VPLocalSearchBox.CV4vmNpR.js","assets/chunks/framework.CL6qfBLL.js","assets/chunks/dist.Cype9Avr.js","assets/chunks/vs.BZ3oYRXh.js","assets/chunks/rolldown-runtime.BLXQ4ufn.js","assets/chunks/editor.api.Cso-aeg8.js"])))=>i.map(i=>d[i]);
import{n as e,r as t,t as n}from"./rolldown-runtime.BLXQ4ufn.js";import{$ as W,A as i,At as a,B as o,Bt as s,C as c,Ct as l,D as u,Dt as d,Et as f,F as p,Ft as m,G as h,Gt as g,H as _,Ht as v,I as y,Jt as ee,Kt as b,Mt as x,Nt as te,O as S,Ot as C,Pt as w,Q,R,Rt as ne,St as D,T,Tt as k,U as re,Ut as A,V as ie,Vt as j,Wt as ae,Yt as M,Z as oe,_ as N,_t as P,at as F,bt as se,ct as I,d as L,dt as ce,ft as E,g as le,gt as ue,ht as O,it as B,jt as V,kt as de,lt as fe,m as pe,mt as H,nt as U,p as me,pt as r,q as he,qt as G,r as K,rt as q,st as ge,t as _e,tt as J,ut as et,vt as Y,wt as X,x as tt,xt as Z,yt as nt,z,zt as rt}from"./framework.CL6qfBLL.js";import{t as it}from"./assets.DrYx0FQW.js";var $=tt;function at(e){return e.startsWith(`/`)?e:`/${e}`}function ot(e,t,n){return n===void 0?!!e&&o(e)||t===`_blank`:n}function st(e){let{pathname:t,search:n,hash:r,protocol:i}=new URL(e,`http://a.com`);if(o(e)||e.startsWith(`#`)||!i.startsWith(`http`)||!h(t))return e;let{site:a}=$(),s=t.endsWith(`/`)||t.endsWith(`.html`)?e:e.replace(/(?:(^\.+)\/)?.*$/,`$1${t.replace(/(\.md)?$/,a.value.cleanUrls?``:`.html`)}${n}${r}`);if(_(a.value.base)&&!a.value.cleanUrls){let e=s.replace(/[?#].*$/,``);e.endsWith(`/`)&&(s=e+`index.html`+s.slice(e.length))}return N(s)}function ct(e,t){if(Array.isArray(e))return ut(e);if(e==null)return[];t=at(t);let n=Object.keys(e).sort((e,t)=>t.split(`/`).length-e.split(`/`).length).find(e=>t.startsWith(at(e))),r=n?e[n]??[]:[];return Array.isArray(r)?ut(r):ut(r.items,r.base)}function lt(e,t,n,r=!1){return Array.isArray(n)?n.some(n=>lt(e,t,n,r)):n.link&&z(e,t,n.link,!1,r)?!0:n.items?lt(e,t,n.items,r):!1}function ut(e,t){return[...e].map(e=>{let n={...e},r=n.base||t;return r&&n.link&&!o(n.link)&&(n.link=r+n.link.replace(/^\//,r.endsWith(`/`)?``:`/`)),n.items&&=ut(n.items,r),n})}var dt=/\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/,ft=[];function pt(e){return typeof e.outline==`object`&&!Array.isArray(e.outline)&&e.outline.label||`On this page`}var mt=j(!1);function ht(e){let t=L(),n=j(!1),r=J(()=>e.value.collapsed!=null),i=J(()=>!!e.value.link),a=j(!1),o=j(!1);function s(r=!1){e.value.link?a.value=z(t.data.relativePath,t.hash,e.value.link,!1,r):a.value=!1,a.value?(o.value=!0,O(()=>n.value=!1)):e.value.items?(o.value=lt(t.data.relativePath,t.hash,e.value.items,r),o.value&&O(()=>n.value=!1)):o.value=!1}s(!0),V([e,t],()=>s()),Y(()=>s());let c=J(()=>e.value.link?z(t.data.relativePath,t.hash,e.value.link):!1),l=J(()=>!!(e.value.items&&e.value.items.length));return x(()=>{n.value=!!(r.value&&e.value.collapsed)}),{collapsed:n,collapsible:r,isLink:i,isActiveLink:a,isCurrentLink:c,hasActiveLink:o,hasChildren:l,toggle:function(){r.value&&(n.value=!n.value)}}}var gt=A([]),_t=A([]),en=u(`(min-width: 60rem)`);function tn(){let{frontmatter:e,theme:t}=$(),n=J(()=>!!(e.value.isHome??e.value.layout===`home`)),r=J(()=>e.value.sidebar!==!1&&_t.value.length>0&&!n.value),i=J(()=>r.value&&en.value),a=J(()=>r.value?function(e){let t=[],n=0;for(let r of e){if(r.items){n=t.push(r);continue}let e=t[n];e||(e={items:[]},t.push(e)),e.items?.push(r)}return t}(_t.value):[]),o=J(()=>n.value?!1:e.value.aside==null?t.value.aside!==!1:!!e.value.aside),s=J(()=>o.value?e.value.aside==null?t.value.aside===`left`:e.value.aside===`left`:!1),c=J(()=>gt.value.length>0);return{isHome:n,sidebar:v(_t),sidebarGroups:a,hasSidebar:r,isSidebarEnabled:i,hasAside:o,leftAside:s,headers:v(gt),hasLocalNav:c}}function nn({closeSidebar:e}){let{theme:t,page:n,frontmatter:r}=$();V(()=>[n.value.relativePath,t.value.sidebar],([e,t])=>{let n=t?ct(t,e):[];JSON.stringify(n)!==JSON.stringify(_t.value)&&(_t.value=n)},{immediate:!0,deep:!0,flush:`sync`}),pe(()=>{gt.value=function(e){return function(e,t){if(t===!1)return[];let n=(typeof t==`object`&&!Array.isArray(t)?t.level:t)||2,[r,i]=typeof n==`number`?[n,n]:n===`deep`?[2,6]:n;return function(e,t,n){ft.length=0;let r=[],i=[];return e.forEach(e=>{let a={...e,children:[]},o=i[i.length-1];for(;o&&o.level>=a.level;)i.pop(),o=i[i.length-1];a.element.classList.contains(`ignore-header`)||o&&`shouldIgnore`in o?i.push({level:a.level,shouldIgnore:!0}):a.level>n||a.level<t||(ft.push({element:a.element,link:a.link}),o?o.children.push(a):r.push(a),i.push(a))}),r}(e,r,i)}([...document.querySelectorAll(`.VPDoc h1, .VPDoc h2, .VPDoc h3, .VPDoc h4, .VPDoc h5, .VPDoc h6`)].filter(e=>e.id&&e.hasChildNodes()).map(e=>{let t=Number(e.tagName[1]);return{element:e,title:function(e){let t=``;for(let n of e.childNodes)if(n.nodeType===1){if(dt.test(n.className))continue;t+=n.textContent}else n.nodeType===3&&(t+=n.textContent);return t.trim()}(e),link:`#`+e.id,level:t}}),e)}(r.value.outline??t.value.outline)});let i=L();V(()=>i.path,e),V(en,e),function(e){let t;x(()=>{t=mt.value?document.activeElement:void 0}),Y(()=>{window.addEventListener(`keyup`,n)}),nt(()=>{window.removeEventListener(`keyup`,n)});function n(n){n.key===`Escape`&&mt.value&&(e(),t?.focus())}}(e)}var rn=Symbol(`layout-info`),an={__name:`VPBadge`,props:{text:{type:String,required:!1},type:{type:String,required:!1,default:`tip`}},setup(e){return(t,n)=>(Z(),F(`span`,{class:G([`VPBadge`,e.type]),dir:`auto`},[X(t.$slots,`default`,{},()=>[ge(M(e.text),1)])],2))}},on={key:0,class:`VPBackdrop`},sn=K({__name:`VPBackdrop`,props:{show:{type:Boolean,required:!0}},setup(e){return(t,n)=>(Z(),q(he,{name:`fade`},{default:w(()=>[e.show?(Z(),F(`div`,on)):B(``,!0)]),_:1}))}},[[`__scopeId`,`data-v-cbc1b13d`]]);function cn({linkToCorrespondingPage:e=!1}={}){let t=$(),n=L(),{site:r,localeIndex:i}=t,a=J(()=>({label:r.value.locales[i.value]?.label,link:r.value.locales[i.value]?.link||(i.value===`root`?`/`:`/${i.value}/`)}));return{currentLang:a,localeLinks:J(()=>Object.entries(r.value.locales).flatMap(([r,i])=>a.value.label===i.label?[]:{text:i.label,link:ln(t,n,{targetLocale:r,targetLocaleLink:i.link||(r===`root`?`/`:`/${r}/`),currentLocaleLink:a.value.link,linkToCorrespondingPage:e}),lang:i.lang,dir:i.dir}))}}function ln(e,t,{targetLocale:n,targetLocaleLink:r,currentLocaleLink:i,linkToCorrespondingPage:a}){let{site:o,theme:s}=e,c=s.value.i18nRouting;return a&&typeof c==`function`?c(e,t,n):function(e,t,n,r){return t?e.replace(/\/$/,``)+at(n.replace(/(^|\/)index\.md$/,`$1`).replace(/\.md$/,r?`.html`:``)):e}(r,c!==!1&&a,t.data.relativePath.slice(i.length-1),!o.value.cleanUrls)+t.query+t.hash}var un={class:`NotFound`},dn={class:`code`},fn={class:`title`},pn={class:`quote`},mn={class:`action`},hn=[`href`,`aria-label`],gn=K({__name:`NotFound`,setup(e){let{theme:t}=$(),{currentLang:n}=cn();return(e,r)=>(Z(),F(`div`,un,[U(`p`,dn,M(b(t).notFound?.code??`404`),1),U(`h1`,fn,[U(`bdi`,null,M(b(t).notFound?.title??`PAGE NOT FOUND`),1)]),r[0]||=U(`div`,{class:`divider`},null,-1),U(`blockquote`,pn,[U(`bdi`,null,M(b(t).notFound?.quote??`But if you don't change your direction, and if you keep looking, you may end up where you are heading.`),1)]),U(`div`,mn,[U(`a`,{class:`link`,href:b(N)(b(t).notFound?.link??b(n).link),"aria-label":b(t).notFound?.linkLabel??`go to home`},[U(`bdi`,null,M(b(t).notFound?.linkText??`Take me home`),1)],8,hn)])]))}},[[`__scopeId`,`data-v-aaca58ce`]]),_n={class:`VPDocAsideCarbonAds`},er={__name:`VPDocAsideCarbonAds`,props:{carbonAds:{type:Object,required:!0}},setup(e){let t=()=>null;return(n,r)=>(Z(),F(`div`,_n,[I(b(t),{"carbon-ads":e.carbonAds},null,8,[`carbon-ads`])]))}},tr=[`href`,`title`],nr=K({__name:`VPDocOutlineItem`,props:{headers:{type:Array,required:!0},root:{type:Boolean,required:!1}},setup(e){return(t,n)=>{let r=k(`VPDocOutlineItem`,!0);return Z(),F(`ul`,{class:G([`VPDocOutlineItem`,e.root?`root`:`nested`])},[(Z(!0),F(W,null,l(e.headers,({children:e,link:t,title:n})=>(Z(),F(`li`,null,[U(`a`,{class:`outline-link`,href:t,title:n},[U(`bdi`,null,M(n),1)],8,tr),e?.length?(Z(),q(r,{key:0,headers:e},null,8,[`headers`])):B(``,!0)]))),256))],2)}}},[[`__scopeId`,`data-v-e0e8121f`]]),rr={class:`content`},ir={"aria-level":`2`,class:`outline-title`,id:`doc-outline-aria-label`,role:`heading`},ar=K({__name:`VPDocAsideOutline`,setup(e){let{theme:t}=$(),n=a(`container`),r=a(`marker`),{headers:i,hasLocalNav:o}=tn();return function(e,t){let n=u(`(min-width: 80rem)`),r=function(e,t){let n,r=!1;return()=>{n&&clearTimeout(n),r?n=window.setTimeout(e,t):(e(),(r=!0)&&window.setTimeout(()=>r=!1,t))}}(s,100),i=null,a=!1;Y(()=>{requestAnimationFrame(s),window.addEventListener(`scroll`,r),e.value?.addEventListener(`click`,o)}),se(()=>{c(location.hash)}),nt(()=>{window.removeEventListener(`scroll`,r)});function o(e){if(!n.value)return;let t=e.target instanceof Element?e.target.closest(`a`)?.hash:null;t&&(a=!0,c(t))}function s(){if(!n.value)return;if(a){a=!1;return}let e=window.scrollY,t=window.innerHeight,r=document.body.offsetHeight,i=e+t-r>=0,o=ft.map(({element:e,link:t})=>({link:t,top:function(e){let t=0;for(;e!==document.body;){if(e===null)return NaN;t+=e.offsetTop,e=e.offsetParent}return t}(e),scrollMarginTop:Number.parseFloat(getComputedStyle(e).scrollMarginTop)||0})).filter(({top:e})=>!Number.isNaN(e)).sort((e,t)=>e.top-t.top);if(!o.length||e<1){c(null);return}if(i){c(o.at(-1)?.link??null);return}let s=null;for(let{link:t,top:n,scrollMarginTop:r}of o){if(n>e+r+4)break;s=t}c(s)}function c(n){let r=n==null?null:e.value?.querySelector(`a[href$="${decodeURIComponent(n)}"]`)??null;r!==i&&(i?.classList.remove(`active`),i=r,r?(r.classList.add(`active`),t.value&&(t.value.style.top=r.offsetTop+(r.offsetParent?.offsetTop??0)+(r.offsetHeight-t.value.offsetHeight)/2+`px`,t.value.style.opacity=`1`),r.scrollIntoView({block:`nearest`,behavior:`smooth`})):t.value&&(t.value.style.top=``,t.value.style.opacity=`0`))}}(n,r),(e,a)=>(Z(),F(`nav`,{"aria-labelledby":`doc-outline-aria-label`,class:G([`VPDocAsideOutline`,{"has-outline":b(o)}]),ref_key:`container`,ref:n},[U(`div`,rr,[U(`div`,{class:`outline-marker`,ref_key:`marker`,ref:r},null,512),U(`div`,ir,M(b(pt)(b(t))),1),I(nr,{headers:b(i),root:!0},null,8,[`headers`])])],2))}},[[`__scopeId`,`data-v-a66a529d`]]),or={class:`VPDocAside`},sr=K({__name:`VPDocAside`,setup(e){let{theme:t}=$();return(e,n)=>(Z(),F(`div`,or,[X(e.$slots,`aside-top`,{},void 0,!0),X(e.$slots,`aside-outline-before`,{},void 0,!0),I(ar),X(e.$slots,`aside-outline-after`,{},void 0,!0),n[0]||=U(`div`,{class:`spacer`},null,-1),X(e.$slots,`aside-ads-before`,{},void 0,!0),b(t).carbonAds?(Z(),q(er,{key:0,"carbon-ads":b(t).carbonAds},null,8,[`carbon-ads`])):B(``,!0),X(e.$slots,`aside-ads-after`,{},void 0,!0),X(e.$slots,`aside-bottom`,{},void 0,!0)]))}},[[`__scopeId`,`data-v-117643ad`]]),cr={class:`VPLastUpdated`},lr=[`datetime`],ur=K({__name:`VPDocFooterLastUpdated`,setup(e){let{theme:t,page:n,lang:r}=$(),{language:i}=S(),o=a(`timeRef`),s=J(()=>new Date(n.value.lastUpdated)),c=J(()=>s.value.toISOString()),l=A(``);return Y(()=>{x(()=>{let e=t.value.lastUpdated?.formatOptions?.forceLocale?r.value:i.value;l.value=new Intl.DateTimeFormat(e,t.value.lastUpdated?.formatOptions??{dateStyle:`medium`,timeStyle:`medium`}).format(s.value),e&&r.value!==e?o.value?.setAttribute(`lang`,e):o.value?.removeAttribute(`lang`)})}),(e,n)=>(Z(),F(`p`,cr,[U(`bdi`,null,M(b(t).lastUpdated?.text||`Last updated`)+`:`,1),U(`time`,{ref_key:`timeRef`,ref:o,dir:`auto`,datetime:c.value},M(l.value),9,lr)]))}},[[`__scopeId`,`data-v-6043a0aa`]]),dr=K({__name:`VPLink`,props:{tag:{type:String,required:!1},href:{type:String,required:!1},noIcon:{type:Boolean,required:!1},external:{type:Boolean,required:!1,default:void 0},target:{type:String,required:!1},rel:{type:String,required:!1}},setup(e){let t=e,n=J(()=>t.tag??(t.href?`a`:`span`)),r=J(()=>ot(t.href,t.target,t.external));return(t,i)=>(Z(),q(f(n.value),{class:G([`VPLink`,{link:e.href,"vp-external-link-icon":r.value,"no-icon":e.noIcon}]),href:e.href?b(st)(e.href):void 0,target:e.target??(r.value?`_blank`:void 0),rel:e.rel??(r.value?`noreferrer`:void 0)},{default:w(()=>[X(t.$slots,`default`,{},void 0,!0)]),_:3},8,[`class`,`href`,`target`,`rel`]))}},[[`__scopeId`,`data-v-e389e67b`]]),fr={key:0,class:`VPDocFooter`},pr={key:0,class:`edit-info`},mr={key:0,class:`edit-link`},hr={key:1,class:`last-updated`},gr={key:1,class:`prev-next`,"aria-labelledby":`doc-footer-aria-label`},_r={class:`pager`},ei=[`innerHTML`],ti={class:`title`},ni=[`innerHTML`],ri={class:`pager`},ii=[`innerHTML`],ai={class:`title`},oi=[`innerHTML`],si=K({__name:`VPDocFooter`,setup(e){let{theme:t,page:n,frontmatter:r}=$(),i=function(){let{theme:e,page:t}=$();return J(()=>{let{text:n=`Edit this page`,pattern:r=``}=e.value.editLink||{},i;return i=typeof r==`function`?r(t.value):r.replace(/:path/g,t.value.filePath),{url:i,text:n}})}(),a=function(){let{theme:e,page:t,frontmatter:n}=$();return J(()=>{let r=function(e,t){let n=new Set;return e.filter(e=>{let r=t(e);return!n.has(r)&&n.add(r)})}(function(e){let t=[];function n(e){for(let r of e)r.text&&r.link&&t.push({text:r.text,link:r.link,docFooterText:r.docFooterText,rel:r.rel,target:r.target}),r.items&&n(r.items)}return n(e),t}(ct(e.value.sidebar,t.value.relativePath)),e=>re(e.link)),i=r.findIndex(e=>z(t.value.relativePath,``,e.link,!1,!0)),a=e.value.docFooter?.prev===!1&&!n.value.prev||n.value.prev===!1,o=e.value.docFooter?.next===!1&&!n.value.next||n.value.next===!1;return{prev:a?void 0:{text:(typeof n.value.prev==`string`?n.value.prev:typeof n.value.prev==`object`?n.value.prev.text:void 0)??r[i-1]?.docFooterText??r[i-1]?.text,link:(typeof n.value.prev==`object`?n.value.prev.link:void 0)??r[i-1]?.link,target:(typeof n.value.prev==`object`?n.value.prev.target:void 0)??r[i-1]?.target,rel:(typeof n.value.prev==`object`?n.value.prev.rel:void 0)??r[i-1]?.rel},next:o?void 0:{text:(typeof n.value.next==`string`?n.value.next:typeof n.value.next==`object`?n.value.next.text:void 0)??r[i+1]?.docFooterText??r[i+1]?.text,link:(typeof n.value.next==`object`?n.value.next.link:void 0)??r[i+1]?.link,target:(typeof n.value.next==`object`?n.value.next.target:void 0)??r[i+1]?.target,rel:(typeof n.value.next==`object`?n.value.next.rel:void 0)??r[i+1]?.rel}}})}(),o=J(()=>t.value.editLink&&r.value.editLink!==!1),s=J(()=>n.value.lastUpdated),c=J(()=>o.value||s.value||a.value.prev||a.value.next);return(e,n)=>c.value?(Z(),F(`footer`,fr,[X(e.$slots,`doc-footer-before`,{},void 0,!0),o.value||s.value?(Z(),F(`div`,pr,[o.value?(Z(),F(`div`,mr,[I(dr,{class:`edit-link-button`,href:b(i).url,"no-icon":!0},{default:w(()=>[n[0]||=U(`span`,{class:`vpi-square-pen edit-link-icon`},null,-1),ge(` `+M(b(i).text),1)]),_:1},8,[`href`])])):B(``,!0),s.value?(Z(),F(`div`,hr,[I(ur)])):B(``,!0)])):B(``,!0),b(a).prev?.link||b(a).next?.link?(Z(),F(`nav`,gr,[n[1]||=U(`span`,{class:`visually-hidden`,id:`doc-footer-aria-label`},`Pager`,-1),U(`div`,_r,[b(a).prev?.link?(Z(),q(dr,{key:0,class:`pager-link prev`,href:b(a).prev.link,target:b(a).prev.target,rel:b(a).prev.rel},{default:w(()=>[U(`span`,{class:`desc`,innerHTML:b(t).docFooter?.prev||`Previous page`},null,8,ei),U(`span`,ti,[U(`bdi`,{innerHTML:b(a).prev.text},null,8,ni)])]),_:1},8,[`href`,`target`,`rel`])):B(``,!0)]),U(`div`,ri,[b(a).next?.link?(Z(),q(dr,{key:0,class:`pager-link next`,href:b(a).next.link,target:b(a).next.target,rel:b(a).next.rel},{default:w(()=>[U(`span`,{class:`desc`,innerHTML:b(t).docFooter?.next||`Next page`},null,8,ii),U(`span`,ai,[U(`bdi`,{innerHTML:b(a).next.text},null,8,oi)])]),_:1},8,[`href`,`target`,`rel`])):B(``,!0)])])):B(``,!0)])):B(``,!0)}},[[`__scopeId`,`data-v-d4be643d`]]),ci={class:`container`},li={class:`aside-container`},ui={class:`aside-content`},di={class:`content`},fi={class:`content-container`},pi={class:`main`},mi=K({__name:`VPDoc`,setup(e){let{theme:t,site:n}=$(),r=L(),{hasSidebar:i,hasAside:a,leftAside:o}=tn(),s=J(()=>(_(n.value.base)?`/`+r.path.slice(le().length):r.path).replace(/[./]+/g,`_`).replace(/_html$/,``));return(e,n)=>{let r=k(`Content`);return Z(),F(`div`,{class:G([`VPDoc`,{"has-sidebar":b(i),"has-aside":b(a)}])},[X(e.$slots,`doc-top`,{},void 0,!0),U(`div`,ci,[b(a)?(Z(),F(`div`,{key:0,class:G([`aside`,{"left-aside":b(o)}])},[n[0]||=U(`div`,{class:`aside-curtain`},null,-1),U(`div`,li,[U(`div`,ui,[I(sr,null,{"aside-top":w(()=>[X(e.$slots,`aside-top`,{},void 0,!0)]),"aside-bottom":w(()=>[X(e.$slots,`aside-bottom`,{},void 0,!0)]),"aside-outline-before":w(()=>[X(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":w(()=>[X(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":w(()=>[X(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":w(()=>[X(e.$slots,`aside-ads-after`,{},void 0,!0)]),_:3})])])],2)):B(``,!0),U(`div`,di,[U(`div`,fi,[X(e.$slots,`doc-before`,{},void 0,!0),U(`main`,pi,[I(r,{class:G([`vp-doc`,[s.value,b(t).externalLinkIcon&&`external-link-icon-enabled`]])},null,8,[`class`])]),I(si,null,{"doc-footer-before":w(()=>[X(e.$slots,`doc-footer-before`,{},void 0,!0)]),_:3}),X(e.$slots,`doc-after`,{},void 0,!0)])])]),X(e.$slots,`doc-bottom`,{},void 0,!0)],2)}}},[[`__scopeId`,`data-v-7c5b4cbc`]]),hi={},gi={class:`VPHomeContent vp-doc container`},_i=K(hi,[[`render`,function(e,t){return Z(),F(`div`,gi,[X(e.$slots,`default`,{},void 0,!0)])}],[`__scopeId`,`data-v-352af9d5`]]),ea=[`src`,`alt`],ta=K(Object.assign({inheritAttrs:!1},{__name:`VPImage`,props:{image:{type:[String,Object],required:!0},alt:{type:String,required:!1}},setup(e){return(t,n)=>{let r=k(`VPImage`,!0);return e.image?(Z(),F(W,{key:0},[typeof e.image==`string`||`src`in e.image?(Z(),F(`img`,H({key:0,class:`VPImage`},typeof e.image==`string`?t.$attrs:{...e.image,...t.$attrs},{src:b(N)(typeof e.image==`string`?e.image:e.image.src),alt:e.alt??(typeof e.image==`string`?``:e.image.alt||``)}),null,16,ea)):(Z(),F(W,{key:1},[I(r,H({class:`dark`,image:e.image.dark,alt:e.alt??e.image.alt},t.$attrs),null,16,[`image`,`alt`]),I(r,H({class:`light`,image:e.image.light,alt:e.alt??e.image.alt},t.$attrs),null,16,[`image`,`alt`])],64))],64)):B(``,!0)}}}),[[`__scopeId`,`data-v-ee2305b6`]]),na={class:`box`},ra={key:0,class:`icon`},ia=[`innerHTML`],aa={class:`title`},oa=[`innerHTML`],sa={key:3,class:`details`},ca=[`innerHTML`],la={key:4,class:`details`},ua=[`innerHTML`],da={key:5,class:`link-text`},fa={class:`link-text-value`},pa=K({__name:`VPFeature`,props:{icon:{type:[String,Object],required:!1},title:{type:String,required:!0},details:{type:String,required:!1},link:{type:String,required:!1},linkText:{type:String,required:!1},rel:{type:String,required:!1},target:{type:String,required:!1}},setup(e){return(t,n)=>(Z(),q(dr,{class:`VPFeature`,href:e.link,rel:e.rel,target:e.target,"no-icon":!0,tag:e.link?`a`:`div`},{default:w(()=>[U(`article`,na,[typeof e.icon==`object`&&e.icon.wrap?(Z(),F(`div`,ra,[I(ta,{image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,[`image`,`alt`,`height`,`width`])])):typeof e.icon==`object`?(Z(),q(ta,{key:1,image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,[`image`,`alt`,`height`,`width`])):e.icon?(Z(),F(`div`,{key:2,class:`icon`,innerHTML:e.icon},null,8,ia)):B(``,!0),U(`h2`,aa,[U(`bdi`,{innerHTML:e.title},null,8,oa)]),Array.isArray(e.details)?(Z(),F(`ul`,sa,[(Z(!0),F(W,null,l(e.details,e=>(Z(),F(`li`,{key:e},[U(`bdi`,{innerHTML:e},null,8,ca)]))),128))])):e.details?(Z(),F(`p`,la,[U(`bdi`,{innerHTML:e.details},null,8,ua)])):B(``,!0),e.linkText?(Z(),F(`div`,da,[U(`p`,fa,[U(`bdi`,null,M(e.linkText),1),n[0]||=ge(` `,-1),n[1]||=U(`span`,{class:`vpi-arrow-right link-text-icon`},null,-1)])])):B(``,!0)])]),_:1},8,[`href`,`rel`,`target`,`tag`]))}},[[`__scopeId`,`data-v-d3488d93`]]),ma={key:0,class:`VPFeatures`},ha={class:`container`},ga={class:`items`},_a=K({__name:`VPFeatures`,props:{features:{type:Array,required:!0}},setup(e){let t=e,n=J(()=>{let e=t.features.length;if(e){if(e===2)return`grid-2`;if(e===3)return`grid-3`;if(e%3==0)return`grid-6`;if(e>3)return`grid-4`}});return(t,r)=>e.features?(Z(),F(`div`,ma,[U(`div`,ha,[U(`ul`,ga,[(Z(!0),F(W,null,l(e.features,e=>(Z(),F(`li`,{key:e.title,class:G([`item`,[n.value]])},[I(pa,{icon:e.icon,title:e.title,details:e.details,link:e.link,"link-text":e.linkText,rel:e.rel,target:e.target},null,8,[`icon`,`title`,`details`,`link`,`link-text`,`rel`,`target`])],2))),128))])])])):B(``,!0)}},[[`__scopeId`,`data-v-aff0b625`]]),eo={__name:`VPHomeFeatures`,setup(e){let{frontmatter:t}=$();return(e,n)=>b(t).features?(Z(),q(_a,{key:0,class:`VPHomeFeatures`,features:b(t).features},null,8,[`features`])):B(``,!0)}},to=K({__name:`VPButton`,props:{tag:{type:String,required:!1},size:{type:String,required:!1,default:`medium`},theme:{type:String,required:!1,default:`brand`},text:{type:String,required:!1},href:{type:String,required:!1},target:{type:String,required:!1},rel:{type:String,required:!1}},setup(e){let t=e,n=J(()=>t.href&&y.test(t.href)),r=J(()=>t.tag||(t.href?`a`:`button`));return(i,a)=>(Z(),q(f(r.value),{class:G([`VPButton no-icon`,[e.size,e.theme]]),href:e.href?b(st)(e.href):void 0,target:t.target??(n.value?`_blank`:void 0),rel:t.rel??(n.value?`noreferrer`:void 0)},{default:w(()=>[X(i.$slots,`default`,{},()=>[ge(M(e.text),1)],!0)]),_:3},8,[`class`,`href`,`target`,`rel`]))}},[[`__scopeId`,`data-v-b26d7e87`]]),no={class:`container`},ro={class:`main`},io={class:`heading`},ao=[`innerHTML`],oo=[`innerHTML`],so={key:0,class:`tagline`},co=[`innerHTML`],lo={key:0,class:`actions`},uo={key:0,class:`image`},fo={class:`image-container`},po=K({__name:`VPHero`,props:{name:{type:String,required:!1},text:{type:String,required:!1},tagline:{type:String,required:!1},image:{type:[String,Object],required:!1},actions:{type:Array,required:!1}},setup(e){let{heroImageSlotExists:t}=E(rn,{heroImageSlotExists:J(()=>!1)});return(n,r)=>(Z(),F(`div`,{class:G([`VPHero`,{"has-image":e.image||b(t)}])},[U(`div`,no,[U(`div`,ro,[X(n.$slots,`home-hero-info-before`,{},void 0,!0),X(n.$slots,`home-hero-info`,{},()=>[U(`h1`,io,[e.name?(Z(),F(`span`,{key:0,dir:`auto`,innerHTML:e.name,class:`name clip`},null,8,ao)):B(``,!0),e.text?(Z(),F(`span`,{key:1,dir:`auto`,innerHTML:e.text,class:`text`},null,8,oo)):B(``,!0)]),e.tagline?(Z(),F(`p`,so,[U(`bdi`,{innerHTML:e.tagline},null,8,co)])):B(``,!0)],!0),X(n.$slots,`home-hero-info-after`,{},void 0,!0),e.actions?(Z(),F(`div`,lo,[X(n.$slots,`home-hero-actions-before-actions`,{},void 0,!0),(Z(!0),F(W,null,l(e.actions,e=>(Z(),F(`div`,{key:e.link,class:`action`},[I(to,{tag:`a`,size:`medium`,theme:e.theme,text:e.text,href:e.link,target:e.target,rel:e.rel},null,8,[`theme`,`text`,`href`,`target`,`rel`])]))),128))])):B(``,!0),X(n.$slots,`home-hero-actions-after`,{},void 0,!0)]),e.image||b(t)?(Z(),F(`div`,uo,[U(`div`,fo,[r[0]||=U(`div`,{class:`image-bg`},null,-1),X(n.$slots,`home-hero-image`,{},()=>[e.image?(Z(),q(ta,{key:0,class:`image-src`,image:e.image},null,8,[`image`])):B(``,!0)],!0)])])):B(``,!0)])],2))}},[[`__scopeId`,`data-v-a8344c8a`]]),mo={__name:`VPHomeHero`,setup(e){let{frontmatter:t}=$();return(e,n)=>b(t).hero?(Z(),q(po,{key:0,class:`VPHomeHero`,name:b(t).hero.name,text:b(t).hero.text,tagline:b(t).hero.tagline,image:b(t).hero.image,actions:b(t).hero.actions},{"home-hero-info-before":w(()=>[X(e.$slots,`home-hero-info-before`)]),"home-hero-info":w(()=>[X(e.$slots,`home-hero-info`)]),"home-hero-info-after":w(()=>[X(e.$slots,`home-hero-info-after`)]),"home-hero-actions-after":w(()=>[X(e.$slots,`home-hero-actions-after`)]),"home-hero-actions-before-actions":w(()=>[X(e.$slots,`home-hero-actions-before-actions`)]),"home-hero-image":w(()=>[X(e.$slots,`home-hero-image`)]),_:3},8,[`name`,`text`,`tagline`,`image`,`actions`])):B(``,!0)}},ho=K({__name:`VPHome`,setup(e){let{frontmatter:t,theme:n}=$();return(e,r)=>{let i=k(`Content`);return Z(),F(`div`,{class:G([`VPHome`,{"external-link-icon-enabled":b(n).externalLinkIcon}])},[X(e.$slots,`home-hero-before`,{},void 0,!0),I(mo,null,{"home-hero-info-before":w(()=>[X(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":w(()=>[X(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":w(()=>[X(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":w(()=>[X(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":w(()=>[X(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":w(()=>[X(e.$slots,`home-hero-image`,{},void 0,!0)]),_:3}),X(e.$slots,`home-hero-after`,{},void 0,!0),X(e.$slots,`home-features-before`,{},void 0,!0),I(eo),X(e.$slots,`home-features-after`,{},void 0,!0),b(t).markdownStyles===!1?(Z(),q(i,{key:1})):(Z(),q(_i,{key:0},{default:w(()=>[I(i)]),_:1}))],2)}}},[[`__scopeId`,`data-v-c6199a69`]]),go={},_o={class:`VPPage`},es=K(go,[[`render`,function(e,t){let n=k(`Content`);return Z(),F(`div`,_o,[X(e.$slots,`page-top`),I(n),X(e.$slots,`page-bottom`)])}]]),ts=K({__name:`VPContent`,setup(e){let{page:t,frontmatter:n}=$(),{isHome:r,hasSidebar:i}=tn();function a(e){return typeof f(e)!=`string`}return(e,o)=>(Z(),F(`div`,{class:G([`VPContent`,{"has-sidebar":b(i),"is-home":b(r)}]),id:`VPContent`},[b(t).isNotFound?X(e.$slots,`not-found`,{},()=>[I(gn)],!0,0):b(n).layout===`page`&&!a(`page`)?(Z(),q(es,{key:1},{"page-top":w(()=>[X(e.$slots,`page-top`,{},void 0,!0)]),"page-bottom":w(()=>[X(e.$slots,`page-bottom`,{},void 0,!0)]),_:3})):b(n).layout===`home`&&!a(`home`)?(Z(),q(ho,{key:2},{"home-hero-before":w(()=>[X(e.$slots,`home-hero-before`,{},void 0,!0)]),"home-hero-info-before":w(()=>[X(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":w(()=>[X(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":w(()=>[X(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":w(()=>[X(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":w(()=>[X(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":w(()=>[X(e.$slots,`home-hero-image`,{},void 0,!0)]),"home-hero-after":w(()=>[X(e.$slots,`home-hero-after`,{},void 0,!0)]),"home-features-before":w(()=>[X(e.$slots,`home-features-before`,{},void 0,!0)]),"home-features-after":w(()=>[X(e.$slots,`home-features-after`,{},void 0,!0)]),_:3})):(!b(n).layout||b(n).layout===`doc`)&&!a(`doc`)?(Z(),q(mi,{key:3},{"doc-top":w(()=>[X(e.$slots,`doc-top`,{},void 0,!0)]),"doc-bottom":w(()=>[X(e.$slots,`doc-bottom`,{},void 0,!0)]),"doc-footer-before":w(()=>[X(e.$slots,`doc-footer-before`,{},void 0,!0)]),"doc-before":w(()=>[X(e.$slots,`doc-before`,{},void 0,!0)]),"doc-after":w(()=>[X(e.$slots,`doc-after`,{},void 0,!0)]),"aside-top":w(()=>[X(e.$slots,`aside-top`,{},void 0,!0)]),"aside-outline-before":w(()=>[X(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":w(()=>[X(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":w(()=>[X(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":w(()=>[X(e.$slots,`aside-ads-after`,{},void 0,!0)]),"aside-bottom":w(()=>[X(e.$slots,`aside-bottom`,{},void 0,!0)]),_:3})):(Z(),q(f(b(n).layout||`doc`),{key:4}))],2))}},[[`__scopeId`,`data-v-9995aa1a`]]),ns={class:`container`},rs={key:0,class:`message`},is=[`innerHTML`],as={key:1,class:`copyright`},os=[`innerHTML`],ss=K({__name:`VPFooter`,setup(e){let{theme:t,frontmatter:n}=$(),{hasSidebar:r}=tn();return(e,i)=>b(t).footer&&b(n).footer!==!1?(Z(),F(`footer`,{key:0,class:G([`VPFooter`,{"has-sidebar":b(r)}])},[U(`div`,ns,[b(t).footer.message?(Z(),F(`p`,rs,[U(`bdi`,{innerHTML:b(t).footer.message},null,8,is)])):B(``,!0),b(t).footer.copyright?(Z(),F(`p`,as,[U(`bdi`,{innerHTML:b(t).footer.copyright},null,8,os)])):B(``,!0)])],2)):B(``,!0)}},[[`__scopeId`,`data-v-f871aebe`]]),cs=R&&(/iP(?:ad|hone|od)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1),ls=new Set([` `,`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),us={capture:!0,passive:!1};function ds(e){`touches`in e&&e.touches.length>1||function(e){let t=e instanceof Element?e:null;for(;t&&t!==document.body;){let{overflowX:e,overflowY:n}=getComputedStyle(t);if((n===`auto`||n===`scroll`)&&t.scrollHeight>t.clientHeight||(e===`auto`||e===`scroll`)&&t.scrollWidth>t.clientWidth)return!0;t=t.parentElement}return!1}(e.target)||e.preventDefault()}function fs(e){if(e.metaKey||e.ctrlKey||e.altKey||!ls.has(e.key))return;let t=e.target;t instanceof HTMLElement&&(t.isContentEditable||t.matches(`input, textarea, select`))||ds(e)}var ps=0,ms=0,hs,gs;function _s(){let e=A(!1),t=!1;function n(){e.value&&=(t?--ms>0||(document.removeEventListener(`wheel`,ds,us),document.removeEventListener(`touchmove`,ds,us),document.removeEventListener(`keydown`,fs,us)):--ps>0||(cs&&document.removeEventListener(`touchmove`,ds,us),document.body.style.overflow=hs??``,gs!==void 0&&(document.documentElement.style.scrollbarGutter=gs),hs=gs=void 0),!1)}return ne(n),J({get:()=>e.value,set:r=>r?function(){if(e.value)return;let n=window.innerWidth>document.documentElement.clientWidth;(t=n&&!CSS.supports(`scrollbar-gutter`,`stable`))?++ms>1||(document.addEventListener(`wheel`,ds,us),document.addEventListener(`touchmove`,ds,us),document.addEventListener(`keydown`,fs,us)):function(e){if(++ps>1)return;let t=document.documentElement;e&&!getComputedStyle(t).scrollbarGutter.includes(`stable`)&&(gs=t.style.scrollbarGutter,t.style.scrollbarGutter=`stable`),hs=document.body.style.overflow,document.body.style.overflow=`hidden`,cs&&document.addEventListener(`touchmove`,ds,us)}(n),e.value=!0}():n()})}var ec=[`aria-expanded`,`aria-controls`],tc={class:`menu-text`},nc=[`id`],rc={class:`header`},ic={class:`outline`},ac=K({__name:`VPLocalNavOutlineDropdown`,props:{headers:{type:Array,required:!0},navHeight:{type:Number,required:!0}},setup(e){let t=e,{theme:n}=$(),r=j(!1),i=j(0),o=a(`main`),s=a(`items`),l=d(),u=_s();function f(e){o.value?.contains(e.target)||(r.value=!1)}V(r,e=>{u.value=e,e?document.addEventListener(`click`,f):document.removeEventListener(`click`,f)}),c(`Escape`,()=>{r.value=!1}),pe(()=>{r.value=!1});function p(){r.value=!r.value,i.value=window.innerHeight+Math.min(window.scrollY-t.navHeight,0)}function m(e){e.target.classList.contains(`outline-link`)&&(s.value&&(s.value.style.transition=`none`),O(()=>{r.value=!1}))}function h(){r.value=!1,window.scrollTo({top:0,left:0,behavior:`smooth`})}return(t,a)=>(Z(),F(`div`,{ref_key:`main`,ref:o,class:`VPLocalNavOutlineDropdown`,style:ee({"--vp-vh":i.value+`px`}),"data-allow-mismatch":`style`},[e.headers.length>0?(Z(),F(`button`,{key:0,type:`button`,"aria-expanded":r.value,"aria-controls":b(l),class:G({open:r.value}),onClick:p},[U(`span`,tc,M(b(pt)(b(n))),1),a[0]||=U(`span`,{class:`vpi-chevron-right icon`,"aria-hidden":`true`},null,-1)],10,ec)):(Z(),F(`button`,{key:1,type:`button`,onClick:h},M(b(n).returnToTopLabel||`Return to top`),1)),I(he,{name:`flyout`},{default:w(()=>[r.value?(Z(),F(`div`,{key:0,ref_key:`items`,ref:s,id:b(l),class:`items`,onClick:m},[U(`div`,rc,[U(`a`,{class:`top-link`,href:`#`,onClick:h},M(b(n).returnToTopLabel||`Return to top`),1)]),U(`div`,ic,[I(nr,{headers:e.headers},null,8,[`headers`])])],8,nc)):B(``,!0)]),_:1})],4))}},[[`__scopeId`,`data-v-b8450a51`]]),oc={class:`container`},sc=[`aria-expanded`],cc={class:`menu-text`},lc=K({__name:`VPLocalNav`,props:{open:{type:Boolean,required:!0}},emits:[`open-menu`],setup(e){let{theme:t}=$(),{isHome:n,hasSidebar:r,headers:a,hasLocalNav:o}=tn(),{y:s}=i(),c=j(0);Y(()=>{let e=document.createElement(`div`);e.style.cssText=`position: absolute; visibility: hidden; height: var(--vp-nav-height)`,document.body.appendChild(e),c.value=e.offsetHeight,e.remove()});let l=J(()=>s.value>=c.value);return(i,s)=>!b(n)&&(b(o)||b(r)||l.value)?(Z(),F(`div`,{key:0,class:G([`VPLocalNav`,{"has-sidebar":b(r),empty:!b(o),fixed:!b(o)&&!b(r)}])},[U(`div`,oc,[b(r)?(Z(),F(`button`,{key:0,type:`button`,class:`menu`,"aria-expanded":e.open,"aria-controls":`VPSidebarNav`,onClick:s[0]||=e=>i.$emit(`open-menu`)},[s[1]||=U(`span`,{class:`vpi-text-align-start menu-icon`,"aria-hidden":`true`},null,-1),U(`span`,cc,M(b(t).sidebarMenuLabel||`Menu`),1)],8,sc)):B(``,!0),I(ac,{headers:b(a),navHeight:c.value},null,8,[`headers`,`navHeight`])])],2)):B(``,!0)}},[[`__scopeId`,`data-v-62839282`]]),uc=j(!1),dc=A(null);function fc(){uc.value=!0}function pc(){uc.value=!1}function mc(){uc.value?pc():fc()}var hc=!1;function gc(){if(R&&!hc){hc=!0;let e=u(`(min-width: 48rem)`);p(e,pc);let t=L();V(()=>t.path,pc)}return{isScreenOpen:uc,screenTriggerEl:dc,openScreen:fc,closeScreen:pc,toggleScreen:mc}}function _c(){let{site:e}=$();return J(()=>!!e.value.appearance&&e.value.appearance!==`force-dark`&&e.value.appearance!==`force-auto`)}function el(e){let t=L(),n=J(()=>{let{link:n}=g(e);return typeof n==`function`?n(t.data):n});return{href:n,isActiveLink:J(()=>{let{activeMatch:r}=g(e);return z(t.data.relativePath,t.hash,r||n.value,!!r)}),isCurrentLink:J(()=>z(t.data.relativePath,t.hash,n.value))}}var tl=Symbol(`nav`),nl=Symbol(`nav-screen`),rl=[`translations`,`appearance`,`socialLinks`],il={visibleItemCount:1/0,translations:!0,appearance:!0,socialLinks:!0},al=24,ol=48,sl=Symbol(`nav-overflow`);function cl(){return E(sl,null)}var ll={},ul={class:`VPSwitch`,type:`button`,role:`switch`},dl={class:`check`},fl={key:0,class:`icon`},pl=K(ll,[[`render`,function(e,t){return Z(),F(`button`,ul,[U(`span`,dl,[e.$slots.default?(Z(),F(`span`,fl,[X(e.$slots,`default`,{},void 0,!0)])):B(``,!0)])])}],[`__scopeId`,`data-v-05c53074`]]),ml=K({__name:`VPSwitchAppearance`,setup(e){let{isDark:t,theme:n}=$(),r=E(`toggle-appearance`,()=>{t.value=!t.value}),i=j(``);return te(()=>{i.value=t.value?n.value.lightModeSwitchTitle||`Switch to light theme`:n.value.darkModeSwitchTitle||`Switch to dark theme`}),(e,a)=>(Z(),q(pl,{title:i.value,class:`VPSwitchAppearance`,"aria-label":b(n).darkModeSwitchLabel||`Appearance`,"aria-checked":b(t),onClick:b(r)},{default:w(()=>[...a[0]||=[U(`span`,{class:`vpi-sun sun`,"aria-hidden":`true`},null,-1),U(`span`,{class:`vpi-moon moon`,"aria-hidden":`true`},null,-1)]]),_:1},8,[`title`,`aria-label`,`aria-checked`,`onClick`]))}},[[`__scopeId`,`data-v-b1dd21f5`]]),hl=[`id`],gl=K({__name:`VPNavAppearance`,props:{row:{type:Boolean,required:!1},screen:{type:Boolean,required:!1}},setup(e){let{theme:t}=$(),n=_c(),r=e.row?null:cl(),i=J(()=>!!r&&!r.state.appearance),a=d();return(o,s)=>b(n)?(Z(),F(`div`,{key:0,class:G([`VPNavAppearance`,[e.row?e.screen?`VPNavScreenAppearance`:`menu-appearance`:`VPNavBarAppearance`,{collapsed:i.value}]]),ref:e=>b(r)?.setClusterEl(`appearance`,e)},[e.row?(Z(),F(`p`,{key:0,id:b(a),class:`text`},M(b(t).darkModeSwitchLabel||`Appearance`),9,hl)):B(``,!0),I(ml,{"aria-labelledby":e.row?b(a):void 0},null,8,[`aria-labelledby`])],2)):B(``,!0)}},[[`__scopeId`,`data-v-4226adf4`]]),_l=j(),eu=!1,tu=0;function nu(){_l.value=document.activeElement}var ru={class:`VPMenuLink`},iu=[`innerHTML`],au=K(Object.assign({inheritAttrs:!1},{__name:`VPMenuLink`,props:{item:{type:null,required:!0},rel:{type:String,required:!1}},setup(e){let t=e,{href:n,isActiveLink:r,isCurrentLink:i}=el(()=>t.item),a=E(nl,!1),o=E(tl,null);function s(){a&&o?.closeScreen()}return(o,c)=>(Z(),F(`li`,ru,[I(dr,H(o.$attrs,{class:{active:b(r),VPNavScreenMenuGroupLink:b(a)},"aria-current":b(i)?`page`:void 0,href:b(n),target:e.item.target,rel:t.rel??e.item.rel,"no-icon":e.item.noIcon,onClick:s}),{default:w(()=>[U(`span`,{dir:`auto`,innerHTML:e.item.text},null,8,iu)]),_:1},16,[`class`,`aria-current`,`href`,`target`,`rel`,`no-icon`])]))}}),[[`__scopeId`,`data-v-04e469d3`]]),ou={key:0,class:`title`},su=K({__name:`VPMenuGroup`,props:{text:{type:String,required:!1},items:{type:Array,required:!0}},setup(e){let t=e,n=E(nl,!1),r=J(()=>t.items.some(e=>!(`link`in e)&&!(`component`in e)));return(t,i)=>{let a=k(`VPMenuGroup`,!0);return Z(),F(`li`,{class:G([`VPMenuGroup`,{VPNavScreenMenuGroupSection:b(n)}])},[e.text?(Z(),F(`p`,ou,M(e.text),1)):B(``,!0),U(`ul`,{class:G({"sub-groups":r.value})},[(Z(!0),F(W,null,l(e.items,e=>(Z(),F(W,{key:JSON.stringify(e)},[`link`in e?(Z(),q(au,{key:0,item:e},null,8,[`item`])):`component`in e?(Z(),q(f(e.component),H({key:1,ref_for:!0},e.props,{"screen-menu":b(n)||void 0,menu:!b(n)||void 0}),null,16,[`screen-menu`,`menu`])):(Z(),q(a,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))],2)],2)}}},[[`__scopeId`,`data-v-6e3b89b3`]]),cu={class:`VPMenu`},lu={key:0,class:`items`},uu=K({__name:`VPMenu`,props:{items:{type:Array,required:!1}},setup(e){return(t,n)=>(Z(),F(`div`,cu,[e.items?(Z(),F(`ul`,lu,[(Z(!0),F(W,null,l(e.items,e=>(Z(),F(W,{key:JSON.stringify(e)},[`link`in e?(Z(),q(au,{key:0,item:e},null,8,[`item`])):`component`in e?(Z(),q(f(e.component),H({key:1,ref_for:!0},e.props,{menu:``}),null,16)):(Z(),q(su,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))])):B(``,!0),X(t.$slots,`default`,{},void 0,!0)]))}},[[`__scopeId`,`data-v-a835e0c5`]]),du=[`aria-expanded`,`aria-controls`,`aria-label`],fu={key:0,class:`text`},pu=[`innerHTML`],mu={key:1,class:`vpi-ellipsis icon`,"aria-hidden":`true`},hu=[`id`],gu=K({__name:`VPFlyout`,props:{icon:{type:String,required:!1},button:{type:String,required:!1},label:{type:String,required:!1},items:{type:Array,required:!1}},setup(e){let t=j(!1),n=a(`el`),r=a(`buttonEl`),i=a(`menuEl`),o=d();{let e={el:n,onBlur:h},t=j(!1);if(R){!eu&&(document.addEventListener(`focusin`,nu),eu=!0,_l.value=document.activeElement),tu++;let n=V(_l,n=>{n===e.el.value||e.el.value?.contains(n)?(t.value=!0,e.onFocus?.()):(t.value=!1,e.onBlur?.())});nt(()=>{n(),--tu||(document.removeEventListener(`focusin`,nu),eu=!1)})}s(t)}let l=L();V(()=>l.path,h);let u=!1;function f(e){e.pointerType===`mouse`&&(t.value||(t.value=!0,u=!0))}function p(e){if(e.pointerType!==`mouse`)return;let t=e.relatedTarget;t&&(r.value?.contains(t)||i.value?.contains(t))||h()}function m(){t.value&&u?u=!1:(u=!1,t.value=!t.value)}function h(){t.value=!1,u=!1}return c(`Escape`,()=>{if(!t.value)return;let e=n.value?.contains(document.activeElement);h(),e&&n.value?.querySelector(`button`)?.focus()}),T(`pointerdown`,e=>{t.value&&n.value&&!n.value.contains(e.target)&&h()}),(a,s)=>(Z(),F(`div`,{class:`VPFlyout`,ref_key:`el`,ref:n},[U(`button`,{ref_key:`buttonEl`,ref:r,type:`button`,class:`button`,"aria-expanded":t.value,"aria-controls":b(o),"aria-label":e.label,onPointerenter:f,onPointerleave:p,onClick:m},[e.button||e.icon?(Z(),F(`span`,fu,[e.icon?(Z(),F(`span`,{key:0,class:G([e.icon,`option-icon`]),"aria-hidden":`true`},null,2)):B(``,!0),e.button?(Z(),F(`span`,{key:1,dir:`auto`,innerHTML:e.button},null,8,pu)):B(``,!0),s[0]||=U(`span`,{class:`vpi-chevron-down text-icon`,"aria-hidden":`true`},null,-1)])):(Z(),F(`span`,mu))],40,du),U(`div`,{ref_key:`menuEl`,ref:i,class:`menu`,id:b(o),onPointerleave:p},[I(uu,{items:e.items},{default:w(()=>[X(a.$slots,`default`,{},void 0,!0)]),_:3},8,[`items`])],40,hu)],512))}},[[`__scopeId`,`data-v-984cdb41`]]),_u=[`aria-expanded`,`aria-controls`],ed=[`id`],td={key:1,class:`VPNavTranslations group translations`},nd={class:`title`},rd={class:`title`},id={class:`items`},ad=K({__name:`VPNavTranslations`,props:{screen:{type:Boolean,required:!1},menu:{type:Boolean,required:!1}},setup(e){let{theme:t}=$(),{localeLinks:n,currentLang:r}=cn({linkToCorrespondingPage:!0}),i=J(()=>!!(n.value.length&&r.value.label)),a=e.screen||e.menu?null:cl(),o=J(()=>!!a&&!a.state.translations),s=j(!1),c=d();function u(){s.value=!s.value}let f=e=>({lang:e.lang,hreflang:e.lang,rel:`alternate`,dir:e.dir,"data-allow-mismatch":`attribute`});return(d,p)=>e.screen&&i.value?(Z(),F(`div`,{key:0,class:G([`VPNavTranslations VPNavScreenTranslations`,{open:s.value}])},[U(`button`,{type:`button`,class:`title`,"aria-expanded":s.value,"aria-controls":b(c),onClick:u},[p[0]||=U(`span`,{class:`vpi-languages icon lang`,"aria-hidden":`true`},null,-1),ge(` `+M(b(r).label)+` `,1),p[1]||=U(`span`,{class:`vpi-chevron-down icon chevron`,"aria-hidden":`true`},null,-1)],8,_u),m(U(`ul`,{id:b(c),class:`list`},[(Z(!0),F(W,null,l(b(n),e=>(Z(),F(`li`,{key:e.link,class:`item`},[I(dr,H({class:`link`,href:e.link,external:!1},{ref_for:!0},f(e)),{default:w(()=>[ge(M(e.text),1)]),_:2},1040,[`href`])]))),128))],8,ed),[[oe,s.value]])],2)):e.menu&&i.value?(Z(),F(`div`,td,[U(`p`,nd,M(b(r).label),1),U(`ul`,null,[(Z(!0),F(W,null,l(b(n),e=>(Z(),q(au,H({key:e.link,item:e,external:!1},{ref_for:!0},f(e)),null,16,[`item`]))),128))])])):!e.menu&&i.value?(Z(),q(gu,{key:2,class:G([`VPNavTranslations VPNavBarTranslations`,{collapsed:o.value}]),icon:`vpi-languages`,label:b(t).langMenuLabel||`Change language`,ref:e=>b(a)?.setClusterEl(`translations`,e?.$el??null)},{default:w(()=>[U(`p`,rd,M(b(r).label),1),U(`ul`,id,[(Z(!0),F(W,null,l(b(n),e=>(Z(),q(au,H({key:e.link,item:e,external:!1},{ref_for:!0},f(e)),null,16,[`item`]))),128))])]),_:1},8,[`class`,`label`])):B(``,!0)}},[[`__scopeId`,`data-v-4e40c20b`]]),od=[`innerHTML`],sd=K({__name:`VPIcon`,props:{icon:{type:[String,Object],required:!0}},setup(e){let t=e,n=a(`el`),r=me(()=>t.icon,n);return(t,i)=>typeof e.icon==`object`?(Z(),F(`span`,{key:0,class:`VPIcon`,innerHTML:e.icon.svg},null,8,od)):(Z(),F(`span`,{key:1,ref_key:`el`,ref:n,class:G(b(r))},null,2))}},[[`__scopeId`,`data-v-ac9da605`]]),cd=[`href`,`aria-label`,`target`,`rel`],ld=K({__name:`VPSocialLink`,props:{icon:{type:[String,Object],required:!0},link:{type:String,required:!0},ariaLabel:{type:String,required:!1},target:{type:String,required:!1},me:{type:Boolean,required:!0}},setup(e){let t=e,n=J(()=>typeof t.icon==`string`&&!t.icon.includes(`:`)?`simple-icons:${t.icon}`:t.icon);return(t,r)=>(Z(),F(`a`,{class:`VPSocialLink no-icon`,href:e.link,"aria-label":e.ariaLabel??(typeof e.icon==`string`?e.icon:``),target:e.target??(b(o)(e.link)?`_blank`:void 0),rel:e.me?`me noopener`:`noopener`},[I(sd,{icon:n.value},null,8,[`icon`])],8,cd))}},[[`__scopeId`,`data-v-75f3ae3a`]]),ud={class:`VPSocialLinks`},dd=K({__name:`VPSocialLinks`,props:{links:{type:Array,required:!0},me:{type:Boolean,required:!1,default:!0}},setup(e){return(t,n)=>(Z(),F(`ul`,ud,[(Z(!0),F(W,null,l(e.links,({link:t,icon:n,ariaLabel:r,target:i})=>(Z(),F(`li`,{key:t},[I(ld,{icon:n,link:t,ariaLabel:r,target:i,me:e.me},null,8,[`icon`,`link`,`ariaLabel`,`target`,`me`])]))),128))]))}},[[`__scopeId`,`data-v-bf5b9ad4`]]),fd={key:0,class:`group overflow-items`},pd={key:2,class:`group`},md={key:3,class:`group`},hd={class:`item social-links`},gd=K({__name:`VPNavBarExtra`,setup(e){let{theme:t}=$(),{localeLinks:n,currentLang:r}=cn({linkToCorrespondingPage:!0}),i=_c(),a=cl(),o=J(()=>{let e=a?.state.visibleItemCount??1/0;return e===1/0||!t.value.nav?[]:t.value.nav.slice(e)}),s=J(()=>!!(n.value.length&&r.value.label)&&!(a?.state.translations??!0)),c=J(()=>i.value&&!(a?.state.appearance??!0)),u=J(()=>!!t.value.socialLinks&&!(a?.state.socialLinks??!0)),d=J(()=>o.value.length>0||s.value||c.value||u.value);return(e,n)=>d.value?(Z(),q(gu,{key:0,class:`VPNavBarExtra`,label:b(t).extraMenuLabel||`More options`,ref:e=>b(a)?.setExtraEl(e?.$el??null)},{default:w(()=>[o.value.length?(Z(),F(`ul`,fd,[(Z(!0),F(W,null,l(o.value,e=>(Z(),F(W,{key:JSON.stringify(e)},[`link`in e?(Z(),q(au,{key:0,item:e},null,8,[`item`])):`component`in e?(Z(),q(f(e.component),H({key:1,ref_for:!0},e.props,{menu:``}),null,16)):(Z(),q(su,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))])):B(``,!0),s.value?(Z(),q(ad,{key:1,menu:``})):B(``,!0),c.value?(Z(),F(`div`,pd,[I(gl,{row:``})])):B(``,!0),u.value?(Z(),F(`div`,md,[U(`div`,hd,[I(dd,{class:`social-links-list`,links:b(t).socialLinks},null,8,[`links`])])])):B(``,!0)]),_:1},8,[`label`])):B(``,!0)}},[[`__scopeId`,`data-v-4a7801ba`]]),_d=[`aria-label`,`aria-expanded`],ef=K({__name:`VPNavBarHamburger`,props:{active:{type:Boolean,required:!0}},emits:[`click`],setup(e){let{theme:t}=$(),n=a(`el`),{screenTriggerEl:r}=gc();return x(()=>{r.value=n.value}),(r,i)=>(Z(),F(`button`,{ref_key:`el`,ref:n,type:`button`,class:G([`VPNavBarHamburger`,{active:e.active}]),"aria-label":b(t).mobileMenuLabel||`Menu`,"aria-expanded":e.active,onClick:i[0]||=e=>r.$emit(`click`)},[...i[1]||=[U(`span`,{class:`container`,"aria-hidden":`true`},[U(`span`,{class:`top`}),U(`span`,{class:`middle`}),U(`span`,{class:`bottom`})],-1)]],10,_d))}},[[`__scopeId`,`data-v-53edb318`]]);function tf(e,t){return[...(Array.isArray(e)?e:e?[e]:[]).map(e=>Array.isArray(e)?e.filter(e=>typeof e==`string`&&!e.startsWith(`lang:`)):e).filter(e=>typeof e==`string`?!e.startsWith(`lang:`):Array.isArray(e)&&e.length>0),`lang:${t}`]}function nf(e,t){let n={...e};for(let e in t){let r=t[e];r!==void 0&&(n[e]=e===`searchParameters`?r:ie(r)&&ie(n[e])?nf(n[e],r):r)}return delete n.locales,n}function rf(e,t=(e,t)=>JSON.stringify(e)===JSON.stringify(t)){return J(n=>{let r=e();return n===void 0||!t(r,n)?r:n})}var af={},of={type:`button`,class:`VPNavBarAskAiButton`},sf=K(af,[[`render`,function(e,t){return Z(),F(`button`,of,[...t[0]||=[U(`span`,{class:`vpi-sparkles`,"aria-hidden":`true`},null,-1)]])}],[`__scopeId`,`data-v-6679af46`]]),cf={type:`button`,class:`VPNavBarSearchButton`},lf={class:`text`},uf=K({__name:`VPNavBarSearchButton`,props:{text:{type:String,required:!0}},setup(e){return(t,n)=>(Z(),F(`button`,cf,[n[0]||=U(`span`,{class:`vpi-search`,"aria-hidden":`true`},null,-1),U(`span`,lf,M(e.text),1),n[1]||=U(`span`,{class:`keys`,"aria-hidden":`true`},[U(`kbd`,{class:`key-mod`}),U(`kbd`,{class:`key-k`})],-1)]))}},[[`__scopeId`,`data-v-ad8163be`]]),df={class:`VPNavBarSearch`},ff=K({__name:`VPNavBarSearch`,setup(e){let t=fe(()=>_e(()=>import(`./VPLocalSearchBox.CV4vmNpR.js`),__vite__mapDeps([0,1]))),n=()=>null,{theme:r,localeIndex:i,lang:a}=$(),o=`local`,s=rf(()=>function(e,t,n){e=nf(e,e.locales?.[t]||{});let r=tf(e.searchParameters?.facetFilters,n),i=e.askAi?function(e,t,n){let r=typeof e==`string`,i=!r&&e.searchParameters?{...e.searchParameters}:void 0,a=!r&&e.agentStudio===!0,o=tf(i?.facetFilters??t.searchParameters?.facetFilters,n),s=a?i:{...i,facetFilters:o.length?o:void 0},c={...r?{}:e,indexName:r?t.indexName:e.indexName,apiKey:r?t.apiKey:e.apiKey,appId:r?t.appId:e.appId,assistantId:r?e:e.assistantId};return s&&Object.values(s).some(e=>e!=null)&&(c.searchParameters=s),c}(e.askAi,e,n):void 0;return{...e,searchParameters:{...e.searchParameters,facetFilters:r},askAi:i}}(r.value.search?.options||{},i.value,a.value)),l=J(()=>function(e){let t=e.mode??`auto`,n=!!(e.appId&&e.apiKey&&e.indexName),r=e.askAi,i=!!(r&&typeof r==`object`&&r.sidePanel);switch(t){case`sidePanel`:return{mode:t,showKeywordSearch:!1,useSidePanel:!0};case`hybrid`:return n||console.error(`[vitepress] mode: "hybrid" requires keyword search credentials (appId, apiKey, indexName).`),{mode:t,showKeywordSearch:n,useSidePanel:!0};case`modal`:return{mode:t,showKeywordSearch:n,useSidePanel:!1};default:return{mode:`auto`,showKeywordSearch:n,useSidePanel:i}}}(s.value)),u=J(()=>{if(!l.value.useSidePanel)return null;let e=s.value.askAi;return!e||typeof e==`string`||!e.sidePanel?null:e.sidePanel===!0?{}:e.sidePanel}),d=J(()=>u.value?.keyboardShortcuts?.[`Ctrl/Cmd+I`]!==!1),f=j(null),p=0,m=j(!1),h=j(!1);Y(()=>{});function g(e){m.value||=!0,f.value={target:e,nonce:++p}}let _=j(!1);return c(`k`,e=>{(e.ctrlKey||e.metaKey)&&(e.preventDefault(),_.value=!0)}),c(`/`,e=>{(function(e){let t=e.target,n=t.tagName;return t.isContentEditable||n===`INPUT`||n===`SELECT`||n===`TEXTAREA`})(e)||(e.preventDefault(),_.value=!0)}),(e,r)=>(Z(),F(`div`,df,[b(o)===`algolia`?(Z(),F(W,{key:0},[l.value.showKeywordSearch?(Z(),q(uf,{key:0,text:b(s).translations?.button?.buttonText||`Search`,"aria-label":b(s).translations?.button?.buttonAriaLabel||`Search`,"aria-keyshortcuts":`/ control+k meta+k`,onClick:r[0]||=e=>g(`search`)},null,8,[`text`,`aria-label`])):B(``,!0),u.value?(Z(),q(sf,{key:1,"aria-label":u.value.button?.translations?.buttonAriaLabel||`Ask AI`,"aria-keyshortcuts":d.value?`control+i meta+i`:void 0,onClick:r[1]||=e=>h.value?g(`toggleAskAi`):g(`askAi`)},null,8,[`aria-label`,`aria-keyshortcuts`])):B(``,!0),m.value?(Z(),q(b(n),{key:2,"algolia-options":b(s),"open-request":f.value,onVnodeBeforeMount:r[2]||=e=>h.value=!0},null,8,[`algolia-options`,`open-request`])):B(``,!0)],64)):b(o)===`local`?(Z(),F(W,{key:1},[I(uf,{text:b(s).translations?.button?.buttonText||`Search`,"aria-label":b(s).translations?.button?.buttonAriaLabel||`Search`,"aria-keyshortcuts":`/ control+k meta+k`,onClick:r[3]||=e=>_.value=!0},null,8,[`text`,`aria-label`]),_.value?(Z(),q(b(t),{key:0,onClose:r[4]||=e=>_.value=!1})):B(``,!0)],64)):B(``,!0)]))}},[[`__scopeId`,`data-v-7ded96c1`]]),pf=[`href`,`rel`,`target`,`title`],mf=[`innerHTML`],hf={key:2},gf=K({__name:`VPNavBarTitle`,setup(e){let{site:t,theme:n}=$(),{hasSidebar:r}=tn(),{currentLang:i}=cn(),a=J(()=>typeof n.value.logoLink==`string`?n.value.logoLink:n.value.logoLink?.link),o=J(()=>typeof n.value.logoLink==`string`?void 0:n.value.logoLink?.rel),s=J(()=>typeof n.value.logoLink==`string`?void 0:n.value.logoLink?.target),c=J(()=>{if(n.value.siteTitle!==!1)return(n.value.siteTitle??t.value.title).replace(/<[^>]+>/g,``).trim()||void 0});return(e,l)=>(Z(),F(`div`,{class:G([`VPNavBarTitle`,{"has-sidebar":b(r)}])},[U(`a`,{class:`title`,href:a.value??b(st)(b(i).link),rel:o.value,target:s.value,title:c.value},[X(e.$slots,`nav-bar-title-before`,{},void 0,!0),b(n).logo?(Z(),q(ta,{key:0,class:`logo`,image:b(n).logo},null,8,[`image`])):B(``,!0),b(n).siteTitle?(Z(),F(`span`,{key:1,dir:`auto`,innerHTML:b(n).siteTitle},null,8,mf)):b(n).siteTitle===void 0?(Z(),F(`span`,hf,M(b(t).title),1)):B(``,!0),X(e.$slots,`nav-bar-title-after`,{},void 0,!0)],8,pf)],2))}},[[`__scopeId`,`data-v-0efe74db`]]),_f=[`aria-expanded`,`aria-controls`],ep=[`innerHTML`],tp=[`id`],np={key:1},rp=K({__name:`VPNavMenuGroup`,props:{item:{type:Object,required:!0},screen:{type:Boolean,required:!1},menu:{type:Boolean,required:!1}},setup(e){let t=e,n=L(),r=J(()=>t.item.activeMatch?z(n.data.relativePath,n.hash,t.item.activeMatch,!0):i(t.item));function i(e){if(`component`in e)return!1;if(`link`in e){let t=typeof e.link==`function`?e.link(n.data):e.link;return z(n.data.relativePath,n.hash,e.activeMatch||t,!!e.activeMatch)}return e.items.some(i)}let a=j(!1),o=d();function s(){a.value=!a.value}return(t,n)=>e.menu?(Z(),q(su,{key:0,class:`VPNavMenuGroup`,text:e.item.text,items:e.item.items},null,8,[`text`,`items`])):e.screen?(Z(),F(`div`,{key:2,class:G([`VPNavMenuGroup VPNavScreenMenuGroup`,{open:a.value,active:r.value}])},[U(`button`,{type:`button`,class:`button`,"aria-expanded":a.value,"aria-controls":b(o),onClick:s},[U(`span`,{class:`button-text`,dir:`auto`,innerHTML:e.item.text},null,8,ep),n[0]||=U(`span`,{class:`vpi-plus button-icon`,"aria-hidden":`true`},null,-1)],8,_f),m(U(`ul`,{id:b(o),class:`items`},[(Z(!0),F(W,null,l(e.item.items,e=>(Z(),F(W,{key:JSON.stringify(e)},[`link`in e?(Z(),q(au,{key:0,item:e},null,8,[`item`])):`component`in e?(Z(),F(`li`,np,[(Z(),q(f(e.component),H({ref_for:!0},e.props,{"screen-menu":``}),null,16))])):(Z(),q(su,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))],8,tp),[[oe,a.value]])],2)):(Z(),q(gu,{key:1,class:G({VPNavMenuGroup:!0,VPNavBarMenuGroup:!0,active:r.value}),button:e.item.text,items:e.item.items},null,8,[`class`,`button`,`items`]))}},[[`__scopeId`,`data-v-e727a4d8`]]),ip=[`innerHTML`],ap=K({__name:`VPNavMenuLink`,props:{item:{type:Object,required:!0},screen:{type:Boolean,required:!1}},setup(e){let t=e,{href:n,isActiveLink:r,isCurrentLink:i}=el(()=>t.item),a=E(tl,null);function o(){t.screen&&a?.closeScreen()}return(t,a)=>(Z(),q(dr,{class:G([`VPNavMenuLink`,{VPNavBarMenuLink:!e.screen,VPNavScreenMenuLink:e.screen,active:b(r)}]),"aria-current":b(i)?`page`:void 0,href:b(n),target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,onClick:o},{default:w(()=>[U(`span`,{dir:`auto`,innerHTML:e.item.text},null,8,ip)]),_:1},8,[`class`,`aria-current`,`href`,`target`,`rel`,`no-icon`]))}},[[`__scopeId`,`data-v-c931f168`]]),op=[`aria-label`],sp={class:`list`},cp=K({__name:`VPNavMenu`,props:{screen:{type:Boolean,required:!1}},setup(e){let{theme:t}=$(),n=e.screen?null:cl();return(r,i)=>b(t).nav?(Z(),F(`nav`,{key:0,"aria-label":b(t).navMenuLabel||`Main Navigation`,class:G([`VPNavMenu`,e.screen?`VPNavScreenMenu`:`VPNavBarMenu`]),ref:e=>b(n)?.setMenuEl(e)},[U(`ul`,sp,[(Z(!0),F(W,null,l(b(t).nav,(t,r)=>(Z(),F(`li`,{key:JSON.stringify(t),class:G({collapsed:!function(e){return!n||e<n.state.visibleItemCount}(r)}),ref_for:!0,ref:e=>b(n)?.setItemEl(r,e)},[`link`in t?(Z(),q(ap,{key:0,item:t,screen:e.screen},null,8,[`item`,`screen`])):`component`in t?(Z(),q(f(t.component),H({key:1,ref_for:!0},t.props,{"screen-menu":e.screen||void 0}),null,16,[`screen-menu`])):(Z(),q(rp,{key:2,item:t,screen:e.screen},null,8,[`item`,`screen`]))],2))),128))])],10,op)):B(``,!0)}},[[`__scopeId`,`data-v-e6389c86`]]),lp=K({__name:`VPNavSocialLinks`,props:{screen:{type:Boolean,required:!1}},setup(e){let{theme:t}=$(),n=e.screen?null:cl(),r=J(()=>!!n&&!n.state.socialLinks);return(i,a)=>b(t).socialLinks?(Z(),q(dd,{key:0,class:G([`VPNavSocialLinks`,[e.screen?`VPNavScreenSocialLinks`:`VPNavBarSocialLinks`,{collapsed:r.value}]]),links:b(t).socialLinks,ref:e=>b(n)?.setClusterEl(`socialLinks`,e?.$el??null)},null,8,[`class`,`links`])):B(``,!0)}},[[`__scopeId`,`data-v-b82bf4eb`]]),up={class:`wrapper`},dp={class:`container`},fp={class:`title`},pp={class:`content`},mp=K({__name:`VPNavBar`,props:{isScreenOpen:{type:Boolean,required:!0}},emits:[`toggle-screen`],setup(e){let{theme:t}=$(),{isHome:n,hasSidebar:r,hasLocalNav:a}=tn(),{y:o}=i(),s=J(()=>o.value<=0),c=function(e){let t=rt({...il}),n=new Map,r=new Map,i=null,a=null,o=null,s=ol,c=null,l=new Set,d=!1;function f(e){R&&e instanceof Element&&!l.has(e)&&(l.add(e),(c??=new ResizeObserver(p)).observe(e))}function p(){R&&!d&&(d=!0,requestAnimationFrame(()=>{d=!1,function(){if(!h.value)return v(il);if(!i)return;o&&o.offsetWidth>0&&(s=o.offsetWidth);let e=0;for(let t of Array.from(i.children)){if(!(t instanceof HTMLElement)||t===a||t===o)continue;let n=!1;for(let e of r.values())if(e===t){n=!0;break}n||(e+=t.offsetWidth)}let t=[];for(let e=0;e<n.size;e++){let r=n.get(e);if(!r)return;t.push(_(r))}let c=e=>{let t=r.get(e);return t?_(t):null};v(function(e){let{itemWidths:t,available:n,extraWidth:r}=e,i=t.reduce((e,t)=>e+t,0);if(i+((e.translations??0)+(e.appearance??0)+(e.socialLinks??0))<=n)return il;let a=n-r;if(i>a){let n=0,r=0;for(let e of t){if(n+e>a)break;n+=e,r++}return{visibleItemCount:r,translations:e.translations==null,appearance:e.appearance==null,socialLinks:e.socialLinks==null}}let o={...il},s=i,c=!1;for(let t of rl){let n=e[t];n!=null&&(c||s+n>a?(c=!0,o[t]=!1):s+=n)}return o}({itemWidths:t,translations:c(`translations`),appearance:c(`appearance`),socialLinks:c(`socialLinks`),available:i.clientWidth-e-al,extraWidth:s}))}()}))}let m={state:t,hasCollapsed:()=>t.visibleItemCount!==1/0||!t.translations||!t.appearance||!t.socialLinks,setContainerEl(e){i=e,f(e),p()},setMenuEl(e){a=e,f(e),p()},setExtraEl(e){o=e,f(e),p()},setItemEl(e,t){t?n.set(e,t):n.delete(e),f(t),p()},setClusterEl(e,t){t?r.set(e,t):r.delete(e),f(t),p()}};if(D(sl,m),!R)return m;let h=u(`(min-width: 48rem)`);function _(e){return Math.max(e.offsetWidth,e.scrollWidth)}function v(e){t.visibleItemCount!==e.visibleItemCount&&(t.visibleItemCount=e.visibleItemCount);for(let n of rl)t[n]!==e[n]&&(t[n]=e[n])}return V(h,p),V(()=>g(e.itemsKey),p),document.fonts?.ready&&document.fonts.ready.then(p).catch(()=>{}),ne(()=>{c?.disconnect(),c=null,l.clear()}),m}({itemsKey:()=>JSON.stringify(t.value.nav??null)});return(t,i)=>(Z(),F(`div`,{class:G([`VPNavBar`,{"has-sidebar":b(r),"has-local-nav":!b(n)&&b(a),home:b(n),top:s.value,"screen-open":e.isScreenOpen}])},[U(`div`,up,[U(`div`,dp,[U(`div`,fp,[I(gf,null,{"nav-bar-title-before":w(()=>[X(t.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":w(()=>[X(t.$slots,`nav-bar-title-after`,{},void 0,!0)]),_:3})]),U(`div`,pp,[U(`div`,{class:`content-body`,ref:e=>b(c).setContainerEl(e)},[X(t.$slots,`nav-bar-content-before`,{},void 0,!0),I(ff,{class:`search`}),I(cp,{class:`menu`}),I(ad,{class:`translations`}),I(gl,{class:`appearance`}),I(lp,{class:`social-links`}),I(gd,{class:`extra`}),X(t.$slots,`nav-bar-content-after`,{},void 0,!0),I(ef,{class:`hamburger`,active:e.isScreenOpen,onClick:i[0]||=e=>t.$emit(`toggle-screen`)},null,8,[`active`])],512)])])]),i[1]||=U(`div`,{class:`divider`},[U(`div`,{class:`divider-line`})],-1)],2))}},[[`__scopeId`,`data-v-1e854858`]]),hp={key:0,class:`VPNavScreen`,id:`VPNavScreen`},gp={class:`container`},_p=K({__name:`VPNavScreen`,props:{open:{type:Boolean,required:!0}},setup(e){let t=e,n=_s();D(nl,!0);let{closeScreen:r,screenTriggerEl:i}=gc();return c(`Escape`,()=>{t.open&&(r(),i.value?.focus())}),(t,r)=>(Z(),q(he,{name:`fade`,onEnter:r[0]||=e=>n.value=!0,onAfterLeave:r[1]||=e=>n.value=!1},{default:w(()=>[e.open?(Z(),F(`div`,hp,[U(`div`,gp,[X(t.$slots,`nav-screen-content-before`,{},void 0,!0),I(cp,{screen:``,class:`menu`}),I(ad,{screen:``,class:`translations`}),I(gl,{row:``,screen:``,class:`appearance`}),I(lp,{screen:``,class:`social-links`}),X(t.$slots,`nav-screen-content-after`,{},void 0,!0)])])):B(``,!0)]),_:3}))}},[[`__scopeId`,`data-v-ff17402f`]]),em={key:0,class:`VPNav`},tm=K({__name:`VPNav`,setup(e){let{isScreenOpen:t,closeScreen:n,toggleScreen:r}=gc(),{frontmatter:i}=$(),a=J(()=>i.value.navbar!==!1);return D(tl,{closeScreen:n}),x(()=>{R&&document.documentElement.classList.toggle(`hide-nav`,!a.value)}),(e,n)=>a.value?(Z(),F(`header`,em,[I(mp,{"is-screen-open":b(t),onToggleScreen:b(r)},{"nav-bar-title-before":w(()=>[X(e.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":w(()=>[X(e.$slots,`nav-bar-title-after`,{},void 0,!0)]),"nav-bar-content-before":w(()=>[X(e.$slots,`nav-bar-content-before`,{},void 0,!0)]),"nav-bar-content-after":w(()=>[X(e.$slots,`nav-bar-content-after`,{},void 0,!0)]),_:3},8,[`is-screen-open`,`onToggleScreen`]),I(_p,{open:b(t)},{"nav-screen-content-before":w(()=>[X(e.$slots,`nav-screen-content-before`,{},void 0,!0)]),"nav-screen-content-after":w(()=>[X(e.$slots,`nav-screen-content-after`,{},void 0,!0)]),_:3},8,[`open`])])):B(``,!0)}},[[`__scopeId`,`data-v-ea03ebab`]]),nm=[`innerHTML`],rm=[`innerHTML`],im=[`aria-expanded`],am={key:1,class:`items`},om={key:0},sm=K({__name:`VPSidebarItem`,props:{item:{type:Object,required:!0},depth:{type:Number,required:!0}},setup(e){let t=e,{collapsed:n,collapsible:r,isLink:i,isActiveLink:a,isCurrentLink:o,hasActiveLink:s,hasChildren:c,toggle:u}=ht(J(()=>t.item)),d=J(()=>i.value?`a`:`div`),p=J(()=>c.value&&t.depth<5?`h${t.depth+2}`:`p`),m=J(()=>t.item.text&&p.value!==`p`?`section`:`div`);function h(){!t.item.link&&u()}return(t,c)=>{let g=k(`VPSidebarItem`,!0);return Z(),q(f(m.value),{class:G([`VPSidebarItem`,[`level-${e.depth}`,{collapsible:b(r),collapsed:b(n),"is-link":b(i),"is-active":b(a),"has-active":b(s)}]])},{default:w(()=>[e.item.text?(Z(),F(`div`,{key:0,class:`item`,onClick:h},[c[2]||=U(`div`,{class:`indicator`},null,-1),e.item.link?(Z(),q(dr,{key:0,tag:d.value,class:`link`,"aria-current":b(o)?`page`:void 0,href:e.item.link,rel:e.item.rel,target:e.item.target},{default:w(()=>[(Z(),q(f(p.value),{class:`text`},{default:w(()=>[U(`bdi`,{innerHTML:e.item.text},null,8,nm)]),_:1}))]),_:1},8,[`tag`,`aria-current`,`href`,`rel`,`target`])):(Z(),q(f(p.value),{key:1,class:`text`},{default:w(()=>[U(`bdi`,{innerHTML:e.item.text},null,8,rm)]),_:1})),e.item.collapsed!=null&&e.item.items&&e.item.items.length?(Z(),F(`button`,{key:2,type:`button`,class:`caret`,"aria-label":`toggle section`,"aria-expanded":!b(n),onClick:c[0]||=Q((...e)=>b(u)&&b(u)(...e),[`stop`])},[...c[1]||=[U(`span`,{class:`vpi-chevron-right caret-icon`},null,-1)]],8,im)):B(``,!0)])):B(``,!0),e.item.items&&e.item.items.length?(Z(),F(`ul`,am,[e.depth<5?(Z(),F(`li`,om,[(Z(!0),F(W,null,l(e.item.items,t=>(Z(),q(g,{key:t.text,item:t,depth:e.depth+1},null,8,[`item`,`depth`]))),128))])):B(``,!0)])):B(``,!0)]),_:1},8,[`class`])}}},[[`__scopeId`,`data-v-065a0481`]]),cm=K({__name:`VPSidebarGroup`,props:{items:{type:Array,required:!0}},setup(e){let t=j(!0),n=null;return Y(()=>{n=setTimeout(()=>{n=null,t.value=!1},300)}),P(()=>{n!=null&&(clearTimeout(n),n=null)}),(n,r)=>(Z(!0),F(W,null,l(e.items,e=>(Z(),F(`div`,{key:e.text,class:G([`group`,{"no-transition":t.value}])},[I(sm,{item:e,depth:0},null,8,[`item`])],2))),128))}},[[`__scopeId`,`data-v-70d1d59e`]]),lm={class:`nav`,id:`VPSidebarNav`,"aria-labelledby":`sidebar-aria-label`,tabindex:`-1`},um=K({__name:`VPSidebar`,props:{open:{type:Boolean,required:!0}},setup(e){let{sidebarGroups:t,hasSidebar:n}=tn(),r=e,i=a(`navEl`),o=_s();V([()=>r.open,i],()=>{r.open?(o.value=!0,i.value?.focus()):o.value=!1},{immediate:!0,flush:`post`});let s=j(0);return V(t,()=>{s.value+=1},{deep:!0}),(r,a)=>b(n)?(Z(),F(`aside`,{key:0,class:G([`VPSidebar`,{open:e.open}]),ref_key:`navEl`,ref:i,onClick:a[0]||=Q(()=>{},[`stop`])},[a[2]||=U(`div`,{class:`curtain`},null,-1),U(`nav`,lm,[a[1]||=U(`span`,{class:`visually-hidden`,id:`sidebar-aria-label`},` Sidebar Navigation `,-1),X(r.$slots,`sidebar-nav-before`,{},void 0,!0),(Z(),q(cm,{items:b(t),key:s.value},null,8,[`items`])),X(r.$slots,`sidebar-nav-after`,{},void 0,!0)])],2)):B(``,!0)}},[[`__scopeId`,`data-v-d03bbd8c`]]),dm=[`inert`],fm=K({__name:`VPSkipLink`,props:{inert:{type:Boolean,required:!1}},setup(e){let{theme:t}=$(),n=L(),r=a(`backToTop`);return V(()=>n.path,()=>r.value?.focus()),(n,i)=>(Z(),F(W,null,[U(`span`,{ref_key:`backToTop`,ref:r,tabindex:`-1`},null,512),U(`a`,{href:`#VPContent`,class:`VPSkipLink visually-hidden`,inert:e.inert},M(b(t).skipToContentLabel||`Skip to content`),9,dm)],64))}},[[`__scopeId`,`data-v-57af1136`]]),pm={Layout:K({__name:`Layout`,setup(e){let{isOpen:t,open:n,close:r}=function(){function e(){mt.value=!0}function t(){mt.value=!1}return{isOpen:mt,open:e,close:t,toggle:function(){mt.value?t():e()}}}(),{isScreenOpen:i}=gc();nn({closeSidebar:r});let{frontmatter:a,theme:o}=$(),s=de(),c=J(()=>!!s[`home-hero-image`]);return D(rn,{heroImageSlotExists:c}),(e,s)=>{let c=k(`Content`);return b(a).layout===!1?(Z(),q(c,{key:1})):(Z(),F(`div`,{key:0,class:G([`Layout`,[b(a).pageClass,b(o).gradedContainers&&`vp-graded-containers`]])},[X(e.$slots,`layout-top`,{},void 0,!0),I(fm,{inert:b(i)},null,8,[`inert`]),I(sn,{class:`backdrop`,show:b(t),onClick:b(r)},null,8,[`show`,`onClick`]),I(tm,null,{"nav-bar-title-before":w(()=>[X(e.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":w(()=>[X(e.$slots,`nav-bar-title-after`,{},void 0,!0)]),"nav-bar-content-before":w(()=>[X(e.$slots,`nav-bar-content-before`,{},void 0,!0)]),"nav-bar-content-after":w(()=>[X(e.$slots,`nav-bar-content-after`,{},void 0,!0)]),"nav-screen-content-before":w(()=>[X(e.$slots,`nav-screen-content-before`,{},void 0,!0)]),"nav-screen-content-after":w(()=>[X(e.$slots,`nav-screen-content-after`,{},void 0,!0)]),_:3}),I(lc,{open:b(t),onOpenMenu:b(n),inert:b(i)},null,8,[`open`,`onOpenMenu`,`inert`]),I(um,{open:b(t),inert:b(i)},{"sidebar-nav-before":w(()=>[X(e.$slots,`sidebar-nav-before`,{},void 0,!0)]),"sidebar-nav-after":w(()=>[X(e.$slots,`sidebar-nav-after`,{},void 0,!0)]),_:3},8,[`open`,`inert`]),I(ts,{inert:b(i)},{"page-top":w(()=>[X(e.$slots,`page-top`,{},void 0,!0)]),"page-bottom":w(()=>[X(e.$slots,`page-bottom`,{},void 0,!0)]),"not-found":w(()=>[X(e.$slots,`not-found`,{},void 0,!0)]),"home-hero-before":w(()=>[X(e.$slots,`home-hero-before`,{},void 0,!0)]),"home-hero-info-before":w(()=>[X(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":w(()=>[X(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":w(()=>[X(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":w(()=>[X(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":w(()=>[X(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":w(()=>[X(e.$slots,`home-hero-image`,{},void 0,!0)]),"home-hero-after":w(()=>[X(e.$slots,`home-hero-after`,{},void 0,!0)]),"home-features-before":w(()=>[X(e.$slots,`home-features-before`,{},void 0,!0)]),"home-features-after":w(()=>[X(e.$slots,`home-features-after`,{},void 0,!0)]),"doc-footer-before":w(()=>[X(e.$slots,`doc-footer-before`,{},void 0,!0)]),"doc-before":w(()=>[X(e.$slots,`doc-before`,{},void 0,!0)]),"doc-after":w(()=>[X(e.$slots,`doc-after`,{},void 0,!0)]),"doc-top":w(()=>[X(e.$slots,`doc-top`,{},void 0,!0)]),"doc-bottom":w(()=>[X(e.$slots,`doc-bottom`,{},void 0,!0)]),"aside-top":w(()=>[X(e.$slots,`aside-top`,{},void 0,!0)]),"aside-bottom":w(()=>[X(e.$slots,`aside-bottom`,{},void 0,!0)]),"aside-outline-before":w(()=>[X(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":w(()=>[X(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":w(()=>[X(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":w(()=>[X(e.$slots,`aside-ads-after`,{},void 0,!0)]),_:3},8,[`inert`]),I(ss,{inert:b(i)},null,8,[`inert`]),X(e.$slots,`layout-bottom`,{},void 0,!0)],2))}}},[[`__scopeId`,`data-v-7aa807ef`]]),enhanceApp:({app:e})=>{e.component(`Badge`,an)}},mm=e({default:()=>hm}),hm=({url:e})=>new Response(`<input
  type="text"
  class="input"
  name="counter"
  value="${+(new URL(e).searchParams.get(`counter`)??``)+1}"
  readonly
  render="broadcastedIncrement"
  position="replaceWith"
/>`),gm=e({default:()=>_m}),_m=({url:e,method:t})=>new Response(`<small class="VPBadge info mt3">
  Request received
</small>

<dl class="dl">
  <dt>Endpoint:</dt>
  <dd>${new URL(e).pathname}</dd>
  <dt>Method:</dt>
  <dd>${t}</dd>
</dl>
`),eh=e({default:()=>th}),th=({url:e})=>new Response(`<small class="VPBadge info mt3">
  Shortcut triggered
</small>

<p>You just used your first hotkey with KEML!</p>

<dl class="dl">
  <dt>Your message:</dt>
  <dd>${new URL(e).searchParams.get(`message`)}</dd>
</dl>
`),nh=e({default:()=>rh}),rh=({url:e})=>new Response(`<small class="VPBadge info mt3">
  Complete
</small>

<p>Imagine that this value was hard to compute!</p>

<dl class="dl">
  <dt>You said:</dt>
  <dd>${new URL(e).searchParams.get(`message`)}</dd>
  <dt>Answer:</dt>
  <dd>42</dd>
</dl>
`),ih=e({default:()=>ah}),ah=async({url:e})=>(await(e=>new Promise(t=>setTimeout(t,e)))(2e3),new Response(`<input
  class="input mt3"
  type="text"
  readonly
  name="count"
  value="${+(new URL(e).searchParams.get(`count`)??``)+1}"
  fetch="incrementAbort"
  src="/increment/delayed-input"
  result="incAbortResult"
  render="incAbortResult"
  position="replaceWith"
  abort="abortIncrement"
  if:loading="loadingAbort"
/>`)),oh=e({default:()=>sh}),sh=({url:e})=>new Response(`<input
  class="input mt3"
  type="text"
  readonly
  name="count"
  value="${+(new URL(e).searchParams.get(`count`)??``)+1}"
  fetch="incrementCancel"
  debounce="2000"
  src="/increment/input"
  result="incCancelResult"
  render="incCancelResult"
  position="replaceWith"
  cancel="cancelIncrement"
/>`),ch=e({});Object.assign(globalThis,{myFirstLocalResolver:()=>new Response(`
    Hello from the browser! 🎉
  `)});var lh=e({});Object.assign(globalThis,{loadDelayedList:()=>new Response(`<dl class="dl" position="append" render="delayedResponse"></dl>`)});var uh=e({default:()=>fh}),dh=0,fh=async()=>{let e=++dh,t=Math.random()*1e4+1e3|0;return await(e=>new Promise(t=>setTimeout(t,e)))(t),new Response(`<dt>Request #${e}</dt>
<dd>Took ${t}ms</dd>
`)},ph=e({default:()=>gh}),mh={a:`<p>The A page content.</p>`,b:`<p>The B page content.</p>`,c:`<p>The C page content.</p>`},hh=new URLPattern({pathname:`/navigate/history/:name/`}),gh=({headers:e,url:t})=>{let n=mh[hh.exec(t)?.pathname.groups.name??``];return n==null?new Response(null,{status:404}):e.get(`X-Requested-With`)===`XMLHttpRequest`?new Response(n):new Response(`<div>
  <a
    href="../a"
    on:click="pushStateA"
    navigate="pushStateA"
    navigate-method="pushState"
  >
    Push A
  </a> | <a
    href="../b"
    on:click="pushStateB"
    navigate="pushStateB"
    navigate-method="pushState"
  >
    Push B
  </a> | <a
    href="../c"
    on:click="pushStateC"
    navigate="pushStateC"
    navigate-method="pushState"
  >
    Push C
  </a>
</div>
<div class="mt2">
  <a
    href="../a"
    on:click="replaceStateA"
    navigate="replaceStateA"
    navigate-method="replaceState"
  >
    Replace A
  </a> | <a
    href="../b"
    on:click="replaceStateB"
    navigate="replaceStateB"
    navigate-method="replaceState"
  >
    Replace B
  </a> | <a
    href="../c"
    on:click="replaceStateC"
    navigate="replaceStateC"
    navigate-method="replaceState"
  >
    Replace C
  </a>
</div>
<div
  on:navigate="showHistoryPage"
  fetch="showHistoryPage"
  result="historyResult"
  render="historyResult"
>
  ${n}
</div>`)},_h=e({default:()=>eg}),eg=()=>new Response(`<li class="mt3">
  Log entry from: ${new Date().toLocaleString()}
</li>
`),tg=e({default:()=>ng}),ng=()=>new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>Click handled by a parent element.</p>
`),rg=e({default:()=>ig}),ig=({url:e})=>{let t=(new URL(e).searchParams.get(`chartWidth`)??``)|0,n=dg(fg,sg(fg,t),t,500);return new Response(`<svg
  class="chart"
  height="500"
  ref:width="referenceChartWidth"
  measure="devicePixelContentBoxSize"
  render="referenceChart"
  position="replaceWith"
  viewBox="0 0 ${t} 500"
>
  <path ${n.path} />

  <line ${n.xAxis} />
  <line ${n.yAxis} />

  ${ag(n.xTicks)}
  ${ag(n.yTicks)}
</svg>`)},ag=e=>e.map(({text:e,label:t,line:n})=>`<text ${e}>${t}</text><line ${n} />`).join(``),og=e=>{let t=Array.from({length:10},()=>Math.random()*100|0),n=Array(e),r=e=>{if(e<0)return t[0]+(t[0]-t[1]);if(e>=t.length){let e=t.length;return t[e-1]+(t[e-1]-t[e-2])}return t[e]};for(let i=0;i<e;++i){let a=i/(e-1)*(t.length-1),o=Math.floor(a),s=a-o,c=r(o-1),l=r(o),u=r(o+1),d=r(o+2),f=.5*(2*l+(-c+u)*s+(2*c-5*l+4*u-d)*s*s+(-c+3*l-3*u+d)*s*s*s);n[i]=f}return n},sg=(e,t)=>{if((t|=0)<1)return[];let n=e.length;if(t===1)return[e[n/2|0]];if(t>n)return e;let r=Array(t);for(let i=0,a;i<t;++i)a=i/(t-1),r[i]=e[Math.round(a*(n-1))];return r},cg=(e,t=2)=>parseFloat(e.toFixed(t)),lg=([e,t])=>e+`="`+t+`"`,ug=e=>Object.entries(e).map(lg).join(` `),dg=(e,t,n,r)=>{let i=t.length;return{path:ug({d:t.reduce((e,t,a)=>(e[a]=`${a?`L`:`M`} ${cg(a/(i-1)*n)} ${cg(r-t/100*r)}`,e),Array(i)).join(` `)}),xTicks:Array.from({length:11},(t,i)=>{let a=cg(i/10),o=cg(a*n-1),s=ug(i?{x:10-r,y:o+(i<10?4:0),transform:`rotate(-90)`}:{x:o+10,y:r-10});return{line:ug({x1:o,y1:r,x2:o,y2:r-6}),text:s,label:(a*e.length).toLocaleString()}}),yTicks:Array.from({length:6},(e,t)=>{let n=t/5,i=cg(r-n*r+1);return{line:ug({x1:0,y1:i,x2:6,y2:i}),text:ug({x:10,y:i+(!t||t>4?10:4)}),label:cg(n*100)}}),xAxis:ug({x1:0,y1:0,x2:0,y2:r}),yAxis:ug({x1:0,y1:r,x2:n,y2:r})}},fg=og(1e7),pg=e({default:()=>hg}),mg=0,hg=()=>new Response(`Saved for the
<code class="dib mt2">${++mg}</code>${gg(mg)} time
on <code>${new Date().toLocaleString()}</code>.
`),gg=e=>{let t=e+``,n=t.length,r=t[--n];if(t[--n]!==`1`)switch(r){case`1`:return`st`;case`2`:return`nd`;case`3`:return`rd`}return`th`},_g=e({}),e_=[{id:1,label:`To Do`,items:[{id:1,label:`Find out where Soul Stone is`}]},{id:2,label:`In Progress`,items:[{id:2,label:`Collect Time Stone from Dr. Strange`},{id:3,label:`Collect Mind Stone from Vision`},{id:4,label:`Collect Reality Stone from the Collector`}]},{id:3,label:`Done`,items:[{id:5,label:`Collect Power Stone from Xandar`},{id:6,label:`Collect Space Stone from Asgard`}]}],t_=(e,t,n)=>`<div class="dropzone-stand-in">
  <div class="dropzone"></div>
  <div
    dropzone
    if:dropping="${e}"
    if="${e}"
    class="dropzone"
    x-class="placeholder"
    on:dropcomplete="commitTaskDrop"
    fetch="commitTaskDrop"
    action="javascript:moveKanbanTask"
    result="kanbanBoard"
  >
    <div link:data-height="taskHeight">
      <input type="hidden" name="src-group" accept="src-group">
      <input type="hidden" name="dst-group" value="${t}">
      <input type="hidden" name="src-task" accept="src-task">
      <input type="hidden" name="dst-task" value="${n}">
    </div>
  </div>
</div>`,n_=()=>new Response(e_.map(e=>`<div class="task-column">
  <h2>${e.label}</h2>
  <ul class="tasks">
    ${e.items.map(t=>`${t_(`droppingTask_${t.id}`,e.id,t.id)}
    <li
      draggable="true"
      effect-allowed="move"
      if:dragging="draggingTask_${t.id}"
      if="draggingTask_${t.id}"
      class="task"
      x-class="task dragged-task"
      x-ref:height="taskHeight"
    >
      ${t.label}
      <input type="hidden" accept="src-group" value="${e.id}">
      <input type="hidden" accept="src-task" value="${t.id}">
    </li>`).join(``)}
    ${t_(`droppingGroup_${e.id}`,e.id,``)}
  </ul>
</div>`).join(``));Object.assign(globalThis,{loadKanbanBoard:n_,moveKanbanTask:({url:e})=>{let t=new URL(e).searchParams,n=+(t.get(`src-group`)??``),r=+(t.get(`src-task`)??``),i=+(t.get(`dst-group`)??``),a=+(t.get(`dst-task`)??``),o=e_.find(e=>e.id===n),s=e_.find(e=>e.id===i);if(!o||!s)return new Response(null,{status:400});let c=o.items.findIndex(e=>e.id===r);if(c===-1)return new Response(null,{status:404});let[l]=o.items.splice(c,1),u=s.items.findIndex(e=>e.id===a);return s.items.splice(u===-1?s.items.length:u,0,l),n_()}});var r_=e({default:()=>a_}),i_=[`red`,`orange`,`gold`,`yellow`,`purple`,`pink`,`green`,`navy`,`blue`],a_=()=>new Response(`<div
  class="w3 h3 bg-${i_[Math.random()*i_.length|0]}"
  on:discover="startPolling"
  fetch="startPolling"
  debounce="5000"
  get="/recipe/polling"
  on:result="startPolling"
  result="pollingResult"
  render="pollingResult"
  position="replaceWith"
></div>`),o_=e({default:()=>s_}),s_=({url:e})=>new Response(`<small class="VPBadge info mt3">
  Not much 🤷
</small>

<dl class="dl">
  <dt>Message:</dt>
  <dd>${new URL(e).searchParams.get(`message`)}</dd>
</dl>
`),c_=e({default:()=>u_}),l_=3e5,u_=()=>new Response(Array.from({length:Math.ceil(l_/100)},(e,t)=>{let n=Math.min(100,l_-t*100)*50;return`<div style="height: ${n}px;"
  on:reveal="loadGrid_${t} cancelClearGrid_${t}"
  on:conceal="cancelLoadGrid_${t}"
  fetch="loadGrid_${t}"
  debounce="200"
  cancel="cancelLoadGrid_${t}"
  src="/recipe/virtualization/leaves?offset=${t}&height=${n}"
  result="gridLeaves_${t}"
  render="gridLeaves_${t}"
  position="replaceWith"></div>`}).join(``)),d_=e({});Object.assign(globalThis,{gridCleanup:({url:e})=>{let t=new URL(e).searchParams,n=+t.get(`offset`),r=+t.get(`height`);return new Response(`<div
  style="height: ${r}px;"
  on:reveal="loadGrid_${n} cancelClearGrid_${n}"
  on:conceal="cancelLoadGrid_${n}"
  fetch="loadGrid_${n}"
  debounce="200"
  cancel="cancelLoadGrid_${n}"
  src="/recipe/virtualization/leaves?offset=${n}&height=${r}"
  result="gridLeaves_${n}"
  render="gridLeaves_${n}"
  position="replaceWith"
></div>`)}});var f_=e({default:()=>p_}),p_=({url:e})=>{let t=new URL(e).searchParams,n=+t.get(`offset`),r=+t.get(`height`),i=n*100;return new Response(`<div
  style="height: ${r}px;"
  on:reveal="cancelClearGrid_${n}"
  on:conceal="clearGrid_${n} cancelLoadGrid_${n}"
  fetch="clearGrid_${n}"
  debounce="1000"
  cancel="cancelClearGrid_${n}"
  src="javascript:gridCleanup?offset=${n}&height=${r}"
  result="gridLeaves_${n}"
  render="gridLeaves_${n}"
  position="replaceWith"
>${Array.from({length:Math.min(100,h_-i)},(e,t)=>{let{num:n,temperature:r,label:a}=g_[i+t];return`<div class="grid-row">
      <div>${n}</div>
      <div>${a}</div>
      <div>${r}</div>
    </div>`}).join(``)}</div>`)},m_=[`Deep Freezing`,`Freezing`,`Cold`,`Cool`,`Mild Moderate`,`Moderate`,`Warm`,`Hot`,`Very Hot`,`Scorching`],h_=3e5,g_=Array.from({length:h_},(e,t)=>({num:t+1,temperature:(t=Math.random()*100).toFixed(2),label:m_[Math.max(0,(t-1)/10|0)]})),__=e({default:()=>n1}),e1={a:`<div class="h-100 bg-purple"></div>`,b:`<div class="h-100 bg-navy"></div>`,c:`<div class="h-100 bg-blue"></div>`},t1=new URLPattern({pathname:`/render/:name/`}),n1=({headers:e,url:t})=>{let n=e1[t1.exec(t)?.pathname.groups.name??``];return n==null?new Response(null,{status:404}):e.get(`X-Requested-With`)===`XMLHttpRequest`?new Response(n):new Response(`<p>
  This example uses
  <a href="https://animate.style/" target="_blank">Animate.css</a>
  for the transition animations.
</p>

<a
  href="../a"
  on:click="transitionA"
  navigate="transitionA"
  navigate-method="pushState"
>
  Page A
</a> | <a
  href="../b"
  on:click="transitionB"
  navigate="transitionB"
  navigate-method="pushState"
>
  Page B
</a> | <a
  href="../c"
  on:click="transitionC"
  navigate="transitionC"
  navigate-method="pushState"
>
  Page C
</a>

<div
  class="h5 mt3 transition-example"
  on:navigate="showTransitionPage"
  fetch="showTransitionPage"
  result="transitionResult"
  render="transitionResult"
  transition
>
  ${n}
</div>`)},r1=e({default:()=>i1}),i1=({url:e})=>{let t=new URL(e).searchParams.get(`switch`);return new Response(`<div
  render="keyResult"
  position="replaceWith"
>
  <button
    type="button"
    class="btn mb3"
    on:click="toggleKey"
    fetch="toggleKey"
    href="/render/key"
    name="switch"
    value="${t===`hide`?`show`:`hide`}"
    result="keyResult"
  >
    ${t} notification
  </button>

  <div>
    ${t===`hide`?`<div key="notification" class="info custom-block">
          <p class="custom-block-title custom-block-title-default">INFO</p>
          <p>Just passing by...</p>
        </div>`:``}

    <div>
      <dl class="dl">
        <dt>Roses are</dt>
        <dd>red</dd>
        <dt>Violets are</dt>
        <dd>blue</dd>
        <dt>KEML is</dt>
        <dd>awesome</dd>
        <dt>And so are</dt>
        <dd>you</dd>
      </dl>
    </div>
  </div>
</div>
`)},a1=e({default:()=>o1}),o1=()=>new Response(`<img src="/keml/cat.jpg" alt="cat">

<p>Bazinga 😅</p>
`),s1=e({default:()=>l1}),c1=[`There`,`are`,`seven`,`items`,`in`,`the`,`list.`],l1=()=>new Response(`<span id="count">${c1.length}</span>

<ol id="list">
  ${c1.map(e=>`<li>${e}</li>`).join(``)}
</ol>
`),u1=e({default:()=>d1}),d1=({headers:e})=>new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>Just don't tell anyone 😀</p>

<dl class="dl">
  <dt>Secret identity:</dt>
  <dd>${e.get(`batman`)}</dd>
</dl>
`),f1=e({default:()=>p1}),p1=()=>new Response(`<small class="VPBadge info mt3">
  Oh, no!
</small>

<p>An error has occurred 🤷</p>
`,{status:500}),m1=e({default:()=>h1}),h1=()=>new Response(`<small class="VPBadge info mt3">
  Hurray
</small>

<p>Everything is awesome 🎉</p>
`),g1=e({default:()=>e0});async function*_1(){for(;;)yield`event: inception-clock
`,yield`data: ${a0(1716062717e3).map(o0).join(``)}
`,yield`
`,await t0(1e3)}var e0=({signal:e})=>new Response(n0(_1(),e),{headers:{"Content-Type":`text/event-stream`}}),t0=e=>new Promise(t=>setTimeout(t,e)),n0=(e,t)=>new ReadableStream({async pull(t){let{value:n,done:r}=await e.next();r?t.close():t.enqueue(n)},cancel(){e.return(void 0)},start(n){t.addEventListener(`abort`,()=>{n.close(),e.return(void 0)},{once:!0})}}).pipeThrough(new TextEncoderStream),r0=[[`years`,`year`,31104e6],[`months`,`month`,2592e6],[`days`,`day`,864e5],[`hours`,`hour`,36e5],[`minutes`,`minute`,6e4],[`seconds`,`second`,1e3]],i0=[[],[],[],[],[],[]],a0=e=>{let t=Date.now()-e,n,r=-1,i,a,o;for(;++r<6;)n=r0[r],o=i0[r],a=n[2],i=t/a|0,t-=i*a,o[0]=(r>3&&i<10?`0`:``)+i,o[1]=n[+(i===1)];return i0},o0=([e,t])=>`<span>`+e+`</span><span>`+t+`</span>`,s0=e({default:()=>c0}),c0=async()=>(await(e=>new Promise(t=>setTimeout(t,e)))(2e3),new Response),l0=e({default:()=>u0}),u0=({url:e})=>{let t=new URL(e).searchParams.get(`switch`);return new Response(`<button
  class="btn mr3"
  on:click="sendIfFailure"
  fetch="sendIfFailure"
  href="/state/failure"
  name="switch"
  value="${t===`failure`?`success`:`failure`}"
  result="ifFailureResult"
  render="ifFailureResult"
  position="replaceWith"
  if:failure="isFailure"
>
  get ${t}
</button>`,{status:t===`failure`?200:500})},d0=e({default:()=>p0});async function*f0(){yield`<dt>Roses are</dt><dd>red</dd>`,yield`<!-- KEML -->`,await m0(2e3),yield`<dt>Violets are</dt><dd>blue</dd>`,yield`<!-- KEML -->`,await m0(2e3),yield`<dt>KEML is</dt><dd>awesome</dd>`,yield`<!-- KEML -->`,await m0(2e3),yield`<dt>And so are</dt><dd>you!</dd>`}var p0=()=>new Response(h0(f0())),m0=e=>new Promise(t=>setTimeout(t,e)),h0=e=>new ReadableStream({async pull(t){let{value:n,done:r}=await e.next();r?t.close():t.enqueue(n)}}).pipeThrough(new TextEncoderStream),g0=e({default:()=>_0}),_0=async e=>{let t=await e.formData();return new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>
  No HTML forms were harmed in the creation of this demo ;)
</p>

<dl class="dl">
  <dt>Hello:</dt>
  <dd>${t.get(`name`)}</dd>
</dl>
`)},ev=e({default:()=>tv}),tv=async e=>{let t=await e.formData();return new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>
  Form submissions might not be exciting,
  but where would the web be without them?
</p>

<dl class="dl">
  <dt>Hello:</dt>
  <dd>${t.get(`name`)}</dd>
  <dt>Form and br say:</dt>
  <dd>${t.get(`form`)} ${t.get(`br`)}</dd>
</dl>
`)},nv=e({});Object.assign(globalThis,{timeoutFallback:()=>new Response(`
    But, couldn't wait for it to load
    and settled for this instead.
  `)});var rv=e({default:()=>iv}),iv=async()=>(await(e=>new Promise(t=>setTimeout(t,e)))(2e3),new Response(`We wanted this.`)),av=(e,t)=>e.slice(10,-t.length),ov=Object.assign({"/snippets/broadcast/increment.mts":`export default ({ url }: Request) =>
  new Response(\`<input
  type="text"
  class="input"
  name="counter"
  value="\${+(new URL(url).searchParams.get("counter") ?? "") + 1}"
  readonly
  render="broadcastedIncrement"
  position="replaceWith"
/>\`);
`,"/snippets/endpoint/override.mts":`export default ({ url, method }: Request) =>
  new Response(\`<small class="VPBadge info mt3">
  Request received
</small>

<dl class="dl">
  <dt>Endpoint:</dt>
  <dd>\${new URL(url).pathname}</dd>
  <dt>Method:</dt>
  <dd>\${method}</dd>
</dl>
\`);
`,"/snippets/event/modifier.mts":`export default ({ url }: Request) =>
  new Response(\`<small class="VPBadge info mt3">
  Shortcut triggered
</small>

<p>You just used your first hotkey with KEML!</p>

<dl class="dl">
  <dt>Your message:</dt>
  <dd>\${new URL(url).searchParams.get("message")}</dd>
</dl>
\`);
`,"/snippets/expensive/work.mts":`export default ({ url }: Request) =>
  new Response(\`<small class="VPBadge info mt3">
  Complete
</small>

<p>Imagine that this value was hard to compute!</p>

<dl class="dl">
  <dt>You said:</dt>
  <dd>\${new URL(url).searchParams.get("message")}</dd>
  <dt>Answer:</dt>
  <dd>42</dd>
</dl>
\`);
`,"/snippets/increment/delayed-input.mts":`const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

export default async ({ url }: Request) => {
  await sleep(2000);

  return new Response(\`<input
  class="input mt3"
  type="text"
  readonly
  name="count"
  value="\${+(new URL(url).searchParams.get("count") ?? "") + 1}"
  fetch="incrementAbort"
  src="/increment/delayed-input"
  result="incAbortResult"
  render="incAbortResult"
  position="replaceWith"
  abort="abortIncrement"
  if:loading="loadingAbort"
/>\`);
};
`,"/snippets/increment/input.mts":`export default ({ url }: Request) =>
  new Response(\`<input
  class="input mt3"
  type="text"
  readonly
  name="count"
  value="\${+(new URL(url).searchParams.get("count") ?? "") + 1}"
  fetch="incrementCancel"
  debounce="2000"
  src="/increment/input"
  result="incCancelResult"
  render="incCancelResult"
  position="replaceWith"
  cancel="cancelIncrement"
/>\`);
`,"/snippets/local/resolver.mts":`const myFirstLocalResolver = () =>
  new Response(\`
    Hello from the browser! 🎉
  \`);

Object.assign(globalThis, { myFirstLocalResolver });
`,"/snippets/multiplex/clear.mts":`const loadDelayedList = () =>
  new Response(
    '<dl class="dl" position="append" render="delayedResponse"></dl>',
  );

Object.assign(globalThis, { loadDelayedList });
`,"/snippets/multiplex/log.mts":`const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

let reqNum = 0;

export default async () => {
  const i = ++reqNum;
  let delay = (Math.random() * 10000 + 1000) | 0;

  await sleep(delay);

  return new Response(\`<dt>Request #\${i}</dt>
<dd>Took \${delay}ms</dd>
\`);
};
`,"/snippets/navigate/history/[page].mts":`const pages: Record<string, string> = {
  a: "<p>The A page content.</p>",
  b: "<p>The B page content.</p>",
  c: "<p>The C page content.</p>",
};

const namePattern = new URLPattern({ pathname: "/navigate/history/:name/" });

export default ({ headers, url }: Request) => {
  const name = namePattern.exec(url)?.pathname.groups["name"] ?? "";
  const page = pages[name];

  if (page == null) {
    return new Response(null, { status: 404 });
  }

  if (headers.get("X-Requested-With") === "XMLHttpRequest") {
    return new Response(page);
  }

  return new Response(\`<div>
  <a
    href="../a"
    on:click="pushStateA"
    navigate="pushStateA"
    navigate-method="pushState"
  >
    Push A
  </a> | <a
    href="../b"
    on:click="pushStateB"
    navigate="pushStateB"
    navigate-method="pushState"
  >
    Push B
  </a> | <a
    href="../c"
    on:click="pushStateC"
    navigate="pushStateC"
    navigate-method="pushState"
  >
    Push C
  </a>
</div>
<div class="mt2">
  <a
    href="../a"
    on:click="replaceStateA"
    navigate="replaceStateA"
    navigate-method="replaceState"
  >
    Replace A
  </a> | <a
    href="../b"
    on:click="replaceStateB"
    navigate="replaceStateB"
    navigate-method="replaceState"
  >
    Replace B
  </a> | <a
    href="../c"
    on:click="replaceStateC"
    navigate="replaceStateC"
    navigate-method="replaceState"
  >
    Replace C
  </a>
</div>
<div
  on:navigate="showHistoryPage"
  fetch="showHistoryPage"
  result="historyResult"
  render="historyResult"
>
  \${page}
</div>\`);
};
`,"/snippets/once/log.mts":`export default () =>
  new Response(\`<li class="mt3">
  Log entry from: \${new Date().toLocaleString()}
</li>
\`);
`,"/snippets/parent/handler.mts":`export default () =>
  new Response(\`<small class="VPBadge info mt3">
  Received
</small>

<p>Click handled by a parent element.</p>
\`);
`,"/snippets/recipe/chart.mts":`export default ({ url }: Request) => {
  // available rendering area reported by the client
  const width = +(new URL(url).searchParams.get("chartWidth") ?? "") | 0;
  const height = 500;

  // sample down to at most one data point per available pixel
  // this is going to look identical in the UI, but is no longer absurd
  const data = sampleSeries(series, width);

  // prepare svg compatible values
  const chart = generateChart(series, data, width, height);

  return new Response(\`<svg
  class="chart"
  height="\${height}"
  ref:width="referenceChartWidth"
  measure="devicePixelContentBoxSize"
  render="referenceChart"
  position="replaceWith"
  viewBox="0 0 \${width} \${height}"
>
  <path \${chart.path} />

  <line \${chart.xAxis} />
  <line \${chart.yAxis} />

  \${printTicks(chart.xTicks)}
  \${printTicks(chart.yTicks)}
</svg>\`);
};

const printTicks = (
  ticks: { line: string; text: string; label: string | number }[],
) =>
  ticks
    .map(
      ({ text, label, line }) =>
        \`<text \${text}>\${label}</text><line \${line} />\`,
    )
    .join("");

/**
 * Make an array of numbers the size of n.
 * Don't worry about the math, it is not important.
 */
const generateSeries = (n: number): number[] => {
  const p = Array.from({ length: 10 }, () => (Math.random() * 100) | 0);
  const result = new Array<number>(n);

  const get = (i: number) => {
    if (i < 0) {
      return p[0]! + (p[0]! - p[1]!);
    }
    if (i >= p.length) {
      const n = p.length;
      return p[n - 1]! + (p[n - 1]! - p[n - 2]!);
    }
    return p[i]!;
  };

  for (let i = 0; i < n; ++i) {
    const t = (i / (n - 1)) * (p.length - 1);
    const i0 = Math.floor(t);
    const t0 = t - i0;

    const p0 = get(i0 - 1);
    const p1 = get(i0);
    const p2 = get(i0 + 1);
    const p3 = get(i0 + 2);

    const v =
      0.5 *
      (2 * p1 +
        (-p0 + p2) * t0 +
        (2 * p0 - 5 * p1 + 4 * p2 - p3) * t0 * t0 +
        (-p0 + 3 * p1 - 3 * p2 + p3) * t0 * t0 * t0);

    result[i] = v;
  }

  return result;
};

/**
 * Pick values at regular intervals to shrink the array such that it
 * does not exceed the width.
 * If you think that this is lossy, you're right.
 * But it's no more lossy than what the browser would have had to do
 * when rendering the full dataset at this resolution.
 */
const sampleSeries = (series: number[], width: number): number[] => {
  width |= 0;
  if (width < 1) {
    return [];
  }

  const n = series.length;

  if (width === 1) {
    return [series[(n / 2) | 0]!];
  }

  if (width > n) {
    return series;
  }

  const result = new Array(width);

  for (let x = 0, t; x < width; ++x) {
    t = x / (width - 1);
    result[x] = series[Math.round(t * (n - 1))];
  }

  return result;
};

const toFixed = (input: number, fractionDigits = 2) =>
  parseFloat(input.toFixed(fractionDigits));

const joinAttrs = ([key, val]: [string, string]) => key + "=" + '"' + val + '"';

const printAttrs = (obj: object) =>
  Object.entries(obj).map(joinAttrs).join(" ");

/**
 * Turn our numbers into a more convenient representation for SVG generation.
 */
const generateChart = (
  series: number[],
  data: number[],
  width: number,
  height: number,
) => {
  const n = data.length;

  return {
    path: printAttrs({
      d: data
        .reduce(
          (acc, val, i) => (
            (acc[i] =
              \`\${i ? "L" : "M"} \${toFixed((i / (n - 1)) * width)} \${toFixed(height - (val / 100) * height)}\`),
            acc
          ),
          new Array<string>(n),
        )
        .join(" "),
    }),
    xTicks: Array.from({ length: 11 }, (_, i) => {
      const index = toFixed(i / 10);
      const y = toFixed(index * width - 1);

      const text = printAttrs(
        i ?
          { x: 10 - height, y: y + (i < 10 ? 4 : 0), transform: "rotate(-90)" }
        : { x: y + 10, y: height - 10 },
      );

      return {
        line: printAttrs({ x1: y, y1: height, x2: y, y2: height - 6 }),
        text,
        label: (index * series.length).toLocaleString(),
      };
    }),
    yTicks: Array.from({ length: 6 }, (_, i) => {
      const value = i / 5;
      const y = toFixed(height - value * height + 1);

      return {
        line: printAttrs({ x1: 0, y1: y, x2: 6, y2: y }),
        text: printAttrs({ x: 10, y: y + (!i || i > 4 ? 10 : 4) }),
        label: toFixed(value * 100),
      };
    }),
    xAxis: printAttrs({ x1: 0, y1: 0, x2: 0, y2: height }),
    yAxis: printAttrs({ x1: 0, y1: height, x2: width, y2: height }),
  };
};

/**
 * Obtain an intentionally absurd number of data points.
 * This will be an array with ten million numbers!
 */
const series = generateSeries(10_000_000);
`,"/snippets/recipe/confirmation.mts":`let times = 0;

export default () =>
  new Response(\`Saved for the
<code class="dib mt2">\${++times}</code>\${suffix(times)} time
on <code>\${new Date().toLocaleString()}</code>.
\`);

const suffix = (value: number) => {
  const str = value + "";
  let len = str.length;
  const last = str[--len];

  if (str[--len] !== "1")
    switch (last) {
      case "1":
        return "st";
      case "2":
        return "nd";
      case "3":
        return "rd";
    }

  return "th";
};
`,"/snippets/recipe/kanban.mts":`const tasks = [
  {
    id: 1,
    label: "To Do",
    items: [{ id: 1, label: "Find out where Soul Stone is" }],
  },
  {
    id: 2,
    label: "In Progress",
    items: [
      { id: 2, label: "Collect Time Stone from Dr. Strange" },
      { id: 3, label: "Collect Mind Stone from Vision" },
      { id: 4, label: "Collect Reality Stone from the Collector" },
    ],
  },
  {
    id: 3,
    label: "Done",
    items: [
      { id: 5, label: "Collect Power Stone from Xandar" },
      { id: 6, label: "Collect Space Stone from Asgard" },
    ],
  },
];

const getDropZone = (
  action: string,
  dstGroup: number,
  dstTask: string | number,
) => \`<div class="dropzone-stand-in">
  <div class="dropzone"></div>
  <div
    dropzone
    if:dropping="\${action}"
    if="\${action}"
    class="dropzone"
    x-class="placeholder"
    on:dropcomplete="commitTaskDrop"
    fetch="commitTaskDrop"
    action="javascript:moveKanbanTask"
    result="kanbanBoard"
  >
    <div link:data-height="taskHeight">
      <input type="hidden" name="src-group" accept="src-group">
      <input type="hidden" name="dst-group" value="\${dstGroup}">
      <input type="hidden" name="src-task" accept="src-task">
      <input type="hidden" name="dst-task" value="\${dstTask}">
    </div>
  </div>
</div>\`;

const loadKanbanBoard = () =>
  new Response(
    tasks
      .map(
        group =>
          \`<div class="task-column">
  <h2>\${group.label}</h2>
  <ul class="tasks">
    \${group.items
      .map(
        task =>
          \`\${getDropZone(\`droppingTask_\${task.id}\`, group.id, task.id)}
    <li
      draggable="true"
      effect-allowed="move"
      if:dragging="draggingTask_\${task.id}"
      if="draggingTask_\${task.id}"
      class="task"
      x-class="task dragged-task"
      x-ref:height="taskHeight"
    >
      \${task.label}
      <input type="hidden" accept="src-group" value="\${group.id}">
      <input type="hidden" accept="src-task" value="\${task.id}">
    </li>\`,
      )
      .join("")}
    \${getDropZone(\`droppingGroup_\${group.id}\`, group.id, "")}
  </ul>
</div>\`,
      )
      .join(""),
  );

const moveKanbanTask = ({ url }: Request) => {
  const params = new URL(url).searchParams;
  const srcGroup = +(params.get("src-group") ?? "");
  const srcTask = +(params.get("src-task") ?? "");
  const dstGroup = +(params.get("dst-group") ?? "");
  const dstTask = +(params.get("dst-task") ?? "");

  const source = tasks.find(group => group.id === srcGroup);
  const destination = tasks.find(group => group.id === dstGroup);
  if (!source || !destination) {
    return new Response(null, { status: 400 });
  }

  const index = source.items.findIndex(task => task.id === srcTask);
  if (index === -1) {
    return new Response(null, { status: 404 });
  }

  const [task] = source.items.splice(index, 1);
  const target = destination.items.findIndex(task => task.id === dstTask);
  destination.items.splice(
    target === -1 ? destination.items.length : target,
    0,
    task!,
  );

  return loadKanbanBoard();
};

Object.assign(globalThis, { loadKanbanBoard, moveKanbanTask });
`,"/snippets/recipe/polling.mts":`const colors = [
  "red",
  "orange",
  "gold",
  "yellow",
  "purple",
  "pink",
  "green",
  "navy",
  "blue",
];

export default () =>
  new Response(\`<div
  class="w3 h3 bg-\${colors[(Math.random() * colors.length) | 0]}"
  on:discover="startPolling"
  fetch="startPolling"
  debounce="5000"
  get="/recipe/polling"
  on:result="startPolling"
  result="pollingResult"
  render="pollingResult"
  position="replaceWith"
></div>\`);
`,"/snippets/recipe/prompt.mts":`export default ({ url }: Request) =>
  new Response(\`<small class="VPBadge info mt3">
  Not much 🤷
</small>

<dl class="dl">
  <dt>Message:</dt>
  <dd>\${new URL(url).searchParams.get("message")}</dd>
</dl>
\`);
`,"/snippets/recipe/virtualization/branches.mts":`const total = 300_000;

export default () =>
  new Response(
    Array.from({ length: Math.ceil(total / 100) }, (_, offset) => {
      const height = Math.min(100, total - offset * 100) * 50;

      return \`<div style="height: \${height}px;"
  on:reveal="loadGrid_\${offset} cancelClearGrid_\${offset}"
  on:conceal="cancelLoadGrid_\${offset}"
  fetch="loadGrid_\${offset}"
  debounce="200"
  cancel="cancelLoadGrid_\${offset}"
  src="/recipe/virtualization/leaves?offset=\${offset}&height=\${height}"
  result="gridLeaves_\${offset}"
  render="gridLeaves_\${offset}"
  position="replaceWith"></div>\`;
    }).join(""),
  );
`,"/snippets/recipe/virtualization/cleanup.mts":`const gridCleanup = ({ url }: Request) => {
  const params = new URL(url).searchParams;
  const offset = +params.get("offset")!;
  const height = +params.get("height")!;

  return new Response(\`<div
  style="height: \${height}px;"
  on:reveal="loadGrid_\${offset} cancelClearGrid_\${offset}"
  on:conceal="cancelLoadGrid_\${offset}"
  fetch="loadGrid_\${offset}"
  debounce="200"
  cancel="cancelLoadGrid_\${offset}"
  src="/recipe/virtualization/leaves?offset=\${offset}&height=\${height}"
  result="gridLeaves_\${offset}"
  render="gridLeaves_\${offset}"
  position="replaceWith"
></div>\`);
};

Object.assign(globalThis, { gridCleanup });
`,"/snippets/recipe/virtualization/leaves.mts":`export default ({ url }: Request) => {
  const params = new URL(url).searchParams;
  const offset = +params.get("offset")!;
  const height = +params.get("height")!;
  const index = offset * 100;

  return new Response(\`<div
  style="height: \${height}px;"
  on:reveal="cancelClearGrid_\${offset}"
  on:conceal="clearGrid_\${offset} cancelLoadGrid_\${offset}"
  fetch="clearGrid_\${offset}"
  debounce="1000"
  cancel="cancelClearGrid_\${offset}"
  src="javascript:gridCleanup?offset=\${offset}&height=\${height}"
  result="gridLeaves_\${offset}"
  render="gridLeaves_\${offset}"
  position="replaceWith"
>\${Array.from({ length: Math.min(100, total - index) }, (_, i) => {
    const { num, temperature, label } = table[index + i]!;

    return \`<div class="grid-row">
      <div>\${num}</div>
      <div>\${label}</div>
      <div>\${temperature}</div>
    </div>\`;
  }).join("")}</div>\`);
};

const tempLabels = [
  "Deep Freezing",
  "Freezing",
  "Cold",
  "Cool",
  "Mild Moderate",
  "Moderate",
  "Warm",
  "Hot",
  "Very Hot",
  "Scorching",
];

const total = 300_000;

const table = Array.from({ length: total }, (_, i) => ({
  num: i + 1,
  temperature: (i = Math.random() * 100).toFixed(2),
  label: tempLabels[Math.max(0, ((i - 1) / 10) | 0)],
}));
`,"/snippets/render/[page].mts":`const pages: Record<string, string> = {
  a: '<div class="h-100 bg-purple"></div>',
  b: '<div class="h-100 bg-navy"></div>',
  c: '<div class="h-100 bg-blue"></div>',
};

const namePattern = new URLPattern({ pathname: "/render/:name/" });

export default ({ headers, url }: Request) => {
  const name = namePattern.exec(url)?.pathname.groups["name"] ?? "";
  const page = pages[name];

  if (page == null) {
    return new Response(null, { status: 404 });
  }

  if (headers.get("X-Requested-With") === "XMLHttpRequest") {
    return new Response(page);
  }

  return new Response(\`<p>
  This example uses
  <a href="https://animate.style/" target="_blank">Animate.css</a>
  for the transition animations.
</p>

<a
  href="../a"
  on:click="transitionA"
  navigate="transitionA"
  navigate-method="pushState"
>
  Page A
</a> | <a
  href="../b"
  on:click="transitionB"
  navigate="transitionB"
  navigate-method="pushState"
>
  Page B
</a> | <a
  href="../c"
  on:click="transitionC"
  navigate="transitionC"
  navigate-method="pushState"
>
  Page C
</a>

<div
  class="h5 mt3 transition-example"
  on:navigate="showTransitionPage"
  fetch="showTransitionPage"
  result="transitionResult"
  render="transitionResult"
  transition
>
  \${page}
</div>\`);
};
`,"/snippets/render/key.mts":`export default ({ url }: Request) => {
  const value = new URL(url).searchParams.get("switch");

  return new Response(\`<div
  render="keyResult"
  position="replaceWith"
>
  <button
    type="button"
    class="btn mb3"
    on:click="toggleKey"
    fetch="toggleKey"
    href="/render/key"
    name="switch"
    value="\${value === "hide" ? "show" : "hide"}"
    result="keyResult"
  >
    \${value} notification
  </button>

  <div>
    \${
      value === "hide" ?
        \`<div key="notification" class="info custom-block">
          <p class="custom-block-title custom-block-title-default">INFO</p>
          <p>Just passing by...</p>
        </div>\`
      : ""
    }

    <div>
      <dl class="dl">
        <dt>Roses are</dt>
        <dd>red</dd>
        <dt>Violets are</dt>
        <dd>blue</dd>
        <dt>KEML is</dt>
        <dd>awesome</dd>
        <dt>And so are</dt>
        <dd>you</dd>
      </dl>
    </div>
  </div>
</div>
\`);
};
`,"/snippets/render/position.mts":`export default () =>
  new Response(\`<img src="/keml/cat.jpg" alt="cat">

<p>Bazinga 😅</p>
\`);
`,"/snippets/render/select.mts":`const list = ["There", "are", "seven", "items", "in", "the", "list."];

export default () =>
  new Response(\`<span id="count">\${list.length}</span>

<ol id="list">
  \${list.map(item => \`<li>\${item}</li>\`).join("")}
</ol>
\`);
`,"/snippets/request/headers.mts":`export default ({ headers }: Request) =>
  new Response(\`<small class="VPBadge info mt3">
  Received
</small>

<p>Just don't tell anyone 😀</p>

<dl class="dl">
  <dt>Secret identity:</dt>
  <dd>\${headers.get("batman")}</dd>
</dl>
\`);
`,"/snippets/result/failure.mts":`export default () =>
  new Response(
    \`<small class="VPBadge info mt3">
  Oh, no!
</small>

<p>An error has occurred 🤷</p>
\`,
    { status: 500 },
  );
`,"/snippets/result/success.mts":`export default () =>
  new Response(\`<small class="VPBadge info mt3">
  Hurray
</small>

<p>Everything is awesome 🎉</p>
\`);
`,"/snippets/sse/clock.mts":`/**
 * Does this remind you of anything?
 *
 * Exactly! This is just streaming with a special SSE format 😜
 */
async function* generate() {
  while (true) {
    yield "event: inception-clock\\n";
    yield \`data: \${timeSince(1716062717000).map(segment).join("")}\\n\`;
    yield "\\n";
    await sleep(1000);
  }
}

export default ({ signal }: Request) =>
  new Response(stream(generate(), signal), {
    headers: { "Content-Type": "text/event-stream" },
  });

const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

// Boo to Chrome for not supporting ReadableStream.from
// Shame on you guys. You better straighten out soon.
const stream = (iter: AsyncGenerator<string>, signal: AbortSignal) =>
  new ReadableStream({
    async pull(c) {
      const { value, done } = await iter.next();
      done ? c.close() : c.enqueue(value);
    },

    cancel() {
      iter.return(undefined);
    },

    start(controller) {
      signal.addEventListener(
        "abort",
        () => {
          controller.close();
          iter.return(undefined);
        },
        { once: true },
      );
    },
  }).pipeThrough(new TextEncoderStream());

const timeSteps = [
  ["years", "year", 31104000000],
  ["months", "month", 2592000000],
  ["days", "day", 86400000],
  ["hours", "hour", 3600000],
  ["minutes", "minute", 60000],
  ["seconds", "second", 1000],
] as const;

const timeResult: [string, string][] = [[], [], [], [], [], []] as any;

const timeSince = (timestamp: number) => {
  let offset = Date.now() - timestamp,
    step: readonly [string, string, number],
    i = -1,
    value: number,
    multi: number,
    result: [string, string];

  while (++i < 6) {
    step = timeSteps[i]!;
    result = timeResult[i]!;
    multi = step[2];
    value = (offset / multi) | 0;
    offset -= value * multi;
    result[0] = (i > 3 && value < 10 ? "0" : "") + value;
    result[1] = step[+(value === 1) as 0 | 1];
  }

  return timeResult;
};

const segment = ([value, label]: [string, string]) =>
  "<span>" + value + "</span><span>" + label + "</span>";
`,"/snippets/state/delay.mts":`const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

export default async () => {
  await sleep(2000);

  return new Response();
};
`,"/snippets/state/failure.mts":`export default ({ url }: Request) => {
  const value = new URL(url).searchParams.get("switch");

  return new Response(
    \`<button
  class="btn mr3"
  on:click="sendIfFailure"
  fetch="sendIfFailure"
  href="/state/failure"
  name="switch"
  value="\${value === "failure" ? "success" : "failure"}"
  result="ifFailureResult"
  render="ifFailureResult"
  position="replaceWith"
  if:failure="isFailure"
>
  get \${value}
</button>\`,
    { status: value === "failure" ? 200 : 500 },
  );
};
`,"/snippets/stream/poem.mts":`/**
 * After receiving a single request, this endpoint will return
 * four separate results: the first immediately, and the next
 * three spaced two seconds apart.
 *
 * In this example server, the timing is a bit contrived for
 * simplicity.
 * In the real world, these streamed fragments may be delayed
 * by database latency, a microservice response, a chatbot
 * generating messages, or any other timing-dependent behavior.
 */
async function* generate() {
  yield "<dt>Roses are</dt><dd>red</dd>";
  yield "<!-- KEML -->";
  await sleep(2000);
  yield "<dt>Violets are</dt><dd>blue</dd>";
  yield "<!-- KEML -->";
  await sleep(2000);
  yield "<dt>KEML is</dt><dd>awesome</dd>";
  yield "<!-- KEML -->";
  await sleep(2000);
  yield "<dt>And so are</dt><dd>you!</dd>";
}

export default () => new Response(stream(generate()));

const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

// Boo to Chrome for not supporting ReadableStream.from
// Shame on you guys. You better straighten out soon.
const stream = (iter: AsyncGenerator<string>) =>
  new ReadableStream({
    async pull(c) {
      const { value, done } = await iter.next();
      done ? c.close() : c.enqueue(value);
    },
  }).pipeThrough(new TextEncoderStream());
`,"/snippets/submit/field.mts":`export default async (req: Request) => {
  const data = await req.formData();

  return new Response(\`<small class="VPBadge info mt3">
  Received
</small>

<p>
  No HTML forms were harmed in the creation of this demo ;)
</p>

<dl class="dl">
  <dt>Hello:</dt>
  <dd>\${data.get("name")}</dd>
</dl>
\`);
};
`,"/snippets/submit/form.mts":`export default async (req: Request) => {
  const data = await req.formData();

  return new Response(\`<small class="VPBadge info mt3">
  Received
</small>

<p>
  Form submissions might not be exciting,
  but where would the web be without them?
</p>

<dl class="dl">
  <dt>Hello:</dt>
  <dd>\${data.get("name")}</dd>
  <dt>Form and br say:</dt>
  <dd>\${data.get("form")} \${data.get("br")}</dd>
</dl>
\`);
};
`,"/snippets/timeout/fallback.mts":`const timeoutFallback = () =>
  new Response(\`
    But, couldn't wait for it to load
    and settled for this instead.
  \`);

Object.assign(globalThis, { timeoutFallback });
`,"/snippets/timeout/slow.mts":`const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

export default async () => {
  await sleep(2000);

  return new Response("We wanted this.");
};
`}),sv=Object.assign({"/snippets/broadcast/increment.mts":mm,"/snippets/endpoint/override.mts":gm,"/snippets/event/modifier.mts":eh,"/snippets/expensive/work.mts":nh,"/snippets/increment/delayed-input.mts":ih,"/snippets/increment/input.mts":oh,"/snippets/local/resolver.mts":ch,"/snippets/multiplex/clear.mts":lh,"/snippets/multiplex/log.mts":uh,"/snippets/navigate/history/[page].mts":ph,"/snippets/once/log.mts":_h,"/snippets/parent/handler.mts":tg,"/snippets/recipe/chart.mts":rg,"/snippets/recipe/confirmation.mts":pg,"/snippets/recipe/kanban.mts":_g,"/snippets/recipe/polling.mts":r_,"/snippets/recipe/prompt.mts":o_,"/snippets/recipe/virtualization/branches.mts":c_,"/snippets/recipe/virtualization/cleanup.mts":d_,"/snippets/recipe/virtualization/leaves.mts":f_,"/snippets/render/[page].mts":__,"/snippets/render/key.mts":r1,"/snippets/render/position.mts":a1,"/snippets/render/select.mts":s1,"/snippets/request/headers.mts":u1,"/snippets/result/failure.mts":f1,"/snippets/result/success.mts":m1,"/snippets/sse/clock.mts":g1,"/snippets/state/delay.mts":s0,"/snippets/state/failure.mts":l0,"/snippets/stream/poem.mts":d0,"/snippets/submit/field.mts":g0,"/snippets/submit/form.mts":ev,"/snippets/timeout/fallback.mts":nv,"/snippets/timeout/slow.mts":rv}),cv=Object.assign({"/snippets/allow.html":`<p>
  This is a deliberately contrived example, but it demonstrates the difference
  clearly.
</p>
<p>
  Normally, you would use the <code>input</code>
  event to react to changes in an input's value.
</p>

<label class="mv3 db">
  Default behavior prevented:
  <input
    class="input"
    on:keydown=""
  />
</label>

<label>
  Default behavior allowed:
  <input
    class="input"
    on:keydown=""
    allow:keydown
  />
</label>
`,"/snippets/blank.html":`<button
  class="btn"
  on:click="sendToVoid"
  fetch="sendToVoid"
  src="about:blank"
  result="voidResult"
>
  Clear element content
</button>

<div render="voidResult">
  <p>Lorem ipsum dolor sit amet consectetur adipiscing elit.</p>
  <p>Sit amet consectetur adipiscing elit quisque faucibus ex.</p>
  <p>Adipiscing elit quisque faucibus ex sapien vitae pellentesque.</p>
</div>
`,"/snippets/broadcast/increment.html":`<p>
  Looks like a normal increment, right? Well, it is 😉 But not so fast. There's
  more to it than meets the eye.
</p>
<p>
  Try opening another browser tab, or even several, with this same demo app.
  Clicking the "increment" button in any of them increments the counter in all
  of them!
</p>

<form
  action="/broadcast/increment"
  on:submit="getBroadcastField"
  fetch="getBroadcastField"
  result="broadcastedIncrement"
  broadcast
>
  <input
    type="text"
    class="input"
    name="counter"
    value="0"
    readonly
    render="broadcastedIncrement"
    position="replaceWith"
  />
  <button class="btn mt2">increment</button>
</form>
`,"/snippets/dragging.html":`<p>This will turn the logo upside down while dragging.</p>

<img
  src="/keml/logo.svg"
  alt="KEML"
  class="w5"
  if:dragging="draggingKEMLlogo"
  if="draggingKEMLlogo"
  x-class="w5 rotate-180"
/>
`,"/snippets/dropping.html":`<img
  src="/keml/logo.svg"
  alt="KEML"
  class="w5"
/>

<div
  dropzone
  accept="text/uri-list"
  class="h5 bg-gray flex items-center justify-center"
  if:dropping="droppingKEMLLogo"
  if="droppingKEMLLogo"
  x-class="h5 bg-green flex items-center justify-center"
>
  Drag the image over me!
</div>
`,"/snippets/endpoint/get-override.html":`<button
  type="button"
  class="btn"
  on:click="submitOverrideGetEndpoint"
  fetch="submitOverrideGetEndpoint"
  action="/endpoint/override"
  result="overrideGetEndpointResult"
>
  click me
</button>

<div render="overrideGetEndpointResult"></div>
`,"/snippets/endpoint/method-override.html":`<button
  type="button"
  class="btn"
  on:click="submitOverrideMethod"
  fetch="submitOverrideMethod"
  put="/endpoint/override"
  method="custom"
  result="overrideMethodResult"
>
  click me
</button>

<div render="overrideMethodResult"></div>
`,"/snippets/endpoint/post-override.html":`<button
  type="button"
  class="btn"
  on:click="submitOverridePostEndpoint"
  fetch="submitOverridePostEndpoint"
  post="/endpoint/override"
  result="overridePostEndpointResult"
>
  click me
</button>

<div render="overridePostEndpointResult"></div>
`,"/snippets/event/modifier.html":`<p>Type something in and press \`Ctrl+Enter\` 😊</p>

<input
  name="message"
  autocomplete="off"
  class="input"
  required
  on:keydown="submitEventModifier"
  event:keydown="key == 'Enter' && ctrlKey"
  fetch="submitEventModifier"
  src="/event/modifier"
  result="eventModifierResult"
/>

<div render="eventModifierResult"></div>
`,"/snippets/expensive/work.html":`<p>The request is only sent when you stop typing for two seconds.</p>

<input
  name="message"
  autocomplete="off"
  class="input"
  on:input="submitExpensive"
  fetch="submitExpensive"
  debounce="2000"
  src="/expensive/work"
  result="expensiveResult"
/>

<div render="expensiveResult"></div>
`,"/snippets/increment/abort.html":`<p>
  If you click the "Abort" button within 2 seconds after clicking "Increment",
  the request will be aborted mid-flight.
</p>

<button
  class="btn"
  on:click="incrementAbort"
>
  Increment
</button>

<button
  class="btn"
  on:click="abortIncrement"
>
  Abort
</button>

<div
  if="loadingAbort"
  x-class="spinner mt3 ml2 dib v-btm"
></div>

<input
  class="input mt3"
  type="text"
  readonly
  name="count"
  value="0"
  fetch="incrementAbort"
  src="/increment/delayed-input"
  result="incAbortResult"
  render="incAbortResult"
  position="replaceWith"
  abort="abortIncrement"
  if:loading="loadingAbort"
/>
`,"/snippets/increment/cancel.html":`<p>
  If you click the "Cancel" button within 2 seconds after clicking "Increment",
  no request will be sent.
</p>

<button
  class="btn"
  on:click="incrementCancel"
>
  Increment
</button>

<button
  class="btn"
  on:click="cancelIncrement"
>
  Cancel
</button>

<input
  class="input mt3"
  type="text"
  readonly
  name="count"
  value="0"
  fetch="incrementCancel"
  debounce="2000"
  src="/increment/input"
  result="incCancelResult"
  render="incCancelResult"
  position="replaceWith"
  cancel="cancelIncrement"
/>
`,"/snippets/local/resolver.html":`<button
  class="btn mb2"
  on:click="localHello"
  fetch="localHello"
  href="javascript:myFirstLocalResolver"
  result="localHelloResult"
>
  Say Hello
</button>

<div render="localHelloResult"></div>
`,"/snippets/log.html":`<p>Type in the field and watch events appear in the console.</p>

<input
  type="text"
  class="input"
  on:keyup="logTest"
  event:keyup
  log
/>
`,"/snippets/multiplex/client.html":`<p>Select the mode you want and then click the send button several times.</p>

<!-- Some of this "ref:" stuff may look confusing
if you're reading in order.
Just know that this select sets the "multiplex" attribute
of the form and empties out the list. -->
<select
  class="input"
  ref:value="multiplex"
  on:input="loadDelayedList"
  on:discover="loadDelayedList"
  fetch="loadDelayedList"
  src="javascript:loadDelayedList"
  result="delayedList"
>
  <option selected>parallel</option>
  <option>replace</option>
  <option>ignore</option>
  <option>queue</option>
</select>

<form
  method="post"
  fetch="queueResponse"
  on:submit="queueResponse"
  link:multiplex="multiplex"
  result="delayedResponse"
  action="/multiplex/log"
  if:loading="loadingMultiplex"
>
  <button
    type="submit"
    class="btn mt2"
  >
    send
  </button>
  <div
    if="loadingMultiplex"
    x-class="spinner mt3 ml2 dib v-btm"
  ></div>
</form>

<div render="delayedList"></div>
`,"/snippets/navigate/assign/a.html":`<a
  href="../b"
  on:click="navigateAssignA"
  navigate="navigateAssignA"
>
  Go to page B
</a>
`,"/snippets/navigate/assign/b.html":`<a
  href="../c"
  on:click="navigateAssignB"
  navigate="navigateAssignB"
>
  Go to page C
</a>
`,"/snippets/navigate/assign/c.html":`<p>Congrats you have reached the last page 🎉</p>

<p>Now use the browser buttons to go back and forth.</p>
`,"/snippets/navigate/replace/a.html":`<a
  href="../b"
  on:click="navigateReplaceA"
  navigate="navigateReplaceA"
>
  Go to page B
</a>
`,"/snippets/navigate/replace/b.html":`<a
  href="../c"
  on:click="navigateReplaceB"
  navigate="navigateReplaceB"
  navigate-method="replace"
>
  Replace this page with page C
</a>
`,"/snippets/navigate/replace/c.html":`<p>Congrats you have reached the last page 🎉</p>

<p>Now use the browser buttons to go back and forth.</p>
`,"/snippets/once/log.html":`<p>You can only add a single entry to the log.</p>

<button
  type="button"
  class="btn"
  on:click="sendOnce"
  fetch="sendOnce"
  href="/once/log"
  once
  result="onceResult"
>
  Append Log
</button>

<ul
  render="onceResult"
  position="append"
></ul>
`,"/snippets/parent/handler.html":`<p>
  The button is clicked, a parent div is outputting the actions, but then the
  button itself is still handling them anyway 😅.
</p>

<div on:click="sendFromParent">
  <div>
    <button
      type="button"
      class="btn"
      fetch="sendFromParent"
      href="/parent/handler"
      result="parentResult"
    >
      click me
    </button>
  </div>
</div>

<div render="parentResult"></div>
`,"/snippets/recipe/chart.html":`<p>
  The point is not the chart, but the fact that it is a completely normal
  <code>svg</code> element, with no charting libraries or any kind of special
  rendering needed.
</p>

<input
  type="hidden"
  name="chartWidth"
  link:value="referenceChartWidth"
  on:attr:value="sendChartWidth"
  fetch="sendChartWidth"
  debounce="100"
  src="/recipe/chart"
  result="referenceChart"
/>

<svg
  class="chart"
  height="500"
  ref:width="referenceChartWidth"
  measure="devicePixelContentBoxSize"
  render="referenceChart"
  position="replaceWith"
></svg>
`,"/snippets/recipe/confirmation.html":`<button
  commandfor="confirm-dialog"
  command="show-modal"
  class="btn"
  fetch="confirmSave"
  src="/recipe/confirmation"
  result="confirmSaveResult"
>
  Save
</button>

<dialog
  id="confirm-dialog"
  class="br3 pa3 shadow-2 w-100 mw5 ba fixed inset-0 ma-auto"
  on:submit="confirmSave"
  event:submit="submitter.value == 'yes'"
  allow:submit
>
  <form method="dialog">
    <h4>Are you sure?</h4>
    <div class="flex justify-start flex-row-reverse mt3">
      <button
        value="yes"
        class="btn ml2"
      >
        Yes
      </button>
      <button
        value="no"
        class="btn"
      >
        No
      </button>
    </div>
  </form>
</dialog>

<div render="confirmSaveResult"></div>
`,"/snippets/recipe/kanban.html":`<div
  class="kanban-board"
  on:discover="loadKanbanBoard"
  fetch="loadKanbanBoard"
  src="javascript:loadKanbanBoard"
  result="kanbanBoard"
  render="kanbanBoard"
></div>
`,"/snippets/recipe/polling.html":`<p>Changes color every 5 seconds.</p>

<div
  class="w3 h3 bg-red"
  on:discover="startPolling"
  fetch="startPolling"
  debounce="5000"
  get="/recipe/polling"
  on:result="startPolling"
  result="pollingResult"
  render="pollingResult"
  position="replaceWith"
></div>
`,"/snippets/recipe/prompt.html":`<p>
  The dialog is now handling the request because it needs access to its own form
  data.
</p>

<button
  commandfor="prompt-dialog"
  command="show-modal"
  class="btn"
>
  Save
</button>

<dialog
  id="prompt-dialog"
  class="br3 pa3 shadow-2 w-100 mw5 ba fixed inset-0 ma-auto"
  on:submit="promptSave resetPrompt"
  event:submit="submitter.value == 'send'"
  allow:submit
  fetch="promptSave"
  src="/recipe/prompt"
  result="promptSaveResult"
>
  <form
    method="dialog"
    reset="resetPrompt"
  >
    <h4>Wassup?</h4>
    <input
      type="text"
      name="message"
      class="input"
      placeholder="Message..."
      required
      autocomplete="off"
      autofocus
    />
    <div class="flex justify-start flex-row-reverse mt3">
      <button
        value="send"
        class="btn ml2"
      >
        Send
      </button>
      <button
        formnovalidate
        class="btn"
      >
        Cancel
      </button>
    </div>
  </form>
</dialog>

<div render="promptSaveResult"></div>
`,"/snippets/recipe/virtualization/client.html":`<p>
  The point is not the grid, but the fact that it is a completely normal
  <code>div</code> element, with no grid libraries or any kind of special
  rendering needed.
</p>

<div
  class="h5 overflow-y-auto"
  on:discover="loadGridBranches"
  fetch="loadGridBranches"
  src="/recipe/virtualization/branches"
  result="gridBranches"
  render="gridBranches"
></div>
`,"/snippets/reference/color.html":`<p>Pick a value in the dropdown and see the color of the div change.</p>

<select
  class="input"
  ref:value="colorBoxValue"
>
  <option
    value="mt3 w3 h3 bg-red"
    selected
  >
    Red
  </option>
  <option value="mt3 w3 h3 bg-orange">Orange</option>
  <option value="mt3 w3 h3 bg-gold">Gold</option>
  <option value="mt3 w3 h3 bg-yellow">Yellow</option>
  <option value="mt3 w3 h3 bg-purple">Purple</option>
  <option value="mt3 w3 h3 bg-pink">Pink</option>
  <option value="mt3 w3 h3 bg-green">Green</option>
  <option value="mt3 w3 h3 bg-navy">Navy</option>
  <option value="mt3 w3 h3 bg-blue">Blue</option>
</select>

<div link:class="colorBoxValue"></div>
`,"/snippets/render/key.html":`<p class="mt0">
  Both the notification message and the definition list are wrapped in their own
  <code>div</code> elements.
</p>

<p>
  Because the notification identifies itself using the <code>key</code>
  attribute, the definition list is never disturbed.
</p>

<div
  render="keyResult"
  position="replaceWith"
>
  <button
    type="button"
    class="btn mb3"
    on:click="toggleKey"
    fetch="toggleKey"
    href="/render/key"
    name="switch"
    value="hide"
    result="keyResult"
  >
    show notification
  </button>

  <div>
    <div>
      <dl class="dl">
        <dt>Roses are</dt>
        <dd>red</dd>
        <dt>Violets are</dt>
        <dd>blue</dd>
        <dt>KEML is</dt>
        <dd>awesome</dd>
        <dt>And so are</dt>
        <dd>you</dd>
      </dl>
    </div>
  </div>
</div>
`,"/snippets/render/position.html":`<div
  render="positionResult"
  position="replaceWith"
>
  <p>Click the button to replace it with a cat picture.</p>

  <button
    type="button"
    class="btn"
    on:click="sendPosition"
    fetch="sendPosition"
    href="/render/position"
    result="positionResult"
  >
    hey kitty kitty
  </button>
</div>
`,"/snippets/render/select.html":`<button
  type="button"
  class="btn"
  on:click="sendSelect"
  fetch="sendSelect"
  href="/render/select"
  result="selectResult"
>
  get list
</button>

<p>
  There are
  <span
    render="selectResult"
    select="//*[@id='count']/node()"
  ></span>
  items in the list.
</p>

<p>In the list:</p>

<ol
  render="selectResult"
  select="//*[@id='list']/*"
></ol>
`,"/snippets/request/headers.html":`<button
  type="button"
  class="btn"
  on:click="sendHeaders"
  fetch="sendHeaders"
  href="/request/headers"
  h-batman="Bruce Wayne"
  result="headersResult"
>
  Send Message
</button>

<div render="headersResult"></div>
`,"/snippets/reset.html":`<p>Change the value of the input and click the button to restore it.</p>

<form
  on:submit="doReset"
  reset="doReset"
>
  <input
    type="text"
    value="edit me"
    class="input"
  />
  <button class="btn mt2">click me</button>
</form>
`,"/snippets/result/failure.html":`<p>
  If you see the failure message shown twice, the first request has necessarily
  failed. Whereas the second, because of result, could've gone either way.
</p>

<button
  type="button"
  class="btn"
  on:click="sendResultFailureOne"
  fetch="sendResultFailureOne"
  href="/result/failure"
  failure="resultFailureOne"
  on:failure="sendResultFailureTwo"
>
  Send
</button>

<input
  type="hidden"
  fetch="sendResultFailureTwo"
  href="/result/failure"
  result="resultFailureTwo"
/>

<div render="resultFailureOne"></div>

<div render="resultFailureTwo"></div>
`,"/snippets/result/success.html":`<p>
  If you see the successful message shown twice, the first request has
  necessarily succeeded. Whereas the second, because of result, could've gone
  either way.
</p>

<button
  type="button"
  class="btn"
  on:click="sendResultSuccessOne"
  fetch="sendResultSuccessOne"
  href="/result/success"
  success="resultSuccessOne"
  on:success="sendResultSuccessTwo"
>
  Send
</button>

<input
  type="hidden"
  fetch="sendResultSuccessTwo"
  href="/result/success"
  result="resultSuccessTwo"
/>

<div render="resultSuccessOne"></div>

<div render="resultSuccessTwo"></div>
`,"/snippets/scroll/behavior.html":`<button
  type="button"
  class="btn ma2"
  on:click="scrollBehavior"
>
  scroll down
</button>

<div
  class="overflow-y-auto h5"
  scroll="scrollBehavior"
  behavior="smooth"
  top="500"
>
  <div class="h5 bg-red"></div>
  <div class="h5 bg-green"></div>
  <div class="h5 bg-blue"></div>
  <div class="h5 bg-yellow"></div>
</div>
`,"/snippets/scroll/left.html":`<button
  type="button"
  class="btn ma2"
  on:click="scrollLeft"
>
  scroll right
</button>

<div
  class="overflow-x-auto nowrap h5"
  scroll="scrollLeft"
  left="center"
>
  <div class="h4 w5 dib bg-red"></div>
  <div class="h4 w5 dib bg-green"></div>
  <div class="h4 w5 dib bg-blue"></div>
  <div class="h4 w5 dib bg-yellow"></div>
</div>
`,"/snippets/scroll/relative.html":`<button
  type="button"
  class="btn ma2"
  on:click="scrollRelative"
>
  scroll down
</button>

<div
  class="overflow-y-auto h5"
  scroll="scrollRelative"
  relative
  top="200"
>
  <div class="h5 bg-red"></div>
  <div class="h5 bg-green"></div>
  <div class="h5 bg-blue"></div>
  <div class="h5 bg-yellow"></div>
</div>
`,"/snippets/scroll/top.html":`<button
  type="button"
  class="btn ma2"
  on:click="scrollTop"
>
  scroll down
</button>

<div
  class="overflow-y-auto h5"
  scroll="scrollTop"
  top="end"
>
  <div class="h5 bg-red"></div>
  <div class="h5 bg-green"></div>
  <div class="h5 bg-blue"></div>
  <div class="h5 bg-yellow"></div>
</div>
`,"/snippets/sse/clock.html":`<p>Inception clock</p>

<p>Counting time elapsed since the initial KEML release.</p>

<p>Fully controlled and updated by the server. No polling.</p>

<div
  class="clock"
  sse="inception-clock"
  src="/sse/clock"
  result="sseResult"
  render="sseResult"
></div>
`,"/snippets/state/failure.html":`<p>Only one of the two badges can be seen at any given time.</p>

<button
  class="btn mr3"
  on:click="sendIfFailure"
  fetch="sendIfFailure"
  href="/state/failure"
  name="switch"
  value="success"
  result="ifFailureResult"
  render="ifFailureResult"
  position="replaceWith"
  if:failure="isFailure"
>
  get failure
</button>

<small
  if="isFailure"
  class="dn"
  x-class="VPBadge danger"
  x-title="Oh, no!"
  x-style="transform: rotateZ(180deg)"
>
  Failure
</small>

<small
  if="isFailure"
  class="VPBadge tip"
  x-class="dn"
>
  No failures
</small>
`,"/snippets/state/intersects.html":`<p
  if="isIntersecting"
  class="mt0"
  x-class="mt0 green"
>
  Scroll the container down to reveal the green <code>div</code>, and watch this
  paragraph turn green as well.
</p>

<div class="overflow-y-auto h4">
  <div class="h5"></div>

  <div
    class="h5 bg-green"
    if:intersects="isIntersecting"
  ></div>
</div>
`,"/snippets/state/invalid.html":`<input
  type="email"
  class="input"
  placeholder="Email address"
  if:invalid="isInvalidEmail"
/>

<small
  if="isInvalidEmail"
  class="dn"
  x-class
>
  Please enter a valid email address.
</small>
`,"/snippets/state/loading.html":`<p>This endpoint takes 2 seconds to respond.</p>

<button
  type="button"
  class="btn"
  on:click="sendIfLoading"
  fetch="sendIfLoading"
  href="/state/delay"
  if:loading="isLoading"
>
  click me
</button>

<div
  if="isLoading"
  x-class="spinner mt3"
></div>
`,"/snippets/state/timeout.html":`<button
  class="btn mr3"
  on:click="sendTimeout"
  fetch="sendTimeout"
  src="/state/delay"
  timeout="1000"
  if:timeout="ranOutOfTime"
  if:failure="timeoutFailure"
>
  send
</button>

<small
  if="ranOutOfTime"
  class="dn"
  x-class="VPBadge danger"
>
  Server took too long to respond.
</small>

<small
  if="timeoutFailure"
  class="dn"
  x-class="VPBadge danger"
>
  Something went wrong, might have been a timeout.
</small>
`,"/snippets/state/value.html":`<input
  type="text"
  class="input"
  placeholder="Say something..."
  if:value="isValue"
/>

<small
  if="isValue"
  class="dn"
  x-class
>
  The input is not empty.
</small>
`,"/snippets/stream/poem.html":`<button
  type="button"
  class="btn mb2"
  on:click="requestStream"
>
  Get Streamed Results
</button>

<dl
  class="dl"
  fetch="requestStream"
  multiplex="ignore"
  href="/stream/poem"
  result="streamResult"
  render="streamResult"
  position="append"
></dl>
`,"/snippets/submit/element.html":`<p>A div, huh? 🤔</p>

Name:
<div
  name="name"
  value="Batman"
  class="input"
  action="/submit/field"
  method="post"
  fetch="submitDiv"
  result="divSubmitResult"
>
  I'm Batman!
</div>

<button
  type="button"
  class="btn mt2"
  on:click="submitDiv"
>
  submit
</button>

<div render="divSubmitResult"></div>
`,"/snippets/submit/field.html":`<p>Enter your name and submit the field.</p>

Name:
<!-- Look Ma, no form! -->
<input
  type="text"
  name="name"
  autocomplete="off"
  required
  class="input"
  action="/submit/field"
  method="post"
  on:keydown="submitField"
  event:keydown="key == 'Enter'"
  fetch="submitField"
  result="fieldSubmitResult"
/>

<button
  type="button"
  class="btn mt2"
  on:click="submitField"
>
  submit
</button>

<div render="fieldSubmitResult"></div>
`,"/snippets/submit/form.html":`<p>Enter your name and submit the form.</p>

<!-- the form itself also contributes to form data -->
<form
  action="/submit/form"
  method="post"
  on:submit="submitForm"
  fetch="submitForm"
  result="formSubmitResult"
  name="form"
  value="hello"
>
  <label>
    Name:
    <!-- no KEML-specific attributes on the input -->
    <input
      type="text"
      name="name"
      autocomplete="off"
      required
      class="input"
    />
  </label>

  <!-- and even a horizontal line break :D -->
  <br
    name="br"
    value="KEML"
  />

  <button class="btn mt2">submit</button>
</form>

<div render="formSubmitResult"></div>
`,"/snippets/timeout/client.html":`<button
  class="btn"
  on:click="sendTimeout"
  fetch="sendTimeout"
  src="/timeout/slow"
  timeout="1000"
  on:timeout="sendTimeoutFallback"
  result="timeoutResult"
>
  send
</button>

<input
  type="hidden"
  fetch="sendTimeoutFallback"
  action="javascript:timeoutFallback"
  result="timeoutResult timeoutFallback"
/>

<p render="timeoutResult"></p>
`}),lv=Object.assign({"/snippets/recipe/kanban.css":`/**
 * This app uses the original MDN styles as the baseline.
 * The following is the only addition.
 */
.kanban-board {
  .placeholder > div {
    height: attr(data-height px);
  }
  .dropzone-stand-in > *:first-child {
    display: none;
  }
  .dropzone-stand-in:has(+ .dragged-task),
  .dragged-task + .dropzone-stand-in {
    > * {
      &:first-child {
        display: block;
      }
      &:last-child {
        display: none;
      }
    }
  }
}
`,"/snippets/render/transition.css":`.transition-example {
  view-transition-name: transition-example;
}

::view-transition-old(transition-example) {
  /* zoomOut comes from Animate.css */
  animation: zoomOut 500ms both;
}

::view-transition-new(transition-example) {
  /* zoomIn comes from Animate.css */
  animation: zoomIn 500ms both;
}
`}),uv=(e,t)=>Object.fromEntries(Object.entries(e).map(([e,n])=>[av(e,t),n])),dv={mts:{original:Object.freeze(uv(ov,`.mts`)),live:Object.fromEntries(Object.entries(sv).filter(([,e])=>typeof e.default==`function`).map(([e,t])=>[av(e,`.mts`),t.default]))},html:{original:Object.freeze(uv(cv,`.html`)),live:uv(cv,`.html`)},css:{original:Object.freeze(uv(lv,`.css`)),live:uv(lv,`.css`)}};typeof window<`u`&&(window.fetchResolver=dv.mts.live);var fv={class:`browser`},pv={class:`browser-toolbar`},mv=[`disabled`],hv=[`disabled`],gv={class:`browser-address`},_v=[`innerHTML`],ey={class:`console-toggle`},ty=[`aria-expanded`],ny={key:0,class:`browser-console`},ry={class:`console-toolbar`},iy={class:`console-main`},ay=[`title`],oy=K(et({__name:`Browser`,props:{href:{default:`about:blank`},ext:{default:`html`},console:{type:Boolean,default:!1},sources:{}},setup(e){let t=e,n=j(t.console),r=j([]),i=j([]),a=j(-1),o=j(``),s=J(()=>i.value[a.value]),c=J(()=>s.value?.url),u=J(()=>a.value>0),d=J(()=>a.value<i.value.length-1);function f(e,t){if(e.includes(t))return t;let n=t.lastIndexOf(`/`),r=t.slice(0,n+1);return e.find(e=>e.startsWith(r)&&/^\[[^\]]+\]$/.test(e.slice(r.length)))}async function p(e){if(!e)typeof window<`u`&&window.fireNavigate();else if(c.value){let e=c.value.pathname.replace(/^\/+|\/+$/g,``);if(t.ext===`html`){let t=dv.html.live,n=f(Object.keys(t),e),r=n&&t[n];if(r==null)throw Error(`Browser: no snippet "${e}".`);o.value=r}else{let t=dv.mts.live,n=f(Object.keys(t),e),r=n&&t[n];if(!r)throw Error(`Browser: no resolver "${e}".`);let i=await r(new Request(c.value));o.value=``,o.value=await i.text()}}}t.href!==`about:blank`&&(i.value.push({url:new URL(t.href),full:!0}),a.value=0),V(()=>t.sources?.map(e=>e.value),()=>p(s.value?.full??!0));function m(e,t){i.value.length=a.value+1,i.value[a.value]={url:e,full:t},p(t)}function h(e,t){++a.value,m(e,t)}function g(){p(i.value[--a.value].full)}function _(){p(i.value[++a.value].full)}let v={log:function(...e){r.value.push(e.map(ee).join(` `))},url:c,assign(e){h(e,!0)},replace(e){m(e,!0)},pushState(e,t,n){h(n,!1)},replaceState(e,t,n){m(n,!1)}},y=e=>{let t={},n=e,r=0;for(;++r<3&&n&&n!==Object.prototype;){for(let r of Object.getOwnPropertyNames(n))if(!(r in t)){try{if(e[r]===n[r])continue}catch{}try{t[r]=e[r]}catch{}}n=Object.getPrototypeOf(n)}return t},ee=e=>{if(e instanceof Node)return`[${e.nodeName}]`;let t=new WeakSet;return JSON.stringify(e,(e,n)=>{if(typeof n!=`function`&&n!==void 0)return typeof n==`object`&&n?t.has(n)?void 0:(t.add(n),Array.isArray(n)?[...n]:y(n)):n})};return Y(()=>{window.kemlBrowser=v}),nt(()=>{globalThis.kemlBrowser===v&&delete globalThis.kemlBrowser}),(e,t)=>(Z(),F(`div`,fv,[U(`div`,pv,[U(`button`,{"aria-label":`Back`,disabled:!u.value,onClick:g},null,8,mv),U(`button`,{"aria-label":`Forward`,disabled:!d.value,onClick:_},null,8,hv),U(`div`,gv,M(c.value?.href??`about:blank`),1)]),U(`div`,{class:`browser-main`,innerHTML:o.value},null,8,_v),U(`div`,ey,[U(`button`,{"aria-expanded":n.value,title:`Console`,"aria-label":`Toggle console`,onClick:t[0]||=e=>n.value=!n.value},M(n.value?`▼`:`▲`),9,ty)]),n.value?(Z(),F(`div`,ny,[U(`div`,ry,[U(`button`,{"aria-label":`Clear console`,class:`clear-button`,onClick:t[1]||=e=>r.value=[]})]),U(`div`,iy,[(Z(!0),F(W,null,l(r.value,(e,t)=>(Z(),F(`p`,{title:e,key:t},M(e),9,ay))),128))])])):B(``,!0)]))}}),[[`__scopeId`,`data-v-057523d8`]]),sy=t(n(((e,t)=>{(e=>{var t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.prototype.hasOwnProperty,a=(e,n)=>{for(var r in n)t(e,r,{get:n[r],enumerable:!0})},o=(e,a,o,s)=>{if(a&&typeof a==`object`||typeof a==`function`)for(let c of r(a))!i.call(e,c)&&c!==o&&t(e,c,{get:()=>a[c],enumerable:!(s=n(a,c))||s.enumerable});return e},s=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),c={};a(c,{analyzeMetafile:()=>et,analyzeMetafileSync:()=>Z,build:()=>q,buildSync:()=>Y,context:()=>ge,default:()=>st,formatMessages:()=>J,formatMessagesSync:()=>tt,initialize:()=>at,stop:()=>nt,transform:()=>_e,transformSync:()=>X,version:()=>K}),e.exports=(e=>o(t({},`__esModule`,{value:!0}),e))(c);function l(e){let t=e=>{if(e===null)n.write8(0);else if(typeof e==`boolean`)n.write8(1),n.write8(+e);else if(typeof e==`number`)n.write8(2),n.write32(e|0);else if(typeof e==`string`)n.write8(3),n.write(d(e));else if(e instanceof Uint8Array)n.write8(4),n.write(e);else if(e instanceof Array){n.write8(5),n.write32(e.length);for(let n of e)t(n)}else{let r=Object.keys(e);n.write8(6),n.write32(r.length);for(let i of r)n.write(d(i)),t(e[i])}},n=new u;return n.write32(0),n.write32(e.id<<1|!e.isRequest),t(e.value),h(n.buf,n.len-4,0),n.buf.subarray(0,n.len)}var u=class{constructor(e=new Uint8Array(1024)){this.buf=e,this.len=0,this.ptr=0}_write(e){if(this.len+e>this.buf.length){let t=new Uint8Array((this.len+e)*2);t.set(this.buf),this.buf=t}return this.len+=e,this.len-e}write8(e){let t=this._write(1);this.buf[t]=e}write32(e){let t=this._write(4);h(this.buf,e,t)}write(e){let t=this._write(4+e.length);h(this.buf,e.length,t),this.buf.set(e,t+4)}_read(e){if(this.ptr+e>this.buf.length)throw Error(`Invalid packet`);return this.ptr+=e,this.ptr-e}read8(){return this.buf[this._read(1)]}read32(){return m(this.buf,this._read(4))}read(){let e=this.read32(),t=new Uint8Array(e),n=this._read(t.length);return t.set(this.buf.subarray(n,n+e)),t}},d,f,p;if(typeof TextEncoder<`u`&&typeof TextDecoder<`u`){let e=new TextEncoder,t=new TextDecoder;d=t=>e.encode(t),f=e=>t.decode(e),p=`new TextEncoder().encode("")`}else if(typeof Buffer<`u`)d=e=>Buffer.from(e),f=e=>{let{buffer:t,byteOffset:n,byteLength:r}=e;return Buffer.from(t,n,r).toString()},p=`Buffer.from("")`;else throw Error(`No UTF-8 codec found`);if(!(d(``)instanceof Uint8Array))throw Error(`Invariant violation: "${p} instanceof Uint8Array" is incorrectly false

This indicates that your JavaScript environment is broken. You cannot use
esbuild in this environment because esbuild relies on this invariant. This
is not a problem with esbuild. You need to fix your environment instead.
`);function m(e,t){return(e[t++]|e[t++]<<8|e[t++]<<16|e[t++]<<24)>>>0}function h(e,t,n){e[n++]=t,e[n++]=t>>8,e[n++]=t>>16,e[n++]=t>>24}var g=String.fromCharCode;function _(e,t,n){let r=e[t],i=1,a=0;for(let n=0;n<t;n++)e[n]===10?(i++,a=0):a++;throw SyntaxError(n||(t===e.length?`Unexpected end of input while parsing JSON`:r>=32&&r<=126?`Unexpected character ${g(r)} in JSON at position ${t} (line ${i}, column ${a})`:`Unexpected byte 0x${r.toString(16)} in JSON at position ${t} (line ${i}, column ${a})`))}function v(e){if(!(e instanceof Uint8Array))throw Error(`JSON input must be a Uint8Array`);let t=[],n=[],r=[],i=e.length,a=null,o=0,s,c=0;for(;c<i;){let l=e[c++],u;if(!(l<=32)){switch(o===2&&a===null&&l!==34&&l!==125&&_(e,--c),l){case 116:(e[c++]!==114||e[c++]!==117||e[c++]!==101)&&_(e,--c),u=!0;break;case 102:(e[c++]!==97||e[c++]!==108||e[c++]!==115||e[c++]!==101)&&_(e,--c),u=!1;break;case 110:(e[c++]!==117||e[c++]!==108||e[c++]!==108)&&_(e,--c),u=null;break;case 45:case 46:case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:{let t=c;for(u=g(l),l=e[c];;){switch(l){case 43:case 45:case 46:case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:case 101:case 69:u+=g(l),l=e[++c];continue}break}u=+u,isNaN(u)&&_(e,--t,`Invalid number`);break}case 34:for(u=``;c>=i&&_(e,i),(l=e[c++])!==34;)if(l===92)switch(e[c++]){case 34:u+=`"`;break;case 47:u+=`/`;break;case 92:u+=`\\`;break;case 98:u+=`\b`;break;case 102:u+=`\f`;break;case 110:u+=`
`;break;case 114:u+=`\r`;break;case 116:u+=`	`;break;case 117:{let t=0;for(let n=0;n<4;n++)l=e[c++],t<<=4,l>=48&&l<=57?t|=l-48:l>=97&&l<=102?t|=l+-87:l>=65&&l<=70?t|=l+-55:_(e,--c);u+=g(t);break}default:_(e,--c)}else if(l<=127)u+=g(l);else if((l&224)==192)u+=g((l&31)<<6|e[c++]&63);else if((l&240)==224)u+=g((l&15)<<12|(e[c++]&63)<<6|e[c++]&63);else if((l&248)==240){let t=(l&7)<<18|(e[c++]&63)<<12|(e[c++]&63)<<6|e[c++]&63;t>65535&&(t-=65536,u+=g(t>>10&1023|55296),t=56320|t&1023),u+=g(t)}u[0];break;case 91:u=[],t.push(a),n.push(s),r.push(o),a=null,s=u,o=1;continue;case 123:u={},t.push(a),n.push(s),r.push(o),a=null,s=u,o=2;continue;case 93:o!==1&&_(e,--c),u=s,a=t.pop(),s=n.pop(),o=r.pop();break;case 125:o!==2&&_(e,--c),u=s,a=t.pop(),s=n.pop(),o=r.pop();break;default:_(e,--c)}for(l=e[c];l<=32;)l=e[++c];switch(o){case 0:if(c===i)return u;break;case 1:if(s.push(u),l===44){c++;continue}if(l===93)continue;break;case 2:if(a===null){if(a=u,l===58){c++;continue}}else{if(s[a]=u,a=null,l===44){c++;continue}if(l===125)continue}}break}}_(e,c)}var y=JSON.stringify,ee=`warning`,b=`silent`;function x(e,t){let n=[];for(let r of e){if(L(r,t),r.indexOf(`,`)>=0)throw Error(`Invalid ${t}: ${r}`);n.push(r)}return n.join(`,`)}var te=()=>null,S=e=>typeof e==`boolean`?null:`a boolean`,C=e=>typeof e==`string`?null:`a string`,w=e=>e instanceof RegExp?null:`a RegExp object`,Q=e=>typeof e==`number`&&e===(e|0)?null:`an integer`,R=e=>typeof e==`number`&&e===(e|0)&&e>=0&&e<=65535?null:`a valid port number`,ne=e=>typeof e==`function`?null:`a function`,D=e=>Array.isArray(e)?null:`an array`,T=e=>Array.isArray(e)&&e.every(e=>typeof e==`string`)?null:`an array of strings`,k=e=>typeof e==`object`&&e&&!Array.isArray(e)?null:`an object`,re=e=>typeof e==`object`&&e?null:`an array or an object`,A=e=>e instanceof WebAssembly.Module?null:`a WebAssembly.Module`,ie=e=>typeof e==`object`&&!Array.isArray(e)?null:`an object or null`,j=e=>typeof e==`string`||typeof e==`boolean`?null:`a string or a boolean`,ae=e=>typeof e==`string`||typeof e==`object`&&e&&!Array.isArray(e)?null:`a string or an object`,M=e=>typeof e==`string`||Array.isArray(e)&&e.every(e=>typeof e==`string`)?null:`a string or an array of strings`,oe=e=>typeof e==`string`||e instanceof Uint8Array?null:`a string or a Uint8Array`,N=e=>typeof e==`string`||e instanceof URL?null:`a string or a URL`;function P(e,t,n,r){let i=e[n];if(t[n+``]=!0,i===void 0)return;let a=r(i);if(a!==null)throw Error(`${y(n)} must be ${a}`);return i}function F(e,t,n){for(let r in e)if(!(r in t))throw Error(`Invalid option ${n}: ${y(r)}`)}function se(e){let t;if(e!==void 0){t=Object.create(null);for(let n in e){let r=e[n];if(typeof r==`string`||r===!1)t[n]=r;else throw Error(`Expected ${y(n)} in mangle cache to map to either a string or false`)}}return t}function I(e,t,n,r,i){let a=P(t,n,`color`,S),o=P(t,n,`logLevel`,C),s=P(t,n,`logLimit`,Q),c=P(t,n,`logStyle`,C);a===void 0?r&&e.push(`--color=true`):e.push(`--color=${a}`),e.push(`--log-level=${o||i}`),e.push(`--log-limit=${s||0}`),c&&e.push(`--log-style=${c}`)}function L(e,t,n){if(typeof e!=`string`)throw Error(`Expected value for ${t}${n===void 0?``:` `+y(n)} to be a string, got ${typeof e} instead`);return e}function ce(e,t,n){let r=P(t,n,`legalComments`,C),i=P(t,n,`sourceRoot`,C),a=P(t,n,`sourcesContent`,S),o=P(t,n,`target`,M),s=P(t,n,`format`,C),c=P(t,n,`globalName`,C),l=P(t,n,`mangleProps`,w),u=P(t,n,`reserveProps`,w),d=P(t,n,`mangleQuoted`,S),f=P(t,n,`minify`,S),p=P(t,n,`minifySyntax`,S),m=P(t,n,`minifyWhitespace`,S),h=P(t,n,`minifyIdentifiers`,S),g=P(t,n,`lineLimit`,Q),_=P(t,n,`drop`,T),v=P(t,n,`dropLabels`,T),ee=P(t,n,`charset`,C),b=P(t,n,`treeShaking`,S),te=P(t,n,`ignoreAnnotations`,S),R=P(t,n,`jsx`,C),ne=P(t,n,`jsxFactory`,C),D=P(t,n,`jsxFragment`,C),re=P(t,n,`jsxImportSource`,C),A=P(t,n,`jsxDev`,S),ie=P(t,n,`jsxSideEffects`,S),j=P(t,n,`define`,k),oe=P(t,n,`logOverride`,k),N=P(t,n,`supported`,k),F=P(t,n,`pure`,T),se=P(t,n,`keepNames`,S),I=P(t,n,`platform`,C),ce=P(t,n,`tsconfigRaw`,ae),E=P(t,n,`absPaths`,T);if(r&&e.push(`--legal-comments=${r}`),i!==void 0&&e.push(`--source-root=${i}`),a!==void 0&&e.push(`--sources-content=${a}`),o&&e.push(`--target=${x(Array.isArray(o)?o:[o],`target`)}`),s&&e.push(`--format=${s}`),c&&e.push(`--global-name=${c}`),I&&e.push(`--platform=${I}`),ce&&e.push(`--tsconfig-raw=${typeof ce==`string`?ce:JSON.stringify(ce)}`),f&&e.push(`--minify`),p&&e.push(`--minify-syntax`),m&&e.push(`--minify-whitespace`),h&&e.push(`--minify-identifiers`),g&&e.push(`--line-limit=${g}`),ee&&e.push(`--charset=${ee}`),b!==void 0&&e.push(`--tree-shaking=${b}`),te&&e.push(`--ignore-annotations`),_)for(let t of _)e.push(`--drop:${L(t,`drop`)}`);if(v&&e.push(`--drop-labels=${x(v,`drop label`)}`),E&&e.push(`--abs-paths=${x(E,`abs paths`)}`),l&&e.push(`--mangle-props=${he(l)}`),u&&e.push(`--reserve-props=${he(u)}`),d!==void 0&&e.push(`--mangle-quoted=${d}`),R&&e.push(`--jsx=${R}`),ne&&e.push(`--jsx-factory=${ne}`),D&&e.push(`--jsx-fragment=${D}`),re&&e.push(`--jsx-import-source=${re}`),A&&e.push(`--jsx-dev`),ie&&e.push(`--jsx-side-effects`),j)for(let t in j){if(t.indexOf(`=`)>=0)throw Error(`Invalid define: ${t}`);e.push(`--define:${t}=${L(j[t],`define`,t)}`)}if(oe)for(let t in oe){if(t.indexOf(`=`)>=0)throw Error(`Invalid log override: ${t}`);e.push(`--log-override:${t}=${L(oe[t],`log override`,t)}`)}if(N)for(let t in N){if(t.indexOf(`=`)>=0)throw Error(`Invalid supported: ${t}`);let n=N[t];if(typeof n!=`boolean`)throw Error(`Expected value for supported ${y(t)} to be a boolean, got ${typeof n} instead`);e.push(`--supported:${t}=${n}`)}if(F)for(let t of F)e.push(`--pure:${L(t,`pure`)}`);se&&e.push(`--keep-names`)}function E(e,t,n,r){let i=[],a=Object.create(null);I(i,t,a,n,r),ce(i,t,a);let o=P(t,a,`sourcemap`,j),s=P(t,a,`sourcefile`,C),c=P(t,a,`loader`,C),l=P(t,a,`banner`,C),u=P(t,a,`footer`,C),d=P(t,a,`mangleCache`,k);return F(t,a,`in ${e}() call`),o&&i.push(`--sourcemap=${o===!0?`external`:o}`),s&&i.push(`--sourcefile=${s}`),c&&i.push(`--loader=${c}`),l&&i.push(`--banner=${l}`),u&&i.push(`--footer=${u}`),{flags:i,mangleCache:se(d)}}var le=(e,t,n,r,i,a,o,c,l)=>s(null,null,function*(){let u=[],f=[],p={},m={},h=[],g=0,_=0,v=[],ee=!1;c=[...c];for(let n of c){let a={};if(typeof n!=`object`)throw Error(`Plugin at index ${_} must be an object`);let s=P(n,a,`name`,C);if(typeof s!=`string`||s===``)throw Error(`Plugin at index ${_} is missing a name`);try{let c=P(n,a,`setup`,ne);if(typeof c!=`function`)throw Error(`Plugin is missing a setup function`);F(n,a,`on plugin ${y(s)}`);let d={name:s,onStart:!1,onEnd:!1,onResolve:[],onLoad:[]};_++;let b=c({initialOptions:o,resolve:(n,i={})=>{if(!ee)throw Error(`Cannot call "resolve" before plugin setup has completed`);if(typeof n!=`string`)throw Error(`The path to resolve must be a string`);let a=Object.create(null),o=P(i,a,`pluginName`,C),c=P(i,a,`importer`,C),u=P(i,a,`namespace`,C),d=P(i,a,`resolveDir`,C),f=P(i,a,`kind`,C),p=P(i,a,`pluginData`,te),m=P(i,a,`with`,k);return F(i,a,`in resolve() call`),new Promise((i,a)=>{let h={command:`resolve`,path:n,key:e,pluginName:s};if(o!=null&&(h.pluginName=o),c!=null&&(h.importer=c),u!=null&&(h.namespace=u),d!=null&&(h.resolveDir=d),f!=null)h.kind=f;else throw Error(`Must specify "kind" when calling "resolve"`);p!=null&&(h.pluginData=l.store(p)),m!=null&&(h.with=me(m,`with`)),t(r,h,(e,t)=>{e===null?i({errors:fe(t.errors,l),warnings:fe(t.warnings,l),path:t.path,external:t.external,sideEffects:t.sideEffects,namespace:t.namespace,suffix:t.suffix,pluginData:l.load(t.pluginData)}):a(Error(e))})})},onStart(e){let t=O(Error(`This error came from the "onStart" callback registered here:`),i,`onStart`);u.push({name:s,callback:e,note:t}),d.onStart=!0},onEnd(e){let t=O(Error(`This error came from the "onEnd" callback registered here:`),i,`onEnd`);f.push({name:s,callback:e,note:t}),d.onEnd=!0},onResolve(e,t){let n=O(Error(`This error came from the "onResolve" callback registered here:`),i,`onResolve`),r={},a=P(e,r,`filter`,w),o=P(e,r,`namespace`,C);if(F(e,r,`in onResolve() call for plugin ${y(s)}`),a==null)throw Error(`onResolve() call is missing a filter`);let c=g++;p[c]={name:s,callback:t,note:n},d.onResolve.push({id:c,filter:he(a),namespace:o||``})},onLoad(e,t){let n=O(Error(`This error came from the "onLoad" callback registered here:`),i,`onLoad`),r={},a=P(e,r,`filter`,w),o=P(e,r,`namespace`,C);if(F(e,r,`in onLoad() call for plugin ${y(s)}`),a==null)throw Error(`onLoad() call is missing a filter`);let c=g++;m[c]={name:s,callback:t,note:n},d.onLoad.push({id:c,filter:he(a),namespace:o||``})},onDispose(e){h.push(e)},esbuild:i.esbuild});b&&(yield b),v.push(d)}catch(e){return{ok:!1,error:e,pluginName:s}}}a[`on-start`]=(e,t)=>s(null,null,function*(){l.clear();let t={errors:[],warnings:[]};yield Promise.all(u.map(e=>s(null,[e],function*({name:e,callback:n,note:r}){try{let r=yield n();if(r!=null){if(typeof r!=`object`)throw Error(`Expected onStart() callback in plugin ${y(e)} to return an object`);let n={},i=P(r,n,`errors`,D),a=P(r,n,`warnings`,D);F(r,n,`from onStart() callback in plugin ${y(e)}`),i!=null&&t.errors.push(...H(i,`errors`,l,e,void 0)),a!=null&&t.warnings.push(...H(a,`warnings`,l,e,void 0))}}catch(n){t.errors.push(B(n,i,l,r&&r(),e))}}))),n(e,t)}),a[`on-resolve`]=(e,t)=>s(null,null,function*(){let r={},a=``,o,s;for(let e of t.ids)try{({name:a,callback:o,note:s}=p[e]);let n=yield o({path:t.path,importer:t.importer,namespace:t.namespace,resolveDir:t.resolveDir,kind:t.kind,pluginData:l.load(t.pluginData),with:t.with});if(n!=null){if(typeof n!=`object`)throw Error(`Expected onResolve() callback in plugin ${y(a)} to return an object`);let t={},i=P(n,t,`pluginName`,C),o=P(n,t,`path`,C),s=P(n,t,`namespace`,C),c=P(n,t,`suffix`,C),u=P(n,t,`external`,S),d=P(n,t,`sideEffects`,S),f=P(n,t,`pluginData`,te),p=P(n,t,`errors`,D),m=P(n,t,`warnings`,D),h=P(n,t,`watchFiles`,T),g=P(n,t,`watchDirs`,T);F(n,t,`from onResolve() callback in plugin ${y(a)}`),r.id=e,i!=null&&(r.pluginName=i),o!=null&&(r.path=o),s!=null&&(r.namespace=s),c!=null&&(r.suffix=c),u!=null&&(r.external=u),d!=null&&(r.sideEffects=d),f!=null&&(r.pluginData=l.store(f)),p!=null&&(r.errors=H(p,`errors`,l,a,void 0)),m!=null&&(r.warnings=H(m,`warnings`,l,a,void 0)),h!=null&&(r.watchFiles=U(h,`watchFiles`)),g!=null&&(r.watchDirs=U(g,`watchDirs`));break}}catch(t){r={id:e,errors:[B(t,i,l,s&&s(),a)]};break}n(e,r)}),a[`on-load`]=(e,t)=>s(null,null,function*(){let r={},a=``,o,s;for(let e of t.ids)try{({name:a,callback:o,note:s}=m[e]);let n=yield o({path:t.path,namespace:t.namespace,suffix:t.suffix,pluginData:l.load(t.pluginData),with:t.with});if(n!=null){if(typeof n!=`object`)throw Error(`Expected onLoad() callback in plugin ${y(a)} to return an object`);let t={},i=P(n,t,`pluginName`,C),o=P(n,t,`contents`,oe),s=P(n,t,`resolveDir`,C),c=P(n,t,`pluginData`,te),u=P(n,t,`loader`,C),f=P(n,t,`errors`,D),p=P(n,t,`warnings`,D),m=P(n,t,`watchFiles`,T),h=P(n,t,`watchDirs`,T);F(n,t,`from onLoad() callback in plugin ${y(a)}`),r.id=e,i!=null&&(r.pluginName=i),o instanceof Uint8Array?r.contents=o:o!=null&&(r.contents=d(o)),s!=null&&(r.resolveDir=s),c!=null&&(r.pluginData=l.store(c)),u!=null&&(r.loader=u),f!=null&&(r.errors=H(f,`errors`,l,a,void 0)),p!=null&&(r.warnings=H(p,`warnings`,l,a,void 0)),m!=null&&(r.watchFiles=U(m,`watchFiles`)),h!=null&&(r.watchDirs=U(h,`watchDirs`));break}}catch(t){r={id:e,errors:[B(t,i,l,s&&s(),a)]};break}n(e,r)});let b=(e,t)=>t([],[]);return f.length>0&&(b=(e,t)=>{s(null,null,function*(){let n=[],r=[];for(let{name:t,callback:a,note:o}of f){let s,c;try{let n=yield a(e);if(n!=null){if(typeof n!=`object`)throw Error(`Expected onEnd() callback in plugin ${y(t)} to return an object`);let e={},r=P(n,e,`errors`,D),i=P(n,e,`warnings`,D);F(n,e,`from onEnd() callback in plugin ${y(t)}`),r!=null&&(s=H(r,`errors`,l,t,void 0)),i!=null&&(c=H(i,`warnings`,l,t,void 0))}}catch(e){s=[B(e,i,l,o&&o(),t)]}if(s){n.push(...s);try{e.errors.push(...s)}catch{}}if(c){r.push(...c);try{e.warnings.push(...c)}catch{}}}t(n,r)})}),ee=!0,{ok:!0,requestPlugins:v,runOnEndCallbacks:b,scheduleOnDisposeCallbacks:()=>{for(let e of h)setTimeout(()=>e(),0)}}});function ue(){let e=new Map,t=0;return{clear(){e.clear()},load(t){return e.get(t)},store(n){if(n===void 0)return-1;let r=t++;return e.set(r,n),r}}}function O(e,t,n){let r,i=!1;return()=>{if(i)return r;i=!0;try{let i=(e.stack+``).split(`
`);i.splice(1,1);let a=V(t,i,n);if(a)return r={text:e.message,location:a}}catch{}}}function B(e,t,n,r,i){let a=`Internal error`,o=null;try{a=(e&&e.message||e)+``}catch{}try{o=V(t,(e.stack+``).split(`
`),``)}catch{}return{id:``,pluginName:i,text:a,location:o,notes:r?[r]:[],detail:n?n.store(e):-1}}function V(e,t,n){let r=`    at `;if(e.readFileSync&&!t[0].startsWith(r)&&t[1].startsWith(r))for(let i=1;i<t.length;i++){let a=t[i];if(a.startsWith(r))for(a=a.slice(7);;){let r=/^(?:new |async )?\S+ \((.*)\)$/.exec(a);if(r)a=r[1];else if(r=/^eval at \S+ \((.*)\)(?:, \S+:\d+:\d+)?$/.exec(a))a=r[1];else{if(r=/^(\S+):(\d+):(\d+)$/.exec(a)){let i;try{i=e.readFileSync(r[1],`utf8`)}catch{break}let a=i.split(/\r\n|\r|\n|\u2028|\u2029/)[r[2]-1]||``,o=r[3]-1,s=a.slice(o,o+n.length)===n?n.length:0;return{file:r[1],namespace:`file`,line:+r[2],column:d(a.slice(0,o)).length,length:d(a.slice(o,o+s)).length,lineText:a+`
`+t.slice(1).join(`
`),suggestion:``}}break}}}return null}function de(e,t,n){e+=t.length<1?``:` with ${t.length} error${t.length<2?``:`s`}:`+t.slice(0,6).map((e,t)=>{if(t===5)return`
...`;if(!e.location)return`
error: ${e.text}`;let{file:n,line:r,column:i}=e.location;return`
${n}:${r}:${i}: ERROR: ${e.pluginName?`[plugin: ${e.pluginName}] `:``}${e.text}`}).join(``);let r=Error(e);for(let[e,i]of[[`errors`,t],[`warnings`,n]])Object.defineProperty(r,e,{configurable:!0,enumerable:!0,get:()=>i,set:t=>Object.defineProperty(r,e,{configurable:!0,enumerable:!0,value:t})});return r}function fe(e,t){for(let n of e)n.detail=t.load(n.detail);return e}function pe(e,t,n){if(e==null)return null;let r={},i=P(e,r,`file`,C),a=P(e,r,`namespace`,C),o=P(e,r,`line`,Q),s=P(e,r,`column`,Q),c=P(e,r,`length`,Q),l=P(e,r,`lineText`,C),u=P(e,r,`suggestion`,C);if(F(e,r,t),l){let e=l.slice(0,(s&&s>0?s:0)+(c&&c>0?c:0)+(n&&n>0?n:80));!/[\x7F-\uFFFF]/.test(e)&&!/\n/.test(l)&&(l=e)}return{file:i||``,namespace:a||``,line:o||0,column:s||0,length:c||0,lineText:l||``,suggestion:u||``}}function H(e,t,n,r,i){let a=[],o=0;for(let s of e){let e={},c=P(s,e,`id`,C),l=P(s,e,`pluginName`,C),u=P(s,e,`text`,C),d=P(s,e,`location`,ie),f=P(s,e,`notes`,D),p=P(s,e,`detail`,te),m=`in element ${o} of "${t}"`;F(s,e,m);let h=[];if(f)for(let e of f){let t={},n=P(e,t,`text`,C),r=P(e,t,`location`,ie);F(e,t,m),h.push({text:n||``,location:pe(r,m,i)})}a.push({id:c||``,pluginName:l||r,text:u||``,location:pe(d,m,i),notes:h,detail:n?n.store(p):-1}),o++}return a}function U(e,t){let n=[];for(let r of e){if(typeof r!=`string`)throw Error(`${y(t)} must be an array of strings`);n.push(r)}return n}function me(e,t){let n=Object.create(null);for(let r in e){let i=e[r];if(typeof i!=`string`)throw Error(`key ${y(r)} in object ${y(t)} must be a string`);n[r]=i}return n}function W({path:e,contents:t,hash:n}){let r=null;return{path:e,contents:t,hash:n,get text(){let e=this.contents;return(r===null||e!==t)&&(t=e,r=f(e)),r}}}function he(e){let t=e.source;return e.flags&&(t=`(?${e.flags})${t}`),t}function G(e){let t;try{t=f(e)}catch{return v(e)}return JSON.parse(t)}var K=`0.28.2`,q=e=>$().build(e),ge=e=>$().context(e),_e=(e,t)=>$().transform(e,t),J=(e,t)=>$().formatMessages(e,t),et=(e,t)=>$().analyzeMetafile(e,t),Y=()=>{throw Error(`The "buildSync" API only works in node`)},X=()=>{throw Error(`The "transformSync" API only works in node`)},tt=()=>{throw Error(`The "formatMessagesSync" API only works in node`)},Z=()=>{throw Error(`The "analyzeMetafileSync" API only works in node`)},nt=()=>(rt&&rt(),Promise.resolve()),z,rt,it,$=()=>{if(it)return it;throw Error(z?`You need to wait for the promise returned from "initialize" to be resolved before calling this`:`You need to call "initialize" before calling this`)},at=e=>{e=function(e){let t=Object.create(null),n=P(e,t,`wasmURL`,N),r=P(e,t,`wasmModule`,A),i=P(e,t,`worker`,S);return F(e,t,`in initialize() call`),{wasmURL:n,wasmModule:r,worker:i}}(e||{});let t=e.wasmURL,n=e.wasmModule,r=e.worker!==!1;if(!t&&!n)throw Error(`Must provide either the "wasmURL" option or the "wasmModule" option`);if(z)throw Error(`Cannot call "initialize" more than once`);return(z=ot(t||``,n,r)).catch(()=>{z=void 0}),z},ot=(e,t,n)=>s(null,null,function*(){let r,i,a=new Promise(e=>i=e);if(n){let e=new Blob([`onmessage=((postMessage) => {
      // Copyright 2018 The Go Authors. All rights reserved.
      // Use of this source code is governed by a BSD-style
      // license that can be found in the LICENSE file.
      var __async = (__this, __arguments, generator) => {
        return new Promise((resolve, reject) => {
          var fulfilled = (value) => {
            try {
              step(generator.next(value));
            } catch (e) {
              reject(e);
            }
          };
          var rejected = (value) => {
            try {
              step(generator.throw(value));
            } catch (e) {
              reject(e);
            }
          };
          var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
          step((generator = generator.apply(__this, __arguments)).next());
        });
      };
      let onmessage;
      let globalThis = {};
      for (let o = self; o; o = Object.getPrototypeOf(o))
        for (let k of Object.getOwnPropertyNames(o))
          if (!(k in globalThis))
            Object.defineProperty(globalThis, k, { get: () => self[k] });
      "use strict";
      (() => {
        const enosys = () => {
          const err = new Error("not implemented");
          err.code = "ENOSYS";
          return err;
        };
        if (!globalThis.fs) {
          let outputBuf = "";
          globalThis.fs = {
            constants: { O_WRONLY: -1, O_RDWR: -1, O_CREAT: -1, O_TRUNC: -1, O_APPEND: -1, O_EXCL: -1, O_DIRECTORY: -1 },
            // unused
            writeSync(fd, buf) {
              outputBuf += decoder.decode(buf);
              const nl = outputBuf.lastIndexOf("\\n");
              if (nl != -1) {
                console.log(outputBuf.substring(0, nl));
                outputBuf = outputBuf.substring(nl + 1);
              }
              return buf.length;
            },
            write(fd, buf, offset, length, position, callback) {
              if (offset !== 0 || length !== buf.length || position !== null) {
                callback(enosys());
                return;
              }
              const n = this.writeSync(fd, buf);
              callback(null, n);
            },
            chmod(path, mode, callback) {
              callback(enosys());
            },
            chown(path, uid, gid, callback) {
              callback(enosys());
            },
            close(fd, callback) {
              callback(enosys());
            },
            fchmod(fd, mode, callback) {
              callback(enosys());
            },
            fchown(fd, uid, gid, callback) {
              callback(enosys());
            },
            fstat(fd, callback) {
              callback(enosys());
            },
            fsync(fd, callback) {
              callback(null);
            },
            ftruncate(fd, length, callback) {
              callback(enosys());
            },
            lchown(path, uid, gid, callback) {
              callback(enosys());
            },
            link(path, link, callback) {
              callback(enosys());
            },
            lstat(path, callback) {
              callback(enosys());
            },
            mkdir(path, perm, callback) {
              callback(enosys());
            },
            open(path, flags, mode, callback) {
              callback(enosys());
            },
            read(fd, buffer, offset, length, position, callback) {
              callback(enosys());
            },
            readdir(path, callback) {
              callback(enosys());
            },
            readlink(path, callback) {
              callback(enosys());
            },
            rename(from, to, callback) {
              callback(enosys());
            },
            rmdir(path, callback) {
              callback(enosys());
            },
            stat(path, callback) {
              callback(enosys());
            },
            symlink(path, link, callback) {
              callback(enosys());
            },
            truncate(path, length, callback) {
              callback(enosys());
            },
            unlink(path, callback) {
              callback(enosys());
            },
            utimes(path, atime, mtime, callback) {
              callback(enosys());
            }
          };
        }
        if (!globalThis.process) {
          globalThis.process = {
            getuid() {
              return -1;
            },
            getgid() {
              return -1;
            },
            geteuid() {
              return -1;
            },
            getegid() {
              return -1;
            },
            getgroups() {
              throw enosys();
            },
            pid: -1,
            ppid: -1,
            umask() {
              throw enosys();
            },
            cwd() {
              throw enosys();
            },
            chdir() {
              throw enosys();
            }
          };
        }
        if (!globalThis.path) {
          globalThis.path = {
            resolve(...pathSegments) {
              return pathSegments.join("/");
            }
          };
        }
        if (!globalThis.crypto) {
          throw new Error("globalThis.crypto is not available, polyfill required (crypto.getRandomValues only)");
        }
        if (!globalThis.performance) {
          throw new Error("globalThis.performance is not available, polyfill required (performance.now only)");
        }
        if (!globalThis.TextEncoder) {
          throw new Error("globalThis.TextEncoder is not available, polyfill required");
        }
        if (!globalThis.TextDecoder) {
          throw new Error("globalThis.TextDecoder is not available, polyfill required");
        }
        const encoder = new TextEncoder("utf-8");
        const decoder = new TextDecoder("utf-8");
        globalThis.Go = class {
          constructor() {
            this.argv = ["js"];
            this.env = {};
            this.exit = (code) => {
              if (code !== 0) {
                console.warn("exit code:", code);
              }
            };
            this._exitPromise = new Promise((resolve) => {
              this._resolveExitPromise = resolve;
            });
            this._pendingEvent = null;
            this._scheduledTimeouts = /* @__PURE__ */ new Map();
            this._nextCallbackTimeoutID = 1;
            const setInt64 = (addr, v) => {
              this.mem.setUint32(addr + 0, v, true);
              this.mem.setUint32(addr + 4, Math.floor(v / 4294967296), true);
            };
            const setInt32 = (addr, v) => {
              this.mem.setUint32(addr + 0, v, true);
            };
            const getInt64 = (addr) => {
              const low = this.mem.getUint32(addr + 0, true);
              const high = this.mem.getInt32(addr + 4, true);
              return low + high * 4294967296;
            };
            const loadValue = (addr) => {
              const f = this.mem.getFloat64(addr, true);
              if (f === 0) {
                return void 0;
              }
              if (!isNaN(f)) {
                return f;
              }
              const id = this.mem.getUint32(addr, true);
              return this._values[id];
            };
            const storeValue = (addr, v) => {
              const nanHead = 2146959360;
              if (typeof v === "number" && v !== 0) {
                if (isNaN(v)) {
                  this.mem.setUint32(addr + 4, nanHead, true);
                  this.mem.setUint32(addr, 0, true);
                  return;
                }
                this.mem.setFloat64(addr, v, true);
                return;
              }
              if (v === void 0) {
                this.mem.setFloat64(addr, 0, true);
                return;
              }
              let id = this._ids.get(v);
              if (id === void 0) {
                id = this._idPool.pop();
                if (id === void 0) {
                  id = this._values.length;
                }
                this._values[id] = v;
                this._goRefCounts[id] = 0;
                this._ids.set(v, id);
              }
              this._goRefCounts[id]++;
              let typeFlag = 0;
              switch (typeof v) {
                case "object":
                  if (v !== null) {
                    typeFlag = 1;
                  }
                  break;
                case "string":
                  typeFlag = 2;
                  break;
                case "symbol":
                  typeFlag = 3;
                  break;
                case "function":
                  typeFlag = 4;
                  break;
              }
              this.mem.setUint32(addr + 4, nanHead | typeFlag, true);
              this.mem.setUint32(addr, id, true);
            };
            const loadSlice = (addr) => {
              const array = getInt64(addr + 0);
              const len = getInt64(addr + 8);
              return new Uint8Array(this._inst.exports.mem.buffer, array, len);
            };
            const loadSliceOfValues = (addr) => {
              const array = getInt64(addr + 0);
              const len = getInt64(addr + 8);
              const a = new Array(len);
              for (let i = 0; i < len; i++) {
                a[i] = loadValue(array + i * 8);
              }
              return a;
            };
            const loadString = (addr) => {
              const saddr = getInt64(addr + 0);
              const len = getInt64(addr + 8);
              return decoder.decode(new DataView(this._inst.exports.mem.buffer, saddr, len));
            };
            const testCallExport = (a, b) => {
              this._inst.exports.testExport0();
              return this._inst.exports.testExport(a, b);
            };
            const timeOrigin = Date.now() - performance.now();
            this.importObject = {
              _gotest: {
                add: (a, b) => a + b,
                callExport: testCallExport
              },
              gojs: {
                // Go's SP does not change as long as no Go code is running. Some operations (e.g. calls, getters and setters)
                // may synchronously trigger a Go event handler. This makes Go code get executed in the middle of the imported
                // function. A goroutine can switch to a new stack if the current stack is too small (see morestack function).
                // This changes the SP, thus we have to update the SP used by the imported function.
                // func wasmExit(code int32)
                "runtime.wasmExit": (sp) => {
                  sp >>>= 0;
                  const code = this.mem.getInt32(sp + 8, true);
                  this.exited = true;
                  delete this._inst;
                  delete this._values;
                  delete this._goRefCounts;
                  delete this._ids;
                  delete this._idPool;
                  this.exit(code);
                },
                // func wasmWrite(fd uintptr, p unsafe.Pointer, n int32)
                "runtime.wasmWrite": (sp) => {
                  sp >>>= 0;
                  const fd = getInt64(sp + 8);
                  const p = getInt64(sp + 16);
                  const n = this.mem.getInt32(sp + 24, true);
                  globalThis.fs.writeSync(fd, new Uint8Array(this._inst.exports.mem.buffer, p, n));
                },
                // func resetMemoryDataView()
                "runtime.resetMemoryDataView": (sp) => {
                  sp >>>= 0;
                  this.mem = new DataView(this._inst.exports.mem.buffer);
                },
                // func nanotime1() int64
                "runtime.nanotime1": (sp) => {
                  sp >>>= 0;
                  setInt64(sp + 8, (timeOrigin + performance.now()) * 1e6);
                },
                // func walltime() (sec int64, nsec int32)
                "runtime.walltime": (sp) => {
                  sp >>>= 0;
                  const msec = (/* @__PURE__ */ new Date()).getTime();
                  setInt64(sp + 8, msec / 1e3);
                  this.mem.setInt32(sp + 16, msec % 1e3 * 1e6, true);
                },
                // func scheduleTimeoutEvent(delay int64) int32
                "runtime.scheduleTimeoutEvent": (sp) => {
                  sp >>>= 0;
                  const id = this._nextCallbackTimeoutID;
                  this._nextCallbackTimeoutID++;
                  this._scheduledTimeouts.set(id, setTimeout(
                    () => {
                      this._resume();
                      while (this._scheduledTimeouts.has(id)) {
                        console.warn("scheduleTimeoutEvent: missed timeout event");
                        this._resume();
                      }
                    },
                    getInt64(sp + 8)
                  ));
                  this.mem.setInt32(sp + 16, id, true);
                },
                // func clearTimeoutEvent(id int32)
                "runtime.clearTimeoutEvent": (sp) => {
                  sp >>>= 0;
                  const id = this.mem.getInt32(sp + 8, true);
                  clearTimeout(this._scheduledTimeouts.get(id));
                  this._scheduledTimeouts.delete(id);
                },
                // func getRandomData(r []byte)
                "runtime.getRandomData": (sp) => {
                  sp >>>= 0;
                  crypto.getRandomValues(loadSlice(sp + 8));
                },
                // func finalizeRef(v ref)
                "syscall/js.finalizeRef": (sp) => {
                  sp >>>= 0;
                  const id = this.mem.getUint32(sp + 8, true);
                  this._goRefCounts[id]--;
                  if (this._goRefCounts[id] === 0) {
                    const v = this._values[id];
                    this._values[id] = null;
                    this._ids.delete(v);
                    this._idPool.push(id);
                  }
                },
                // func stringVal(value string) ref
                "syscall/js.stringVal": (sp) => {
                  sp >>>= 0;
                  storeValue(sp + 24, loadString(sp + 8));
                },
                // func valueGet(v ref, p string) ref
                "syscall/js.valueGet": (sp) => {
                  sp >>>= 0;
                  const result = Reflect.get(loadValue(sp + 8), loadString(sp + 16));
                  sp = this._inst.exports.getsp() >>> 0;
                  storeValue(sp + 32, result);
                },
                // func valueSet(v ref, p string, x ref)
                "syscall/js.valueSet": (sp) => {
                  sp >>>= 0;
                  Reflect.set(loadValue(sp + 8), loadString(sp + 16), loadValue(sp + 32));
                },
                // func valueDelete(v ref, p string)
                "syscall/js.valueDelete": (sp) => {
                  sp >>>= 0;
                  Reflect.deleteProperty(loadValue(sp + 8), loadString(sp + 16));
                },
                // func valueIndex(v ref, i int) ref
                "syscall/js.valueIndex": (sp) => {
                  sp >>>= 0;
                  storeValue(sp + 24, Reflect.get(loadValue(sp + 8), getInt64(sp + 16)));
                },
                // valueSetIndex(v ref, i int, x ref)
                "syscall/js.valueSetIndex": (sp) => {
                  sp >>>= 0;
                  Reflect.set(loadValue(sp + 8), getInt64(sp + 16), loadValue(sp + 24));
                },
                // func valueCall(v ref, m string, args []ref) (ref, bool)
                "syscall/js.valueCall": (sp) => {
                  sp >>>= 0;
                  try {
                    const v = loadValue(sp + 8);
                    const m = Reflect.get(v, loadString(sp + 16));
                    const args = loadSliceOfValues(sp + 32);
                    const result = Reflect.apply(m, v, args);
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 56, result);
                    this.mem.setUint8(sp + 64, 1);
                  } catch (err) {
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 56, err);
                    this.mem.setUint8(sp + 64, 0);
                  }
                },
                // func valueInvoke(v ref, args []ref) (ref, bool)
                "syscall/js.valueInvoke": (sp) => {
                  sp >>>= 0;
                  try {
                    const v = loadValue(sp + 8);
                    const args = loadSliceOfValues(sp + 16);
                    const result = Reflect.apply(v, void 0, args);
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 40, result);
                    this.mem.setUint8(sp + 48, 1);
                  } catch (err) {
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 40, err);
                    this.mem.setUint8(sp + 48, 0);
                  }
                },
                // func valueNew(v ref, args []ref) (ref, bool)
                "syscall/js.valueNew": (sp) => {
                  sp >>>= 0;
                  try {
                    const v = loadValue(sp + 8);
                    const args = loadSliceOfValues(sp + 16);
                    const result = Reflect.construct(v, args);
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 40, result);
                    this.mem.setUint8(sp + 48, 1);
                  } catch (err) {
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 40, err);
                    this.mem.setUint8(sp + 48, 0);
                  }
                },
                // func valueLength(v ref) int
                "syscall/js.valueLength": (sp) => {
                  sp >>>= 0;
                  setInt64(sp + 16, parseInt(loadValue(sp + 8).length));
                },
                // valuePrepareString(v ref) (ref, int)
                "syscall/js.valuePrepareString": (sp) => {
                  sp >>>= 0;
                  const str = encoder.encode(String(loadValue(sp + 8)));
                  storeValue(sp + 16, str);
                  setInt64(sp + 24, str.length);
                },
                // valueLoadString(v ref, b []byte)
                "syscall/js.valueLoadString": (sp) => {
                  sp >>>= 0;
                  const str = loadValue(sp + 8);
                  loadSlice(sp + 16).set(str);
                },
                // func valueInstanceOf(v ref, t ref) bool
                "syscall/js.valueInstanceOf": (sp) => {
                  sp >>>= 0;
                  this.mem.setUint8(sp + 24, loadValue(sp + 8) instanceof loadValue(sp + 16) ? 1 : 0);
                },
                // func copyBytesToGo(dst []byte, src ref) (int, bool)
                "syscall/js.copyBytesToGo": (sp) => {
                  sp >>>= 0;
                  const dst = loadSlice(sp + 8);
                  const src = loadValue(sp + 32);
                  if (!(src instanceof Uint8Array || src instanceof Uint8ClampedArray)) {
                    this.mem.setUint8(sp + 48, 0);
                    return;
                  }
                  const toCopy = src.subarray(0, dst.length);
                  dst.set(toCopy);
                  setInt64(sp + 40, toCopy.length);
                  this.mem.setUint8(sp + 48, 1);
                },
                // func copyBytesToJS(dst ref, src []byte) (int, bool)
                "syscall/js.copyBytesToJS": (sp) => {
                  sp >>>= 0;
                  const dst = loadValue(sp + 8);
                  const src = loadSlice(sp + 16);
                  if (!(dst instanceof Uint8Array || dst instanceof Uint8ClampedArray)) {
                    this.mem.setUint8(sp + 48, 0);
                    return;
                  }
                  const toCopy = src.subarray(0, dst.length);
                  dst.set(toCopy);
                  setInt64(sp + 40, toCopy.length);
                  this.mem.setUint8(sp + 48, 1);
                },
                "debug": (value) => {
                  console.log(value);
                }
              }
            };
          }
          run(instance) {
            return __async(this, null, function* () {
              if (!(instance instanceof WebAssembly.Instance)) {
                throw new Error("Go.run: WebAssembly.Instance expected");
              }
              this._inst = instance;
              this.mem = new DataView(this._inst.exports.mem.buffer);
              this._values = [
                // JS values that Go currently has references to, indexed by reference id
                NaN,
                0,
                null,
                true,
                false,
                globalThis,
                this
              ];
              this._goRefCounts = new Array(this._values.length).fill(Infinity);
              this._ids = /* @__PURE__ */ new Map([
                // mapping from JS values to reference ids
                [0, 1],
                [null, 2],
                [true, 3],
                [false, 4],
                [globalThis, 5],
                [this, 6]
              ]);
              this._idPool = [];
              this.exited = false;
              let offset = 4096;
              const strPtr = (str) => {
                const ptr = offset;
                const bytes = encoder.encode(str + "\\0");
                new Uint8Array(this.mem.buffer, offset, bytes.length).set(bytes);
                offset += bytes.length;
                if (offset % 8 !== 0) {
                  offset += 8 - offset % 8;
                }
                return ptr;
              };
              const argc = this.argv.length;
              const argvPtrs = [];
              this.argv.forEach((arg) => {
                argvPtrs.push(strPtr(arg));
              });
              argvPtrs.push(0);
              const keys = Object.keys(this.env).sort();
              keys.forEach((key) => {
                argvPtrs.push(strPtr(\`\${key}=\${this.env[key]}\`));
              });
              argvPtrs.push(0);
              const argv = offset;
              argvPtrs.forEach((ptr) => {
                this.mem.setUint32(offset, ptr, true);
                this.mem.setUint32(offset + 4, 0, true);
                offset += 8;
              });
              const wasmMinDataAddr = 4096 + 8192;
              if (offset >= wasmMinDataAddr) {
                throw new Error("total length of command line and environment variables exceeds limit");
              }
              this._inst.exports.run(argc, argv);
              if (this.exited) {
                this._resolveExitPromise();
              }
              yield this._exitPromise;
            });
          }
          _resume() {
            if (this.exited) {
              throw new Error("Go program has already exited");
            }
            this._inst.exports.resume();
            if (this.exited) {
              this._resolveExitPromise();
            }
          }
          _makeFuncWrapper(id) {
            const go = this;
            return function() {
              const event = { id, this: this, args: arguments };
              go._pendingEvent = event;
              go._resume();
              return event.result;
            };
          }
        };
      })();
      onmessage = ({ data: wasm }) => {
        let decoder = new TextDecoder();
        let fs = globalThis.fs;
        let stderr = "";
        fs.writeSync = (fd, buffer) => {
          if (fd === 1) {
            postMessage(buffer);
          } else if (fd === 2) {
            stderr += decoder.decode(buffer);
            let parts = stderr.split("\\n");
            if (parts.length > 1) console.log(parts.slice(0, -1).join("\\n"));
            stderr = parts[parts.length - 1];
          } else {
            throw new Error("Bad write");
          }
          return buffer.length;
        };
        let stdin = [];
        let resumeStdin;
        let stdinPos = 0;
        onmessage = ({ data }) => {
          if (data.length > 0) {
            stdin.push(data);
            if (resumeStdin) resumeStdin();
          }
          return go;
        };
        fs.read = (fd, buffer, offset, length, position, callback) => {
          if (fd !== 0 || offset !== 0 || length !== buffer.length || position !== null) {
            throw new Error("Bad read");
          }
          if (stdin.length === 0) {
            resumeStdin = () => fs.read(fd, buffer, offset, length, position, callback);
            return;
          }
          let first = stdin[0];
          let count = Math.max(0, Math.min(length, first.length - stdinPos));
          buffer.set(first.subarray(stdinPos, stdinPos + count), offset);
          stdinPos += count;
          if (stdinPos === first.length) {
            stdin.shift();
            stdinPos = 0;
          }
          callback(null, count);
        };
        let go = new globalThis.Go();
        go.argv = ["", \`--service=\${"0.28.2"}\`];
        tryToInstantiateModule(wasm, go).then(
          (instance) => {
            postMessage(null);
            go.run(instance);
          },
          (error) => {
            postMessage(error);
          }
        );
        return go;
      };
      function tryToInstantiateModule(wasm, go) {
        return __async(this, null, function* () {
          if (wasm instanceof WebAssembly.Module) {
            return WebAssembly.instantiate(wasm, go.importObject);
          }
          const res = yield fetch(wasm);
          if (!res.ok) throw new Error(\`Failed to download \${JSON.stringify(wasm)}\`);
          if ("instantiateStreaming" in WebAssembly && /^application\\/wasm($|;)/i.test(res.headers.get("Content-Type") || "")) {
            const result2 = yield WebAssembly.instantiateStreaming(res, go.importObject);
            return result2.instance;
          }
          const bytes = yield res.arrayBuffer();
          const result = yield WebAssembly.instantiate(bytes, go.importObject);
          return result.instance;
        });
      }
      return (m) => onmessage(m);
    })(postMessage)`],{type:`text/javascript`});r=new Worker(URL.createObjectURL(e))}else{let e=(e=>{var t=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())});let n,r={};for(let e=self;e;e=Object.getPrototypeOf(e))for(let t of Object.getOwnPropertyNames(e))t in r||Object.defineProperty(r,t,{get:()=>self[t]});{let e=()=>{let e=Error(`not implemented`);return e.code=`ENOSYS`,e};if(!r.fs){let t=``;r.fs={constants:{O_WRONLY:-1,O_RDWR:-1,O_CREAT:-1,O_TRUNC:-1,O_APPEND:-1,O_EXCL:-1,O_DIRECTORY:-1},writeSync(e,n){t+=i.decode(n);let r=t.lastIndexOf(`
`);return r!=-1&&(console.log(t.substring(0,r)),t=t.substring(r+1)),n.length},write(t,n,r,i,a,o){r!==0||i!==n.length||a!==null?o(e()):o(null,this.writeSync(t,n))},chmod(t,n,r){r(e())},chown(t,n,r,i){i(e())},close(t,n){n(e())},fchmod(t,n,r){r(e())},fchown(t,n,r,i){i(e())},fstat(t,n){n(e())},fsync(e,t){t(null)},ftruncate(t,n,r){r(e())},lchown(t,n,r,i){i(e())},link(t,n,r){r(e())},lstat(t,n){n(e())},mkdir(t,n,r){r(e())},open(t,n,r,i){i(e())},read(t,n,r,i,a,o){o(e())},readdir(t,n){n(e())},readlink(t,n){n(e())},rename(t,n,r){r(e())},rmdir(t,n){n(e())},stat(t,n){n(e())},symlink(t,n,r){r(e())},truncate(t,n,r){r(e())},unlink(t,n){n(e())},utimes(t,n,r,i){i(e())}}}if(r.process||={getuid(){return-1},getgid(){return-1},geteuid(){return-1},getegid(){return-1},getgroups(){throw e()},pid:-1,ppid:-1,umask(){throw e()},cwd(){throw e()},chdir(){throw e()}},r.path||={resolve(...e){return e.join(`/`)}},!r.crypto)throw Error(`globalThis.crypto is not available, polyfill required (crypto.getRandomValues only)`);if(!r.performance)throw Error(`globalThis.performance is not available, polyfill required (performance.now only)`);if(!r.TextEncoder)throw Error(`globalThis.TextEncoder is not available, polyfill required`);if(!r.TextDecoder)throw Error(`globalThis.TextDecoder is not available, polyfill required`);let n=new TextEncoder(`utf-8`),i=new TextDecoder(`utf-8`);r.Go=class{constructor(){this.argv=[`js`],this.env={},this.exit=e=>{e!==0&&console.warn(`exit code:`,e)},this._exitPromise=new Promise(e=>{this._resolveExitPromise=e}),this._pendingEvent=null,this._scheduledTimeouts=new Map,this._nextCallbackTimeoutID=1;let e=(e,t)=>{this.mem.setUint32(e+0,t,!0),this.mem.setUint32(e+4,Math.floor(t/4294967296),!0)},t=e=>this.mem.getUint32(e+0,!0)+this.mem.getInt32(e+4,!0)*4294967296,a=e=>{let t=this.mem.getFloat64(e,!0);if(t===0)return;if(!isNaN(t))return t;let n=this.mem.getUint32(e,!0);return this._values[n]},o=(e,t)=>{let n=0x7ff80000;if(typeof t==`number`&&t!==0){if(isNaN(t)){this.mem.setUint32(e+4,n,!0),this.mem.setUint32(e,0,!0);return}this.mem.setFloat64(e,t,!0);return}if(t===void 0){this.mem.setFloat64(e,0,!0);return}let r=this._ids.get(t);r===void 0&&((r=this._idPool.pop())===void 0&&(r=this._values.length),this._values[r]=t,this._goRefCounts[r]=0,this._ids.set(t,r)),this._goRefCounts[r]++;let i=0;switch(typeof t){case`object`:t!==null&&(i=1);break;case`string`:i=2;break;case`symbol`:i=3;break;case`function`:i=4}this.mem.setUint32(e+4,n|i,!0),this.mem.setUint32(e,r,!0)},s=e=>{let n=t(e+0),r=t(e+8);return new Uint8Array(this._inst.exports.mem.buffer,n,r)},c=e=>{let n=t(e+0),r=t(e+8),i=Array(r);for(let e=0;e<r;e++)i[e]=a(n+e*8);return i},l=e=>{let n=t(e+0),r=t(e+8);return i.decode(new DataView(this._inst.exports.mem.buffer,n,r))},u=(e,t)=>(this._inst.exports.testExport0(),this._inst.exports.testExport(e,t)),d=Date.now()-performance.now();this.importObject={_gotest:{add:(e,t)=>e+t,callExport:u},gojs:{"runtime.wasmExit":e=>{e>>>=0;let t=this.mem.getInt32(e+8,!0);this.exited=!0,delete this._inst,delete this._values,delete this._goRefCounts,delete this._ids,delete this._idPool,this.exit(t)},"runtime.wasmWrite":e=>{e>>>=0;let n=t(e+8),i=t(e+16),a=this.mem.getInt32(e+24,!0);r.fs.writeSync(n,new Uint8Array(this._inst.exports.mem.buffer,i,a))},"runtime.resetMemoryDataView":e=>{e>>>=0,this.mem=new DataView(this._inst.exports.mem.buffer)},"runtime.nanotime1":t=>{t>>>=0,e(t+8,(d+performance.now())*1e6)},"runtime.walltime":t=>{t>>>=0;let n=new Date().getTime();e(t+8,n/1e3),this.mem.setInt32(t+16,n%1e3*1e6,!0)},"runtime.scheduleTimeoutEvent":e=>{e>>>=0;let n=this._nextCallbackTimeoutID;this._nextCallbackTimeoutID++,this._scheduledTimeouts.set(n,setTimeout(()=>{for(this._resume();this._scheduledTimeouts.has(n);)console.warn(`scheduleTimeoutEvent: missed timeout event`),this._resume()},t(e+8))),this.mem.setInt32(e+16,n,!0)},"runtime.clearTimeoutEvent":e=>{e>>>=0;let t=this.mem.getInt32(e+8,!0);clearTimeout(this._scheduledTimeouts.get(t)),this._scheduledTimeouts.delete(t)},"runtime.getRandomData":e=>{e>>>=0,crypto.getRandomValues(s(e+8))},"syscall/js.finalizeRef":e=>{e>>>=0;let t=this.mem.getUint32(e+8,!0);if(this._goRefCounts[t]--,this._goRefCounts[t]===0){let e=this._values[t];this._values[t]=null,this._ids.delete(e),this._idPool.push(t)}},"syscall/js.stringVal":e=>{e>>>=0,o(e+24,l(e+8))},"syscall/js.valueGet":e=>{e>>>=0;let t=Reflect.get(a(e+8),l(e+16));e=this._inst.exports.getsp()>>>0,o(e+32,t)},"syscall/js.valueSet":e=>{e>>>=0,Reflect.set(a(e+8),l(e+16),a(e+32))},"syscall/js.valueDelete":e=>{e>>>=0,Reflect.deleteProperty(a(e+8),l(e+16))},"syscall/js.valueIndex":e=>{e>>>=0,o(e+24,Reflect.get(a(e+8),t(e+16)))},"syscall/js.valueSetIndex":e=>{e>>>=0,Reflect.set(a(e+8),t(e+16),a(e+24))},"syscall/js.valueCall":e=>{e>>>=0;try{let t=a(e+8),n=Reflect.get(t,l(e+16)),r=c(e+32),i=Reflect.apply(n,t,r);e=this._inst.exports.getsp()>>>0,o(e+56,i),this.mem.setUint8(e+64,1)}catch(t){e=this._inst.exports.getsp()>>>0,o(e+56,t),this.mem.setUint8(e+64,0)}},"syscall/js.valueInvoke":e=>{e>>>=0;try{let t=a(e+8),n=c(e+16),r=Reflect.apply(t,void 0,n);e=this._inst.exports.getsp()>>>0,o(e+40,r),this.mem.setUint8(e+48,1)}catch(t){e=this._inst.exports.getsp()>>>0,o(e+40,t),this.mem.setUint8(e+48,0)}},"syscall/js.valueNew":e=>{e>>>=0;try{let t=a(e+8),n=c(e+16),r=Reflect.construct(t,n);e=this._inst.exports.getsp()>>>0,o(e+40,r),this.mem.setUint8(e+48,1)}catch(t){e=this._inst.exports.getsp()>>>0,o(e+40,t),this.mem.setUint8(e+48,0)}},"syscall/js.valueLength":t=>{t>>>=0,e(t+16,parseInt(a(t+8).length))},"syscall/js.valuePrepareString":t=>{t>>>=0;let r=n.encode(String(a(t+8)));o(t+16,r),e(t+24,r.length)},"syscall/js.valueLoadString":e=>{e>>>=0;let t=a(e+8);s(e+16).set(t)},"syscall/js.valueInstanceOf":e=>{e>>>=0,this.mem.setUint8(e+24,+(a(e+8)instanceof a(e+16)))},"syscall/js.copyBytesToGo":t=>{t>>>=0;let n=s(t+8),r=a(t+32);if(!(r instanceof Uint8Array||r instanceof Uint8ClampedArray)){this.mem.setUint8(t+48,0);return}let i=r.subarray(0,n.length);n.set(i),e(t+40,i.length),this.mem.setUint8(t+48,1)},"syscall/js.copyBytesToJS":t=>{t>>>=0;let n=a(t+8),r=s(t+16);if(!(n instanceof Uint8Array||n instanceof Uint8ClampedArray)){this.mem.setUint8(t+48,0);return}let i=r.subarray(0,n.length);n.set(i),e(t+40,i.length),this.mem.setUint8(t+48,1)},debug:e=>{console.log(e)}}}}run(e){return t(this,null,function*(){if(!(e instanceof WebAssembly.Instance))throw Error(`Go.run: WebAssembly.Instance expected`);this._inst=e,this.mem=new DataView(this._inst.exports.mem.buffer),this._values=[NaN,0,null,!0,!1,r,this],this._goRefCounts=Array(this._values.length).fill(1/0),this._ids=new Map([[0,1],[null,2],[!0,3],[!1,4],[r,5],[this,6]]),this._idPool=[],this.exited=!1;let t=4096,i=e=>{let r=t,i=n.encode(e+`\0`);return new Uint8Array(this.mem.buffer,t,i.length).set(i),(t+=i.length)%8!=0&&(t+=8-t%8),r},a=this.argv.length,o=[];this.argv.forEach(e=>{o.push(i(e))}),o.push(0),Object.keys(this.env).sort().forEach(e=>{o.push(i(`${e}=${this.env[e]}`))}),o.push(0);let s=t;if(o.forEach(e=>{this.mem.setUint32(t,e,!0),this.mem.setUint32(t+4,0,!0),t+=8}),t>=12288)throw Error(`total length of command line and environment variables exceeds limit`);this._inst.exports.run(a,s),this.exited&&this._resolveExitPromise(),yield this._exitPromise})}_resume(){if(this.exited)throw Error(`Go program has already exited`);this._inst.exports.resume(),this.exited&&this._resolveExitPromise()}_makeFuncWrapper(e){let t=this;return function(){let n={id:e,this:this,args:arguments};return t._pendingEvent=n,t._resume(),n.result}}}}return n=({data:i})=>{let a=new TextDecoder,o=r.fs,s=``;o.writeSync=(t,n)=>{if(t===1)e(n);else if(t===2){s+=a.decode(n);let e=s.split(`
`);e.length>1&&console.log(e.slice(0,-1).join(`
`)),s=e[e.length-1]}else throw Error(`Bad write`);return n.length};let c=[],l,u=0;n=({data:e})=>(e.length>0&&(c.push(e),l&&l()),d),o.read=(e,t,n,r,i,a)=>{if(e!==0||n!==0||r!==t.length||i!==null)throw Error(`Bad read`);if(c.length===0){l=()=>o.read(e,t,n,r,i,a);return}let s=c[0],d=Math.max(0,Math.min(r,s.length-u));t.set(s.subarray(u,u+d),n),(u+=d)===s.length&&(c.shift(),u=0),a(null,d)};let d=new r.Go;return d.argv=[``,`--service=0.28.2`],function(e,n){return t(this,null,function*(){if(e instanceof WebAssembly.Module)return WebAssembly.instantiate(e,n.importObject);let t=yield fetch(e);if(!t.ok)throw Error(`Failed to download ${JSON.stringify(e)}`);if(`instantiateStreaming`in WebAssembly&&/^application\/wasm($|;)/i.test(t.headers.get(`Content-Type`)||``))return(yield WebAssembly.instantiateStreaming(t,n.importObject)).instance;let r=yield t.arrayBuffer();return(yield WebAssembly.instantiate(r,n.importObject)).instance})}(i,d).then(t=>{e(null),d.run(t)},t=>{e(t)}),d},e=>n(e)})(e=>r.onmessage({data:e})),t;r={onmessage:null,postMessage:n=>setTimeout(()=>{try{t=e({data:n})}catch(e){i(e)}}),terminate(){if(t)for(let e of t._scheduledTimeouts.values())clearTimeout(e)}}}let o,p,h=new Promise((e,t)=>{o=e,p=t});r.onmessage=({data:e})=>{r.onmessage=({data:e})=>g(e),e?p(e):o()},r.postMessage(t||new URL(e,location.href).toString());let{readFromStdout:g,service:_}=function(e){let t={},n={didClose:!1,reason:``},r={},i=0,a=0,o=new Uint8Array(16384),c=0,p=e=>{let t=c+e.length;if(t>o.length){let e=new Uint8Array(t*2);e.set(o),o=e}o.set(e,c),c+=e.length;let n=0;for(;n+4<=c;){let e=m(o,n);if(n+4+e>c)break;n+=4,te(o.subarray(n,n+e)),n+=e}n>0&&(o.copyWithin(0,n,c),c-=n)},h=e=>{n.didClose=!0,e&&(n.reason=`: `+(e.message||e));let t=`The service was stopped`+n.reason;for(let e in r)r[e](t,null);r={}},g=(t,a,o)=>{if(n.didClose)return o(`The service is no longer running`+n.reason,null);let s=i++;r[s]=(e,n)=>{try{o(e,n)}finally{t&&t.unref()}},t&&t.ref(),e.writeToStdin(l({id:s,isRequest:!0,value:a}))},_=(t,r)=>{if(n.didClose)throw Error(`The service is no longer running`+n.reason);e.writeToStdin(l({id:t,isRequest:!1,value:r}))},v=!0,te=n=>{if(v){v=!1;let e=String.fromCharCode(...n);if(e!==`0.28.2`)throw Error(`Cannot start service: Host version "0.28.2" does not match binary version ${y(e)}`);return}let i=function(e){let t=()=>{switch(n.read8()){case 0:return null;case 1:return!!n.read8();case 2:return n.read32();case 3:return f(n.read());case 4:return n.read();case 5:{let e=n.read32(),r=[];for(let n=0;n<e;n++)r.push(t());return r}case 6:{let e=n.read32(),r={};for(let i=0;i<e;i++)r[f(n.read())]=t();return r}default:throw Error(`Invalid packet`)}},n=new u(e),r=n.read32(),i=!(r&1);r>>>=1;let a=t();if(n.ptr!==e.length)throw Error(`Invalid packet`);return{id:r,isRequest:i,value:a}}(n);if(i.isRequest)((n,r)=>s(null,null,function*(){try{if(r.command===`ping`){_(n,{});return}if(typeof r.key==`number`){let e=t[r.key];if(!e)return;let i=e[r.command];if(i){yield i(n,r);return}}throw Error(`Invalid command: `+r.command)}catch(t){let r=[B(t,e,null,void 0,``)];try{_(n,{errors:r})}catch{}}}))(i.id,i.value);else{let e=r[i.id];delete r[i.id],i.value.error?e(i.value.error,{}):e(null,i.value)}};return{readFromStdout:p,afterClose:h,service:{buildOrContext:({callName:n,refs:r,options:i,isTTY:o,defaultWD:s,callback:c})=>{let l=0,u=a++,p={},m={ref(){++l===1&&r&&r.ref()},unref(){--l===0&&(delete t[u],r&&r.unref())}};t[u]=p,m.ref(),function(e,t,n,r,i,a,o,s,c,l,u){let p=ue(),m=e===`context`,h=(e,t)=>{let r=[];try{I(r,s,{},c,ee)}catch{}let o=B(e,a,p,void 0,t);n(i,{command:`error`,flags:r,error:o},()=>{o.detail=p.load(o.detail),u(de(m?`Context failed`:`Build failed`,[o],[]),null)})},g;if(typeof s==`object`){let e=s.plugins;if(e!==void 0){if(!Array.isArray(e))return h(Error(`"plugins" must be an array`),``);g=e}}if(g&&g.length>0){if(a.isSync)return h(Error(`Cannot use plugins in synchronous API calls`),``);le(t,n,r,i,a,o,s,g,p).then(e=>{if(!e.ok)return h(e.error,e.pluginName);try{_(e.requestPlugins,e.runOnEndCallbacks,e.scheduleOnDisposeCallbacks)}catch(e){h(e,``)}},e=>h(e,``));return}try{_(null,(e,t)=>t([],[]),()=>{})}catch(e){h(e,``)}function _(h,g,_){let{entries:v,flags:y,write:b,stdinContents:te,stdinResolveDir:w,absWorkingDir:D,nodePaths:A,mangleCache:ie}=function(e,t,n,r,i){let a=[],o=[],s=Object.create(null),c=null,l=null;I(a,t,s,n,r),ce(a,t,s);let u=P(t,s,`sourcemap`,j),f=P(t,s,`bundle`,S),p=P(t,s,`splitting`,S),m=P(t,s,`preserveSymlinks`,S),h=P(t,s,`metafile`,S),g=P(t,s,`outfile`,C),_=P(t,s,`outdir`,C),v=P(t,s,`outbase`,C),y=P(t,s,`tsconfig`,C),ee=P(t,s,`resolveExtensions`,T),b=P(t,s,`nodePaths`,T),te=P(t,s,`mainFields`,T),w=P(t,s,`conditions`,T),Q=P(t,s,`external`,T),R=P(t,s,`packages`,C),ne=P(t,s,`alias`,k),D=P(t,s,`loader`,k),A=P(t,s,`outExtension`,k),ie=P(t,s,`publicPath`,C),ae=P(t,s,`entryNames`,C),M=P(t,s,`chunkNames`,C),N=P(t,s,`assetNames`,C),E=P(t,s,`inject`,T),le=P(t,s,`banner`,k),ue=P(t,s,`footer`,k),O=P(t,s,`entryPoints`,re),B=P(t,s,`absWorkingDir`,C),V=P(t,s,`stdin`,k),de=P(t,s,`write`,S)??i,fe=P(t,s,`allowOverwrite`,S),pe=P(t,s,`mangleCache`,k);if(s.plugins=!0,F(t,s,`in ${e}() call`),u&&a.push(`--sourcemap${u===!0?``:`=${u}`}`),f&&a.push(`--bundle`),fe&&a.push(`--allow-overwrite`),p&&a.push(`--splitting`),m&&a.push(`--preserve-symlinks`),h&&a.push(`--metafile`),g&&a.push(`--outfile=${g}`),_&&a.push(`--outdir=${_}`),v&&a.push(`--outbase=${v}`),y&&a.push(`--tsconfig=${y}`),R&&a.push(`--packages=${R}`),ee&&a.push(`--resolve-extensions=${x(ee,`resolve extension`)}`),ie&&a.push(`--public-path=${ie}`),ae&&a.push(`--entry-names=${ae}`),M&&a.push(`--chunk-names=${M}`),N&&a.push(`--asset-names=${N}`),te&&a.push(`--main-fields=${x(te,`main field`)}`),w&&a.push(`--conditions=${x(w,`condition`)}`),Q)for(let e of Q)a.push(`--external:${L(e,`external`)}`);if(ne)for(let e in ne){if(e.indexOf(`=`)>=0)throw Error(`Invalid package name in alias: ${e}`);a.push(`--alias:${e}=${L(ne[e],`alias`,e)}`)}if(le)for(let e in le){if(e.indexOf(`=`)>=0)throw Error(`Invalid banner file type: ${e}`);a.push(`--banner:${e}=${L(le[e],`banner`,e)}`)}if(ue)for(let e in ue){if(e.indexOf(`=`)>=0)throw Error(`Invalid footer file type: ${e}`);a.push(`--footer:${e}=${L(ue[e],`footer`,e)}`)}if(E)for(let e of E)a.push(`--inject:${L(e,`inject`)}`);if(D)for(let e in D){if(e.indexOf(`=`)>=0)throw Error(`Invalid loader extension: ${e}`);a.push(`--loader:${e}=${L(D[e],`loader`,e)}`)}if(A)for(let e in A){if(e.indexOf(`=`)>=0)throw Error(`Invalid out extension: ${e}`);a.push(`--out-extension:${e}=${L(A[e],`out extension`,e)}`)}if(O){if(Array.isArray(O))for(let e=0,t=O.length;e<t;e++){let t=O[e];if(typeof t==`object`&&t){let n=Object.create(null),r=P(t,n,`in`,C),i=P(t,n,`out`,C);if(F(t,n,`in entry point at index `+e),r===void 0)throw Error(`Missing property "in" for entry point at index `+e);if(i===void 0)throw Error(`Missing property "out" for entry point at index `+e);o.push([i,r])}else o.push([``,L(t,`entry point at index `+e)])}else for(let e in O)o.push([e,L(O[e],`entry point`,e)])}if(V){let e=Object.create(null),t=P(V,e,`contents`,oe),n=P(V,e,`resolveDir`,C),r=P(V,e,`sourcefile`,C),i=P(V,e,`loader`,C);F(V,e,`in "stdin" object`),r&&a.push(`--sourcefile=${r}`),i&&a.push(`--loader=${i}`),n&&(l=n),typeof t==`string`?c=d(t):t instanceof Uint8Array&&(c=t)}let H=[];if(b)for(let e of b)e+=``,H.push(e);return{entries:o,flags:a,write:de,stdinContents:c,stdinResolveDir:l,absWorkingDir:B,nodePaths:H,mangleCache:se(pe)}}(e,s,c,ee,a.hasFS);if(b&&!a.hasFS)throw Error(`The "write" option is unavailable in this environment`);let ae={command:`build`,key:t,entries:v,flags:y,write:b,stdinContents:te,stdinResolveDir:w,absWorkingDir:D||l,nodePaths:A,context:m};h&&(ae.plugins=h),ie&&(ae.mangleCache=ie);let N=(e,t)=>{let n={errors:fe(e.errors,p),warnings:fe(e.warnings,p),outputFiles:void 0,metafile:void 0,mangleCache:void 0},r=n.errors.slice(),i=n.warnings.slice();e.outputFiles&&(n.outputFiles=e.outputFiles.map(W)),e.metafile&&e.metafile.length&&(n.metafile=G(e.metafile)),e.mangleCache&&(n.mangleCache=e.mangleCache),e.writeToStdout!==void 0&&console.log(f(e.writeToStdout).replace(/\n$/,``)),g(n,(e,a)=>{if(r.length>0||e.length>0)return t(de(`Build failed`,r.concat(e),i.concat(a)),null,e,a);t(null,n,e,a)})},E,le;m&&(o[`on-end`]=(e,t)=>new Promise(n=>{N(t,(t,i,a,o)=>{let s={errors:a,warnings:o};le&&le(t,i),E=void 0,le=void 0,r(e,s),n()})})),n(i,ae,(e,s)=>{if(e)return u(Error(e),null);if(!m)return N(s,(e,t)=>(_(),u(e,t)));if(s.errors.length>0)return u(de(`Context failed`,s.errors,s.warnings),null);let c=!1;i.ref(),u(null,{rebuild:()=>E||=new Promise((e,r)=>{let a;le=(t,n)=>{a||=()=>t?r(t):e(n)};let o=()=>{n(i,{command:`rebuild`,key:t},(e,t)=>{e?r(Error(e)):a?a():o()})};o()}),watch:(e={})=>new Promise((r,o)=>{if(!a.hasFS)throw Error(`Cannot use the "watch" API in this environment`);let s={},c=P(e,s,`delay`,Q);F(e,s,`in watch() call`);let l={command:`watch`,key:t};c&&(l.delay=c),n(i,l,e=>{e?o(Error(e)):r(void 0)})}),serve:(e={})=>new Promise((s,c)=>{if(!a.hasFS)throw Error(`Cannot use the "serve" API in this environment`);let l={},u=P(e,l,`port`,R),d=P(e,l,`host`,C),f=P(e,l,`servedir`,C),p=P(e,l,`keyfile`,C),m=P(e,l,`certfile`,C),h=P(e,l,`fallback`,C),g=P(e,l,`cors`,k),_=P(e,l,`onRequest`,ne);F(e,l,`in serve() call`);let v={command:`serve`,key:t,onRequest:!!_};if(u!==void 0&&(v.port=u),d!==void 0&&(v.host=d),f!==void 0&&(v.servedir=f),p!==void 0&&(v.keyfile=p),m!==void 0&&(v.certfile=m),h!==void 0&&(v.fallback=h),g){let e={},t=P(g,e,`origin`,M);F(g,e,`on "cors" object`),Array.isArray(t)?v.corsOrigin=t:t!==void 0&&(v.corsOrigin=[t])}n(i,v,(e,t)=>{if(e)return c(Error(e));_&&(o[`serve-request`]=(e,t)=>{_(t.args),r(e,{})}),s(t)})}),cancel:()=>new Promise(e=>{if(c)return e();n(i,{command:`cancel`,key:t},()=>{e()})}),dispose:()=>new Promise(e=>{if(c)return e();c=!0,n(i,{command:`dispose`,key:t},()=>{e(),_(),i.unref()})})})})}}(n,u,g,_,m,e,p,i,o,s,(e,t)=>{try{c(e,t)}finally{m.unref()}})},transform:({callName:t,refs:n,input:r,options:i,isTTY:a,fs:o,callback:s})=>{let c=ue(),l=l=>{try{if(typeof r!=`string`&&!(r instanceof Uint8Array))throw Error(`The input to "transform" must be a string or a Uint8Array`);let{flags:e,mangleCache:u}=E(t,i,a,b),f={command:`transform`,flags:e,inputFS:l!==null,input:l===null?typeof r==`string`?d(r):r:d(l)};u&&(f.mangleCache=u),g(n,f,(e,t)=>{if(e)return s(Error(e),null);let n=fe(t.errors,c),r=fe(t.warnings,c),i=1,a=()=>{if(--i===0){let e={warnings:r,code:t.code,map:t.map,mangleCache:void 0,legalComments:void 0};`legalComments`in t&&(e.legalComments=t?.legalComments),t.mangleCache&&(e.mangleCache=t?.mangleCache),s(null,e)}};if(n.length>0)return s(de(`Transform failed`,n,r),null);t.codeFS&&(i++,o.readFile(t.code,(e,n)=>{e===null?(t.code=n,a()):s(e,null)})),t.mapFS&&(i++,o.readFile(t.map,(e,n)=>{e===null?(t.map=n,a()):s(e,null)})),a()})}catch(t){let r=[];try{I(r,i,{},a,b)}catch{}let o=B(t,e,c,void 0,``);g(n,{command:`error`,flags:r,error:o},()=>{o.detail=c.load(o.detail),s(de(`Transform failed`,[o],[]),null)})}};if((typeof r==`string`||r instanceof Uint8Array)&&r.length>1048576){let e=l;l=()=>o.writeFile(r,e)}l(null)},formatMessages:({callName:e,refs:t,messages:n,options:r,callback:i})=>{if(!r)throw Error(`Missing second argument in ${e}() call`);let a={},o=P(r,a,`kind`,C),s=P(r,a,`color`,S),c=P(r,a,`terminalWidth`,Q),l=P(r,a,`logStyle`,C);if(F(r,a,`in ${e}() call`),o===void 0)throw Error(`Missing "kind" in ${e}() call`);if(o!==`error`&&o!==`warning`)throw Error(`Expected "kind" to be "error" or "warning" in ${e}() call`);let u={command:`format-msgs`,messages:H(n,`messages`,null,``,c),isWarning:o===`warning`};s!==void 0&&(u.color=s),c!==void 0&&(u.terminalWidth=c),l!==void 0&&(u.logStyle=l),g(t,u,(e,t)=>{if(e)return i(Error(e),null);i(null,t.messages)})},analyzeMetafile:({callName:e,refs:t,metafile:n,options:r,callback:i})=>{r===void 0&&(r={});let a={},o=P(r,a,`color`,S),s=P(r,a,`verbose`,S);F(r,a,`in ${e}() call`);let c={command:`analyze-metafile`,metafile:n};o!==void 0&&(c.color=o),s!==void 0&&(c.verbose=s),g(t,c,(e,t)=>{if(e)return i(Error(e),null);i(null,t.result)})}}}}({writeToStdin(e){r.postMessage(e)},isSync:!1,hasFS:!1,esbuild:c});yield h,rt=()=>{r.terminate(),it=rt=z=void 0},it={build:e=>new Promise((t,n)=>{a.then(n),_.buildOrContext({callName:`build`,refs:null,options:e,isTTY:!1,defaultWD:`/`,callback:(e,r)=>e?n(e):t(r)})}),context:e=>new Promise((t,n)=>{a.then(n),_.buildOrContext({callName:`context`,refs:null,options:e,isTTY:!1,defaultWD:`/`,callback:(e,r)=>e?n(e):t(r)})}),transform:(e,t)=>new Promise((n,r)=>{a.then(r),_.transform({callName:`transform`,refs:null,input:e,options:t||{},isTTY:!1,fs:{readFile(e,t){t(Error(`Internal error`),null)},writeFile(e,t){t(null)}},callback:(e,t)=>e?r(e):n(t)})}),formatMessages:(e,t)=>new Promise((n,r)=>{a.then(r),_.formatMessages({callName:`formatMessages`,refs:null,messages:e,options:t,callback:(e,t)=>e?r(e):n(t)})}),analyzeMetafile:(e,t)=>new Promise((n,r)=>{a.then(r),_.analyzeMetafile({callName:`analyzeMetafile`,refs:null,metafile:typeof e==`string`?e:JSON.stringify(e),options:t,callback:(e,t)=>e?r(e):n(t)})})}}),st=c})(typeof t==`object`?t:{set exports(e){(typeof self<`u`?self:this).esbuild=e}})}))()),cy={key:0,class:`editor-loading lh-copy`},ly={key:1,class:`flex justify-end`},uy=[`disabled`],dy=K(et({__name:`Playground`,props:r({snippet:{}},{modelValue:{},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=C(e,`modelValue`),{isDark:n}=tt(),r=j(!0),i=e.snippet.split(`.`).pop(),a=i===`css`,o=i===`mts`,s=i===`html`;if(i!==`html`&&i!==`css`&&i!==`mts`)throw Error(`Playground: unsupported extension "${i}".`);let c=o?`typescript`:i,l=e.snippet.slice(0,-i.length-1),u=dv[i].original[l],d=0,p=!1;if(u===void 0)throw Error(`Playground: snippet "${e.snippet}" was not found.`);t.value=u;let m;async function h(e){let t=++d;try{await(m??=sy.initialize({wasmURL:it}));let n=await sy.transform(e,{loader:`ts`,target:`esnext`,format:`esm`});if(t!==d)return;let r=URL.createObjectURL(new Blob([n.code],{type:`text/javascript`}));try{let e=await import(r);if(t!==d)return;let n=Reflect.get(e,`default`);typeof n==`function`&&(dv.mts.live[l]=n)}finally{URL.revokeObjectURL(r)}}catch{}}return V(t,e=>{s?dv.html.live[l]=e??u:o&&p&&h(e??u)}),Y(()=>{o&&(p=!0,h(u))}),nt(()=>{p=!1,d++}),(e,i)=>{let o=k(`MonacoEditor`),s=k(`ClientOnly`);return Z(),F(W,null,[U(`div`,null,[r.value?(Z(),F(`div`,cy,[...i[3]||=[U(`span`,{class:`spinner`},null,-1),ge(` Initializing editor... `,-1)]])):B(``,!0),r.value?B(``,!0):(Z(),F(`div`,ly,[U(`button`,{disabled:t.value===b(u),class:`btn ma2`,onClick:i[0]||=e=>t.value=b(u)},` Reset `,8,uy)])),I(s,null,{default:w(()=>[I(o,{modelValue:t.value,"onUpdate:modelValue":i[1]||=e=>t.value=e,onMount:i[2]||=e=>r.value=!1,language:b(c),theme:b(n)?`vs-dark`:`vs`,height:`500px`},null,8,[`modelValue`,`language`,`theme`])]),_:1})]),a?(Z(),q(f(`style`),{key:0,textContent:t.value},null,8,[`textContent`])):B(``,!0)],64)}}}),[[`__scopeId`,`data-v-b500948d`]]),fy=Symbol(`addTab`),py=Symbol(`updateTab`),my=Symbol(`deleteTab`),hy=Symbol(`tabsProvider`);function gy(e,t){let n=E(e,t);if(typeof n>`u`)throw Error(`Could not resolve ${e.description}`);return n}var _y=[`data-tab-id`,`aria-hidden`],e2=et({__name:`Tab`,props:{panelClass:{default:`tabs-component-panel`},id:{default:void 0},name:null,prefix:{default:``},suffix:{default:``},isDisabled:{type:Boolean,default:!1},navItemClass:{default:void 0},navItemLinkClass:{default:void 0}},setup(e,{expose:t}){let n=e,r=j(!1),i=gy(hy),a=gy(fy),o=gy(py),s=gy(my),c=n.prefix+n.name+n.suffix,l=n.id?n.id:n.name.toLowerCase().replace(/ /g,`-`),u=l+`-pane`,d=J(()=>`#`+(n.isDisabled?``:l));return V(()=>i.activeTabHash,()=>{r.value=d.value===i.activeTabHash}),V(()=>Object.assign({},n),()=>{o(l,{name:n.name,header:n.prefix+n.name+n.suffix,isDisabled:n.isDisabled,hash:d.value,index:i.tabs.length,computedId:l,paneId:u,navItemClass:n.navItemClass,navItemLinkClass:n.navItemLinkClass})}),ue(()=>{a({name:n.name,header:c,isDisabled:n.isDisabled,hash:d.value,index:i.tabs.length,computedId:l,paneId:u,navItemClass:n.navItemClass,navItemLinkClass:n.navItemLinkClass})}),P(()=>{s(l)}),t({header:c,computedId:l,paneId:u,hash:d,isActive:r}),(t,n)=>m((Z(),F(`section`,{ref:`tab`,id:u,"data-tab-id":b(l),"aria-hidden":!r.value,class:G(e.panelClass),role:`tabpanel`,tabindex:`-1`},[X(t.$slots,`default`)],10,_y)),[[oe,r.value]])}}),t2=new class{get(e){let t=localStorage.getItem(e);if(t===null)return null;let n=JSON.parse(t);return n?new Date(n.expires)<new Date?(localStorage.removeItem(e),null):n.value:null}set(e,t,n){let r=new Date().getTime(),i=new Date(r+n*6e4);localStorage.setItem(e,JSON.stringify({value:t,expires:i}))}},n2=[`id`],r2=[`aria-controls`,`aria-selected`,`href`,`onClick`,`innerHTML`],i2=et({__name:`Tabs`,props:{id:{default:void 0},cacheLifetime:{default:5},options:{default:()=>({useUrlFragment:!0,defaultTabHash:void 0,storageKey:void 0})},wrapperClass:{default:`tabs-component`},panelsWrapperClass:{default:`tabs-component-panels`},navClass:{default:`tabs-component-tabs`},navItemClass:{default:`tabs-component-tab`},navItemDisabledClass:{default:`is-disabled`},navItemActiveClass:{default:`is-active`},navItemInactiveClass:{default:`is-inactive`},navItemLinkClass:{default:`tabs-component-tab-a`},navItemLinkActiveClass:{default:`is-active`},navItemLinkInactiveClass:{default:`is-inactive`},navItemLinkDisabledClass:{default:`is-disabled`}},emits:[`changed`,`clicked`],setup(e,{expose:t,emit:n}){let r=e,i=rt({activeTabHash:``,lastActiveTabHash:``,tabs:[]});D(hy,i),D(fy,e=>{i.tabs.push(e)}),D(py,(e,t)=>{let n=i.tabs.findIndex(t=>t.computedId===e);t.isActive=i.tabs[n].isActive,i.tabs[n]=t}),D(my,e=>{let t=i.tabs.findIndex(t=>t.computedId===e);i.tabs.splice(t,1)});let a=J(()=>{let e;return r.options.storageKey&&(e=r.options.storageKey),!e&&r.id&&(e=`vue-tabs-component.${r.id}.cache.${window.location.host}${window.location.pathname}`),e||=`vue-tabs-component.cache.${window.location.host}${window.location.pathname}`}),o=(e,t)=>{t&&!r.options.useUrlFragment&&t.preventDefault();let o=s(e);if(o){if(t&&o.isDisabled){t.preventDefault();return}if(i.lastActiveTabHash===o.hash){n(`clicked`,{tab:o});return}i.tabs.forEach(e=>{e.isActive=e.hash===o.hash}),n(`changed`,{tab:o}),i.lastActiveTabHash=i.activeTabHash=o.hash,!(r.cacheLifetime<=0)&&t2.set(a.value,o.hash,r.cacheLifetime)}},s=e=>i.tabs.find(t=>t.hash===e);return Y(()=>{if(i.tabs.length){if(window.addEventListener(`hashchange`,()=>o(window.location.hash)),s(window.location.hash)){o(window.location.hash);return}if(r.cacheLifetime>0){let e=t2.get(a.value);if(e!==null&&s(e)){o(e);return}}if(r.options.defaultTabHash&&s(`#`+r.options.defaultTabHash)){o(`#`+r.options.defaultTabHash);return}o(i.tabs[0].hash)}}),t({...ae(i),selectTab:o,findTab:s}),(t,n)=>(Z(),F(`div`,{class:G(e.wrapperClass),id:e.id},[X(t.$slots,`before-list`),U(`ul`,{role:`tablist`,class:G(e.navClass)},[X(t.$slots,`before-tabs`),(Z(!0),F(W,null,l(i.tabs,(t,n)=>(Z(),F(`li`,{key:n,class:G([t.navItemClass??e.navItemClass,t.isDisabled?e.navItemDisabledClass:``,t.isActive?e.navItemActiveClass:t.isDisabled?``:e.navItemInactiveClass]),role:`presentation`},[U(`a`,{role:`tab`,class:G([t.navItemLinkClass??e.navItemLinkClass,t.isDisabled?e.navItemLinkDisabledClass:``,t.isActive?e.navItemLinkActiveClass:t.isDisabled?``:e.navItemLinkInactiveClass]),"aria-controls":t.paneId,"aria-selected":t.isActive,href:t.hash,onClick:e=>o(t.hash,e),innerHTML:t.header,tabindex:`0`},null,10,r2)],2))),128)),X(t.$slots,`after-tabs`)],2),X(t.$slots,`after-list`),U(`div`,{class:G(e.panelsWrapperClass)},[X(t.$slots,`default`)],2)],10,n2))}}),a2={extends:pm,async enhanceApp({app:e}){if(e.component(`Tab`,e2),e.component(`Tabs`,(e,t)=>ce(i2,{navClass:`tabs-component-tabs vp-raw`,...t.attrs,...e},t.slots)),e.component(`MonacoEditor`,fe(()=>_e(()=>import(`./dist.Cype9Avr.js`),__vite__mapDeps([2,3,4,5,1])))),e.component(`Playground`,dy),e.component(`Browser`,oy),typeof window<`u`){let{setupMonacoEnvironment:e}=await _e(async()=>{let{setupMonacoEnvironment:e}=await import(`./vite.DmSNlKF0.js`);return{setupMonacoEnvironment:e}},[]),t=await _e(()=>import(`./vs.BZ3oYRXh.js`).then(e=>e.t),__vite__mapDeps([3,4,5,1]));e(),t.typescript.typescriptDefaults.addExtraLib(`
interface URLPatternInit {
  baseURL?: string;
  hash?: string;
  hostname?: string;
  password?: string;
  pathname?: string;
  port?: string;
  protocol?: string;
  search?: string;
  username?: string;
}

type URLPatternInput = string | URLPatternInit;

interface URLPatternOptions {
  ignoreCase?: boolean;
}

interface URLPatternComponentResult {
  groups: Record<string, string | undefined>;
  input: string;
}

interface URLPatternResult {
  hash: URLPatternComponentResult;
  hostname: URLPatternComponentResult;
  inputs: URLPatternInput[];
  password: URLPatternComponentResult;
  pathname: URLPatternComponentResult;
  port: URLPatternComponentResult;
  protocol: URLPatternComponentResult;
  search: URLPatternComponentResult;
  username: URLPatternComponentResult;
}

interface URLPattern {
  readonly hasRegExpGroups: boolean;
  readonly hash: string;
  readonly hostname: string;
  readonly password: string;
  readonly pathname: string;
  readonly port: string;
  readonly protocol: string;
  readonly search: string;
  readonly username: string;
  exec(input?: URLPatternInput, baseURL?: string | URL): URLPatternResult | null;
  test(input?: URLPatternInput, baseURL?: string | URL): boolean;
}

declare var URLPattern: {
  prototype: URLPattern;
  new(input: URLPatternInput, baseURL: string | URL, options?: URLPatternOptions): URLPattern;
  new(input?: URLPatternInput, options?: URLPatternOptions): URLPattern;
};
`,`file:///url-pattern.d.ts`)}}};export{_s as n,$ as r,a2 as t};