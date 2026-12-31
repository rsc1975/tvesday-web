// El motor de los pases de TVesday, tal cual va en la app. Lo hace herramientas/motor.mjs: no se edita a mano.
var h=(e)=>e,C=(e)=>e.toLocaleUpperCase(document.documentElement.lang);var E={sans:"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",serif:"Georgia, 'Noto Serif', 'Times New Roman', serif","serif-italic":"Georgia, 'Noto Serif', 'Times New Roman', serif",script:"'Snell Roundhand', 'Segoe Script', 'Dancing Script', cursive",typewriter:"'American Typewriter', 'Courier New', 'serif-monospace', monospace"},Te=E.sans,W=0.07,Me=0.15;function N(e,t){return`${e.font==="serif-italic"?"italic ":""}${e.weight} ${Math.round(t)}px ${E[e.font]}`}function S(e,t,o){if(e.measureText(t).width<=o)return[t];let i=t.split(/\s+/),r=null;for(let a=1;a<i.length;a++){let n=i.slice(0,a).join(" "),s=i.slice(a).join(" "),l=e.measureText(n).width,c=e.measureText(s).width;if(l>o||c>o)continue;if(!r||Math.abs(l-c)<Math.abs(e.measureText(r[0]).width-e.measureText(r[1]).width))r=[n,s]}return r??[t]}function T(e,t,o){let i=e;if("letterSpacing"in i)i.letterSpacing=`${(t*o).toFixed(1)}px`}function V(e,t,o,i){let r=e.getContext("2d");if(!r)return;let{width:a,height:n}=e;r.clearRect(0,0,a,n);let s=i.uppercase?C(t):t,l=C(o),c=Math.min(n,a*0.75),u=a*(1-W*2),d=i.size*c;r.font=N(i,d),T(r,i.tracking,d);let m=s?S(r,s,u):[];while(s&&m.some((w)=>r.measureText(w).width>u)&&d>i.size*c*0.5)d*=0.92,r.font=N(i,d),T(r,i.tracking,d),m=S(r,s,u);let p=Math.max(d*0.34,c*0.026),f=d*1.12,g=l?i.rule?d*0.75:d*0.45:0,b=m.length*f+g+(l?p:0),x=i.position==="lower-left"?"left":"center",v=x==="left"?a*W:a/2,y=i.position==="center"?(n-b)/2:n*(1-Me)-b;r.textAlign=x,r.textBaseline="alphabetic";let F=i.color??"#ffffff";r.fillStyle=F,r.shadowColor="rgba(0, 0, 0, 0.55)",r.shadowBlur=Math.max(4,d*0.18),r.shadowOffsetY=Math.max(1,d*0.03),r.font=N(i,d),T(r,i.tracking,d),m.forEach((w,D)=>{r.fillText(w,v,y+D*f+d*0.92)});let k=y+m.length*f;if(l){if(i.rule&&s){let w=Math.max(24,d*1.2),D=k+g*0.42,ye=x==="left"?v:v-w/2;r.shadowBlur=0,r.globalAlpha=0.8,r.fillStyle=F,r.fillRect(ye,D,w,Math.max(1.5,d*0.035)),r.globalAlpha=1,r.shadowBlur=Math.max(3,p*0.3)}k+=g,r.font=`500 ${Math.round(p)}px ${Te}`,T(r,0.16,p),r.fillStyle="rgba(255, 255, 255, 0.88)",r.fillText(l,v,k+p*0.85)}T(r,0,0)}var R=0.22,K=0.07;function Y(e,t,o){if(e.measureText(t).width<=o)return t;let i=t;while(i.length>1&&e.measureText(`${i}…`).width>o)i=i.slice(0,-1);return`${i.trimEnd()}…`}function J(e,t,o,i){let r=e.getContext("2d");if(!r)return;let{width:a,height:n}=e;r.clearRect(0,0,a,n);let s=Math.min(i,a),l=o.position==="lower-left",c=l?a*K:a/2,u=a*(1-K*2),d=o.font==="script",m=s*(d?0.06:0.044),p=s*(t.text?0.025:0.032);r.textAlign=l?"left":"center",r.textBaseline="alphabetic",r.shadowColor="rgba(0, 0, 0, 0.6)",r.shadowBlur=Math.max(3,m*0.22),r.shadowOffsetY=Math.max(1,m*0.03);let f=n-s*0.06;if(t.date)r.font=`500 ${Math.round(p)}px ${E.sans}`,T(r,0.1,p),r.fillStyle="rgba(255, 255, 255, 0.86)",r.fillText(C(t.date),c,f),f-=p*1.75;if(t.text){let g=o.font==="serif-italic"?"italic ":"";r.font=`${g}${Math.min(600,o.weight)} ${Math.round(m)}px ${E[o.font]}`,T(r,0,m),r.fillStyle=o.color??"#ffffff";let b=S(r,t.text,u).map((x)=>Y(r,x,u));for(let x of[...b].reverse())r.fillText(x,c,f),f-=m*1.2}T(r,0,0)}function Q(e,t,o){let i=e.getContext("2d");if(!i)return;let{width:r,height:a}=e;i.clearRect(0,0,r,a),i.textAlign="center",i.textBaseline="middle",i.fillStyle=o.color;let n=o.font==="serif-italic"?"italic ":"",s=r*0.86,l=(v)=>i.font=`${n}400 ${(v*a).toFixed(1)}px ${E[o.font]}`,c=(v,y)=>(l(y),Math.min(1,s/i.measureText(v).width)),{text:u,date:d}=t,m=[],p=`${u} · ${d}`;if(u&&d&&!o.stacked&&c(p,o.size)>0.8)m.push({text:p,size:o.size});else{if(u&&c(u,o.size)>0.72)m.push({text:u,size:o.size});else if(u){let v=o.size*0.68;l(v);let y=S(i,u,s),F=y.length===1&&i.measureText(u).width>s?S(i,u,s*1.4):y;for(let k of F)m.push({text:k,size:v})}if(d)m.push({text:d,size:o.size*(u?o.stacked?0.52:0.64:0.8)})}let f=1.16,g=m.reduce((v,y)=>v+y.size,0)*f,b=Math.min(1,o.room/g);for(let v of m)v.size*=b;let x=o.center-g*b/2;for(let v of m){let y=v.size*Math.max(0.7,c(v.text,v.size));l(y),i.fillText(Y(i,v.text,s),r/2,(x+v.size*f/2)*a),x+=v.size*f}}class O{source;video;url=null;disposed=!1;ready=!1;failed=!1;fresh=!1;silenced=!1;settled;settle;constructor(e,t=we()){this.source=e;this.video=t;this.settled=new Promise((o)=>this.settle=o),t.muted=!0,t.addEventListener("loadeddata",()=>{this.ready=!0,this.fresh=!0,this.settle()}),t.addEventListener("seeked",()=>{this.fresh=!0}),t.addEventListener("error",()=>{this.failed=!0,this.settle()}),this.watchFrames(),e.load().then((o)=>{if(this.disposed)return;this.url=URL.createObjectURL(o),t.src=this.url}).catch(()=>{this.failed=!0,this.settle()})}async seekTo(e){if(!this.ready||this.failed)return;let t=this.video;if(!t.paused)t.pause();let o=Math.min(this.durationS,Math.max(0,e/1000));if(!t.seeking&&Math.abs(t.currentTime-o)<0.001)return;await new Promise((i)=>{let r=0,a=setInterval(()=>{if(++r>=4)n();else t.currentTime=o},4000),n=()=>{clearInterval(a),t.removeEventListener("seeked",n),t.removeEventListener("error",n),i()};t.addEventListener("seeked",n),t.addEventListener("error",n),t.currentTime=o})}update(e,t){if(!this.ready||this.failed)return;let o=this.video,i=this.durationS,r=Math.min(i,Math.max(0,e.atMs/1000)),a=t&&!this.silenced&&e.volume>0.001;if(o.muted=!a,o.volume=Math.min(1,Math.max(0,e.volume)),!e.running||r>=i-0.04){if(!o.paused)o.pause();if(!o.seeking&&Math.abs(o.currentTime-r)>0.08)o.currentTime=r;return}if(o.seeking)return;let n=o.currentTime-r;if(Math.abs(n)>0.4)o.currentTime=r,o.playbackRate=1;else o.playbackRate=Math.abs(n)>0.04?1-Math.max(-0.08,Math.min(0.08,n)):1;if(o.paused)this.play()}hold(){if(!this.video.paused)this.video.pause()}invalidate(){this.fresh=!0}takeFrame(){let e=this.fresh||typeof this.video.requestVideoFrameCallback!=="function"&&!this.video.paused;return this.fresh=!1,e&&this.ready&&!this.failed}dispose(){if(this.disposed=!0,this.ready=!1,this.video.pause(),this.video.removeAttribute("src"),this.video.load(),this.url)URL.revokeObjectURL(this.url);this.url=null,this.video.remove?.()}get durationS(){let e=this.video.duration;return Number.isFinite(e)&&e>0?e:this.source.ms/1000}play(){this.video.play().catch((e)=>{if(e?.name!=="NotAllowedError"||this.disposed||this.video.muted)return;this.silenced=!0,this.video.muted=!0,this.video.play().catch(()=>{return})})}watchFrames(){let e=this.video;if(typeof e.requestVideoFrameCallback!=="function")return;let t=()=>{if(this.disposed)return;this.fresh=!0,e.requestVideoFrameCallback(t)};e.requestVideoFrameCallback(t)}}function we(){let e=document.createElement("video");return e.playsInline=!0,e.preload="auto",e.muted=!0,e}var Z=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * valueNoise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}
`,L={fundido:{id:"fundido",name:"Fundido",easing:"inOut",glsl:`
      return mix(fromColor(p), toColor(p), progress);
    `},negro:{id:"negro",name:"Fundido a negro",easing:"linear",glsl:`
      // A negro en la primera mitad y desde negro en la segunda, con un respiro en medio.
      float salir = smoothstep(0.0, 0.45, progress);
      float entrar = smoothstep(0.55, 1.0, progress);
      vec4 negro = vec4(0.0, 0.0, 0.0, 1.0);
      return mix(mix(fromColor(p), negro, salir), toColor(p), entrar);
    `},empujar:{id:"empujar",name:"Empujar",easing:"inOut",glsl:`
      // La nueva entra por la derecha y se lleva a la de antes por la izquierda.
      vec2 q = p + vec2(progress, 0.0);
      if (q.x < 1.0) return fromColor(q);
      return toColor(q - vec2(1.0, 0.0));
    `},cubrir:{id:"cubrir",name:"Cubrir",easing:"inOut",glsl:`
      // La nueva se desliza por encima; la de antes se queda, se apaga y se mueve
      // menos, como si estuviera más lejos.
      float borde = 1.0 - progress;
      if (p.x >= borde) return toColor(vec2(p.x - borde, p.y));
      vec4 c = fromColor(vec2(p.x + progress * 0.3, p.y));
      c.rgb *= 1.0 - 0.45 * progress;
      // Sombra que arroja la foto que entra.
      c.rgb *= 1.0 - 0.4 * smoothstep(borde - 0.06, borde, p.x) * step(0.001, progress);
      return c;
    `},cortina:{id:"cortina",name:"Cortina",easing:"inOut",glsl:`
      // Barrido en diagonal con el borde difuminado.
      float d = (p.x + (1.0 - p.y) * 0.35) / 1.35;
      float suave = 0.14;
      float umbral = progress * (1.0 + suave);
      float m = smoothstep(umbral - suave, umbral, d);
      return mix(toColor(p), fromColor(p), m);
    `},iris:{id:"iris",name:"Iris",easing:"inOut",glsl:`
      // Un círculo que se abre desde el centro.
      vec2 d = (p - 0.5) * vec2(ratio, 1.0);
      float r = length(d);
      float radioMax = length(vec2(ratio, 1.0)) * 0.5;
      float suave = 0.05;
      float umbral = progress * (radioMax + suave);
      float m = smoothstep(umbral - suave, umbral, r);
      return mix(toColor(p), fromColor(p), m);
    `},zoom:{id:"zoom",name:"Zoom",easing:"inOut",glsl:`
      // La de antes se acerca hasta desaparecer; la nueva llega desde cerca. Unas pocas
      // muestras a lo largo del radio dan la estela del movimiento.
      vec2 c = vec2(0.5);
      float t = progress;
      float estela = sin(t * 3.14159) * 0.06;
      float mezcla = smoothstep(0.3, 0.7, t);
      vec4 acc = vec4(0.0);
      for (int i = 0; i < 6; i++) {
        float k = float(i) / 5.0;
        float sf = 1.0 - 0.45 * t - estela * k;
        float st = 1.0 - 0.2 * (1.0 - t) - estela * k;
        acc += mix(fromColor(c + (p - c) * sf), toColor(c + (p - c) * st), mezcla);
      }
      return acc / 6.0;
    `},pixelar:{id:"pixelar",name:"Píxeles",easing:"linear",glsl:`
      // Se rompe en cuadros cada vez más gordos, cambia de foto y se recompone.
      float cuanto = sin(progress * 3.14159);
      float celdas = mix(220.0, 14.0, cuanto * cuanto);
      vec2 rejilla = vec2(celdas * ratio, celdas);
      vec2 q = cuanto > 0.02 ? (floor(p * rejilla) + 0.5) / rejilla : p;
      return mix(fromColor(q), toColor(q), step(0.5, progress));
    `},disolver:{id:"disolver",name:"Disolver",easing:"linear",glsl:`
      // Se deshace en manchas, con un borde cálido como de película vieja.
      float n = fbm(p * vec2(ratio, 1.0) * 5.0);
      float suave = 0.08;
      float umbral = progress * (1.0 + suave);
      float m = smoothstep(umbral - suave, umbral, n);
      vec4 c = mix(toColor(p), fromColor(p), m);
      float borde = 1.0 - clamp(abs(n - (umbral - suave * 0.5)) / (suave * 0.5), 0.0, 1.0);
      c.rgb = 1.0 - (1.0 - c.rgb) * (1.0 - borde * sin(progress * 3.14159) * vec3(0.9, 0.55, 0.25));
      return c;
    `},persiana:{id:"persiana",name:"Persiana",easing:"inOut",glsl:`
      // Lamas verticales que se abren una detrás de otra.
      float lamas = 9.0;
      float f = fract(p.x * lamas);
      float cual = floor(p.x * lamas) / lamas;
      float local = clamp((progress - cual * 0.45) / 0.55, 0.0, 1.0);
      float umbral = local * 1.04 - 0.02;
      float m = smoothstep(umbral - 0.02, umbral + 0.02, f);
      return mix(toColor(p), fromColor(p), m);
    `},onda:{id:"onda",name:"Onda",easing:"inOut",glsl:`
      // Ondas que salen del centro, como al tirar una piedra al agua.
      vec2 d = (p - 0.5) * vec2(ratio, 1.0);
      float r = length(d);
      float fuerza = sin(progress * 3.14159) * 0.025;
      vec2 dir = d / max(r, 0.0001);
      vec2 q = p + dir * sin(r * 38.0 - progress * 24.0) * fuerza / vec2(ratio, 1.0);
      return mix(fromColor(q), toColor(q), smoothstep(0.3, 0.7, progress));
    `},destello:{id:"destello",name:"Destello",easing:"linear",glsl:`
      // Un golpe de luz cálida que cruza la pantalla y tapa el cambio.
      vec4 c = mix(fromColor(p), toColor(p), smoothstep(0.38, 0.62, progress));
      float golpe = sin(progress * 3.14159);
      vec2 foco = vec2(1.15 - progress * 1.3, 0.35);
      float halo = smoothstep(1.1, 0.0, length((p - foco) * vec2(ratio, 1.0)));
      // Sin pasarse: a tope tapaba la foto entera y parecía un fallo de la pantalla.
      vec3 luz = golpe * (vec3(0.08) + halo * vec3(0.75, 0.52, 0.3));
      c.rgb = 1.0 - (1.0 - c.rgb) * (1.0 - clamp(luz, 0.0, 1.0));
      return c;
    `},caer:{id:"caer",name:"Caer",easing:"linear",glsl:`
      // La nueva cae encima de la otra, como quien va echando fotos sobre la mesa: entra
      // por abajo, grande y torcida, y frena al posarse. La de antes se aparta por debajo.
      float alto = pow(1.0 - progress, 3.0);
      float giro = -alto * 0.5;
      vec2 d = (p - 0.5) * vec2(ratio, 1.0) - vec2(0.2, 1.5) * alto;
      d = vec2(cos(giro) * d.x + sin(giro) * d.y, cos(giro) * d.y - sin(giro) * d.x);
      vec2 q = d / (1.0 + 0.7 * alto) / vec2(ratio, 1.0) + 0.5;
      vec4 c = leaving(p, progress);
      float llega = smoothstep(0.0, 0.04, progress);
      c.rgb *= 1.0 - toShadow(q, alto) * llega;
      vec4 carta = toCard(q);
      return vec4(mix(c.rgb, carta.rgb, carta.a * llega), 1.0);
    `}},ee=Object.keys(L);function U(e,t){let o=Math.min(1,Math.max(0,t));if(e==="linear")return o;return o<0.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2}var _=400,P=900,te=500,Se=400,Ee=1500;function oe(e,t){return Math.max(Ee,e-2*t)}var ie=0.7;function re(e){return e>0?_+P*2+e:0}function ne(e=0){return e>0?_+P+e:0}function Ae({count:e,transitionMs:t,titleMs:o,closingMs:i,clips:r=[]}){let a=0,n=e;for(let l=0;l<e;l++){if(!(r[l]>0))continue;a+=oe(r[l],t),n--}let s=o>0&&!(r[0]>0);return{fixed:e*t+re(o)+ne(i)+a,holds:s?n-1+ie:n}}function ae(e,t){let{fixed:o,holds:i}=Ae(e);if(i<=0||!(t>0))return e.holdMs;let r=o+i*e.holdMs,a=r<=t,n=Math.max(1,Math.floor(a?t/r:r/t)),s=[n,n+1].map((c)=>a?t/c:t*c),l=(c)=>(c-o)/i;return s.map((c)=>({hold:l(c),off:Math.abs(Math.log(c/r))})).filter(({hold:c})=>c>=e.holdMs*0.5).sort((c,u)=>c.off-u.off)[0].hold}function se(e,t){let o=Math.imul(e^2654435769,2246822507)^Math.imul(t+1663821227,3266489909);return o^=o>>>16,o=Math.imul(o,2146121005),o^=o>>>15,o=Math.imul(o,2221713035),o^=o>>>16,o>>>0}function I(e,t){return se(e,t)/4294967296}function le(e,t){let o=Array.from({length:e},(i,r)=>r);for(let i=e-1;i>0;i--){let r=Math.floor(I(t,i)*(i+1));[o[i],o[r]]=[o[r],o[i]]}return o}class q{spec;cycleMs;starts;holds;titleEndMs;closingAt;constructor(e){this.spec=e;let{count:t,holdMs:o,transitionMs:i,titleMs:r}=e;this.titleEndMs=re(r);let a=ne(e.closingMs);this.holds=[],this.starts=[];let n=0;for(let s=0;s<t;s++){let l=this.clipMs(s),c=s===0&&this.titleEndMs>0,u=l>0?(c?this.titleEndMs:0)+oe(l,i):c?this.titleEndMs+o*ie:o,d=s===t-1?u+a:u;this.starts.push(n),this.holds.push(d),n+=d+i}this.starts.push(n),this.cycleMs=n,this.closingAt=a>0&&t>0?this.starts[t-1]+this.holds[t-1]-a:1/0}get count(){return this.spec.count}clipMs(e){let t=this.spec.clips?.[e]??0;return t>0?t:0}clipAt(e,t,o,i=!0){let r=this.clipMs(e);if(r===0)return null;let a=e===0&&this.titleEndMs>0,n=i||a?this.spec.transitionMs:0;return Math.min(r,Math.max(0,o-(t-n+(a?this.titleEndMs:0))))}startOf(e){return this.starts[e]}holdOf(e){return this.holds[e]}transitionFor(e,t){if(e===this.spec.count-1&&this.closingAt<1/0)return"negro";let o=this.spec.transitions;if(o.length===0)return"fundido";let i=t*this.spec.count+e;if(this.spec.transitionOrder==="cycle")return o[(i%o.length+o.length)%o.length];let r=(n)=>se(this.spec.seed,n)%o.length,a=r(i);if(o.length>1&&a===r(i-1))a=(a+1)%o.length;return o[a]}frameAt(e){let{count:t,transitionMs:o}=this.spec;if(t===0||this.cycleMs<=0)return null;let i=Math.floor(e/this.cycleMs),r=e-i*this.cycleMs,a=this.indexAtLocal(r),n=this.starts[a],s=this.holds[a],l=(b)=>this.holds[b]+2*o,c=M((r-(n-o))/l(a)),u=null,d=0,m=null,p=0,f=null,g=0;if(r>=n+s&&o>0){u=(a+1)%t,m=this.transitionFor(a,i),g=(r-n-s)/o,d=U(L[m].easing,g);let b=this.starts[a+1];p=M((r-(b-o))/l(u)),f=this.clipAt(u,b,r)}return{lap:i,current:a,next:u,progress:d,transition:m,motionCurrent:c,motionNext:p,...this.textAt(r,u===null?0:g),caption:u===null?this.captionAt(r,a):0,clipCurrent:this.clipAt(a,n,r,i>0||a>0),clipNext:f}}captionAt(e,t){let o=this.starts[t]+(t===0?this.titleEndMs:0),i=Math.min(this.starts[t]+this.holds[t],this.closingAt);return Math.min(M((e-o)/te),M((i-e)/Se))}nextTime(e){let t=this.frameAt(e);if(!t)return e;let o=t.lap*this.cycleMs;if(t.next===null){let i=this.closingAt<1/0&&t.current===this.spec.count-1&&!t.closing;return o+(i?this.closingAt:this.starts[t.current]+this.holds[t.current])}return o+this.starts[t.current+1]}settled(e){return e+te}nextSlideTime(e){let t=this.frameAt(e);if(!t)return e;return t.lap*this.cycleMs+this.starts[t.current+1]}prevTime(e){let t=this.frameAt(e);if(!t)return e;let o=t.lap*this.cycleMs,i=t.current===0?this.spec.count-1:t.current-1,a=(t.current===0?o-this.cycleMs:o)+this.starts[i];return a<0?a+this.cycleMs:a}clearOfText(e){let t=Math.floor(e/this.cycleMs)*this.cycleMs,o=e-t>=this.closingAt?this.starts[this.spec.count-1]:e-t;return t+Math.max(o,this.titleEndMs)}get endMs(){let e=this.spec.count-1;return e<0?0:Math.max(0,this.starts[e]+this.holds[e]-1)}closingTime(e){if(this.closingAt===1/0)return null;return Math.floor(e/this.cycleMs)*this.cycleMs+this.closingAt}transitionStart(e){let t=this.frameAt(e);if(!t)return e;return t.lap*this.cycleMs+this.starts[t.current]+this.holds[t.current]}indexAtLocal(e){let t=0,o=this.spec.count-1;while(t<o){let i=t+o+1>>1;if(this.starts[i]<=e)t=i;else o=i-1}return t}textAt(e,t){let o=(a)=>M((e-a-_)/P),i=(a)=>U("inOut",M((e-a-_)/(P*1.6)));if(e>=this.closingAt){let a=t>=0.5;return{title:a?0:o(this.closingAt),titleIn:i(this.closingAt),closing:!0,blackout:a?0:M(t/0.45)}}if(this.titleEndMs===0)return{title:0,titleIn:0,closing:!1,blackout:0};let r=M((this.titleEndMs-e)/P);return{title:Math.min(o(0),r),titleIn:i(0),closing:!1,blackout:0}}}function M(e){return e<0?0:e>1?1:e}function ce(e,t,o){let[i,r]=e.zoom,a=I(t,0)<0.5,n=o%2===0!==a,s=I(t,o*7+2)*Math.PI*2,l=Math.cos(s)*e.pan,c=Math.sin(s)*e.pan;return{zoomFrom:n?i:r,zoomTo:n?r:i,panFrom:[-l,-c],panTo:[l,c],tilt:(o%2===0?1:-1)*(0.35+0.65*I(t,o*7+5))}}function ue(e){return e*e*(3-2*e)}function de(e,t){return e.zoomFrom+(e.zoomTo-e.zoomFrom)*ue(Math.min(1,Math.max(0,t)))}function G(e,t,o,i,r){let a=e/t,n=t/e,s=o==="cover"?Math.min(1,a):Math.max(1,a),l=o==="cover"?Math.min(1,n):Math.max(1,n),c=0.5,u=0.5;if(i){let d=ue(Math.min(1,Math.max(0,r))),m=de(i,r);s/=m,l/=m;let p=Math.max(0,1-s)/2,f=Math.max(0,1-l)/2,g=i.panFrom[0]+(i.panTo[0]-i.panFrom[0])*d,b=i.panFrom[1]+(i.panTo[1]-i.panFrom[1])*d;c+=g*p,u+=b*f}return[s,l,c-s/2,u-l/2]}function X(e,t,o,i,r,a){let n=Math.min(1,e),[s,l,c]=i.border.map((x)=>x*n),[u,d]=i.windowRatio,m=o==="cover"?Math.min(d,Math.max(u,t)):t,p=i.size-l-c,f=(e*i.size-s*2)/m,g=Math.max(0.01,Math.min(p,f)/2),b=(r?.tilt??0)*i.tilt*Math.PI/180;return{box:[0,(l-c)/2,g*m,g],pose:[Math.cos(b),Math.sin(b),r?de(r,a):1],border:[s,l,c]}}function z(e,t,o,i,r,a){let n=ke(t,o);if(!e.mount)return{xf:G(t,o,i,r,a),backdropXf:n,card:null};let s=X(t,o,i,e.mount,r,a);return{xf:G(s.box[2]/s.box[3],o,"cover",null,0),backdropXf:n,card:s}}function ke(e,t){return G(e,t,"cover",null,0)}var me={nieve:{id:"nieve",get name(){return h("Nieve")},glsl:`
      vec2 q = plano(p);
      float nieve = 0.0;
      for (int i = 0; i < 5; i++) {
        float k = float(i);
        // De cerca (pocos, grandes, desenfocados y rápidos) a lejos (muchos y pequeños).
        float escala = 2.4 + k * 2.7;
        vec2 g = q * escala + vec2(k * 7.3, 0.0);
        float columna = floor(g.x);
        float suya = hash12(vec2(columna, k * 13.7));
        g.y -= uTime * (0.75 - k * 0.04) * (0.75 + 0.5 * suya) - suya * 31.0;
        vec2 celda = vec2(columna, floor(g.y));
        float a = hash12(celda + k * 17.0);
        float b = hash12(celda + k * 17.0 + 91.7);
        vec2 centro = vec2(0.3 + 0.4 * a, 0.25 + 0.5 * b);
        centro.x += sin(uTime * (0.6 + a) + b * 6.283) * 0.14;
        // Casi todos pequeños y alguno grande: si todos miden igual, parecen lunares.
        float radio = 0.035 + 0.085 * b * b * b + 0.02 * a;
        float copo = 1.0 - smoothstep(radio * 0.15, radio, length(fract(g) - centro));
        float hay = smoothstep(a - 0.12, a, uAmbient);
        nieve += copo * hay * (k < 0.5 ? 0.6 : 0.95 - 0.1 * k);
      }
      return mix(c, vec3(0.97, 0.985, 1.0), clamp(nieve, 0.0, 0.95));
    `},confeti:{id:"confeti",get name(){return h("Confeti")},glsl:`
      vec2 q = plano(p);
      float px = 1.0 / min(uResolution.x, uResolution.y);
      for (int i = 0; i < 4; i++) {
        float k = 3.0 - float(i);
        float escala = 3.6 + k * 1.9;
        vec2 g = q * escala + vec2(k * 5.1, 0.0);
        float columna = floor(g.x);
        float suya = hash12(vec2(columna, k * 9.1));
        g.y -= uTime * (0.95 - k * 0.08) * (0.7 + 0.6 * suya) - suya * 23.0;
        vec2 celda = vec2(columna, floor(g.y));
        float a = hash12(celda + k * 19.0);
        float b = hash12(celda + k * 19.0 + 47.3);
        vec2 centro = vec2(0.3 + 0.4 * b, 0.3 + 0.4 * a);
        centro.x += sin(uTime * (0.9 + b) + a * 6.283) * 0.12;
        vec2 d = fract(g) - centro;
        // Gira sobre sí mismo y, a la vez, da la vuelta como un papel: se estrecha.
        float giro = a * 6.283 + uTime * (b - 0.5) * 3.0;
        float s = sin(giro);
        float co = cos(giro);
        d = vec2(co * d.x + s * d.y, co * d.y - s * d.x);
        float vuelta = cos(uTime * (2.0 + 2.5 * a) + b * 6.283);
        vec2 medio = vec2(0.1, 0.06 * max(abs(vuelta), 0.12));
        float suave = px * escala * (k < 0.5 ? 3.0 : 1.0);
        vec2 f = 1.0 - smoothstep(vec2(-suave), vec2(suave), abs(d) - medio);
        float hay = smoothstep(a - 0.12, a, uAmbient);
        float h = fract(b * 7.31 + a * 3.7) * 5.0;
        vec3 color = vec3(0.96, 0.27, 0.4);
        color = mix(color, vec3(1.0, 0.79, 0.2), step(1.0, h));
        color = mix(color, vec3(0.16, 0.77, 0.7), step(2.0, h));
        color = mix(color, vec3(0.27, 0.52, 0.96), step(3.0, h));
        color = mix(color, vec3(0.68, 0.38, 0.92), step(4.0, h));
        // Una cara recibe la luz y la otra no.
        color *= 0.98 + 0.14 * vuelta;
        c = mix(c, color, f.x * f.y * hay * 0.94);
      }
      return c;
    `},luces:{id:"luces",get name(){return h("Luces suaves")},glsl:`
      // Círculos de luz desenfocados que suben despacio, como las guirnaldas del fondo de
      // una foto. En el centro se apagan: ahí suelen estar las caras.
      vec2 q = plano(p);
      vec3 luz = vec3(0.0);
      for (int i = 0; i < 3; i++) {
        float k = float(i);
        vec2 g = q * (1.9 + k * 0.95) + vec2(k * 3.7 + 0.4, 0.0);
        float columna = floor(g.x);
        float suya = hash12(vec2(columna, k * 11.3 + 2.0));
        g.y += uTime * (0.035 + 0.03 * suya) + suya * 17.0;
        vec2 celda = vec2(columna, floor(g.y));
        float a = hash12(celda + k * 23.0);
        float b = hash12(celda + k * 23.0 + 61.9);
        float r = 0.12 + 0.17 * a;
        // Todo lo lejos del centro de su celda que se puede sin que la celda lo corte.
        vec2 centro = 0.5 + (vec2(b, fract(a * 7.3)) - 0.5) * (0.9 - 2.0 * r);
        centro.x += sin(uTime * 0.25 + b * 6.283) * 0.04;
        float d = length(fract(g) - centro);
        float disco = 1.0 - smoothstep(r * 0.82, r, d);
        // El borde algo más vivo que el centro es lo que lo hace parecer de objetivo.
        float brillo = disco * (0.6 + 0.4 * smoothstep(r * 0.45, r * 0.95, d));
        float latido = 0.6 + 0.4 * sin(uTime * (0.5 + 0.6 * b) + a * 6.283);
        float hay = smoothstep(b - 0.2, b, uAmbient * 0.8);
        vec3 color = mix(vec3(1.0, 0.78, 0.45), vec3(1.0, 0.72, 0.74), step(0.55, suya));
        color = mix(color, vec3(1.0, 0.95, 0.86), step(0.65, fract(b * 5.1)));
        luz += color * brillo * latido * hay;
      }
      float lados = smoothstep(0.12, 0.46, abs(p.x - 0.5));
      float arriba = smoothstep(0.2, 0.5, abs(p.y - 0.5));
      luz *= 0.08 + 0.5 * max(lados, arriba * 0.75);
      return 1.0 - (1.0 - c) * (1.0 - clamp(luz, 0.0, 1.0));
    `},pelicula:{id:"pelicula",get name(){return h("Película")},shake:`
      // El fotograma nunca cae dos veces en el mismo sitio.
      float cuadro = floor(uTime * 14.0);
      vec2 salto = vec2(hash12(vec2(cuadro, 2.3)), hash12(vec2(cuadro, 6.1))) - 0.5;
      return p + salto * vec2(0.0014, 0.0034) * uAmbient;
    `,glsl:`
      vec2 q = plano(p);
      vec2 ancho = plano(vec2(1.0));
      float cuadro = floor(uTime * 14.0);

      // Negros lavados y la lámpara del proyector, que no alumbra siempre igual.
      c = c * 0.92 + vec3(0.055, 0.036, 0.03);
      c *= 1.0 + (hash12(vec2(cuadro, 1.7)) - 0.5) * 0.09 * uAmbient;

      // Fugas de luz: entran por un lado, se hinchan y se van. Cada lado, a su ritmo.
      float izq = pow(0.5 + 0.5 * sin(uTime * 0.62 + 0.2), 2.0);
      float der = pow(0.5 + 0.5 * sin(uTime * 0.43 + 3.6), 2.0);
      vec2 fi = vec2(-0.08, (0.35 + 0.25 * sin(uTime * 0.21)) * ancho.y);
      vec2 fd = vec2(ancho.x + 0.1, (0.6 + 0.25 * sin(uTime * 0.17 + 2.0)) * ancho.y);
      float mi = 1.0 - smoothstep(0.0, 0.62, length((q - fi) * vec2(1.0, 0.62)));
      float md = 1.0 - smoothstep(0.0, 0.7, length((q - fd) * vec2(1.0, 0.55)));
      vec3 luz = mi * izq * vec3(1.0, 0.42, 0.12) + md * der * vec3(1.0, 0.28, 0.16);
      luz += (mi * mi * izq + md * md * der) * vec3(0.25, 0.4, 0.2);
      c = 1.0 - (1.0 - c) * (1.0 - clamp(luz * uAmbient * 1.1, 0.0, 1.0));

      // Motas: pocas y distintas en cada fotograma, unas oscuras y otras claras.
      vec2 g = q * 5.0;
      vec2 celda = floor(g) + cuadro * vec2(3.17, 7.61);
      float a = hash12(celda);
      float b = hash12(celda + 53.1);
      vec2 d = fract(g) - vec2(0.2 + 0.6 * b, 0.2 + 0.6 * fract(b * 17.0));
      d += (valueNoise(g * 9.0 + b * 40.0) - 0.5) * 0.03;
      float mota = 1.0 - smoothstep(0.008, 0.02 + 0.022 * b, length(d));
      mota *= step(a, 0.05 * uAmbient);
      c = mix(c, vec3(step(0.45, b) * 0.9), mota * 0.75);

      // Una raya vertical que aparece a ratos y tiembla un poco.
      float tramo = floor(uTime * 0.6);
      float rx = (0.12 + 0.76 * hash12(vec2(tramo, 4.4))) * ancho.x + (hash12(vec2(cuadro, 9.0)) - 0.5) * 0.004;
      float raya = 1.0 - smoothstep(0.0006, 0.002, abs(q.x - rx));
      raya *= step(0.55, hash12(vec2(tramo, 7.7))) * (0.5 + 0.5 * valueNoise(vec2(q.y * 14.0, cuadro)));
      c = mix(c, vec3(0.95, 0.9, 0.8), raya * 0.3 * uAmbient);

      // La ventanilla del proyector: esquinas redondas y borde negro algo borroso.
      float ventanilla = recto(q - ancho * 0.5, ancho * 0.5 - 0.075) - 0.055;
      return c * (1.0 - smoothstep(-0.004, 0.006, ventanilla));
    `}};var he={polaroid:{id:"polaroid",get name(){return h("Instantánea")},glsl:`
vec3 escenario(vec2 d) {
  // Una mesa de tablas oscuras, para que el papel blanco destaque.
  float tabla = d.y * 3.4 + 20.5;
  float cual = floor(tabla);
  float f = fract(tabla);
  float tono = hash12(vec2(cual, 3.0));
  vec2 v = vec2(d.x * 1.3 + tono * 37.0, d.y * 21.0);
  float veta = valueNoise(v) * 0.55 + valueNoise(v * vec2(2.3, 3.7)) * 0.3 + valueNoise(v * vec2(5.0, 11.0)) * 0.15;
  vec3 c = mix(vec3(0.15, 0.09, 0.06), vec3(0.34, 0.22, 0.14), veta * 0.8 + tono * 0.2);
  float junta = min(f, 1.0 - f);
  c *= 0.45 + 0.55 * smoothstep(0.0, 0.022, junta);
  // La luz cae desde arriba a la izquierda.
  return c * (1.12 - 0.55 * smoothstep(0.1, 1.15, length(d - vec2(-0.2, -0.2))));
}
vec3 borde(vec2 d, vec2 centro, vec2 hoja, float ventana, float fuera) {
  vec3 papel = vec3(0.955, 0.945, 0.915);
  papel *= 1.0 - 0.02 * valueNoise(d * 260.0);
  papel *= 1.0 - 0.05 * smoothstep(-hoja.y, hoja.y, d.y - centro.y);
  // El escalón entre el papel y la imagen.
  papel *= 1.0 - 0.16 * (1.0 - smoothstep(0.0, 0.005, ventana));
  return papel;
}
`},galeria:{id:"galeria",get name(){return h("Galería")},glsl:`
vec3 escenario(vec2 d) {
  // Pared clara con un foco encima de cada cuadro. El foco se apaga antes de los lados
  // para que, al pasar de un cuadro a otro, las dos paredes empalmen sin costura.
  float medio = ratio * 0.5;
  float foco = 1.0 - smoothstep(0.1, 1.0, length(vec2(d.x / (medio * 0.92), (d.y + 0.16) * 1.25)));
  foco *= 1.0 - smoothstep(0.6, 0.9, abs(d.x) / medio);
  vec3 c = mix(vec3(0.63, 0.615, 0.585), vec3(0.93, 0.905, 0.855), foco);
  return c * (0.985 + 0.03 * valueNoise(d * 210.0));
}
vec3 borde(vec2 d, vec2 centro, vec2 hoja, float ventana, float fuera) {
  float grosor = 0.018 * min(1.0, ratio);
  vec2 e = d - centro;
  // El marco: madera casi negra, con más luz en el canto de arriba que en el de abajo.
  vec2 lado = hoja - abs(e);
  float arriba = step(lado.y, lado.x) * step(e.y, 0.0);
  float abajo = step(lado.y, lado.x) * step(0.0, e.y);
  float perfil = clamp(-fuera / grosor, 0.0, 1.0);
  vec3 madera = vec3(0.085, 0.07, 0.06) * (1.0 + 0.9 * arriba - 0.35 * abajo);
  madera += vec3(0.09, 0.075, 0.06) * smoothstep(0.65, 0.95, perfil);
  // El paspartú, con la sombra que le echa el marco y el corte a bisel junto a la foto.
  vec3 carton = vec3(0.95, 0.94, 0.915);
  float dentro = -fuera - grosor;
  carton *= 1.0 - 0.24 * (1.0 - smoothstep(0.0, 0.012 + 0.014 * arriba, dentro));
  float bisel = 1.0 - smoothstep(0.0024, 0.0036, ventana);
  carton = mix(carton, vec3(0.97, 0.96, 0.94) * (0.9 - 0.14 * arriba + 0.12 * abajo), bisel);
  return mix(madera, carton, smoothstep(-0.0008, 0.0008, dentro));
}
`}};var Ce=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  // Origen arriba a la izquierda, como en las imágenes.
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Le=`
vec4 slide(sampler2D img, sampler2D bg, vec4 xf, vec4 bgXf, vec2 p) {
  vec2 q = p * xf.xy + xf.zw;
  vec3 fondo = texture2D(bg, clamp(p * bgXf.xy + bgXf.zw, 0.0, 1.0)).rgb * (1.0 - uBackdropDim);
  // Borde de la foto suavizado a un píxel de pantalla, para que no tenga dientes.
  vec2 px = xf.xy / uResolution;
  vec2 dentro = smoothstep(vec2(0.0), px, q) * smoothstep(vec2(0.0), px, 1.0 - q);
  vec3 foto = texture2D(img, clamp(q, 0.0, 1.0)).rgb;
  return vec4(mix(fondo, foto, dentro.x * dentro.y), 1.0);
}
vec4 fromColor(vec2 p) { return slide(uFrom, uFromBg, uFromXf, uFromBgXf, p); }
vec4 toColor(vec2 p) { return slide(uTo, uToBg, uToXf, uToBgXf, p); }

float pantalla(vec2 p) { return recto((p - 0.5) * vec2(ratio, 1.0), vec2(ratio, 1.0) * 0.5); }
vec4 toCard(vec2 p) {
  return vec4(toColor(p).rgb, 1.0 - smoothstep(0.0, 1.0 / uResolution.y, pantalla(p)));
}
float toShadow(vec2 p, float alto) { return sombra(pantalla(p), alto); }
vec4 leaving(vec2 p, float t) { return fromColor(p); }
`;function Pe(e){return`
uniform vec4 uFromBox;
uniform vec3 uFromPose;
uniform vec4 uToBox;
uniform vec3 uToPose;
uniform vec3 uBorder;
uniform sampler2D uFromCaption;
uniform sampler2D uToCaption;

${he[e].glsl}

// De la pantalla al plano de la mesa o la pared, que es donde se miden las cosas.
vec2 alPlano(vec2 p, vec3 pose) { return (p - 0.5) * vec2(ratio, 1.0) / pose.z; }
vec2 girar(vec2 d, vec3 pose) { return vec2(pose.x * d.x + pose.y * d.y, pose.x * d.y - pose.y * d.x); }
vec2 medidaHoja(vec4 box) { return box.zw + vec2(uBorder.x, (uBorder.y + uBorder.z) * 0.5); }
vec2 centroHoja() { return vec2(0.0, (uBorder.z - uBorder.y) * 0.5); }

vec4 pieza(sampler2D img, sampler2D pie, vec4 xf, vec4 box, vec3 pose, vec2 p) {
  vec2 d = girar(alPlano(p, pose), pose) - box.xy;
  float px = 0.75 / (uResolution.y * pose.z);
  vec2 hoja = medidaHoja(box);
  vec2 centro = centroHoja();
  float fuera = recto(d - centro, hoja);
  float ventana = recto(d, box.zw);
  vec2 w = d / (2.0 * box.zw) + 0.5;
  vec3 foto = texture2D(img, clamp(w * xf.xy + xf.zw, 0.0, 1.0)).rgb;
  vec3 papel = borde(d, centro, hoja, ventana, fuera);
  // El pie va escrito en el borde de abajo, de la foto al canto de la pieza.
  vec2 e = vec2(d.x / (2.0 * hoja.x) + 0.5, (d.y - box.w) / uBorder.z);
  vec4 tinta = texture2D(pie, clamp(e, 0.0, 1.0));
  papel = mix(papel, tinta.rgb, tinta.a * step(0.0, e.y) * step(e.y, 1.0));
  vec3 c = mix(foto, papel, smoothstep(-px, px, ventana));
  return vec4(c, 1.0 - smoothstep(-px, px, fuera));
}
float sombraPieza(vec4 box, vec3 pose, vec2 p, float alto) {
  // La sombra cae hacia abajo en la pantalla, esté la pieza girada como esté.
  vec2 d = girar(alPlano(p, pose) - vec2(0.004, 0.012 + 0.05 * alto), pose) - box.xy;
  return sombra(recto(d - centroHoja(), medidaHoja(box)), alto);
}
vec4 slide(sampler2D img, sampler2D pie, vec4 xf, vec4 box, vec3 pose, vec2 p) {
  vec3 fondo = escenario(alPlano(p, pose)) * (1.0 - sombraPieza(box, pose, p, 0.0));
  vec4 c = pieza(img, pie, xf, box, pose, p);
  return vec4(mix(fondo, c.rgb, c.a), 1.0);
}
vec4 fromColor(vec2 p) { return slide(uFrom, uFromCaption, uFromXf, uFromBox, uFromPose, p); }
vec4 toColor(vec2 p) { return slide(uTo, uToCaption, uToXf, uToBox, uToPose, p); }
vec4 toCard(vec2 p) { return pieza(uTo, uToCaption, uToXf, uToBox, uToPose, p); }
float toShadow(vec2 p, float alto) { return sombraPieza(uToBox, uToPose, p, alto); }
vec4 leaving(vec2 p, float t) {
  // Sale por la izquierda girando un poco, y cada vez más deprisa.
  float k = smoothstep(0.08, 1.0, t);
  k *= k;
  vec2 d = (p - 0.5) * vec2(ratio, 1.0) + vec2(1.25 * ratio, -0.12) * k;
  float g = 0.45 * k;
  d = vec2(cos(g) * d.x - sin(g) * d.y, cos(g) * d.y + sin(g) * d.x);
  vec2 q = d / vec2(ratio, 1.0) + 0.5;
  vec3 c = mix(escenario(alPlano(p, uFromPose)), escenario(alPlano(p, uToPose)), t);
  c *= 1.0 - sombraPieza(uFromBox, uFromPose, q, 0.0);
  vec4 carta = pieza(uFrom, uFromCaption, uFromXf, uFromBox, uFromPose, q);
  return vec4(mix(c, carta.rgb, carta.a), 1.0);
}
`}var Ie=`
  float pieY = 1.0 - uBars - uCaptionBand;
  col *= 1.0 - 0.5 * uCaptionAlpha * smoothstep(pieY, 1.0 - uBars, p.y);
  vec2 pieP = vec2(p.x, (p.y - pieY) / uCaptionBand);
  vec4 pie = texture2D(uFromCaption, clamp(pieP, 0.0, 1.0));
  col = mix(col, pie.rgb, pie.a * uCaptionAlpha * step(0.0, pieP.y) * step(pieP.y, 1.0));
`;function Fe(e,t,o){let i=o?me[o]:null;return`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform sampler2D uFrom;
uniform sampler2D uFromBg;
uniform sampler2D uTo;
uniform sampler2D uToBg;
uniform vec4 uFromXf;
uniform vec4 uFromBgXf;
uniform vec4 uToXf;
uniform vec4 uToBgXf;
uniform float progress;
uniform float ratio;
uniform vec2 uResolution;
uniform vec4 uGrade;
uniform float uVignette;
uniform float uGrain;
uniform float uBars;
uniform float uBackdropDim;
uniform float uTime;
uniform float uAmbient;
uniform sampler2D uTitle;
uniform float uTitleAlpha;
uniform vec2 uTitleShift;
uniform float uTitleDim;
uniform float uFade;

${Z}

// Distancia de un punto al borde de un rectángulo de medio tamaño h: negativa por dentro.
float recto(vec2 d, vec2 h) {
  vec2 q = abs(d) - h;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
// Sombra de algo a esa distancia del borde y a esa altura: cuanto más alto, más difusa.
float sombra(float d, float alto) {
  float suave = 0.022 + 0.1 * alto;
  return (0.55 - 0.2 * alto) * (1.0 - smoothstep(-suave, suave, d));
}
// La pantalla con los dos ejes a la misma escala y el lado corto valiendo 1.
vec2 plano(vec2 p) { return p * vec2(ratio, 1.0) / min(ratio, 1.0); }

${t?Pe(t):`uniform sampler2D uFromCaption;
uniform float uCaptionAlpha;
uniform float uCaptionBand;
${Le}`}

${i?`vec3 ambiente(vec3 c, vec2 p) {${i.glsl}}`:""}
${i?.shake?`vec2 temblor(vec2 p) {${i.shake}}`:""}

vec4 transition(vec2 p) {
${e}
}

vec3 grade(vec3 c) {
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, uGrade.x);
  vec3 sepia = vec3(l * 1.07 + 0.03, l * 0.89 + 0.02, l * 0.7);
  c = mix(c, sepia, uGrade.y);
  c += uGrade.z * vec3(0.06, 0.015, -0.05);
  c = (c - 0.5) * uGrade.w + 0.5;
  return clamp(c, 0.0, 1.0);
}

void main() {
  vec2 p = vUv;
  vec3 col = grade(transition(${i?.shake?"temblor(p)":"p"}).rgb);
  ${i?"col = ambiente(col, p);":""}

  vec2 d = (p - 0.5) * vec2(1.0, 0.9);
  col *= 1.0 - uVignette * smoothstep(0.2, 0.75, length(d));

  col += (hash12(p * uResolution + fract(uTime * 7.31) * 911.0) - 0.5) * uGrain;

  float banda = step(p.y, uBars) + step(1.0 - uBars, p.y);
  col *= 1.0 - clamp(banda, 0.0, 1.0);
  ${t?"":Ie}

  col *= 1.0 - uTitleDim * uTitleAlpha;
  vec4 t = texture2D(uTitle, clamp(p - uTitleShift, 0.0, 1.0));
  col = mix(col, t.rgb, t.a * uTitleAlpha);

  col *= 1.0 - uFade;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`}var Re="return fromColor(p);",_e=["uFrom","uFromBg","uTo","uToBg","uFromXf","uFromBgXf","uToXf","uToBgXf","progress","ratio","uResolution","uGrade","uVignette","uGrain","uBars","uBackdropDim","uTime","uTitle","uTitleAlpha","uTitleShift","uTitleDim","uFade","uAmbient","uFromBox","uFromPose","uToBox","uToPose","uBorder","uFromCaption","uToCaption","uCaptionAlpha","uCaptionBand"];class A{canvas;keep;gl;isWebGL2=!1;programs=new Map;slides=new Map;captions=new Map;quad=null;titleTex=null;emptyTex=null;lost=!1;onLost=(e)=>{e.preventDefault(),this.lost=!0};onRestored=()=>{this.programs.clear(),this.slides.clear(),this.captions.clear(),this.init(),this.lost=!1,this.restoredCallback?.()};restoredCallback=null;constructor(e,t=!1){this.canvas=e;this.keep=t;e.addEventListener("webglcontextlost",this.onLost),e.addEventListener("webglcontextrestored",this.onRestored),this.init()}static isSupported(){try{let e=document.createElement("canvas");return!!(e.getContext("webgl2")??e.getContext("webgl"))}catch{return!1}}init(){let e={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:this.keep},t=this.canvas.getContext("webgl2",e),o=t??this.canvas.getContext("webgl",e);if(!o)throw Error("Este dispositivo no tiene WebGL");this.gl=o,this.isWebGL2=!!t,this.quad=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),this.emptyTex=this.createTexture(),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),this.titleTex=null}resize(e,t){if(this.canvas.width!==e)this.canvas.width=e;if(this.canvas.height!==t)this.canvas.height=t}get width(){return this.canvas.width}get height(){return this.canvas.height}hasSlide(e){return this.slides.has(e)}setSlide(e,t){if(this.lost)return;let o=this.gl;this.dropSlide(e);let i=this.createTexture();if(o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,t),this.isWebGL2)o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR);let r=this.createTexture();o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,ze(t)),this.slides.set(e,{photo:i,backdrop:r,moving:!1})}setFrame(e,t){let o=this.slides.get(e);if(this.lost||!o)return;let i=this.gl;if(i.bindTexture(i.TEXTURE_2D,o.photo),!o.moving)o.moving=!0,i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR);i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t)}setCaption(e,t){if(this.lost)return;let o=this.gl,i=this.captions.get(e);if(i)o.deleteTexture(i);if(this.captions.delete(e),!t)return;let r=this.createTexture();o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,t),this.captions.set(e,r)}dropSlide(e){let t=this.slides.get(e);if(!t)return;this.gl.deleteTexture(t.photo),this.gl.deleteTexture(t.backdrop),this.slides.delete(e),this.setCaption(e,null)}slideKeys(){return[...this.slides.keys()]}setTitle(e){if(this.lost)return;let t=this.gl;if(this.titleTex)t.deleteTexture(this.titleTex);if(this.titleTex=null,!e)return;this.titleTex=this.createTexture(),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e)}draw(e){if(this.lost)return!1;let t=this.slides.get(e.from.key);if(!t)return!1;let o=e.to?this.slides.get(e.to.key)??null:null,i=o&&e.transition?e.transition:null,r=this.gl,a=this.program(i,e.look);r.viewport(0,0,this.canvas.width,this.canvas.height),r.useProgram(a.program);let n=(f)=>a.uniforms.get(f)??null,s=(f,g,b)=>{r.activeTexture(r.TEXTURE0+f),r.bindTexture(r.TEXTURE_2D,b),r.uniform1i(n(g),f)},l=o??t,c=e.to&&o?e.to:e.from;s(0,"uFrom",t.photo),s(1,"uFromBg",t.backdrop),s(2,"uTo",l.photo),s(3,"uToBg",l.backdrop),s(4,"uTitle",this.titleTex??this.emptyTex);let u=this.captions.get(e.from.key);if(s(5,"uFromCaption",u??this.emptyTex),s(6,"uToCaption",this.captions.get(c.key)??this.emptyTex),r.uniform1f(n("uCaptionAlpha"),u?e.caption:0),r.uniform1f(n("uCaptionBand"),R),r.uniform4fv(n("uFromXf"),e.from.xf),r.uniform4fv(n("uFromBgXf"),e.from.backdropXf),r.uniform4fv(n("uToXf"),c.xf),r.uniform4fv(n("uToBgXf"),c.backdropXf),e.from.card&&c.card)r.uniform4fv(n("uFromBox"),e.from.card.box),r.uniform3fv(n("uFromPose"),e.from.card.pose),r.uniform4fv(n("uToBox"),c.card.box),r.uniform3fv(n("uToPose"),c.card.pose),r.uniform3fv(n("uBorder"),e.from.card.border);r.uniform1f(n("progress"),i?e.progress:0),r.uniform1f(n("ratio"),this.canvas.width/Math.max(1,this.canvas.height)),r.uniform2f(n("uResolution"),this.canvas.width,this.canvas.height);let d=e.look.grade;r.uniform4f(n("uGrade"),d.saturation,d.sepia,d.warmth,d.contrast),r.uniform1f(n("uVignette"),e.look.vignette),r.uniform1f(n("uGrain"),e.look.grain),r.uniform1f(n("uBars"),e.look.bars),r.uniform1f(n("uBackdropDim"),e.look.backdropDim),r.uniform1f(n("uTime"),e.time),r.uniform1f(n("uAmbient"),e.ambient);let m=this.titleTex?e.title:null;r.uniform1f(n("uTitleAlpha"),m?.alpha??0),r.uniform2f(n("uTitleShift"),m?.shift[0]??0,m?.shift[1]??0),r.uniform1f(n("uTitleDim"),m?.dim??0),r.uniform1f(n("uFade"),e.fade),r.bindBuffer(r.ARRAY_BUFFER,this.quad);let p=r.getAttribLocation(a.program,"aPos");return r.enableVertexAttribArray(p),r.vertexAttribPointer(p,2,r.FLOAT,!1,0,0),r.drawArrays(r.TRIANGLE_STRIP,0,4),!0}clear(){if(this.lost)return;let e=this.gl;e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT)}warmUp(e,t){if(this.lost)return;this.program(null,t);for(let o of e)this.program(o,t)}dispose(){if(this.canvas.removeEventListener("webglcontextlost",this.onLost),this.canvas.removeEventListener("webglcontextrestored",this.onRestored),this.lost)return;let e=this.gl;for(let t of[...this.slides.keys()])this.dropSlide(t);for(let t of this.programs.values())e.deleteProgram(t.program);if(this.programs.clear(),this.titleTex)e.deleteTexture(this.titleTex);if(this.emptyTex)e.deleteTexture(this.emptyTex);if(this.quad)e.deleteBuffer(this.quad);e.getExtension("WEBGL_lose_context")?.loseContext()}program(e,t){let o=t.mount?.id??null,i=t.ambient?.id??null,r=[e??"sola",o,i].filter(Boolean).join("+"),a=this.programs.get(r);if(a)return a;let n=this.gl,s=e?L[e].glsl:Re,l=this.compile(n.VERTEX_SHADER,Ce),c=this.compile(n.FRAGMENT_SHADER,Fe(s,o,i)),u=n.createProgram();if(!u)throw Error("No se pudo crear el programa de WebGL");if(n.attachShader(u,l),n.attachShader(u,c),n.linkProgram(u),n.deleteShader(l),n.deleteShader(c),!n.getProgramParameter(u,n.LINK_STATUS)){let p=n.getProgramInfoLog(u);throw n.deleteProgram(u),Error(`Transición «${r}»: ${p}`)}let d=new Map;for(let p of _e)d.set(p,n.getUniformLocation(u,p));let m={program:u,uniforms:d};return this.programs.set(r,m),m}compile(e,t){let o=this.gl,i=o.createShader(e);if(!i)throw Error("No se pudo crear el shader");if(o.shaderSource(i,t),o.compileShader(i),!o.getShaderParameter(i,o.COMPILE_STATUS)){let r=o.getShaderInfoLog(i);throw o.deleteShader(i),Error(`Shader: ${r}`)}return i}createTexture(){let e=this.gl,t=e.createTexture();if(!t)throw Error("No se pudo crear la textura");return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),t}}function ze(e){let t=e.width/Math.max(1,e.height),o=document.createElement("canvas");o.width=t>=1?24:Math.max(4,Math.round(24*t)),o.height=t>=1?Math.max(4,Math.round(24/t)):24;let i=o.getContext("2d"),r=document.createElement("canvas");r.width=o.width*4,r.height=o.height*4;let a=r.getContext("2d");if(!i||!a)return r;i.imageSmoothingQuality="high",i.drawImage(e,0,0,o.width,o.height),a.imageSmoothingQuality="high";let n=6;return a.filter="blur(5px)",a.drawImage(o,-n,-n,r.width+n*2,r.height+n*2),a.filter="none",r}function Be(e,t){if(!(t>0))return 1;let o=Math.min(900,t*0.1),i=Math.min(4500,t*0.25),r=Math.max(0,Math.min(1,e/o,(t-e)/i));return r*r}class j{song;onInterrupted;audio;url=null;ready=!1;disposed=!1;active=!1;everStarted=!1;blocked=!1;lastAt=0;constructor(e,t=()=>{return},o=new Audio){this.song=e;this.onInterrupted=t;this.audio=o;o.addEventListener("pause",this.onPause),document.addEventListener("visibilitychange",this.onVisibility),e.load().then((i)=>{if(this.disposed)return;this.url=URL.createObjectURL(i),o.src=this.url,this.ready=!0}).catch(()=>{return})}update(e){let t=e.running&&this.ready&&!this.blocked&&!document.hidden,o=this.active&&e.atMs<this.lastAt-this.song.ms/2;if(this.lastAt=e.atMs,!t){this.stop();return}if(!this.active)this.start(e.atMs);else if(this.shouldRestart(o,e.atMs)){if(this.audio.currentTime=0,this.audio.paused)this.play()}let i=Math.min(1,Math.max(0,e.duck??0));this.audio.volume=Be(this.audio.currentTime*1000,this.durationMs)*(1-0.8*i)}rewind(){this.audio.currentTime=0,this.lastAt=0}dispose(){if(this.disposed=!0,this.ready=!1,this.stop(),document.removeEventListener("visibilitychange",this.onVisibility),this.listenForTouch(!1),this.audio.removeAttribute("src"),this.audio.load(),this.url)URL.revokeObjectURL(this.url);this.url=null}get durationMs(){let e=this.audio.duration;return Number.isFinite(e)&&e>0?e*1000:this.song.ms}shouldRestart(e,t){if(this.audio.ended)return e||this.song.ms-t>3000;return e&&this.durationMs-this.audio.currentTime*1000<3000}start(e){if(this.active=!0,!this.everStarted&&e>3000)this.audio.currentTime=e/1000;this.play()}stop(){if(!this.active)return;this.active=!1,this.audio.pause()}play(){this.audio.play().then(()=>{this.everStarted=!0},(e)=>{if(e?.name!=="NotAllowedError"||this.disposed)return;this.active=!1,this.blocked=!0,this.listenForTouch(!0)})}onPause=()=>{if(!this.active||!this.audio.paused||this.audio.ended)return;this.active=!1,this.onInterrupted()};onVisibility=()=>{if(document.hidden)this.stop()};onTouch=()=>{this.blocked=!1,this.listenForTouch(!1)};listenForTouch(e){for(let t of["pointerdown","keydown"])if(e)window.addEventListener(t,this.onTouch,!0);else window.removeEventListener(t,this.onTouch,!0)}}var pe={saturation:1,sepia:0,warmth:0,contrast:1},H=[{id:"clasica",get name(){return h("Clásica")},get description(){return h("Fundidos suaves y la foto entera, sin recortar")},premium:!1,transitions:["fundido","cortina","fundido","iris"],transitionOrder:"cycle",holdMs:5000,transitionMs:1300,fit:"contain",kenBurns:{zoom:[1,1.1],pan:0.5},look:{grade:pe,vignette:0.15,grain:0,bars:0,backdropDim:0.45},title:{position:"center",font:"sans",weight:600,uppercase:!1,tracking:0,size:0.085,dim:0.4,motion:"rise",rule:!1},titleMs:3800},{id:"cine",get name(){return h("Cine")},get description(){return h("Bandas negras, a negro entre fotos y movimiento lento")},premium:!0,transitions:["negro","fundido","fundido"],transitionOrder:"cycle",holdMs:6500,transitionMs:1800,fit:"cover",kenBurns:{zoom:[1.04,1.16],pan:0.7},look:{grade:{saturation:0.88,sepia:0,warmth:0.18,contrast:1.1},vignette:0.4,grain:0.035,bars:0.11,backdropDim:0.6},title:{position:"center",font:"serif",weight:400,uppercase:!0,tracking:0.28,size:0.07,dim:0.78,motion:"fade",rule:!0},titleMs:4500},{id:"recuerdos",get name(){return h("Recuerdos")},get description(){return h("Tono sepia, grano y fotos que se deshacen como película vieja")},premium:!0,transitions:["disolver","destello","fundido"],transitionOrder:"cycle",holdMs:5500,transitionMs:1900,fit:"contain",kenBurns:{zoom:[1,1.12],pan:0.6},look:{grade:{saturation:0.72,sepia:0.5,warmth:0.25,contrast:1.02},vignette:0.55,grain:0.07,bars:0,backdropDim:0.55},title:{position:"lower-left",font:"serif-italic",weight:400,uppercase:!1,tracking:0.01,size:0.09,dim:0.45,motion:"rise",rule:!1},titleMs:4200},{id:"dinamica",get name(){return h("Dinámica")},get description(){return h("Ritmo rápido, empujones, persianas y zoom")},premium:!1,transitions:["empujar","zoom","cubrir","persiana","pixelar","onda"],transitionOrder:"cycle",holdMs:3000,transitionMs:750,fit:"cover",kenBurns:{zoom:[1.06,1.26],pan:0.9},look:{grade:{saturation:1.12,sepia:0,warmth:0,contrast:1.1},vignette:0.1,grain:0,bars:0,backdropDim:0.5},title:{position:"lower-left",font:"sans",weight:800,uppercase:!0,tracking:0.04,size:0.1,dim:0.35,motion:"slide",rule:!0},titleMs:2800},{id:"byn",get name(){return h("Blanco y negro")},get description(){return h("Sin color, con contraste y fundidos lentos")},premium:!0,transitions:["fundido","negro","iris"],transitionOrder:"cycle",holdMs:5500,transitionMs:1500,fit:"contain",kenBurns:{zoom:[1,1.1],pan:0.5},look:{grade:{saturation:0,sepia:0,warmth:0,contrast:1.18},vignette:0.35,grain:0.05,bars:0,backdropDim:0.6},title:{position:"center",font:"serif",weight:400,uppercase:!1,tracking:0.02,size:0.09,dim:0.55,motion:"fade",rule:!0},titleMs:4000},{id:"sorpresa",get name(){return h("Sorpresa")},get description(){return h("Cada cambio con una transición distinta, al azar")},premium:!0,transitions:ee,transitionOrder:"random",holdMs:4200,transitionMs:1100,fit:"cover",kenBurns:{zoom:[1.02,1.18],pan:0.7},look:{grade:pe,vignette:0.2,grain:0,bars:0,backdropDim:0.5},title:{position:"lower-center",font:"sans",weight:700,uppercase:!1,tracking:0,size:0.09,dim:0.4,motion:"rise",rule:!1},titleMs:3200},{id:"navidad",get name(){return h("Navidad")},get description(){return h("Nieva despacio por encima de las fotos")},premium:!0,transitions:["fundido","iris","fundido","destello"],transitionOrder:"cycle",holdMs:5500,transitionMs:1500,fit:"cover",kenBurns:{zoom:[1.02,1.13],pan:0.6},look:{grade:{saturation:1.04,sepia:0,warmth:-0.12,contrast:1.04},vignette:0.35,grain:0,bars:0,backdropDim:0.5,ambient:{id:"nieve",amount:0.7,titleAmount:1}},title:{position:"center",font:"serif-italic",weight:400,uppercase:!1,tracking:0.01,size:0.12,dim:0.5,motion:"fade",rule:!1},titleMs:4500},{id:"fiesta",get name(){return h("Fiesta")},get description(){return h("Confeti, color y cambios con energía")},premium:!0,transitions:["zoom","empujar","onda","iris"],transitionOrder:"cycle",holdMs:3600,transitionMs:850,fit:"cover",kenBurns:{zoom:[1.04,1.2],pan:0.8},look:{grade:{saturation:1.15,sepia:0,warmth:0.08,contrast:1.06},vignette:0.12,grain:0,bars:0,backdropDim:0.45,ambient:{id:"confeti",amount:0.3,titleAmount:0.95}},title:{position:"center",font:"sans",weight:800,uppercase:!0,tracking:0.03,size:0.125,dim:0.5,motion:"rise",rule:!1},titleMs:3200},{id:"boda",get name(){return h("Boda")},get description(){return h("Luces suaves que flotan y colores tenues")},premium:!0,transitions:["fundido","destello","fundido","cortina"],transitionOrder:"cycle",holdMs:6000,transitionMs:1900,fit:"contain",kenBurns:{zoom:[1,1.09],pan:0.4},look:{grade:{saturation:0.86,sepia:0.06,warmth:0.22,contrast:0.96},vignette:0.18,grain:0,bars:0,backdropDim:0.35,ambient:{id:"luces",amount:0.45,titleAmount:0.95}},title:{position:"center",font:"serif",weight:400,uppercase:!1,tracking:0.06,size:0.1,dim:0.42,motion:"fade",rule:!0},titleMs:4800},{id:"super8",name:"Super 8",get description(){return h("Película casera: polvo, fugas de luz y la imagen que tiembla")},premium:!0,transitions:["destello","fundido","destello","negro"],transitionOrder:"cycle",holdMs:4600,transitionMs:900,fit:"cover",kenBurns:{zoom:[1.03,1.12],pan:0.5},look:{grade:{saturation:0.9,sepia:0.16,warmth:0.5,contrast:1.08},vignette:0.4,grain:0.085,bars:0,backdropDim:0.5,ambient:{id:"pelicula",amount:1,titleAmount:1}},title:{position:"lower-left",font:"sans",weight:700,uppercase:!0,tracking:0.12,size:0.08,dim:0.35,motion:"fade",rule:!1},titleMs:3600},{id:"polaroid",get name(){return h("Instantánea")},get description(){return h("Fotos instantáneas que van cayendo sobre la mesa")},premium:!0,transitions:["caer"],transitionOrder:"cycle",holdMs:4800,transitionMs:1400,fit:"cover",kenBurns:{zoom:[1,1.06],pan:0},look:{grade:{saturation:0.94,sepia:0.04,warmth:0.12,contrast:1.02},vignette:0.3,grain:0.015,bars:0,backdropDim:0.5,mount:{id:"polaroid",size:0.87,border:[0.036,0.036,0.135],windowRatio:[0.8,1.25],tilt:4.5,caption:{font:"script",color:"#26314f",size:0.46,center:0.47,room:0.84,stacked:!0}}},title:{position:"center",font:"serif-italic",weight:400,uppercase:!1,tracking:0.01,size:0.11,dim:0.6,motion:"rise",rule:!1},titleMs:3600},{id:"galeria",get name(){return h("Galería")},get description(){return h("Cada foto, un cuadro colgado en la pared")},premium:!0,transitions:["empujar","empujar","negro"],transitionOrder:"cycle",holdMs:6000,transitionMs:2000,fit:"contain",kenBurns:{zoom:[1,1.07],pan:0},look:{grade:{saturation:1,sepia:0,warmth:0.04,contrast:1.02},vignette:0.12,grain:0,bars:0,backdropDim:0.5,mount:{id:"galeria",size:0.8,border:[0.085,0.085,0.095],windowRatio:[0.7,1.6],tilt:0,caption:{font:"serif-italic",color:"#45403a",size:0.33,center:0.4,room:0.7,stacked:!1}}},title:{position:"center",font:"serif",weight:400,uppercase:!1,tracking:0.03,size:0.095,dim:0.68,motion:"fade",rule:!0},titleMs:4200}];function De(e){return H.find((t)=>t.id===e)??H[0]}function B(e,t){if(!e)return 0;return e.amount+(e.titleAmount-e.amount)*t}var fe=[{id:"pausado",get name(){return h("Pausado")},hold:1.5,transition:1.2},{id:"normal",get name(){return h("Normal")},hold:1,transition:1},{id:"agil",get name(){return h("Ágil")},hold:0.6,transition:0.8}];function ge(e,t,o=[]){let i=e.custom??De(e.templateId),r=fe.find((p)=>p.id===e.pace)??fe[1],a=e.title.trim(),n=e.subtitle.trim(),s=e.showTitle&&(a.length>0||n.length>0),l=Math.round(i.holdMs*r.hold),c=Math.round(i.transitionMs*r.transition),u=s?i.titleMs:0,d=e.closing?.trim()??"",m=d?Math.round(i.titleMs*0.75):0;return{template:i,holdMs:e.song?ae({count:t,holdMs:l,transitionMs:c,titleMs:u,closingMs:m,clips:o},e.song.ms):l,transitionMs:c,fit:e.fit==="template"?i.fit:e.fit,title:s?{text:a,subtitle:n,style:i.title,ms:u}:null,closing:d?{text:d,subtitle:"",style:{...i.title,position:"center"},ms:m}:null}}var Ne=700,Oe=900,Ue=100;class ve{canvas;opts;renderer;titleCanvas=document.createElement("canvas");captionCanvas=document.createElement("canvas");resizeObserver=null;manualNow=0;photos=[];order=[];show=null;timeline=null;motions=new Map;music=null;players=new Map;sound=!0;duck=0;seed=1;options=null;t=0;playing=!0;repeat=!0;fadeOut=!1;endedAt=-1;ended=!1;motionMs=0;lastNow=0;startedAt=-1;raf=0;destroyed=!1;dirty=!0;titleDirty=!0;closingShown=!1;captionsDirty=!0;captionKeys=new Map;loading=new Map;failed=new Set;lastState=null;constructor(e,t={}){this.canvas=e;this.opts=t;if(this.renderer=new A(e,!!t.manual),this.renderer.restoredCallback=()=>{this.loading.clear();for(let o of this.players.values())o.invalidate();this.captionKeys.clear(),this.captionsDirty=!0,this.titleDirty=!0,this.dirty=!0},t.manual){this.renderer.resize(t.manual.width,t.manual.height);return}this.resizeObserver=new ResizeObserver(()=>this.fitCanvas()),this.resizeObserver.observe(e),this.fitCanvas(),this.lastNow=performance.now(),this.raf=requestAnimationFrame((o)=>this.tick(o)),document.addEventListener("visibilitychange",this.onVisibility)}get cycleMs(){return this.timeline?.cycleMs??0}async advance(e,t){let o=this.timeline;if(!this.opts.manual||!o||this.photos.length===0)throw Error("No hay pase que grabar");let i=o.frameAt(this.t+e);if(this.preload(i),this.openPlayers(i),await Promise.all([...this.loading.values()]),await Promise.all([...this.players.values()].map((r)=>r.settled)),await Promise.all([...this.players].map(([r,a])=>{let n=this.clipClock(r,i);return n.showing?a.seekTo(n.atMs):Promise.resolve()})),this.destroyed)throw Error("Grabación cancelada");this.manualNow+=e,this.step(this.manualNow,e),t()}soundPlan(e){let t=this.timeline,o=t?.cycleMs??0,i=Math.max(2,Math.ceil(o/e)+1),r=new Float32Array(i),a=new Map;if(!t||this.photos.length===0)return{cycleMs:o,stepMs:e,clips:[],duck:r};for(let n=0;n<i;n++){let s=Math.min(n*e,o-1),l=t.frameAt(s);for(let c of[0,1]){let u=c===0?l.current:l.next;if(u===null)continue;let d=this.photos[this.order[u]];if(!d?.clip?.sound||!this.sound)continue;let m=this.clipClock(d.id,l);if(!m.showing)continue;let p=a.get(d.id);if(!p)p={clip:d.clip,startMs:s-m.atMs,gains:new Float32Array(i)},a.set(d.id,p);let f=m.volume*(1-l.blackout);p.gains[n]=f,r[n]=Math.max(r[n],f)}}return{cycleMs:o,stepMs:e,clips:[...a.values()],duck:r}}setShow(e,t,o,i=!0){let r=i||this.options?.shuffle!==t.shuffle||e.length!==this.photos.length,a=this.currentPhotoIndex();if(r)this.order=t.shuffle?le(e.length,(o^Math.floor(Math.random()*2147483647))>>>0):e.map((g,b)=>b);let n=this.order.map((g)=>e[g]?.clip?.ms??0),s=ge(t,e.length,n),l=(g)=>JSON.stringify([g?.title,g?.closing]),c=l(this.show)===l(s),u=!!s.closing&&this.show?.closing?.text!==s.closing.text,d=!!this.options&&!this.options.showDates!==!t.showDates,m=JSON.stringify(this.show?.template.look)===JSON.stringify(s.template.look);this.photos=e,this.options=t,this.seed=o,this.show=s,this.motions.clear();let p=this.timeline;this.timeline=new q({count:e.length,holdMs:this.show.holdMs,transitionMs:this.show.transitionMs,titleMs:this.show.title?this.show.title.ms:0,closingMs:this.show.closing?this.show.closing.ms:0,transitions:this.show.template.transitions,transitionOrder:this.show.template.transitionOrder,seed:o,clips:n.some((g)=>g>0)?n:void 0});let f=this.show.template.transitions;if(this.renderer.warmUp(this.show.closing?[...f,"negro"]:f,this.show.template.look),i)this.t=0,this.ended=!1,this.endedAt=-1,this.startedAt=-1,this.music?.rewind();else if(a!==null&&(r||p?.cycleMs!==this.timeline.cycleMs)){let g=this.order.indexOf(a);this.t=g>=0?this.timeline.startOf(g):0}if(!i&&e.length>0){if(u)this.t=this.timeline.closingTime(this.t)??this.t;else if(!m||d)this.t=this.timeline.clearOfText(this.t)}if(!c)this.titleDirty=!0;this.captionsDirty=!0,this.dirty=!0,this.emitState()}setSong(e){if(this.music?.song.id===e?.id)return;this.music?.dispose(),this.music=e?new j(e,()=>this.pause()):null}setRepeat(e){if(this.repeat=e,e)this.ended=!1,this.endedAt=-1;this.emitState()}setFadeOut(e){this.fadeOut=e}setSound(e){this.sound=e}play(){if(this.endedAt>=0)this.rewind();this.playing=!0,this.dirty=!0,this.syncMusic(),this.emitState()}pause(){this.playing=!1,this.syncMusic(),this.emitState()}toggle(){if(this.playing)this.pause();else this.play()}next(){if(!this.timeline)return;this.t=this.playing?this.timeline.nextTime(this.t):this.timeline.settled(this.timeline.nextSlideTime(this.t)),this.dirty=!0}prev(){if(!this.timeline)return;let e=this.timeline.prevTime(this.t);this.t=this.playing?e:this.timeline.settled(e),this.dirty=!0}showPhoto(e){let t=this.order.indexOf(e);if(!this.timeline||t<0)return;this.t=this.timeline.settled(this.timeline.clearOfText(this.timeline.startOf(t))),this.dirty=!0}destroy(){this.destroyed=!0,cancelAnimationFrame(this.raf),this.resizeObserver?.disconnect(),document.removeEventListener("visibilitychange",this.onVisibility),this.music?.dispose(),this.disposePlayers(),this.renderer.dispose()}onVisibility=()=>{if(document.hidden)for(let e of this.players.values())e.hold()};disposePlayers(){for(let e of this.players.values())e.dispose();this.players.clear()}currentPhotoIndex(){let e=this.timeline?.frameAt(this.t);return e?this.order[e.current]??null:null}fitCanvas(){let e=this.canvas.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,this.opts.maxDpr??2),o=Math.max(1,Math.round(e.width*t)),i=Math.max(1,Math.round(e.height*t)),r=this.opts.maxCanvasSide??2560,a=Math.min(1,r/Math.max(o,i));if(o=Math.round(o*a),i=Math.round(i*a),o===this.renderer.width&&i===this.renderer.height)return;this.renderer.resize(o,i),this.titleDirty=!0,this.captionsDirty=!0,this.dirty=!0}photoSide(){return Math.min(2560,Math.ceil(Math.max(this.renderer.width,this.renderer.height)*1.3))}tick(e){if(this.destroyed)return;this.raf=requestAnimationFrame((o)=>this.tick(o));let t=Math.min(Ue,Math.max(0,e-this.lastNow));this.lastNow=e;try{this.step(e,t)}catch(o){this.opts.onError?.(o),this.destroyed=!0,cancelAnimationFrame(this.raf),this.music?.dispose(),this.disposePlayers()}}step(e,t){let o=this.timeline,i=this.show;if(!o||!i||this.photos.length===0){if(this.dirty)this.renderer.clear();this.dirty=!1,this.music?.update({running:!1,atMs:0}),this.disposePlayers();return}if(this.captionsDirty)this.updateCaptions();let r=!1;if(this.playing)this.t+=t;if(!this.repeat&&this.t>=o.endMs){if(this.t=o.endMs,this.endedAt<0){if(this.endedAt=e,this.playing=!1,this.dirty=!0,!this.fadeOut)this.ended=!0}}let a=o.frameAt(this.t);if(this.preload(a),this.openPlayers(a),!this.ready(a.current)){if(this.playing)this.t-=t;r=!0,a=o.frameAt(this.t)}else if(a.next!==null&&!this.ready(a.next))this.t=o.transitionStart(this.t)-1,r=!0,a=o.frameAt(this.t);if(this.titleDirty||a.closing!==this.closingShown)this.updateTitle(a.closing);if(this.startedAt<0&&this.ready(a.current))this.startedAt=e;let n=this.startedAt<0?1:1-Math.min(1,(e-this.startedAt)/Ne),s=this.fadeOut&&this.endedAt>=0?Math.min(1,(e-this.endedAt)/Oe):0;if(s>=1&&!this.ended)this.ended=!0,this.dirty=!0;let l=Math.max(n,a.blackout,s),c=this.playing&&!r&&this.startedAt>=0&&(!!this.opts.manual||!document.hidden);this.duck=this.syncClips(a,c,l);let u=this.playing||l>0&&s<1;if(u)this.motionMs+=t;if(u||this.dirty){if(!this.drawFrame(a,l))this.renderer.clear();this.dirty=!1}this.syncMusic(),this.emitState(a,r)}rewind(){this.t=0,this.ended=!1,this.endedAt=-1,this.music?.rewind(),this.dirty=!0}syncMusic(){if(!this.music)return;this.music.update({running:this.playing&&this.startedAt>=0,atMs:this.t%this.music.song.ms,duck:this.duck})}openPlayers(e){let t=this.order.length,o=new Set;for(let i of[0,1]){let r=this.photos[this.order[(e.current+i)%t]];if(r?.clip)o.add(r.id)}for(let[i,r]of this.players){if(o.has(i))continue;r.dispose(),this.players.delete(i)}for(let i of o){if(this.players.has(i))continue;let r=this.photos.find((n)=>n.id===i),a=new O(r.clip);this.attach(a.video),this.players.set(i,a)}}attach(e){Object.assign(e.style,{position:"absolute",left:"0",top:"0",width:"1px",height:"1px",opacity:"0",pointerEvents:"none"}),(this.canvas.parentElement??document.body).appendChild(e)}syncClips(e,t,o){let i=0;for(let[r,a]of this.players){let n=this.photos.find((m)=>m.id===r);if(!n?.clip)continue;let{atMs:s,showing:l,volume:c}=this.clipClock(r,e),u=c*(1-o),d=this.sound&&n.clip.sound;if(!this.opts.manual)a.update({atMs:s,running:t&&l,volume:u},d);if(d&&t&&l)i=Math.max(i,u);if(this.renderer.hasSlide(r)&&a.takeFrame())this.renderer.setFrame(r,a.video),this.dirty=!0}return i}clipClock(e,t){let o=this.order.indexOf(this.photos.findIndex((i)=>i.id===e));if(o===t.current&&t.clipCurrent!==null)return{atMs:t.clipCurrent,showing:!0,volume:t.next===null?1:1-t.progress};if(o===t.next&&t.clipNext!==null)return{atMs:t.clipNext,showing:!0,volume:t.progress};return{atMs:0,showing:!1,volume:0}}drawFrame(e,t){let o=this.show,i=o.template.look,r=(s,l)=>{let c=this.order[s],u=this.photos[c],d=this.renderer.width/Math.max(1,this.renderer.height),m=u.width/Math.max(1,u.height);return{key:u.id,...z(i,d,m,o.fit,this.motionOf(c),l)}},a=e.closing?o.closing:o.title,n=[0,0];if(a){let s=1-e.titleIn;if(a.style.motion==="rise")n=[0,s*0.035];else if(a.style.motion==="slide")n=[-s*0.05,0]}return this.renderer.draw({transition:e.transition,progress:e.progress,from:r(e.current,e.motionCurrent),to:e.next!==null?r(e.next,e.motionNext):null,look:i,ambient:B(i.ambient,e.title),title:a?{alpha:e.title,shift:n,dim:a.style.dim}:null,caption:e.caption,fade:t,time:this.motionMs/1000})}motionOf(e){let t=this.motions.get(e);if(!t){if(t=ce(this.show.template.kenBurns,this.seed,e),this.photos[e]?.clip)t={...t,zoomFrom:1,zoomTo:1,panFrom:[0,0],panTo:[0,0]};this.motions.set(e,t)}return t}updateCaptions(){this.captionsDirty=!1;let e=this.show;if(!e)return;let{look:t,title:o}=e.template,i=this.renderer.width,r=this.renderer.height,a=JSON.stringify([i,r,e.fit,t.mount?.id,t.mount?null:o]);for(let n of this.captionKeys.keys())if(!this.renderer.hasSlide(n))this.captionKeys.delete(n);for(let n of this.renderer.slideKeys()){let s=this.photos.find((m)=>m.id===n),l=s?.caption?.text.trim()??"",c=this.options?.showDates?s?.caption?.date??"":"",u=l||c?`${a}${l}
${c}`:"";if((this.captionKeys.get(n)??"")===u)continue;if(this.captionKeys.set(n,u),this.dirty=!0,!u||!s){this.renderer.setCaption(n,null);continue}let d=this.captionCanvas;if(t.mount){let m=X(i/Math.max(1,r),s.width/Math.max(1,s.height),e.fit,t.mount,null,0);d.width=Math.max(1,Math.round((m.box[2]+m.border[0])*2*r)),d.height=Math.max(1,Math.round(m.border[2]*r)),Q(d,{text:l,date:c},t.mount.caption)}else d.width=i,d.height=Math.max(1,Math.round(R*r)),J(d,{text:l,date:c},o,r);this.renderer.setCaption(n,d)}}updateTitle(e){this.titleDirty=!1,this.closingShown=e;let t=e?this.show?.closing:this.show?.title;if(!t){this.renderer.setTitle(null);return}this.titleCanvas.width=this.renderer.width,this.titleCanvas.height=this.renderer.height,V(this.titleCanvas,t.text,t.subtitle,t.style),this.renderer.setTitle(this.titleCanvas)}ready(e){let t=this.photos[this.order[e]];if(!t||!(this.renderer.hasSlide(t.id)||this.failed.has(t.id)))return!1;let o=this.players.get(t.id);return!o||o.ready||o.failed}preload(e){let t=this.order.length,o=new Set;for(let i of[0,1,2,-1]){let r=((e.current+i)%t+t)%t;o.add(this.photos[this.order[r]].id)}for(let i of this.renderer.slideKeys())if(!o.has(i))this.renderer.dropSlide(i);for(let i of o){if(this.renderer.hasSlide(i)||this.loading.has(i)||this.failed.has(i))continue;let a=this.photos.find((n)=>n.id===i).load(this.photoSide()).then((n)=>{if(!this.destroyed&&this.photos.some((s)=>s.id===i))this.renderer.setSlide(i,n),this.players.get(i)?.invalidate(),this.captionKeys.delete(i),this.captionsDirty=!0,this.dirty=!0;n.close()}).catch(()=>{this.failed.add(i)}).finally(()=>this.loading.delete(i));this.loading.set(i,a)}}emitState(e,t=!1){let o=e??this.timeline?.frameAt(this.t)??null,i={playing:this.playing,index:o?o.current:0,count:this.photos.length,waiting:t,ended:this.ended},r=this.lastState;if(r&&r.playing===i.playing&&r.index===i.index&&r.count===i.count&&r.waiting===i.waiting&&r.ended===i.ended)return;this.lastState=i,this.opts.onState?.(i)}}var be=384,xe=216,qe=2.2;function Ge(){return new Promise((e)=>setTimeout(e,16))}async function Xe(e,t,o,i){let r=new Image;if(r.src=e,await r.decode(),i.aborted)return;let a=document.createElement("canvas"),n=new A(a);try{n.resize(be,xe),n.setSlide("cover",r);for(let s of t){if(await Ge(),i.aborted)return;if(n.draw({transition:null,progress:0,from:{key:"cover",...z(s.look,be/xe,r.width/Math.max(1,r.height),s.fit,null,0)},to:null,look:s.look,ambient:B(s.look.ambient,0),title:null,caption:0,fade:0,time:qe}))o(s.id,a.toDataURL("image/jpeg",0.85))}}finally{n.dispose()}}var je=[{id:"calma",get name(){return h("Calma")},get mood(){return h("Piano tranquilo")},ms:111688},{id:"sobremesa",get name(){return h("Sobremesa")},get mood(){return h("Lo-fi, sin prisa")},ms:100008},{id:"verano",get name(){return h("Verano")},get mood(){return h("Alegre y con ritmo")},ms:101634},{id:"horizonte",get name(){return h("Horizonte")},get mood(){return h("De película, va creciendo")},ms:112686}];export{je as STOCK_SONGS,ve as SlideshowEngine,A as SlideshowRenderer,H as TEMPLATES,Xe as renderSwatches};
