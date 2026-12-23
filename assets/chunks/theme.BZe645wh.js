const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/VPLocalSearchBox.BWYwSE0-.js","assets/chunks/framework.CgIEDOSr.js","assets/chunks/dist.G-Tii2Hs.js","assets/chunks/rolldown-runtime.BLXQ4ufn.js","assets/chunks/editor.api.CQZ7JNIj.js"])))=>i.map(i=>d[i]);
import{n as e,r as t,t as n}from"./rolldown-runtime.BLXQ4ufn.js";import{At as r,B as i,Bt as a,Ct as o,D as s,Dt as c,E as l,Et as u,F as d,Gt as f,H as p,Ht as m,Jt as h,K as g,Kt as _,L as v,Lt as y,Mt as b,Nt as x,Ot as ee,P as te,Pt as S,Q as C,R as w,Rt as T,S as E,St as D,Tt as O,Ut as ne,V as k,Vt as A,W as j,Wt as re,X as M,Z as ie,_t as N,b as ae,bt as P,ct as oe,dt as F,et as I,f as L,ft as se,g as R,gt as z,h as ce,ht as le,it as B,jt as ue,k as V,kt as H,lt as de,mt as fe,n as U,nt as W,ot as G,p as pe,pt as K,qt as q,rt as J,st as Y,t as me,tt as X,u as Z,ut as he,vt as ge,w as _e,wt as Q,xt as et,yt as tt,z as nt,zt as rt}from"./framework.CgIEDOSr.js";import{t as it}from"./assets.DrYx0FQW.js";var $=ae;function at(e){return e.startsWith(`/`)?e:`/${e}`}function ot(e,t,n){return n===void 0?!!e&&nt(e)||t===`_blank`:n}function st(e){let{pathname:t,search:n,hash:r,protocol:i}=new URL(e,`http://a.com`);if(nt(e)||e.startsWith(`#`)||!i.startsWith(`http`)||!j(t))return e;let{site:a}=$(),o=t.endsWith(`/`)||t.endsWith(`.html`)?e:e.replace(/(?:(^\.+)\/)?.*$/,`$1${t.replace(/(\.md)?$/,a.value.cleanUrls?``:`.html`)}${n}${r}`);if(k(a.value.base)&&!a.value.cleanUrls){let e=o.replace(/[?#].*$/,``);e.endsWith(`/`)&&(o=e+`index.html`+o.slice(e.length))}return R(o)}function ct(e,t){let n=new Set;return e.filter(e=>{let r=t(e);return!n.has(r)&&n.add(r)})}function lt(e,t){if(Array.isArray(e))return pt(e);if(e==null)return[];t=at(t);let n=Object.keys(e).sort((e,t)=>t.split(`/`).length-e.split(`/`).length).find(e=>t.startsWith(at(e))),r=n?e[n]??[]:[];return Array.isArray(r)?pt(r):pt(r.items,r.base)}function ut(e){let t=[],n=0;for(let r of e){if(r.items){n=t.push(r);continue}let e=t[n];e||(e={items:[]},t.push(e)),e.items?.push(r)}return t}function dt(e){let t=[];function n(e){for(let r of e)r.text&&r.link&&t.push({text:r.text,link:r.link,docFooterText:r.docFooterText,rel:r.rel,target:r.target}),r.items&&n(r.items)}return n(e),t}function ft(e,t,n,r=!1){return Array.isArray(n)?n.some(n=>ft(e,t,n,r)):n.link&&w(e,t,n.link,!1,r)?!0:n.items?ft(e,t,n.items,r):!1}function pt(e,t){return[...e].map(e=>{let n={...e},r=n.base||t;return r&&n.link&&!nt(n.link)&&(n.link=r+n.link.replace(/^\//,r.endsWith(`/`)?``:`/`)),n.items&&=pt(n.items,r),n})}var mt=/\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/,ht=[];function gt(e){return typeof e.outline==`object`&&!Array.isArray(e.outline)&&e.outline.label||`On this page`}function _t(e){let t=``;for(let n of e.childNodes)if(n.nodeType===1){if(mt.test(n.className))continue;t+=n.textContent}else n.nodeType===3&&(t+=n.textContent);return t.trim()}function en(e,t){if(t===!1)return[];let n=(typeof t==`object`&&!Array.isArray(t)?t.level:t)||2,[r,i]=typeof n==`number`?[n,n]:n===`deep`?[2,6]:n;return rn(e,r,i)}function tn(e,t){let n=l(`(min-width: 80rem)`),r=function(e,t){let n,r=!1;return()=>{n&&clearTimeout(n),r?n=window.setTimeout(e,t):(e(),(r=!0)&&window.setTimeout(()=>r=!1,t))}}(s,100),i=null,a=!1;N(()=>{requestAnimationFrame(s),window.addEventListener(`scroll`,r),e.value?.addEventListener(`click`,o)}),tt(()=>{c(location.hash)}),ge(()=>{window.removeEventListener(`scroll`,r)});function o(e){if(!n.value)return;let t=e.target instanceof Element?e.target.closest(`a`)?.hash:null;t&&(a=!0,c(t))}function s(){if(!n.value)return;if(a){a=!1;return}let e=window.scrollY,t=window.innerHeight,r=document.body.offsetHeight,i=e+t-r>=0,o=ht.map(({element:e,link:t})=>({link:t,top:nn(e),scrollMarginTop:Number.parseFloat(getComputedStyle(e).scrollMarginTop)||0})).filter(({top:e})=>!Number.isNaN(e)).sort((e,t)=>e.top-t.top);if(!o.length||e<1){c(null);return}if(i){c(o.at(-1)?.link??null);return}let s=null;for(let{link:t,top:n,scrollMarginTop:r}of o){if(n>e+r+4)break;s=t}c(s)}function c(n){let r=n==null?null:e.value?.querySelector(`a[href$="${decodeURIComponent(n)}"]`)??null;r!==i&&(i?.classList.remove(`active`),i=r,r?(r.classList.add(`active`),t.value&&(t.value.style.top=r.offsetTop+(r.offsetParent?.offsetTop??0)+(r.offsetHeight-t.value.offsetHeight)/2+`px`,t.value.style.opacity=`1`),r.scrollIntoView({block:`nearest`,behavior:`smooth`})):t.value&&(t.value.style.top=``,t.value.style.opacity=`0`))}}function nn(e){let t=0;for(;e!==document.body;){if(e===null)return NaN;t+=e.offsetTop,e=e.offsetParent}return t}function rn(e,t,n){ht.length=0;let r=[],i=[];return e.forEach(e=>{let a={...e,children:[]},o=i[i.length-1];for(;o&&o.level>=a.level;)i.pop(),o=i[i.length-1];a.element.classList.contains(`ignore-header`)||o&&`shouldIgnore`in o?i.push({level:a.level,shouldIgnore:!0}):a.level>n||a.level<t||(ht.push({element:a.element,link:a.link}),o?o.children.push(a):r.push(a),i.push(a))}),r}var an=a(!1);function on(e){let t;ue(()=>{t=an.value?document.activeElement:void 0}),N(()=>{window.addEventListener(`keyup`,n)}),ge(()=>{window.removeEventListener(`keyup`,n)});function n(n){n.key===`Escape`&&an.value&&(e(),t?.focus())}}function sn(){function e(){an.value=!0}function t(){an.value=!1}return{isOpen:an,open:e,close:t,toggle:function(){an.value?t():e()}}}function cn(e){let t=Z(),n=a(!1),i=I(()=>e.value.collapsed!=null),o=I(()=>!!e.value.link),s=a(!1),c=a(!1);function l(r=!1){e.value.link?s.value=w(t.data.relativePath,t.hash,e.value.link,!1,r):s.value=!1,s.value?(c.value=!0,fe(()=>n.value=!1)):e.value.items?(c.value=ft(t.data.relativePath,t.hash,e.value.items,r),c.value&&fe(()=>n.value=!1)):c.value=!1}l(!0),r([e,t],()=>l()),N(()=>l());let u=I(()=>e.value.link?w(t.data.relativePath,t.hash,e.value.link):!1),d=I(()=>!!(e.value.items&&e.value.items.length));return ue(()=>{n.value=!!(i.value&&e.value.collapsed)}),{collapsed:n,collapsible:i,isLink:o,isActiveLink:s,isCurrentLink:u,hasActiveLink:c,hasChildren:d,toggle:function(){i.value&&(n.value=!n.value)}}}var ln=m([]),un=m([]),dn=l(`(min-width: 60rem)`);function fn(){let{frontmatter:e,theme:t}=$(),n=I(()=>!!(e.value.isHome??e.value.layout===`home`)),r=I(()=>e.value.sidebar!==!1&&un.value.length>0&&!n.value),i=I(()=>r.value&&dn.value),a=I(()=>r.value?ut(un.value):[]),o=I(()=>n.value?!1:e.value.aside==null?t.value.aside!==!1:!!e.value.aside),s=I(()=>o.value?e.value.aside==null?t.value.aside===`left`:e.value.aside===`left`:!1),c=I(()=>ln.value.length>0);return{isHome:n,sidebar:A(un),sidebarGroups:a,hasSidebar:r,isSidebarEnabled:i,hasAside:o,leftAside:s,headers:A(ln),hasLocalNav:c}}function pn({closeSidebar:e}){let{theme:t,page:n,frontmatter:i}=$();r(()=>[n.value.relativePath,t.value.sidebar],([e,t])=>{let n=t?lt(t,e):[];JSON.stringify(n)!==JSON.stringify(un.value)&&(un.value=n)},{immediate:!0,deep:!0,flush:`sync`}),pe(()=>{ln.value=function(e){return en([...document.querySelectorAll(`.VPDoc h1, .VPDoc h2, .VPDoc h3, .VPDoc h4, .VPDoc h5, .VPDoc h6`)].filter(e=>e.id&&e.hasChildNodes()).map(e=>{let t=Number(e.tagName[1]);return{element:e,title:_t(e),link:`#`+e.id,level:t}}),e)}(i.value.outline??t.value.outline)});let a=Z();r(()=>a.path,e),r(dn,e),on(e)}var mn=Symbol(`layout-info`),hn={__name:`VPBadge`,props:{text:{type:String,required:!1},type:{type:String,required:!1,default:`tip`}},setup(e){return(t,n)=>(P(),B(`span`,{class:_([`VPBadge`,e.type]),dir:`auto`},[o(t.$slots,`default`,{},()=>[G(h(e.text),1)])],2))}},gn={key:0,class:`VPBackdrop`},_n=U({__name:`VPBackdrop`,props:{show:{type:Boolean,required:!0}},setup(e){return(t,n)=>(P(),W(g,{name:`fade`},{default:x(()=>[e.show?(P(),B(`div`,gn)):J(``,!0)]),_:1}))}},[[`__scopeId`,`data-v-cbc1b13d`]]);function er({linkToCorrespondingPage:e=!1}={}){let t=$(),n=Z(),{site:r,localeIndex:i}=t,a=I(()=>({label:r.value.locales[i.value]?.label,link:r.value.locales[i.value]?.link||(i.value===`root`?`/`:`/${i.value}/`)}));return{currentLang:a,localeLinks:I(()=>Object.entries(r.value.locales).flatMap(([r,i])=>a.value.label===i.label?[]:{text:i.label,link:tr(t,n,{targetLocale:r,targetLocaleLink:i.link||(r===`root`?`/`:`/${r}/`),currentLocaleLink:a.value.link,linkToCorrespondingPage:e}),lang:i.lang,dir:i.dir}))}}function tr(e,t,{targetLocale:n,targetLocaleLink:r,currentLocaleLink:i,linkToCorrespondingPage:a}){let{site:o,theme:s}=e,c=s.value.i18nRouting;return a&&typeof c==`function`?c(e,t,n):function(e,t,n,r){return t?e.replace(/\/$/,``)+at(n.replace(/(^|\/)index\.md$/,`$1`).replace(/\.md$/,r?`.html`:``)):e}(r,c!==!1&&a,t.data.relativePath.slice(i.length-1),!o.value.cleanUrls)+t.query+t.hash}var nr={class:`NotFound`},rr={class:`code`},ir={class:`title`},ar={class:`quote`},or={class:`action`},sr=[`href`,`aria-label`],cr=U({__name:`NotFound`,setup(e){let{theme:t}=$(),{currentLang:n}=er();return(e,r)=>(P(),B(`div`,nr,[X(`p`,rr,h(f(t).notFound?.code??`404`),1),X(`h1`,ir,[X(`bdi`,null,h(f(t).notFound?.title??`PAGE NOT FOUND`),1)]),r[0]||=X(`div`,{class:`divider`},null,-1),X(`blockquote`,ar,[X(`bdi`,null,h(f(t).notFound?.quote??`But if you don't change your direction, and if you keep looking, you may end up where you are heading.`),1)]),X(`div`,or,[X(`a`,{class:`link`,href:f(R)(f(t).notFound?.link??f(n).link),"aria-label":f(t).notFound?.linkLabel??`go to home`},[X(`bdi`,null,h(f(t).notFound?.linkText??`Take me home`),1)],8,sr)])]))}},[[`__scopeId`,`data-v-aaca58ce`]]),lr={class:`VPDocAsideCarbonAds`},ur={__name:`VPDocAsideCarbonAds`,props:{carbonAds:{type:Object,required:!0}},setup(e){let t=()=>null;return(n,r)=>(P(),B(`div`,lr,[Y(f(t),{"carbon-ads":e.carbonAds},null,8,[`carbon-ads`])]))}},dr=[`href`,`title`],fr=U({__name:`VPDocOutlineItem`,props:{headers:{type:Array,required:!0},root:{type:Boolean,required:!1}},setup(e){return(t,n)=>{let r=Q(`VPDocOutlineItem`,!0);return P(),B(`ul`,{class:_([`VPDocOutlineItem`,e.root?`root`:`nested`])},[(P(!0),B(C,null,D(e.headers,({children:e,link:t,title:n})=>(P(),B(`li`,null,[X(`a`,{class:`outline-link`,href:t,title:n},[X(`bdi`,null,h(n),1)],8,dr),e?.length?(P(),W(r,{key:0,headers:e},null,8,[`headers`])):J(``,!0)]))),256))],2)}}},[[`__scopeId`,`data-v-e0e8121f`]]),pr={class:`content`},mr={"aria-level":`2`,class:`outline-title`,id:`doc-outline-aria-label`,role:`heading`},hr=U({__name:`VPDocAsideOutline`,setup(e){let{theme:t}=$(),n=H(`container`),r=H(`marker`),{headers:i,hasLocalNav:a}=fn();return tn(n,r),(e,o)=>(P(),B(`nav`,{"aria-labelledby":`doc-outline-aria-label`,class:_([`VPDocAsideOutline`,{"has-outline":f(a)}]),ref_key:`container`,ref:n},[X(`div`,pr,[X(`div`,{class:`outline-marker`,ref_key:`marker`,ref:r},null,512),X(`div`,mr,h(f(gt)(f(t))),1),Y(fr,{headers:f(i),root:!0},null,8,[`headers`])])],2))}},[[`__scopeId`,`data-v-a66a529d`]]),gr={class:`VPDocAside`},_r=U({__name:`VPDocAside`,setup(e){let{theme:t}=$();return(e,n)=>(P(),B(`div`,gr,[o(e.$slots,`aside-top`,{},void 0,!0),o(e.$slots,`aside-outline-before`,{},void 0,!0),Y(hr),o(e.$slots,`aside-outline-after`,{},void 0,!0),n[0]||=X(`div`,{class:`spacer`},null,-1),o(e.$slots,`aside-ads-before`,{},void 0,!0),f(t).carbonAds?(P(),W(ur,{key:0,"carbon-ads":f(t).carbonAds},null,8,[`carbon-ads`])):J(``,!0),o(e.$slots,`aside-ads-after`,{},void 0,!0),o(e.$slots,`aside-bottom`,{},void 0,!0)]))}},[[`__scopeId`,`data-v-117643ad`]]);function ei(){let{theme:e,page:t}=$();return I(()=>{let{text:n=`Edit this page`,pattern:r=``}=e.value.editLink||{},i;return i=typeof r==`function`?r(t.value):r.replace(/:path/g,t.value.filePath),{url:i,text:n}})}function ti(){let{theme:e,page:t,frontmatter:n}=$();return I(()=>{let r=ct(dt(lt(e.value.sidebar,t.value.relativePath)),e=>p(e.link)),i=r.findIndex(e=>w(t.value.relativePath,``,e.link,!1,!0)),a=e.value.docFooter?.prev===!1&&!n.value.prev||n.value.prev===!1,o=e.value.docFooter?.next===!1&&!n.value.next||n.value.next===!1;return{prev:a?void 0:{text:(typeof n.value.prev==`string`?n.value.prev:typeof n.value.prev==`object`?n.value.prev.text:void 0)??r[i-1]?.docFooterText??r[i-1]?.text,link:(typeof n.value.prev==`object`?n.value.prev.link:void 0)??r[i-1]?.link,target:(typeof n.value.prev==`object`?n.value.prev.target:void 0)??r[i-1]?.target,rel:(typeof n.value.prev==`object`?n.value.prev.rel:void 0)??r[i-1]?.rel},next:o?void 0:{text:(typeof n.value.next==`string`?n.value.next:typeof n.value.next==`object`?n.value.next.text:void 0)??r[i+1]?.docFooterText??r[i+1]?.text,link:(typeof n.value.next==`object`?n.value.next.link:void 0)??r[i+1]?.link,target:(typeof n.value.next==`object`?n.value.next.target:void 0)??r[i+1]?.target,rel:(typeof n.value.next==`object`?n.value.next.rel:void 0)??r[i+1]?.rel}}})}var ni={class:`VPLastUpdated`},ri=[`datetime`],ii=U({__name:`VPDocFooterLastUpdated`,setup(e){let{theme:t,page:n,lang:r}=$(),{language:i}=s(),a=H(`timeRef`),o=I(()=>new Date(n.value.lastUpdated)),c=I(()=>o.value.toISOString()),l=m(``);return N(()=>{ue(()=>{let e=t.value.lastUpdated?.formatOptions?.forceLocale?r.value:i.value;l.value=new Intl.DateTimeFormat(e,t.value.lastUpdated?.formatOptions??{dateStyle:`medium`,timeStyle:`medium`}).format(o.value),e&&r.value!==e?a.value?.setAttribute(`lang`,e):a.value?.removeAttribute(`lang`)})}),(e,n)=>(P(),B(`p`,ni,[X(`bdi`,null,h(f(t).lastUpdated?.text||`Last updated`)+`:`,1),X(`time`,{ref_key:`timeRef`,ref:a,dir:`auto`,datetime:c.value},h(l.value),9,ri)]))}},[[`__scopeId`,`data-v-6043a0aa`]]),ai=U({__name:`VPLink`,props:{tag:{type:String,required:!1},href:{type:String,required:!1},noIcon:{type:Boolean,required:!1},external:{type:Boolean,required:!1,default:void 0},target:{type:String,required:!1},rel:{type:String,required:!1}},setup(e){let t=e,n=I(()=>t.tag??(t.href?`a`:`span`)),r=I(()=>ot(t.href,t.target,t.external));return(t,i)=>(P(),W(O(n.value),{class:_([`VPLink`,{link:e.href,"vp-external-link-icon":r.value,"no-icon":e.noIcon}]),href:e.href?f(st)(e.href):void 0,target:e.target??(r.value?`_blank`:void 0),rel:e.rel??(r.value?`noreferrer`:void 0)},{default:x(()=>[o(t.$slots,`default`,{},void 0,!0)]),_:3},8,[`class`,`href`,`target`,`rel`]))}},[[`__scopeId`,`data-v-e389e67b`]]),oi={key:0,class:`VPDocFooter`},si={key:0,class:`edit-info`},ci={key:0,class:`edit-link`},li={key:1,class:`last-updated`},ui={key:1,class:`prev-next`,"aria-labelledby":`doc-footer-aria-label`},di={class:`pager`},fi=[`innerHTML`],pi={class:`title`},mi=[`innerHTML`],hi={class:`pager`},gi=[`innerHTML`],_i={class:`title`},ea=[`innerHTML`],ta=U({__name:`VPDocFooter`,setup(e){let{theme:t,page:n,frontmatter:r}=$(),i=ei(),a=ti(),s=I(()=>t.value.editLink&&r.value.editLink!==!1),c=I(()=>n.value.lastUpdated),l=I(()=>s.value||c.value||a.value.prev||a.value.next);return(e,n)=>l.value?(P(),B(`footer`,oi,[o(e.$slots,`doc-footer-before`,{},void 0,!0),s.value||c.value?(P(),B(`div`,si,[s.value?(P(),B(`div`,ci,[Y(ai,{class:`edit-link-button`,href:f(i).url,"no-icon":!0},{default:x(()=>[n[0]||=X(`span`,{class:`vpi-square-pen edit-link-icon`},null,-1),G(` `+h(f(i).text),1)]),_:1},8,[`href`])])):J(``,!0),c.value?(P(),B(`div`,li,[Y(ii)])):J(``,!0)])):J(``,!0),f(a).prev?.link||f(a).next?.link?(P(),B(`nav`,ui,[n[1]||=X(`span`,{class:`visually-hidden`,id:`doc-footer-aria-label`},`Pager`,-1),X(`div`,di,[f(a).prev?.link?(P(),W(ai,{key:0,class:`pager-link prev`,href:f(a).prev.link,target:f(a).prev.target,rel:f(a).prev.rel},{default:x(()=>[X(`span`,{class:`desc`,innerHTML:f(t).docFooter?.prev||`Previous page`},null,8,fi),X(`span`,pi,[X(`bdi`,{innerHTML:f(a).prev.text},null,8,mi)])]),_:1},8,[`href`,`target`,`rel`])):J(``,!0)]),X(`div`,hi,[f(a).next?.link?(P(),W(ai,{key:0,class:`pager-link next`,href:f(a).next.link,target:f(a).next.target,rel:f(a).next.rel},{default:x(()=>[X(`span`,{class:`desc`,innerHTML:f(t).docFooter?.next||`Next page`},null,8,gi),X(`span`,_i,[X(`bdi`,{innerHTML:f(a).next.text},null,8,ea)])]),_:1},8,[`href`,`target`,`rel`])):J(``,!0)])])):J(``,!0)])):J(``,!0)}},[[`__scopeId`,`data-v-d4be643d`]]),na={class:`container`},ra={class:`aside-container`},ia={class:`aside-content`},aa={class:`content`},oa={class:`content-container`},sa={class:`main`},ca=U({__name:`VPDoc`,setup(e){let{theme:t,site:n}=$(),r=Z(),{hasSidebar:i,hasAside:a,leftAside:s}=fn(),c=I(()=>(k(n.value.base)?`/`+r.path.slice(ce().length):r.path).replace(/[./]+/g,`_`).replace(/_html$/,``));return(e,n)=>{let r=Q(`Content`);return P(),B(`div`,{class:_([`VPDoc`,{"has-sidebar":f(i),"has-aside":f(a)}])},[o(e.$slots,`doc-top`,{},void 0,!0),X(`div`,na,[f(a)?(P(),B(`div`,{key:0,class:_([`aside`,{"left-aside":f(s)}])},[n[0]||=X(`div`,{class:`aside-curtain`},null,-1),X(`div`,ra,[X(`div`,ia,[Y(_r,null,{"aside-top":x(()=>[o(e.$slots,`aside-top`,{},void 0,!0)]),"aside-bottom":x(()=>[o(e.$slots,`aside-bottom`,{},void 0,!0)]),"aside-outline-before":x(()=>[o(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":x(()=>[o(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":x(()=>[o(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":x(()=>[o(e.$slots,`aside-ads-after`,{},void 0,!0)]),_:3})])])],2)):J(``,!0),X(`div`,aa,[X(`div`,oa,[o(e.$slots,`doc-before`,{},void 0,!0),X(`main`,sa,[Y(r,{class:_([`vp-doc`,[c.value,f(t).externalLinkIcon&&`external-link-icon-enabled`]])},null,8,[`class`])]),Y(ta,null,{"doc-footer-before":x(()=>[o(e.$slots,`doc-footer-before`,{},void 0,!0)]),_:3}),o(e.$slots,`doc-after`,{},void 0,!0)])])]),o(e.$slots,`doc-bottom`,{},void 0,!0)],2)}}},[[`__scopeId`,`data-v-7c5b4cbc`]]),la={},ua={class:`VPHomeContent vp-doc container`},da=U(la,[[`render`,function(e,t){return P(),B(`div`,ua,[o(e.$slots,`default`,{},void 0,!0)])}],[`__scopeId`,`data-v-352af9d5`]]),fa=[`src`,`alt`],pa=U(Object.assign({inheritAttrs:!1},{__name:`VPImage`,props:{image:{type:[String,Object],required:!0},alt:{type:String,required:!1}},setup(e){return(t,n)=>{let r=Q(`VPImage`,!0);return e.image?(P(),B(C,{key:0},[typeof e.image==`string`||`src`in e.image?(P(),B(`img`,K({key:0,class:`VPImage`},typeof e.image==`string`?t.$attrs:{...e.image,...t.$attrs},{src:f(R)(typeof e.image==`string`?e.image:e.image.src),alt:e.alt??(typeof e.image==`string`?``:e.image.alt||``)}),null,16,fa)):(P(),B(C,{key:1},[Y(r,K({class:`dark`,image:e.image.dark,alt:e.alt??e.image.alt},t.$attrs),null,16,[`image`,`alt`]),Y(r,K({class:`light`,image:e.image.light,alt:e.alt??e.image.alt},t.$attrs),null,16,[`image`,`alt`])],64))],64)):J(``,!0)}}}),[[`__scopeId`,`data-v-ee2305b6`]]),ma={class:`box`},ha={key:0,class:`icon`},ga=[`innerHTML`],_a={class:`title`},eo=[`innerHTML`],to={key:3,class:`details`},no=[`innerHTML`],ro={key:4,class:`details`},io=[`innerHTML`],ao={key:5,class:`link-text`},oo={class:`link-text-value`},so=U({__name:`VPFeature`,props:{icon:{type:[String,Object],required:!1},title:{type:String,required:!0},details:{type:String,required:!1},link:{type:String,required:!1},linkText:{type:String,required:!1},rel:{type:String,required:!1},target:{type:String,required:!1}},setup(e){return(t,n)=>(P(),W(ai,{class:`VPFeature`,href:e.link,rel:e.rel,target:e.target,"no-icon":!0,tag:e.link?`a`:`div`},{default:x(()=>[X(`article`,ma,[typeof e.icon==`object`&&e.icon.wrap?(P(),B(`div`,ha,[Y(pa,{image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,[`image`,`alt`,`height`,`width`])])):typeof e.icon==`object`?(P(),W(pa,{key:1,image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,[`image`,`alt`,`height`,`width`])):e.icon?(P(),B(`div`,{key:2,class:`icon`,innerHTML:e.icon},null,8,ga)):J(``,!0),X(`h2`,_a,[X(`bdi`,{innerHTML:e.title},null,8,eo)]),Array.isArray(e.details)?(P(),B(`ul`,to,[(P(!0),B(C,null,D(e.details,e=>(P(),B(`li`,{key:e},[X(`bdi`,{innerHTML:e},null,8,no)]))),128))])):e.details?(P(),B(`p`,ro,[X(`bdi`,{innerHTML:e.details},null,8,io)])):J(``,!0),e.linkText?(P(),B(`div`,ao,[X(`p`,oo,[X(`bdi`,null,h(e.linkText),1),n[0]||=G(` `,-1),n[1]||=X(`span`,{class:`vpi-arrow-right link-text-icon`},null,-1)])])):J(``,!0)])]),_:1},8,[`href`,`rel`,`target`,`tag`]))}},[[`__scopeId`,`data-v-d3488d93`]]),co={key:0,class:`VPFeatures`},lo={class:`container`},uo={class:`items`},fo=U({__name:`VPFeatures`,props:{features:{type:Array,required:!0}},setup(e){let t=e,n=I(()=>{let e=t.features.length;if(e){if(e===2)return`grid-2`;if(e===3)return`grid-3`;if(e%3==0)return`grid-6`;if(e>3)return`grid-4`}});return(t,r)=>e.features?(P(),B(`div`,co,[X(`div`,lo,[X(`ul`,uo,[(P(!0),B(C,null,D(e.features,e=>(P(),B(`li`,{key:e.title,class:_([`item`,[n.value]])},[Y(so,{icon:e.icon,title:e.title,details:e.details,link:e.link,"link-text":e.linkText,rel:e.rel,target:e.target},null,8,[`icon`,`title`,`details`,`link`,`link-text`,`rel`,`target`])],2))),128))])])])):J(``,!0)}},[[`__scopeId`,`data-v-aff0b625`]]),po={__name:`VPHomeFeatures`,setup(e){let{frontmatter:t}=$();return(e,n)=>f(t).features?(P(),W(fo,{key:0,class:`VPHomeFeatures`,features:f(t).features},null,8,[`features`])):J(``,!0)}},mo=U({__name:`VPButton`,props:{tag:{type:String,required:!1},size:{type:String,required:!1,default:`medium`},theme:{type:String,required:!1,default:`brand`},text:{type:String,required:!1},href:{type:String,required:!1},target:{type:String,required:!1},rel:{type:String,required:!1}},setup(e){let t=e,n=I(()=>t.href&&d.test(t.href)),r=I(()=>t.tag||(t.href?`a`:`button`));return(i,a)=>(P(),W(O(r.value),{class:_([`VPButton no-icon`,[e.size,e.theme]]),href:e.href?f(st)(e.href):void 0,target:t.target??(n.value?`_blank`:void 0),rel:t.rel??(n.value?`noreferrer`:void 0)},{default:x(()=>[o(i.$slots,`default`,{},()=>[G(h(e.text),1)],!0)]),_:3},8,[`class`,`href`,`target`,`rel`]))}},[[`__scopeId`,`data-v-b26d7e87`]]),ho={class:`container`},go={class:`main`},_o={class:`heading`},es=[`innerHTML`],ts=[`innerHTML`],ns={key:0,class:`tagline`},rs=[`innerHTML`],is={key:0,class:`actions`},as={key:0,class:`image`},os={class:`image-container`},ss=U({__name:`VPHero`,props:{name:{type:String,required:!1},text:{type:String,required:!1},tagline:{type:String,required:!1},image:{type:[String,Object],required:!1},actions:{type:Array,required:!1}},setup(e){let{heroImageSlotExists:t}=F(mn,{heroImageSlotExists:I(()=>!1)});return(n,r)=>(P(),B(`div`,{class:_([`VPHero`,{"has-image":e.image||f(t)}])},[X(`div`,ho,[X(`div`,go,[o(n.$slots,`home-hero-info-before`,{},void 0,!0),o(n.$slots,`home-hero-info`,{},()=>[X(`h1`,_o,[e.name?(P(),B(`span`,{key:0,dir:`auto`,innerHTML:e.name,class:`name clip`},null,8,es)):J(``,!0),e.text?(P(),B(`span`,{key:1,dir:`auto`,innerHTML:e.text,class:`text`},null,8,ts)):J(``,!0)]),e.tagline?(P(),B(`p`,ns,[X(`bdi`,{innerHTML:e.tagline},null,8,rs)])):J(``,!0)],!0),o(n.$slots,`home-hero-info-after`,{},void 0,!0),e.actions?(P(),B(`div`,is,[o(n.$slots,`home-hero-actions-before-actions`,{},void 0,!0),(P(!0),B(C,null,D(e.actions,e=>(P(),B(`div`,{key:e.link,class:`action`},[Y(mo,{tag:`a`,size:`medium`,theme:e.theme,text:e.text,href:e.link,target:e.target,rel:e.rel},null,8,[`theme`,`text`,`href`,`target`,`rel`])]))),128))])):J(``,!0),o(n.$slots,`home-hero-actions-after`,{},void 0,!0)]),e.image||f(t)?(P(),B(`div`,as,[X(`div`,os,[r[0]||=X(`div`,{class:`image-bg`},null,-1),o(n.$slots,`home-hero-image`,{},()=>[e.image?(P(),W(pa,{key:0,class:`image-src`,image:e.image},null,8,[`image`])):J(``,!0)],!0)])])):J(``,!0)])],2))}},[[`__scopeId`,`data-v-a8344c8a`]]),cs={__name:`VPHomeHero`,setup(e){let{frontmatter:t}=$();return(e,n)=>f(t).hero?(P(),W(ss,{key:0,class:`VPHomeHero`,name:f(t).hero.name,text:f(t).hero.text,tagline:f(t).hero.tagline,image:f(t).hero.image,actions:f(t).hero.actions},{"home-hero-info-before":x(()=>[o(e.$slots,`home-hero-info-before`)]),"home-hero-info":x(()=>[o(e.$slots,`home-hero-info`)]),"home-hero-info-after":x(()=>[o(e.$slots,`home-hero-info-after`)]),"home-hero-actions-after":x(()=>[o(e.$slots,`home-hero-actions-after`)]),"home-hero-actions-before-actions":x(()=>[o(e.$slots,`home-hero-actions-before-actions`)]),"home-hero-image":x(()=>[o(e.$slots,`home-hero-image`)]),_:3},8,[`name`,`text`,`tagline`,`image`,`actions`])):J(``,!0)}},ls=U({__name:`VPHome`,setup(e){let{frontmatter:t,theme:n}=$();return(e,r)=>{let i=Q(`Content`);return P(),B(`div`,{class:_([`VPHome`,{"external-link-icon-enabled":f(n).externalLinkIcon}])},[o(e.$slots,`home-hero-before`,{},void 0,!0),Y(cs,null,{"home-hero-info-before":x(()=>[o(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":x(()=>[o(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":x(()=>[o(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":x(()=>[o(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":x(()=>[o(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":x(()=>[o(e.$slots,`home-hero-image`,{},void 0,!0)]),_:3}),o(e.$slots,`home-hero-after`,{},void 0,!0),o(e.$slots,`home-features-before`,{},void 0,!0),Y(po),o(e.$slots,`home-features-after`,{},void 0,!0),f(t).markdownStyles===!1?(P(),W(i,{key:1})):(P(),W(da,{key:0},{default:x(()=>[Y(i)]),_:1}))],2)}}},[[`__scopeId`,`data-v-c6199a69`]]),us={},ds={class:`VPPage`},fs=U(us,[[`render`,function(e,t){let n=Q(`Content`);return P(),B(`div`,ds,[o(e.$slots,`page-top`),Y(n),o(e.$slots,`page-bottom`)])}]]),ps=U({__name:`VPContent`,setup(e){let{page:t,frontmatter:n}=$(),{isHome:r,hasSidebar:i}=fn();function a(e){return typeof O(e)!=`string`}return(e,s)=>(P(),B(`div`,{class:_([`VPContent`,{"has-sidebar":f(i),"is-home":f(r)}]),id:`VPContent`},[f(t).isNotFound?o(e.$slots,`not-found`,{},()=>[Y(cr)],!0,0):f(n).layout===`page`&&!a(`page`)?(P(),W(fs,{key:1},{"page-top":x(()=>[o(e.$slots,`page-top`,{},void 0,!0)]),"page-bottom":x(()=>[o(e.$slots,`page-bottom`,{},void 0,!0)]),_:3})):f(n).layout===`home`&&!a(`home`)?(P(),W(ls,{key:2},{"home-hero-before":x(()=>[o(e.$slots,`home-hero-before`,{},void 0,!0)]),"home-hero-info-before":x(()=>[o(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":x(()=>[o(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":x(()=>[o(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":x(()=>[o(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":x(()=>[o(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":x(()=>[o(e.$slots,`home-hero-image`,{},void 0,!0)]),"home-hero-after":x(()=>[o(e.$slots,`home-hero-after`,{},void 0,!0)]),"home-features-before":x(()=>[o(e.$slots,`home-features-before`,{},void 0,!0)]),"home-features-after":x(()=>[o(e.$slots,`home-features-after`,{},void 0,!0)]),_:3})):(!f(n).layout||f(n).layout===`doc`)&&!a(`doc`)?(P(),W(ca,{key:3},{"doc-top":x(()=>[o(e.$slots,`doc-top`,{},void 0,!0)]),"doc-bottom":x(()=>[o(e.$slots,`doc-bottom`,{},void 0,!0)]),"doc-footer-before":x(()=>[o(e.$slots,`doc-footer-before`,{},void 0,!0)]),"doc-before":x(()=>[o(e.$slots,`doc-before`,{},void 0,!0)]),"doc-after":x(()=>[o(e.$slots,`doc-after`,{},void 0,!0)]),"aside-top":x(()=>[o(e.$slots,`aside-top`,{},void 0,!0)]),"aside-outline-before":x(()=>[o(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":x(()=>[o(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":x(()=>[o(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":x(()=>[o(e.$slots,`aside-ads-after`,{},void 0,!0)]),"aside-bottom":x(()=>[o(e.$slots,`aside-bottom`,{},void 0,!0)]),_:3})):(P(),W(O(f(n).layout||`doc`),{key:4}))],2))}},[[`__scopeId`,`data-v-9995aa1a`]]),ms={class:`container`},hs={key:0,class:`message`},gs=[`innerHTML`],_s={key:1,class:`copyright`},ec=[`innerHTML`],tc=U({__name:`VPFooter`,setup(e){let{theme:t,frontmatter:n}=$(),{hasSidebar:r}=fn();return(e,i)=>f(t).footer&&f(n).footer!==!1?(P(),B(`footer`,{key:0,class:_([`VPFooter`,{"has-sidebar":f(r)}])},[X(`div`,ms,[f(t).footer.message?(P(),B(`p`,hs,[X(`bdi`,{innerHTML:f(t).footer.message},null,8,gs)])):J(``,!0),f(t).footer.copyright?(P(),B(`p`,_s,[X(`bdi`,{innerHTML:f(t).footer.copyright},null,8,ec)])):J(``,!0)])],2)):J(``,!0)}},[[`__scopeId`,`data-v-f871aebe`]]),nc=v&&(/iP(?:ad|hone|od)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1),rc=new Set([` `,`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),ic={capture:!0,passive:!1};function ac(e){let t=e instanceof Element?e:null;for(;t&&t!==document.body;){let{overflowX:e,overflowY:n}=getComputedStyle(t);if((n===`auto`||n===`scroll`)&&t.scrollHeight>t.clientHeight||(e===`auto`||e===`scroll`)&&t.scrollWidth>t.clientWidth)return!0;t=t.parentElement}return!1}function oc(e){`touches`in e&&e.touches.length>1||ac(e.target)||e.preventDefault()}function sc(e){if(e.metaKey||e.ctrlKey||e.altKey||!rc.has(e.key))return;let t=e.target;t instanceof HTMLElement&&(t.isContentEditable||t.matches(`input, textarea, select`))||oc(e)}var cc=0,lc=0,uc,dc;function fc(e){if(++cc>1)return;let t=document.documentElement;e&&!getComputedStyle(t).scrollbarGutter.includes(`stable`)&&(dc=t.style.scrollbarGutter,t.style.scrollbarGutter=`stable`),uc=document.body.style.overflow,document.body.style.overflow=`hidden`,nc&&document.addEventListener(`touchmove`,oc,ic)}function pc(){--cc>0||(nc&&document.removeEventListener(`touchmove`,oc,ic),document.body.style.overflow=uc??``,dc!==void 0&&(document.documentElement.style.scrollbarGutter=dc),uc=dc=void 0)}function mc(){let e=m(!1),t=!1;function n(){if(e.value)return;let n=window.innerWidth>document.documentElement.clientWidth;(t=n&&!CSS.supports(`scrollbar-gutter`,`stable`))?++lc>1||(document.addEventListener(`wheel`,oc,ic),document.addEventListener(`touchmove`,oc,ic),document.addEventListener(`keydown`,sc,ic)):fc(n),e.value=!0}function r(){e.value&&=(t?--lc>0||(document.removeEventListener(`wheel`,oc,ic),document.removeEventListener(`touchmove`,oc,ic),document.removeEventListener(`keydown`,sc,ic)):pc(),!1)}return y(r),I({get:()=>e.value,set:e=>e?n():r()})}var hc=[`aria-expanded`,`aria-controls`],gc={class:`menu-text`},_c=[`id`],el={class:`header`},tl={class:`outline`},nl=U({__name:`VPLocalNavOutlineDropdown`,props:{headers:{type:Array,required:!0},navHeight:{type:Number,required:!0}},setup(e){let t=e,{theme:n}=$(),i=a(!1),o=a(0),s=H(`main`),c=H(`items`),l=u(),d=mc();function p(e){s.value?.contains(e.target)||(i.value=!1)}r(i,e=>{d.value=e,e?document.addEventListener(`click`,p):document.removeEventListener(`click`,p)}),E(`Escape`,()=>{i.value=!1}),pe(()=>{i.value=!1});function m(){i.value=!i.value,o.value=window.innerHeight+Math.min(window.scrollY-t.navHeight,0)}function v(e){e.target.classList.contains(`outline-link`)&&(c.value&&(c.value.style.transition=`none`),fe(()=>{i.value=!1}))}function y(){i.value=!1,window.scrollTo({top:0,left:0,behavior:`smooth`})}return(t,r)=>(P(),B(`div`,{ref_key:`main`,ref:s,class:`VPLocalNavOutlineDropdown`,style:q({"--vp-vh":o.value+`px`}),"data-allow-mismatch":`style`},[e.headers.length>0?(P(),B(`button`,{key:0,type:`button`,"aria-expanded":i.value,"aria-controls":f(l),class:_({open:i.value}),onClick:m},[X(`span`,gc,h(f(gt)(f(n))),1),r[0]||=X(`span`,{class:`vpi-chevron-right icon`,"aria-hidden":`true`},null,-1)],10,hc)):(P(),B(`button`,{key:1,type:`button`,onClick:y},h(f(n).returnToTopLabel||`Return to top`),1)),Y(g,{name:`flyout`},{default:x(()=>[i.value?(P(),B(`div`,{key:0,ref_key:`items`,ref:c,id:f(l),class:`items`,onClick:v},[X(`div`,el,[X(`a`,{class:`top-link`,href:`#`,onClick:y},h(f(n).returnToTopLabel||`Return to top`),1)]),X(`div`,tl,[Y(fr,{headers:e.headers},null,8,[`headers`])])],8,_c)):J(``,!0)]),_:1})],4))}},[[`__scopeId`,`data-v-b8450a51`]]),rl={class:`container`},il=[`aria-expanded`],al={class:`menu-text`},ol=U({__name:`VPLocalNav`,props:{open:{type:Boolean,required:!0}},emits:[`open-menu`],setup(e){let{theme:t}=$(),{isHome:n,hasSidebar:r,headers:i,hasLocalNav:o}=fn(),{y:s}=V(),c=a(0);N(()=>{let e=document.createElement(`div`);e.style.cssText=`position: absolute; visibility: hidden; height: var(--vp-nav-height)`,document.body.appendChild(e),c.value=e.offsetHeight,e.remove()});let l=I(()=>s.value>=c.value);return(a,s)=>!f(n)&&(f(o)||f(r)||l.value)?(P(),B(`div`,{key:0,class:_([`VPLocalNav`,{"has-sidebar":f(r),empty:!f(o),fixed:!f(o)&&!f(r)}])},[X(`div`,rl,[f(r)?(P(),B(`button`,{key:0,type:`button`,class:`menu`,"aria-expanded":e.open,"aria-controls":`VPSidebarNav`,onClick:s[0]||=e=>a.$emit(`open-menu`)},[s[1]||=X(`span`,{class:`vpi-text-align-start menu-icon`,"aria-hidden":`true`},null,-1),X(`span`,al,h(f(t).sidebarMenuLabel||`Menu`),1)],8,il)):J(``,!0),Y(nl,{headers:f(i),navHeight:c.value},null,8,[`headers`,`navHeight`])])],2)):J(``,!0)}},[[`__scopeId`,`data-v-62839282`]]),sl=a(!1),cl=m(null);function ll(){sl.value=!0}function ul(){sl.value=!1}function dl(){sl.value?ul():ll()}var fl=!1;function pl(){if(v&&!fl){fl=!0;let e=l(`(min-width: 48rem)`);te(e,ul);let t=Z();r(()=>t.path,ul)}return{isScreenOpen:sl,screenTriggerEl:cl,openScreen:ll,closeScreen:ul,toggleScreen:dl}}function ml(){let{site:e}=$();return I(()=>!!e.value.appearance&&e.value.appearance!==`force-dark`&&e.value.appearance!==`force-auto`)}function hl(e){let t=Z(),n=I(()=>{let{link:n}=re(e);return typeof n==`function`?n(t.data):n});return{href:n,isActiveLink:I(()=>{let{activeMatch:r}=re(e);return w(t.data.relativePath,t.hash,r||n.value,!!r)}),isCurrentLink:I(()=>w(t.data.relativePath,t.hash,n.value))}}var gl=Symbol(`nav`),_l=Symbol(`nav-screen`),eu=[`translations`,`appearance`,`socialLinks`],tu={visibleItemCount:1/0,translations:!0,appearance:!0,socialLinks:!0};function nu(e){let{itemWidths:t,available:n,extraWidth:r}=e,i=t.reduce((e,t)=>e+t,0);if(i+((e.translations??0)+(e.appearance??0)+(e.socialLinks??0))<=n)return tu;let a=n-r;if(i>a){let n=0,r=0;for(let e of t){if(n+e>a)break;n+=e,r++}return{visibleItemCount:r,translations:e.translations==null,appearance:e.appearance==null,socialLinks:e.socialLinks==null}}let o={...tu},s=i,c=!1;for(let t of eu){let n=e[t];n!=null&&(c||s+n>a?(c=!0,o[t]=!1):s+=n)}return o}var ru=24,iu=48,au=Symbol(`nav-overflow`);function ou(){return F(au,null)}function su(e){let t=T({...tu}),n=new Map,i=new Map,a=null,o=null,s=null,c=iu,u=null,d=new Set,f=!1;function p(e){v&&e instanceof Element&&!d.has(e)&&(d.add(e),(u??=new ResizeObserver(m)).observe(e))}function m(){v&&!f&&(f=!0,requestAnimationFrame(()=>{f=!1,b()}))}let h={state:t,hasCollapsed:()=>t.visibleItemCount!==1/0||!t.translations||!t.appearance||!t.socialLinks,setContainerEl(e){a=e,p(e),m()},setMenuEl(e){o=e,p(e),m()},setExtraEl(e){s=e,p(e),m()},setItemEl(e,t){t?n.set(e,t):n.delete(e),p(t),m()},setClusterEl(e,t){t?i.set(e,t):i.delete(e),p(t),m()}};if(et(au,h),!v)return h;let g=l(`(min-width: 48rem)`);function _(e){return Math.max(e.offsetWidth,e.scrollWidth)}function b(){if(!g.value)return x(tu);if(!a)return;s&&s.offsetWidth>0&&(c=s.offsetWidth);let e=0;for(let t of Array.from(a.children)){if(!(t instanceof HTMLElement)||t===o||t===s)continue;let n=!1;for(let e of i.values())if(e===t){n=!0;break}n||(e+=t.offsetWidth)}let t=[];for(let e=0;e<n.size;e++){let r=n.get(e);if(!r)return;t.push(_(r))}let r=e=>{let t=i.get(e);return t?_(t):null};x(nu({itemWidths:t,translations:r(`translations`),appearance:r(`appearance`),socialLinks:r(`socialLinks`),available:a.clientWidth-e-ru,extraWidth:c}))}function x(e){t.visibleItemCount!==e.visibleItemCount&&(t.visibleItemCount=e.visibleItemCount);for(let n of eu)t[n]!==e[n]&&(t[n]=e[n])}return r(g,m),r(()=>re(e.itemsKey),m),document.fonts?.ready&&document.fonts.ready.then(m).catch(()=>{}),y(()=>{u?.disconnect(),u=null,d.clear()}),h}var cu={},lu={class:`VPSwitch`,type:`button`,role:`switch`},uu={class:`check`},du={key:0,class:`icon`},fu=U(cu,[[`render`,function(e,t){return P(),B(`button`,lu,[X(`span`,uu,[e.$slots.default?(P(),B(`span`,du,[o(e.$slots,`default`,{},void 0,!0)])):J(``,!0)])])}],[`__scopeId`,`data-v-05c53074`]]),pu=U({__name:`VPSwitchAppearance`,setup(e){let{isDark:t,theme:n}=$(),r=F(`toggle-appearance`,()=>{t.value=!t.value}),i=a(``);return b(()=>{i.value=t.value?n.value.lightModeSwitchTitle||`Switch to light theme`:n.value.darkModeSwitchTitle||`Switch to dark theme`}),(e,a)=>(P(),W(fu,{title:i.value,class:`VPSwitchAppearance`,"aria-label":f(n).darkModeSwitchLabel||`Appearance`,"aria-checked":f(t),onClick:f(r)},{default:x(()=>[...a[0]||=[X(`span`,{class:`vpi-sun sun`,"aria-hidden":`true`},null,-1),X(`span`,{class:`vpi-moon moon`,"aria-hidden":`true`},null,-1)]]),_:1},8,[`title`,`aria-label`,`aria-checked`,`onClick`]))}},[[`__scopeId`,`data-v-b1dd21f5`]]),mu=[`id`],hu=U({__name:`VPNavAppearance`,props:{row:{type:Boolean,required:!1},screen:{type:Boolean,required:!1}},setup(e){let t=e,{theme:n}=$(),r=ml(),i=t.row?null:ou(),a=I(()=>!!i&&!i.state.appearance),o=u();return(t,s)=>f(r)?(P(),B(`div`,{key:0,class:_([`VPNavAppearance`,[e.row?e.screen?`VPNavScreenAppearance`:`menu-appearance`:`VPNavBarAppearance`,{collapsed:a.value}]]),ref:e=>f(i)?.setClusterEl(`appearance`,e)},[e.row?(P(),B(`p`,{key:0,id:f(o),class:`text`},h(f(n).darkModeSwitchLabel||`Appearance`),9,mu)):J(``,!0),Y(pu,{"aria-labelledby":e.row?f(o):void 0},null,8,[`aria-labelledby`])],2)):J(``,!0)}},[[`__scopeId`,`data-v-4226adf4`]]),gu=a(),_u=!1,ed=0;function td(e){let t=a(!1);if(v){!_u&&(document.addEventListener(`focusin`,nd),_u=!0,gu.value=document.activeElement),ed++;let n=r(gu,n=>{n===e.el.value||e.el.value?.contains(n)?(t.value=!0,e.onFocus?.()):(t.value=!1,e.onBlur?.())});ge(()=>{n(),--ed||(document.removeEventListener(`focusin`,nd),_u=!1)})}return rt(t)}function nd(){gu.value=document.activeElement}var rd={class:`VPMenuLink`},id=[`innerHTML`],ad=U(Object.assign({inheritAttrs:!1},{__name:`VPMenuLink`,props:{item:{type:null,required:!0},rel:{type:String,required:!1}},setup(e){let t=e,{href:n,isActiveLink:r,isCurrentLink:i}=hl(()=>t.item),a=F(_l,!1),o=F(gl,null);function s(){a&&o?.closeScreen()}return(o,c)=>(P(),B(`li`,rd,[Y(ai,K(o.$attrs,{class:{active:f(r),VPNavScreenMenuGroupLink:f(a)},"aria-current":f(i)?`page`:void 0,href:f(n),target:e.item.target,rel:t.rel??e.item.rel,"no-icon":e.item.noIcon,onClick:s}),{default:x(()=>[X(`span`,{dir:`auto`,innerHTML:e.item.text},null,8,id)]),_:1},16,[`class`,`aria-current`,`href`,`target`,`rel`,`no-icon`])]))}}),[[`__scopeId`,`data-v-04e469d3`]]),od={key:0,class:`title`},sd=U({__name:`VPMenuGroup`,props:{text:{type:String,required:!1},items:{type:Array,required:!0}},setup(e){let t=e,n=F(_l,!1),r=I(()=>t.items.some(e=>!(`link`in e)&&!(`component`in e)));return(t,i)=>{let a=Q(`VPMenuGroup`,!0);return P(),B(`li`,{class:_([`VPMenuGroup`,{VPNavScreenMenuGroupSection:f(n)}])},[e.text?(P(),B(`p`,od,h(e.text),1)):J(``,!0),X(`ul`,{class:_({"sub-groups":r.value})},[(P(!0),B(C,null,D(e.items,e=>(P(),B(C,{key:JSON.stringify(e)},[`link`in e?(P(),W(ad,{key:0,item:e},null,8,[`item`])):`component`in e?(P(),W(O(e.component),K({key:1,ref_for:!0},e.props,{"screen-menu":f(n)||void 0,menu:!f(n)||void 0}),null,16,[`screen-menu`,`menu`])):(P(),W(a,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))],2)],2)}}},[[`__scopeId`,`data-v-6e3b89b3`]]),cd={class:`VPMenu`},ld={key:0,class:`items`},ud=U({__name:`VPMenu`,props:{items:{type:Array,required:!1}},setup(e){return(t,n)=>(P(),B(`div`,cd,[e.items?(P(),B(`ul`,ld,[(P(!0),B(C,null,D(e.items,e=>(P(),B(C,{key:JSON.stringify(e)},[`link`in e?(P(),W(ad,{key:0,item:e},null,8,[`item`])):`component`in e?(P(),W(O(e.component),K({key:1,ref_for:!0},e.props,{menu:``}),null,16)):(P(),W(sd,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))])):J(``,!0),o(t.$slots,`default`,{},void 0,!0)]))}},[[`__scopeId`,`data-v-a835e0c5`]]),dd=[`aria-expanded`,`aria-controls`,`aria-label`],fd={key:0,class:`text`},pd=[`innerHTML`],md={key:1,class:`vpi-ellipsis icon`,"aria-hidden":`true`},hd=[`id`],gd=U({__name:`VPFlyout`,props:{icon:{type:String,required:!1},button:{type:String,required:!1},label:{type:String,required:!1},items:{type:Array,required:!1}},setup(e){let t=a(!1),n=H(`el`),i=H(`buttonEl`),s=H(`menuEl`),c=u();td({el:n,onBlur:g});let l=Z();r(()=>l.path,g);let d=!1;function p(e){e.pointerType===`mouse`&&(t.value||(t.value=!0,d=!0))}function m(e){if(e.pointerType!==`mouse`)return;let t=e.relatedTarget;t&&(i.value?.contains(t)||s.value?.contains(t))||g()}function h(){t.value&&d?d=!1:(d=!1,t.value=!t.value)}function g(){t.value=!1,d=!1}return E(`Escape`,()=>{if(!t.value)return;let e=n.value?.contains(document.activeElement);g(),e&&n.value?.querySelector(`button`)?.focus()}),_e(`pointerdown`,e=>{t.value&&n.value&&!n.value.contains(e.target)&&g()}),(r,a)=>(P(),B(`div`,{class:`VPFlyout`,ref_key:`el`,ref:n},[X(`button`,{ref_key:`buttonEl`,ref:i,type:`button`,class:`button`,"aria-expanded":t.value,"aria-controls":f(c),"aria-label":e.label,onPointerenter:p,onPointerleave:m,onClick:h},[e.button||e.icon?(P(),B(`span`,fd,[e.icon?(P(),B(`span`,{key:0,class:_([e.icon,`option-icon`]),"aria-hidden":`true`},null,2)):J(``,!0),e.button?(P(),B(`span`,{key:1,dir:`auto`,innerHTML:e.button},null,8,pd)):J(``,!0),a[0]||=X(`span`,{class:`vpi-chevron-down text-icon`,"aria-hidden":`true`},null,-1)])):(P(),B(`span`,md))],40,dd),X(`div`,{ref_key:`menuEl`,ref:s,class:`menu`,id:f(c),onPointerleave:m},[Y(ud,{items:e.items},{default:x(()=>[o(r.$slots,`default`,{},void 0,!0)]),_:3},8,[`items`])],40,hd)],512))}},[[`__scopeId`,`data-v-984cdb41`]]),_d=[`aria-expanded`,`aria-controls`],ef=[`id`],tf={key:1,class:`VPNavTranslations group translations`},nf={class:`title`},rf={class:`title`},af={class:`items`},of=U({__name:`VPNavTranslations`,props:{screen:{type:Boolean,required:!1},menu:{type:Boolean,required:!1}},setup(e){let t=e,{theme:n}=$(),{localeLinks:r,currentLang:i}=er({linkToCorrespondingPage:!0}),o=I(()=>!!(r.value.length&&i.value.label)),s=t.screen||t.menu?null:ou(),c=I(()=>!!s&&!s.state.translations),l=a(!1),d=u();function p(){l.value=!l.value}let m=e=>({lang:e.lang,hreflang:e.lang,rel:`alternate`,dir:e.dir,"data-allow-mismatch":`attribute`});return(t,a)=>e.screen&&o.value?(P(),B(`div`,{key:0,class:_([`VPNavTranslations VPNavScreenTranslations`,{open:l.value}])},[X(`button`,{type:`button`,class:`title`,"aria-expanded":l.value,"aria-controls":f(d),onClick:p},[a[0]||=X(`span`,{class:`vpi-languages icon lang`,"aria-hidden":`true`},null,-1),G(` `+h(f(i).label)+` `,1),a[1]||=X(`span`,{class:`vpi-chevron-down icon chevron`,"aria-hidden":`true`},null,-1)],8,_d),S(X(`ul`,{id:f(d),class:`list`},[(P(!0),B(C,null,D(f(r),e=>(P(),B(`li`,{key:e.link,class:`item`},[Y(ai,K({class:`link`,href:e.link,external:!1},{ref_for:!0},m(e)),{default:x(()=>[G(h(e.text),1)]),_:2},1040,[`href`])]))),128))],8,ef),[[M,l.value]])],2)):e.menu&&o.value?(P(),B(`div`,tf,[X(`p`,nf,h(f(i).label),1),X(`ul`,null,[(P(!0),B(C,null,D(f(r),e=>(P(),W(ad,K({key:e.link,item:e,external:!1},{ref_for:!0},m(e)),null,16,[`item`]))),128))])])):!e.menu&&o.value?(P(),W(gd,{key:2,class:_([`VPNavTranslations VPNavBarTranslations`,{collapsed:c.value}]),icon:`vpi-languages`,label:f(n).langMenuLabel||`Change language`,ref:e=>f(s)?.setClusterEl(`translations`,e?.$el??null)},{default:x(()=>[X(`p`,rf,h(f(i).label),1),X(`ul`,af,[(P(!0),B(C,null,D(f(r),e=>(P(),W(ad,K({key:e.link,item:e,external:!1},{ref_for:!0},m(e)),null,16,[`item`]))),128))])]),_:1},8,[`class`,`label`])):J(``,!0)}},[[`__scopeId`,`data-v-4e40c20b`]]),sf=[`innerHTML`],cf=U({__name:`VPIcon`,props:{icon:{type:[String,Object],required:!0}},setup(e){let t=e,n=H(`el`),r=L(()=>t.icon,n);return(t,i)=>typeof e.icon==`object`?(P(),B(`span`,{key:0,class:`VPIcon`,innerHTML:e.icon.svg},null,8,sf)):(P(),B(`span`,{key:1,ref_key:`el`,ref:n,class:_(f(r))},null,2))}},[[`__scopeId`,`data-v-ac9da605`]]),lf=[`href`,`aria-label`,`target`,`rel`],uf=U({__name:`VPSocialLink`,props:{icon:{type:[String,Object],required:!0},link:{type:String,required:!0},ariaLabel:{type:String,required:!1},target:{type:String,required:!1},me:{type:Boolean,required:!0}},setup(e){let t=e,n=I(()=>typeof t.icon==`string`&&!t.icon.includes(`:`)?`simple-icons:${t.icon}`:t.icon);return(t,r)=>(P(),B(`a`,{class:`VPSocialLink no-icon`,href:e.link,"aria-label":e.ariaLabel??(typeof e.icon==`string`?e.icon:``),target:e.target??(f(nt)(e.link)?`_blank`:void 0),rel:e.me?`me noopener`:`noopener`},[Y(cf,{icon:n.value},null,8,[`icon`])],8,lf))}},[[`__scopeId`,`data-v-75f3ae3a`]]),df={class:`VPSocialLinks`},ff=U({__name:`VPSocialLinks`,props:{links:{type:Array,required:!0},me:{type:Boolean,required:!1,default:!0}},setup(e){return(t,n)=>(P(),B(`ul`,df,[(P(!0),B(C,null,D(e.links,({link:t,icon:n,ariaLabel:r,target:i})=>(P(),B(`li`,{key:t},[Y(uf,{icon:n,link:t,ariaLabel:r,target:i,me:e.me},null,8,[`icon`,`link`,`ariaLabel`,`target`,`me`])]))),128))]))}},[[`__scopeId`,`data-v-bf5b9ad4`]]),pf={key:0,class:`group overflow-items`},mf={key:2,class:`group`},hf={key:3,class:`group`},gf={class:`item social-links`},_f=U({__name:`VPNavBarExtra`,setup(e){let{theme:t}=$(),{localeLinks:n,currentLang:r}=er({linkToCorrespondingPage:!0}),i=ml(),a=ou(),o=I(()=>{let e=a?.state.visibleItemCount??1/0;return e===1/0||!t.value.nav?[]:t.value.nav.slice(e)}),s=I(()=>!!(n.value.length&&r.value.label)&&!(a?.state.translations??!0)),c=I(()=>i.value&&!(a?.state.appearance??!0)),l=I(()=>!!t.value.socialLinks&&!(a?.state.socialLinks??!0)),u=I(()=>o.value.length>0||s.value||c.value||l.value);return(e,n)=>u.value?(P(),W(gd,{key:0,class:`VPNavBarExtra`,label:f(t).extraMenuLabel||`More options`,ref:e=>f(a)?.setExtraEl(e?.$el??null)},{default:x(()=>[o.value.length?(P(),B(`ul`,pf,[(P(!0),B(C,null,D(o.value,e=>(P(),B(C,{key:JSON.stringify(e)},[`link`in e?(P(),W(ad,{key:0,item:e},null,8,[`item`])):`component`in e?(P(),W(O(e.component),K({key:1,ref_for:!0},e.props,{menu:``}),null,16)):(P(),W(sd,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))])):J(``,!0),s.value?(P(),W(of,{key:1,menu:``})):J(``,!0),c.value?(P(),B(`div`,mf,[Y(hu,{row:``})])):J(``,!0),l.value?(P(),B(`div`,hf,[X(`div`,gf,[Y(ff,{class:`social-links-list`,links:f(t).socialLinks},null,8,[`links`])])])):J(``,!0)]),_:1},8,[`label`])):J(``,!0)}},[[`__scopeId`,`data-v-4a7801ba`]]),ep=[`aria-label`,`aria-expanded`],tp=U({__name:`VPNavBarHamburger`,props:{active:{type:Boolean,required:!0}},emits:[`click`],setup(e){let{theme:t}=$(),n=H(`el`),{screenTriggerEl:r}=pl();return ue(()=>{r.value=n.value}),(r,i)=>(P(),B(`button`,{ref_key:`el`,ref:n,type:`button`,class:_([`VPNavBarHamburger`,{active:e.active}]),"aria-label":f(t).mobileMenuLabel||`Menu`,"aria-expanded":e.active,onClick:i[0]||=e=>r.$emit(`click`)},[...i[1]||=[X(`span`,{class:`container`,"aria-hidden":`true`},[X(`span`,{class:`top`}),X(`span`,{class:`middle`}),X(`span`,{class:`bottom`})],-1)]],10,ep))}},[[`__scopeId`,`data-v-53edb318`]]);function np(e){let t=e.mode??`auto`,n=!!(e.appId&&e.apiKey&&e.indexName),r=e.askAi,i=!!(r&&typeof r==`object`&&r.sidePanel);switch(t){case`sidePanel`:return{mode:t,showKeywordSearch:!1,useSidePanel:!0};case`hybrid`:return n||console.error(`[vitepress] mode: "hybrid" requires keyword search credentials (appId, apiKey, indexName).`),{mode:t,showKeywordSearch:n,useSidePanel:!0};case`modal`:return{mode:t,showKeywordSearch:n,useSidePanel:!1};default:return{mode:`auto`,showKeywordSearch:n,useSidePanel:i}}}function rp(e,t){return[...(Array.isArray(e)?e:e?[e]:[]).map(e=>Array.isArray(e)?e.filter(e=>typeof e==`string`&&!e.startsWith(`lang:`)):e).filter(e=>typeof e==`string`?!e.startsWith(`lang:`):Array.isArray(e)&&e.length>0),`lang:${t}`]}function ip(e,t,n){let r=typeof e==`string`,i=!r&&e.searchParameters?{...e.searchParameters}:void 0,a=!r&&e.agentStudio===!0,o=rp(i?.facetFilters??t.searchParameters?.facetFilters,n),s=a?i:{...i,facetFilters:o.length?o:void 0},c={...r?{}:e,indexName:r?t.indexName:e.indexName,apiKey:r?t.apiKey:e.apiKey,appId:r?t.appId:e.appId,assistantId:r?e:e.assistantId};return s&&Object.values(s).some(e=>e!=null)&&(c.searchParameters=s),c}function ap(e,t){let n={...e};for(let e in t){let r=t[e];r!==void 0&&(n[e]=e===`searchParameters`?r:i(r)&&i(n[e])?ap(n[e],r):r)}return delete n.locales,n}function op(e,t=(e,t)=>JSON.stringify(e)===JSON.stringify(t)){return I(n=>{let r=e();return n===void 0||!t(r,n)?r:n})}var sp={},cp={type:`button`,class:`VPNavBarAskAiButton`},lp=U(sp,[[`render`,function(e,t){return P(),B(`button`,cp,[...t[0]||=[X(`span`,{class:`vpi-sparkles`,"aria-hidden":`true`},null,-1)]])}],[`__scopeId`,`data-v-6679af46`]]),up={type:`button`,class:`VPNavBarSearchButton`},dp={class:`text`},fp=U({__name:`VPNavBarSearchButton`,props:{text:{type:String,required:!0}},setup(e){return(t,n)=>(P(),B(`button`,up,[n[0]||=X(`span`,{class:`vpi-search`,"aria-hidden":`true`},null,-1),X(`span`,dp,h(e.text),1),n[1]||=X(`span`,{class:`keys`,"aria-hidden":`true`},[X(`kbd`,{class:`key-mod`}),X(`kbd`,{class:`key-k`})],-1)]))}},[[`__scopeId`,`data-v-ad8163be`]]),pp={class:`VPNavBarSearch`},mp=U({__name:`VPNavBarSearch`,setup(e){let t=oe(()=>me(()=>import(`./VPLocalSearchBox.BWYwSE0-.js`),__vite__mapDeps([0,1]))),n=()=>null,{theme:r,localeIndex:i,lang:o}=$(),s=`local`,c=op(()=>function(e,t,n){e=ap(e,e.locales?.[t]||{});let r=rp(e.searchParameters?.facetFilters,n),i=e.askAi?ip(e.askAi,e,n):void 0;return{...e,searchParameters:{...e.searchParameters,facetFilters:r},askAi:i}}(r.value.search?.options||{},i.value,o.value)),l=I(()=>np(c.value)),u=I(()=>{if(!l.value.useSidePanel)return null;let e=c.value.askAi;return!e||typeof e==`string`||!e.sidePanel?null:e.sidePanel===!0?{}:e.sidePanel}),d=I(()=>u.value?.keyboardShortcuts?.[`Ctrl/Cmd+I`]!==!1),p=a(null),m=0,h=a(!1),g=a(!1);N(()=>{});function _(e){h.value||=!0,p.value={target:e,nonce:++m}}let v=a(!1);return E(`k`,e=>{(e.ctrlKey||e.metaKey)&&(e.preventDefault(),v.value=!0)}),E(`/`,e=>{(function(e){let t=e.target,n=t.tagName;return t.isContentEditable||n===`INPUT`||n===`SELECT`||n===`TEXTAREA`})(e)||(e.preventDefault(),v.value=!0)}),(e,r)=>(P(),B(`div`,pp,[f(s)===`algolia`?(P(),B(C,{key:0},[l.value.showKeywordSearch?(P(),W(fp,{key:0,text:f(c).translations?.button?.buttonText||`Search`,"aria-label":f(c).translations?.button?.buttonAriaLabel||`Search`,"aria-keyshortcuts":`/ control+k meta+k`,onClick:r[0]||=e=>_(`search`)},null,8,[`text`,`aria-label`])):J(``,!0),u.value?(P(),W(lp,{key:1,"aria-label":u.value.button?.translations?.buttonAriaLabel||`Ask AI`,"aria-keyshortcuts":d.value?`control+i meta+i`:void 0,onClick:r[1]||=e=>g.value?_(`toggleAskAi`):_(`askAi`)},null,8,[`aria-label`,`aria-keyshortcuts`])):J(``,!0),h.value?(P(),W(f(n),{key:2,"algolia-options":f(c),"open-request":p.value,onVnodeBeforeMount:r[2]||=e=>g.value=!0},null,8,[`algolia-options`,`open-request`])):J(``,!0)],64)):f(s)===`local`?(P(),B(C,{key:1},[Y(fp,{text:f(c).translations?.button?.buttonText||`Search`,"aria-label":f(c).translations?.button?.buttonAriaLabel||`Search`,"aria-keyshortcuts":`/ control+k meta+k`,onClick:r[3]||=e=>v.value=!0},null,8,[`text`,`aria-label`]),v.value?(P(),W(f(t),{key:0,onClose:r[4]||=e=>v.value=!1})):J(``,!0)],64)):J(``,!0)]))}},[[`__scopeId`,`data-v-7ded96c1`]]),hp=[`href`,`rel`,`target`,`title`],gp=[`innerHTML`],_p={key:2},em=U({__name:`VPNavBarTitle`,setup(e){let{site:t,theme:n}=$(),{hasSidebar:r}=fn(),{currentLang:i}=er(),a=I(()=>typeof n.value.logoLink==`string`?n.value.logoLink:n.value.logoLink?.link),s=I(()=>typeof n.value.logoLink==`string`?void 0:n.value.logoLink?.rel),c=I(()=>typeof n.value.logoLink==`string`?void 0:n.value.logoLink?.target),l=I(()=>{if(n.value.siteTitle!==!1)return(n.value.siteTitle??t.value.title).replace(/<[^>]+>/g,``).trim()||void 0});return(e,u)=>(P(),B(`div`,{class:_([`VPNavBarTitle`,{"has-sidebar":f(r)}])},[X(`a`,{class:`title`,href:a.value??f(st)(f(i).link),rel:s.value,target:c.value,title:l.value},[o(e.$slots,`nav-bar-title-before`,{},void 0,!0),f(n).logo?(P(),W(pa,{key:0,class:`logo`,image:f(n).logo},null,8,[`image`])):J(``,!0),f(n).siteTitle?(P(),B(`span`,{key:1,dir:`auto`,innerHTML:f(n).siteTitle},null,8,gp)):f(n).siteTitle===void 0?(P(),B(`span`,_p,h(f(t).title),1)):J(``,!0),o(e.$slots,`nav-bar-title-after`,{},void 0,!0)],8,hp)],2))}},[[`__scopeId`,`data-v-0efe74db`]]),tm=[`aria-expanded`,`aria-controls`],nm=[`innerHTML`],rm=[`id`],im={key:1},am=U({__name:`VPNavMenuGroup`,props:{item:{type:Object,required:!0},screen:{type:Boolean,required:!1},menu:{type:Boolean,required:!1}},setup(e){let t=e,n=Z(),r=I(()=>t.item.activeMatch?w(n.data.relativePath,n.hash,t.item.activeMatch,!0):i(t.item));function i(e){if(`component`in e)return!1;if(`link`in e){let t=typeof e.link==`function`?e.link(n.data):e.link;return w(n.data.relativePath,n.hash,e.activeMatch||t,!!e.activeMatch)}return e.items.some(i)}let o=a(!1),s=u();function c(){o.value=!o.value}return(t,n)=>e.menu?(P(),W(sd,{key:0,class:`VPNavMenuGroup`,text:e.item.text,items:e.item.items},null,8,[`text`,`items`])):e.screen?(P(),B(`div`,{key:2,class:_([`VPNavMenuGroup VPNavScreenMenuGroup`,{open:o.value,active:r.value}])},[X(`button`,{type:`button`,class:`button`,"aria-expanded":o.value,"aria-controls":f(s),onClick:c},[X(`span`,{class:`button-text`,dir:`auto`,innerHTML:e.item.text},null,8,nm),n[0]||=X(`span`,{class:`vpi-plus button-icon`,"aria-hidden":`true`},null,-1)],8,tm),S(X(`ul`,{id:f(s),class:`items`},[(P(!0),B(C,null,D(e.item.items,e=>(P(),B(C,{key:JSON.stringify(e)},[`link`in e?(P(),W(ad,{key:0,item:e},null,8,[`item`])):`component`in e?(P(),B(`li`,im,[(P(),W(O(e.component),K({ref_for:!0},e.props,{"screen-menu":``}),null,16))])):(P(),W(sd,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))],8,rm),[[M,o.value]])],2)):(P(),W(gd,{key:1,class:_({VPNavMenuGroup:!0,VPNavBarMenuGroup:!0,active:r.value}),button:e.item.text,items:e.item.items},null,8,[`class`,`button`,`items`]))}},[[`__scopeId`,`data-v-e727a4d8`]]),om=[`innerHTML`],sm=U({__name:`VPNavMenuLink`,props:{item:{type:Object,required:!0},screen:{type:Boolean,required:!1}},setup(e){let t=e,{href:n,isActiveLink:r,isCurrentLink:i}=hl(()=>t.item),a=F(gl,null);function o(){t.screen&&a?.closeScreen()}return(t,a)=>(P(),W(ai,{class:_([`VPNavMenuLink`,{VPNavBarMenuLink:!e.screen,VPNavScreenMenuLink:e.screen,active:f(r)}]),"aria-current":f(i)?`page`:void 0,href:f(n),target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,onClick:o},{default:x(()=>[X(`span`,{dir:`auto`,innerHTML:e.item.text},null,8,om)]),_:1},8,[`class`,`aria-current`,`href`,`target`,`rel`,`no-icon`]))}},[[`__scopeId`,`data-v-c931f168`]]),cm=[`aria-label`],lm={class:`list`},um=U({__name:`VPNavMenu`,props:{screen:{type:Boolean,required:!1}},setup(e){let t=e,{theme:n}=$(),r=t.screen?null:ou();return(t,i)=>f(n).nav?(P(),B(`nav`,{key:0,"aria-label":f(n).navMenuLabel||`Main Navigation`,class:_([`VPNavMenu`,e.screen?`VPNavScreenMenu`:`VPNavBarMenu`]),ref:e=>f(r)?.setMenuEl(e)},[X(`ul`,lm,[(P(!0),B(C,null,D(f(n).nav,(t,n)=>(P(),B(`li`,{key:JSON.stringify(t),class:_({collapsed:!function(e){return!r||e<r.state.visibleItemCount}(n)}),ref_for:!0,ref:e=>f(r)?.setItemEl(n,e)},[`link`in t?(P(),W(sm,{key:0,item:t,screen:e.screen},null,8,[`item`,`screen`])):`component`in t?(P(),W(O(t.component),K({key:1,ref_for:!0},t.props,{"screen-menu":e.screen||void 0}),null,16,[`screen-menu`])):(P(),W(am,{key:2,item:t,screen:e.screen},null,8,[`item`,`screen`]))],2))),128))])],10,cm)):J(``,!0)}},[[`__scopeId`,`data-v-e6389c86`]]),dm=U({__name:`VPNavSocialLinks`,props:{screen:{type:Boolean,required:!1}},setup(e){let t=e,{theme:n}=$(),r=t.screen?null:ou(),i=I(()=>!!r&&!r.state.socialLinks);return(t,a)=>f(n).socialLinks?(P(),W(ff,{key:0,class:_([`VPNavSocialLinks`,[e.screen?`VPNavScreenSocialLinks`:`VPNavBarSocialLinks`,{collapsed:i.value}]]),links:f(n).socialLinks,ref:e=>f(r)?.setClusterEl(`socialLinks`,e?.$el??null)},null,8,[`class`,`links`])):J(``,!0)}},[[`__scopeId`,`data-v-b82bf4eb`]]),fm={class:`wrapper`},pm={class:`container`},mm={class:`title`},hm={class:`content`},gm=U({__name:`VPNavBar`,props:{isScreenOpen:{type:Boolean,required:!0}},emits:[`toggle-screen`],setup(e){let{theme:t}=$(),{isHome:n,hasSidebar:r,hasLocalNav:i}=fn(),{y:a}=V(),s=I(()=>a.value<=0),c=su({itemsKey:()=>JSON.stringify(t.value.nav??null)});return(t,a)=>(P(),B(`div`,{class:_([`VPNavBar`,{"has-sidebar":f(r),"has-local-nav":!f(n)&&f(i),home:f(n),top:s.value,"screen-open":e.isScreenOpen}])},[X(`div`,fm,[X(`div`,pm,[X(`div`,mm,[Y(em,null,{"nav-bar-title-before":x(()=>[o(t.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":x(()=>[o(t.$slots,`nav-bar-title-after`,{},void 0,!0)]),_:3})]),X(`div`,hm,[X(`div`,{class:`content-body`,ref:e=>f(c).setContainerEl(e)},[o(t.$slots,`nav-bar-content-before`,{},void 0,!0),Y(mp,{class:`search`}),Y(um,{class:`menu`}),Y(of,{class:`translations`}),Y(hu,{class:`appearance`}),Y(dm,{class:`social-links`}),Y(_f,{class:`extra`}),o(t.$slots,`nav-bar-content-after`,{},void 0,!0),Y(tp,{class:`hamburger`,active:e.isScreenOpen,onClick:a[0]||=e=>t.$emit(`toggle-screen`)},null,8,[`active`])],512)])])]),a[1]||=X(`div`,{class:`divider`},[X(`div`,{class:`divider-line`})],-1)],2))}},[[`__scopeId`,`data-v-1e854858`]]),_m={key:0,class:`VPNavScreen`,id:`VPNavScreen`},eh={class:`container`},th=U({__name:`VPNavScreen`,props:{open:{type:Boolean,required:!0}},setup(e){let t=e,n=mc();et(_l,!0);let{closeScreen:r,screenTriggerEl:i}=pl();return E(`Escape`,()=>{t.open&&(r(),i.value?.focus())}),(t,r)=>(P(),W(g,{name:`fade`,onEnter:r[0]||=e=>n.value=!0,onAfterLeave:r[1]||=e=>n.value=!1},{default:x(()=>[e.open?(P(),B(`div`,_m,[X(`div`,eh,[o(t.$slots,`nav-screen-content-before`,{},void 0,!0),Y(um,{screen:``,class:`menu`}),Y(of,{screen:``,class:`translations`}),Y(hu,{row:``,screen:``,class:`appearance`}),Y(dm,{screen:``,class:`social-links`}),o(t.$slots,`nav-screen-content-after`,{},void 0,!0)])])):J(``,!0)]),_:3}))}},[[`__scopeId`,`data-v-ff17402f`]]),nh={key:0,class:`VPNav`},rh=U({__name:`VPNav`,setup(e){let{isScreenOpen:t,closeScreen:n,toggleScreen:r}=pl(),{frontmatter:i}=$(),a=I(()=>i.value.navbar!==!1);return et(gl,{closeScreen:n}),ue(()=>{v&&document.documentElement.classList.toggle(`hide-nav`,!a.value)}),(e,n)=>a.value?(P(),B(`header`,nh,[Y(gm,{"is-screen-open":f(t),onToggleScreen:f(r)},{"nav-bar-title-before":x(()=>[o(e.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":x(()=>[o(e.$slots,`nav-bar-title-after`,{},void 0,!0)]),"nav-bar-content-before":x(()=>[o(e.$slots,`nav-bar-content-before`,{},void 0,!0)]),"nav-bar-content-after":x(()=>[o(e.$slots,`nav-bar-content-after`,{},void 0,!0)]),_:3},8,[`is-screen-open`,`onToggleScreen`]),Y(th,{open:f(t)},{"nav-screen-content-before":x(()=>[o(e.$slots,`nav-screen-content-before`,{},void 0,!0)]),"nav-screen-content-after":x(()=>[o(e.$slots,`nav-screen-content-after`,{},void 0,!0)]),_:3},8,[`open`])])):J(``,!0)}},[[`__scopeId`,`data-v-ea03ebab`]]),ih=[`innerHTML`],ah=[`innerHTML`],oh=[`aria-expanded`],sh={key:1,class:`items`},ch={key:0},lh=U({__name:`VPSidebarItem`,props:{item:{type:Object,required:!0},depth:{type:Number,required:!0}},setup(e){let t=e,{collapsed:n,collapsible:r,isLink:i,isActiveLink:a,isCurrentLink:o,hasActiveLink:s,hasChildren:c,toggle:l}=cn(I(()=>t.item)),u=I(()=>i.value?`a`:`div`),d=I(()=>c.value&&t.depth<5?`h${t.depth+2}`:`p`),p=I(()=>t.item.text&&d.value!==`p`?`section`:`div`);function m(){!t.item.link&&l()}return(t,c)=>{let h=Q(`VPSidebarItem`,!0);return P(),W(O(p.value),{class:_([`VPSidebarItem`,[`level-${e.depth}`,{collapsible:f(r),collapsed:f(n),"is-link":f(i),"is-active":f(a),"has-active":f(s)}]])},{default:x(()=>[e.item.text?(P(),B(`div`,{key:0,class:`item`,onClick:m},[c[2]||=X(`div`,{class:`indicator`},null,-1),e.item.link?(P(),W(ai,{key:0,tag:u.value,class:`link`,"aria-current":f(o)?`page`:void 0,href:e.item.link,rel:e.item.rel,target:e.item.target},{default:x(()=>[(P(),W(O(d.value),{class:`text`},{default:x(()=>[X(`bdi`,{innerHTML:e.item.text},null,8,ih)]),_:1}))]),_:1},8,[`tag`,`aria-current`,`href`,`rel`,`target`])):(P(),W(O(d.value),{key:1,class:`text`},{default:x(()=>[X(`bdi`,{innerHTML:e.item.text},null,8,ah)]),_:1})),e.item.collapsed!=null&&e.item.items&&e.item.items.length?(P(),B(`button`,{key:2,type:`button`,class:`caret`,"aria-label":`toggle section`,"aria-expanded":!f(n),onClick:c[0]||=ie((...e)=>f(l)&&f(l)(...e),[`stop`])},[...c[1]||=[X(`span`,{class:`vpi-chevron-right caret-icon`},null,-1)]],8,oh)):J(``,!0)])):J(``,!0),e.item.items&&e.item.items.length?(P(),B(`ul`,sh,[e.depth<5?(P(),B(`li`,ch,[(P(!0),B(C,null,D(e.item.items,t=>(P(),W(h,{key:t.text,item:t,depth:e.depth+1},null,8,[`item`,`depth`]))),128))])):J(``,!0)])):J(``,!0)]),_:1},8,[`class`])}}},[[`__scopeId`,`data-v-065a0481`]]),uh=U({__name:`VPSidebarGroup`,props:{items:{type:Array,required:!0}},setup(e){let t=a(!0),n=null;return N(()=>{n=setTimeout(()=>{n=null,t.value=!1},300)}),z(()=>{n!=null&&(clearTimeout(n),n=null)}),(n,r)=>(P(!0),B(C,null,D(e.items,e=>(P(),B(`div`,{key:e.text,class:_([`group`,{"no-transition":t.value}])},[Y(lh,{item:e,depth:0},null,8,[`item`])],2))),128))}},[[`__scopeId`,`data-v-70d1d59e`]]),dh={class:`nav`,id:`VPSidebarNav`,"aria-labelledby":`sidebar-aria-label`,tabindex:`-1`},fh=U({__name:`VPSidebar`,props:{open:{type:Boolean,required:!0}},setup(e){let{sidebarGroups:t,hasSidebar:n}=fn(),i=e,s=H(`navEl`),c=mc();r([()=>i.open,s],()=>{i.open?(c.value=!0,s.value?.focus()):c.value=!1},{immediate:!0,flush:`post`});let l=a(0);return r(t,()=>{l.value+=1},{deep:!0}),(r,i)=>f(n)?(P(),B(`aside`,{key:0,class:_([`VPSidebar`,{open:e.open}]),ref_key:`navEl`,ref:s,onClick:i[0]||=ie(()=>{},[`stop`])},[i[2]||=X(`div`,{class:`curtain`},null,-1),X(`nav`,dh,[i[1]||=X(`span`,{class:`visually-hidden`,id:`sidebar-aria-label`},` Sidebar Navigation `,-1),o(r.$slots,`sidebar-nav-before`,{},void 0,!0),(P(),W(uh,{items:f(t),key:l.value},null,8,[`items`])),o(r.$slots,`sidebar-nav-after`,{},void 0,!0)])],2)):J(``,!0)}},[[`__scopeId`,`data-v-d03bbd8c`]]),ph=[`inert`],mh=U({__name:`VPSkipLink`,props:{inert:{type:Boolean,required:!1}},setup(e){let{theme:t}=$(),n=Z(),i=H(`backToTop`);return r(()=>n.path,()=>i.value?.focus()),(n,r)=>(P(),B(C,null,[X(`span`,{ref_key:`backToTop`,ref:i,tabindex:`-1`},null,512),X(`a`,{href:`#VPContent`,class:`VPSkipLink visually-hidden`,inert:e.inert},h(f(t).skipToContentLabel||`Skip to content`),9,ph)],64))}},[[`__scopeId`,`data-v-57af1136`]]),hh={Layout:U({__name:`Layout`,setup(e){let{isOpen:t,open:n,close:r}=sn(),{isScreenOpen:i}=pl();pn({closeSidebar:r});let{frontmatter:a,theme:s}=$(),c=ee(),l=I(()=>!!c[`home-hero-image`]);return et(mn,{heroImageSlotExists:l}),(e,c)=>{let l=Q(`Content`);return f(a).layout===!1?(P(),W(l,{key:1})):(P(),B(`div`,{key:0,class:_([`Layout`,[f(a).pageClass,f(s).gradedContainers&&`vp-graded-containers`]])},[o(e.$slots,`layout-top`,{},void 0,!0),Y(mh,{inert:f(i)},null,8,[`inert`]),Y(_n,{class:`backdrop`,show:f(t),onClick:f(r)},null,8,[`show`,`onClick`]),Y(rh,null,{"nav-bar-title-before":x(()=>[o(e.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":x(()=>[o(e.$slots,`nav-bar-title-after`,{},void 0,!0)]),"nav-bar-content-before":x(()=>[o(e.$slots,`nav-bar-content-before`,{},void 0,!0)]),"nav-bar-content-after":x(()=>[o(e.$slots,`nav-bar-content-after`,{},void 0,!0)]),"nav-screen-content-before":x(()=>[o(e.$slots,`nav-screen-content-before`,{},void 0,!0)]),"nav-screen-content-after":x(()=>[o(e.$slots,`nav-screen-content-after`,{},void 0,!0)]),_:3}),Y(ol,{open:f(t),onOpenMenu:f(n),inert:f(i)},null,8,[`open`,`onOpenMenu`,`inert`]),Y(fh,{open:f(t),inert:f(i)},{"sidebar-nav-before":x(()=>[o(e.$slots,`sidebar-nav-before`,{},void 0,!0)]),"sidebar-nav-after":x(()=>[o(e.$slots,`sidebar-nav-after`,{},void 0,!0)]),_:3},8,[`open`,`inert`]),Y(ps,{inert:f(i)},{"page-top":x(()=>[o(e.$slots,`page-top`,{},void 0,!0)]),"page-bottom":x(()=>[o(e.$slots,`page-bottom`,{},void 0,!0)]),"not-found":x(()=>[o(e.$slots,`not-found`,{},void 0,!0)]),"home-hero-before":x(()=>[o(e.$slots,`home-hero-before`,{},void 0,!0)]),"home-hero-info-before":x(()=>[o(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":x(()=>[o(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":x(()=>[o(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":x(()=>[o(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":x(()=>[o(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":x(()=>[o(e.$slots,`home-hero-image`,{},void 0,!0)]),"home-hero-after":x(()=>[o(e.$slots,`home-hero-after`,{},void 0,!0)]),"home-features-before":x(()=>[o(e.$slots,`home-features-before`,{},void 0,!0)]),"home-features-after":x(()=>[o(e.$slots,`home-features-after`,{},void 0,!0)]),"doc-footer-before":x(()=>[o(e.$slots,`doc-footer-before`,{},void 0,!0)]),"doc-before":x(()=>[o(e.$slots,`doc-before`,{},void 0,!0)]),"doc-after":x(()=>[o(e.$slots,`doc-after`,{},void 0,!0)]),"doc-top":x(()=>[o(e.$slots,`doc-top`,{},void 0,!0)]),"doc-bottom":x(()=>[o(e.$slots,`doc-bottom`,{},void 0,!0)]),"aside-top":x(()=>[o(e.$slots,`aside-top`,{},void 0,!0)]),"aside-bottom":x(()=>[o(e.$slots,`aside-bottom`,{},void 0,!0)]),"aside-outline-before":x(()=>[o(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":x(()=>[o(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":x(()=>[o(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":x(()=>[o(e.$slots,`aside-ads-after`,{},void 0,!0)]),_:3},8,[`inert`]),Y(tc,{inert:f(i)},null,8,[`inert`]),o(e.$slots,`layout-bottom`,{},void 0,!0)],2))}}},[[`__scopeId`,`data-v-7aa807ef`]]),enhanceApp:({app:e})=>{e.component(`Badge`,hn)}},gh=e({default:()=>_h}),_h=({url:e,method:t})=>new Response(`<small class="VPBadge info mt3">
  Request received
</small>

<dl class="dl">
  <dt>Endpoint:</dt>
  <dd>${new URL(e).pathname}</dd>
  <dt>Method:</dt>
  <dd>${t}</dd>
</dl>
`),eg=e({default:()=>tg}),tg=({url:e})=>new Response(`<small class="VPBadge info mt3">
  Shortcut triggered
</small>

<p>You just used your first hotkey with KEML!</p>

<dl class="dl">
  <dt>Your message:</dt>
  <dd>${new URL(e).searchParams.get(`message`)}</dd>
</dl>
`),ng=e({default:()=>rg}),rg=({url:e})=>new Response(`<small class="VPBadge info mt3">
  Complete
</small>

<p>Imagine that this value was hard to compute!</p>

<dl class="dl">
  <dt>You said:</dt>
  <dd>${new URL(e).searchParams.get(`message`)}</dd>
  <dt>Answer:</dt>
  <dd>42</dd>
</dl>
`),ig=e({default:()=>og}),ag=e=>new Promise(t=>setTimeout(t,e)),og=async({url:e})=>(await ag(2e3),new Response(`<input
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
/>`)),sg=e({default:()=>cg}),cg=({url:e})=>new Response(`<input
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
/>`),lg=e({});Object.assign(globalThis,{myFirstLocalResolver:()=>new Response(`
    Hello from the browser! 🎉
  `)});var ug=e({});Object.assign(globalThis,{loadDelayedList:()=>new Response(`<dl class="dl" position="append" render="delayedResponse"></dl>`)});var dg=e({default:()=>mg}),fg=e=>new Promise(t=>setTimeout(t,e)),pg=0,mg=async()=>{let e=++pg,t=Math.random()*1e4+1e3|0;return await fg(t),new Response(`<dt>Request #${e}</dt>
<dd>Took ${t}ms</dd>
`)},hg=e({default:()=>_g}),gg={a:`<p>The A page content.</p>`,b:`<p>The B page content.</p>`,c:`<p>The C page content.</p>`},_g=({headers:e,url:t})=>new Response(e.get(`X-Requested-With`)===`XMLHttpRequest`?gg[e_(t)]??`404`:`<div>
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
  ${gg[e_(t)]??`404`}
</div>
`),e_=e=>/\/([^\/]+)\/$/.exec(e)?.[1]??``,t_=e({default:()=>n_}),n_=()=>new Response(`<li class="mt3">
  Log entry from: ${new Date().toLocaleString()}
</li>
`),r_=e({default:()=>i_}),i_=()=>new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>Click handled by a parent element.</p>
`),a_=e({default:()=>o_}),o_=({url:e})=>{let t=(new URL(e).searchParams.get(`chartWidth`)??``)|0,n=p_(m_,l_(m_,t),t,500);return new Response(`<svg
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

  ${s_(n.xTicks)}
  ${s_(n.yTicks)}
</svg>`)},s_=e=>e.map(({text:e,label:t,line:n})=>`<text ${e}>${t}</text><line ${n} />`).join(``),c_=e=>{let t=Array.from({length:10},()=>Math.random()*100|0),n=Array(e),r=e=>{if(e<0)return t[0]+(t[0]-t[1]);if(e>=t.length){let e=t.length;return t[e-1]+(t[e-1]-t[e-2])}return t[e]};for(let i=0;i<e;++i){let a=i/(e-1)*(t.length-1),o=Math.floor(a),s=a-o,c=r(o-1),l=r(o),u=r(o+1),d=r(o+2),f=.5*(2*l+(-c+u)*s+(2*c-5*l+4*u-d)*s*s+(-c+3*l-3*u+d)*s*s*s);n[i]=f}return n},l_=(e,t)=>{if((t|=0)<1)return[];let n=e.length;if(t===1)return[e[n/2|0]];if(t>n)return e;let r=Array(t);for(let i=0,a;i<t;++i)a=i/(t-1),r[i]=e[Math.round(a*(n-1))];return r},u_=(e,t=2)=>parseFloat(e.toFixed(t)),d_=([e,t])=>e+`="`+t+`"`,f_=e=>Object.entries(e).map(d_).join(` `),p_=(e,t,n,r)=>{let i=t.length;return{path:f_({d:t.reduce((e,t,a)=>(e[a]=`${a?`L`:`M`} ${u_(a/(i-1)*n)} ${u_(r-t/100*r)}`,e),Array(i)).join(` `)}),xTicks:Array.from({length:11},(t,i)=>{let a=u_(i/10),o=u_(a*n-1),s=f_(i?{x:10-r,y:o+(i<10?4:0),transform:`rotate(-90)`}:{x:o+10,y:r-10});return{line:f_({x1:o,y1:r,x2:o,y2:r-6}),text:s,label:(a*e.length).toLocaleString()}}),yTicks:Array.from({length:6},(e,t)=>{let n=t/5,i=u_(r-n*r+1);return{line:f_({x1:0,y1:i,x2:6,y2:i}),text:f_({x:10,y:i+(!t||t>4?10:4)}),label:u_(n*100)}}),xAxis:f_({x1:0,y1:0,x2:0,y2:r}),yAxis:f_({x1:0,y1:r,x2:n,y2:r})}},m_=c_(1e7),h_=e({default:()=>__}),g_=0,__=()=>new Response(`Saved for the
<code class="dib mt2">${++g_}</code>${e1(g_)} time
on <code>${new Date().toLocaleString()}</code>.
`),e1=e=>{let t=e+``,n=t.length,r=t[--n];if(t[--n]!==`1`)switch(r){case`1`:return`st`;case`2`:return`nd`;case`3`:return`rd`}return`th`},t1=e({default:()=>r1}),n1=[`red`,`orange`,`gold`,`yellow`,`purple`,`pink`,`green`,`navy`,`blue`],r1=()=>new Response(`<div
  class="w3 h3 bg-${n1[Math.random()*n1.length|0]}"
  on:discover="startPolling"
  fetch="startPolling"
  debounce="5000"
  get="/recipe/polling"
  on:result="startPolling"
  result="pollingResult"
  render="pollingResult"
  position="replaceWith"
></div>`),i1=e({default:()=>o1}),a1=3e5,o1=()=>new Response(Array.from({length:Math.ceil(a1/100)},(e,t)=>{let n=Math.min(100,a1-t*100)*50;return`<div style="height: ${n}px;"
  on:reveal="loadGrid_${t} cancelClearGrid_${t}"
  on:conceal="cancelLoadGrid_${t}"
  fetch="loadGrid_${t}"
  debounce="200"
  cancel="cancelLoadGrid_${t}"
  src="/recipe/virtualization/leaves?offset=${t}&height=${n}"
  result="gridLeaves_${t}"
  render="gridLeaves_${t}"
  position="replaceWith"></div>`}).join(``)),s1=e({});Object.assign(globalThis,{gridCleanup:({url:e})=>{let t=new URL(e).searchParams,n=+t.get(`offset`),r=+t.get(`height`);return new Response(`<div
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
></div>`)}});var c1=e({default:()=>l1}),l1=({url:e})=>{let t=new URL(e).searchParams,n=+t.get(`offset`),r=+t.get(`height`),i=n*100;return new Response(`<div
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
>${Array.from({length:Math.min(100,d1-i)},(e,t)=>{let{num:n,temperature:r,label:a}=f1[i+t];return`<div class="grid-row">
      <div>${n}</div>
      <div>${a}</div>
      <div>${r}</div>
    </div>`}).join(``)}</div>`)},u1=[`Deep Freezing`,`Freezing`,`Cold`,`Cool`,`Mild Moderate`,`Moderate`,`Warm`,`Hot`,`Very Hot`,`Scorching`],d1=3e5,f1=Array.from({length:d1},(e,t)=>({num:t+1,temperature:(t=Math.random()*100).toFixed(2),label:u1[Math.max(0,(t-1)/10|0)]})),p1=e({default:()=>h1}),m1={a:`<div class="h-100 bg-purple"></div>`,b:`<div class="h-100 bg-navy"></div>`,c:`<div class="h-100 bg-blue"></div>`},h1=({headers:e,url:t})=>new Response(e.get(`X-Requested-With`)===`XMLHttpRequest`?m1[g1(t)]??`404`:`<p>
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
  ${m1[g1(t)]??`404`}
</div>
`),g1=e=>/\/([^\/]+)\/$/.exec(e)?.[1]??``,_1=e({default:()=>e0}),e0=({url:e})=>{let t=new URL(e).searchParams.get(`switch`);return new Response(`<div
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
`)},t0=e({default:()=>n0}),n0=()=>new Response(`<img src="/keml/cat.jpg" alt="cat">

<p>Bazinga 😅</p>
`),r0=e({default:()=>a0}),i0=[`There`,`are`,`seven`,`items`,`in`,`the`,`list.`],a0=()=>new Response(`<span id="count">${i0.length}</span>

<ol id="list">
  ${i0.map(e=>`<li>${e}</li>`).join(``)}
</ol>
`),o0=e({default:()=>s0}),s0=({headers:e})=>new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>Just don't tell anyone 😀</p>

<dl class="dl">
  <dt>Secret identity:</dt>
  <dd>${e.get(`batman`)}</dd>
</dl>
`),c0=e({default:()=>l0}),l0=()=>new Response(`<small class="VPBadge info mt3">
  Oh, no!
</small>

<p>An error has occurred 🤷</p>
`,{status:500}),u0=e({default:()=>d0}),d0=()=>new Response(`<small class="VPBadge info mt3">
  Hurray
</small>

<p>Everything is awesome 🎉</p>
`),f0=e({default:()=>m0});async function*p0(){for(;;)yield`event: inception-clock
`,yield`data: ${tv(1716062717e3).map(nv).join(``)}
`,yield`
`,await h0(1e3)}var m0=({signal:e})=>new Response(g0(p0(),e),{headers:{"Content-Type":`text/event-stream`}}),h0=e=>new Promise(t=>setTimeout(t,e)),g0=(e,t)=>new ReadableStream({async pull(t){let{value:n,done:r}=await e.next();r?t.close():t.enqueue(n)},cancel(){e.return(void 0)},start(n){t.addEventListener(`abort`,()=>{n.close(),e.return(void 0)},{once:!0})}}).pipeThrough(new TextEncoderStream),_0=[[`years`,`year`,31104e6],[`months`,`month`,2592e6],[`days`,`day`,864e5],[`hours`,`hour`,36e5],[`minutes`,`minute`,6e4],[`seconds`,`second`,1e3]],ev=[[],[],[],[],[],[]],tv=e=>{let t=Date.now()-e,n,r=-1,i,a,o;for(;++r<6;)n=_0[r],o=ev[r],a=n[2],i=t/a|0,t-=i*a,o[0]=(r>3&&i<10?`0`:``)+i,o[1]=n[+(i===1)];return ev},nv=([e,t])=>`<span>`+e+`</span><span>`+t+`</span>`,rv=e({default:()=>av}),iv=e=>new Promise(t=>setTimeout(t,e)),av=async()=>(await iv(2e3),new Response),ov=e({default:()=>sv}),sv=({url:e})=>{let t=new URL(e).searchParams.get(`switch`);return new Response(`<button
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
</button>`,{status:t===`failure`?200:500})},cv=e({default:()=>uv});async function*lv(){yield`<dt>Roses are</dt><dd>red</dd>`,yield`<!-- KEML -->`,await dv(2e3),yield`<dt>Violets are</dt><dd>blue</dd>`,yield`<!-- KEML -->`,await dv(2e3),yield`<dt>KEML is</dt><dd>awesome</dd>`,yield`<!-- KEML -->`,await dv(2e3),yield`<dt>And so are</dt><dd>you!</dd>`}var uv=()=>new Response(fv(lv())),dv=e=>new Promise(t=>setTimeout(t,e)),fv=e=>new ReadableStream({async pull(t){let{value:n,done:r}=await e.next();r?t.close():t.enqueue(n)}}).pipeThrough(new TextEncoderStream),pv=e({default:()=>mv}),mv=async e=>{let t=await e.formData();return new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>
  No HTML forms were harmed in the creation of this demo ;)
</p>

<dl class="dl">
  <dt>Hello:</dt>
  <dd>${t.get(`name`)}</dd>
</dl>
`)},hv=e({default:()=>gv}),gv=async e=>{let t=await e.formData();return new Response(`<small class="VPBadge info mt3">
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
`)},_v=e({});Object.assign(globalThis,{timeoutFallback:()=>new Response(`
    But, couldn't wait for it to load
    and settled for this instead.
  `)});var ey=e({default:()=>ny}),ty=e=>new Promise(t=>setTimeout(t,e)),ny=async()=>(await ty(2e3),new Response(`We wanted this.`)),ry=(e,t)=>e.slice(10,-t.length),iy=Object.assign({"/snippets/endpoint/override.mts":`export default ({ url, method }: Request) =>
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

export default ({ headers, url }: Request) =>
  new Response(
    headers.get("X-Requested-With") === "XMLHttpRequest" ?
      (pages[parseParam(url)] ?? "404")
    : \`<div>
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
  \${pages[parseParam(url)] ?? "404"}
</div>
\`,
  );

const parseParam = (url: string) => /\\/([^\\/]+)\\/$/.exec(url)?.[1] ?? "";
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

export default ({ headers, url }: Request) =>
  new Response(
    headers.get("X-Requested-With") === "XMLHttpRequest" ?
      (pages[parseParam(url)] ?? "404")
    : \`<p>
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
  \${pages[parseParam(url)] ?? "404"}
</div>
\`,
  );

const parseParam = (url: string) => /\\/([^\\/]+)\\/$/.exec(url)?.[1] ?? "";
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
`}),ay=Object.assign({"/snippets/endpoint/override.mts":gh,"/snippets/event/modifier.mts":eg,"/snippets/expensive/work.mts":ng,"/snippets/increment/delayed-input.mts":ig,"/snippets/increment/input.mts":sg,"/snippets/local/resolver.mts":lg,"/snippets/multiplex/clear.mts":ug,"/snippets/multiplex/log.mts":dg,"/snippets/navigate/history/[page].mts":hg,"/snippets/once/log.mts":t_,"/snippets/parent/handler.mts":r_,"/snippets/recipe/chart.mts":a_,"/snippets/recipe/confirmation.mts":h_,"/snippets/recipe/polling.mts":t1,"/snippets/recipe/virtualization/branches.mts":i1,"/snippets/recipe/virtualization/cleanup.mts":s1,"/snippets/recipe/virtualization/leaves.mts":c1,"/snippets/render/[page].mts":p1,"/snippets/render/key.mts":_1,"/snippets/render/position.mts":t0,"/snippets/render/select.mts":r0,"/snippets/request/headers.mts":o0,"/snippets/result/failure.mts":c0,"/snippets/result/success.mts":u0,"/snippets/sse/clock.mts":f0,"/snippets/state/delay.mts":rv,"/snippets/state/failure.mts":ov,"/snippets/stream/poem.mts":cv,"/snippets/submit/field.mts":pv,"/snippets/submit/form.mts":hv,"/snippets/timeout/fallback.mts":_v,"/snippets/timeout/slow.mts":ey}),oy=Object.assign({"/snippets/allow.html":`<p>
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
`}),sy=Object.assign({"/snippets/render/transition.css":`.transition-example {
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
`}),cy=(e,t)=>Object.fromEntries(Object.entries(e).map(([e,n])=>[ry(e,t),n])),ly={mts:{original:Object.freeze(cy(iy,`.mts`)),live:Object.fromEntries(Object.entries(ay).filter(([,e])=>typeof e.default==`function`).map(([e,t])=>[ry(e,`.mts`),t.default]))},html:{original:Object.freeze(cy(oy,`.html`)),live:cy(oy,`.html`)},css:{original:Object.freeze(cy(sy,`.css`)),live:cy(sy,`.css`)}};typeof window<`u`&&(window.fetchResolver=ly.mts.live);var uy={class:`browser`},dy={class:`browser-toolbar`},fy=[`disabled`],py=[`disabled`],my={class:`browser-address`},hy=[`innerHTML`],gy={class:`console-toggle`},_y=[`aria-expanded`],e2={key:0,class:`browser-console`},t2={class:`console-toolbar`},n2={class:`console-main`},r2=[`title`],i2=U(de({__name:`Browser`,props:{href:{default:`about:blank`},ext:{default:`html`},console:{type:Boolean,default:!1},sources:{}},setup(e){let t=e,n=a(t.console),i=a([]),o=a([]),s=a(-1),c=a(``),l=I(()=>o.value[s.value]),u=I(()=>l.value?.url),d=I(()=>s.value>0),f=I(()=>s.value<o.value.length-1);t.href!==`about:blank`&&(o.value.push({url:new URL(t.href),full:!0}),s.value=0);function p(e,t){if(e.includes(t))return t;let n=t.lastIndexOf(`/`),r=t.slice(0,n+1);return e.find(e=>e.startsWith(r)&&/^\[[^\]]+\]$/.test(e.slice(r.length)))}async function m(e){if(!e)typeof window<`u`&&window.fireNavigate();else if(u.value){let e=u.value.pathname.replace(/^\/+|\/+$/g,``);if(t.ext===`html`){let t=ly.html.live,n=p(Object.keys(t),e),r=n&&t[n];if(r==null)throw Error(`Browser: no snippet "${e}".`);c.value=r}else{let t=ly.mts.live,n=p(Object.keys(t),e),r=n&&t[n];if(!r)throw Error(`Browser: no resolver "${e}".`);let i=await r(new Request(u.value));c.value=``,c.value=await i.text()}}}r(()=>t.sources?.map(e=>e.value),()=>m(l.value?.full??!0));function g(e,t){o.value.length=s.value+1,o.value[s.value]={url:e,full:t},m(t)}function _(e,t){++s.value,g(e,t)}function v(){m(o.value[--s.value].full)}function y(){m(o.value[++s.value].full)}let b={log:function(...e){i.value.push(e.map(ee).join(` `))},url:u,assign(e){_(e,!0)},replace(e){g(e,!0)},pushState(e,t,n){_(n,!1)},replaceState(e,t,n){g(n,!1)}},x=e=>{let t={},n=e,r=0;for(;++r<3&&n&&n!==Object.prototype;){for(let r of Object.getOwnPropertyNames(n))if(!(r in t)){try{if(e[r]===n[r])continue}catch{}try{t[r]=e[r]}catch{}}n=Object.getPrototypeOf(n)}return t},ee=e=>{if(e instanceof Node)return`[${e.nodeName}]`;let t=new WeakSet;return JSON.stringify(e,(e,n)=>{if(typeof n!=`function`&&n!==void 0)return typeof n==`object`&&n?t.has(n)?void 0:(t.add(n),Array.isArray(n)?[...n]:x(n)):n})};return N(()=>{window.kemlBrowser=b}),ge(()=>{globalThis.kemlBrowser===b&&delete globalThis.kemlBrowser}),(e,t)=>(P(),B(`div`,uy,[X(`div`,dy,[X(`button`,{"aria-label":`Back`,disabled:!d.value,onClick:v},null,8,fy),X(`button`,{"aria-label":`Forward`,disabled:!f.value,onClick:y},null,8,py),X(`div`,my,h(u.value?.href??`about:blank`),1)]),X(`div`,{class:`browser-main`,innerHTML:c.value},null,8,hy),X(`div`,gy,[X(`button`,{"aria-expanded":n.value,title:`Console`,"aria-label":`Toggle console`,onClick:t[0]||=e=>n.value=!n.value},h(n.value?`▼`:`▲`),9,_y)]),n.value?(P(),B(`div`,e2,[X(`div`,t2,[X(`button`,{"aria-label":`Clear console`,class:`clear-button`,onClick:t[1]||=e=>i.value=[]})]),X(`div`,n2,[(P(!0),B(C,null,D(i.value,(e,t)=>(P(),B(`p`,{title:e,key:t},h(e),9,r2))),128))])])):J(``,!0)]))}}),[[`__scopeId`,`data-v-057523d8`]]),a2=t(n(((e,t)=>{(e=>{var t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.prototype.hasOwnProperty,a=(e,n)=>{for(var r in n)t(e,r,{get:n[r],enumerable:!0})},o=(e,a,o,s)=>{if(a&&typeof a==`object`||typeof a==`function`)for(let c of r(a))!i.call(e,c)&&c!==o&&t(e,c,{get:()=>a[c],enumerable:!(s=n(a,c))||s.enumerable});return e},s=e=>o(t({},`__esModule`,{value:!0}),e),c=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),l={};a(l,{analyzeMetafile:()=>tt,analyzeMetafileSync:()=>$,build:()=>ge,buildSync:()=>nt,context:()=>_e,default:()=>ft,formatMessages:()=>et,formatMessagesSync:()=>it,initialize:()=>ut,stop:()=>at,transform:()=>Q,transformSync:()=>rt,version:()=>he}),e.exports=s(l);function u(e){let t=e=>{if(e===null)n.write8(0);else if(typeof e==`boolean`)n.write8(1),n.write8(+e);else if(typeof e==`number`)n.write8(2),n.write32(e|0);else if(typeof e==`string`)n.write8(3),n.write(p(e));else if(e instanceof Uint8Array)n.write8(4),n.write(e);else if(e instanceof Array){n.write8(5),n.write32(e.length);for(let n of e)t(n)}else{let r=Object.keys(e);n.write8(6),n.write32(r.length);for(let i of r)n.write(p(i)),t(e[i])}},n=new f;return n.write32(0),n.write32(e.id<<1|!e.isRequest),t(e.value),_(n.buf,n.len-4,0),n.buf.subarray(0,n.len)}function d(e){let t=()=>{switch(n.read8()){case 0:return null;case 1:return!!n.read8();case 2:return n.read32();case 3:return m(n.read());case 4:return n.read();case 5:{let e=n.read32(),r=[];for(let n=0;n<e;n++)r.push(t());return r}case 6:{let e=n.read32(),r={};for(let i=0;i<e;i++)r[m(n.read())]=t();return r}default:throw Error(`Invalid packet`)}},n=new f(e),r=n.read32(),i=!(r&1);r>>>=1;let a=t();if(n.ptr!==e.length)throw Error(`Invalid packet`);return{id:r,isRequest:i,value:a}}var f=class{constructor(e=new Uint8Array(1024)){this.buf=e,this.len=0,this.ptr=0}_write(e){if(this.len+e>this.buf.length){let t=new Uint8Array((this.len+e)*2);t.set(this.buf),this.buf=t}return this.len+=e,this.len-e}write8(e){let t=this._write(1);this.buf[t]=e}write32(e){let t=this._write(4);_(this.buf,e,t)}write(e){let t=this._write(4+e.length);_(this.buf,e.length,t),this.buf.set(e,t+4)}_read(e){if(this.ptr+e>this.buf.length)throw Error(`Invalid packet`);return this.ptr+=e,this.ptr-e}read8(){return this.buf[this._read(1)]}read32(){return g(this.buf,this._read(4))}read(){let e=this.read32(),t=new Uint8Array(e),n=this._read(t.length);return t.set(this.buf.subarray(n,n+e)),t}},p,m,h;if(typeof TextEncoder<`u`&&typeof TextDecoder<`u`){let e=new TextEncoder,t=new TextDecoder;p=t=>e.encode(t),m=e=>t.decode(e),h=`new TextEncoder().encode("")`}else if(typeof Buffer<`u`)p=e=>Buffer.from(e),m=e=>{let{buffer:t,byteOffset:n,byteLength:r}=e;return Buffer.from(t,n,r).toString()},h=`Buffer.from("")`;else throw Error(`No UTF-8 codec found`);if(!(p(``)instanceof Uint8Array))throw Error(`Invariant violation: "${h} instanceof Uint8Array" is incorrectly false

This indicates that your JavaScript environment is broken. You cannot use
esbuild in this environment because esbuild relies on this invariant. This
is not a problem with esbuild. You need to fix your environment instead.
`);function g(e,t){return(e[t++]|e[t++]<<8|e[t++]<<16|e[t++]<<24)>>>0}function _(e,t,n){e[n++]=t,e[n++]=t>>8,e[n++]=t>>16,e[n++]=t>>24}var v=String.fromCharCode;function y(e,t,n){let r=e[t],i=1,a=0;for(let n=0;n<t;n++)e[n]===10?(i++,a=0):a++;throw SyntaxError(n||(t===e.length?`Unexpected end of input while parsing JSON`:r>=32&&r<=126?`Unexpected character ${v(r)} in JSON at position ${t} (line ${i}, column ${a})`:`Unexpected byte 0x${r.toString(16)} in JSON at position ${t} (line ${i}, column ${a})`))}function b(e){if(!(e instanceof Uint8Array))throw Error(`JSON input must be a Uint8Array`);let t=[],n=[],r=[],i=e.length,a=null,o=0,s,c=0;for(;c<i;){let l=e[c++],u;if(!(l<=32)){switch(o===2&&a===null&&l!==34&&l!==125&&y(e,--c),l){case 116:(e[c++]!==114||e[c++]!==117||e[c++]!==101)&&y(e,--c),u=!0;break;case 102:(e[c++]!==97||e[c++]!==108||e[c++]!==115||e[c++]!==101)&&y(e,--c),u=!1;break;case 110:(e[c++]!==117||e[c++]!==108||e[c++]!==108)&&y(e,--c),u=null;break;case 45:case 46:case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:{let t=c;for(u=v(l),l=e[c];;){switch(l){case 43:case 45:case 46:case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:case 101:case 69:u+=v(l),l=e[++c];continue}break}u=+u,isNaN(u)&&y(e,--t,`Invalid number`);break}case 34:for(u=``;c>=i&&y(e,i),(l=e[c++])!==34;)if(l===92)switch(e[c++]){case 34:u+=`"`;break;case 47:u+=`/`;break;case 92:u+=`\\`;break;case 98:u+=`\b`;break;case 102:u+=`\f`;break;case 110:u+=`
`;break;case 114:u+=`\r`;break;case 116:u+=`	`;break;case 117:{let t=0;for(let n=0;n<4;n++)l=e[c++],t<<=4,l>=48&&l<=57?t|=l-48:l>=97&&l<=102?t|=l+-87:l>=65&&l<=70?t|=l+-55:y(e,--c);u+=v(t);break}default:y(e,--c)}else if(l<=127)u+=v(l);else if((l&224)==192)u+=v((l&31)<<6|e[c++]&63);else if((l&240)==224)u+=v((l&15)<<12|(e[c++]&63)<<6|e[c++]&63);else if((l&248)==240){let t=(l&7)<<18|(e[c++]&63)<<12|(e[c++]&63)<<6|e[c++]&63;t>65535&&(t-=65536,u+=v(t>>10&1023|55296),t=56320|t&1023),u+=v(t)}u[0];break;case 91:u=[],t.push(a),n.push(s),r.push(o),a=null,s=u,o=1;continue;case 123:u={},t.push(a),n.push(s),r.push(o),a=null,s=u,o=2;continue;case 93:o!==1&&y(e,--c),u=s,a=t.pop(),s=n.pop(),o=r.pop();break;case 125:o!==2&&y(e,--c),u=s,a=t.pop(),s=n.pop(),o=r.pop();break;default:y(e,--c)}for(l=e[c];l<=32;)l=e[++c];switch(o){case 0:if(c===i)return u;break;case 1:if(s.push(u),l===44){c++;continue}if(l===93)continue;break;case 2:if(a===null){if(a=u,l===58){c++;continue}}else{if(s[a]=u,a=null,l===44){c++;continue}if(l===125)continue}}break}}y(e,c)}var x=JSON.stringify,ee=`warning`,te=`silent`;function S(e,t){let n=[];for(let r of e){if(z(r,t),r.indexOf(`,`)>=0)throw Error(`Invalid ${t}: ${r}`);n.push(r)}return n.join(`,`)}var C=()=>null,w=e=>typeof e==`boolean`?null:`a boolean`,T=e=>typeof e==`string`?null:`a string`,E=e=>e instanceof RegExp?null:`a RegExp object`,D=e=>typeof e==`number`&&e===(e|0)?null:`an integer`,O=e=>typeof e==`number`&&e===(e|0)&&e>=0&&e<=65535?null:`a valid port number`,ne=e=>typeof e==`function`?null:`a function`,k=e=>Array.isArray(e)?null:`an array`,A=e=>Array.isArray(e)&&e.every(e=>typeof e==`string`)?null:`an array of strings`,j=e=>typeof e==`object`&&e&&!Array.isArray(e)?null:`an object`,re=e=>typeof e==`object`&&e?null:`an array or an object`,M=e=>e instanceof WebAssembly.Module?null:`a WebAssembly.Module`,ie=e=>typeof e==`object`&&!Array.isArray(e)?null:`an object or null`,N=e=>typeof e==`string`||typeof e==`boolean`?null:`a string or a boolean`,ae=e=>typeof e==`string`||typeof e==`object`&&e&&!Array.isArray(e)?null:`a string or an object`,P=e=>typeof e==`string`||Array.isArray(e)&&e.every(e=>typeof e==`string`)?null:`a string or an array of strings`,oe=e=>typeof e==`string`||e instanceof Uint8Array?null:`a string or a Uint8Array`,F=e=>typeof e==`string`||e instanceof URL?null:`a string or a URL`;function I(e,t,n,r){let i=e[n];if(t[n+``]=!0,i===void 0)return;let a=r(i);if(a!==null)throw Error(`${x(n)} must be ${a}`);return i}function L(e,t,n){for(let r in e)if(!(r in t))throw Error(`Invalid option ${n}: ${x(r)}`)}function se(e){let t;if(e!==void 0){t=Object.create(null);for(let n in e){let r=e[n];if(typeof r==`string`||r===!1)t[n]=r;else throw Error(`Expected ${x(n)} in mangle cache to map to either a string or false`)}}return t}function R(e,t,n,r,i){let a=I(t,n,`color`,w),o=I(t,n,`logLevel`,T),s=I(t,n,`logLimit`,D),c=I(t,n,`logStyle`,T);a===void 0?r&&e.push(`--color=true`):e.push(`--color=${a}`),e.push(`--log-level=${o||i}`),e.push(`--log-limit=${s||0}`),c&&e.push(`--log-style=${c}`)}function z(e,t,n){if(typeof e!=`string`)throw Error(`Expected value for ${t}${n===void 0?``:` `+x(n)} to be a string, got ${typeof e} instead`);return e}function ce(e,t,n){let r=I(t,n,`legalComments`,T),i=I(t,n,`sourceRoot`,T),a=I(t,n,`sourcesContent`,w),o=I(t,n,`target`,P),s=I(t,n,`format`,T),c=I(t,n,`globalName`,T),l=I(t,n,`mangleProps`,E),u=I(t,n,`reserveProps`,E),d=I(t,n,`mangleQuoted`,w),f=I(t,n,`minify`,w),p=I(t,n,`minifySyntax`,w),m=I(t,n,`minifyWhitespace`,w),h=I(t,n,`minifyIdentifiers`,w),g=I(t,n,`lineLimit`,D),_=I(t,n,`drop`,A),v=I(t,n,`dropLabels`,A),y=I(t,n,`charset`,T),b=I(t,n,`treeShaking`,w),ee=I(t,n,`ignoreAnnotations`,w),te=I(t,n,`jsx`,T),C=I(t,n,`jsxFactory`,T),O=I(t,n,`jsxFragment`,T),ne=I(t,n,`jsxImportSource`,T),k=I(t,n,`jsxDev`,w),re=I(t,n,`jsxSideEffects`,w),M=I(t,n,`define`,j),ie=I(t,n,`logOverride`,j),N=I(t,n,`supported`,j),oe=I(t,n,`pure`,A),F=I(t,n,`keepNames`,w),L=I(t,n,`platform`,T),se=I(t,n,`tsconfigRaw`,ae),R=I(t,n,`absPaths`,A);if(r&&e.push(`--legal-comments=${r}`),i!==void 0&&e.push(`--source-root=${i}`),a!==void 0&&e.push(`--sources-content=${a}`),o&&e.push(`--target=${S(Array.isArray(o)?o:[o],`target`)}`),s&&e.push(`--format=${s}`),c&&e.push(`--global-name=${c}`),L&&e.push(`--platform=${L}`),se&&e.push(`--tsconfig-raw=${typeof se==`string`?se:JSON.stringify(se)}`),f&&e.push(`--minify`),p&&e.push(`--minify-syntax`),m&&e.push(`--minify-whitespace`),h&&e.push(`--minify-identifiers`),g&&e.push(`--line-limit=${g}`),y&&e.push(`--charset=${y}`),b!==void 0&&e.push(`--tree-shaking=${b}`),ee&&e.push(`--ignore-annotations`),_)for(let t of _)e.push(`--drop:${z(t,`drop`)}`);if(v&&e.push(`--drop-labels=${S(v,`drop label`)}`),R&&e.push(`--abs-paths=${S(R,`abs paths`)}`),l&&e.push(`--mangle-props=${X(l)}`),u&&e.push(`--reserve-props=${X(u)}`),d!==void 0&&e.push(`--mangle-quoted=${d}`),te&&e.push(`--jsx=${te}`),C&&e.push(`--jsx-factory=${C}`),O&&e.push(`--jsx-fragment=${O}`),ne&&e.push(`--jsx-import-source=${ne}`),k&&e.push(`--jsx-dev`),re&&e.push(`--jsx-side-effects`),M)for(let t in M){if(t.indexOf(`=`)>=0)throw Error(`Invalid define: ${t}`);e.push(`--define:${t}=${z(M[t],`define`,t)}`)}if(ie)for(let t in ie){if(t.indexOf(`=`)>=0)throw Error(`Invalid log override: ${t}`);e.push(`--log-override:${t}=${z(ie[t],`log override`,t)}`)}if(N)for(let t in N){if(t.indexOf(`=`)>=0)throw Error(`Invalid supported: ${t}`);let n=N[t];if(typeof n!=`boolean`)throw Error(`Expected value for supported ${x(t)} to be a boolean, got ${typeof n} instead`);e.push(`--supported:${t}=${n}`)}if(oe)for(let t of oe)e.push(`--pure:${z(t,`pure`)}`);F&&e.push(`--keep-names`)}function le(e,t,n,r,i){let a=[],o=[],s=Object.create(null),c=null,l=null;R(a,t,s,n,r),ce(a,t,s);let u=I(t,s,`sourcemap`,N),d=I(t,s,`bundle`,w),f=I(t,s,`splitting`,w),m=I(t,s,`preserveSymlinks`,w),h=I(t,s,`metafile`,w),g=I(t,s,`outfile`,T),_=I(t,s,`outdir`,T),v=I(t,s,`outbase`,T),y=I(t,s,`tsconfig`,T),b=I(t,s,`resolveExtensions`,A),x=I(t,s,`nodePaths`,A),ee=I(t,s,`mainFields`,A),te=I(t,s,`conditions`,A),C=I(t,s,`external`,A),E=I(t,s,`packages`,T),D=I(t,s,`alias`,j),O=I(t,s,`loader`,j),ne=I(t,s,`outExtension`,j),k=I(t,s,`publicPath`,T),M=I(t,s,`entryNames`,T),ie=I(t,s,`chunkNames`,T),ae=I(t,s,`assetNames`,T),P=I(t,s,`inject`,A),F=I(t,s,`banner`,j),le=I(t,s,`footer`,j),B=I(t,s,`entryPoints`,re),ue=I(t,s,`absWorkingDir`,T),V=I(t,s,`stdin`,j),H=I(t,s,`write`,w)??i,de=I(t,s,`allowOverwrite`,w),fe=I(t,s,`mangleCache`,j);if(s.plugins=!0,L(t,s,`in ${e}() call`),u&&a.push(`--sourcemap${u===!0?``:`=${u}`}`),d&&a.push(`--bundle`),de&&a.push(`--allow-overwrite`),f&&a.push(`--splitting`),m&&a.push(`--preserve-symlinks`),h&&a.push(`--metafile`),g&&a.push(`--outfile=${g}`),_&&a.push(`--outdir=${_}`),v&&a.push(`--outbase=${v}`),y&&a.push(`--tsconfig=${y}`),E&&a.push(`--packages=${E}`),b&&a.push(`--resolve-extensions=${S(b,`resolve extension`)}`),k&&a.push(`--public-path=${k}`),M&&a.push(`--entry-names=${M}`),ie&&a.push(`--chunk-names=${ie}`),ae&&a.push(`--asset-names=${ae}`),ee&&a.push(`--main-fields=${S(ee,`main field`)}`),te&&a.push(`--conditions=${S(te,`condition`)}`),C)for(let e of C)a.push(`--external:${z(e,`external`)}`);if(D)for(let e in D){if(e.indexOf(`=`)>=0)throw Error(`Invalid package name in alias: ${e}`);a.push(`--alias:${e}=${z(D[e],`alias`,e)}`)}if(F)for(let e in F){if(e.indexOf(`=`)>=0)throw Error(`Invalid banner file type: ${e}`);a.push(`--banner:${e}=${z(F[e],`banner`,e)}`)}if(le)for(let e in le){if(e.indexOf(`=`)>=0)throw Error(`Invalid footer file type: ${e}`);a.push(`--footer:${e}=${z(le[e],`footer`,e)}`)}if(P)for(let e of P)a.push(`--inject:${z(e,`inject`)}`);if(O)for(let e in O){if(e.indexOf(`=`)>=0)throw Error(`Invalid loader extension: ${e}`);a.push(`--loader:${e}=${z(O[e],`loader`,e)}`)}if(ne)for(let e in ne){if(e.indexOf(`=`)>=0)throw Error(`Invalid out extension: ${e}`);a.push(`--out-extension:${e}=${z(ne[e],`out extension`,e)}`)}if(B){if(Array.isArray(B))for(let e=0,t=B.length;e<t;e++){let t=B[e];if(typeof t==`object`&&t){let n=Object.create(null),r=I(t,n,`in`,T),i=I(t,n,`out`,T);if(L(t,n,`in entry point at index `+e),r===void 0)throw Error(`Missing property "in" for entry point at index `+e);if(i===void 0)throw Error(`Missing property "out" for entry point at index `+e);o.push([i,r])}else o.push([``,z(t,`entry point at index `+e)])}else for(let e in B)o.push([e,z(B[e],`entry point`,e)])}if(V){let e=Object.create(null),t=I(V,e,`contents`,oe),n=I(V,e,`resolveDir`,T),r=I(V,e,`sourcefile`,T),i=I(V,e,`loader`,T);L(V,e,`in "stdin" object`),r&&a.push(`--sourcefile=${r}`),i&&a.push(`--loader=${i}`),n&&(l=n),typeof t==`string`?c=p(t):t instanceof Uint8Array&&(c=t)}let U=[];if(x)for(let e of x)e+=``,U.push(e);return{entries:o,flags:a,write:H,stdinContents:c,stdinResolveDir:l,absWorkingDir:ue,nodePaths:U,mangleCache:se(fe)}}function B(e,t,n,r){let i=[],a=Object.create(null);R(i,t,a,n,r),ce(i,t,a);let o=I(t,a,`sourcemap`,N),s=I(t,a,`sourcefile`,T),c=I(t,a,`loader`,T),l=I(t,a,`banner`,T),u=I(t,a,`footer`,T),d=I(t,a,`mangleCache`,j);return L(t,a,`in ${e}() call`),o&&i.push(`--sourcemap=${o===!0?`external`:o}`),s&&i.push(`--sourcefile=${s}`),c&&i.push(`--loader=${c}`),l&&i.push(`--banner=${l}`),u&&i.push(`--footer=${u}`),{flags:i,mangleCache:se(d)}}function ue(e){let t={},n={didClose:!1,reason:``},r={},i=0,a=0,o=new Uint8Array(16384),s=0,l=e=>{let t=s+e.length;if(t>o.length){let e=new Uint8Array(t*2);e.set(o),o=e}o.set(e,s),s+=e.length;let n=0;for(;n+4<=s;){let e=g(o,n);if(n+4+e>s)break;n+=4,y(o.subarray(n,n+e)),n+=e}n>0&&(o.copyWithin(0,n,s),s-=n)},f=e=>{n.didClose=!0,e&&(n.reason=`: `+(e.message||e));let t=`The service was stopped`+n.reason;for(let e in r)r[e](t,null);r={}},m=(t,a,o)=>{if(n.didClose)return o(`The service is no longer running`+n.reason,null);let s=i++;r[s]=(e,n)=>{try{o(e,n)}finally{t&&t.unref()}},t&&t.ref(),e.writeToStdin(u({id:s,isRequest:!0,value:a}))},h=(t,r)=>{if(n.didClose)throw Error(`The service is no longer running`+n.reason);e.writeToStdin(u({id:t,isRequest:!1,value:r}))},_=(n,r)=>c(null,null,function*(){try{if(r.command===`ping`){h(n,{});return}if(typeof r.key==`number`){let e=t[r.key];if(!e)return;let i=e[r.command];if(i){yield i(n,r);return}}throw Error(`Invalid command: `+r.command)}catch(t){let r=[U(t,e,null,void 0,``)];try{h(n,{errors:r})}catch{}}}),v=!0,y=e=>{if(v){v=!1;let t=String.fromCharCode(...e);if(t!==`0.28.2`)throw Error(`Cannot start service: Host version "0.28.2" does not match binary version ${x(t)}`);return}let t=d(e);if(t.isRequest)_(t.id,t.value);else{let e=r[t.id];delete r[t.id],t.value.error?e(t.value.error,{}):e(null,t.value)}};return{readFromStdout:l,afterClose:f,service:{buildOrContext:({callName:n,refs:r,options:i,isTTY:o,defaultWD:s,callback:c})=>{let l=0,u=a++,d={},f={ref(){++l===1&&r&&r.ref()},unref(){--l===0&&(delete t[u],r&&r.unref())}};t[u]=d,f.ref(),V(n,u,m,h,f,e,d,i,o,s,(e,t)=>{try{c(e,t)}finally{f.unref()}})},transform:({callName:t,refs:n,input:r,options:i,isTTY:a,fs:o,callback:s})=>{let c=de(),l=l=>{try{if(typeof r!=`string`&&!(r instanceof Uint8Array))throw Error(`The input to "transform" must be a string or a Uint8Array`);let{flags:e,mangleCache:u}=B(t,i,a,te),d={command:`transform`,flags:e,inputFS:l!==null,input:l===null?typeof r==`string`?p(r):r:p(l)};u&&(d.mangleCache=u),m(n,d,(e,t)=>{if(e)return s(Error(e),null);let n=pe(t.errors,c),r=pe(t.warnings,c),i=1,a=()=>{if(--i===0){let e={warnings:r,code:t.code,map:t.map,mangleCache:void 0,legalComments:void 0};`legalComments`in t&&(e.legalComments=t?.legalComments),t.mangleCache&&(e.mangleCache=t?.mangleCache),s(null,e)}};if(n.length>0)return s(G(`Transform failed`,n,r),null);t.codeFS&&(i++,o.readFile(t.code,(e,n)=>{e===null?(t.code=n,a()):s(e,null)})),t.mapFS&&(i++,o.readFile(t.map,(e,n)=>{e===null?(t.map=n,a()):s(e,null)})),a()})}catch(t){let r=[];try{R(r,i,{},a,te)}catch{}let o=U(t,e,c,void 0,``);m(n,{command:`error`,flags:r,error:o},()=>{o.detail=c.load(o.detail),s(G(`Transform failed`,[o],[]),null)})}};if((typeof r==`string`||r instanceof Uint8Array)&&r.length>1048576){let e=l;l=()=>o.writeFile(r,e)}l(null)},formatMessages:({callName:e,refs:t,messages:n,options:r,callback:i})=>{if(!r)throw Error(`Missing second argument in ${e}() call`);let a={},o=I(r,a,`kind`,T),s=I(r,a,`color`,w),c=I(r,a,`terminalWidth`,D),l=I(r,a,`logStyle`,T);if(L(r,a,`in ${e}() call`),o===void 0)throw Error(`Missing "kind" in ${e}() call`);if(o!==`error`&&o!==`warning`)throw Error(`Expected "kind" to be "error" or "warning" in ${e}() call`);let u={command:`format-msgs`,messages:q(n,`messages`,null,``,c),isWarning:o===`warning`};s!==void 0&&(u.color=s),c!==void 0&&(u.terminalWidth=c),l!==void 0&&(u.logStyle=l),m(t,u,(e,t)=>{if(e)return i(Error(e),null);i(null,t.messages)})},analyzeMetafile:({callName:e,refs:t,metafile:n,options:r,callback:i})=>{r===void 0&&(r={});let a={},o=I(r,a,`color`,w),s=I(r,a,`verbose`,w);L(r,a,`in ${e}() call`);let c={command:`analyze-metafile`,metafile:n};o!==void 0&&(c.color=o),s!==void 0&&(c.verbose=s),m(t,c,(e,t)=>{if(e)return i(Error(e),null);i(null,t.result)})}}}}function V(e,t,n,r,i,a,o,s,c,l,u){let d=de(),f=e===`context`,p=(e,t)=>{let r=[];try{R(r,s,{},c,ee)}catch{}let o=U(e,a,d,void 0,t);n(i,{command:`error`,flags:r,error:o},()=>{o.detail=d.load(o.detail),u(G(f?`Context failed`:`Build failed`,[o],[]),null)})},h;if(typeof s==`object`){let e=s.plugins;if(e!==void 0){if(!Array.isArray(e))return p(Error(`"plugins" must be an array`),``);h=e}}if(h&&h.length>0){if(a.isSync)return p(Error(`Cannot use plugins in synchronous API calls`),``);H(t,n,r,i,a,o,s,h,d).then(e=>{if(!e.ok)return p(e.error,e.pluginName);try{g(e.requestPlugins,e.runOnEndCallbacks,e.scheduleOnDisposeCallbacks)}catch(e){p(e,``)}},e=>p(e,``));return}try{g(null,(e,t)=>t([],[]),()=>{})}catch(e){p(e,``)}function g(p,h,g){let{entries:_,flags:v,write:y,stdinContents:b,stdinResolveDir:x,absWorkingDir:te,nodePaths:S,mangleCache:C}=le(e,s,c,ee,a.hasFS);if(y&&!a.hasFS)throw Error(`The "write" option is unavailable in this environment`);let w={command:`build`,key:t,entries:_,flags:v,write:y,stdinContents:b,stdinResolveDir:x,absWorkingDir:te||l,nodePaths:S,context:f};p&&(w.plugins=p),C&&(w.mangleCache=C);let E=(e,t)=>{let n={errors:pe(e.errors,d),warnings:pe(e.warnings,d),outputFiles:void 0,metafile:void 0,mangleCache:void 0},r=n.errors.slice(),i=n.warnings.slice();e.outputFiles&&(n.outputFiles=e.outputFiles.map(me)),e.metafile&&e.metafile.length&&(n.metafile=Z(e.metafile)),e.mangleCache&&(n.mangleCache=e.mangleCache),e.writeToStdout!==void 0&&console.log(m(e.writeToStdout).replace(/\n$/,``)),h(n,(e,a)=>{if(r.length>0||e.length>0)return t(G(`Build failed`,r.concat(e),i.concat(a)),null,e,a);t(null,n,e,a)})},k,A;f&&(o[`on-end`]=(e,t)=>new Promise(n=>{E(t,(t,i,a,o)=>{let s={errors:a,warnings:o};A&&A(t,i),k=void 0,A=void 0,r(e,s),n()})})),n(i,w,(e,s)=>{if(e)return u(Error(e),null);if(!f)return E(s,(e,t)=>(g(),u(e,t)));if(s.errors.length>0)return u(G(`Context failed`,s.errors,s.warnings),null);let c=!1;i.ref(),u(null,{rebuild:()=>k||=new Promise((e,r)=>{let a;A=(t,n)=>{a||=()=>t?r(t):e(n)};let o=()=>{n(i,{command:`rebuild`,key:t},(e,t)=>{e?r(Error(e)):a?a():o()})};o()}),watch:(e={})=>new Promise((r,o)=>{if(!a.hasFS)throw Error(`Cannot use the "watch" API in this environment`);let s={},c=I(e,s,`delay`,D);L(e,s,`in watch() call`);let l={command:`watch`,key:t};c&&(l.delay=c),n(i,l,e=>{e?o(Error(e)):r(void 0)})}),serve:(e={})=>new Promise((s,c)=>{if(!a.hasFS)throw Error(`Cannot use the "serve" API in this environment`);let l={},u=I(e,l,`port`,O),d=I(e,l,`host`,T),f=I(e,l,`servedir`,T),p=I(e,l,`keyfile`,T),m=I(e,l,`certfile`,T),h=I(e,l,`fallback`,T),g=I(e,l,`cors`,j),_=I(e,l,`onRequest`,ne);L(e,l,`in serve() call`);let v={command:`serve`,key:t,onRequest:!!_};if(u!==void 0&&(v.port=u),d!==void 0&&(v.host=d),f!==void 0&&(v.servedir=f),p!==void 0&&(v.keyfile=p),m!==void 0&&(v.certfile=m),h!==void 0&&(v.fallback=h),g){let e={},t=I(g,e,`origin`,P);L(g,e,`on "cors" object`),Array.isArray(t)?v.corsOrigin=t:t!==void 0&&(v.corsOrigin=[t])}n(i,v,(e,t)=>{if(e)return c(Error(e));_&&(o[`serve-request`]=(e,t)=>{_(t.args),r(e,{})}),s(t)})}),cancel:()=>new Promise(e=>{if(c)return e();n(i,{command:`cancel`,key:t},()=>{e()})}),dispose:()=>new Promise(e=>{if(c)return e();c=!0,n(i,{command:`dispose`,key:t},()=>{e(),g(),i.unref()})})})})}}var H=(e,t,n,r,i,a,o,s,l)=>c(null,null,function*(){let u=[],d=[],f={},m={},h=[],g=0,_=0,v=[],y=!1;s=[...s];for(let n of s){let a={};if(typeof n!=`object`)throw Error(`Plugin at index ${_} must be an object`);let s=I(n,a,`name`,T);if(typeof s!=`string`||s===``)throw Error(`Plugin at index ${_} is missing a name`);try{let c=I(n,a,`setup`,ne);if(typeof c!=`function`)throw Error(`Plugin is missing a setup function`);L(n,a,`on plugin ${x(s)}`);let p={name:s,onStart:!1,onEnd:!1,onResolve:[],onLoad:[]};_++;let b=c({initialOptions:o,resolve:(n,i={})=>{if(!y)throw Error(`Cannot call "resolve" before plugin setup has completed`);if(typeof n!=`string`)throw Error(`The path to resolve must be a string`);let a=Object.create(null),o=I(i,a,`pluginName`,T),c=I(i,a,`importer`,T),u=I(i,a,`namespace`,T),d=I(i,a,`resolveDir`,T),f=I(i,a,`kind`,T),p=I(i,a,`pluginData`,C),m=I(i,a,`with`,j);return L(i,a,`in resolve() call`),new Promise((i,a)=>{let h={command:`resolve`,path:n,key:e,pluginName:s};if(o!=null&&(h.pluginName=o),c!=null&&(h.importer=c),u!=null&&(h.namespace=u),d!=null&&(h.resolveDir=d),f!=null)h.kind=f;else throw Error(`Must specify "kind" when calling "resolve"`);p!=null&&(h.pluginData=l.store(p)),m!=null&&(h.with=Y(m,`with`)),t(r,h,(e,t)=>{e===null?i({errors:pe(t.errors,l),warnings:pe(t.warnings,l),path:t.path,external:t.external,sideEffects:t.sideEffects,namespace:t.namespace,suffix:t.suffix,pluginData:l.load(t.pluginData)}):a(Error(e))})})},onStart(e){let t=fe(Error(`This error came from the "onStart" callback registered here:`),i,`onStart`);u.push({name:s,callback:e,note:t}),p.onStart=!0},onEnd(e){let t=fe(Error(`This error came from the "onEnd" callback registered here:`),i,`onEnd`);d.push({name:s,callback:e,note:t}),p.onEnd=!0},onResolve(e,t){let n=fe(Error(`This error came from the "onResolve" callback registered here:`),i,`onResolve`),r={},a=I(e,r,`filter`,E),o=I(e,r,`namespace`,T);if(L(e,r,`in onResolve() call for plugin ${x(s)}`),a==null)throw Error(`onResolve() call is missing a filter`);let c=g++;f[c]={name:s,callback:t,note:n},p.onResolve.push({id:c,filter:X(a),namespace:o||``})},onLoad(e,t){let n=fe(Error(`This error came from the "onLoad" callback registered here:`),i,`onLoad`),r={},a=I(e,r,`filter`,E),o=I(e,r,`namespace`,T);if(L(e,r,`in onLoad() call for plugin ${x(s)}`),a==null)throw Error(`onLoad() call is missing a filter`);let c=g++;m[c]={name:s,callback:t,note:n},p.onLoad.push({id:c,filter:X(a),namespace:o||``})},onDispose(e){h.push(e)},esbuild:i.esbuild});b&&(yield b),v.push(p)}catch(e){return{ok:!1,error:e,pluginName:s}}}a[`on-start`]=(e,t)=>c(null,null,function*(){l.clear();let t={errors:[],warnings:[]};yield Promise.all(u.map(e=>c(null,[e],function*({name:e,callback:n,note:r}){try{let r=yield n();if(r!=null){if(typeof r!=`object`)throw Error(`Expected onStart() callback in plugin ${x(e)} to return an object`);let n={},i=I(r,n,`errors`,k),a=I(r,n,`warnings`,k);L(r,n,`from onStart() callback in plugin ${x(e)}`),i!=null&&t.errors.push(...q(i,`errors`,l,e,void 0)),a!=null&&t.warnings.push(...q(a,`warnings`,l,e,void 0))}}catch(n){t.errors.push(U(n,i,l,r&&r(),e))}}))),n(e,t)}),a[`on-resolve`]=(e,t)=>c(null,null,function*(){let r={},a=``,o,s;for(let e of t.ids)try{({name:a,callback:o,note:s}=f[e]);let n=yield o({path:t.path,importer:t.importer,namespace:t.namespace,resolveDir:t.resolveDir,kind:t.kind,pluginData:l.load(t.pluginData),with:t.with});if(n!=null){if(typeof n!=`object`)throw Error(`Expected onResolve() callback in plugin ${x(a)} to return an object`);let t={},i=I(n,t,`pluginName`,T),o=I(n,t,`path`,T),s=I(n,t,`namespace`,T),c=I(n,t,`suffix`,T),u=I(n,t,`external`,w),d=I(n,t,`sideEffects`,w),f=I(n,t,`pluginData`,C),p=I(n,t,`errors`,k),m=I(n,t,`warnings`,k),h=I(n,t,`watchFiles`,A),g=I(n,t,`watchDirs`,A);L(n,t,`from onResolve() callback in plugin ${x(a)}`),r.id=e,i!=null&&(r.pluginName=i),o!=null&&(r.path=o),s!=null&&(r.namespace=s),c!=null&&(r.suffix=c),u!=null&&(r.external=u),d!=null&&(r.sideEffects=d),f!=null&&(r.pluginData=l.store(f)),p!=null&&(r.errors=q(p,`errors`,l,a,void 0)),m!=null&&(r.warnings=q(m,`warnings`,l,a,void 0)),h!=null&&(r.watchFiles=J(h,`watchFiles`)),g!=null&&(r.watchDirs=J(g,`watchDirs`));break}}catch(t){r={id:e,errors:[U(t,i,l,s&&s(),a)]};break}n(e,r)}),a[`on-load`]=(e,t)=>c(null,null,function*(){let r={},a=``,o,s;for(let e of t.ids)try{({name:a,callback:o,note:s}=m[e]);let n=yield o({path:t.path,namespace:t.namespace,suffix:t.suffix,pluginData:l.load(t.pluginData),with:t.with});if(n!=null){if(typeof n!=`object`)throw Error(`Expected onLoad() callback in plugin ${x(a)} to return an object`);let t={},i=I(n,t,`pluginName`,T),o=I(n,t,`contents`,oe),s=I(n,t,`resolveDir`,T),c=I(n,t,`pluginData`,C),u=I(n,t,`loader`,T),d=I(n,t,`errors`,k),f=I(n,t,`warnings`,k),m=I(n,t,`watchFiles`,A),h=I(n,t,`watchDirs`,A);L(n,t,`from onLoad() callback in plugin ${x(a)}`),r.id=e,i!=null&&(r.pluginName=i),o instanceof Uint8Array?r.contents=o:o!=null&&(r.contents=p(o)),s!=null&&(r.resolveDir=s),c!=null&&(r.pluginData=l.store(c)),u!=null&&(r.loader=u),d!=null&&(r.errors=q(d,`errors`,l,a,void 0)),f!=null&&(r.warnings=q(f,`warnings`,l,a,void 0)),m!=null&&(r.watchFiles=J(m,`watchFiles`)),h!=null&&(r.watchDirs=J(h,`watchDirs`));break}}catch(t){r={id:e,errors:[U(t,i,l,s&&s(),a)]};break}n(e,r)});let b=(e,t)=>t([],[]);return d.length>0&&(b=(e,t)=>{c(null,null,function*(){let n=[],r=[];for(let{name:t,callback:a,note:o}of d){let s,c;try{let n=yield a(e);if(n!=null){if(typeof n!=`object`)throw Error(`Expected onEnd() callback in plugin ${x(t)} to return an object`);let e={},r=I(n,e,`errors`,k),i=I(n,e,`warnings`,k);L(n,e,`from onEnd() callback in plugin ${x(t)}`),r!=null&&(s=q(r,`errors`,l,t,void 0)),i!=null&&(c=q(i,`warnings`,l,t,void 0))}}catch(e){s=[U(e,i,l,o&&o(),t)]}if(s){n.push(...s);try{e.errors.push(...s)}catch{}}if(c){r.push(...c);try{e.warnings.push(...c)}catch{}}}t(n,r)})}),y=!0,{ok:!0,requestPlugins:v,runOnEndCallbacks:b,scheduleOnDisposeCallbacks:()=>{for(let e of h)setTimeout(()=>e(),0)}}});function de(){let e=new Map,t=0;return{clear(){e.clear()},load(t){return e.get(t)},store(n){if(n===void 0)return-1;let r=t++;return e.set(r,n),r}}}function fe(e,t,n){let r,i=!1;return()=>{if(i)return r;i=!0;try{let i=(e.stack+``).split(`
`);i.splice(1,1);let a=W(t,i,n);if(a)return r={text:e.message,location:a}}catch{}}}function U(e,t,n,r,i){let a=`Internal error`,o=null;try{a=(e&&e.message||e)+``}catch{}try{o=W(t,(e.stack+``).split(`
`),``)}catch{}return{id:``,pluginName:i,text:a,location:o,notes:r?[r]:[],detail:n?n.store(e):-1}}function W(e,t,n){let r=`    at `;if(e.readFileSync&&!t[0].startsWith(r)&&t[1].startsWith(r))for(let i=1;i<t.length;i++){let a=t[i];if(a.startsWith(r))for(a=a.slice(7);;){let r=/^(?:new |async )?\S+ \((.*)\)$/.exec(a);if(r)a=r[1];else if(r=/^eval at \S+ \((.*)\)(?:, \S+:\d+:\d+)?$/.exec(a))a=r[1];else{if(r=/^(\S+):(\d+):(\d+)$/.exec(a)){let i;try{i=e.readFileSync(r[1],`utf8`)}catch{break}let a=i.split(/\r\n|\r|\n|\u2028|\u2029/)[r[2]-1]||``,o=r[3]-1,s=a.slice(o,o+n.length)===n?n.length:0;return{file:r[1],namespace:`file`,line:+r[2],column:p(a.slice(0,o)).length,length:p(a.slice(o,o+s)).length,lineText:a+`
`+t.slice(1).join(`
`),suggestion:``}}break}}}return null}function G(e,t,n){e+=t.length<1?``:` with ${t.length} error${t.length<2?``:`s`}:`+t.slice(0,6).map((e,t)=>{if(t===5)return`
...`;if(!e.location)return`
error: ${e.text}`;let{file:n,line:r,column:i}=e.location;return`
${n}:${r}:${i}: ERROR: ${e.pluginName?`[plugin: ${e.pluginName}] `:``}${e.text}`}).join(``);let r=Error(e);for(let[e,i]of[[`errors`,t],[`warnings`,n]])Object.defineProperty(r,e,{configurable:!0,enumerable:!0,get:()=>i,set:t=>Object.defineProperty(r,e,{configurable:!0,enumerable:!0,value:t})});return r}function pe(e,t){for(let n of e)n.detail=t.load(n.detail);return e}function K(e,t,n){if(e==null)return null;let r={},i=I(e,r,`file`,T),a=I(e,r,`namespace`,T),o=I(e,r,`line`,D),s=I(e,r,`column`,D),c=I(e,r,`length`,D),l=I(e,r,`lineText`,T),u=I(e,r,`suggestion`,T);if(L(e,r,t),l){let e=l.slice(0,(s&&s>0?s:0)+(c&&c>0?c:0)+(n&&n>0?n:80));!/[\x7F-\uFFFF]/.test(e)&&!/\n/.test(l)&&(l=e)}return{file:i||``,namespace:a||``,line:o||0,column:s||0,length:c||0,lineText:l||``,suggestion:u||``}}function q(e,t,n,r,i){let a=[],o=0;for(let s of e){let e={},c=I(s,e,`id`,T),l=I(s,e,`pluginName`,T),u=I(s,e,`text`,T),d=I(s,e,`location`,ie),f=I(s,e,`notes`,k),p=I(s,e,`detail`,C),m=`in element ${o} of "${t}"`;L(s,e,m);let h=[];if(f)for(let e of f){let t={},n=I(e,t,`text`,T),r=I(e,t,`location`,ie);L(e,t,m),h.push({text:n||``,location:K(r,m,i)})}a.push({id:c||``,pluginName:l||r,text:u||``,location:K(d,m,i),notes:h,detail:n?n.store(p):-1}),o++}return a}function J(e,t){let n=[];for(let r of e){if(typeof r!=`string`)throw Error(`${x(t)} must be an array of strings`);n.push(r)}return n}function Y(e,t){let n=Object.create(null);for(let r in e){let i=e[r];if(typeof i!=`string`)throw Error(`key ${x(r)} in object ${x(t)} must be a string`);n[r]=i}return n}function me({path:e,contents:t,hash:n}){let r=null;return{path:e,contents:t,hash:n,get text(){let e=this.contents;return(r===null||e!==t)&&(t=e,r=m(e)),r}}}function X(e){let t=e.source;return e.flags&&(t=`(?${e.flags})${t}`),t}function Z(e){let t;try{t=m(e)}catch{return b(e)}return JSON.parse(t)}var he=`0.28.2`,ge=e=>lt().build(e),_e=e=>lt().context(e),Q=(e,t)=>lt().transform(e,t),et=(e,t)=>lt().formatMessages(e,t),tt=(e,t)=>lt().analyzeMetafile(e,t),nt=()=>{throw Error(`The "buildSync" API only works in node`)},rt=()=>{throw Error(`The "transformSync" API only works in node`)},it=()=>{throw Error(`The "formatMessagesSync" API only works in node`)},$=()=>{throw Error(`The "analyzeMetafileSync" API only works in node`)},at=()=>(st&&st(),Promise.resolve()),ot,st,ct,lt=()=>{if(ct)return ct;throw Error(ot?`You need to wait for the promise returned from "initialize" to be resolved before calling this`:`You need to call "initialize" before calling this`)},ut=e=>{e=function(e){let t=Object.create(null),n=I(e,t,`wasmURL`,F),r=I(e,t,`wasmModule`,M),i=I(e,t,`worker`,w);return L(e,t,`in initialize() call`),{wasmURL:n,wasmModule:r,worker:i}}(e||{});let t=e.wasmURL,n=e.wasmModule,r=e.worker!==!1;if(!t&&!n)throw Error(`Must provide either the "wasmURL" option or the "wasmModule" option`);if(ot)throw Error(`Cannot call "initialize" more than once`);return(ot=dt(t||``,n,r)).catch(()=>{ot=void 0}),ot},dt=(e,t,n)=>c(null,null,function*(){let r,i,a=new Promise(e=>i=e);if(n){let e=new Blob([`onmessage=((postMessage) => {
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
`);return r!=-1&&(console.log(t.substring(0,r)),t=t.substring(r+1)),n.length},write(t,n,r,i,a,o){r!==0||i!==n.length||a!==null?o(e()):o(null,this.writeSync(t,n))},chmod(t,n,r){r(e())},chown(t,n,r,i){i(e())},close(t,n){n(e())},fchmod(t,n,r){r(e())},fchown(t,n,r,i){i(e())},fstat(t,n){n(e())},fsync(e,t){t(null)},ftruncate(t,n,r){r(e())},lchown(t,n,r,i){i(e())},link(t,n,r){r(e())},lstat(t,n){n(e())},mkdir(t,n,r){r(e())},open(t,n,r,i){i(e())},read(t,n,r,i,a,o){o(e())},readdir(t,n){n(e())},readlink(t,n){n(e())},rename(t,n,r){r(e())},rmdir(t,n){n(e())},stat(t,n){n(e())},symlink(t,n,r){r(e())},truncate(t,n,r){r(e())},unlink(t,n){n(e())},utimes(t,n,r,i){i(e())}}}if(r.process||={getuid(){return-1},getgid(){return-1},geteuid(){return-1},getegid(){return-1},getgroups(){throw e()},pid:-1,ppid:-1,umask(){throw e()},cwd(){throw e()},chdir(){throw e()}},r.path||={resolve(...e){return e.join(`/`)}},!r.crypto)throw Error(`globalThis.crypto is not available, polyfill required (crypto.getRandomValues only)`);if(!r.performance)throw Error(`globalThis.performance is not available, polyfill required (performance.now only)`);if(!r.TextEncoder)throw Error(`globalThis.TextEncoder is not available, polyfill required`);if(!r.TextDecoder)throw Error(`globalThis.TextDecoder is not available, polyfill required`);let n=new TextEncoder(`utf-8`),i=new TextDecoder(`utf-8`);r.Go=class{constructor(){this.argv=[`js`],this.env={},this.exit=e=>{e!==0&&console.warn(`exit code:`,e)},this._exitPromise=new Promise(e=>{this._resolveExitPromise=e}),this._pendingEvent=null,this._scheduledTimeouts=new Map,this._nextCallbackTimeoutID=1;let e=(e,t)=>{this.mem.setUint32(e+0,t,!0),this.mem.setUint32(e+4,Math.floor(t/4294967296),!0)},t=e=>this.mem.getUint32(e+0,!0)+this.mem.getInt32(e+4,!0)*4294967296,a=e=>{let t=this.mem.getFloat64(e,!0);if(t===0)return;if(!isNaN(t))return t;let n=this.mem.getUint32(e,!0);return this._values[n]},o=(e,t)=>{let n=0x7ff80000;if(typeof t==`number`&&t!==0){if(isNaN(t)){this.mem.setUint32(e+4,n,!0),this.mem.setUint32(e,0,!0);return}this.mem.setFloat64(e,t,!0);return}if(t===void 0){this.mem.setFloat64(e,0,!0);return}let r=this._ids.get(t);r===void 0&&((r=this._idPool.pop())===void 0&&(r=this._values.length),this._values[r]=t,this._goRefCounts[r]=0,this._ids.set(t,r)),this._goRefCounts[r]++;let i=0;switch(typeof t){case`object`:t!==null&&(i=1);break;case`string`:i=2;break;case`symbol`:i=3;break;case`function`:i=4}this.mem.setUint32(e+4,n|i,!0),this.mem.setUint32(e,r,!0)},s=e=>{let n=t(e+0),r=t(e+8);return new Uint8Array(this._inst.exports.mem.buffer,n,r)},c=e=>{let n=t(e+0),r=t(e+8),i=Array(r);for(let e=0;e<r;e++)i[e]=a(n+e*8);return i},l=e=>{let n=t(e+0),r=t(e+8);return i.decode(new DataView(this._inst.exports.mem.buffer,n,r))},u=(e,t)=>(this._inst.exports.testExport0(),this._inst.exports.testExport(e,t)),d=Date.now()-performance.now();this.importObject={_gotest:{add:(e,t)=>e+t,callExport:u},gojs:{"runtime.wasmExit":e=>{e>>>=0;let t=this.mem.getInt32(e+8,!0);this.exited=!0,delete this._inst,delete this._values,delete this._goRefCounts,delete this._ids,delete this._idPool,this.exit(t)},"runtime.wasmWrite":e=>{e>>>=0;let n=t(e+8),i=t(e+16),a=this.mem.getInt32(e+24,!0);r.fs.writeSync(n,new Uint8Array(this._inst.exports.mem.buffer,i,a))},"runtime.resetMemoryDataView":e=>{e>>>=0,this.mem=new DataView(this._inst.exports.mem.buffer)},"runtime.nanotime1":t=>{t>>>=0,e(t+8,(d+performance.now())*1e6)},"runtime.walltime":t=>{t>>>=0;let n=new Date().getTime();e(t+8,n/1e3),this.mem.setInt32(t+16,n%1e3*1e6,!0)},"runtime.scheduleTimeoutEvent":e=>{e>>>=0;let n=this._nextCallbackTimeoutID;this._nextCallbackTimeoutID++,this._scheduledTimeouts.set(n,setTimeout(()=>{for(this._resume();this._scheduledTimeouts.has(n);)console.warn(`scheduleTimeoutEvent: missed timeout event`),this._resume()},t(e+8))),this.mem.setInt32(e+16,n,!0)},"runtime.clearTimeoutEvent":e=>{e>>>=0;let t=this.mem.getInt32(e+8,!0);clearTimeout(this._scheduledTimeouts.get(t)),this._scheduledTimeouts.delete(t)},"runtime.getRandomData":e=>{e>>>=0,crypto.getRandomValues(s(e+8))},"syscall/js.finalizeRef":e=>{e>>>=0;let t=this.mem.getUint32(e+8,!0);if(this._goRefCounts[t]--,this._goRefCounts[t]===0){let e=this._values[t];this._values[t]=null,this._ids.delete(e),this._idPool.push(t)}},"syscall/js.stringVal":e=>{e>>>=0,o(e+24,l(e+8))},"syscall/js.valueGet":e=>{e>>>=0;let t=Reflect.get(a(e+8),l(e+16));e=this._inst.exports.getsp()>>>0,o(e+32,t)},"syscall/js.valueSet":e=>{e>>>=0,Reflect.set(a(e+8),l(e+16),a(e+32))},"syscall/js.valueDelete":e=>{e>>>=0,Reflect.deleteProperty(a(e+8),l(e+16))},"syscall/js.valueIndex":e=>{e>>>=0,o(e+24,Reflect.get(a(e+8),t(e+16)))},"syscall/js.valueSetIndex":e=>{e>>>=0,Reflect.set(a(e+8),t(e+16),a(e+24))},"syscall/js.valueCall":e=>{e>>>=0;try{let t=a(e+8),n=Reflect.get(t,l(e+16)),r=c(e+32),i=Reflect.apply(n,t,r);e=this._inst.exports.getsp()>>>0,o(e+56,i),this.mem.setUint8(e+64,1)}catch(t){e=this._inst.exports.getsp()>>>0,o(e+56,t),this.mem.setUint8(e+64,0)}},"syscall/js.valueInvoke":e=>{e>>>=0;try{let t=a(e+8),n=c(e+16),r=Reflect.apply(t,void 0,n);e=this._inst.exports.getsp()>>>0,o(e+40,r),this.mem.setUint8(e+48,1)}catch(t){e=this._inst.exports.getsp()>>>0,o(e+40,t),this.mem.setUint8(e+48,0)}},"syscall/js.valueNew":e=>{e>>>=0;try{let t=a(e+8),n=c(e+16),r=Reflect.construct(t,n);e=this._inst.exports.getsp()>>>0,o(e+40,r),this.mem.setUint8(e+48,1)}catch(t){e=this._inst.exports.getsp()>>>0,o(e+40,t),this.mem.setUint8(e+48,0)}},"syscall/js.valueLength":t=>{t>>>=0,e(t+16,parseInt(a(t+8).length))},"syscall/js.valuePrepareString":t=>{t>>>=0;let r=n.encode(String(a(t+8)));o(t+16,r),e(t+24,r.length)},"syscall/js.valueLoadString":e=>{e>>>=0;let t=a(e+8);s(e+16).set(t)},"syscall/js.valueInstanceOf":e=>{e>>>=0,this.mem.setUint8(e+24,+(a(e+8)instanceof a(e+16)))},"syscall/js.copyBytesToGo":t=>{t>>>=0;let n=s(t+8),r=a(t+32);if(!(r instanceof Uint8Array||r instanceof Uint8ClampedArray)){this.mem.setUint8(t+48,0);return}let i=r.subarray(0,n.length);n.set(i),e(t+40,i.length),this.mem.setUint8(t+48,1)},"syscall/js.copyBytesToJS":t=>{t>>>=0;let n=a(t+8),r=s(t+16);if(!(n instanceof Uint8Array||n instanceof Uint8ClampedArray)){this.mem.setUint8(t+48,0);return}let i=r.subarray(0,n.length);n.set(i),e(t+40,i.length),this.mem.setUint8(t+48,1)},debug:e=>{console.log(e)}}}}run(e){return t(this,null,function*(){if(!(e instanceof WebAssembly.Instance))throw Error(`Go.run: WebAssembly.Instance expected`);this._inst=e,this.mem=new DataView(this._inst.exports.mem.buffer),this._values=[NaN,0,null,!0,!1,r,this],this._goRefCounts=Array(this._values.length).fill(1/0),this._ids=new Map([[0,1],[null,2],[!0,3],[!1,4],[r,5],[this,6]]),this._idPool=[],this.exited=!1;let t=4096,i=e=>{let r=t,i=n.encode(e+`\0`);return new Uint8Array(this.mem.buffer,t,i.length).set(i),(t+=i.length)%8!=0&&(t+=8-t%8),r},a=this.argv.length,o=[];this.argv.forEach(e=>{o.push(i(e))}),o.push(0),Object.keys(this.env).sort().forEach(e=>{o.push(i(`${e}=${this.env[e]}`))}),o.push(0);let s=t;if(o.forEach(e=>{this.mem.setUint32(t,e,!0),this.mem.setUint32(t+4,0,!0),t+=8}),t>=12288)throw Error(`total length of command line and environment variables exceeds limit`);this._inst.exports.run(a,s),this.exited&&this._resolveExitPromise(),yield this._exitPromise})}_resume(){if(this.exited)throw Error(`Go program has already exited`);this._inst.exports.resume(),this.exited&&this._resolveExitPromise()}_makeFuncWrapper(e){let t=this;return function(){let n={id:e,this:this,args:arguments};return t._pendingEvent=n,t._resume(),n.result}}}}n=({data:t})=>{let a=new TextDecoder,o=r.fs,s=``;o.writeSync=(t,n)=>{if(t===1)e(n);else if(t===2){s+=a.decode(n);let e=s.split(`
`);e.length>1&&console.log(e.slice(0,-1).join(`
`)),s=e[e.length-1]}else throw Error(`Bad write`);return n.length};let c=[],l,u=0;n=({data:e})=>(e.length>0&&(c.push(e),l&&l()),d),o.read=(e,t,n,r,i,a)=>{if(e!==0||n!==0||r!==t.length||i!==null)throw Error(`Bad read`);if(c.length===0){l=()=>o.read(e,t,n,r,i,a);return}let s=c[0],d=Math.max(0,Math.min(r,s.length-u));t.set(s.subarray(u,u+d),n),(u+=d)===s.length&&(c.shift(),u=0),a(null,d)};let d=new r.Go;return d.argv=[``,`--service=0.28.2`],i(t,d).then(t=>{e(null),d.run(t)},t=>{e(t)}),d};function i(e,n){return t(this,null,function*(){if(e instanceof WebAssembly.Module)return WebAssembly.instantiate(e,n.importObject);let t=yield fetch(e);if(!t.ok)throw Error(`Failed to download ${JSON.stringify(e)}`);if(`instantiateStreaming`in WebAssembly&&/^application\/wasm($|;)/i.test(t.headers.get(`Content-Type`)||``))return(yield WebAssembly.instantiateStreaming(t,n.importObject)).instance;let r=yield t.arrayBuffer();return(yield WebAssembly.instantiate(r,n.importObject)).instance})}return e=>n(e)})(e=>r.onmessage({data:e})),t;r={onmessage:null,postMessage:n=>setTimeout(()=>{try{t=e({data:n})}catch(e){i(e)}}),terminate(){if(t)for(let e of t._scheduledTimeouts.values())clearTimeout(e)}}}let o,s,c=new Promise((e,t)=>{o=e,s=t});r.onmessage=({data:e})=>{r.onmessage=({data:e})=>u(e),e?s(e):o()},r.postMessage(t||new URL(e,location.href).toString());let{readFromStdout:u,service:d}=ue({writeToStdin(e){r.postMessage(e)},isSync:!1,hasFS:!1,esbuild:l});yield c,st=()=>{r.terminate(),ct=st=ot=void 0},ct={build:e=>new Promise((t,n)=>{a.then(n),d.buildOrContext({callName:`build`,refs:null,options:e,isTTY:!1,defaultWD:`/`,callback:(e,r)=>e?n(e):t(r)})}),context:e=>new Promise((t,n)=>{a.then(n),d.buildOrContext({callName:`context`,refs:null,options:e,isTTY:!1,defaultWD:`/`,callback:(e,r)=>e?n(e):t(r)})}),transform:(e,t)=>new Promise((n,r)=>{a.then(r),d.transform({callName:`transform`,refs:null,input:e,options:t||{},isTTY:!1,fs:{readFile(e,t){t(Error(`Internal error`),null)},writeFile(e,t){t(null)}},callback:(e,t)=>e?r(e):n(t)})}),formatMessages:(e,t)=>new Promise((n,r)=>{a.then(r),d.formatMessages({callName:`formatMessages`,refs:null,messages:e,options:t,callback:(e,t)=>e?r(e):n(t)})}),analyzeMetafile:(e,t)=>new Promise((n,r)=>{a.then(r),d.analyzeMetafile({callName:`analyzeMetafile`,refs:null,metafile:typeof e==`string`?e:JSON.stringify(e),options:t,callback:(e,t)=>e?r(e):n(t)})})}}),ft=l})(typeof t==`object`?t:{set exports(e){(typeof self<`u`?self:this).esbuild=e}})}))()),o2={key:0,class:`editor-loading lh-copy`},s2={key:1,class:`flex justify-end`},c2=[`disabled`],l2=U(de({__name:`Playground`,props:se({snippet:{}},{modelValue:{},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=e,n=c(e,`modelValue`),{isDark:i}=ae(),o=a(!0),s=t.snippet.split(`.`).pop(),l=s===`css`,u=s===`mts`,d=s===`html`;if(s!==`html`&&s!==`css`&&s!==`mts`)throw Error(`Playground: unsupported extension "${s}".`);let p=u?`typescript`:s,m=t.snippet.slice(0,-s.length-1),h=ly[s].original[m],g=0,_=!1;if(h===void 0)throw Error(`Playground: snippet "${t.snippet}" was not found.`);n.value=h;let v;async function y(e){let t=++g;try{await(v??=a2.initialize({wasmURL:it}));let n=await a2.transform(e,{loader:`ts`,target:`esnext`,format:`esm`});if(t!==g)return;let r=URL.createObjectURL(new Blob([n.code],{type:`text/javascript`}));try{let e=await import(r);if(t!==g)return;let n=Reflect.get(e,`default`);typeof n==`function`&&(ly.mts.live[m]=n)}finally{URL.revokeObjectURL(r)}}catch{}}return r(n,e=>{d?ly.html.live[m]=e??h:u&&_&&y(e??h)}),N(()=>{u&&(_=!0,y(h))}),ge(()=>{_=!1,g++}),(e,t)=>{let r=Q(`MonacoEditor`),a=Q(`ClientOnly`);return P(),B(C,null,[X(`div`,null,[o.value?(P(),B(`div`,o2,[...t[3]||=[X(`span`,{class:`spinner`},null,-1),G(` Initializing editor... `,-1)]])):J(``,!0),o.value?J(``,!0):(P(),B(`div`,s2,[X(`button`,{disabled:n.value===f(h),class:`btn ma2`,onClick:t[0]||=e=>n.value=f(h)},` Reset `,8,c2)])),Y(a,null,{default:x(()=>[Y(r,{modelValue:n.value,"onUpdate:modelValue":t[1]||=e=>n.value=e,onMount:t[2]||=e=>o.value=!1,language:f(p),theme:f(i)?`vs-dark`:`vs`,height:`500px`},null,8,[`modelValue`,`language`,`theme`])]),_:1})]),l?(P(),W(O(`style`),{key:0,textContent:n.value},null,8,[`textContent`])):J(``,!0)],64)}}}),[[`__scopeId`,`data-v-b500948d`]]),u2=Symbol(`addTab`),d2=Symbol(`updateTab`),f2=Symbol(`deleteTab`),p2=Symbol(`tabsProvider`);function m2(e,t){let n=F(e,t);if(typeof n>`u`)throw Error(`Could not resolve ${e.description}`);return n}var h2=[`data-tab-id`,`aria-hidden`],g2=de({__name:`Tab`,props:{panelClass:{default:`tabs-component-panel`},id:{default:void 0},name:null,prefix:{default:``},suffix:{default:``},isDisabled:{type:Boolean,default:!1},navItemClass:{default:void 0},navItemLinkClass:{default:void 0}},setup(e,{expose:t}){let n=e,i=a(!1),s=m2(p2),c=m2(u2),l=m2(d2),u=m2(f2),d=n.prefix+n.name+n.suffix,p=n.id?n.id:n.name.toLowerCase().replace(/ /g,`-`),m=p+`-pane`,h=I(()=>`#`+(n.isDisabled?``:p));return r(()=>s.activeTabHash,()=>{i.value=h.value===s.activeTabHash}),r(()=>Object.assign({},n),()=>{l(p,{name:n.name,header:n.prefix+n.name+n.suffix,isDisabled:n.isDisabled,hash:h.value,index:s.tabs.length,computedId:p,paneId:m,navItemClass:n.navItemClass,navItemLinkClass:n.navItemLinkClass})}),le(()=>{c({name:n.name,header:d,isDisabled:n.isDisabled,hash:h.value,index:s.tabs.length,computedId:p,paneId:m,navItemClass:n.navItemClass,navItemLinkClass:n.navItemLinkClass})}),z(()=>{u(p)}),t({header:d,computedId:p,paneId:m,hash:h,isActive:i}),(t,n)=>S((P(),B(`section`,{ref:`tab`,id:m,"data-tab-id":f(p),"aria-hidden":!i.value,class:_(e.panelClass),role:`tabpanel`,tabindex:`-1`},[o(t.$slots,`default`)],10,h2)),[[M,i.value]])}}),_2=new class{get(e){let t=localStorage.getItem(e);if(t===null)return null;let n=JSON.parse(t);return n?new Date(n.expires)<new Date?(localStorage.removeItem(e),null):n.value:null}set(e,t,n){let r=new Date().getTime(),i=new Date(r+n*6e4);localStorage.setItem(e,JSON.stringify({value:t,expires:i}))}},e4=[`id`],t4=[`aria-controls`,`aria-selected`,`href`,`onClick`,`innerHTML`],n4=de({__name:`Tabs`,props:{id:{default:void 0},cacheLifetime:{default:5},options:{default:()=>({useUrlFragment:!0,defaultTabHash:void 0,storageKey:void 0})},wrapperClass:{default:`tabs-component`},panelsWrapperClass:{default:`tabs-component-panels`},navClass:{default:`tabs-component-tabs`},navItemClass:{default:`tabs-component-tab`},navItemDisabledClass:{default:`is-disabled`},navItemActiveClass:{default:`is-active`},navItemInactiveClass:{default:`is-inactive`},navItemLinkClass:{default:`tabs-component-tab-a`},navItemLinkActiveClass:{default:`is-active`},navItemLinkInactiveClass:{default:`is-inactive`},navItemLinkDisabledClass:{default:`is-disabled`}},emits:[`changed`,`clicked`],setup(e,{expose:t,emit:n}){let r=e,i=T({activeTabHash:``,lastActiveTabHash:``,tabs:[]});et(p2,i),et(u2,e=>{i.tabs.push(e)}),et(d2,(e,t)=>{let n=i.tabs.findIndex(t=>t.computedId===e);t.isActive=i.tabs[n].isActive,i.tabs[n]=t}),et(f2,e=>{let t=i.tabs.findIndex(t=>t.computedId===e);i.tabs.splice(t,1)});let a=I(()=>{let e;return r.options.storageKey&&(e=r.options.storageKey),!e&&r.id&&(e=`vue-tabs-component.${r.id}.cache.${window.location.host}${window.location.pathname}`),e||=`vue-tabs-component.cache.${window.location.host}${window.location.pathname}`}),s=(e,t)=>{t&&!r.options.useUrlFragment&&t.preventDefault();let o=c(e);if(o){if(t&&o.isDisabled){t.preventDefault();return}if(i.lastActiveTabHash===o.hash){n(`clicked`,{tab:o});return}i.tabs.forEach(e=>{e.isActive=e.hash===o.hash}),n(`changed`,{tab:o}),i.lastActiveTabHash=i.activeTabHash=o.hash,!(r.cacheLifetime<=0)&&_2.set(a.value,o.hash,r.cacheLifetime)}},c=e=>i.tabs.find(t=>t.hash===e);return N(()=>{if(i.tabs.length){if(window.addEventListener(`hashchange`,()=>s(window.location.hash)),c(window.location.hash)){s(window.location.hash);return}if(r.cacheLifetime>0){let e=_2.get(a.value);if(e!==null&&c(e)){s(e);return}}if(r.options.defaultTabHash&&c(`#`+r.options.defaultTabHash)){s(`#`+r.options.defaultTabHash);return}s(i.tabs[0].hash)}}),t({...ne(i),selectTab:s,findTab:c}),(t,n)=>(P(),B(`div`,{class:_(e.wrapperClass),id:e.id},[o(t.$slots,`before-list`),X(`ul`,{role:`tablist`,class:_(e.navClass)},[o(t.$slots,`before-tabs`),(P(!0),B(C,null,D(i.tabs,(t,n)=>(P(),B(`li`,{key:n,class:_([t.navItemClass??e.navItemClass,t.isDisabled?e.navItemDisabledClass:``,t.isActive?e.navItemActiveClass:t.isDisabled?``:e.navItemInactiveClass]),role:`presentation`},[X(`a`,{role:`tab`,class:_([t.navItemLinkClass??e.navItemLinkClass,t.isDisabled?e.navItemLinkDisabledClass:``,t.isActive?e.navItemLinkActiveClass:t.isDisabled?``:e.navItemLinkInactiveClass]),"aria-controls":t.paneId,"aria-selected":t.isActive,href:t.hash,onClick:e=>s(t.hash,e),innerHTML:t.header,tabindex:`0`},null,10,t4)],2))),128)),o(t.$slots,`after-tabs`)],2),o(t.$slots,`after-list`),X(`div`,{class:_(e.panelsWrapperClass)},[o(t.$slots,`default`)],2)],10,e4))}}),r4={extends:hh,async enhanceApp({app:e}){if(e.component(`Tab`,g2),e.component(`Tabs`,(e,t)=>he(n4,{navClass:`tabs-component-tabs vp-raw`,...t.attrs,...e},t.slots)),e.component(`MonacoEditor`,oe(()=>me(()=>import(`./dist.G-Tii2Hs.js`).then(e=>e.t),__vite__mapDeps([2,3,4,1])))),e.component(`Playground`,l2),e.component(`Browser`,i2),typeof window<`u`){let{setupMonacoEnvironment:e}=await me(async()=>{let{setupMonacoEnvironment:e}=await import(`./vite._0xlg47k.js`);return{setupMonacoEnvironment:e}},[]);e()}}};export{mc as n,$ as r,r4 as t};