(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return e}var t=e({name:`vendas`,displayName:`Kobi Vendas`,apiEndpoint:``,themeColor:`#179e54`,targets:[`pwa`],features:{produtos:!0,parceiro:!0,sobre:!0}}),n=Symbol.for(`kobi.basePath`),r=globalThis;function i(e){r[n]=e}function a(e=``){if(!r[n]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));i(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(r[n]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var o=Object.create,s=Object.defineProperty,c=Object.getOwnPropertyDescriptor,l=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),u=e=>{throw TypeError(e)},d=(e,t,n)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,f=(e,t)=>s(e,`name`,{value:t,configurable:!0}),p=e=>[,,,o(e?.[l(`metadata`)]??null)],ee=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],te=e=>e!==void 0&&typeof e!=`function`?u(`Function expected`):e,ne=(e,t,n,r,i)=>({kind:ee[e],name:t,metadata:r,addInitializer:e=>n._?u(`Already initialized`):i.push(te(e||null))}),m=(e,t)=>d(t,l(`metadata`),e[3]),h=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},g=(e,t,n,r,i,a)=>{var o,l,d,p,h,g=t&7,_=!!(t&8),v=!!(t&16),y=g>3?e.length+1:g?_?1:2:0,se=ee[g+5],ce=g>3&&(e[y-1]=[]),le=e[y]||(e[y]=[]),b=g&&(!v&&!_&&(i=i.prototype),g<5&&(g>3||!v)&&c(g<4?i:{get[n](){return ie(this,a)},set[n](e){return ae(this,a,e)}},n));g?v&&g<4&&f(a,(g>2?`set `:g>1?`get `:``)+n):f(i,n);for(var ue=r.length-1;ue>=0;ue--)p=ne(g,n,d={},e[3],le),g&&(p.static=_,p.private=v,h=p.access={has:v?e=>re(i,e):e=>n in e},g^3&&(h.get=v?e=>(g^1?ie:oe)(e,i,g^4?a:b.get):e=>e[n]),g>2&&(h.set=v?(e,t)=>ae(e,i,t,g^4?a:b.set):(e,t)=>e[n]=t)),l=(0,r[ue])(g?g<4?v?a:b[se]:g>4?void 0:{get:b.get,set:b.set}:i,p),d._=1,g^4||l===void 0?te(l)&&(g>4?ce.unshift(l):g?v?a=l:b[se]=l:i=l):typeof l!=`object`||!l?u(`Object expected`):(te(o=l.get)&&(b.get=o),te(o=l.set)&&(b.set=o),te(o=l.init)&&ce.unshift(o));return g||m(e,i),b&&s(i,n,b),v?g^4?a:b:i},_=(e,t,n)=>d(e,typeof t==`symbol`?t:t+``,n),v=(e,t,n)=>t.has(e)||u(`Cannot `+n),re=(e,t)=>Object(t)===t?e.has(t):u(`Cannot use the "in" operator on this value`),ie=(e,t,n)=>(v(e,t,`read from private field`),n?n.call(e):t.get(e)),y=(e,t,n)=>t.has(e)?u(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ae=(e,t,n,r)=>(v(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),oe=(e,t,n)=>(v(e,t,`access private method`),n),se=null,ce=new Set;function le(){for(let e of[...ce])e()}function b(e){e.preventDefault(),se=e,le()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,b),window.addEventListener(`appinstalled`,()=>{se=null,le()}));function ue(){return se!==null}async function de(){let e=se;if(e===null)return!1;se=null,le();let{outcome:t}=await e.prompt();return t===`accepted`}function fe(e){return ce.add(e),()=>ce.delete(e)}function pe(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function x(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}function me(e){addEventListener(`hashchange`,()=>e(pe())),e(pe())}var he={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function ge(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,he[e]),n.append(r,...t),document.body.append(n),n}function _e(e,t=`success`,n){let r=ge(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function ve(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),ge(`primary`,n,` ${e.texto} `,r).toast()}var ye=globalThis,be=ye.ShadowRoot&&(ye.ShadyCSS===void 0||ye.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,xe=Symbol(),Se=new WeakMap,Ce=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==xe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(be&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=Se.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Se.set(t,e))}return e}toString(){return this.cssText}},we=e=>new Ce(typeof e==`string`?e:e+``,void 0,xe),Te=(e,t)=>{if(be)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ye.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},Ee=be?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return we(t)})(e):e,{is:De,defineProperty:Oe,getOwnPropertyDescriptor:ke,getOwnPropertyNames:Ae,getOwnPropertySymbols:je,getPrototypeOf:Me}=Object,Ne=globalThis,Pe=Ne.trustedTypes,Fe=Pe?Pe.emptyScript:``,Ie=Ne.reactiveElementPolyfillSupport,Le=(e,t)=>e,Re={toAttribute(e,t){switch(t){case Boolean:e=e?Fe:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ze=(e,t)=>!De(e,t),Be={attribute:!0,type:String,converter:Re,reflect:!1,useDefault:!1,hasChanged:ze};Symbol.metadata??=Symbol(`metadata`),Ne.litPropertyMetadata??=new WeakMap;var Ve=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Be){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Oe(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ke(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Be}static _$Ei(){if(this.hasOwnProperty(Le(`elementProperties`)))return;let e=Me(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Le(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Le(`properties`))){let e=this.properties,t=[...Ae(e),...je(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(Ee(e))}else e!==void 0&&t.push(Ee(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Te(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?Re:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Re:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ze)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Ve.elementStyles=[],Ve.shadowRootOptions={mode:`open`},Ve[Le(`elementProperties`)]=new Map,Ve[Le(`finalized`)]=new Map,Ie?.({ReactiveElement:Ve}),(Ne.reactiveElementVersions??=[]).push(`2.1.2`);var He=globalThis,Ue=e=>e,We=He.trustedTypes,Ge=We?We.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Ke=`$lit$`,S=`lit$${Math.random().toFixed(9).slice(2)}$`,qe=`?`+S,Je=`<${qe}>`,Ye=document,Xe=()=>Ye.createComment(``),Ze=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Qe=Array.isArray,$e=e=>Qe(e)||typeof e?.[Symbol.iterator]==`function`,et=`[ 	
\f\r]`,tt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,nt=/-->/g,rt=/>/g,C=RegExp(`>|${et}(?:([^\\s"'>=/]+)(${et}*=${et}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),it=/'/g,at=/"/g,ot=/^(?:script|style|textarea|title)$/i,w=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),st=Symbol.for(`lit-noChange`),T=Symbol.for(`lit-nothing`),ct=new WeakMap,E=Ye.createTreeWalker(Ye,129);function lt(e,t){if(!Qe(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Ge===void 0?t:Ge.createHTML(t)}var ut=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=tt;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===tt?c[1]===`!--`?o=nt:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=C):(ot.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=C):o=rt:o===C?c[0]===`>`?(o=i??tt,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?C:c[3]===`"`?at:it):o===at||o===it?o=C:o===nt||o===rt?o=tt:(o=C,i=void 0);let d=o===C&&e[t+1].startsWith(`/>`)?` `:``;a+=o===tt?n+Je:l>=0?(r.push(s),n.slice(0,l)+Ke+n.slice(l)+S+d):n+S+(l===-2?t:d)}return[lt(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},dt=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ut(t,n);if(this.el=e.createElement(l,r),E.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=E.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Ke)){let t=u[o++],n=i.getAttribute(e).split(S),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?gt:r[1]===`?`?_t:r[1]===`@`?vt:ht}),i.removeAttribute(e)}else e.startsWith(S)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ot.test(i.tagName)){let e=i.textContent.split(S),t=e.length-1;if(t>0){i.textContent=We?We.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Xe()),E.nextNode(),c.push({type:2,index:++a});i.append(e[t],Xe())}}}else if(i.nodeType===8){if(i.data===qe)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(S,e+1))!==-1;)c.push({type:7,index:a}),e+=S.length-1}}a++}}static createElement(e,t){let n=Ye.createElement(`template`);return n.innerHTML=e,n}};function ft(e,t,n=e,r){if(t===st)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Ze(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=ft(e,i._$AS(e,t.values),i,r)),t}var pt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Ye).importNode(t,!0);E.currentNode=r;let i=E.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new mt(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new yt(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=E.nextNode(),a++)}return E.currentNode=Ye,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},mt=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=T,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ft(this,e,t),Ze(e)?e===T||e==null||e===``?(this._$AH!==T&&this._$AR(),this._$AH=T):e!==this._$AH&&e!==st&&this._(e):e._$litType$===void 0?e.nodeType===void 0?$e(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==T&&Ze(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ye.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=dt.createElement(lt(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new pt(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ct.get(e.strings);return t===void 0&&ct.set(e.strings,t=new dt(e)),t}k(t){Qe(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Xe()),this.O(Xe()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Ue(e).nextSibling;Ue(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ht=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=T,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=T}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=ft(this,e,t,0),a=!Ze(e)||e!==this._$AH&&e!==st,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=ft(this,r[n+o],t,o),s===st&&(s=this._$AH[o]),a||=!Ze(s)||s!==this._$AH[o],s===T?e=T:e!==T&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===T?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},gt=class extends ht{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===T?void 0:e}},_t=class extends ht{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==T)}},vt=class extends ht{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=ft(this,e,t,0)??T)===st)return;let n=this._$AH,r=e===T&&n!==T||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==T&&(n===T||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},yt=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){ft(this,e)}};(0,He.litHtmlPolyfillSupport)?.(dt,mt),(He.litHtmlVersions??=[]).push(`3.3.3`);var bt=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new mt(t.insertBefore(Xe(),e),e,void 0,n??{})}return i._$AI(e),i},xt=globalThis,St=class extends Ve{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=bt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return st}};St._$litElement$=!0,St.finalized=!0,xt.litElementHydrateSupport?.({LitElement:St}),(0,xt.litElementPolyfillSupport)?.({LitElement:St}),(xt.litElementVersions??=[]).push(`4.2.2`);var Ct=`modulepreload`,wt=function(e,t){return new URL(e,t).href},Tt={},Et={},Dt=function(e){return e.pathname.endsWith(`.css`)},Ot=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},kt=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=wt(e,n);let t=i(e),r=Dt(t);return Ot(Tt,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?Et[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Ct,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete Et[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(Et[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},At=`false`,jt=`false`,Mt=At===`true`,Nt=jt===`true`;function Pt(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,Mt||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await kt(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!Nt){if(Mt)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}var Ft=[`pt-BR`,`en`,`es-ES`];function It(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function Lt(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=Ft.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=It(e);return Ft.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};function Rt(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}var zt=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,Bt={pt:e=>e.i===0||e.i===1?`one`:zt(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:zt(e)?`many`:`other`};function Vt(e,t,n){let r=Bt[It(e).lingua]??Bt[It(Lt(e)).lingua];return r===void 0?`other`:r(Rt(t,n))}var Ht=`pt-BR`;function Ut(e,t){return e===0?t.zero??t.other:t[Vt(Ht,e)]??t.other}var Wt={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>Ut(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${Ut(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${Ut(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function D(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Gt(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${D(t)}T${n}:${r}`}function Kt(e=new Date){return D(e).slice(0,7)}function qt(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return D(new Date(n,r-1,i+t))}function Jt(e,t){return new Date(e,t,0).getDate()}function Yt(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Jt(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Xt(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Zt(e,t){return qt(e,-((Xt(e)-t+7)%7))}function Qt(e,t){let n=Zt(e,t);return Array.from({length:7},(e,t)=>qt(n,t))}var $t=1;function en(e,t){let n=D(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Qt(n,$t);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Kt(t);return{de:`${e}-01`,ate:Yt(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var tn={decimal:`,`,milhar:`.`};function nn(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var rn=[`B`,`KB`,`MB`,`GB`,`TB`];function an(e,t=tn){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),rn.length-1),r=n===0?0:1;return`${nn(e/1024**n,r,r,t)} ${rn[n]}`}var on=`\xA0`;function sn(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function cn(e,t){return`${e}${on}${t}`}var ln=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,un=(e,t)=>`${e}:${t}`,dn=e=>e%12||12,fn=(e,t)=>(n,r)=>`${dn(n)}:${r}${on}${n<12?e:t}`,pn=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,mn={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ln,entreDataEHora:`, `,hora12:fn(`AM`,`PM`),hora24:ln,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${pn(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:sn},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:fn(`AM`,`PM`),entreDataEHora:`, `,hora12:fn(`AM`,`PM`),hora24:ln,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${pn(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${on}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:cn},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:un,entreDataEHora:`, `,hora12:fn(`a.${on}m.`,`p.${on}m.`),hora24:un,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${pn(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function hn(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function gn(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var _n=e=>e===void 0||e===0||Number.isNaN(e),vn=e=>(Xt(e)+6)%7,yn=class{c;constructor(e){this.c=e}decimal(e,t,n){return nn(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return nn(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return an(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=nn(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(vn(e)+1)}inicialDe(e){return this.inicial(vn(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=gn(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return _n(e)?``:this.dataDeISO(D(e))}diaMes(e){if(e===void 0||e===``)return``;let t=gn(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(_n(e))return``;let t=Gt(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=hn(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=hn(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=hn(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return _n(e)?``:this.comMes(D(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=hn(e),[a,o,s]=hn(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(D(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=en(`semana`,t);return this.faixa(e,n)}let[n,r]=hn(D(t));return e===`mes`?this.mesEAno(n,r):String(n)}},bn=new Map;function xn(e){let t=Lt(e),n=bn.get(t);return n===void 0&&(n=new yn(mn[t]),bn.set(t,n)),n}xn(`pt-BR`);var Sn=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;(()=>{let e=new Map;return Sn.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Sn.split(`|`).indexOf(`|`)),e})(),(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();var Cn=`#ffffff`,wn=`#0f1115`;function Tn(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?wn:Cn);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}var{temaAtual:En,alternarTema:Dn}=Tn(`vendas_tema`),On={projetos:{loja:{versao:`2.0.9`,build:`2026-11-27T12:22:43.305Z`},bioma:{versao:`2.0.0`,build:`2026-11-28T20:12:34.817Z`},admin:{versao:`2.0.4`,build:`2026-11-28T20:12:34.817Z`},note:{versao:`2.0.6`,build:`2026-11-28T19:56:12.124Z`},ui:{versao:`2.0.14`,build:`2026-11-28T19:55:42.914Z`},dev:{versao:`2.0.16`,build:`2026-11-27T16:34:06.446Z`},corretor:{versao:`2.0.4`,build:`2026-11-27T12:53:46.728Z`},gota:{versao:`0.1.2`,build:`2026-11-27T16:42:03.664Z`},org:{versao:`2.0.5`,build:`2026-11-28T20:10:34.186Z`},vendas:{versao:`2.0.6`,build:`2026-11-27T12:54:00.650Z`},sql:{versao:`3.54.1`,build:`2026-11-27T11:16:29.148Z`}},componentesUi:95,pacotes:[{nome:`@kobi/admin`,versao:`2.0.4`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.4`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.16`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.2`,caminho:`apps/gota`},{nome:`@kobi/kobigo`,versao:`2.0.9`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.6`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.5`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.6`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.14`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151549,testes:58},admin:{arquivos:61,linhas:17658,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:61,linhas:11083,testes:4},vendas:{arquivos:16,linhas:1656,testes:1},dev:{arquivos:66,linhas:18509,testes:21},ui:{arquivos:427,linhas:66039,testes:115},bioma:{arquivos:154,linhas:48378,testes:73}},atividade:{loja:[0,0,0,0,0,0,0,0,71,73,84,74],admin:[7,3,20,27,27,17,17,13,17,12,11,31],note:[14,11,31,31,53,23,6,4,9,6,5,42],org:[0,0,0,0,74,8,1,2,8,7,5,47],corretor:[0,0,0,0,0,0,0,0,0,0,18,44],gota:[0,0,0,0,0,0,0,0,0,0,0,14],vendas:[0,0,0,0,0,0,0,5,11,8,8,20],dev:[7,3,9,20,18,17,21,23,33,23,21,45],ui:[13,9,14,18,36,11,6,5,16,18,14,52],bioma:[11,6,20,22,53,17,28,17,34,31,40,91]}}.projetos.vendas?.build.slice(0,4)??``;function kn(){return w`
    <footer class="rodape">
      <kk-signature>
        <nav class="rodape__links">
          <button class="rodape__link" @click=${()=>x(`sobre/termos`)}>${Wt.rodape.termos}</button>
          <button class="rodape__link" @click=${()=>x(`sobre/privacidade`)}>
            ${Wt.rodape.privacidade}
          </button>
          <a
            class="rodape__link"
            href=${`mailto:${Wt.sobre.email}?subject=Kobi%20Vendas`}
            >${Wt.rodape.contato}</a
          >
        </nav>
        ${On===``?T:w`<span>${Wt.rodape.direitos(On)}</span>`}
      </kk-signature>
    </footer>
  `}function An(e,t,n){let r=En()===`escuro`;return w`
    <header class="barra">
      ${e.voltarPara===void 0?w`<img class="barra__logo" src="./icons/kobi-vendas.svg" alt="" width="30" />`:w`
            <kk-icon-button
              name="arrow-left"
              label="Voltar"
              @click=${()=>x(e.voltarPara??`home`)}
            ></kk-icon-button>
          `}
      <h1 class="barra__titulo">Kobi Vendas</h1>
      <div class="barra__acoes">
        ${e.acoes??T}
        <kk-icon-button
          name=${r?`sun`:`moon`}
          label=${r?`Tema claro`:`Tema escuro`}
          @click=${()=>{Dn(),n()}}
        ></kk-icon-button>
      </div>
    </header>

    <main class="conteudo" id="conteudo" tabindex="-1">
      ${e.titulo===void 0?T:w`<h2 class="conteudo__titulo">${e.titulo}</h2>`}
      ${t}
    </main>

    ${kn()}
  `}var jn=[{codigo:`pousada`,nome:`Kobi Pousada`,titulo:`o sistema da pousada`,descricao:`Reservas, FNRH, consumo na conta, governança e caixa num sistema só, instalado dentro da pousada: funciona com a internet caída.`},{codigo:`imob`,nome:`Kobi Imobiliária`,titulo:`o sistema da imobiliária de praia`,descricao:`Temporada, locação, vendas, vistoria e repasse num sistema só, instalado dentro da imobiliária: funciona com a internet caída na alta temporada.`},{codigo:`nautica`,nome:`Kobi Náutica`,titulo:`a operadora e a escola de mergulho num sistema só`,descricao:`A agenda das saídas, as vagas com sinal, o termo e o questionário assinados na tela, o manifesto em três idiomas, o cilindro com o prazo em dia e a escola, num sistema só, instalado dentro da loja.`},{codigo:`rh`,nome:`Kobi RH`,titulo:`Gestão de equipes para pequenas empresas`,descricao:`A ficha da equipe, as férias, o banco de horas, os exames, o EPI assinado, os acidentes e o custo real num sistema só, instalado dentro da empresa.`},{codigo:`oficina`,nome:`Kobi Oficina`,titulo:`a assistência técnica sem bloco de papel`,descricao:`A ordem de serviço do balcão à entrega: o aparelho com a história na loja, o orçamento que o cliente decide item por item, a garantia com o prazo da lei, a peça encomendada, o recibo e o laudo em PDF. Num servidor dentro da loja.`},{codigo:`loteamento`,nome:`Kobi Loteamento`,titulo:`a loteadora com o mapa, o contrato e o carnê no mesmo lugar`,descricao:`O loteamento no mapa, pintado pela situação de cada lote; a tabela de preço com vigência, a reserva com prazo, o simulador em PDF, o compromisso de compra e venda com o carnê inteiro, a correção anual, o acordo, a notificação e o distrato. Num servidor dentro da loteadora.`},{codigo:`corretor`,nome:`Kobi Corretor`,titulo:`o escritório do corretor no celular`,descricao:`O mapa de ocupação da temporada, a locação anual, as vendas com o parceiro e a carteira de imóveis no celular do corretor autônomo, sem internet e sem nuvem.`}],Mn=`2.0.9`,Nn={imob:`sky`,pousada:`amber`,nautica:`cyan`,rh:`violet`,oficina:`orange`,loteamento:`lime`,corretor:`blue`},Pn=jn.map(e=>({...e,marca:`produtos/${e.codigo}/marca.svg#parada`,cor:`var(--kk-color-${Nn[e.codigo]??`gray`}-600)`}));function Fn(e){return Pn.find(t=>t.codigo===e)}function In(e,t,n=`application/json`){let r=t instanceof Blob?t:typeof t==`string`?new Blob([t],{type:`${n};charset=utf-8`}):new Blob([t.slice()],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function Ln(e){return e.replace(/\D/g,``)}function Rn(e){let t=Ln(e);return t.length===12||t.length===13?t.startsWith(`55`)?t.slice(2):``:t.length===10||t.length===11?t:``}function zn(e){let t=Rn(e);return t===``||Number(t.slice(0,2))<11?!1:t.length===11?t.startsWith(`9`,2):/^[2-5]/.test(t.slice(2))}function Bn(e){let t=Rn(e);if(t===``)return e;let n=`(${t.slice(0,2)}) ${t.slice(2,-4)}-${t.slice(-4)}`;return Ln(e).length>11?`+55 ${n}`:n}function Vn(e){let t=Ln(e);return t===``?``:e.trimStart().startsWith(`+`)?t:t.length===10||t.length===11?`55${t}`:t}function Hn(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}var Un=`vendas_parceiro`,Wn={nome:``,empresa:``,cidade:``,whatsapp:``};function Gn(){try{let e=JSON.parse(localStorage.getItem(Un)??`null`);return typeof e!=`object`||!e?Wn:{nome:String(e.nome??``),empresa:String(e.empresa??``),cidade:String(e.cidade??``),whatsapp:String(e.whatsapp??``)}}catch{return Wn}}function Kn(e){try{return localStorage.setItem(Un,JSON.stringify(e)),!0}catch{return!1}}function qn(e){return e.empresa.trim()===``||Vn(e.whatsapp)===``}function Jn(e){let t=Vn(e.whatsapp);return t===``?``:`https://wa.me/${t}`}function Yn(e,t){let n=Jn(e);return[[/\[PARCEIRO:\s*nome\s+da\s+empresa\]/g,e.empresa.trim()],[/\[PARCEIRO:\s*cidade\]/g,e.cidade.trim()],[/\[PARCEIRO:\s*\(DDD\)\s+número\]/g,t],[/55DDDNUMERO/g,Vn(e.whatsapp)],[/\[PARCEIRO\]/g,e.empresa.trim()],[/\[seu nome\]/g,e.nome.trim()],[/\[WhatsApp\]/g,t],[/\[link do WhatsApp\]/g,n],[/\[LINK\]/g,n]]}function Xn(e){return e.whatsapp.trim()===``?``:Bn(e.whatsapp.trim())}function Zn(e){let t=Xn(e);return[e.nome,e.empresa,t===``?``:`WhatsApp ${t}`].map(e=>e.trim()).filter(e=>e!==``)}function Qn(e,t){let n=Yn(t,Xn(t)),r=Zn(t).map(Hn).join(`<br>`);return e.split(/(<code>[\s\S]*?<\/code>)/).map(e=>{if(e.startsWith(`<code>`))return e;let t=n.reduce((e,[t,n])=>n===``?e:e.replace(t,()=>Hn(n)),e);return r===``?t:t.replace(/\[assinatura\]/g,()=>r)}).join(``)}function $n(e,t,n){let r=Zn(n);return[`Olá! Segue o folder do ${e}, ${t}.`,`Posso te mostrar como ele funciona numa demonstração de meia hora, sem compromisso.`,...r.length>0?[``,...r]:[]].join(`
`)}function er(e,t){return`./produtos/${e}/${t.includes(`.`)?t:`${t}.html`}`}var tr=new Map;function nr(e,t){let n=tr.get(e);return n===void 0?(tr.set(e,{estado:`carregando`}),fetch(e).then(async t=>{if(!t.ok)throw Error(`${t.status} ${t.statusText}`);tr.set(e,{estado:`pronto`,texto:await t.text()})}).catch(t=>{tr.set(e,{estado:`falhou`,erro:String(t)})}).finally(t),{estado:`carregando`}):n}function rr(e){tr.delete(e)}async function ir(e,t,n){let r=$n(t,n,Gn()),i;try{let t=await fetch(er(e,`folder.pdf`));if(!t.ok)throw Error(String(t.status));i=new Uint8Array(await t.arrayBuffer())}catch{_e(`O folder não abriu. Abra o app com internet uma vez para ele ficar guardado.`,`danger`);return}let a=new File([i.slice()],`${t} - folder.pdf`,{type:`application/pdf`});if(typeof navigator.share==`function`&&typeof navigator.canShare==`function`&&navigator.canShare({files:[a]}))try{await navigator.share({files:[a],text:r,title:`${t} — folder`});return}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return}In(a.name,i,`application/pdf`),ar(r),_e(`O folder foi baixado: anexe-o na conversa que abriu.`,`neutral`)}function ar(e){open(`https://wa.me/?text=${encodeURIComponent(e)}`,`_blank`,`noopener`)}async function or(e){try{await navigator.clipboard.writeText(e),_e(`Copiado.`)}catch{_e(`O aparelho não deixou copiar. Selecione o texto e copie à mão.`,`warning`)}}function sr(e){let t=e=>{if(e.nodeType===Node.TEXT_NODE)return(e.textContent??``).replace(/\s+/g,` `);if(!(e instanceof Element))return``;let n=[...e.childNodes].map(t).join(``);switch(e.tagName){case`BR`:return`
`;case`P`:return`${n.trim()}\n\n`;case`LI`:return`- ${n.trim()}\n`;case`UL`:case`OL`:return`${n}\n`;case`STRONG`:case`B`:return`*${n}*`;case`EM`:case`I`:return`_${n}_`;default:return n}};return t(e).split(`
`).map(e=>e.trim()).join(`
`).replace(/\n{3,}/g,`

`).trim()}function cr(e,t,n){let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`);let i=document.createElement(`kk-icon`);return i.setAttribute(`slot`,`prefix`),i.setAttribute(`name`,t),r.append(i,e),r.addEventListener(`click`,n),r}function lr(e){for(let t of e.querySelectorAll(`.prosa blockquote:not([data-armado])`)){t.dataset.armado=``;let e=t.closest(`[data-whatsapp]`)!==null,n=()=>sr(t),r=document.createElement(`div`);r.className=`trecho__acoes`,r.append(cr(`Copiar`,`copy`,()=>void or(n()))),e&&r.append(cr(`WhatsApp`,`brand-whatsapp`,()=>ar(n()))),t.after(r)}}var ur={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},dr=e=>(...t)=>({_$litDirective$:e,values:t}),fr=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},pr=class extends fr{constructor(e){if(super(e),this.it=T,e.type!==ur.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===T||e==null)return this._t=void 0,this.it=e;if(e===st)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};pr.directiveName=`unsafeHTML`,pr.resultType=1;var mr=dr(pr),hr=[`roteiro`,`loja-de-exemplo`];function gr(e){let t=hr.map(e=>({endereco:`./ajuda/${e}.html`,nome:e})),n=t.map(t=>({...t,carga:nr(t.endereco,e)}));return n.some(e=>e.carga.estado===`carregando`)?w`<div class="carregando"><kk-spinner></kk-spinner></div>`:n.find(e=>e.carga.estado===`falhou`)===void 0?w`${n.map(e=>w`<article class="prosa" data-ajuda=${e.nome}>
      ${mr(e.carga.estado===`pronto`?e.carga.texto.replaceAll(`<h1>`,`<h2>`).replaceAll(`</h1>`,`</h2>`):``)}
    </article>`)}`:w`
      <div class="aviso">
        <p>A ajuda não abriu. Abra o app com internet uma vez para ela ficar guardada.</p>
        <kk-button
          @click=${()=>{for(let e of t)rr(e.endereco);e()}}
        >Tentar de novo</kk-button>
      </div>
    `}var _r={guia:`Guia de venda`,mensagens:`Mensagens prontas`,posts:`Posts`};function vr(e,t,n){let r=er(e.codigo,t),i=nr(r,n);if(i.estado===`carregando`)return w`<div class="carregando"><kk-spinner></kk-spinner></div>`;if(i.estado===`falhou`)return w`
      <div class="aviso">
        <p>Este texto não abriu. Abra o app com internet uma vez para ele ficar guardado.</p>
        <pre class="detalhe">${i.erro}</pre>
        <kk-button @click=${()=>{rr(r),n()}}>Tentar de novo</kk-button>
      </div>
    `;let a=Qn(i.texto,Gn()).replace(/^\s*<h1>[\s\S]*?<\/h1>/,``);return w`
    <article class="prosa" data-arquivo=${t} ?data-whatsapp=${t===`mensagens`}>
      ${mr(a)}
    </article>
  `}function yr(){return qn(Gn())?w`
    <kk-alert class="aviso-dados" variant="warning" open>
      <kk-icon slot="icon" name="id-badge-2"></kk-icon>
      Preencha o nome da sua revenda e o seu WhatsApp: é o que sai na apresentação, no site e nas
      mensagens no lugar dos campos <strong>[PARCEIRO]</strong>.
      <kk-button size="small" variant="warning" @click=${()=>x(`parceiro`)}>
        Preencher agora
      </kk-button>
    </kk-alert>
  `:T}function br(e,t,n,r){return w`
    <button class="linha" @click=${r}>
      <kk-icon class="linha__icone" name=${e}></kk-icon>
      <span class="linha__texto">
        <span>${t}</span>
        <span class="linha__sub">${n}</span>
      </span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function xr(){let e=Gn().nome.trim();return w`
    <div class="linha-go">
      <img src="marca/kobi-kubo.svg#parada" alt="" />
      <strong>Kobi Go</strong>
      <span>versão ${Mn}</span>
    </div>

    <p class="intro">
      ${e===``?`Olá!`:`Olá, ${e}!`} Escolha o produto para apresentar, mandar o folder ou
      mostrar o site ao cliente.
    </p>

    ${yr()}

    <h3 class="secao">Produtos</h3>
    <div class="cartoes">
      ${Pn.map(e=>w`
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
      ${ue()?w`
            <button class="cartao" style="--cor: var(--kk-color-gray-600)" @click=${()=>void de()}>
              <kk-icon class="cartao__icone" name="device-mobile-down"></kk-icon>
              <span class="cartao__nome">Instalar o app</span>
              <span class="cartao__resumo">Na tela inicial, depois de instalado abre sem internet</span>
            </button>
          `:T}
    </div>
  `}function Sr(e){return e.target.value}function Cr(e,t){Kn({...Gn(),[e]:t})||_e(`O aparelho não deixou guardar os dados (aba privada?).`,`danger`)}function wr(e){let t=Gn(),n=t.whatsapp.trim()!==``&&!zn(t.whatsapp),r=(n,r,i,a={})=>w`
    <kk-input
      name=${n}
      label=${r}
      help-text=${i}
      inputmode=${a.inputmode??`text`}
      autocomplete=${a.autocomplete??`off`}
      .value=${t[n]}
      @kk-input=${e=>Cr(n,Sr(e))}
      @kk-change=${e}
    ></kk-input>
  `;return w`
    <p class="intro">
      O que você escrever aqui fica só neste aparelho, e entra no lugar dos campos
      <strong>[PARCEIRO]</strong> da apresentação, do folder, do site e das mensagens.
    </p>

    <section class="formulario" aria-label="Os seus dados">
      ${r(`nome`,`Seu nome`,`Como você assina as mensagens`,{autocomplete:`name`})}
      ${r(`empresa`,`Nome da revenda`,`A sua empresa, como o cliente vai ver`,{autocomplete:`organization`})}
      ${r(`cidade`,`Cidade`,`Onde a revenda atende`,{autocomplete:`address-level2`})}
      ${r(`whatsapp`,`WhatsApp`,`Com o DDD: (12) 99876-5432`,{inputmode:`tel`,autocomplete:`tel`})}
      ${n?w`<p class="erro" role="alert">Este número não parece um celular do Brasil com DDD.</p>`:``}
    </section>

    <h3 class="secao">O material de cada produto</h3>
    ${Pn.map(e=>w`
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
  `}function Tr(e){let t=t=>()=>x(`ver/${e.codigo}/${t}`);return w`
    <p class="intro">${e.descricao}</p>

    ${yr()}

    <div class="destaques">
      <kk-button variant="primary" size="large" @click=${t(`apresentacao`)}>
        <kk-icon slot="prefix" name="presentation"></kk-icon>
        Apresentar
      </kk-button>
      <kk-button
        variant="success"
        size="large"
        data-acao="enviar-folder"
        @click=${()=>void ir(e.codigo,e.nome,e.titulo)}
      >
        <kk-icon slot="prefix" name="brand-whatsapp"></kk-icon>
        Enviar o folder
      </kk-button>
    </div>

    <h3 class="secao">Para mostrar ao cliente</h3>
    <div class="lista">
      ${br(`presentation`,`Apresentação`,`Os slides da visita: toque ou use as setas para passar`,t(`apresentacao`))}
      ${br(`file-text`,`Folder`,`Frente e verso, com os seus dados; dá para imprimir`,t(`folder`))}
      ${br(`world`,`Site`,`A página do produto para mostrar`,t(`site`))}
    </div>
  `}var Er={projetos:{loja:{versao:`2.0.9`,build:`2026-11-27T12:22:43.305Z`},bioma:{versao:`2.0.0`,build:`2026-11-28T20:12:34.817Z`},admin:{versao:`2.0.4`,build:`2026-11-28T20:12:34.817Z`},note:{versao:`2.0.6`,build:`2026-11-28T19:56:12.124Z`},ui:{versao:`2.0.14`,build:`2026-11-28T19:55:42.914Z`},dev:{versao:`2.0.16`,build:`2026-11-27T16:34:06.446Z`},corretor:{versao:`2.0.4`,build:`2026-11-27T12:53:46.728Z`},gota:{versao:`0.1.2`,build:`2026-11-27T16:42:03.664Z`},org:{versao:`2.0.5`,build:`2026-11-28T20:10:34.186Z`},vendas:{versao:`2.0.6`,build:`2026-11-27T12:54:00.650Z`},sql:{versao:`3.54.1`,build:`2026-11-27T11:16:29.148Z`}},componentesUi:95,pacotes:[{nome:`@kobi/admin`,versao:`2.0.4`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.4`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.16`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.2`,caminho:`apps/gota`},{nome:`@kobi/kobigo`,versao:`2.0.9`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.6`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.5`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.6`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.14`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151549,testes:58},admin:{arquivos:61,linhas:17658,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:61,linhas:11083,testes:4},vendas:{arquivos:16,linhas:1656,testes:1},dev:{arquivos:66,linhas:18509,testes:21},ui:{arquivos:427,linhas:66039,testes:115},bioma:{arquivos:154,linhas:48378,testes:73}},atividade:{loja:[0,0,0,0,0,0,0,0,71,73,84,74],admin:[7,3,20,27,27,17,17,13,17,12,11,31],note:[14,11,31,31,53,23,6,4,9,6,5,42],org:[0,0,0,0,74,8,1,2,8,7,5,47],corretor:[0,0,0,0,0,0,0,0,0,0,18,44],gota:[0,0,0,0,0,0,0,0,0,0,0,14],vendas:[0,0,0,0,0,0,0,5,11,8,8,20],dev:[7,3,9,20,18,17,21,23,33,23,21,45],ui:[13,9,14,18,36,11,6,5,16,18,14,52],bioma:[11,6,20,22,53,17,28,17,34,31,40,91]}}.projetos.vendas?.versao??``;function Dr(){return w`
    <div class="prosa">
      <p>
        O Kobi Vendas é o apoio do parceiro revendedor dos produtos Kobi: a apresentação, o folder, o
        site, o guia de venda, as mensagens e os posts de cada produto, com os seus dados, num app que
        funciona sem internet depois da primeira abertura.
      </p>
      ${Er===``?``:w`<p>Versão ${Er}.</p>`}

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
  `}var Or={apresentacao:`Apresentação`,folder:`Folder`,site:`Site`},kr;function Ar(e){return kr?.html===e||(kr!==void 0&&URL.revokeObjectURL(kr.url),kr={html:e,url:URL.createObjectURL(new Blob([e],{type:`text/html`}))}),kr.url}function jr(){return document.querySelector(`iframe.visor`)}function Mr(e){let t=e.currentTarget;t.contentDocument?.addEventListener(`click`,e=>{let t=(e.target?.closest?.(`a[href]`))?.getAttribute(`href`)??``;/^(https?:|mailto:|tel:)/.test(t)&&(e.preventDefault(),open(t,`_blank`,`noopener`))}),t.contentWindow?.focus()}function Nr(){let e=jr();e?.requestFullscreen!==void 0&&e.requestFullscreen().then(()=>e.contentWindow?.focus())}function Pr(e,t){return w`
    ${t===`folder`?w`
          <kk-icon-button
            name="brand-whatsapp"
            label="Enviar o folder"
            @click=${()=>void ir(e.codigo,e.nome,e.titulo)}
          ></kk-icon-button>
          <kk-icon-button
            name="printer"
            label="Imprimir com os seus dados"
            @click=${()=>jr()?.contentWindow?.print()}
          ></kk-icon-button>
        `:``}
    ${document.fullscreenEnabled?w`<kk-icon-button name="maximize" label="Tela cheia" @click=${Nr}></kk-icon-button>`:``}
  `}function Fr(e,t,n){let r=er(e.codigo,t),i=nr(r,n);return i.estado===`carregando`?w`<div class="carregando"><kk-spinner></kk-spinner></div>`:i.estado===`falhou`?w`
      <div class="aviso">
        <p>Este material não abriu. Abra o app com internet uma vez para ele ficar guardado.</p>
        <pre class="detalhe">${i.erro}</pre>
        <kk-button @click=${()=>{rr(r),n()}}>Tentar de novo</kk-button>
      </div>
    `:w`
    <iframe
      class="visor"
      allow="fullscreen"
      data-arquivo=${t}
      title=${`${Or[t]??t} — ${e.nome}`}
      src=${Ar(Qn(i.texto,Gn()))}
      @load=${Mr}
    ></iframe>
  `}var Ir={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Vers\xE3o ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`V\xE1 para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} op\xE7\xF5es selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do c\xF3digo.`,page:e=>`P\xE1gina ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cart\xF5es selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}\u2013${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} n\xE3o tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posi\xE7\xE3o ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posi\xE7\xE3o ${t} de ${n}. Use as setas para mover, Espa\xE7o para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posi\xE7\xE3o ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`m\xEDnimo ${e}, m\xE1ximo ${t}, \xFAltimo ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,valueMissing:`Preencha este campo.`,yes:`Sim`},Lr={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}\u2013${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,valueMissing:`Please fill out this field.`,yes:`Yes`};function O(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Rr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${O(t)}T${n}:${r}`}function zr(e=new Date){return O(e).slice(0,7)}function Br(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return O(new Date(n,r-1,i+t))}function Vr(e,t){return new Date(e,t,0).getDate()}function Hr(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Vr(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Ur(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Wr(e,t){return Br(e,-((Ur(e)-t+7)%7))}function Gr(e,t){let n=Wr(e,t);return Array.from({length:7},(e,t)=>Br(n,t))}var Kr=1;function qr(e,t){let n=O(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Gr(n,Kr);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=zr(t);return{de:`${e}-01`,ate:Hr(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Jr=[`pt-BR`,`en`,`es-ES`];function Yr(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function Xr(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=Jr.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=Yr(e);return Jr.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var Zr={decimal:`,`,milhar:`.`};function Qr(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var $r=[`B`,`KB`,`MB`,`GB`,`TB`];function ei(e,t=Zr){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),$r.length-1),r=n===0?0:1;return`${Qr(e/1024**n,r,r,t)} ${$r[n]}`}var ti=`\xA0`;function ni(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function ri(e,t){return`${e}${ti}${t}`}var ii=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,ai=(e,t)=>`${e}:${t}`,oi=e=>e%12||12,si=(e,t)=>(n,r)=>`${oi(n)}:${r}${ti}${n<12?e:t}`,ci=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,li={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ii,entreDataEHora:`, `,hora12:si(`AM`,`PM`),hora24:ii,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ci(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} \u2013 ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:ni},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:si(`AM`,`PM`),entreDataEHora:`, `,hora12:si(`AM`,`PM`),hora24:ii,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ci(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} \u2013 ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${ti}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:ri},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ai,entreDataEHora:`, `,hora12:si(`a.${ti}m.`,`p.${ti}m.`),hora24:ai,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ci(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}\u2013${t} ${n} ${r}`}};function ui(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function di(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var fi=e=>e===void 0||e===0||Number.isNaN(e),pi=e=>(Ur(e)+6)%7,mi=class{constructor(e){this.c=e}c;decimal(e,t,n){return Qr(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return Qr(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return ei(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=Qr(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(pi(e)+1)}inicialDe(e){return this.inicial(pi(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=di(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return fi(e)?``:this.dataDeISO(O(e))}diaMes(e){if(e===void 0||e===``)return``;let t=di(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(fi(e))return``;let t=Rr(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=ui(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=ui(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=ui(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return fi(e)?``:this.comMes(O(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=ui(e),[a,o,s]=ui(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} \u2013 ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(O(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=qr(`semana`,t);return this.faixa(e,n)}let[n,r]=ui(O(t));return e===`mes`?this.mesEAno(n,r):String(n)}},hi=new Map;function gi(e){let t=Xr(e),n=hi.get(t);return n===void 0&&(n=new mi(li[t]),hi.set(t,n)),n}gi(`pt-BR`);var _i={pt:()=>kt(()=>import(`./pt-BR.KSNNHFU6-BGtCots9.js`),[],import.meta.url),en:()=>kt(()=>import(`./en.JTZGPPG5-O1OTZrhy.js`),[],import.meta.url),es:()=>kt(()=>import(`./es-ES.UR632WR7-D-MYGx8n.js`),[],import.meta.url)},vi=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,yi=(()=>{let e=new Map;return vi.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,vi.split(`|`).indexOf(`|`)),e})(),k={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},bi=2097152,xi={es:{ñ:[`n`,1]}},Si={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Ci={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},wi=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,Ti=`ءأؤإئا`,Ei=`αβγδεζηθικλμνξοπρστυφχψω`,Di=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Oi=`ぁぃぅぇぉっゃゅょゎゕゖ`,ki=`あいうえおつやゆよわかけ`,Ai=e=>e!==e.toLowerCase();function ji(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Mi=e=>/\p{M}/u.test(e);function Ni(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=xi[t]??{},s=(e,t)=>e*bi+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Ai(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(k.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(k.Digito,65536+ji(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(ji(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(k.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(k.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(k.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(k.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(k.Ideograma,65536+r));continue}let f=wi.indexOf(i);if(f>=0){c(s(k.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=Ti.indexOf(t);t===`آ`?(c(s(k.Arabe,1575),0),c(s(k.Arabe,1575),Ti.indexOf(`ا`))):e>=0?c(s(k.Arabe,1575),e):c(s(k.Arabe,r));continue}let p=yi.get(t);if(p!==void 0){c(s(k.Pontuacao,p));continue}let ee=[...i.normalize(`NFKD`)],te=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,ne=ee.filter(Mi).map(e=>e.codePointAt(0)??0),m=ee.filter(e=>!Mi(e)),h=ne.reduce((e,t)=>e*1024+(t&1023),0);if(m.length===0)for(let e of ne)l(e);else m.forEach((t,n)=>{let r=n===0?h:0,i=a+te,l=Pi(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function Pi(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(k.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(k.Digito,65536+ji(i))];let a=n[e];if(a!==void 0)return[t(k.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Si[e];if(o!==void 0)return[t(k.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Ci[e];if(s!==void 0)return[...s].map(e=>t(k.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(k.Latina,4096+i)];let c=Ei.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(k.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(k.Grega,4096+i)];let l=wi.indexOf(e);if(l>=0)return[t(k.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(k.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(k.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(k.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Di.get(i);if(a===void 0)return[t(k.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Oi.indexOf(n);return i>=0&&(n=ki[i]??n),[t(k.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(k.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(k.Simbolo,i)]:[t(k.Outra,i)]}var Fi=new Map;function Ii(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=Fi.get(n);return r===void 0&&(Fi.size>2e4&&Fi.clear(),r=Ni(e,t),Fi.set(n,r)),r}function Li(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function Ri(e,t){return e<t?-1:+(e>t)}function zi(e,t,n,r={}){let{lingua:i}=Yr(Xr(e)),a={lingua:i,numerico:r.numerico===!0},o=Ii(t,a),s=Ii(n,a);return Li(o.primario,s.primario)||Li(o.secundario,s.secundario)||Li(o.terciario,s.terciario)||Ri(t,n)}var Bi=new Set,Vi=new Map,Hi,Ui=new Map,Wi=`ltr`,Gi=`en`,Ki=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;Ki&&(Wi=document.documentElement.dir||`ltr`,Gi=document.documentElement.lang||navigator.language,Ji(Gi),new MutationObserver(()=>{let e=Yi(document.documentElement.lang||navigator.language);e===void 0?Xi():e.then(Xi)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function qi(...e){for(let t of e){let e=t.$code.toLowerCase(),n=Vi.get(e);Vi.set(e,n?{...n,...t}:t),Hi??=t}Xi()}function Ji(e){Yi(e)}function Yi(e){let t=Yr(e).lingua.toLowerCase();if(Vi.has(t))return;let n=_i[t];if(n===void 0)return;let r=Ui.get(t);return r===void 0&&(r=n().then(e=>qi(e.default),e=>console.error(`Kobi Kit: os r\xF3tulos de "${t}" n\xE3o chegaram.`,e)),Ui.set(t,r)),r}function Xi(){Ki&&(Wi=document.documentElement.dir||`ltr`,Gi=document.documentElement.lang||navigator.language,Ji(Gi));for(let e of Bi)e.requestUpdate()}function Zi(e){let t=Yr(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?Vi.get(`${n}-${r}`):void 0,idioma:Vi.get(n)}}var Qi=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){Bi.add(this.host),this.host.lang&&Ji(this.host.lang)}hostDisconnected(){Bi.delete(this.host)}dir(){return`${this.host.dir||Wi}`.toLowerCase()}lang(){return`${this.host.lang||Gi}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=Zi(r);return!!(i?.[e]??a?.[e]??(n?Hi?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=Zi(this.lang()),i=n?.[e]??r?.[e]??Hi?.[e];return i===void 0?(console.error(`Nenhuma tradu\xE7\xE3o encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return gi(this.lang())}comparar(e,t,n){return zi(this.lang(),e,t,n)}};qi(Lr);var $i=Lr,ea,ta=({a:class extends Qi{static#e=ea=()=>(qi($i),this)}}.a,ea());qi(Ir);var na=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function ra(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var ia=globalThis,aa=ia.ShadowRoot&&(ia.ShadyCSS===void 0||ia.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,oa=Symbol(),sa=new WeakMap,ca=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==oa)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(aa&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=sa.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&sa.set(t,e))}return e}toString(){return this.cssText}},la=e=>new ca(typeof e==`string`?e:e+``,void 0,oa),A=(e,...t)=>new ca(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,oa),ua=(e,t)=>{if(aa)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ia.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},da=aa?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return la(t)})(e):e,{is:fa,defineProperty:pa,getOwnPropertyDescriptor:ma,getOwnPropertyNames:ha,getOwnPropertySymbols:ga,getPrototypeOf:_a}=Object,va=globalThis,ya=va.trustedTypes,ba=ya?ya.emptyScript:``,xa=va.reactiveElementPolyfillSupport,Sa=(e,t)=>e,Ca={toAttribute(e,t){switch(t){case Boolean:e=e?ba:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},wa=(e,t)=>!fa(e,t),Ta={attribute:!0,type:String,converter:Ca,reflect:!1,useDefault:!1,hasChanged:wa};Symbol.metadata??=Symbol(`metadata`),va.litPropertyMetadata??=new WeakMap;var Ea=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ta){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&pa(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ma(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ta}static _$Ei(){if(this.hasOwnProperty(Sa(`elementProperties`)))return;let e=_a(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Sa(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Sa(`properties`))){let e=this.properties,t=[...ha(e),...ga(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(da(e))}else e!==void 0&&t.push(da(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ua(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?Ca:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Ca:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??wa)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Ea.elementStyles=[],Ea.shadowRootOptions={mode:`open`},Ea[Sa(`elementProperties`)]=new Map,Ea[Sa(`finalized`)]=new Map,xa?.({ReactiveElement:Ea}),(va.reactiveElementVersions??=[]).push(`2.1.2`);var Da=globalThis,Oa=e=>e,ka=Da.trustedTypes,Aa=ka?ka.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ja=`$lit$`,j=`lit$${Math.random().toFixed(9).slice(2)}$`,Ma=`?`+j,Na=`<${Ma}>`,Pa=document,Fa=()=>Pa.createComment(``),Ia=e=>e===null||typeof e!=`object`&&typeof e!=`function`,La=Array.isArray,Ra=e=>La(e)||typeof e?.[Symbol.iterator]==`function`,za=`[ 	
\f\r]`,Ba=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Va=/-->/g,Ha=/>/g,Ua=RegExp(`>|${za}(?:([^\\s"'>=/]+)(${za}*=${za}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),Wa=/'/g,Ga=/"/g,Ka=/^(?:script|style|textarea|title)$/i,M=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),N=Symbol.for(`lit-noChange`),P=Symbol.for(`lit-nothing`),qa=new WeakMap,F=Pa.createTreeWalker(Pa,129);function Ja(e,t){if(!La(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Aa===void 0?t:Aa.createHTML(t)}var Ya=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Ba;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Ba?c[1]===`!--`?o=Va:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=Ua):(Ka.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=Ua):o=Ha:o===Ua?c[0]===`>`?(o=i??Ba,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?Ua:c[3]===`"`?Ga:Wa):o===Ga||o===Wa?o=Ua:o===Va||o===Ha?o=Ba:(o=Ua,i=void 0);let d=o===Ua&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Ba?n+Na:l>=0?(r.push(s),n.slice(0,l)+ja+n.slice(l)+j+d):n+j+(l===-2?t:d)}return[Ja(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Xa=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Ya(t,n);if(this.el=e.createElement(l,r),F.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=F.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ja)){let t=u[o++],n=i.getAttribute(e).split(j),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?eo:r[1]===`?`?to:r[1]===`@`?no:$a}),i.removeAttribute(e)}else e.startsWith(j)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Ka.test(i.tagName)){let e=i.textContent.split(j),t=e.length-1;if(t>0){i.textContent=ka?ka.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Fa()),F.nextNode(),c.push({type:2,index:++a});i.append(e[t],Fa())}}}else if(i.nodeType===8){if(i.data===Ma)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(j,e+1))!==-1;)c.push({type:7,index:a}),e+=j.length-1}}a++}}static createElement(e,t){let n=Pa.createElement(`template`);return n.innerHTML=e,n}};function I(e,t,n=e,r){if(t===N)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Ia(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=I(e,i._$AS(e,t.values),i,r)),t}var Za=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Pa).importNode(t,!0);F.currentNode=r;let i=F.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Qa(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new ro(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=F.nextNode(),a++)}return F.currentNode=Pa,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Qa=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=P,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=I(this,e,t),Ia(e)?e===P||e==null||e===``?(this._$AH!==P&&this._$AR(),this._$AH=P):e!==this._$AH&&e!==N&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Ra(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==P&&Ia(this._$AH)?this._$AA.nextSibling.data=e:this.T(Pa.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Xa.createElement(Ja(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Za(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=qa.get(e.strings);return t===void 0&&qa.set(e.strings,t=new Xa(e)),t}k(t){La(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Fa()),this.O(Fa()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Oa(e).nextSibling;Oa(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},$a=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=P,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=P}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=I(this,e,t,0),a=!Ia(e)||e!==this._$AH&&e!==N,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=I(this,r[n+o],t,o),s===N&&(s=this._$AH[o]),a||=!Ia(s)||s!==this._$AH[o],s===P?e=P:e!==P&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===P?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},eo=class extends $a{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===P?void 0:e}},to=class extends $a{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==P)}},no=class extends $a{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=I(this,e,t,0)??P)===N)return;let n=this._$AH,r=e===P&&n!==P||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==P&&(n===P||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ro=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){I(this,e)}},io={M:ja,P:j,A:Ma,C:1,L:Ya,R:Za,D:Ra,V:I,I:Qa,H:$a,N:to,U:no,B:eo,F:ro};(0,Da.litHtmlPolyfillSupport)?.(Xa,Qa),(Da.litHtmlVersions??=[]).push(`3.3.3`);var ao=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Qa(t.insertBefore(Fa(),e),e,void 0,n??{})}return i._$AI(e),i},oo=globalThis,so=class extends Ea{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ao(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return N}};so._$litElement$=!0,so.finalized=!0,oo.litElementHydrateSupport?.({LitElement:so}),(0,oo.litElementPolyfillSupport)?.({LitElement:so}),(oo.litElementVersions??=[]).push(`4.2.2`);var co=A`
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
`,lo=Symbol.for(``),uo=e=>{if(e?.r===lo)return e?._$litStatic$},fo=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:lo}),po=new Map,L=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=uo(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=po.get(e))===void 0&&(o.raw=o,po.set(e,t=o)),n=s}return e(t,...n)})(M),mo={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},ho=new WeakMap,go=new WeakMap,_o=new WeakMap,vo=new WeakSet,yo=new WeakMap,bo=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),yo.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),yo.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,ho.has(this.form)?ho.get(this.form).add(this.host):ho.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),go.has(this.form)||(go.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),_o.has(this.form)||(_o.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=ho.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),go.has(this.form)&&(this.form.reportValidity=go.get(this.form),go.delete(this.form)),_o.has(this.form)&&(this.form.checkValidity=_o.get(this.form),_o.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&ho.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),yo.set(this.host,[])};handleInteraction=e=>{let t=yo.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.checkValidity==`function`&&!t.checkValidity())return!1}return!0};reportFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.reportValidity==`function`&&!t.reportValidity())return!1}return!0};setUserInteracted(e,t){t?vo.add(e):vo.delete(e),e.requestUpdate()}doAction(e,t){this.form&&So(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!vo.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},xo=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function So(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var R=e=>e??P,Co={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},wo=e=>(...t)=>({_$litDirective$:e,values:t}),To=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},Eo=wo(class extends To{constructor(e){if(super(e),e.type!==Co.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return N}}),{I:Do}=io,Oo=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,ko=e=>e.strings===void 0,Ao={},jo=(e,t=Ao)=>e._$AH=t,Mo=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>a(`assets/${e}/${t}.svg`)})),No={caret:`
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
  `},Po=[{name:`default`,resolver:(e,t)=>a(`assets/icons/${t}/${e}.svg`)},{name:`system`,resolver:e=>e in No?`data:image/svg+xml,${encodeURIComponent(No[e])}`:``},...Mo],Fo=[];function Io(e){Fo.push(e)}function Lo(e){Fo=Fo.filter(t=>t!==e)}function Ro(e){return Po.find(t=>t.name===e)}var zo=A`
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
`,Bo=A`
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
`,Vo={attribute:!0,type:String,converter:Ca,reflect:!1,hasChanged:wa},Ho=(e=Vo,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function z(e){return(t,n)=>typeof n==`object`?Ho(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function Uo(e){return z({...e,state:!0,attribute:!1})}var Wo=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Go(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Wo(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return Wo(n,r,{get(){return a(this)}})}}var Ko=new WeakMap,qo=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=Ko.get(this);r?r.push(t):Ko.set(this,[t])})};function Jo(e,t,n){let r=Ko.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||Ca,c=(typeof s==`function`?s:s?.fromAttribute??Ca.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var Yo=new WeakMap;function B(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=Yo.get(this);i?i.push(t):Yo.set(this,[t])})}}function Xo(e,t){let n=Yo.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var Zo=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function Qo(e){return{...Object.fromEntries(Zo.map(t=>[t,e[t]===!0])),valid:!Zo.some(t=>e[t])}}var $o=class{states=void 0;#e;#t=Qo({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=Qo(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function es(e){return typeof e.attachInternals==`function`?e.attachInternals():new $o(e)}var ts,ns,rs,V,is,as,os,H=class extends (rs=so,ns=[z()],ts=[z()],rs){constructor(){super(),_(this,`_internals`),y(this,is,h(V,8,this)),h(V,11,this),y(this,as,h(V,12,this)),h(V,15,this),y(this,os,!1),_(this,`initialReflectedProperties`,new Map),this._internals=es(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ie(this,os)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ae(this,os,!0)),Jo(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){Xo(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};V=p(rs),is=new WeakMap,as=new WeakMap,os=new WeakMap,g(V,4,`dir`,ns,H,is),g(V,4,`lang`,ts,H,as),m(V,H),_(H,`version`,`0.0.0`),_(H,`dependencies`,{});var ss=Symbol(),cs=Symbol(),ls,us=new Map,ds,fs,ps,ms,hs,gs,_s,vs,ys,U,bs,xs,Ss,Cs,ws,Ts,W=class extends (ys=H,vs=[Uo()],_s=[z({reflect:!0})],gs=[z()],hs=[z()],ms=[z({reflect:!0})],ps=[z({reflect:!0})],fs=[B(`label`)],ds=[B([`name`,`src`,`library`,`variant`])],ys){constructor(){super(...arguments),h(U,5,this),_(this,`initialRender`,!1),y(this,bs,h(U,8,this,null)),h(U,11,this),y(this,xs,h(U,12,this)),h(U,15,this),y(this,Ss,h(U,16,this)),h(U,19,this),y(this,Cs,h(U,20,this,``)),h(U,23,this),y(this,ws,h(U,24,this,`default`)),h(U,27,this),y(this,Ts,h(U,28,this,`outline`)),h(U,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=M`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(n=await fetch(e,{mode:`cors`}),!n.ok)return n.status===410?ss:cs}catch{return cs}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return ss;ls||=new DOMParser;let r=ls.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):ss}catch{return ss}}connectedCallback(){super.connectedCallback(),Io(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Lo(this)}getIconSource(){let e=Ro(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?Ro(this.library):void 0;if(!e){this.svg=null;return}let r=us.get(e);if(r||(r=this.resolveIcon(e,n),us.set(e,r)),!this.initialRender)return;let i=await r;if(i===cs&&us.delete(e),e===this.getIconSource().url){if(Oo(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case cs:case ss:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};U=p(ys),bs=new WeakMap,xs=new WeakMap,Ss=new WeakMap,Cs=new WeakMap,ws=new WeakMap,Ts=new WeakMap,g(U,4,`svg`,vs,W,bs),g(U,4,`name`,_s,W,xs),g(U,4,`src`,gs,W,Ss),g(U,4,`label`,hs,W,Cs),g(U,4,`library`,ms,W,ws),g(U,4,`variant`,ps,W,Ts),g(U,1,`handleLabelChange`,fs,W),g(U,1,`setIcon`,ds,W),m(U,W),_(W,`styles`,[Bo,zo]);var Es,Ds,Os,ks,As,js,Ms,Ns,Ps,Fs,Is,Ls,Rs,zs,G,Bs,Vs,Hs,Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs,Qs,K=class extends (zs=H,Rs=[Go(`.icon-button`)],Ls=[Uo()],Is=[z()],Fs=[z()],Ps=[z()],Ns=[z()],Ms=[z()],js=[z()],As=[z()],ks=[z()],Os=[z({type:Boolean,reflect:!0})],Ds=[z()],Es=[z({reflect:!0})],zs){constructor(){super(...arguments),y(this,Bs,h(G,8,this)),h(G,11,this),y(this,Vs,h(G,12,this,!1)),h(G,15,this),y(this,Hs,h(G,16,this)),h(G,19,this),y(this,Us,h(G,20,this)),h(G,23,this),y(this,Ws,h(G,24,this,`outline`)),h(G,27,this),y(this,Gs,h(G,28,this)),h(G,31,this),y(this,Ks,h(G,32,this)),h(G,35,this),y(this,qs,h(G,36,this)),h(G,39,this),y(this,Js,h(G,40,this)),h(G,43,this),y(this,Ys,h(G,44,this,``)),h(G,47,this),y(this,Xs,h(G,48,this,!1)),h(G,51,this),y(this,Zs,h(G,52,this,`button`)),h(G,55,this),y(this,Qs,h(G,56,this)),h(G,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&So(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?fo`a`:fo`button`;return L`
      <${t}
        part="base"
        class=${Eo({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};G=p(zs),Bs=new WeakMap,Vs=new WeakMap,Hs=new WeakMap,Us=new WeakMap,Ws=new WeakMap,Gs=new WeakMap,Ks=new WeakMap,qs=new WeakMap,Js=new WeakMap,Ys=new WeakMap,Xs=new WeakMap,Zs=new WeakMap,Qs=new WeakMap,g(G,4,`button`,Rs,K,Bs),g(G,4,`hasFocus`,Ls,K,Vs),g(G,4,`name`,Is,K,Hs),g(G,4,`library`,Fs,K,Us),g(G,4,`variant`,Ps,K,Ws),g(G,4,`src`,Ns,K,Gs),g(G,4,`href`,Ms,K,Ks),g(G,4,`target`,js,K,qs),g(G,4,`download`,As,K,Js),g(G,4,`label`,ks,K,Ys),g(G,4,`disabled`,Os,K,Xs),g(G,4,`type`,Ds,K,Zs),g(G,4,`form`,Es,K,Qs),m(G,K),_(K,`styles`,[Bo,co]),_(K,`dependencies`,{"kk-icon":W});var $s=A`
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
`;async function ec(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var tc=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function nc(e){return typeof e==`string`&&tc.includes(e)}function rc(e,t){if(nc(e))return e;if(nc(t))return t}var ic=A`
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
`,ac=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},oc,sc,cc,lc,uc,dc,fc,pc,mc,hc,gc,_c,vc,yc,q,bc,xc,Sc,Cc,wc,Tc,Ec,Dc,Oc,kc,Ac,J=class e extends (yc=H,vc=[Go(`[part~="base"]`)],_c=[Go(`.alert__countdown-elapsed`)],gc=[z({type:Boolean,reflect:!0})],hc=[z()],mc=[z({type:Boolean,reflect:!0})],pc=[z({reflect:!0})],fc=[z({reflect:!0})],dc=[z({type:Number})],uc=[z({type:String,reflect:!0})],lc=[Uo()],cc=[Uo()],sc=[B(`open`,{waitUntilFirstUpdate:!0})],oc=[B(`duration`)],yc){constructor(){super(...arguments),h(q,5,this),_(this,`autoHideTimeout`),_(this,`remainingTimeInterval`),_(this,`countdownAnimation`),_(this,`hasSlotController`,new ac(this,`icon`,`heading`,`action`)),_(this,`localize`,new ta(this)),_(this,`origemDoFoco`),y(this,bc,h(q,8,this)),h(q,11,this),y(this,xc,h(q,12,this)),h(q,15,this),y(this,Sc,h(q,16,this,!1)),h(q,19,this),y(this,Cc,h(q,20,this,``)),h(q,23,this),y(this,wc,h(q,24,this,!1)),h(q,27,this),y(this,Tc,h(q,28,this,``)),h(q,31,this),y(this,Ec,h(q,32,this,`primary`)),h(q,35,this),y(this,Dc,h(q,36,this,1/0)),h(q,39,this),y(this,Oc,h(q,40,this)),h(q,43,this),y(this,kc,h(q,44,this,this.duration)),h(q,47,this),y(this,Ac,h(q,48,this,!1)),h(q,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await ec(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);na(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await ec(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,ra(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,ra(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return M`
      <div
        part="base"
        class=${Eo({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${rc(this.tema,this.variant)??`primary`}`]:!0})}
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
          ${this.heading||this.hasSlotController.test(`heading`)?M`<div part="heading" class="alert__heading"><slot name="heading">${this.heading}</slot></div>`:P}
          <slot></slot>
          <div part="action" class="alert__action" ?hidden=${!this.hasSlotController.test(`action`)}>
            <slot name="action"></slot>
          </div>
        </div>

        ${this.closable?M`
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

        ${this.countdown?M`
              <div
                class=${Eo({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};q=p(yc),bc=new WeakMap,xc=new WeakMap,Sc=new WeakMap,Cc=new WeakMap,wc=new WeakMap,Tc=new WeakMap,Ec=new WeakMap,Dc=new WeakMap,Oc=new WeakMap,kc=new WeakMap,Ac=new WeakMap,g(q,4,`base`,vc,J,bc),g(q,4,`countdownElement`,_c,J,xc),g(q,4,`open`,gc,J,Sc),g(q,4,`heading`,hc,J,Cc),g(q,4,`closable`,mc,J,wc),g(q,4,`tema`,pc,J,Tc),g(q,4,`variant`,fc,J,Ec),g(q,4,`duration`,dc,J,Dc),g(q,4,`countdown`,uc,J,Oc),g(q,4,`remainingTime`,lc,J,kc),g(q,4,`transicao`,cc,J,Ac),g(q,1,`handleOpenChange`,sc,J),g(q,1,`handleDurationChange`,oc,J),m(q,J),_(J,`styles`,[Bo,ic,$s]),_(J,`dependencies`,{"kk-icon-button":K}),_(J,`currentToastStack`),J.define(`kk-alert`);var jc=A`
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
`,Mc=class extends H{static styles=[Bo,jc];localize=new ta(this);render(){return M`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function Nc(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function Pc(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var Fc=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),Pc(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}},Ic=A`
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
`,Lc,Rc,zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc,Jc,Yc,Xc,Zc,Qc,$c,el,tl,nl,rl,il,al,ol,sl,cl,ll,ul,dl,fl,pl,Y,ml,hl,gl,_l,vl,yl,bl,xl,Sl,Cl,wl,Tl,El,Dl,Ol,kl,Al,jl,Ml,Nl,Pl,Fl,Il,Ll,Rl,zl,Bl,Vl,X=class extends (pl=H,fl=[Go(`.button`)],dl=[Uo()],ul=[Uo()],ll=[z()],cl=[z({reflect:!0})],sl=[z({reflect:!0})],ol=[z({reflect:!0})],al=[z({type:Boolean,reflect:!0})],il=[z({type:Boolean,reflect:!0})],rl=[z({type:Boolean,reflect:!0})],nl=[z({type:Boolean,reflect:!0})],tl=[z({type:Boolean,reflect:!0})],el=[z({type:Boolean,reflect:!0})],$c=[z({type:Boolean,reflect:!0})],Qc=[z({type:Boolean,reflect:!0})],Zc=[z()],Xc=[z()],Yc=[z()],Jc=[z()],qc=[z()],Kc=[z()],Gc=[z()],Wc=[z()],Uc=[z({attribute:`formaction`})],Hc=[z({attribute:`formenctype`})],Vc=[z({attribute:`formmethod`})],Bc=[z({attribute:`formnovalidate`,type:Boolean})],zc=[z({attribute:`formtarget`})],Rc=[B(`disabled`,{waitUntilFirstUpdate:!0})],Lc=[B(`loading`,{waitUntilFirstUpdate:!0})],pl){constructor(){super(...arguments),h(Y,5,this),_(this,`formControlController`,new bo(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new ac(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new ta(this)),y(this,ml,h(Y,8,this)),h(Y,11,this),y(this,hl,h(Y,12,this,!1)),h(Y,15,this),y(this,gl,h(Y,16,this,!1)),h(Y,19,this),y(this,_l,h(Y,20,this,``)),h(Y,23,this),y(this,vl,h(Y,24,this,``)),h(Y,27,this),y(this,yl,h(Y,28,this,`default`)),h(Y,31,this),y(this,bl,h(Y,32,this,`medium`)),h(Y,35,this),y(this,xl,h(Y,36,this,!1)),h(Y,39,this),y(this,Sl,h(Y,40,this,!1)),h(Y,43,this),y(this,Cl,h(Y,44,this,!1)),h(Y,47,this),y(this,wl,h(Y,48,this,!1)),h(Y,51,this),y(this,Tl,h(Y,52,this,!1)),h(Y,55,this),y(this,El,h(Y,56,this,!1)),h(Y,59,this),y(this,Dl,h(Y,60,this,!1)),h(Y,63,this),y(this,Ol,h(Y,64,this,!1)),h(Y,67,this),y(this,kl,h(Y,68,this,`button`)),h(Y,71,this),y(this,Al,h(Y,72,this,``)),h(Y,75,this),y(this,jl,h(Y,76,this,``)),h(Y,79,this),y(this,Ml,h(Y,80,this,``)),h(Y,83,this),y(this,Nl,h(Y,84,this)),h(Y,87,this),y(this,Pl,h(Y,88,this,`noreferrer noopener`)),h(Y,91,this),y(this,Fl,h(Y,92,this)),h(Y,95,this),y(this,Il,h(Y,96,this)),h(Y,99,this),y(this,Ll,h(Y,100,this)),h(Y,103,this),y(this,Rl,h(Y,104,this)),h(Y,107,this),y(this,zl,h(Y,108,this)),h(Y,111,this),y(this,Bl,h(Y,112,this)),h(Y,115,this),y(this,Vl,h(Y,116,this)),h(Y,119,this)}get validity(){return this.isButton()?this.button.validity:xo}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),Pc(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=rc(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?fo`a`:fo`button`;return L`
      <${r}
        part="base"
        class=${Eo({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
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
        ${this.swipe?L`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?L`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:L`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?L` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?L`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};Y=p(pl),ml=new WeakMap,hl=new WeakMap,gl=new WeakMap,_l=new WeakMap,vl=new WeakMap,yl=new WeakMap,bl=new WeakMap,xl=new WeakMap,Sl=new WeakMap,Cl=new WeakMap,wl=new WeakMap,Tl=new WeakMap,El=new WeakMap,Dl=new WeakMap,Ol=new WeakMap,kl=new WeakMap,Al=new WeakMap,jl=new WeakMap,Ml=new WeakMap,Nl=new WeakMap,Pl=new WeakMap,Fl=new WeakMap,Il=new WeakMap,Ll=new WeakMap,Rl=new WeakMap,zl=new WeakMap,Bl=new WeakMap,Vl=new WeakMap,g(Y,4,`button`,fl,X,ml),g(Y,4,`hasFocus`,dl,X,hl),g(Y,4,`invalid`,ul,X,gl),g(Y,4,`title`,ll,X,_l),g(Y,4,`tema`,cl,X,vl),g(Y,4,`variant`,sl,X,yl),g(Y,4,`size`,ol,X,bl),g(Y,4,`caret`,al,X,xl),g(Y,4,`disabled`,il,X,Sl),g(Y,4,`loading`,rl,X,Cl),g(Y,4,`outline`,nl,X,wl),g(Y,4,`pill`,tl,X,Tl),g(Y,4,`circle`,el,X,El),g(Y,4,`swipe`,$c,X,Dl),g(Y,4,`expand`,Qc,X,Ol),g(Y,4,`type`,Zc,X,kl),g(Y,4,`name`,Xc,X,Al),g(Y,4,`value`,Yc,X,jl),g(Y,4,`href`,Jc,X,Ml),g(Y,4,`target`,qc,X,Nl),g(Y,4,`rel`,Kc,X,Pl),g(Y,4,`download`,Gc,X,Fl),g(Y,4,`form`,Wc,X,Il),g(Y,4,`formAction`,Uc,X,Ll),g(Y,4,`formEnctype`,Hc,X,Rl),g(Y,4,`formMethod`,Vc,X,zl),g(Y,4,`formNoValidate`,Bc,X,Bl),g(Y,4,`formTarget`,zc,X,Vl),g(Y,1,`handleDisabledChange`,Rc,X),g(Y,1,`handleLoadingChange`,Lc,X),m(Y,X),_(X,`styles`,[Bo,ic,Ic]),_(X,`dependencies`,{"kk-icon":W,"kk-spinner":Mc}),X.define(`kk-button`),W.define(`kk-icon`),K.define(`kk-icon-button`);var Hl=A`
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
`,Ul=wo(class extends To{constructor(e){if(super(e),e.type!==Co.PROPERTY&&e.type!==Co.ATTRIBUTE&&e.type!==Co.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ko(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===N||t===P)return t;let n=e.element,r=e.name;if(e.type===Co.PROPERTY){if(t===n[r])return N}else if(e.type===Co.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return N}else if(e.type===Co.ATTRIBUTE&&n.getAttribute(r)===t+``)return N;return jo(e),t}}),Wl=A`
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
`,Gl,Kl,ql,Jl,Yl,Xl,Zl,Ql,$l,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu,Eu,Du,Ou,Z,ku,Au,ju,Mu,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu,Wu,Gu,Ku,qu,Ju,Yu,Xu,Zu,Qu,$u,ed,td,nd,rd,id,ad,od,sd,Q=class extends (Ou=H,Du=[Go(`.input__control`)],Eu=[Uo()],Tu=[z()],wu=[z({reflect:!0})],Cu=[z()],Su=[z()],xu=[qo()],bu=[z({reflect:!0})],yu=[z({type:Boolean,reflect:!0})],vu=[z({type:Boolean,reflect:!0})],_u=[z()],gu=[z({attribute:`help-text`})],hu=[z({type:Boolean})],mu=[z({type:Boolean,reflect:!0})],pu=[z()],fu=[z({type:Boolean,reflect:!0})],du=[z({attribute:`password-toggle`,type:Boolean})],uu=[z({attribute:`password-visible`,type:Boolean})],lu=[z({attribute:`no-spin-buttons`,type:Boolean})],cu=[z({reflect:!0,converter:mo})],su=[z({type:Boolean,reflect:!0})],ou=[z()],au=[z({type:Number})],iu=[z({type:Number})],ru=[z()],nu=[z()],tu=[z()],eu=[z()],$l=[z({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],Ql=[z()],Zl=[z({type:Boolean})],Xl=[z()],Yl=[z({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],Jl=[z()],ql=[B(`disabled`,{waitUntilFirstUpdate:!0})],Kl=[B(`step`,{waitUntilFirstUpdate:!0})],Gl=[B(`value`,{waitUntilFirstUpdate:!0})],Ou){constructor(){super(...arguments),h(Z,5,this),_(this,`validade`,new Fc(this,{interacaoEm:[`kk-blur`,`kk-input`]})),_(this,`hasSlotController`,new ac(this,`help-text`,`label`)),_(this,`localize`,new ta(this)),y(this,ku,h(Z,8,this)),h(Z,11,this),y(this,Au,h(Z,12,this,!1)),h(Z,15,this),y(this,ju,h(Z,16,this,``)),h(Z,19,this),_(this,`__numberInput`,Object.assign(document.createElement(`input`),{type:`number`})),_(this,`__dateInput`,Object.assign(document.createElement(`input`),{type:`date`})),y(this,Mu,h(Z,20,this,`text`)),h(Z,23,this),y(this,Nu,h(Z,24,this,``)),h(Z,27,this),y(this,Pu,h(Z,28,this,``)),h(Z,31,this),_(this,`defaultValue`,h(Z,140,this,``)),h(Z,143,this),y(this,Fu,h(Z,32,this,`medium`)),h(Z,35,this),y(this,Iu,h(Z,36,this,!1)),h(Z,39,this),y(this,Lu,h(Z,40,this,!1)),h(Z,43,this),y(this,Ru,h(Z,44,this,``)),h(Z,47,this),y(this,zu,h(Z,48,this,``)),h(Z,51,this),y(this,Bu,h(Z,52,this,!1)),h(Z,55,this),y(this,Vu,h(Z,56,this,!1)),h(Z,59,this),y(this,Hu,h(Z,60,this,``)),h(Z,63,this),y(this,Uu,h(Z,64,this,!1)),h(Z,67,this),y(this,Wu,h(Z,68,this,!1)),h(Z,71,this),y(this,Gu,h(Z,72,this,!1)),h(Z,75,this),y(this,Ku,h(Z,76,this,!1)),h(Z,79,this),y(this,qu,h(Z,80,this,``)),h(Z,83,this),y(this,Ju,h(Z,84,this,!1)),h(Z,87,this),y(this,Yu,h(Z,88,this)),h(Z,91,this),y(this,Xu,h(Z,92,this)),h(Z,95,this),y(this,Zu,h(Z,96,this)),h(Z,99,this),y(this,Qu,h(Z,100,this)),h(Z,103,this),y(this,$u,h(Z,104,this)),h(Z,107,this),y(this,ed,h(Z,108,this)),h(Z,111,this),y(this,td,h(Z,112,this)),h(Z,115,this),y(this,nd,h(Z,116,this,!0)),h(Z,119,this),y(this,rd,h(Z,120,this)),h(Z,123,this),y(this,id,h(Z,124,this)),h(Z,127,this),y(this,ad,h(Z,128,this)),h(Z,131,this),y(this,od,h(Z,132,this,!0)),h(Z,135,this),y(this,sd,h(Z,136,this)),h(Z,139,this)}get valueAsDate(){return this.__dateInput.type=this.type,this.__dateInput.value=this.value,this.input?.valueAsDate||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){return this.__numberInput.value=this.value,this.input?.valueAsNumber||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)),this.input.focus()}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.updateValidity(),this.emit(`kk-input`)}handleKeyDown(e){let t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!t&&setTimeout(()=>{if(!e.defaultPrevented&&!e.isComposing){let e=this._internals.form;typeof e?.requestSubmit==`function`?e.requestSubmit():e?.dispatchEvent(new Event(`submit`,{bubbles:!0,cancelable:!0}))}})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.input.disabled=this.disabled,this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}async handleValueChange(){this._internals.setFormValue(this.value),await this.updateComplete,this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){let e=this.input.validity.valid;this.toggleState(`--empty`,!this.value),this.validade.aplicar(e,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,Nc(this.input),this.input)}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value==`number`||this.value.length>0);return M`
      <div
        part="form-control"
        class=${Eo({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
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
            class=${Eo({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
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
              .value=${Ul(this.value)}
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

            ${i?M`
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
            ${this.passwordToggle&&!this.disabled?M`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?M`
                          <slot name="show-password-icon">
                            <kk-icon name="eye-off" library="system"></kk-icon>
                          </slot>
                        `:M`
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
    `}};Z=p(Ou),ku=new WeakMap,Au=new WeakMap,ju=new WeakMap,Mu=new WeakMap,Nu=new WeakMap,Pu=new WeakMap,Fu=new WeakMap,Iu=new WeakMap,Lu=new WeakMap,Ru=new WeakMap,zu=new WeakMap,Bu=new WeakMap,Vu=new WeakMap,Hu=new WeakMap,Uu=new WeakMap,Wu=new WeakMap,Gu=new WeakMap,Ku=new WeakMap,qu=new WeakMap,Ju=new WeakMap,Yu=new WeakMap,Xu=new WeakMap,Zu=new WeakMap,Qu=new WeakMap,$u=new WeakMap,ed=new WeakMap,td=new WeakMap,nd=new WeakMap,rd=new WeakMap,id=new WeakMap,ad=new WeakMap,od=new WeakMap,sd=new WeakMap,g(Z,4,`input`,Du,Q,ku),g(Z,4,`hasFocus`,Eu,Q,Au),g(Z,4,`title`,Tu,Q,ju),g(Z,4,`type`,wu,Q,Mu),g(Z,4,`name`,Cu,Q,Nu),g(Z,4,`value`,Su,Q,Pu),g(Z,4,`size`,bu,Q,Fu),g(Z,4,`filled`,yu,Q,Iu),g(Z,4,`pill`,vu,Q,Lu),g(Z,4,`label`,_u,Q,Ru),g(Z,4,`helpText`,gu,Q,zu),g(Z,4,`clearable`,hu,Q,Bu),g(Z,4,`disabled`,mu,Q,Vu),g(Z,4,`placeholder`,pu,Q,Hu),g(Z,4,`readonly`,fu,Q,Uu),g(Z,4,`passwordToggle`,du,Q,Wu),g(Z,4,`passwordVisible`,uu,Q,Gu),g(Z,4,`noSpinButtons`,lu,Q,Ku),g(Z,4,`form`,cu,Q,qu),g(Z,4,`required`,su,Q,Ju),g(Z,4,`pattern`,ou,Q,Yu),g(Z,4,`minlength`,au,Q,Xu),g(Z,4,`maxlength`,iu,Q,Zu),g(Z,4,`min`,ru,Q,Qu),g(Z,4,`max`,nu,Q,$u),g(Z,4,`step`,tu,Q,ed),g(Z,4,`autocapitalize`,eu,Q,td),g(Z,4,`autocorrect`,$l,Q,nd),g(Z,4,`autocomplete`,Ql,Q,rd),g(Z,4,`autofocus`,Zl,Q,id),g(Z,4,`enterkeyhint`,Xl,Q,ad),g(Z,4,`spellcheck`,Yl,Q,od),g(Z,4,`inputmode`,Jl,Q,sd),g(Z,1,`handleDisabledChange`,ql,Q),g(Z,1,`handleStepChange`,Kl,Q),g(Z,1,`handleValueChange`,Gl,Q),g(Z,5,`defaultValue`,xu,Q),m(Z,Q),_(Q,`styles`,[Bo,Wl,Hl]),_(Q,`dependencies`,{"kk-icon":W}),_(Q,`formAssociated`,!0),Q.define(`kk-input`);var cd=A`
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
`;(class extends H{static styles=[Bo,cd];static dependencies={"kk-icon":W};localize=new ta(this);render(){return M`
      <div
        part="base"
        class=${Eo({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),Mc.define(`kk-spinner`),i(`./ui`);var ld=document.querySelector(`#app`);function ud(){return{cabecalho:{titulo:`Não encontrado`,voltarPara:`home`},conteudo:w`<p class="intro">Esta tela não existe.</p>`}}function dd(e){let[t,n=``]=e.args,r=Fn(t);switch(e.modulo){case`home`:return{cabecalho:{},conteudo:xr()};case`parceiro`:return{cabecalho:{titulo:`Área do parceiro`,voltarPara:`home`},conteudo:wr($)};case`ajuda`:return{cabecalho:{titulo:`Ajuda do parceiro`,voltarPara:`home`},conteudo:gr($)};case`sobre`:return{cabecalho:{titulo:`Sobre`,voltarPara:`home`},conteudo:Dr()};case`produto`:return r===void 0?ud():{cabecalho:{titulo:r.nome,voltarPara:`home`},conteudo:Tr(r)};case`ver`:{let e=Or[n];return r===void 0||e===void 0?ud():{cabecalho:{titulo:`${e} — ${r.nome}`,voltarPara:`produto/${r.codigo}`,acoes:Pr(r,n)},conteudo:Fr(r,n,$)}}case`ler`:{let e=_r[n];return r===void 0||e===void 0?ud():{cabecalho:{titulo:`${e} — ${r.nome}`,voltarPara:`produto/${r.codigo}`},conteudo:vr(r,n,$)}}default:return ud()}}var fd={modulo:`home`,args:[],query:new URLSearchParams},pd=!1,md=!1;function $(){if(pd)md=!0;else{pd=!0;try{hd()}finally{pd=!1}md&&(md=!1,$())}}function hd(){if(ld===null)return;let{cabecalho:e,conteudo:n}=dd(fd);document.title=e.titulo===void 0?t.displayName:`${e.titulo} — ${t.displayName}`,document.documentElement.dataset.tela=fd.modulo,bt(An(e,n,$),ld),lr(ld)}function gd(){if(ld===null)return;ld.removeAttribute(`aria-busy`),fe($);let e=!0;me(t=>{fd=t,$();let n=t.modulo===`sobre`?document.getElementById(t.args[0]??``):null;n===null?scrollTo({top:0}):n.scrollIntoView(),e||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),e=!1});let t=Pt({onNeedRefresh(){ve({titulo:`Versão nova do Kobi Vendas.`,texto:`O material pode ter mudado.`,acao:`Atualizar`},()=>{t(!0)})}});navigator.storage?.persist?.().catch(()=>!1)}location.hash===``&&x(`home`);try{gd()}catch(e){console.error(`Kobi Vendas: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{Ir as n,Lr as t};