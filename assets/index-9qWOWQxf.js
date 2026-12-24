(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={name:`vendas`,displayName:`Kobi Vendas`,apiEndpoint:``,themeColor:`#179e54`,targets:[`pwa`],features:{produtos:!0,parceiro:!0,sobre:!0}},t=Symbol.for(`kobi.basePath`),n=globalThis;function r(e){n[t]=e}function i(e=``){if(!n[t]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));r(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(n[t]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var a=Object.create,o=Object.defineProperty,s=Object.getOwnPropertyDescriptor,c=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),l=e=>{throw TypeError(e)},u=(e,t,n)=>t in e?o(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,d=(e,t)=>o(e,`name`,{value:t,configurable:!0}),f=e=>[,,,a(e?.[c(`metadata`)]??null)],ee=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],p=e=>e!==void 0&&typeof e!=`function`?l(`Function expected`):e,te=(e,t,n,r,i)=>({kind:ee[e],name:t,metadata:r,addInitializer:e=>n._?l(`Already initialized`):i.push(p(e||null))}),m=(e,t)=>u(t,c(`metadata`),e[3]),h=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},g=(e,t,n,r,i,a)=>{var c,u,f,h,g,_=t&7,ne=!!(t&8),v=!!(t&16),y=_>3?e.length+1:_?ne?1:2:0,se=ee[_+5],ce=_>3&&(e[y-1]=[]),le=e[y]||(e[y]=[]),b=_&&(!v&&!ne&&(i=i.prototype),_<5&&(_>3||!v)&&s(_<4?i:{get[n](){return ie(this,a)},set[n](e){return ae(this,a,e)}},n));_?v&&_<4&&d(a,(_>2?`set `:_>1?`get `:``)+n):d(i,n);for(var x=r.length-1;x>=0;x--)h=te(_,n,f={},e[3],le),_&&(h.static=ne,h.private=v,g=h.access={has:v?e=>re(i,e):e=>n in e},_^3&&(g.get=v?e=>(_^1?ie:oe)(e,i,_^4?a:b.get):e=>e[n]),_>2&&(g.set=v?(e,t)=>ae(e,i,t,_^4?a:b.set):(e,t)=>e[n]=t)),u=(0,r[x])(_?_<4?v?a:b[se]:_>4?void 0:{get:b.get,set:b.set}:i,h),f._=1,_^4||u===void 0?p(u)&&(_>4?ce.unshift(u):_?v?a=u:b[se]=u:i=u):typeof u!=`object`||!u?l(`Object expected`):(p(c=u.get)&&(b.get=c),p(c=u.set)&&(b.set=c),p(c=u.init)&&ce.unshift(c));return _||m(e,i),b&&o(i,n,b),v?_^4?a:b:i},_=(e,t,n)=>u(e,typeof t==`symbol`?t:t+``,n),ne=(e,t,n)=>t.has(e)||l(`Cannot `+n),re=(e,t)=>Object(t)===t?e.has(t):l(`Cannot use the "in" operator on this value`),ie=(e,t,n)=>(ne(e,t,`read from private field`),n?n.call(e):t.get(e)),v=(e,t,n)=>t.has(e)?l(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ae=(e,t,n,r)=>(ne(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),oe=(e,t,n)=>(ne(e,t,`access private method`),n),y=null,se=new Set;function ce(){for(let e of[...se])e()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,function(e){e.preventDefault(),y=e,ce()}),window.addEventListener(`appinstalled`,()=>{y=null,ce()}));async function le(){let e=y;if(e===null)return!1;y=null,ce();let{outcome:t}=await e.prompt();return t===`accepted`}function b(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function x(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}var ue={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function de(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,ue[e]),n.append(r,...t),document.body.append(n),n}function fe(e,t=`success`,n){let r=de(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function pe(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),de(`primary`,n,` ${e.texto} `,r).toast()}var me=globalThis,he=me.ShadowRoot&&(me.ShadyCSS===void 0||me.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ge=Symbol(),_e=new WeakMap,et=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ge)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(he&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=_e.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&_e.set(t,e))}return e}toString(){return this.cssText}},tt=e=>new et(typeof e==`string`?e:e+``,void 0,ge),nt=(e,t)=>{if(he)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=me.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},rt=he?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return tt(t)})(e):e,{is:it,defineProperty:at,getOwnPropertyDescriptor:ot,getOwnPropertyNames:st,getOwnPropertySymbols:ct,getPrototypeOf:lt}=Object,ut=globalThis,dt=ut.trustedTypes,ft=dt?dt.emptyScript:``,pt=ut.reactiveElementPolyfillSupport,mt=(e,t)=>e,ht={toAttribute(e,t){switch(t){case Boolean:e=e?ft:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},gt=(e,t)=>!it(e,t),_t={attribute:!0,type:String,converter:ht,reflect:!1,useDefault:!1,hasChanged:gt};Symbol.metadata??=Symbol(`metadata`),ut.litPropertyMetadata??=new WeakMap;var en=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=_t){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&at(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ot(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??_t}static _$Ei(){if(this.hasOwnProperty(mt(`elementProperties`)))return;let e=lt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(mt(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(mt(`properties`))){let e=this.properties,t=[...st(e),...ct(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(rt(e))}else e!==void 0&&t.push(rt(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return nt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?ht:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?ht:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??gt)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};en.elementStyles=[],en.shadowRootOptions={mode:`open`},en[mt(`elementProperties`)]=new Map,en[mt(`finalized`)]=new Map,pt?.({ReactiveElement:en}),(ut.reactiveElementVersions??=[]).push(`2.1.2`);var tn=globalThis,nn=e=>e,rn=tn.trustedTypes,an=rn?rn.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,on=`$lit$`,S=`lit$${Math.random().toFixed(9).slice(2)}$`,sn=`?`+S,cn=`<${sn}>`,C=document,ln=()=>C.createComment(``),un=e=>e===null||typeof e!=`object`&&typeof e!=`function`,dn=Array.isArray,fn=e=>dn(e)||typeof e?.[Symbol.iterator]==`function`,pn=`[ 	
\f\r]`,mn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,hn=/-->/g,gn=/>/g,w=RegExp(`>|${pn}(?:([^\\s"'>=/]+)(${pn}*=${pn}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),_n=/'/g,er=/"/g,tr=/^(?:script|style|textarea|title)$/i,T=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),E=Symbol.for(`lit-noChange`),D=Symbol.for(`lit-nothing`),nr=new WeakMap,rr=C.createTreeWalker(C,129);function ir(e,t){if(!dn(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return an===void 0?t:an.createHTML(t)}var ar=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=mn;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===mn?c[1]===`!--`?o=hn:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=w):(tr.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=w):o=gn:o===w?c[0]===`>`?(o=i??mn,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?w:c[3]===`"`?er:_n):o===er||o===_n?o=w:o===hn||o===gn?o=mn:(o=w,i=void 0);let d=o===w&&e[t+1].startsWith(`/>`)?` `:``;a+=o===mn?n+cn:l>=0?(r.push(s),n.slice(0,l)+on+n.slice(l)+S+d):n+S+(l===-2?t:d)}return[ir(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},or=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ar(t,n);if(this.el=e.createElement(l,r),rr.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=rr.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(on)){let t=u[o++],n=i.getAttribute(e).split(S),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?dr:r[1]===`?`?fr:r[1]===`@`?pr:ur}),i.removeAttribute(e)}else e.startsWith(S)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(tr.test(i.tagName)){let e=i.textContent.split(S),t=e.length-1;if(t>0){i.textContent=rn?rn.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],ln()),rr.nextNode(),c.push({type:2,index:++a});i.append(e[t],ln())}}}else if(i.nodeType===8){if(i.data===sn)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(S,e+1))!==-1;)c.push({type:7,index:a}),e+=S.length-1}}a++}}static createElement(e,t){let n=C.createElement(`template`);return n.innerHTML=e,n}};function sr(e,t,n=e,r){if(t===E)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=un(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=sr(e,i._$AS(e,t.values),i,r)),t}var cr=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??C).importNode(t,!0);rr.currentNode=r;let i=rr.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new lr(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new mr(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=rr.nextNode(),a++)}return rr.currentNode=C,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},lr=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=D,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=sr(this,e,t),un(e)?e===D||e==null||e===``?(this._$AH!==D&&this._$AR(),this._$AH=D):e!==this._$AH&&e!==E&&this._(e):e._$litType$===void 0?e.nodeType===void 0?fn(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==D&&un(this._$AH)?this._$AA.nextSibling.data=e:this.T(C.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=or.createElement(ir(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new cr(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=nr.get(e.strings);return t===void 0&&nr.set(e.strings,t=new or(e)),t}k(t){dn(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(ln()),this.O(ln()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=nn(e).nextSibling;nn(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ur=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=D,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=D}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=sr(this,e,t,0),(a=!un(e)||e!==this._$AH&&e!==E)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=sr(this,r[n+o],t,o))===E&&(s=this._$AH[o]),a||=!un(s)||s!==this._$AH[o],s===D?e=D:e!==D&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===D?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},dr=class extends ur{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===D?void 0:e}},fr=class extends ur{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==D)}},pr=class extends ur{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=sr(this,e,t,0)??D)===E)return;let n=this._$AH,r=e===D&&n!==D||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==D&&(n===D||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},mr=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){sr(this,e)}};(0,tn.litHtmlPolyfillSupport)?.(or,lr),(tn.litHtmlVersions??=[]).push(`3.3.3`);var hr=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new lr(t.insertBefore(ln(),e),e,void 0,n??{})}return i._$AI(e),i},gr=globalThis,_r=class extends en{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=hr(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};_r._$litElement$=!0,_r.finalized=!0,gr.litElementHydrateSupport?.({LitElement:_r}),(0,gr.litElementPolyfillSupport)?.({LitElement:_r}),(gr.litElementVersions??=[]).push(`4.2.2`);var ei=`modulepreload`,ti=function(e,t){return new URL(e,t).href},ni={},ri={},ii=function(e){return e.pathname.endsWith(`.css`)},ai=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},oi=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=ti(e,n);let t=i(e),r=ii(t);return ai(ni,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?ri[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:ei,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete ri[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(ri[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function si(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await oi(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}var ci=[`pt-BR`,`en`,`es-ES`];function li(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function ui(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=ci.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=li(e);return ci.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var di=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,fi={pt:e=>e.i===0||e.i===1?`one`:di(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:di(e)?`many`:`other`};function pi(e,t,n){let r=fi[li(e).lingua]??fi[li(ui(e)).lingua];return r===void 0?`other`:r(function(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}(t,n))}var mi=`pt-BR`;function hi(e,t){return e===0?t.zero??t.other:t[pi(mi,e)]??t.other}var gi={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>hi(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${hi(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${hi(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function O(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function _i(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${O(t)}T${n}:${r}`}function ea(e=new Date){return O(e).slice(0,7)}function ta(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return O(new Date(n,r-1,i+t))}function na(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var ra=1;function ia(e,t){let n=O(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return ta(e,-((na(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>ta(n,t))}(n,ra);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=ea(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var aa={decimal:`,`,milhar:`.`};function oa(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var sa=[`B`,`KB`,`MB`,`GB`,`TB`];function ca(e,t=aa){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),sa.length-1),r=n===0?0:1;return`${oa(e/1024**n,r,r,t)} ${sa[n]}`}var la=`\xA0`,ua=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,da=(e,t)=>`${e}:${t}`,fa=e=>e%12||12,pa=(e,t)=>(n,r)=>`${fa(n)}:${r}${la}${n<12?e:t}`,ma=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,ha={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ua,entreDataEHora:`, `,hora12:pa(`AM`,`PM`),hora24:ua,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ma(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:function(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:pa(`AM`,`PM`),entreDataEHora:`, `,hora12:pa(`AM`,`PM`),hora24:ua,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ma(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${la}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${la}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:da,entreDataEHora:`, `,hora12:pa(`a.${la}m.`,`p.${la}m.`),hora24:da,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ma(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function ga(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function _a(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var eo=e=>e===void 0||e===0||Number.isNaN(e),to=e=>(na(e)+6)%7,no=class{c;constructor(e){this.c=e}decimal(e,t,n){return oa(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return oa(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return ca(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=oa(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),ee=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${ee}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(to(e)+1)}inicialDe(e){return this.inicial(to(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=_a(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return eo(e)?``:this.dataDeISO(O(e))}diaMes(e){if(e===void 0||e===``)return``;let t=_a(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(eo(e))return``;let t=_i(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=ga(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=ga(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=ga(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return eo(e)?``:this.comMes(O(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=ga(e),[a,o,s]=ga(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(O(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=ia(`semana`,t);return this.faixa(e,n)}let[n,r]=ga(O(t));return e===`mes`?this.mesEAno(n,r):String(n)}},ro=new Map;{let e=ui(`pt-BR`),t=ro.get(e);t===void 0&&(t=new no(ha[e]),ro.set(e,t))}var io=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;(()=>{let e=new Map;return io.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,io.split(`|`).indexOf(`|`)),e})(),(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();var ao=`#ffffff`,oo=`#0f1115`,{temaAtual:so,alternarTema:co}=function(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?oo:ao);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}(`vendas_tema`),lo={projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-24T21:04:40.138Z`},admin:{versao:`2.0.30`,build:`2026-12-24T21:04:40.138Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.52`,build:`2026-12-19T19:24:02.687Z`},dev:{versao:`2.0.60`,build:`2026-12-24T16:43:21.618Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.19`,build:`2026-12-24T20:51:50.835Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-19T21:02:46.447Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.30`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.60`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.19`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.52`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:91,linhas:27119,testes:13},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:120,linhas:16612,testes:20},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13251,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:171,linhas:52795,testes:77}},atividade:{loja:[0,0,0,0,58,81,67,85,12,14,19,1],admin:[26,16,19,14,16,12,11,20,18,25,16,5],note:[46,31,9,4,6,8,3,27,19,16,17,1],org:[65,15,3,2,5,9,3,34,17,17,20,1],corretor:[0,0,0,0,0,0,12,33,17,15,22,1],gota:[0,0,0,0,0,0,0,0,14,32,16,1],vendas:[0,0,0,0,14,8,8,16,7,13,9,1],jogos:[0,0,0,0,0,0,0,0,0,34,11,3],habits:[0,0,0,0,0,0,0,0,0,0,5,1],dev:[22,10,22,25,34,12,34,30,17,30,32,19],ui:[37,13,7,5,8,23,10,36,25,14,26,1],bioma:[57,13,24,18,33,27,44,64,37,67,41,11]}}.projetos.vendas?.build.slice(0,4)??``;function uo(){return T`
    <footer class="rodape">
      <kk-signature>
        <nav class="rodape__links">
          <button class="rodape__link" @click=${()=>x(`sobre/termos`)}>${gi.rodape.termos}</button>
          <button class="rodape__link" @click=${()=>x(`sobre/privacidade`)}>
            ${gi.rodape.privacidade}
          </button>
          <a
            class="rodape__link"
            href=${`mailto:${gi.sobre.email}?subject=Kobi%20Vendas`}
            >${gi.rodape.contato}</a
          >
        </nav>
        ${lo===``?D:T`<span>${gi.rodape.direitos(lo)}</span>`}
      </kk-signature>
    </footer>
  `}function fo(e,t,n){let r=so()===`escuro`;return T`
    <header class="barra">
      ${e.voltarPara===void 0?T`<img class="barra__logo" src="./icons/kobi-vendas.svg" alt="" width="30" />`:T`
            <kk-icon-button
              name="arrow-left"
              label="Voltar"
              @click=${()=>x(e.voltarPara??`home`)}
            ></kk-icon-button>
          `}
      <h1 class="barra__titulo">Kobi Vendas</h1>
      <div class="barra__acoes">
        ${e.acoes??D}
        <kk-icon-button
          name=${r?`sun`:`moon`}
          label=${r?`Tema claro`:`Tema escuro`}
          @click=${()=>{co(),n()}}
        ></kk-icon-button>
      </div>
    </header>

    <main class="conteudo" id="conteudo" tabindex="-1">
      ${e.titulo===void 0?D:T`<h2 class="conteudo__titulo">${e.titulo}</h2>`}
      ${t}
    </main>

    ${uo()}
  `}var po=[{codigo:`pousada`,nome:`Kobi Pousada`,titulo:`o sistema da pousada`,descricao:`Reservas, FNRH, consumo na conta, governança e caixa num sistema só, instalado dentro da pousada: funciona com a internet caída.`},{codigo:`imob`,nome:`Kobi Imobiliária`,titulo:`o sistema da imobiliária de praia`,descricao:`Temporada, locação, vendas, vistoria e repasse num sistema só, instalado dentro da imobiliária: funciona com a internet caída na alta temporada.`},{codigo:`nautica`,nome:`Kobi Náutica`,titulo:`a operadora e a escola de mergulho num sistema só`,descricao:`A agenda das saídas, as vagas com sinal, o termo e o questionário assinados na tela, o manifesto em três idiomas, o cilindro com o prazo em dia e a escola, num sistema só, instalado dentro da loja.`},{codigo:`rh`,nome:`Kobi RH`,titulo:`Gestão de equipes para pequenas empresas`,descricao:`A ficha da equipe, as férias, o banco de horas, os exames, o EPI assinado, os acidentes e o custo real num sistema só, instalado dentro da empresa.`},{codigo:`oficina`,nome:`Kobi Oficina`,titulo:`a assistência técnica sem bloco de papel`,descricao:`A ordem de serviço do balcão à entrega: o aparelho com a história na loja, o orçamento que o cliente decide item por item, a garantia com o prazo da lei, a peça encomendada, o recibo e o laudo em PDF. Num servidor dentro da loja.`},{codigo:`loteamento`,nome:`Kobi Loteamento`,titulo:`a loteadora com o mapa, o contrato e o carnê no mesmo lugar`,descricao:`O loteamento no mapa, pintado pela situação de cada lote; a tabela de preço com vigência, a reserva com prazo, o simulador em PDF, o compromisso de compra e venda com o carnê inteiro, a correção anual, o acordo, a notificação e o distrato. Num servidor dentro da loteadora.`},{codigo:`corretor`,nome:`Kobi Corretor`,titulo:`o escritório do corretor no celular`,descricao:`O mapa de ocupação da temporada, a locação anual, as vendas com o parceiro e a carteira de imóveis no celular do corretor autônomo, sem internet e sem nuvem.`},{codigo:`gota`,nome:`Kobi Gota`,titulo:`o diário do tratamento no celular`,descricao:`As doses de cada remédio na hora certa, a gota do óleo calibrada e convertida em miligramas e como a pessoa está depois, para levar à consulta. Grátis, com senha, sem cadastro e sem nuvem.`},{codigo:`habits`,nome:`Kobi Habits`,titulo:`o caderno dos seus hábitos no celular`,descricao:`Um toque marca o dia, a sequência cresce, o diário guarda o caminho e as conquistas comemoram os marcos. Grátis, com senha, sem cadastro e sem nuvem.`},{codigo:`jogos`,nome:`Kobi Jogos`,titulo:`vinte jogos no celular, grátis e sem anúncio`,descricao:`Sudoku, Dominó, Paciência, Damas, Ladrilhos, Barquinhos, Caça-palavras, Tintas, Empurra-caixa, Feira, Kobijong, Bicharada, Campo Minado, Frutas, Memória, Cobrinha, Bolhas, Toupeiras, Quebra-blocos e Fliperama num app só. Grátis, sem anúncio, sem cadastro, e funciona sem internet.`}],mo=`2.0.20`,ho={imob:`sky`,pousada:`amber`,nautica:`cyan`,rh:`violet`,oficina:`orange`,loteamento:`lime`,corretor:`blue`,gota:`teal`,habits:`fuchsia`,jogos:`red`},go=po.map(e=>({...e,marca:`produtos/${e.codigo}/marca.svg#parada`,cor:`var(--kk-color-${ho[e.codigo]??`gray`}-600)`}));function _o(e,t,n=`application/json`){let r=t instanceof Blob?t:typeof t==`string`?new Blob([t],{type:`${n};charset=utf-8`}):new Blob([t.slice()],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function es(e){return e.replace(/\D/g,``)}function ts(e){let t=es(e);return t.length===12||t.length===13?t.startsWith(`55`)?t.slice(2):``:t.length===10||t.length===11?t:``}function ns(e){let t=ts(e);return t===``||Number(t.slice(0,2))<11?!1:t.length===11?t.startsWith(`9`,2):/^[2-5]/.test(t.slice(2))}function rs(e){let t=ts(e);if(t===``)return e;let n=`(${t.slice(0,2)}) ${t.slice(2,-4)}-${t.slice(-4)}`;return es(e).length>11?`+55 ${n}`:n}function is(e){let t=es(e);return t===``?``:e.trimStart().startsWith(`+`)?t:t.length===10||t.length===11?`55${t}`:t}function as(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}var os=`vendas_parceiro`,ss={nome:``,empresa:``,cidade:``,whatsapp:``};function cs(){try{let e=JSON.parse(localStorage.getItem(os)??`null`);return typeof e!=`object`||!e?ss:{nome:String(e.nome??``),empresa:String(e.empresa??``),cidade:String(e.cidade??``),whatsapp:String(e.whatsapp??``)}}catch{return ss}}function ls(e,t){let n=function(e){let t=is(e.whatsapp);return t===``?``:`https://wa.me/${t}`}(e);return[[/\[PARCEIRO:\s*nome\s+da\s+empresa\]/g,e.empresa.trim()],[/\[PARCEIRO:\s*cidade\]/g,e.cidade.trim()],[/\[PARCEIRO:\s*\(DDD\)\s+número\]/g,t],[/55DDDNUMERO/g,is(e.whatsapp)],[/\[PARCEIRO\]/g,e.empresa.trim()],[/\[seu nome\]/g,e.nome.trim()],[/\[WhatsApp\]/g,t],[/\[link do WhatsApp\]/g,n],[/\[LINK\]/g,n]]}function us(e){return e.whatsapp.trim()===``?``:rs(e.whatsapp.trim())}function ds(e){let t=us(e);return[e.nome,e.empresa,t===``?``:`WhatsApp ${t}`].map(e=>e.trim()).filter(e=>e!==``)}function fs(e,t){let n=ls(t,us(t)),r=ds(t).map(as).join(`<br>`);return e.split(/(<code>[\s\S]*?<\/code>)/).map(e=>{if(e.startsWith(`<code>`))return e;let t=n.reduce((e,[t,n])=>n===``?e:e.replace(t,()=>as(n)),e);return r===``?t:t.replace(/\[assinatura\]/g,()=>r)}).join(``)}function ps(e,t){return`./produtos/${e}/${t.includes(`.`)?t:`${t}.html`}`}var ms=new Map;function hs(e,t){let n=ms.get(e);return n===void 0?(ms.set(e,{estado:`carregando`}),fetch(e).then(async t=>{if(!t.ok)throw Error(`${t.status} ${t.statusText}`);ms.set(e,{estado:`pronto`,texto:await t.text()})}).catch(t=>{ms.set(e,{estado:`falhou`,erro:String(t)})}).finally(t),{estado:`carregando`}):n}function gs(e){ms.delete(e)}async function _s(e,t,n){let r=function(e,t,n){let r=ds(n);return[`Olá! Segue o folder do ${e}, ${t}.`,`Posso te mostrar como ele funciona numa demonstração de meia hora, sem compromisso.`,...r.length>0?[``,...r]:[]].join(`
`)}(t,n,cs()),i;try{let t=await fetch(ps(e,`folder.pdf`));if(!t.ok)throw Error(String(t.status));i=new Uint8Array(await t.arrayBuffer())}catch{fe(`O folder não abriu. Abra o app com internet uma vez para ele ficar guardado.`,`danger`);return}let a=new File([i.slice()],`${t} - folder.pdf`,{type:`application/pdf`});if(typeof navigator.share==`function`&&typeof navigator.canShare==`function`&&navigator.canShare({files:[a]}))try{await navigator.share({files:[a],text:r,title:`${t} — folder`});return}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return}_o(a.name,i,`application/pdf`),ec(r),fe(`O folder foi baixado: anexe-o na conversa que abriu.`,`neutral`)}function ec(e){open(`https://wa.me/?text=${encodeURIComponent(e)}`,`_blank`,`noopener`)}async function tc(e){try{await navigator.clipboard.writeText(e),fe(`Copiado.`)}catch{fe(`O aparelho não deixou copiar. Selecione o texto e copie à mão.`,`warning`)}}function nc(e){let t=e=>{if(e.nodeType===Node.TEXT_NODE)return(e.textContent??``).replace(/\s+/g,` `);if(!(e instanceof Element))return``;let n=[...e.childNodes].map(t).join(``);switch(e.tagName){case`BR`:return`
`;case`P`:return`${n.trim()}

`;case`LI`:return`- ${n.trim()}
`;case`UL`:case`OL`:return`${n}
`;case`STRONG`:case`B`:return`*${n}*`;case`EM`:case`I`:return`_${n}_`;default:return n}};return t(e).split(`
`).map(e=>e.trim()).join(`
`).replace(/\n{3,}/g,`

`).trim()}function rc(e,t,n){let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`);let i=document.createElement(`kk-icon`);return i.setAttribute(`slot`,`prefix`),i.setAttribute(`name`,t),r.append(i,e),r.addEventListener(`click`,n),r}function ic(e){for(let t of e.querySelectorAll(`.kk-prosa blockquote:not([data-armado])`)){t.dataset.armado=``;let e=t.closest(`[data-whatsapp]`)!==null,n=()=>nc(t),r=document.createElement(`div`);r.className=`trecho__acoes`,r.append(rc(`Copiar`,`copy`,()=>void tc(n()))),e&&r.append(rc(`WhatsApp`,`brand-whatsapp`,()=>ec(n()))),t.after(r)}}var ac={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},oc=e=>(...t)=>({_$litDirective$:e,values:t}),sc=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},cc=class extends sc{constructor(e){if(super(e),this.it=D,e.type!==ac.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===D||e==null)return this._t=void 0,this.it=e;if(e===E)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};cc.directiveName=`unsafeHTML`,cc.resultType=1;var lc=oc(cc),uc=[`roteiro`,`loja-de-exemplo`];function dc(e){let t=uc.map(e=>({endereco:`./ajuda/${e}.html`,nome:e})),n=t.map(t=>({...t,carga:hs(t.endereco,e)}));return n.some(e=>e.carga.estado===`carregando`)?T`<div class="carregando"><kk-spinner></kk-spinner></div>`:n.find(e=>e.carga.estado===`falhou`)===void 0?T`${n.map(e=>T`<article class="kk-prosa" data-ajuda=${e.nome}>
      ${lc(e.carga.estado===`pronto`?e.carga.texto.replaceAll(`<h1>`,`<h2>`).replaceAll(`</h1>`,`</h2>`):``)}
    </article>`)}`:T`
      <div class="aviso">
        <p>A ajuda não abriu. Abra o app com internet uma vez para ela ficar guardada.</p>
        <kk-button
          @click=${()=>{for(let e of t)gs(e.endereco);e()}}
        >Tentar de novo</kk-button>
      </div>
    `}var fc={guia:`Guia de venda`,mensagens:`Mensagens prontas`,posts:`Posts`};function pc(e,t,n){let r=ps(e.codigo,t),i=hs(r,n);if(i.estado===`carregando`)return T`<div class="carregando"><kk-spinner></kk-spinner></div>`;if(i.estado===`falhou`)return T`
      <div class="aviso">
        <p>Este texto não abriu. Abra o app com internet uma vez para ele ficar guardado.</p>
        <pre class="detalhe">${i.erro}</pre>
        <kk-button @click=${()=>{gs(r),n()}}>Tentar de novo</kk-button>
      </div>
    `;let a=fs(i.texto,cs()).replace(/^\s*<h1>[\s\S]*?<\/h1>/,``);return T`
    <article class="kk-prosa" data-arquivo=${t} ?data-whatsapp=${t===`mensagens`}>
      ${lc(a)}
    </article>
  `}function mc(){var e;return(e=cs()).empresa.trim()===``||is(e.whatsapp)===``?T`
    <kk-alert class="aviso-dados" variant="warning" open>
      <kk-icon slot="icon" name="id-badge-2"></kk-icon>
      Preencha o nome da sua revenda e o seu WhatsApp: é o que sai na apresentação, no site e nas
      mensagens no lugar dos campos <strong>[PARCEIRO]</strong>.
      <kk-button size="small" variant="warning" @click=${()=>x(`parceiro`)}>
        Preencher agora
      </kk-button>
    </kk-alert>
  `:D}function hc(e,t,n,r){return T`
    <button class="linha" @click=${r}>
      <kk-icon class="linha__icone" name=${e}></kk-icon>
      <span class="linha__texto">
        <span>${t}</span>
        <span class="linha__sub">${n}</span>
      </span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function gc(){let e=cs().nome.trim();return T`
    <div class="linha-go">
      <img src="marca/kobi-kubo.svg#parada" alt="" />
      <strong>Kobi Go</strong>
      <span>versão ${mo}</span>
    </div>

    <p class="intro">
      ${e===``?`Olá!`:`Olá, ${e}!`} Escolha o produto para apresentar, mandar o folder ou
      mostrar o site ao cliente.
    </p>

    ${mc()}

    <h3 class="secao">Produtos</h3>
    <div class="cartoes">
      ${go.map(e=>T`
          <button
            class="cartao"
            style=${`--cor: ${e.cor}`}
            data-produto=${e.codigo}
            @click=${()=>x(`produto/${e.codigo}`)}
          >
            <img class="cartao__marca" src=${e.marca} alt="" />
            <span class="cartao__nome">${e.nome}</span>
            <span class="cartao__resumo">${e.titulo}</span>
          </button>
        `)}
    </div>

    <h3 class="secao">Para você</h3>
    <div class="cartoes">
      <button class="cartao" style="--cor: var(--kk-color-emerald-600)" @click=${()=>x(`parceiro`)}>
        <kk-icon class="cartao__icone" name="id-badge-2"></kk-icon>
        <span class="cartao__nome">Área do parceiro</span>
        <span class="cartao__resumo">Os seus dados, os guias de venda, as mensagens e os posts</span>
      </button>
      <button class="cartao" style="--cor: var(--kk-color-sky-600)" data-ajuda @click=${()=>x(`ajuda`)}>
        <kk-icon class="cartao__icone" name="help-circle"></kk-icon>
        <span class="cartao__nome">Ajuda do parceiro</span>
        <span class="cartao__resumo">Como instalar e cuidar da loja do cliente, e a loja de exemplo</span>
      </button>
      ${y===null?D:T`
            <button class="cartao" style="--cor: var(--kk-color-gray-600)" @click=${()=>void le()}>
              <kk-icon class="cartao__icone" name="device-mobile-down"></kk-icon>
              <span class="cartao__nome">Instalar o app</span>
              <span class="cartao__resumo">Na tela inicial, depois de instalado abre sem internet</span>
            </button>
          `}
    </div>
  `}function _c(e,t){(function(e){try{return localStorage.setItem(os,JSON.stringify(e)),!0}catch{return!1}})({...cs(),[e]:t})||fe(`O aparelho não deixou guardar os dados (aba privada?).`,`danger`)}function el(e){let t=cs(),n=t.whatsapp.trim()!==``&&!ns(t.whatsapp),r=(n,r,i,a={})=>T`
    <kk-input
      name=${n}
      label=${r}
      help-text=${i}
      inputmode=${a.inputmode??`text`}
      autocomplete=${a.autocomplete??`off`}
      .value=${t[n]}
      @kk-input=${e=>_c(n,e.target.value)}
      @kk-change=${e}
    ></kk-input>
  `;return T`
    <p class="intro">
      O que você escrever aqui fica só neste aparelho, e entra no lugar dos campos
      <strong>[PARCEIRO]</strong> da apresentação, do folder, do site e das mensagens.
    </p>

    <section class="formulario" aria-label="Os seus dados">
      ${r(`nome`,`Seu nome`,`Como você assina as mensagens`,{autocomplete:`name`})}
      ${r(`empresa`,`Nome da revenda`,`A sua empresa, como o cliente vai ver`,{autocomplete:`organization`})}
      ${r(`cidade`,`Cidade`,`Onde a revenda atende`,{autocomplete:`address-level2`})}
      ${r(`whatsapp`,`WhatsApp`,`Com o DDD: (12) 99876-5432`,{inputmode:`tel`,autocomplete:`tel`})}
      ${n?T`<p class="erro" role="alert">Este número não parece um celular do Brasil com DDD.</p>`:``}
    </section>

    <h3 class="secao">O material de cada produto</h3>
    ${go.map(e=>T`
        <div class="material" style=${`--cor: ${e.cor}`}>
          <h4 class="material__nome">
            <img src=${e.marca} alt="" />
            ${e.nome}
          </h4>
          <div class="material__botoes">
            <kk-button size="small" @click=${()=>x(`ler/${e.codigo}/guia`)}>
              <kk-icon slot="prefix" name="book"></kk-icon>
              Guia de venda
            </kk-button>
            <kk-button size="small" @click=${()=>x(`ler/${e.codigo}/mensagens`)}>
              <kk-icon slot="prefix" name="message-circle"></kk-icon>
              Mensagens
            </kk-button>
            <kk-button size="small" @click=${()=>x(`ler/${e.codigo}/posts`)}>
              <kk-icon slot="prefix" name="brand-instagram"></kk-icon>
              Posts
            </kk-button>
            <kk-button size="small" @click=${()=>x(`ver/${e.codigo}/site`)}>
              <kk-icon slot="prefix" name="world"></kk-icon>
              Site
            </kk-button>
          </div>
        </div>
      `)}
  `}function tl(e){let t=t=>()=>x(`ver/${e.codigo}/${t}`);return T`
    <p class="intro">${e.descricao}</p>

    ${mc()}

    <div class="destaques">
      <kk-button variant="primary" size="large" @click=${t(`apresentacao`)}>
        <kk-icon slot="prefix" name="presentation"></kk-icon>
        Apresentar
      </kk-button>
      <kk-button
        variant="success"
        size="large"
        data-acao="enviar-folder"
        @click=${()=>void _s(e.codigo,e.nome,e.titulo)}
      >
        <kk-icon slot="prefix" name="brand-whatsapp"></kk-icon>
        Enviar o folder
      </kk-button>
    </div>

    <h3 class="secao">Para mostrar ao cliente</h3>
    <div class="lista">
      ${hc(`presentation`,`Apresentação`,`Os slides da visita: toque ou use as setas para passar`,t(`apresentacao`))}
      ${hc(`file-text`,`Folder`,`Frente e verso, com os seus dados; dá para imprimir`,t(`folder`))}
      ${hc(`world`,`Site`,`A página do produto para mostrar`,t(`site`))}
    </div>
  `}var nl={projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-24T21:04:40.138Z`},admin:{versao:`2.0.30`,build:`2026-12-24T21:04:40.138Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.52`,build:`2026-12-19T19:24:02.687Z`},dev:{versao:`2.0.60`,build:`2026-12-24T16:43:21.618Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.19`,build:`2026-12-24T20:51:50.835Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-19T21:02:46.447Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.30`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.60`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.19`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.52`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:91,linhas:27119,testes:13},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:120,linhas:16612,testes:20},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13251,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:171,linhas:52795,testes:77}},atividade:{loja:[0,0,0,0,58,81,67,85,12,14,19,1],admin:[26,16,19,14,16,12,11,20,18,25,16,5],note:[46,31,9,4,6,8,3,27,19,16,17,1],org:[65,15,3,2,5,9,3,34,17,17,20,1],corretor:[0,0,0,0,0,0,12,33,17,15,22,1],gota:[0,0,0,0,0,0,0,0,14,32,16,1],vendas:[0,0,0,0,14,8,8,16,7,13,9,1],jogos:[0,0,0,0,0,0,0,0,0,34,11,3],habits:[0,0,0,0,0,0,0,0,0,0,5,1],dev:[22,10,22,25,34,12,34,30,17,30,32,19],ui:[37,13,7,5,8,23,10,36,25,14,26,1],bioma:[57,13,24,18,33,27,44,64,37,67,41,11]}}.projetos.vendas?.versao??``;function rl(){return T`
    <div class="kk-prosa">
      <p>
        O Kobi Vendas é o apoio do parceiro revendedor dos produtos Kobi: a apresentação, o folder, o
        site, o guia de venda, as mensagens e os posts de cada produto, com os seus dados, num app que
        funciona sem internet depois da primeira abertura.
      </p>
      ${nl===``?``:T`<p>Versão ${nl}.</p>`}

      <h3 id="termos">Termos de uso</h3>
      <p>
        O Kobi Vendas e o material dentro dele são de uso dos parceiros autorizados, na venda dos
        produtos Kobi. O material descreve o que cada sistema faz hoje; não prometa ao cliente o que
        ele não diz.
      </p>
      <p>
        O app é software proprietário de Luiz Marin: a licença é do parceiro autorizado,
        intransferível, e termina com a parceria. Copiar, modificar ou redistribuir o app ou o
        material depende de autorização por escrito.
      </p>
      <p>
        Contato: <a href="mailto:luizcmarin@gmail.com">luizcmarin@gmail.com</a>.
      </p>

      <h3 id="privacidade">Privacidade</h3>
      <p>
        O app não tem conta, não manda nada a servidor nenhum e não coleta dado nenhum. Os seus dados
        (nome, revenda, cidade e WhatsApp) ficam só neste aparelho, e saem dele apenas quando você
        manda uma mensagem ou um folder.
      </p>
    </div>
  `}var il={apresentacao:`Apresentação`,folder:`Folder`,site:`Site`},al;function ol(){return document.querySelector(`iframe.visor`)}function sl(e){let t=e.currentTarget;t.contentDocument?.addEventListener(`click`,e=>{let t=(e.target?.closest?.(`a[href]`))?.getAttribute(`href`)??``;/^(https?:|mailto:|tel:)/.test(t)&&(e.preventDefault(),open(t,`_blank`,`noopener`))}),t.contentWindow?.focus()}function cl(){let e=ol();e?.requestFullscreen!==void 0&&e.requestFullscreen().then(()=>e.contentWindow?.focus())}function ll(e,t){return T`
    ${t===`folder`?T`
          <kk-icon-button
            name="brand-whatsapp"
            label="Enviar o folder"
            @click=${()=>void _s(e.codigo,e.nome,e.titulo)}
          ></kk-icon-button>
          <kk-icon-button
            name="printer"
            label="Imprimir com os seus dados"
            @click=${()=>ol()?.contentWindow?.print()}
          ></kk-icon-button>
        `:``}
    ${document.fullscreenEnabled?T`<kk-icon-button name="maximize" label="Tela cheia" @click=${cl}></kk-icon-button>`:``}
  `}function ul(e,t,n){var r;let i=ps(e.codigo,t),a=hs(i,n);return a.estado===`carregando`?T`<div class="carregando"><kk-spinner></kk-spinner></div>`:a.estado===`falhou`?T`
      <div class="aviso">
        <p>Este material não abriu. Abra o app com internet uma vez para ele ficar guardado.</p>
        <pre class="detalhe">${a.erro}</pre>
        <kk-button @click=${()=>{gs(i),n()}}>Tentar de novo</kk-button>
      </div>
    `:T`
    <iframe
      class="visor"
      allow="fullscreen"
      data-arquivo=${t}
      title=${`${il[t]??t} — ${e.nome}`}
      src=${r=fs(a.texto,cs()),al?.html===r?al.url:(al!==void 0&&URL.revokeObjectURL(al.url),(al={html:r,url:URL.createObjectURL(new Blob([r],{type:`text/html`}))}).url)}
      @load=${sl}
    ></iframe>
  `}var dl={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Versão ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`Vá para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} opções selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do código.`,page:e=>`Página ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cartões selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}–${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} não tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posição ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posição ${t} de ${n}. Use as setas para mover, Espaço para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posição ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`mínimo ${e}, máximo ${t}, último ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar “${e}”`,valueMissing:`Preencha este campo.`,yes:`Sim`},fl={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}–${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use “${e}”`,valueMissing:`Please fill out this field.`,yes:`Yes`};function k(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function pl(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${k(t)}T${n}:${r}`}function ml(e=new Date){return k(e).slice(0,7)}function hl(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return k(new Date(n,r-1,i+t))}function gl(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var _l=1;function eu(e,t){let n=k(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return hl(e,-((gl(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>hl(n,t))}(n,_l);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=ml(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var tu=[`pt-BR`,`en`,`es-ES`];function nu(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function ru(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=tu.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=nu(e);return tu.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var iu={decimal:`,`,milhar:`.`};function au(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var ou=[`B`,`KB`,`MB`,`GB`,`TB`];function su(e,t=iu){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),ou.length-1),r=n===0?0:1;return`${au(e/1024**n,r,r,t)} ${ou[n]}`}var cu=`\xA0`,lu=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,uu=(e,t)=>`${e}:${t}`,du=e=>e%12||12,fu=(e,t)=>(n,r)=>`${du(n)}:${r}${cu}${n<12?e:t}`,pu=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,mu={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:lu,entreDataEHora:`, `,hora12:fu(`AM`,`PM`),hora24:lu,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${pu(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:function(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:fu(`AM`,`PM`),entreDataEHora:`, `,hora12:fu(`AM`,`PM`),hora24:lu,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${pu(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${cu}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${cu}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:uu,entreDataEHora:`, `,hora12:fu(`a.${cu}m.`,`p.${cu}m.`),hora24:uu,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${pu(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function hu(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function gu(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var _u=e=>e===void 0||e===0||Number.isNaN(e),ed=e=>(gl(e)+6)%7,td=class{constructor(e){this.c=e}c;decimal(e,t,n){return au(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return au(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return su(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=au(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),ee=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${ee}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(ed(e)+1)}inicialDe(e){return this.inicial(ed(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=gu(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return _u(e)?``:this.dataDeISO(k(e))}diaMes(e){if(e===void 0||e===``)return``;let t=gu(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(_u(e))return``;let t=pl(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=hu(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=hu(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=hu(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return _u(e)?``:this.comMes(k(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=hu(e),[a,o,s]=hu(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(k(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=eu(`semana`,t);return this.faixa(e,n)}let[n,r]=hu(k(t));return e===`mes`?this.mesEAno(n,r):String(n)}},nd=new Map;function rd(e){let t=ru(e),n=nd.get(t);return n===void 0&&(n=new td(mu[t]),nd.set(t,n)),n}rd(`pt-BR`);var id={pt:()=>oi(()=>import(`./pt-BR.LXFIPOXP-bUWU4VEJ.js`),[],import.meta.url),en:()=>oi(()=>import(`./en.2BCZ6F3S-Cbm1R-ga.js`),[],import.meta.url),es:()=>oi(()=>import(`./es-ES.ZJZPIZCW-CFv5rwWp.js`),[],import.meta.url)},ad=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,od=(()=>{let e=new Map;return ad.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,ad.split(`|`).indexOf(`|`)),e})(),A={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},sd=2097152,cd={es:{ñ:[`n`,1]}},ld={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},ud={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},dd=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,fd=`ءأؤإئا`,pd=`αβγδεζηθικλμνξοπρστυφχψω`,md=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),hd=`ぁぃぅぇぉっゃゅょゎゕゖ`,gd=`あいうえおつやゆよわかけ`,_d=e=>e!==e.toLowerCase();function ef(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var tf=e=>/\p{M}/u.test(e);function nf(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=cd[t]??{},s=(e,t)=>e*sd+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!_d(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(A.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(A.Digito,65536+ef(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(ef(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(A.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(A.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(A.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(A.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(A.Ideograma,65536+r));continue}let f=dd.indexOf(i);if(f>=0){c(s(A.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=fd.indexOf(t);t===`آ`?(c(s(A.Arabe,1575),0),c(s(A.Arabe,1575),fd.indexOf(`ا`))):e>=0?c(s(A.Arabe,1575),e):c(s(A.Arabe,r));continue}let ee=od.get(t);if(ee!==void 0){c(s(A.Pontuacao,ee));continue}let p=[...i.normalize(`NFKD`)],te=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,m=p.filter(tf).map(e=>e.codePointAt(0)??0),h=p.filter(e=>!tf(e)),g=m.reduce((e,t)=>e*1024+(t&1023),0);if(h.length===0)for(let e of m)l(e);else h.forEach((t,n)=>{let r=n===0?g:0,i=a+te,l=rf(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function rf(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(A.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(A.Digito,65536+ef(i))];let a=n[e];if(a!==void 0)return[t(A.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=ld[e];if(o!==void 0)return[t(A.Latina,(o.charCodeAt(0)-97)*4)+3];let s=ud[e];if(s!==void 0)return[...s].map(e=>t(A.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(A.Latina,4096+i)];let c=pd.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(A.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(A.Grega,4096+i)];let l=dd.indexOf(e);if(l>=0)return[t(A.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(A.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(A.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(A.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=md.get(i);if(a===void 0)return[t(A.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=hd.indexOf(n);return i>=0&&(n=gd[i]??n),[t(A.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(A.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(A.Simbolo,i)]:[t(A.Outra,i)]}var af=new Map;function of(e,t){let n=`${t.lingua} ${+!!t.numerico} ${e}`,r=af.get(n);return r===void 0&&(af.size>2e4&&af.clear(),r=nf(e,t),af.set(n,r)),r}function sf(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function cf(e,t,n,r={}){let{lingua:i}=nu(ru(e)),a={lingua:i,numerico:r.numerico===!0},o=of(t,a),s=of(n,a);return sf(o.primario,s.primario)||sf(o.secundario,s.secundario)||sf(o.terciario,s.terciario)||function(e,t){return e<t?-1:+(e>t)}(t,n)}var lf=new Set,uf=new Map,df,ff=new Map,pf=`ltr`,mf=`en`,hf=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;hf&&(pf=document.documentElement.dir||`ltr`,mf=document.documentElement.lang||navigator.language,_f(mf),new MutationObserver(()=>{let e=ep(document.documentElement.lang||navigator.language);e===void 0?tp():e.then(tp)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function gf(...e){for(let t of e){let e=t.$code.toLowerCase(),n=uf.get(e);uf.set(e,n?{...n,...t}:t),df??=t}tp()}function _f(e){ep(e)}function ep(e){let t=nu(e).lingua.toLowerCase();if(uf.has(t))return;let n=id[t];if(n===void 0)return;let r=ff.get(t);return r===void 0&&(r=n().then(e=>gf(e.default),e=>console.error(`Kobi Kit: os rótulos de "${t}" não chegaram.`,e)),ff.set(t,r)),r}function tp(){hf&&(pf=document.documentElement.dir||`ltr`,mf=document.documentElement.lang||navigator.language,_f(mf));for(let e of lf)e.requestUpdate()}function np(e){let t=nu(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?uf.get(`${n}-${r}`):void 0,idioma:uf.get(n)}}var rp=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){lf.add(this.host),this.host.lang&&_f(this.host.lang)}hostDisconnected(){lf.delete(this.host)}dir(){return`${this.host.dir||pf}`.toLowerCase()}lang(){return`${this.host.lang||mf}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=np(r);return!!(i?.[e]??a?.[e]??(n?df?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=np(this.lang()),i=n?.[e]??r?.[e]??df?.[e];return i===void 0?(console.error(`Nenhuma tradução encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return rd(this.lang())}comparar(e,t,n){return cf(this.lang(),e,t,n)}};gf(fl);var ip=fl,ap,op=({a:class extends rp{static#e=ap=()=>(gf(ip),this)}}.a,ap());gf(dl);var sp=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function cp(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var lp=globalThis,up=lp.ShadowRoot&&(lp.ShadyCSS===void 0||lp.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,dp=Symbol(),fp=new WeakMap,pp=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==dp)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(up&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=fp.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&fp.set(t,e))}return e}toString(){return this.cssText}},mp=e=>new pp(typeof e==`string`?e:e+``,void 0,dp),j=(e,...t)=>new pp(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,dp),hp=(e,t)=>{if(up)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=lp.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},gp=up?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return mp(t)})(e):e,{is:_p,defineProperty:em,getOwnPropertyDescriptor:tm,getOwnPropertyNames:nm,getOwnPropertySymbols:rm,getPrototypeOf:im}=Object,am=globalThis,om=am.trustedTypes,sm=om?om.emptyScript:``,cm=am.reactiveElementPolyfillSupport,lm=(e,t)=>e,um={toAttribute(e,t){switch(t){case Boolean:e=e?sm:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},dm=(e,t)=>!_p(e,t),fm={attribute:!0,type:String,converter:um,reflect:!1,useDefault:!1,hasChanged:dm};Symbol.metadata??=Symbol(`metadata`),am.litPropertyMetadata??=new WeakMap;var pm=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=fm){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&em(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=tm(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??fm}static _$Ei(){if(this.hasOwnProperty(lm(`elementProperties`)))return;let e=im(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(lm(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(lm(`properties`))){let e=this.properties,t=[...nm(e),...rm(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(gp(e))}else e!==void 0&&t.push(gp(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return hp(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?um:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?um:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??dm)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};pm.elementStyles=[],pm.shadowRootOptions={mode:`open`},pm[lm(`elementProperties`)]=new Map,pm[lm(`finalized`)]=new Map,cm?.({ReactiveElement:pm}),(am.reactiveElementVersions??=[]).push(`2.1.2`);var mm=globalThis,hm=e=>e,gm=mm.trustedTypes,_m=gm?gm.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,eh=`$lit$`,M=`lit$${Math.random().toFixed(9).slice(2)}$`,th=`?`+M,nh=`<${th}>`,N=document,rh=()=>N.createComment(``),ih=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ah=Array.isArray,oh=e=>ah(e)||typeof e?.[Symbol.iterator]==`function`,sh=`[ 	
\f\r]`,ch=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,lh=/-->/g,uh=/>/g,P=RegExp(`>|${sh}(?:([^\\s"'>=/]+)(${sh}*=${sh}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),dh=/'/g,fh=/"/g,ph=/^(?:script|style|textarea|title)$/i,F=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),I=Symbol.for(`lit-noChange`),L=Symbol.for(`lit-nothing`),mh=new WeakMap,hh=N.createTreeWalker(N,129);function gh(e,t){if(!ah(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return _m===void 0?t:_m.createHTML(t)}var _h=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=ch;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===ch?c[1]===`!--`?o=lh:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=P):(ph.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=P):o=uh:o===P?c[0]===`>`?(o=i??ch,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?P:c[3]===`"`?fh:dh):o===fh||o===dh?o=P:o===lh||o===uh?o=ch:(o=P,i=void 0);let d=o===P&&e[t+1].startsWith(`/>`)?` `:``;a+=o===ch?n+nh:l>=0?(r.push(s),n.slice(0,l)+eh+n.slice(l)+M+d):n+M+(l===-2?t:d)}return[gh(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},eg=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=_h(t,n);if(this.el=e.createElement(l,r),hh.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=hh.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(eh)){let t=u[o++],n=i.getAttribute(e).split(M),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?ag:r[1]===`?`?og:r[1]===`@`?sg:ig}),i.removeAttribute(e)}else e.startsWith(M)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ph.test(i.tagName)){let e=i.textContent.split(M),t=e.length-1;if(t>0){i.textContent=gm?gm.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],rh()),hh.nextNode(),c.push({type:2,index:++a});i.append(e[t],rh())}}}else if(i.nodeType===8){if(i.data===th)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(M,e+1))!==-1;)c.push({type:7,index:a}),e+=M.length-1}}a++}}static createElement(e,t){let n=N.createElement(`template`);return n.innerHTML=e,n}};function tg(e,t,n=e,r){if(t===I)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=ih(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=tg(e,i._$AS(e,t.values),i,r)),t}var ng=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??N).importNode(t,!0);hh.currentNode=r;let i=hh.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new rg(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new cg(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=hh.nextNode(),a++)}return hh.currentNode=N,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},rg=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=L,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=tg(this,e,t),ih(e)?e===L||e==null||e===``?(this._$AH!==L&&this._$AR(),this._$AH=L):e!==this._$AH&&e!==I&&this._(e):e._$litType$===void 0?e.nodeType===void 0?oh(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==L&&ih(this._$AH)?this._$AA.nextSibling.data=e:this.T(N.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=eg.createElement(gh(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ng(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=mh.get(e.strings);return t===void 0&&mh.set(e.strings,t=new eg(e)),t}k(t){ah(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(rh()),this.O(rh()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=hm(e).nextSibling;hm(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ig=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=L,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=L}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=tg(this,e,t,0),(a=!ih(e)||e!==this._$AH&&e!==I)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=tg(this,r[n+o],t,o))===I&&(s=this._$AH[o]),a||=!ih(s)||s!==this._$AH[o],s===L?e=L:e!==L&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===L?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},ag=class extends ig{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===L?void 0:e}},og=class extends ig{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==L)}},sg=class extends ig{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=tg(this,e,t,0)??L)===I)return;let n=this._$AH,r=e===L&&n!==L||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==L&&(n===L||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},cg=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){tg(this,e)}},lg={M:eh,P:M,A:th,C:1,L:_h,R:ng,D:oh,V:tg,I:rg,H:ig,N:og,U:sg,B:ag,F:cg};(0,mm.litHtmlPolyfillSupport)?.(eg,rg),(mm.litHtmlVersions??=[]).push(`3.3.3`);var ug=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new rg(t.insertBefore(rh(),e),e,void 0,n??{})}return i._$AI(e),i},dg=globalThis,fg=class extends pm{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ug(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};fg._$litElement$=!0,fg.finalized=!0,dg.litElementHydrateSupport?.({LitElement:fg}),(0,dg.litElementPolyfillSupport)?.({LitElement:fg}),(dg.litElementVersions??=[]).push(`4.2.2`);var pg=j`
  :host {
    display: inline-block;
    color: var(--kk-color-neutral-600);
    font-size: x-medium;
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--kk-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--kk-spacing-x-small);
    cursor: pointer;
    transition: var(--kk-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`,mg=Symbol.for(``),hg=e=>{if(e?.r===mg)return e?._$litStatic$},gg=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:mg}),_g=new Map,e_=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=hg(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=_g.get(e))===void 0&&(o.raw=o,_g.set(e,t=o)),n=s}return e(t,...n)})(F),t_={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},n_=new WeakMap,r_=new WeakMap,i_=new WeakMap,a_=new WeakSet,o_=new WeakMap,s_=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),o_.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),o_.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,n_.has(this.form)?n_.get(this.form).add(this.host):n_.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),r_.has(this.form)||(r_.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),i_.has(this.form)||(i_.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=n_.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),r_.has(this.form)&&(this.form.reportValidity=r_.get(this.form),r_.delete(this.form)),i_.has(this.form)&&(this.form.checkValidity=i_.get(this.form),i_.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&n_.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),o_.set(this.host,[])};handleInteraction=e=>{let t=o_.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?a_.add(e):a_.delete(e),e.requestUpdate()}doAction(e,t){this.form&&l_(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!a_.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},c_=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function l_(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var R=e=>e??L,u_={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},d_=e=>(...t)=>({_$litDirective$:e,values:t}),f_=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},p_=d_(class extends f_{constructor(e){if(super(e),e.type!==u_.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return I}}),{I:m_}=lg,h_=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,g_=e=>e.strings===void 0,__={},e1=(e,t=__)=>e._$AH=t,t1={name:`default`,resolver:(e,t)=>i(`assets/icons/${t}/${e}.svg`)},n1=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>i(`assets/${e}/${t}.svg`)})),r1={caret:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M15 6l-6 6l6 6" /> </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M9 6l6 6l-6 6" /> </svg>
  `,calendar:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" /> <path d="M16 3v4" /> <path d="M8 3v4" /> <path d="M4 11h16" /> <path d="M11 15h1" /> <path d="M12 15v3" /> </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" /> <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" /> </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" /> </svg>
  `,"eye-off":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" /> <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" /> <path d="M3 3l18 18" /> </svg>
  `,"color-picker":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M11 7l6 6" /> <path d="M4 16l11.7 -11.7a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4l-11.7 11.7h-4v-4" /> </svg>
  `,menu:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" /> </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> </svg>
  `,user:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M12 2a5 5 0 1 1 -5 5l.005 -.217a5 5 0 0 1 4.995 -4.783z" /> <path d="M14 14a5 5 0 0 1 5 5v1a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-1a5 5 0 0 1 5 -5h4z" /> </svg>
  `,"player-play":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" /> </svg>
  `,"player-pause":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> <path d="M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> </svg>
  `,star:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" /> </svg>
  `,x:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M18 6l-12 12" /> <path d="M6 6l12 12" /> </svg>
  `,"circle-x":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" /> </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `},i1=[t1,{name:`system`,resolver:e=>e in r1?`data:image/svg+xml,${encodeURIComponent(r1[e])}`:``},...n1],a1=[];function o1(e){a1.push(e)}function s1(e){a1=a1.filter(t=>t!==e)}function c1(e){return i1.find(t=>t.name===e)}var l1=j`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`,u1=j`
  @layer kobi.components {
    :host {
      box-sizing: border-box;
    }

    :host *,
    :host *::before,
    :host *::after {
      box-sizing: inherit;
    }

    [hidden] {
      display: none !important;
    }
  }
`,d1={attribute:!0,type:String,converter:um,reflect:!1,hasChanged:dm},f1=(e=d1,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function z(e){return(t,n)=>typeof n==`object`?f1(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function p1(e){return z({...e,state:!0,attribute:!1})}var m1=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function h1(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return m1(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return m1(n,r,{get(){return a(this)}})}}var g1=new WeakMap,_1=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=g1.get(this);r?r.push(t):g1.set(this,[t])})};function e0(e,t,n){let r=g1.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||um,c=(typeof s==`function`?s:s?.fromAttribute??um.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var t0=new WeakMap;function B(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=t0.get(this);i?i.push(t):t0.set(this,[t])})}}function n0(e,t){let n=t0.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var r0=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function i0(e){return{...Object.fromEntries(r0.map(t=>[t,e[t]===!0])),valid:!r0.some(t=>e[t])}}var a0=class{states=void 0;#e;#t=i0({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=i0(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function o0(e){return typeof e.attachInternals==`function`?e.attachInternals():new a0(e)}var s0,c0,l0,V,u0,d0,f0,H=class extends (l0=fg,c0=[z()],s0=[z()],l0){constructor(){super(),_(this,`_internals`),v(this,u0,h(V,8,this)),h(V,11,this),v(this,d0,h(V,12,this)),h(V,15,this),v(this,f0,!1),_(this,`initialReflectedProperties`,new Map),this._internals=o0(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ie(this,f0)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ae(this,f0,!0)),e0(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){n0(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};V=f(l0),u0=new WeakMap,d0=new WeakMap,f0=new WeakMap,g(V,4,`dir`,c0,H,u0),g(V,4,`lang`,s0,H,d0),m(V,H),_(H,`version`,`0.0.0`),_(H,`dependencies`,{});var p0=Symbol(),m0=Symbol(),h0,g0=new Map,_0,ev,tv,nv,rv,iv,av,ov,sv,U,cv,lv,uv,dv,fv,pv,W=class extends (sv=H,ov=[p1()],av=[z({reflect:!0})],iv=[z()],rv=[z()],nv=[z({reflect:!0})],tv=[z({reflect:!0})],ev=[B(`label`)],_0=[B([`name`,`src`,`library`,`variant`])],sv){constructor(){super(...arguments),h(U,5,this),_(this,`initialRender`,!1),v(this,cv,h(U,8,this,null)),h(U,11,this),v(this,lv,h(U,12,this)),h(U,15,this),v(this,uv,h(U,16,this)),h(U,19,this),v(this,dv,h(U,20,this,``)),h(U,23,this),v(this,fv,h(U,24,this,`default`)),h(U,27,this),v(this,pv,h(U,28,this,`outline`)),h(U,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=F`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?p0:m0}catch{return m0}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return p0;h0||=new DOMParser;let r=h0.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):p0}catch{return p0}}connectedCallback(){super.connectedCallback(),o1(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),s1(this)}getIconSource(){let e=c1(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?c1(this.library):void 0;if(!e){this.svg=null;return}let r=g0.get(e);if(r||(r=this.resolveIcon(e,n),g0.set(e,r)),!this.initialRender)return;let i=await r;if(i===m0&&g0.delete(e),e===this.getIconSource().url){if(h_(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case m0:case p0:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};U=f(sv),cv=new WeakMap,lv=new WeakMap,uv=new WeakMap,dv=new WeakMap,fv=new WeakMap,pv=new WeakMap,g(U,4,`svg`,ov,W,cv),g(U,4,`name`,av,W,lv),g(U,4,`src`,iv,W,uv),g(U,4,`label`,rv,W,dv),g(U,4,`library`,nv,W,fv),g(U,4,`variant`,tv,W,pv),g(U,1,`handleLabelChange`,ev,W),g(U,1,`setIcon`,_0,W),m(U,W),_(W,`styles`,[u1,l1]);var mv,hv,gv,_v,ey,ty,ny,ry,iy,ay,oy,sy,cy,ly,G,uy,dy,fy,py,my,hy,gy,_y,e2,t2,n2,r2,i2,K=class extends (ly=H,cy=[h1(`.icon-button`)],sy=[p1()],oy=[z()],ay=[z()],iy=[z()],ry=[z()],ny=[z()],ty=[z()],ey=[z()],_v=[z()],gv=[z({type:Boolean,reflect:!0})],hv=[z()],mv=[z({reflect:!0})],ly){constructor(){super(...arguments),v(this,uy,h(G,8,this)),h(G,11,this),v(this,dy,h(G,12,this,!1)),h(G,15,this),v(this,fy,h(G,16,this)),h(G,19,this),v(this,py,h(G,20,this)),h(G,23,this),v(this,my,h(G,24,this,`outline`)),h(G,27,this),v(this,hy,h(G,28,this)),h(G,31,this),v(this,gy,h(G,32,this)),h(G,35,this),v(this,_y,h(G,36,this)),h(G,39,this),v(this,e2,h(G,40,this)),h(G,43,this),v(this,t2,h(G,44,this,``)),h(G,47,this),v(this,n2,h(G,48,this,!1)),h(G,51,this),v(this,r2,h(G,52,this,`button`)),h(G,55,this),v(this,i2,h(G,56,this)),h(G,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&l_(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?gg`a`:gg`button`;return e_`
      <${t}
        part="base"
        class=${p_({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${R(e?void 0:this.disabled)}
        type=${R(e?void 0:this.type)}
        href=${R(e?this.href:void 0)}
        target=${R(e?this.target:void 0)}
        download=${R(e?this.download:void 0)}
        rel=${R(e&&this.target?`noreferrer noopener`:void 0)}
        role=${R(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-label="${this.label}"
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <kk-icon
          class="icon-button__icon"
          name=${R(this.name)}
          library=${R(this.library)}
          variant=${this.variant}
          src=${R(this.src)}
          aria-hidden="true"
        ></kk-icon>
      </${t}>
    `}};G=f(ly),uy=new WeakMap,dy=new WeakMap,fy=new WeakMap,py=new WeakMap,my=new WeakMap,hy=new WeakMap,gy=new WeakMap,_y=new WeakMap,e2=new WeakMap,t2=new WeakMap,n2=new WeakMap,r2=new WeakMap,i2=new WeakMap,g(G,4,`button`,cy,K,uy),g(G,4,`hasFocus`,sy,K,dy),g(G,4,`name`,oy,K,fy),g(G,4,`library`,ay,K,py),g(G,4,`variant`,iy,K,my),g(G,4,`src`,ry,K,hy),g(G,4,`href`,ny,K,gy),g(G,4,`target`,ty,K,_y),g(G,4,`download`,ey,K,e2),g(G,4,`label`,_v,K,t2),g(G,4,`disabled`,gv,K,n2),g(G,4,`type`,hv,K,r2),g(G,4,`form`,mv,K,i2),m(G,K),_(K,`styles`,[u1,pg]),_(K,`dependencies`,{"kk-icon":W});var a2=j`
  :host {
    display: contents;

    /* A margem zera aqui, e a parte base a herda de quem usa. */
    margin: 0;

    /*
     * **A tinta é chapada, e a barra é lateral.** Foi o desenho pedido nas quatro
     * referências de packages/kit/referencias/: um bloco de aviso é lido de
     * relance, e um véu que desbota tira do corpo justamente a cor que diz de que
     * tipo de aviso se trata — a metade de baixo de um alerta longo ficava igual à
     * de um alerta de outra variante. A barra à esquerda corre a altura inteira e
     * responde a mesma pergunta sem depender de o topo estar visível.
     *
     * O kk-card e o kk-stat continuam com a faixa no topo e o véu que desce: lá o
     * conteúdo é painel, não aviso, e o degradê é o que separa o cabeçalho do
     * corpo. É por isso que a força da tinta ainda vem do tema — o
     * --kk-tint-strength é o mesmo dos três — e só o alcance saiu: sem degradê
     * não há até onde descer.
     */
    --kk-alert-tint-strength: var(--kk-tint-strength);
  }

  .alert {
    /*
     * A cor do tema (styles/tema.styles.ts), ou a que o app der em
     * --kk-alert-accent-color: a barra, o ícone, a contagem regressiva e a tinta
     * saem dela só, e seguem juntos por construção.
     */
    --_acento: var(--kk-alert-accent-color, var(--kk-tema-bg));

    /*
     * A mistura é com o fundo do painel, e não com transparent: chapada, ela é
     * uma cor só, e uma cor com alfa por cima de um fundo que já pode ser
     * translúcido (o alerta flutuante empilhado) mudaria de tom conforme o que
     * estivesse atrás dele.
     */
    --kk-alert-tint-color: color-mix(
      in oklab,
      var(--_acento) var(--kk-alert-tint-strength),
      var(--kk-panel-background-color)
    );

    position: relative;
    display: flex;
    align-items: stretch;
    background-color: var(--kk-alert-tint-color);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-inline-start-width: calc(var(--kk-panel-border-width) * 3);
    border-inline-start-color: var(--_acento);
    border-radius: var(--kk-border-radius-medium);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-normal);
    line-height: 1.6;
    color: var(--kk-color-neutral-700);
    margin: inherit;
    overflow: hidden;

    /*
     * Abrir e fechar é CSS: opacidade e escala, com o display saindo de none pelo
     * allow-discrete — ele entra no começo ao abrir e só sai no FIM ao fechar — e o
     * @starting-style dando o ponto de partida. Ele vale também para o PRIMEIRO desenho,
     * e é isso que a classe alert--transicao segura: um <kk-alert open> nasceria a 80 % e
     * cresceria à vista — e o botão de fechar andaria debaixo de quem já foi clicá-lo. Ela
     * só entra depois do primeiro desenho, na primeira troca de open. Quem espera o fim é
     * o componente, pelo getAnimations().
     */
    opacity: 1;
    scale: 1;
    transition:
      opacity var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      scale var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      display var(--kk-alert-transition, var(--kk-transition-medium)) allow-discrete;

    /*
     * NÃO declare container-type aqui. Como o :host é display: contents, é este .alert
     * que participa do layout do avô — e com contenção de tamanho inline ele para de
     * tirar a largura do próprio conteúdo. Em contexto de bloco ainda funcionava, mas
     * dentro de um flex o alerta encolhia para 2px e virava um risco na tela. Vale o
     * mesmo raciocínio do card.styles.ts, onde isto está explicado por extenso.
     */
  }

  .alert:not(.alert--open) {
    display: none;
    opacity: 0;
    scale: 0.8;
  }

  @starting-style {
    .alert--open.alert--transicao {
      opacity: 0;
      scale: 0.8;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .alert {
      transition: none;
    }
  }

  .alert:not(.alert--has-icon) .alert__icon,
  .alert:not(.alert--closable) .alert__close-button {
    display: none;
  }

  .alert__icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-large);
    padding-inline-start: var(--kk-spacing-large);
    color: var(--_acento);
  }

  .alert--has-countdown {
    border-block-end: none;
  }

  .alert__message {
    flex: 1 1 auto;
    display: block;
    padding: var(--kk-spacing-large);
    overflow: hidden;
  }

  /* O ícone e o traço trazem a cor do tipo de aviso; o título fica no texto, para o contraste. */
  .alert__heading {
    margin-block-end: var(--kk-spacing-3x-small);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
    line-height: var(--kk-line-height-dense);
    color: var(--kk-color-neutral-1000);
  }

  .alert__action {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-x-small);
    margin-block-start: var(--kk-spacing-small);
  }

  .alert__action[hidden] {
    display: none;
  }

  .alert__close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-medium);
    margin-inline-end: var(--kk-spacing-medium);
    align-self: center;
  }

  .alert__countdown {
    position: absolute;
    inset-block-end: 0;
    inset-inline-start: 0;
    width: 100%;
    height: calc(var(--kk-panel-border-width) * 3);
    background-color: var(--kk-panel-border-color);
    display: flex;
  }

  .alert__countdown--ltr {
    justify-content: flex-end;
  }

  .alert__countdown .alert__countdown-elapsed {
    height: 100%;
    width: 0;
    background-color: var(--_acento);
  }

  .alert__timer {
    display: none;
  }
`;async function o2(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var s2=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function c2(e){return typeof e==`string`&&s2.includes(e)}function l2(e,t){if(c2(e))return e;if(c2(t))return t}var u2=j`
  :host([tema='primary']),
  .tema--primary {
    --kk-tema-bg: var(--kk-primary-bg);
    --kk-tema-bg-subtle: var(--kk-primary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-primary-bg-muted);
    --kk-tema-fg: var(--kk-primary-fg);
    --kk-tema-fg-emphasis: var(--kk-primary-fg-emphasis);
    --kk-tema-contrast: var(--kk-primary-contrast);
    --kk-tema-border: var(--kk-primary-border);
  }

  :host([tema='accent']),
  .tema--accent {
    --kk-tema-bg: var(--kk-accent-bg);
    --kk-tema-bg-subtle: var(--kk-accent-bg-subtle);
    --kk-tema-bg-muted: var(--kk-accent-bg-muted);
    --kk-tema-fg: var(--kk-accent-fg);
    --kk-tema-fg-emphasis: var(--kk-accent-fg-emphasis);
    --kk-tema-contrast: var(--kk-accent-contrast);
    --kk-tema-border: var(--kk-accent-border);
  }

  :host([tema='success']),
  .tema--success {
    --kk-tema-bg: var(--kk-success-bg);
    --kk-tema-bg-subtle: var(--kk-success-bg-subtle);
    --kk-tema-bg-muted: var(--kk-success-bg-muted);
    --kk-tema-fg: var(--kk-success-fg);
    --kk-tema-fg-emphasis: var(--kk-success-fg-emphasis);
    --kk-tema-contrast: var(--kk-success-contrast);
    --kk-tema-border: var(--kk-success-border);
  }

  :host([tema='warning']),
  .tema--warning {
    --kk-tema-bg: var(--kk-warning-bg);
    --kk-tema-bg-subtle: var(--kk-warning-bg-subtle);
    --kk-tema-bg-muted: var(--kk-warning-bg-muted);
    --kk-tema-fg: var(--kk-warning-fg);
    --kk-tema-fg-emphasis: var(--kk-warning-fg-emphasis);
    --kk-tema-contrast: var(--kk-warning-contrast);
    --kk-tema-border: var(--kk-warning-border);
  }

  :host([tema='danger']),
  .tema--danger {
    --kk-tema-bg: var(--kk-danger-bg);
    --kk-tema-bg-subtle: var(--kk-danger-bg-subtle);
    --kk-tema-bg-muted: var(--kk-danger-bg-muted);
    --kk-tema-fg: var(--kk-danger-fg);
    --kk-tema-fg-emphasis: var(--kk-danger-fg-emphasis);
    --kk-tema-contrast: var(--kk-danger-contrast);
    --kk-tema-border: var(--kk-danger-border);
  }

  :host([tema='info']),
  .tema--info {
    --kk-tema-bg: var(--kk-info-bg);
    --kk-tema-bg-subtle: var(--kk-info-bg-subtle);
    --kk-tema-bg-muted: var(--kk-info-bg-muted);
    --kk-tema-fg: var(--kk-info-fg);
    --kk-tema-fg-emphasis: var(--kk-info-fg-emphasis);
    --kk-tema-contrast: var(--kk-info-contrast);
    --kk-tema-border: var(--kk-info-border);
  }

  :host([tema='inverse']),
  .tema--inverse {
    --kk-tema-bg: var(--kk-inverse-bg);
    --kk-tema-bg-subtle: var(--kk-inverse-bg-subtle);
    --kk-tema-bg-muted: var(--kk-inverse-bg-muted);
    --kk-tema-fg: var(--kk-inverse-fg);
    --kk-tema-fg-emphasis: var(--kk-inverse-fg-emphasis);
    --kk-tema-contrast: var(--kk-inverse-contrast);
    --kk-tema-border: var(--kk-inverse-border);
  }

  :host([tema='secondary']),
  .tema--secondary {
    --kk-tema-bg: var(--kk-secondary-bg);
    --kk-tema-bg-subtle: var(--kk-secondary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-secondary-bg-muted);
    --kk-tema-fg: var(--kk-secondary-fg);
    --kk-tema-fg-emphasis: var(--kk-secondary-fg-emphasis);
    --kk-tema-contrast: var(--kk-secondary-contrast);
    --kk-tema-border: var(--kk-secondary-border);
  }

  :host([tema='neutral']),
  .tema--neutral {
    --kk-tema-bg: var(--kk-neutral-bg);
    --kk-tema-bg-subtle: var(--kk-neutral-bg-subtle);
    --kk-tema-bg-muted: var(--kk-neutral-bg-muted);
    --kk-tema-fg: var(--kk-neutral-fg);
    --kk-tema-fg-emphasis: var(--kk-neutral-fg-emphasis);
    --kk-tema-contrast: var(--kk-neutral-contrast);
    --kk-tema-border: var(--kk-neutral-border);
  }
`,d2=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},f2,p2,m2,h2,g2,_2,e4,t4,n4,r4,i4,a4,o4,s4,q,c4,l4,u4,d4,f4,p4,m4,h4,g4,_4,e3,J=class e extends (s4=H,o4=[h1(`[part~="base"]`)],a4=[h1(`.alert__countdown-elapsed`)],i4=[z({type:Boolean,reflect:!0})],r4=[z()],n4=[z({type:Boolean,reflect:!0})],t4=[z({reflect:!0})],e4=[z({reflect:!0})],_2=[z({type:Number})],g2=[z({type:String,reflect:!0})],h2=[p1()],m2=[p1()],p2=[B(`open`,{waitUntilFirstUpdate:!0})],f2=[B(`duration`)],s4){constructor(){super(...arguments),h(q,5,this),_(this,`autoHideTimeout`),_(this,`remainingTimeInterval`),_(this,`countdownAnimation`),_(this,`hasSlotController`,new d2(this,`icon`,`heading`,`action`)),_(this,`localize`,new op(this)),_(this,`origemDoFoco`),v(this,c4,h(q,8,this)),h(q,11,this),v(this,l4,h(q,12,this)),h(q,15,this),v(this,u4,h(q,16,this,!1)),h(q,19,this),v(this,d4,h(q,20,this,``)),h(q,23,this),v(this,f4,h(q,24,this,!1)),h(q,27,this),v(this,p4,h(q,28,this,``)),h(q,31,this),v(this,m4,h(q,32,this,`primary`)),h(q,35,this),v(this,h4,h(q,36,this,1/0)),h(q,39,this),v(this,g4,h(q,40,this)),h(q,43,this),v(this,_4,h(q,44,this,this.duration)),h(q,47,this),v(this,e3,h(q,48,this,!1)),h(q,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await o2(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);sp(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await o2(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,cp(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,cp(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return F`
      <div
        part="base"
        class=${p_({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${l2(this.tema,this.variant)??`primary`}`]:!0})}
        role="alert"
        aria-hidden=${this.open?`false`:`true`}
        @mouseenter=${this.pauseAutoHide}
        @mouseleave=${this.resumeAutoHide}
        @focusin=${this.handleFocusIn}
      >
        <div part="icon" class="alert__icon">
          <slot name="icon"></slot>
        </div>

        <div part="message" class="alert__message" aria-live="polite">
          ${this.heading||this.hasSlotController.test(`heading`)?F`<div part="heading" class="alert__heading"><slot name="heading">${this.heading}</slot></div>`:L}
          <slot></slot>
          <div part="action" class="alert__action" ?hidden=${!this.hasSlotController.test(`action`)}>
            <slot name="action"></slot>
          </div>
        </div>

        ${this.closable?F`
              <kk-icon-button
                part="close-button"
                exportparts="base:close-button__base"
                class="alert__close-button"
                name="x"
                library="system"
                label=${this.localize.term(`close`)}
                @click=${this.handleCloseClick}
              ></kk-icon-button>
            `:``}

        <div role="timer" class="alert__timer">${this.remainingTime}</div>

        ${this.countdown?F`
              <div
                class=${p_({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};q=f(s4),c4=new WeakMap,l4=new WeakMap,u4=new WeakMap,d4=new WeakMap,f4=new WeakMap,p4=new WeakMap,m4=new WeakMap,h4=new WeakMap,g4=new WeakMap,_4=new WeakMap,e3=new WeakMap,g(q,4,`base`,o4,J,c4),g(q,4,`countdownElement`,a4,J,l4),g(q,4,`open`,i4,J,u4),g(q,4,`heading`,r4,J,d4),g(q,4,`closable`,n4,J,f4),g(q,4,`tema`,t4,J,p4),g(q,4,`variant`,e4,J,m4),g(q,4,`duration`,_2,J,h4),g(q,4,`countdown`,g2,J,g4),g(q,4,`remainingTime`,h2,J,_4),g(q,4,`transicao`,m2,J,e3),g(q,1,`handleOpenChange`,p2,J),g(q,1,`handleDurationChange`,f2,J),m(q,J),_(J,`styles`,[u1,u2,a2]),_(J,`dependencies`,{"kk-icon-button":K}),_(J,`currentToastStack`),J.define(`kk-alert`);var t3=j`
  :host {
    --kk-spinner-track-width: 2px;
    --kk-spinner-track-color: var(--kk-color-neutral-agnostic);
    --kk-spinner-indicator-color: var(--kk-color-primary-600);
    --kk-spinner-speed: 2s;

    display: inline-flex;
    width: 1em;
    height: 1em;
    flex: none;
  }

  .spinner {
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
  }

  .spinner__track,
  .spinner__indicator {
    fill: none;
    stroke-width: var(--kk-spinner-track-width);
    r: calc(0.5em - var(--kk-spinner-track-width) / 2);
    cx: 0.5em;
    cy: 0.5em;
    transform-origin: 50% 50%;
  }

  .spinner__track {
    stroke: var(--kk-spinner-track-color);
    transform-origin: 0% 0%;
  }

  .spinner__indicator {
    stroke: var(--kk-spinner-indicator-color);
    stroke-linecap: round;
    stroke-dasharray: 150% 75%;
    animation: spin var(--kk-spinner-speed) linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
      stroke-dasharray: 0.05em, 3em;
    }

    50% {
      transform: rotate(450deg);
      stroke-dasharray: 1.375em, 1.375em;
    }

    100% {
      transform: rotate(1080deg);
      stroke-dasharray: 0.05em, 3em;
    }
  }
`,n3=class extends H{static styles=[u1,t3];localize=new op(this);render(){return F`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function r3(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function i3(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var a3=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),i3(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,r3(t),t)}},o3=j`
  :host {
    display: inline-block;
    position: relative;
    width: auto;
    cursor: pointer;
  }

  .button {
    display: inline-flex;
    align-items: stretch;
    justify-content: center;
    width: 100%;
    border-style: solid;
    border-width: var(--kk-input-border-width);
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-font-weight-semibold);
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    padding: 0;
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) color,
      var(--kk-transition-x-fast) border,
      var(--kk-transition-x-fast) box-shadow;
    cursor: inherit;
  }

  .button::-moz-focus-inner {
    border: 0;
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  :host(:state(--disabled)) .button {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Desabilitado, os eventos de mouse dos filhos não sobem. */
  :host(:state(--disabled)) .button * {
    pointer-events: none;
  }

  .button__prefix,
  .button__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .button__label {
    display: inline-block;
  }

  .button__label::slotted(kk-icon) {
    vertical-align: -2px;
  }

  /*
   * Botão padrão
   */

  /* Default */
  .button--standard.button--default {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:hover {
    background-color: var(--kk-color-primary-50);
    border-color: var(--kk-color-primary-300);
    color: var(--kk-primary-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:active {
    background-color: var(--kk-color-primary-100);
    border-color: var(--kk-color-primary-400);
    color: var(--kk-primary-fg);
  }

  /* Com tema: a cor cheia do papel (styles/tema.styles.ts), uma regra para todos. */
  .button--standard.button--tema {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O passar do mouse puxa a cor cheia na direção do texto que vai sobre ela. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:hover {
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:active {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
  }

  /*
   * Botão de contorno
   */

  .button--outline {
    background: none;
    border: solid 1px;
  }

  /* Default */
  .button--outline.button--default {
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default.button--checked {
    border-color: var(--kk-color-primary-600);
    background-color: var(--kk-color-primary-600);
    color: var(--kk-color-neutral-0);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:active {
    border-color: var(--kk-color-primary-700);
    background-color: var(--kk-color-primary-700);
    color: var(--kk-color-neutral-0);
  }

  /* Com tema */
  .button--outline.button--tema {
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema.button--checked {
    background-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O apertar afunda a cor cheia na direção do texto da página: escurece no claro e clareia no escuro. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:active {
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    color: var(--kk-tema-contrast);
  }

  @media (forced-colors: active) {
    :host(:not(:state(--disabled))) .button.button--outline.button--checked {
      outline: solid 2px transparent;
    }
  }

  /*
   * Botão de texto
   */

  .button--text {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:hover {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:focus-visible {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:active {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  /*
   * Modificadores de tamanho
   */

  .button--small {
    height: auto;
    min-height: var(--kk-input-height-small);
    font-size: var(--kk-button-font-size-small);
    line-height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-small);
  }

  .button--medium {
    height: auto;
    min-height: var(--kk-input-height-medium);
    font-size: var(--kk-button-font-size-medium);
    line-height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-medium);
  }

  .button--large {
    height: auto;
    min-height: var(--kk-input-height-large);
    font-size: var(--kk-button-font-size-large);
    line-height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-large);
  }

  /*
   * Modificador pill
   */

  .button--pill.button--small {
    border-radius: var(--kk-input-height-small);
  }

  .button--pill.button--medium {
    border-radius: var(--kk-input-height-medium);
  }

  .button--pill.button--large {
    border-radius: var(--kk-input-height-large);
  }

  /*
   * Modificador circle
   */

  .button--circle {
    padding-inline: 0;
  }

  .button--circle.button--small {
    width: var(--kk-input-height-small);
    border-radius: 50%;
  }

  .button--circle.button--medium {
    width: var(--kk-input-height-medium);
    border-radius: 50%;
  }

  .button--circle.button--large {
    width: var(--kk-input-height-large);
    border-radius: 50%;
  }

  .button--circle .button__prefix,
  .button--circle .button__suffix,
  .button--circle .button__caret {
    display: none;
  }

  /*
   * Modificador caret
   */

  .button--caret .button__suffix {
    display: none;
  }

  .button--caret .button__caret {
    height: auto;
  }

  /*
   * Modificador loading
   */

  :host(:state(--loading)) .button {
    position: relative;
    cursor: wait;
  }

  :host(:state(--loading)) .button .button__prefix,
  :host(:state(--loading)) .button .button__label,
  :host(:state(--loading)) .button .button__suffix,
  :host(:state(--loading)) .button .button__caret {
    visibility: hidden;
  }

  :host(:state(--loading)) .button kk-spinner {
    --kk-spinner-indicator-color: currentColor;
    position: absolute;
    font-size: 1em;
    height: 1em;
    width: 1em;
    inset-block-start: calc(50% - 0.5em);
    inset-inline-start: calc(50% - 0.5em);
  }

  /*
   * Badges
   */

  .button ::slotted(kk-badge) {
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  .button--rtl ::slotted(kk-badge) {
    inset-inline-end: auto;
    inset-inline-start: 0;
    translate: -50% -50%;
  }

  /*
   * Espaçamento dos botões
   */

  .button--has-label.button--small .button__label {
    padding-inline: var(--kk-spacing-small);
  }

  .button--has-label.button--medium .button__label {
    padding-inline: var(--kk-spacing-medium);
  }

  .button--has-label.button--large .button__label {
    padding-inline: var(--kk-spacing-large);
  }

  .button--has-prefix.button--small {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--small .button__label {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--medium {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--medium .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-suffix.button--small,
  .button--caret.button--small {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--small .button__label,
  .button--caret.button--small .button__label {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--medium,
  .button--caret.button--medium {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--medium .button__label,
  .button--caret.button--medium .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large,
  .button--caret.button--large {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large .button__label,
  .button--caret.button--large .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  /*
   * Modificador swipe
   *
   * Placa de ícone na cor da variante encostada na borda, corpo claro, e um
   * painel da mesma cor que entra deslizando da esquerda no hover.
   *
   * swipe é FORMA, não é cor: quem escolhe a cor continua sendo o tema (ou a
   * variante). Sem tema, vale o --kk-tema-bg da raiz, o primário.
   *
   * Os seletores levam .button junto (.button.button--swipe) porque as regras
   * de variant lá em cima têm duas classes; sem isso o swipe perde a disputa
   * de especificidade em vez de vencer por vir depois.
   */

  .button--swipe {
    --kk-button-accent-color: var(--kk-tema-bg);
  }

  .button.button--swipe {
    position: relative;
    overflow: hidden;
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-color-neutral-700);
    box-shadow: var(--kk-shadow-large);
    /*
     * A cor do rótulo acompanha o painel: no x-fast herdado o texto ficaria
     * branco no branco enquanto o painel ainda estivesse a caminho.
     */
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) border-color,
      var(--kk-transition-medium) color;
  }

  /* A placa encosta na borda — o respiro do prefixo é dela, não do botão. */
  .button.button--swipe.button--has-prefix {
    padding-inline-start: 0;
  }

  .button--swipe .button__decor {
    position: absolute;
    inset: 0;
    z-index: 0;
    background-color: var(--kk-button-accent-color);
    translate: -100% 0;
    transition: var(--kk-transition-medium) translate;
  }

  /* Tudo o que é conteúdo passa por cima do painel. */
  .button--swipe .button__prefix,
  .button--swipe .button__label,
  .button--swipe .button__suffix,
  .button--swipe .button__caret,
  .button--swipe kk-spinner {
    position: relative;
    z-index: 1;
  }

  .button--swipe .button__prefix {
    align-self: stretch;
    justify-content: center;
    padding-inline: var(--kk-spacing-small);
    background-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  .button--swipe.button--has-label .button__label,
  .button--swipe.button--has-prefix .button__label {
    padding-inline: var(--kk-spacing-small) var(--kk-spacing-large);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:focus-visible {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:hover .button__decor,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:focus-visible .button__decor {
    translate: 0 0;
  }

  /*
   * Modificador expand
   *
   * Fechado é um círculo com o ícone do slot prefix; no hover — e no foco de
   * teclado, que o original não previa — cresce em pílula, o ícone sobe para
   * fora de vista e o rótulo ocupa o lugar. O rótulo está sempre no DOM, só
   * recortado: quem usa leitor de tela ouve o botão fechado do mesmo jeito.
   *
   * A largura não é animada — não há como transicionar até "auto". Quem cresce
   * é a coluna do rótulo (0fr → 1fr) e o botão vai atrás; o min-width segura o
   * círculo enquanto ela está fechada. É também por isso que o ícone sai do
   * fluxo: no estado fechado ele não pode ter voto na largura.
   */

  .button.button--expand {
    position: relative;
    overflow: hidden;
    padding-inline: 0;
    /* Raio de pílula numa caixa quadrada é um círculo — sem animar o raio. */
    border-radius: var(--kk-border-radius-pill);
  }

  .button--expand.button--small {
    min-width: var(--kk-input-height-small);
  }

  .button--expand.button--medium {
    min-width: var(--kk-input-height-medium);
  }

  .button--expand.button--large {
    min-width: var(--kk-input-height-large);
  }

  /* O circle fixa a largura e esconde o prefixo; com expand os dois têm de ceder. */
  .button--expand.button--circle {
    width: auto;
  }

  .button--expand .button__prefix {
    display: flex;
    position: absolute;
    inset: 0;
    justify-content: center;
    transition: var(--kk-transition-medium) translate;
  }

  .button--expand .button__reveal {
    display: grid;
    grid-template-columns: 0fr;
    padding-inline: 0;
    transition:
      var(--kk-transition-medium) grid-template-columns,
      var(--kk-transition-medium) padding-inline;
  }

  .button--expand .button__label {
    min-width: 0;
    overflow: hidden;
  }

  /* O respiro do rótulo é do invólucro, que fecha junto com a coluna. */
  .button--expand.button--has-label .button__label,
  .button--expand.button--has-prefix .button__label {
    padding-inline: 0;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__prefix,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__prefix {
    translate: 0 -200%;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__reveal,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__reveal {
    grid-template-columns: 1fr;
    padding-inline: var(--kk-spacing-large);
  }

  /*
   * Sem movimento: os dois estados continuam existindo, o caminho entre eles é
   * que deixa de ser desenhado.
   */
  @media (prefers-reduced-motion: reduce) {
    .button--swipe .button__decor,
    .button--expand .button__prefix,
    .button--expand .button__reveal {
      transition: none;
    }
  }

  /*
   * O grupo aceita botões de todo tipo (com tooltip, gatilho de dropdown...), e por isso o botão nem
   * sempre é filho direto do grupo — o ::slotted não o alcança. O grupo põe estas classes nos
   * botões, e a folha as desenha aqui.
   */

  :host([data-kk-button-group__button--first]:not([data-kk-button-group__button--last])) .button {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([data-kk-button-group__button--inner]) .button {
    border-radius: 0;
  }

  :host([data-kk-button-group__button--last]:not([data-kk-button-group__button--first])) .button {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Todos menos o primeiro. */
  :host([data-kk-button-group__button]:not([data-kk-button-group__button--first])) {
    margin-inline-start: calc(-1 * var(--kk-input-border-width));
  }

  /* Add a visual separator between solid buttons */
  :host(
      [data-kk-button-group__button]:not(
          [data-kk-button-group__button--first],
          [data-kk-button-group__button--radio],
          [variant='default']
        ):not(:hover)
    )
    .button:after {
    content: '';
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    inset-block-end: 0;
    border-inline-start: solid 1px var(--kk-color-neutral-agnostic-strong);
    mix-blend-mode: multiply;
  }

  /* O botão sob o ponteiro, com foco ou marcado sobe, para o anel de foco não ficar cortado. */
  :host([data-kk-button-group__button--hover]) {
    z-index: 1;
  }

  /* Foco e marcado ficam sempre por cima. */
  :host([data-kk-button-group__button--focus]),
  :host([data-kk-button-group__button][checked]) {
    z-index: 2;
  }
`,s3,c3,l3,u3,d3,f3,p3,m3,h3,g3,_3,e6,t6,n6,r6,i6,a6,o6,s6,c6,l6,u6,d6,f6,p6,m6,h6,g6,_6,eb,tb,Y,nb,rb,ib,ab,ob,sb,cb,lb,ub,db,fb,pb,mb,hb,gb,_b,e8,t8,n8,r8,i8,a8,o8,s8,c8,l8,u8,d8,X=class extends (tb=H,eb=[h1(`.button`)],_6=[p1()],g6=[p1()],h6=[z()],m6=[z({reflect:!0})],p6=[z({reflect:!0})],f6=[z({reflect:!0})],d6=[z({type:Boolean,reflect:!0})],u6=[z({type:Boolean,reflect:!0})],l6=[z({type:Boolean,reflect:!0})],c6=[z({type:Boolean,reflect:!0})],s6=[z({type:Boolean,reflect:!0})],o6=[z({type:Boolean,reflect:!0})],a6=[z({type:Boolean,reflect:!0})],i6=[z({type:Boolean,reflect:!0})],r6=[z()],n6=[z()],t6=[z()],e6=[z()],_3=[z()],g3=[z()],h3=[z()],m3=[z()],p3=[z({attribute:`formaction`})],f3=[z({attribute:`formenctype`})],d3=[z({attribute:`formmethod`})],u3=[z({attribute:`formnovalidate`,type:Boolean})],l3=[z({attribute:`formtarget`})],c3=[B(`disabled`,{waitUntilFirstUpdate:!0})],s3=[B(`loading`,{waitUntilFirstUpdate:!0})],tb){constructor(){super(...arguments),h(Y,5,this),_(this,`formControlController`,new s_(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new d2(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new op(this)),v(this,nb,h(Y,8,this)),h(Y,11,this),v(this,rb,h(Y,12,this,!1)),h(Y,15,this),v(this,ib,h(Y,16,this,!1)),h(Y,19,this),v(this,ab,h(Y,20,this,``)),h(Y,23,this),v(this,ob,h(Y,24,this,``)),h(Y,27,this),v(this,sb,h(Y,28,this,`default`)),h(Y,31,this),v(this,cb,h(Y,32,this,`medium`)),h(Y,35,this),v(this,lb,h(Y,36,this,!1)),h(Y,39,this),v(this,ub,h(Y,40,this,!1)),h(Y,43,this),v(this,db,h(Y,44,this,!1)),h(Y,47,this),v(this,fb,h(Y,48,this,!1)),h(Y,51,this),v(this,pb,h(Y,52,this,!1)),h(Y,55,this),v(this,mb,h(Y,56,this,!1)),h(Y,59,this),v(this,hb,h(Y,60,this,!1)),h(Y,63,this),v(this,gb,h(Y,64,this,!1)),h(Y,67,this),v(this,_b,h(Y,68,this,`button`)),h(Y,71,this),v(this,e8,h(Y,72,this,``)),h(Y,75,this),v(this,t8,h(Y,76,this,``)),h(Y,79,this),v(this,n8,h(Y,80,this,``)),h(Y,83,this),v(this,r8,h(Y,84,this)),h(Y,87,this),v(this,i8,h(Y,88,this,`noreferrer noopener`)),h(Y,91,this),v(this,a8,h(Y,92,this)),h(Y,95,this),v(this,o8,h(Y,96,this)),h(Y,99,this),v(this,s8,h(Y,100,this)),h(Y,103,this),v(this,c8,h(Y,104,this)),h(Y,107,this),v(this,l8,h(Y,108,this)),h(Y,111,this),v(this,u8,h(Y,112,this)),h(Y,115,this),v(this,d8,h(Y,116,this)),h(Y,119,this)}get validity(){return this.isButton()?this.button.validity:c_}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),i3(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=l2(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?gg`a`:gg`button`;return e_`
      <${r}
        part="base"
        class=${p_({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
        ?disabled=${R(n?void 0:this.disabled)}
        type=${R(n?void 0:this.type)}
        title=${this.title}
        name=${R(n?void 0:this.name)}
        value=${R(n?void 0:this.value)}
        href=${R(n&&!this.disabled?this.href:void 0)}
        target=${R(n?this.target:void 0)}
        download=${R(n?this.download:void 0)}
        rel=${R(n?this.rel:void 0)}
        role=${R(n?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        ${this.swipe?e_`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?e_`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:e_`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?e_` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?e_`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};Y=f(tb),nb=new WeakMap,rb=new WeakMap,ib=new WeakMap,ab=new WeakMap,ob=new WeakMap,sb=new WeakMap,cb=new WeakMap,lb=new WeakMap,ub=new WeakMap,db=new WeakMap,fb=new WeakMap,pb=new WeakMap,mb=new WeakMap,hb=new WeakMap,gb=new WeakMap,_b=new WeakMap,e8=new WeakMap,t8=new WeakMap,n8=new WeakMap,r8=new WeakMap,i8=new WeakMap,a8=new WeakMap,o8=new WeakMap,s8=new WeakMap,c8=new WeakMap,l8=new WeakMap,u8=new WeakMap,d8=new WeakMap,g(Y,4,`button`,eb,X,nb),g(Y,4,`hasFocus`,_6,X,rb),g(Y,4,`invalid`,g6,X,ib),g(Y,4,`title`,h6,X,ab),g(Y,4,`tema`,m6,X,ob),g(Y,4,`variant`,p6,X,sb),g(Y,4,`size`,f6,X,cb),g(Y,4,`caret`,d6,X,lb),g(Y,4,`disabled`,u6,X,ub),g(Y,4,`loading`,l6,X,db),g(Y,4,`outline`,c6,X,fb),g(Y,4,`pill`,s6,X,pb),g(Y,4,`circle`,o6,X,mb),g(Y,4,`swipe`,a6,X,hb),g(Y,4,`expand`,i6,X,gb),g(Y,4,`type`,r6,X,_b),g(Y,4,`name`,n6,X,e8),g(Y,4,`value`,t6,X,t8),g(Y,4,`href`,e6,X,n8),g(Y,4,`target`,_3,X,r8),g(Y,4,`rel`,g3,X,i8),g(Y,4,`download`,h3,X,a8),g(Y,4,`form`,m3,X,o8),g(Y,4,`formAction`,p3,X,s8),g(Y,4,`formEnctype`,f3,X,c8),g(Y,4,`formMethod`,d3,X,l8),g(Y,4,`formNoValidate`,u3,X,u8),g(Y,4,`formTarget`,l3,X,d8),g(Y,1,`handleDisabledChange`,c3,X),g(Y,1,`handleLoadingChange`,s3,X),m(Y,X),_(X,`styles`,[u1,u2,o3]),_(X,`dependencies`,{"kk-icon":W,"kk-spinner":n3}),X.define(`kk-button`),W.define(`kk-icon`),K.define(`kk-icon-button`);var f8=j`
  :host {
    display: block;
  }

  .input {
    flex: 1 1 auto;
    display: inline-flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    width: 100%;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: text;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
  }

  /* Campo padrão */
  .input--standard {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  :host(:not(:state(--disabled))) .input--standard:hover {
    background-color: var(--kk-input-background-color-hover);
    border-color: var(--kk-input-border-color-hover);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--standard {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--standard .input__control {
    color: var(--kk-input-color-focus);
  }

  :host(:state(--disabled)) .input.input--standard {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  :host(:state(--disabled)) .input.input--standard .input__control {
    color: var(--kk-input-color-disabled);
  }

  :host(:state(--disabled)) .input.input--standard .input__control::placeholder {
    color: var(--kk-input-placeholder-color-disabled);
  }

  /* Validation */
  :host(:state(--invalid)) .input--standard {
    border-color: var(--kk-color-danger-600);
  }

  :host(:state(--invalid):state(--focused)) .input--standard {
    /*
     * Sem light-dark() aqui: dentro de uma folha de componente ele não passa pelo
     * rebaixamento do build do Note, e o Safari anterior ao 17.5 descartava o
     * anel inteiro. Metade do vermelho sobre o fundo serve aos dois temas.
     */
    box-shadow: 0 0 0 var(--kk-focus-ring-width) color-mix(in srgb, var(--kk-color-danger-600), transparent 50%);
  }

  /* Campo preenchido */
  .input--filled {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  :host(:not(:state(--disabled))) .input--filled:hover {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--filled {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  :host(:state(--disabled)) .input.input--filled {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input__control {
    flex: 1 1 auto;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    min-width: 0;
    height: 100%;
    color: var(--kk-input-color);
    border: none;
    box-shadow: none;
    padding: 0;
    margin: 0;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .input__control::-webkit-search-decoration,
  .input__control::-webkit-search-cancel-button,
  .input__control::-webkit-search-results-button,
  .input__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .input__control:-webkit-autofill,
  .input__control:-webkit-autofill:hover,
  .input__control:-webkit-autofill:focus,
  .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--kk-input-height-large) var(--kk-input-background-color-hover) inset !important;
    -webkit-text-fill-color: var(--kk-color-primary-500);
    caret-color: var(--kk-input-color);
  }

  .input--filled .input__control:-webkit-autofill,
  .input--filled .input__control:-webkit-autofill:hover,
  .input--filled .input__control:-webkit-autofill:focus,
  .input--filled .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--kk-input-height-large) var(--kk-input-filled-background-color) inset !important;
  }

  .input__control::placeholder {
    color: var(--kk-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:not(:state(--disabled))) .input:hover .input__control {
    color: var(--kk-input-color-hover);
  }

  .input__control:focus {
    outline: none;
  }

  /*
   * Sem fundo próprio: prefixo e sufixo são partes do campo, não etiquetas
   * grudadas nele. Pintá-los com um tom seu os separava do miolo — e separava
   * de um jeito que nenhum ajuste de token consertava, porque o campo tem três
   * fundos (normal, preenchido, desabilitado) e um tom fixo só podia acertar
   * um. Transparente, os três acertam sozinhos.
   */
  .input__prefix,
  .input__suffix {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;
    background-color: transparent;
  }

  .input__prefix ::slotted(kk-icon),
  .input__suffix ::slotted(kk-icon) {
    color: var(--kk-input-icon-color);
  }

  /*
   * Modificadores de tamanho
   */

  .input--small {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
    height: var(--kk-input-height-small);
  }

  .input--small .input__control {
    height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-small);
  }

  .input--small .input__clear,
  .input--small .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-small) * 2);
  }

  .input--small .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-small);
    padding-inline-end: var(--kk-input-spacing-small);
  }

  .input--small .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-small);
  }

  .input--medium {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
    height: var(--kk-input-height-medium);
  }

  .input--medium .input__control {
    height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-medium);
  }

  .input--medium .input__clear,
  .input--medium .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-medium) * 2);
  }

  .input--medium .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-medium);
    padding-inline-end: var(--kk-input-spacing-medium);
  }

  .input--medium .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-medium);
  }

  .input--large {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
    height: var(--kk-input-height-large);
  }

  .input--large .input__control {
    height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-large);
  }

  .input--large .input__clear,
  .input--large .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-large) * 2);
  }

  .input--large .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-large);
    padding-inline-end: var(--kk-input-spacing-large);
  }

  .input--large .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-large);
  }

  /*
   * Modificador pill
   */

  .input--pill.input--small {
    border-radius: var(--kk-input-height-small);
  }

  .input--pill.input--medium {
    border-radius: var(--kk-input-height-medium);
  }

  .input--pill.input--large {
    border-radius: var(--kk-input-height-large);
  }

  /*
   * Limpar + mostrar senha
   */

  .input__clear,
  .input__password-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--kk-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--kk-transition-fast) color;
    cursor: pointer;
  }

  .input__clear:hover,
  .input__password-toggle:hover {
    color: var(--kk-input-icon-color-hover);
  }

  .input__clear:focus,
  .input__password-toggle:focus {
    outline: none;
  }

  /* Sem o botão de senha do próprio Edge. */
  ::-ms-reveal {
    display: none;
  }

  /* Sem as setas do campo numérico do navegador. */
  .input--no-spin-buttons input[type='number']::-webkit-outer-spin-button,
  .input--no-spin-buttons input[type='number']::-webkit-inner-spin-button {
    -webkit-appearance: none;
    display: none;
  }

  .input--no-spin-buttons input[type='number'] {
    -moz-appearance: textfield;
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    :host(:state(--focused)) .input--standard,
    :host(:state(--focused)) .input--filled {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,p8=d_(class extends f_{constructor(e){if(super(e),e.type!==u_.PROPERTY&&e.type!==u_.ATTRIBUTE&&e.type!==u_.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!g_(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===I||t===L)return t;let n=e.element,r=e.name;if(e.type===u_.PROPERTY){if(t===n[r])return I}else if(e.type===u_.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return I}else if(e.type===u_.ATTRIBUTE&&n.getAttribute(r)===t+``)return I;return e1(e),t}}),m8=j`
  .form-control .form-control__label {
    display: none;
  }

  .form-control .form-control__help-text {
    display: none;
  }

  /* Label */
  .form-control--has-label .form-control__label {
    display: inline-block;
    color: var(--kk-input-label-color);
    margin-block-end: var(--kk-spacing-3x-small);
  }

  .form-control--has-label.form-control--small .form-control__label {
    font-size: var(--kk-input-label-font-size-small);
  }

  .form-control--has-label.form-control--medium .form-control__label {
    font-size: var(--kk-input-label-font-size-medium);
  }

  .form-control--has-label.form-control--large .form-control__label {
    font-size: var(--kk-input-label-font-size-large);
  }

  :host([required]) .form-control--has-label .form-control__label::after {
    content: var(--kk-input-required-content);
    margin-inline-start: var(--kk-input-required-content-offset);
    color: var(--kk-input-required-content-color);
  }

  /* Texto de ajuda */
  .form-control--has-help-text .form-control__help-text {
    display: block;
    color: var(--kk-input-help-text-color);
    margin-block-start: var(--kk-spacing-3x-small);
  }

  .form-control--has-help-text.form-control--small .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-small);
  }

  .form-control--has-help-text.form-control--medium .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-medium);
  }

  .form-control--has-help-text.form-control--large .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-large);
  }

  .form-control--has-help-text.form-control--radio-group .form-control__help-text {
    margin-block-start: var(--kk-spacing-2x-small);
  }

  /* Validation */
  :host(:state(--invalid)) .form-control__label {
    color: var(--kk-danger-fg);
  }

  :host(:state(--invalid)) .form-control__help-text {
    color: var(--kk-danger-fg);
  }
`,h8,g8,_8,ex,tx,nx,rx,ix,ax,ox,sx,cx,lx,ux,dx,fx,px,mx,hx,gx,_x,e5,t5,n5,r5,i5,a5,o5,s5,c5,l5,u5,d5,f5,p5,m5,h5,g5,Z,_5,e7,t7,n7,r7,i7,a7,o7,s7,c7,l7,u7,d7,f7,p7,m7,h7,g7,_7,e9,t9,n9,r9,i9,a9,o9,s9,c9,l9,u9,d9,f9,p9,Q=class extends (g5=H,h5=[h1(`.input__control`)],m5=[p1()],p5=[z()],f5=[z({reflect:!0})],d5=[z()],u5=[z()],l5=[_1()],c5=[z({reflect:!0})],s5=[z({type:Boolean,reflect:!0})],o5=[z({type:Boolean,reflect:!0})],a5=[z()],i5=[z({attribute:`help-text`})],r5=[z({type:Boolean})],n5=[z({type:Boolean,reflect:!0})],t5=[z()],e5=[z({type:Boolean,reflect:!0})],_x=[z({attribute:`password-toggle`,type:Boolean})],gx=[z({attribute:`password-visible`,type:Boolean})],hx=[z({attribute:`no-spin-buttons`,type:Boolean})],mx=[z({reflect:!0,converter:t_})],px=[z({type:Boolean,reflect:!0})],fx=[z()],dx=[z({type:Number})],ux=[z({type:Number})],lx=[z()],cx=[z()],sx=[z()],ox=[z()],ax=[z({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],ix=[z()],rx=[z({type:Boolean})],nx=[z()],tx=[z({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],ex=[z()],_8=[B(`disabled`,{waitUntilFirstUpdate:!0})],g8=[B(`step`,{waitUntilFirstUpdate:!0})],h8=[B(`value`,{waitUntilFirstUpdate:!0})],g5){constructor(){super(...arguments),h(Z,5,this),_(this,`validade`,new a3(this,{interacaoEm:[`kk-blur`,`kk-input`]})),_(this,`hasSlotController`,new d2(this,`help-text`,`label`)),_(this,`localize`,new op(this)),v(this,_5,h(Z,8,this)),h(Z,11,this),v(this,e7,h(Z,12,this,!1)),h(Z,15,this),v(this,t7,h(Z,16,this,``)),h(Z,19,this),_(this,`__numberInput`,Object.assign(document.createElement(`input`),{type:`number`})),_(this,`__dateInput`,Object.assign(document.createElement(`input`),{type:`date`})),v(this,n7,h(Z,20,this,`text`)),h(Z,23,this),v(this,r7,h(Z,24,this,``)),h(Z,27,this),v(this,i7,h(Z,28,this,``)),h(Z,31,this),_(this,`defaultValue`,h(Z,140,this,``)),h(Z,143,this),v(this,a7,h(Z,32,this,`medium`)),h(Z,35,this),v(this,o7,h(Z,36,this,!1)),h(Z,39,this),v(this,s7,h(Z,40,this,!1)),h(Z,43,this),v(this,c7,h(Z,44,this,``)),h(Z,47,this),v(this,l7,h(Z,48,this,``)),h(Z,51,this),v(this,u7,h(Z,52,this,!1)),h(Z,55,this),v(this,d7,h(Z,56,this,!1)),h(Z,59,this),v(this,f7,h(Z,60,this,``)),h(Z,63,this),v(this,p7,h(Z,64,this,!1)),h(Z,67,this),v(this,m7,h(Z,68,this,!1)),h(Z,71,this),v(this,h7,h(Z,72,this,!1)),h(Z,75,this),v(this,g7,h(Z,76,this,!1)),h(Z,79,this),v(this,_7,h(Z,80,this,``)),h(Z,83,this),v(this,e9,h(Z,84,this,!1)),h(Z,87,this),v(this,t9,h(Z,88,this)),h(Z,91,this),v(this,n9,h(Z,92,this)),h(Z,95,this),v(this,r9,h(Z,96,this)),h(Z,99,this),v(this,i9,h(Z,100,this)),h(Z,103,this),v(this,a9,h(Z,104,this)),h(Z,107,this),v(this,o9,h(Z,108,this)),h(Z,111,this),v(this,s9,h(Z,112,this)),h(Z,115,this),v(this,c9,h(Z,116,this,!0)),h(Z,119,this),v(this,l9,h(Z,120,this)),h(Z,123,this),v(this,u9,h(Z,124,this)),h(Z,127,this),v(this,d9,h(Z,128,this)),h(Z,131,this),v(this,f9,h(Z,132,this,!0)),h(Z,135,this),v(this,p9,h(Z,136,this)),h(Z,139,this)}get valueAsDate(){return this.__dateInput.type=this.type,this.__dateInput.value=this.value,this.input?.valueAsDate||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){return this.__numberInput.value=this.value,this.input?.valueAsNumber||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)),this.input.focus()}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.updateValidity(),this.emit(`kk-input`)}handleKeyDown(e){let t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!t&&setTimeout(()=>{if(!e.defaultPrevented&&!e.isComposing){let e=this._internals.form;typeof e?.requestSubmit==`function`?e.requestSubmit():e?.dispatchEvent(new Event(`submit`,{bubbles:!0,cancelable:!0}))}})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.input.disabled=this.disabled,this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}async handleValueChange(){this._internals.setFormValue(this.value),await this.updateComplete,this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.toggleState(`--empty`,!this.value),this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value==`number`||this.value.length>0);return F`
      <div
        part="form-control"
        class=${p_({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${n?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${p_({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
          >
            <span part="prefix" class="input__prefix">
              <slot name="prefix"></slot>
            </span>

            <input
              part="input"
              id="input"
              class="input__control"
              type=${this.type===`password`&&this.passwordVisible?`text`:this.type}
              title=${this.title}
              name=${R(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${R(this.placeholder)}
              minlength=${R(this.minlength)}
              maxlength=${R(this.maxlength)}
              min=${R(this.min)}
              max=${R(this.max)}
              step=${R(this.step)}
              .value=${p8(this.value)}
              autocapitalize=${R(this.autocapitalize)}
              autocomplete=${R(this.autocomplete)}
              autocorrect=${this.autocorrect?`on`:`off`}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${R(this.pattern)}
              enterkeyhint=${R(this.enterkeyhint)}
              inputmode=${R(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${i?F`
                  <button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    aria-label=${this.localize.term(`clearEntry`)}
                    @click=${this.handleClearClick}
                    tabindex="-1"
                  >
                    <slot name="clear-icon">
                      <kk-icon name="circle-x" library="system"></kk-icon>
                    </slot>
                  </button>
                `:``}
            ${this.passwordToggle&&!this.disabled?F`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?F`
                          <slot name="show-password-icon">
                            <kk-icon name="eye-off" library="system"></kk-icon>
                          </slot>
                        `:F`
                          <slot name="hide-password-icon">
                            <kk-icon name="eye" library="system"></kk-icon>
                          </slot>
                        `}
                  </button>
                `:``}

            <span part="suffix" class="input__suffix">
              <slot name="suffix"></slot>
            </span>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};Z=f(g5),_5=new WeakMap,e7=new WeakMap,t7=new WeakMap,n7=new WeakMap,r7=new WeakMap,i7=new WeakMap,a7=new WeakMap,o7=new WeakMap,s7=new WeakMap,c7=new WeakMap,l7=new WeakMap,u7=new WeakMap,d7=new WeakMap,f7=new WeakMap,p7=new WeakMap,m7=new WeakMap,h7=new WeakMap,g7=new WeakMap,_7=new WeakMap,e9=new WeakMap,t9=new WeakMap,n9=new WeakMap,r9=new WeakMap,i9=new WeakMap,a9=new WeakMap,o9=new WeakMap,s9=new WeakMap,c9=new WeakMap,l9=new WeakMap,u9=new WeakMap,d9=new WeakMap,f9=new WeakMap,p9=new WeakMap,g(Z,4,`input`,h5,Q,_5),g(Z,4,`hasFocus`,m5,Q,e7),g(Z,4,`title`,p5,Q,t7),g(Z,4,`type`,f5,Q,n7),g(Z,4,`name`,d5,Q,r7),g(Z,4,`value`,u5,Q,i7),g(Z,4,`size`,c5,Q,a7),g(Z,4,`filled`,s5,Q,o7),g(Z,4,`pill`,o5,Q,s7),g(Z,4,`label`,a5,Q,c7),g(Z,4,`helpText`,i5,Q,l7),g(Z,4,`clearable`,r5,Q,u7),g(Z,4,`disabled`,n5,Q,d7),g(Z,4,`placeholder`,t5,Q,f7),g(Z,4,`readonly`,e5,Q,p7),g(Z,4,`passwordToggle`,_x,Q,m7),g(Z,4,`passwordVisible`,gx,Q,h7),g(Z,4,`noSpinButtons`,hx,Q,g7),g(Z,4,`form`,mx,Q,_7),g(Z,4,`required`,px,Q,e9),g(Z,4,`pattern`,fx,Q,t9),g(Z,4,`minlength`,dx,Q,n9),g(Z,4,`maxlength`,ux,Q,r9),g(Z,4,`min`,lx,Q,i9),g(Z,4,`max`,cx,Q,a9),g(Z,4,`step`,sx,Q,o9),g(Z,4,`autocapitalize`,ox,Q,s9),g(Z,4,`autocorrect`,ax,Q,c9),g(Z,4,`autocomplete`,ix,Q,l9),g(Z,4,`autofocus`,rx,Q,u9),g(Z,4,`enterkeyhint`,nx,Q,d9),g(Z,4,`spellcheck`,tx,Q,f9),g(Z,4,`inputmode`,ex,Q,p9),g(Z,1,`handleDisabledChange`,_8,Q),g(Z,1,`handleStepChange`,g8,Q),g(Z,1,`handleValueChange`,h8,Q),g(Z,5,`defaultValue`,l5,Q),m(Z,Q),_(Q,`styles`,[u1,m8,f8]),_(Q,`dependencies`,{"kk-icon":W}),_(Q,`formAssociated`,!0),Q.define(`kk-input`);var m9=j`
  :host {
    --kk-signature-max-width: 37.5rem;

    display: block;
    color: var(--kk-color-text-muted);
  }

  .signature {
    position: relative;
    max-inline-size: var(--kk-signature-max-width);
    margin-inline: auto;
  }

  .signature__cat {
    display: block;
    inline-size: 100%;
    block-size: auto;
    aspect-ratio: 8;
  }

  .signature--rtl .signature__cat {
    transform: scaleX(-1);
  }

  .signature__note {
    position: absolute;
    inset-inline: 38% 0;
    inset-block-end: 30%;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 0 var(--kk-spacing-small);
    margin: 0;
    text-align: start;
    font-size: var(--kk-font-size-x-small);
  }
`;(class extends H{static styles=[u1,m9];static dependencies={"kk-icon":W};localize=new op(this);render(){return F`
      <div
        part="base"
        class=${p_({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),n3.define(`kk-spinner`),r(`./ui`);var h9=document.querySelector(`#app`);function g9(){return{cabecalho:{titulo:`Não encontrado`,voltarPara:`home`},conteudo:T`<p class="intro">Esta tela não existe.</p>`}}function _9(e){let[t,n=``]=e.args,r=function(e){return go.find(t=>t.codigo===e)}(t);switch(e.modulo){case`home`:return{cabecalho:{},conteudo:gc()};case`parceiro`:return{cabecalho:{titulo:`Área do parceiro`,voltarPara:`home`},conteudo:el($)};case`ajuda`:return{cabecalho:{titulo:`Ajuda do parceiro`,voltarPara:`home`},conteudo:dc($)};case`sobre`:return{cabecalho:{titulo:`Sobre`,voltarPara:`home`},conteudo:rl()};case`produto`:return r===void 0?g9():{cabecalho:{titulo:r.nome,voltarPara:`home`},conteudo:tl(r)};case`ver`:{let e=il[n];return r===void 0||e===void 0?g9():{cabecalho:{titulo:`${e} — ${r.nome}`,voltarPara:`produto/${r.codigo}`,acoes:ll(r,n)},conteudo:ul(r,n,$)}}case`ler`:{let e=fc[n];return r===void 0||e===void 0?g9():{cabecalho:{titulo:`${e} — ${r.nome}`,voltarPara:`produto/${r.codigo}`},conteudo:pc(r,n,$)}}default:return g9()}}var eS={modulo:`home`,args:[],query:new URLSearchParams},tS=!1,nS=!1;function $(){if(tS)nS=!0;else{tS=!0;try{rS()}finally{tS=!1}nS&&(nS=!1,$())}}function rS(){if(h9===null)return;let{cabecalho:t,conteudo:n}=_9(eS);document.title=t.titulo===void 0?e.displayName:`${t.titulo} — ${e.displayName}`,document.documentElement.dataset.tela=eS.modulo,hr(fo(t,n,$),h9),ic(h9)}function iS(){if(h9===null)return;h9.removeAttribute(`aria-busy`),function(e){return se.add(e),()=>se.delete(e)}($);let e=!0;(function(e){addEventListener(`hashchange`,()=>e(b())),e(b())})(t=>{eS=t,$();let n=t.modulo===`sobre`?document.getElementById(t.args[0]??``):null;n===null?scrollTo({top:0}):n.scrollIntoView(),e||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),e=!1});let t=si({onNeedRefresh(){pe({titulo:`Versão nova do Kobi Vendas.`,texto:`O material pode ter mudado.`,acao:`Atualizar`},()=>{t(!0)})}});navigator.storage?.persist?.().catch(()=>!1)}location.hash===``&&x(`home`);try{iS()}catch(e){console.error(`Kobi Vendas: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{dl as n,fl as t};