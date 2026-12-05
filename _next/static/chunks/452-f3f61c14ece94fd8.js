"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[452],{2452:(e,t,r)=>{r.d(t,{Ay:()=>T,H5:()=>s,Rk:()=>a});var i=r(5155),o=r(2115);let a=[{id:"LOTUS",name:"Lotus Array",subtitle:"Ten counter-rotating petal rings blooming around the spirit core",seal:"Open Palm",shortcut:"1"},{id:"SWORD_FLOW",name:"Dragon Flow",subtitle:"Serpentine river of blades weaving along your focus path",seal:"Sword Mudra",shortcut:"2"},{id:"SPHERE",name:"Sword Barrier",subtitle:"Spherical Fibonacci dome of interlocking defensive blades",seal:"Closed Fist",shortcut:"3"},{id:"ASCENSION",name:"Myriad Ascension",subtitle:"Towering cascade of blades beneath rotating celestial rune halos",seal:"Horns Seal",shortcut:"4"},{id:"VORTEX",name:"Celestial Vortex",subtitle:"Double-helix cyclone of blades spiraling around the spirit anchor",seal:"3-Finger Seal",shortcut:"5"}],s=[{id:"jade",name:"Jade Immortal",tipColor:[1,.94,.52],midColor:[.18,.96,.66],baseColor:[.06,.54,.44],guardColor:[1,.78,.28],haloOuter:[1,.85,.36],haloInner:[.28,.98,.68],nebulaTint:[.04,.2,.16],accentHex:"#34d399"},{id:"gold",name:"Imperial Gold",tipColor:[1,.98,.82],midColor:[1,.76,.24],baseColor:[.68,.36,.08],guardColor:[1,.9,.55],haloOuter:[1,.84,.32],haloInner:[1,.58,.18],nebulaTint:[.22,.14,.04],accentHex:"#fbbf24"},{id:"azure",name:"Astral Azure",tipColor:[.88,.97,1],midColor:[.24,.76,1],baseColor:[.1,.3,.72],guardColor:[.76,.92,1],haloOuter:[.56,.88,1],haloInner:[.45,.55,1],nebulaTint:[.04,.13,.26],accentHex:"#38bdf8"},{id:"crimson",name:"Crimson Lotus",tipColor:[1,.88,.58],midColor:[1,.26,.38],baseColor:[.52,.06,.18],guardColor:[1,.72,.3],haloOuter:[1,.42,.48],haloInner:[1,.78,.34],nebulaTint:[.24,.05,.1],accentHex:"#fb7185"}],n={jade:s[0],gold:s[1],azure:s[2],crimson:s[3]},l=["LOTUS","SWORD_FLOW","SPHERE","ASCENSION","VORTEX"],h=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,u=`#version 300 es
precision highp float;
in vec2 vUv;
uniform vec3 uTint;
uniform float uTime;
uniform vec2 uFocusNdc;
out vec4 FragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float dFocus = length(p - uFocusNdc);
  float n1 = noise(p * 2.4 + vec2(uTime * 0.05, -uTime * 0.03));
  float n2 = noise(p * 4.8 - vec2(uTime * 0.04, uTime * 0.06));
  float mist = n1 * 0.65 + n2 * 0.35;

  vec3 baseBg = vec3(0.008, 0.013, 0.022);
  float aura = exp(-dFocus * 1.45) * (0.45 + 0.55 * mist);
  float cloud = smoothstep(0.25, 0.95, mist) * (1.0 - smoothstep(0.2, 1.35, length(p)));

  vec3 col = baseBg + uTint * (aura * 0.95 + cloud * 0.45);
  FragColor = vec4(col, 1.0);
}`,c=`#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec3 aColor;
layout(location = 3) in float aEmissive;
layout(location = 4) in mat4 aInstanceMatrix;

uniform mat4 uViewProj;

out vec3 vWorldPos;
out vec3 vNormal;
out vec3 vColor;
out float vEmissive;
out float vLocalY;

void main() {
  vec4 worldPos = aInstanceMatrix * vec4(aPos, 1.0);
  vWorldPos = worldPos.xyz;
  vNormal = normalize(mat3(aInstanceMatrix) * aNormal);
  vColor = aColor;
  vEmissive = aEmissive;
  vLocalY = aPos.y;
  gl_Position = uViewProj * worldPos;
}`,f=`#version 300 es
precision highp float;
in vec3 vWorldPos;
in vec3 vNormal;
in vec3 vColor;
in float vEmissive;
in float vLocalY;

uniform vec3 uCamPos;
uniform float uTime;
uniform float uSurge;

out vec4 FragColor;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 L1 = normalize(vec3(0.45, 0.85, 0.55));
  vec3 L2 = normalize(vec3(-0.6, -0.3, 0.7));

  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

  float wave = 0.88 + 0.24 * sin(vLocalY * 9.0 - uTime * 5.5);

  vec3 lit = vColor * (0.58 + diff1 * 0.65 + diff2 * 0.28);
  vec3 glow = vColor * vEmissive * (0.72 + fresnel * 0.85 + uSurge * 0.75) * wave;
  vec3 rimSpec = vec3(1.0, 0.98, 0.90) * fresnel * 0.55;

  FragColor = vec4(lit + glow + rimSpec, 1.0);
}`,m=`#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aColor;
layout(location = 2) in float aSize;
layout(location = 3) in float aPhase;

uniform mat4 uViewProj;
uniform float uPixelRatio;
uniform float uTime;

out vec3 vColor;
out float vTwinkle;

void main() {
  vec4 clip = uViewProj * vec4(aPos, 1.0);
  gl_Position = clip;
  float dist = max(clip.w, 1.0);
  gl_PointSize = clamp((aSize * 12.0 * uPixelRatio) / dist, 1.5, 22.0);
  vColor = aColor;
  vTwinkle = 0.62 + 0.38 * sin(uTime * 2.1 + aPhase);
}`,v=`#version 300 es
precision highp float;
in vec3 vColor;
in float vTwinkle;

uniform float uIntensity;
out vec4 FragColor;

void main() {
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(uv, uv);
  if (r2 > 1.0) discard;
  float alpha = exp(-r2 * 4.8) * vTwinkle;
  FragColor = vec4(vColor * uIntensity * alpha, alpha);
}`,d=`#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec2 aUv;

uniform mat4 uMVP;
out vec2 vUv;

void main() {
  vUv = aUv;
  gl_Position = uMVP * vec4(aPos, 1.0);
}`,A=`#version 300 es
precision highp float;
in vec2 vUv;

uniform vec3 uColor;
uniform float uTime;
uniform float uAlpha;
uniform float uRuneMode;

out vec4 FragColor;

void main() {
  float edgeFade = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
  float pulse = 0.82 + 0.28 * sin(vUv.x * 37.699 + uTime * 3.2);
  float core = mix(edgeFade, 1.0, uRuneMode * 0.5);
  float intensity = (1.35 + 0.45 * pulse) * core * uAlpha;
  FragColor = vec4(uColor * intensity, core * uAlpha);
}`,p=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
uniform float uThreshold;
out vec4 FragColor;

void main() {
  vec3 col = texture(uScene, vUv).rgb;
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float soft = clamp(lum - uThreshold + 0.25, 0.0, 0.5);
  soft = soft * soft;
  float contrib = max(soft, max(lum - uThreshold, 0.0)) / max(lum, 1e-4);
  FragColor = vec4(col * contrib, 1.0);
}`,b=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uDirection;
out vec4 FragColor;

void main() {
  float weights[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec2 texel = 1.0 / vec2(textureSize(uImage, 0));
  vec3 result = texture(uImage, vUv).rgb * weights[0];
  for (int i = 1; i < 5; ++i) {
    vec2 off = uDirection * texel * float(i) * 1.35;
    result += texture(uImage, vUv + off).rgb * weights[i];
    result += texture(uImage, vUv - off).rgb * weights[i];
  }
  FragColor = vec4(result, 1.0);
}`,g=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomStrength;

out vec4 FragColor;

vec3 acesToneMap(vec3 x) {
  float a = 2.51;
  float b = 0.03;
  float c = 2.43;
  float d = 0.59;
  float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec3 sceneCol = texture(uScene, vUv).rgb;
  vec3 bloomCol = texture(uBloom, vUv).rgb;
  vec3 hdr = sceneCol + bloomCol * uBloomStrength;

  vec2 centered = vUv * 2.0 - 1.0;
  float vig = 1.0 - dot(centered, centered) * 0.16;
  hdr *= clamp(vig, 0.65, 1.0);

  vec3 mapped = acesToneMap(hdr);
  mapped = pow(mapped, vec3(1.0 / 2.2));
  FragColor = vec4(mapped, 1.0);
}`;function F(e){let t=e>>>0;return()=>(t=1664525*t+0x3c6ef35f>>>0)/0x100000000}function E(e){let t=[],r=e.tipColor,i=e.midColor,o=e.baseColor,a=e.guardColor,s=(e,r,i,o,a,s,n,l,h)=>{let u=r[0]-e[0],c=r[1]-e[1],f=r[2]-e[2],m=i[0]-e[0],v=i[1]-e[1],d=i[2]-e[2],A=c*d-f*v,p=f*m-u*d,b=u*v-c*m,g=Math.hypot(A,p,b)||1;A/=g,p/=g,b/=g,t.push(e[0],e[1],e[2],A,p,b,o[0],o[1],o[2],n,r[0],r[1],r[2],A,p,b,a[0],a[1],a[2],l,i[0],i[1],i[2],A,p,b,s[0],s[1],s[2],h)},n=[0,.72,0],l=[-.036,.44,0],h=[.036,.44,0],u=[0,.44,.017],c=[0,.44,-.017],f=[-.048,.06,0],m=[.048,.06,0],v=[0,.07,.022],d=[0,.07,-.022];s(n,l,u,r,i,r,1.8,1.15,1.55),s(n,u,h,r,r,i,1.8,1.55,1.15),s(n,c,l,r,r,i,1.8,1.55,1.15),s(n,h,c,r,i,r,1.8,1.15,1.55),s(l,f,v,i,o,i,1.15,.85,1.25),s(l,v,u,i,i,r,1.15,1.25,1.55),s(u,v,m,r,i,o,1.55,1.25,.85),s(u,m,h,r,o,i,1.55,.85,1.15),s(c,f,l,r,o,i,1.55,.85,1.15),s(c,d,f,r,i,o,1.55,1.25,.85),s(h,d,c,i,i,r,1.15,1.25,1.55),s(h,m,d,i,o,i,1.15,.85,1.25);let A=[0,.082,0],p=[0,.025,0],b=[-.145,.075,0],g=[.145,.075,0],F=[0,.052,.026],E=[0,.052,-.026];s(b,p,F,a,a,r,1.1,1,1.3),s(b,F,A,a,r,a,1.1,1.3,1.1),s(b,E,p,a,r,a,1.1,1.3,1),s(b,A,E,a,a,r,1.1,1.1,1.3),s(g,F,p,a,r,a,1.1,1.3,1),s(g,A,F,a,a,r,1.1,1.1,1.3),s(g,p,E,a,a,r,1.1,1,1.3),s(g,E,A,a,r,a,1.1,1.3,1.1);let x=[-.018,.025,0],y=[.018,.025,0],R=[0,.025,.016],T=[0,.025,-.016],M=[0,-.195,0];return s(x,M,R,o,r,o,.8,1.5,.8),s(R,M,y,o,r,o,.8,1.5,.8),s(y,M,T,o,r,o,.8,1.5,.8),s(T,M,x,o,r,o,.8,1.5,.8),{data:new Float32Array(t),vertexCount:t.length/10}}function x(e,t,r=128){let i=e-.5*t,o=e+.5*t,a=[];for(let e=0;e<r;e++){let t=e/r*Math.PI*2,s=(e+1)/r*Math.PI*2,n=Math.cos(t),l=Math.sin(t),h=Math.cos(s),u=Math.sin(s),c=e/r,f=(e+1)/r;a.push(i*n,i*l,0,c,0,o*n,o*l,0,c,1,o*h,o*u,0,f,1,i*n,i*l,0,c,0,o*h,o*u,0,f,1,i*h,i*u,0,f,0)}return{data:new Float32Array(a),vertexCount:a.length/5}}function y(e,t){let r=new Float32Array(16);for(let i=0;i<4;i++)for(let o=0;o<4;o++)r[4*i+o]=e[0+o]*t[4*i+0]+e[4+o]*t[4*i+1]+e[8+o]*t[4*i+2]+e[12+o]*t[4*i+3];return r}class R{constructor(e){this.count=0,this.formation="LOTUS",this.focusTarget=new Float32Array([0,0,0]),this.smoothFocus=new Float32Array([0,0,0]),this.pointerActive=!1,this.surgeEnergy=0,this.haloScale=.001,this.trailLen=84,this.trailHistory=new Float32Array(252),this.perLayer=1,this.qiPos=new Float32Array(960),this.qiAngle=new Float32Array(320),this.qiRadius=new Float32Array(320),this.qiSpeed=new Float32Array(320),this.qiYOffset=new Float32Array(320),this.qiSizes=new Float32Array(320),this.qiPhase=new Float32Array(320),this.qiBuffer=new Float32Array(2560),this.rand=F(2026),this.setSwordCount(e),this.initQiParticles()}setSwordCount(e){this.rand=F(2026),this.count=e,this.pos=new Float32Array(3*e),this.vel=new Float32Array(3*e),this.target=new Float32Array(3*e),this.dirs=new Float32Array(3*e),this.scales=new Float32Array(e),this.matrices=new Float32Array(16*e),this.normI=new Float32Array(e),this.phase=new Float32Array(e),this.radiusSeed=new Float32Array(e),this.layer=new Float32Array(e),this.spinDir=new Float32Array(e),this.slot=new Float32Array(e),this.perLayer=Math.max(1,e/10),this.fibPhi=new Float32Array(e),this.fibThetaBase=new Float32Array(e),this.colX=new Float32Array(e),this.colZ=new Float32Array(e),this.riseSpeed=new Float32Array(e),this.trailIdx=new Int32Array(e),this.spiralBase=new Float32Array(e),this.ribbonR=new Float32Array(e),this.vortexArm=new Float32Array(e),this.vortexHNorm=new Float32Array(e);let t=Math.PI*(1+Math.sqrt(5));for(let r=0;r<e;r++){let i=r/e;this.normI[r]=i;let o=i*Math.PI*24,a=1.2+3.8*i;this.pos[3*r+0]=Math.cos(o)*a,this.pos[3*r+1]=Math.sin(o)*a,this.pos[3*r+2]=(2*this.rand()-1)*.8,this.dirs[3*r+1]=1,this.scales[r]=1;let s=this.rand()*Math.PI*2,n=this.rand();this.phase[r]=s,this.radiusSeed[r]=n;let l=r%10;this.layer[r]=l,this.spinDir[r]=l%2==0?1:-1,this.slot[r]=Math.floor(r/10),this.fibPhi[r]=Math.acos(1-(r+.5)/e*2),this.fibThetaBase[r]=t*r;let h=43758.5453*Math.sin(12.9898*r)%1,u=19341.123*Math.cos(78.233*r)%1;this.colX[r]=((h<0?h+1:h)-.5)*14.5,this.colZ[r]=((u<0?u+1:u)-.5)*7.5-1,this.riseSpeed[r]=3.4+4.2*n,this.trailIdx[r]=Math.min(this.trailLen-1,Math.max(0,Math.floor(i*(this.trailLen-1)))),this.spiralBase[r]=i*Math.PI*16+s,this.ribbonR[r]=.35+1.25*Math.sin(i*Math.PI)+.45*n,this.vortexArm[r]=r%2==0?0:Math.PI,this.vortexHNorm[r]=2*i-1}}initQiParticles(){for(let e=0;e<320;e++)this.qiAngle[e]=this.rand()*Math.PI*2,this.qiRadius[e]=.6+4.6*this.rand(),this.qiSpeed[e]=.4+ +this.rand(),this.qiYOffset[e]=(2*this.rand()-1)*3.6,this.qiSizes[e]=2.5+4*this.rand(),this.qiPhase[e]=this.rand()*Math.PI*2}triggerSurge(){this.surgeEnergy=1;let e=this.smoothFocus[0],t=this.smoothFocus[1],r=this.smoothFocus[2];for(let i=0;i<this.count;i++){let o=3*i,a=this.pos[o]-e,s=this.pos[o+1]-t,n=this.pos[o+2]-r,l=Math.max(.15,Math.hypot(a,s,n));this.vel[o]+=a/l*.58,this.vel[o+1]+=s/l*.58,this.vel[o+2]+=n/l*.58}}step(e,t){let r=Math.min(Math.max(e,1e-4),.05);if(this.pointerActive){let e=1-Math.exp(-10.5*r);this.smoothFocus[0]+=(this.focusTarget[0]-this.smoothFocus[0])*e,this.smoothFocus[1]+=(this.focusTarget[1]-this.smoothFocus[1])*e,this.smoothFocus[2]+=(this.focusTarget[2]-this.smoothFocus[2])*e}else{let e=1.65*Math.sin(.65*t),i=.95*Math.cos(.48*t),o=.6*Math.sin(.35*t),a=1-Math.exp(-3.2*r);this.smoothFocus[0]+=(e-this.smoothFocus[0])*a,this.smoothFocus[1]+=(i-this.smoothFocus[1])*a,this.smoothFocus[2]+=(o-this.smoothFocus[2])*a}this.trailHistory[0]=this.smoothFocus[0],this.trailHistory[1]=this.smoothFocus[1],this.trailHistory[2]=this.smoothFocus[2];for(let e=this.trailLen-1;e>0;e--){let t=3*e,r=(e-1)*3;this.trailHistory[t]+=(this.trailHistory[r]-this.trailHistory[t])*.42,this.trailHistory[t+1]+=(this.trailHistory[r+1]-this.trailHistory[t+1])*.42,this.trailHistory[t+2]+=(this.trailHistory[r+2]-this.trailHistory[t+2])*.42}this.surgeEnergy>.001?this.surgeEnergy*=Math.exp(-3.5*r):this.surgeEnergy=0;let i="ASCENSION"===this.formation?1:.001;this.haloScale+=(i-this.haloScale)*(1-Math.exp(-6.5*r));let o=this.smoothFocus[0],a=this.smoothFocus[1],s=this.smoothFocus[2],n=1.35*this.surgeEnergy,l=this.count;for(let e=0;e<l;e++){let i=3*e,l=this.phase[e],h=this.radiusSeed[e];if("LOTUS"===this.formation){let h=this.layer[e],u=this.slot[e]/this.perLayer*Math.PI*2+t*(.38+.045*h)*this.spinDir[e],c=.9+.37*h+.09*Math.sin(2.1*t+l)+n,f=o+Math.cos(u)*c,m=a+Math.sin(u)*c,v=s+.48*Math.sin(.72*h-1.6*t);this.vel[i]=(this.vel[i]+(f-this.pos[i])*7.8*r)*.84,this.vel[i+1]=(this.vel[i+1]+(m-this.pos[i+1])*7.8*r)*.84,this.vel[i+2]=(this.vel[i+2]+(v-this.pos[i+2])*7.8*r)*.84,this.pos[i]+=this.vel[i]*r*12,this.pos[i+1]+=this.vel[i+1]*r*12,this.pos[i+2]+=this.vel[i+2]*r*12,this.dirs[i]=this.pos[i]-o,this.dirs[i+1]=this.pos[i+1]-a,this.dirs[i+2]=.28,this.scales[e]=.95+.25*this.surgeEnergy}else if("SWORD_FLOW"===this.formation){let o=3*this.trailIdx[e],a=this.spiralBase[e]-5.2*t,s=this.ribbonR[e]+.7*n,l=this.trailHistory[o]+Math.cos(a)*s,h=this.trailHistory[o+1]+Math.sin(.82*a)*s*.76,u=this.trailHistory[o+2]+Math.sin(a)*s;this.vel[i]=(this.vel[i]+(l-this.pos[i])*9.2*r)*.82,this.vel[i+1]=(this.vel[i+1]+(h-this.pos[i+1])*9.2*r)*.82,this.vel[i+2]=(this.vel[i+2]+(u-this.pos[i+2])*9.2*r)*.82,this.pos[i]+=this.vel[i]*r*14,this.pos[i+1]+=this.vel[i+1]*r*14,this.pos[i+2]+=this.vel[i+2]*r*14;let c=this.vel[i],f=this.vel[i+1],m=this.vel[i+2];c*c+f*f+m*m<1e-5?(this.dirs[i]=1,this.dirs[i+1]=0,this.dirs[i+2]=0):(this.dirs[i]=c,this.dirs[i+1]=f,this.dirs[i+2]=m),this.scales[e]=.98+.22*this.surgeEnergy}else if("SPHERE"===this.formation){let h=this.fibThetaBase[e]+2.5*t,u=2.15+.09*Math.sin(3*t+l)+n,c=Math.sin(this.fibPhi[e]),f=o+u*c*Math.cos(h),m=a+u*c*Math.sin(h),v=s+u*Math.cos(this.fibPhi[e]);this.vel[i]=(this.vel[i]+(f-this.pos[i])*10.2*r)*.8,this.vel[i+1]=(this.vel[i+1]+(m-this.pos[i+1])*10.2*r)*.8,this.vel[i+2]=(this.vel[i+2]+(v-this.pos[i+2])*10.2*r)*.8,this.pos[i]+=this.vel[i]*r*13,this.pos[i+1]+=this.vel[i+1]*r*13,this.pos[i+2]+=this.vel[i+2]*r*13;let d=this.pos[i]-o,A=this.pos[i+2]-s;d*d+A*A<1e-5?(this.dirs[i]=1,this.dirs[i+1]=.15*Math.sin(2*t+l),this.dirs[i+2]=0):(this.dirs[i]=-A,this.dirs[i+1]=.15*Math.sin(2*t+l),this.dirs[i+2]=d),this.scales[e]=.95+.22*this.surgeEnergy}else if("VORTEX"===this.formation){let u=this.vortexHNorm[e],c=3.8*u,f=.95+(u+1)*1.45+.45*h+n,m=this.vortexArm[e]+22*this.normI[e]-t*(3.6+(1-u)*.9),v=o+Math.cos(m)*f,d=a+c+.2*Math.sin(2.5*t+l),A=s+Math.sin(m)*f;this.vel[i]=(this.vel[i]+(v-this.pos[i])*9.5*r)*.82,this.vel[i+1]=(this.vel[i+1]+(d-this.pos[i+1])*9.5*r)*.82,this.vel[i+2]=(this.vel[i+2]+(A-this.pos[i+2])*9.5*r)*.82,this.pos[i]+=this.vel[i]*r*13.5,this.pos[i+1]+=this.vel[i+1]*r*13.5,this.pos[i+2]+=this.vel[i+2]*r*13.5,this.dirs[i]=-Math.sin(m),this.dirs[i+1]=.55,this.dirs[i+2]=Math.cos(m),this.scales[e]=.96+.14*h+.24*this.surgeEnergy}else{let t=.35*o+this.colX[e],a=.2*s+this.colZ[e],n=1-Math.exp(-6*r);this.pos[i]+=(t-this.pos[i])*n,this.pos[i+2]+=(a-this.pos[i+2])*n,this.pos[i+1]+=this.riseSpeed[e]*(1+.9*this.surgeEnergy)*r,this.pos[i+1]>5.8&&(this.pos[i+1]=-5.8),this.dirs[i]=0,this.dirs[i+1]=1,this.dirs[i+2]=0,this.scales[e]=1.12+.16*h+.25*this.surgeEnergy}let u=this.dirs[i],c=this.dirs[i+1],f=this.dirs[i+2],m=Math.max(1e-6,Math.hypot(u,c,f)),v=u/m,d=c/m,A=1+d,p=f/m,b=-v;d<=-.9995&&(A=0,p=1,b=0);let g=1/Math.sqrt(Math.max(1e-10,A*A+p*p+0+b*b));A*=g;let F=(p*=g)*p,E=(b*=g)*b,x=p*b,y=A*p,R=A*b,T=this.scales[e],M=16*e;this.matrices[M+0]=(1-2*E)*T,this.matrices[M+1]=2*R*T,this.matrices[M+2]=2*x*T,this.matrices[M+3]=0,this.matrices[M+4]=-2*R*T,this.matrices[M+5]=(1-2*(F+E))*T,this.matrices[M+6]=2*y*T,this.matrices[M+7]=0,this.matrices[M+8]=2*x*T,this.matrices[M+9]=-2*y*T,this.matrices[M+10]=(1-2*F)*T,this.matrices[M+11]=0,this.matrices[M+12]=this.pos[i],this.matrices[M+13]=this.pos[i+1],this.matrices[M+14]=this.pos[i+2],this.matrices[M+15]=1}for(let e=0;e<320;e++){this.qiAngle[e]+=this.qiSpeed[e]*r;let i=this.qiRadius[e]+.25*Math.sin(1.4*t+this.qiPhase[e])+1.1*this.surgeEnergy,n=3*e;this.qiPos[n]=.55*o+Math.cos(this.qiAngle[e])*i,this.qiPos[n+1]=.55*a+this.qiYOffset[e]+.45*Math.sin(.9*t+this.qiPhase[e]),this.qiPos[n+2]=.55*s+Math.sin(this.qiAngle[e])*i}}buildQiBuffer(e){for(let t=0;t<320;t++){let r=3*t,i=8*t;this.qiBuffer[i+0]=this.qiPos[r],this.qiBuffer[i+1]=this.qiPos[r+1],this.qiBuffer[i+2]=this.qiPos[r+2];let o=t<160?e.midColor:e.tipColor;this.qiBuffer[i+3]=o[0],this.qiBuffer[i+4]=o[1],this.qiBuffer[i+5]=o[2],this.qiBuffer[i+6]=this.qiSizes[t]*(1+.45*this.surgeEnergy),this.qiBuffer[i+7]=this.qiPhase[t]}return this.qiBuffer}}function T({interactive:e=!1,formation:t="LOTUS",themeId:r="jade",swordCount:a=e?900:540,autoCycle:s=!e,paused:M=!1,surgeSignal:P=0,resetSignal:w=0,onFormationChange:S,className:L=""}){let C=(0,o.useRef)(null),[U,_]=(0,o.useState)("loading"),B=(0,o.useRef)({formation:t,themeId:r,swordCount:a,autoCycle:s,paused:M,onFormationChange:S});B.current={formation:t,themeId:r,swordCount:a,autoCycle:s,paused:M,onFormationChange:S};let I=(0,o.useRef)(null);return(0,o.useEffect)(()=>{P>0&&I.current?.triggerSurge()},[P]),(0,o.useEffect)(()=>{w>0&&I.current?.resetCamera()},[w]),(0,o.useEffect)(()=>{I.current?.applyTheme(r)},[r]),(0,o.useEffect)(()=>{I.current?.applySwordCount(a)},[a]),(0,o.useEffect)(()=>{let t,r,i,o,a,s,T,M=C.current;if(!M)return;let P=M.getContext("webgl2",{antialias:!0,alpha:!1});if(!P)return void _("fallback");let w=!1,S=(e,t)=>{let r=P.createShader(e);if(!r)throw Error("Shader creation failed");if(P.shaderSource(r,t),P.compileShader(r),!P.getShaderParameter(r,P.COMPILE_STATUS)){let e=P.getShaderInfoLog(r)||"Shader compile error";throw P.deleteShader(r),Error(e)}return r},L=(e,t)=>{let r=P.createProgram();if(!r)throw Error("Program creation failed");let i=S(P.VERTEX_SHADER,e),o=S(P.FRAGMENT_SHADER,t);if(P.attachShader(r,i),P.attachShader(r,o),P.linkProgram(r),P.deleteShader(i),P.deleteShader(o),!P.getProgramParameter(r,P.LINK_STATUS)){let e=P.getProgramInfoLog(r)||"Program link error";throw P.deleteProgram(r),Error(e)}return r};try{t=L(h,u),r=L(c,f),i=L(m,v),o=L(d,A),a=L(h,p),s=L(h,b),T=L(h,g)}catch{_("fallback");return}let U=new R(B.current.swordCount);U.formation=B.current.formation;let D=n[B.current.themeId],N=E(D),O=N.vertexCount,V=P.createVertexArray(),q=P.createBuffer(),H=P.createBuffer();P.bindVertexArray(V),P.bindBuffer(P.ARRAY_BUFFER,q),P.bufferData(P.ARRAY_BUFFER,N.data,P.STATIC_DRAW),P.enableVertexAttribArray(0),P.vertexAttribPointer(0,3,P.FLOAT,!1,40,0),P.enableVertexAttribArray(1),P.vertexAttribPointer(1,3,P.FLOAT,!1,40,12),P.enableVertexAttribArray(2),P.vertexAttribPointer(2,3,P.FLOAT,!1,40,24),P.enableVertexAttribArray(3),P.vertexAttribPointer(3,1,P.FLOAT,!1,40,36),P.bindBuffer(P.ARRAY_BUFFER,H),P.bufferData(P.ARRAY_BUFFER,U.matrices,P.DYNAMIC_DRAW);for(let e=0;e<4;e++){let t=4+e;P.enableVertexAttribArray(t),P.vertexAttribPointer(t,4,P.FLOAT,!1,64,16*e),P.vertexAttribDivisor(t,1)}let Y=function(){let e=F(42),t=new Float32Array(8e3);for(let r=0;r<1e3;r++){let i=8*r;t[i+0]=(2*e()-1)*24,t[i+1]=(2*e()-1)*16,t[i+2]=-4.5-18*e();let o=e();o>.68?(t[i+3]=.36,t[i+4]=.96,t[i+5]=.74):o>.54?(t[i+3]=1,t[i+4]=.86,t[i+5]=.48):(t[i+3]=.72,t[i+4]=.85,t[i+5]=1),t[i+6]=1.8+3.4*e(),t[i+7]=e()*Math.PI*2}return t}(),k=P.createVertexArray(),X=P.createBuffer();P.bindVertexArray(k),P.bindBuffer(P.ARRAY_BUFFER,X),P.bufferData(P.ARRAY_BUFFER,Y,P.STATIC_DRAW),P.enableVertexAttribArray(0),P.vertexAttribPointer(0,3,P.FLOAT,!1,32,0),P.enableVertexAttribArray(1),P.vertexAttribPointer(1,3,P.FLOAT,!1,32,12),P.enableVertexAttribArray(2),P.vertexAttribPointer(2,1,P.FLOAT,!1,32,24),P.enableVertexAttribArray(3),P.vertexAttribPointer(3,1,P.FLOAT,!1,32,28);let W=P.createVertexArray(),G=P.createBuffer();P.bindVertexArray(W),P.bindBuffer(P.ARRAY_BUFFER,G),P.bufferData(P.ARRAY_BUFFER,U.buildQiBuffer(D),P.DYNAMIC_DRAW),P.enableVertexAttribArray(0),P.vertexAttribPointer(0,3,P.FLOAT,!1,32,0),P.enableVertexAttribArray(1),P.vertexAttribPointer(1,3,P.FLOAT,!1,32,12),P.enableVertexAttribArray(2),P.vertexAttribPointer(2,1,P.FLOAT,!1,32,24),P.enableVertexAttribArray(3),P.vertexAttribPointer(3,1,P.FLOAT,!1,32,28);let z=e=>{let t=P.createVertexArray(),r=P.createBuffer();return P.bindVertexArray(t),P.bindBuffer(P.ARRAY_BUFFER,r),P.bufferData(P.ARRAY_BUFFER,e.data,P.STATIC_DRAW),P.enableVertexAttribArray(0),P.vertexAttribPointer(0,3,P.FLOAT,!1,20,0),P.enableVertexAttribArray(1),P.vertexAttribPointer(1,2,P.FLOAT,!1,20,12),{vao:t,vbo:r,count:e.vertexCount}},j=z(x(2.95,.11,140)),Q=z(x(2.2,.06,120)),Z=z(function(e=36){let t=[];for(let r=0;r<e;r++){let i=r/e*Math.PI*2,o=Math.cos(i),a=Math.sin(i),s=-a,n=r%3==0?.16:.085,l=r%3==0?.022:.014,h=2.58-n,u=2.58+n,c=r/e,f=h*o-s*l,m=h*a-o*l,v=h*o+s*l,d=h*a+o*l,A=u*o+s*l,p=u*a+o*l,b=u*o-s*l,g=u*a-o*l;t.push(f,m,0,c,0,v,d,0,c,1,A,p,0,c,1,f,m,0,c,0,A,p,0,c,1,b,g,0,c,0)}return{data:new Float32Array(t),vertexCount:t.length/5}}(36)),$=new Float32Array([-1,-1,0,0,1,-1,1,0,1,1,1,1,-1,-1,0,0,1,1,1,1,-1,1,0,1]),K=P.createVertexArray(),J=P.createBuffer();P.bindVertexArray(K),P.bindBuffer(P.ARRAY_BUFFER,J),P.bufferData(P.ARRAY_BUFFER,$,P.STATIC_DRAW),P.enableVertexAttribArray(0),P.vertexAttribPointer(0,2,P.FLOAT,!1,16,0),P.enableVertexAttribArray(1),P.vertexAttribPointer(1,2,P.FLOAT,!1,16,8),P.bindVertexArray(null);let ee=P.getExtension("EXT_color_buffer_float")||P.getExtension("EXT_color_buffer_half_float"),et=!0,er=null,ei=null,eo=null,ea=null,es=null,en=[null,null],el=[null,null],eh=0,eu=0,ec=()=>{[er,ea,...en].forEach(e=>e&&P.deleteFramebuffer(e)),[ei,es,...el].forEach(e=>e&&P.deleteTexture(e)),eo&&P.deleteRenderbuffer(eo),er=ea=null,ei=es=null,eo=null,en=[null,null],el=[null,null]},ef=(e,t,r,i)=>{let o=P.createFramebuffer(),a=P.createTexture();P.bindFramebuffer(P.FRAMEBUFFER,o),P.bindTexture(P.TEXTURE_2D,a),P.texImage2D(P.TEXTURE_2D,0,i?P.RGBA16F:P.RGBA8,e,t,0,P.RGBA,i?P.HALF_FLOAT:P.UNSIGNED_BYTE,null),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MIN_FILTER,P.LINEAR),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MAG_FILTER,P.LINEAR),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_WRAP_S,P.CLAMP_TO_EDGE),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_WRAP_T,P.CLAMP_TO_EDGE),P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,a,0);let s=null;return r&&(s=P.createRenderbuffer(),P.bindRenderbuffer(P.RENDERBUFFER,s),P.renderbufferStorage(P.RENDERBUFFER,P.DEPTH_COMPONENT24,e,t),P.framebufferRenderbuffer(P.FRAMEBUFFER,P.DEPTH_ATTACHMENT,P.RENDERBUFFER,s)),{fbo:o,tex:a,rbo:s,ok:P.checkFramebufferStatus(P.FRAMEBUFFER)===P.FRAMEBUFFER_COMPLETE}},em=()=>{let e=Math.min(window.devicePixelRatio||1,2),t=M.getBoundingClientRect(),r=Math.max(1,Math.floor(t.width*e)),i=Math.max(1,Math.floor(t.height*e));(M.width!==r||M.height!==i)&&(M.width=r,M.height=i),(r!==eh||i!==eu)&&((e,t)=>{ec();let r=Math.max(1,(eh=Math.max(1,e))>>1),i=Math.max(1,(eu=Math.max(1,t))>>1),o=!!ee,a=ef(eh,eu,!0,o),s=ef(r,i,!1,o),n=ef(r,i,!1,o),l=ef(r,i,!1,o);if(er=a.fbo,ei=a.tex,eo=a.rbo,ea=s.fbo,es=s.tex,en=[n.fbo,l.fbo],el=[n.tex,l.tex],a.ok&&s.ok&&n.ok&&l.ok)et=!0;else if(o){ec();let e=ef(eh,eu,!0,!1),t=ef(r,i,!1,!1),o=ef(r,i,!1,!1),a=ef(r,i,!1,!1);er=e.fbo,ei=e.tex,eo=e.rbo,ea=t.fbo,es=t.tex,en=[o.fbo,a.fbo],el=[o.tex,a.tex],et=e.ok&&t.ok&&o.ok&&a.ok}else et=!1;P.bindFramebuffer(P.FRAMEBUFFER,null)})(r,i)};em();let ev=new ResizeObserver(em);ev.observe(M),window.addEventListener("resize",em);let ed=0,eA=.08,ep=e?11.2:9.4,eb=!1,eg=0,eF=0;I.current={triggerSurge:()=>U.triggerSurge(),resetCamera:()=>{ed=0,eA=.08,ep=e?11.2:9.4,U.pointerActive=!1},applyTheme:e=>{let t=E(D=n[e]);O=t.vertexCount,P.bindBuffer(P.ARRAY_BUFFER,q),P.bufferData(P.ARRAY_BUFFER,t.data,P.STATIC_DRAW)},applySwordCount:e=>{U.setSwordCount(e),P.bindBuffer(P.ARRAY_BUFFER,H),P.bufferData(P.ARRAY_BUFFER,U.matrices,P.DYNAMIC_DRAW)}};let eE=e=>e.preventDefault(),ex=e=>{eg=e.clientX,eF=e.clientY,2===e.button||e.shiftKey?(eb=!0,M.setPointerCapture(e.pointerId)):0===e.button&&U.triggerSurge()},ey=e=>{if(eb){let t=e.clientX-eg,r=e.clientY-eF;ed+=.0065*t,eA=Math.max(-1.15,Math.min(1.15,eA+.0065*r))}else{let t=M.getBoundingClientRect(),r=((e.clientX-t.left)/Math.max(1,t.width)-.5)*14,i=(.5-(e.clientY-t.top)/Math.max(1,t.height))*8.5;U.pointerActive=!0,U.focusTarget[0]=r,U.focusTarget[1]=i,U.focusTarget[2]=0}eg=e.clientX,eF=e.clientY},eR=()=>{eb=!1},eT=()=>{eb=!1,U.pointerActive=!1},eM=e=>{e.preventDefault(),ep=Math.max(5.5,Math.min(22,ep*Math.pow(1.0014,e.deltaY)))};e&&(M.addEventListener("contextmenu",eE),M.addEventListener("pointerdown",ex),M.addEventListener("pointermove",ey),M.addEventListener("pointerup",eR),M.addEventListener("pointercancel",eR),M.addEventListener("pointerleave",eT),M.addEventListener("wheel",eM,{passive:!1}));let eP={tint:P.getUniformLocation(t,"uTint"),time:P.getUniformLocation(t,"uTime"),focusNdc:P.getUniformLocation(t,"uFocusNdc")},ew={viewProj:P.getUniformLocation(i,"uViewProj"),pixelRatio:P.getUniformLocation(i,"uPixelRatio"),time:P.getUniformLocation(i,"uTime"),intensity:P.getUniformLocation(i,"uIntensity")},eS={viewProj:P.getUniformLocation(r,"uViewProj"),camPos:P.getUniformLocation(r,"uCamPos"),time:P.getUniformLocation(r,"uTime"),surge:P.getUniformLocation(r,"uSurge")},eL={mvp:P.getUniformLocation(o,"uMVP"),color:P.getUniformLocation(o,"uColor"),time:P.getUniformLocation(o,"uTime"),alpha:P.getUniformLocation(o,"uAlpha"),runeMode:P.getUniformLocation(o,"uRuneMode")},eC={scene:P.getUniformLocation(a,"uScene"),threshold:P.getUniformLocation(a,"uThreshold")},eU={image:P.getUniformLocation(s,"uImage"),direction:P.getUniformLocation(s,"uDirection")},e_={scene:P.getUniformLocation(T,"uScene"),bloom:P.getUniformLocation(T,"uBloom"),bloomStrength:P.getUniformLocation(T,"uBloomStrength")},eB=(e,t,r,i,o,a,s,n)=>{let l=Math.cos(o),h=Math.sin(o),u=Math.cos(a),c=Math.sin(a),f=Math.cos(s),m=Math.sin(s);return y(e,new Float32Array([(u*f+c*h*m)*n,l*m*n,(-c*f+u*h*m)*n,0,(-u*m+c*h*f)*n,l*f*n,(c*m+u*h*f)*n,0,c*l*n,-h*n,u*l*n,0,t,r,i,1]))},eI=performance.now(),eD=0,eN=0,eO=0;_("ready");let eV=n=>{var h,u;let c,f,m,v,d,A,p,b,g,F,E,x,R,M;if(w)return;let S=Math.min(.05,Math.max(1e-4,(n-eI)/1e3));eI=n;let{formation:L,autoCycle:C,paused:_,onFormationChange:I}=B.current;if(L===U.formation||C||(U.formation=L),!_){if(eD+=S,C){if((eN+=S)>=(e?8.5:5.5)){eN=0;let e=l.indexOf(U.formation),t=l[(e+1)%l.length];U.formation=t,U.triggerSurge(),I?.(t)}}else L!==U.formation&&(U.formation=L);U.step(S,eD)}let N=Math.min(window.devicePixelRatio||1,2),q=ep*Math.cos(eA)*Math.sin(ed),Y=ep*Math.sin(eA),X=ep*Math.cos(eA)*Math.cos(ed),z=y((h=eh/Math.max(1,eu),f=-1/99.9,new Float32Array([(c=1/Math.tan(48*Math.PI/360))/Math.max(h,1e-4),0,0,0,0,c,0,0,0,0,100.1*f,-1,0,0,20*f,0])),(u=[q,Y,X],m=0-u[0],v=0-u[1],A=Math.hypot(m,v,d=0-u[2])||1e-6,g=0,E=Math.hypot(b=-(p=[m/A,v/A,d/A])[2],0,F=p[0])||1e-6,b/=E,x=(g/=E)*p[2]-(F/=E)*p[1],R=F*p[0]-b*p[2],M=b*p[1]-g*p[0],new Float32Array([b,x,-p[0],0,g,R,-p[1],0,F,M,-p[2],0,-(b*u[0]+g*u[1]+F*u[2]),-(x*u[0]+R*u[1]+M*u[2]),p[0]*u[0]+p[1]*u[1]+p[2]*u[2],1])));P.bindFramebuffer(P.FRAMEBUFFER,et?er:null),P.viewport(0,0,eh,eu),P.clearColor(.008,.014,.024,1),P.clear(P.COLOR_BUFFER_BIT|P.DEPTH_BUFFER_BIT),P.disable(P.DEPTH_TEST),P.depthMask(!1),P.disable(P.BLEND),P.useProgram(t),P.uniform3fv(eP.tint,D.nebulaTint),P.uniform1f(eP.time,eD),P.uniform2f(eP.focusNdc,Math.max(-.85,Math.min(.85,.11*U.smoothFocus[0])),Math.max(-.85,Math.min(.85,.16*U.smoothFocus[1]))),P.bindVertexArray(K),P.drawArrays(P.TRIANGLES,0,6),P.enable(P.BLEND),P.blendFunc(P.SRC_ALPHA,P.ONE),P.useProgram(i),P.uniformMatrix4fv(ew.viewProj,!1,z),P.uniform1f(ew.pixelRatio,N),P.uniform1f(ew.time,eD),P.uniform1f(ew.intensity,.85),P.bindVertexArray(k),P.drawArrays(P.POINTS,0,1e3);let $=U.buildQiBuffer(D);P.bindBuffer(P.ARRAY_BUFFER,G),P.bufferSubData(P.ARRAY_BUFFER,0,$),P.uniform1f(ew.intensity,1.65),P.bindVertexArray(W),P.drawArrays(P.POINTS,0,320),P.depthMask(!0),P.enable(P.DEPTH_TEST),P.disable(P.BLEND),P.bindBuffer(P.ARRAY_BUFFER,H),P.bufferSubData(P.ARRAY_BUFFER,0,U.matrices),P.useProgram(r),P.uniformMatrix4fv(eS.viewProj,!1,z),P.uniform3f(eS.camPos,q,Y,X),P.uniform1f(eS.time,eD),P.uniform1f(eS.surge,U.surgeEnergy),P.bindVertexArray(V),P.drawArraysInstanced(P.TRIANGLES,0,O,U.count),P.enable(P.BLEND),P.blendFunc(P.SRC_ALPHA,P.ONE),P.depthMask(!1),P.useProgram(o);let J=(U.pointerActive?.52:.28)+.45*U.surgeEnergy;P.uniform1f(eL.time,1.4*eD),P.uniform1f(eL.alpha,Math.min(1,J)),P.uniform1f(eL.runeMode,0);let ee=.14+.18*U.surgeEnergy;if(P.uniformMatrix4fv(eL.mvp,!1,eB(z,U.smoothFocus[0],U.smoothFocus[1],U.smoothFocus[2],.45,.6*eD,1.9*eD,ee)),P.uniform3fv(eL.color,D.haloInner),P.bindVertexArray(Q.vao),P.drawArrays(P.TRIANGLES,0,Q.count),P.uniformMatrix4fv(eL.mvp,!1,eB(z,U.smoothFocus[0],U.smoothFocus[1],U.smoothFocus[2],-.55,-(.45*eD),-(2.4*eD),.72*ee)),P.uniform3fv(eL.color,D.haloOuter),P.drawArrays(P.TRIANGLES,0,Q.count),U.haloScale>.02){let e=.35*U.smoothFocus[0],t=.38*Math.PI;P.uniform1f(eL.time,eD),P.uniform1f(eL.alpha,Math.min(1,U.haloScale)),P.uniformMatrix4fv(eL.mvp,!1,eB(z,e,3.7,-1.2,t,0,.45*eD,U.haloScale)),P.uniform3fv(eL.color,D.haloOuter),P.uniform1f(eL.runeMode,0),P.bindVertexArray(j.vao),P.drawArrays(P.TRIANGLES,0,j.count),P.uniformMatrix4fv(eL.mvp,!1,eB(z,e,3.7,-1.2,t,0,-(.75*eD),U.haloScale)),P.uniform3fv(eL.color,D.haloInner),P.bindVertexArray(Q.vao),P.drawArrays(P.TRIANGLES,0,Q.count),P.uniformMatrix4fv(eL.mvp,!1,eB(z,e,3.7,-1.2,t,0,.25*eD,U.haloScale)),P.uniform3fv(eL.color,D.haloOuter),P.uniform1f(eL.runeMode,1),P.bindVertexArray(Z.vao),P.drawArrays(P.TRIANGLES,0,Z.count)}if(P.depthMask(!0),P.disable(P.BLEND),et){let e=Math.max(1,eh>>1),t=Math.max(1,eu>>1);P.disable(P.DEPTH_TEST),P.viewport(0,0,e,t),P.bindFramebuffer(P.FRAMEBUFFER,ea),P.useProgram(a),P.activeTexture(P.TEXTURE0),P.bindTexture(P.TEXTURE_2D,ei),P.uniform1i(eC.scene,0),P.uniform1f(eC.threshold,.52),P.bindVertexArray(K),P.drawArrays(P.TRIANGLES,0,6),P.useProgram(s),P.uniform1i(eU.image,0);let r=es;for(let e=0;e<4;e++){let t=e%2;P.bindFramebuffer(P.FRAMEBUFFER,en[t]),P.uniform2f(eU.direction,+(0===t),+(0!==t)),P.bindTexture(P.TEXTURE_2D,r),P.drawArrays(P.TRIANGLES,0,6),r=el[t]}P.bindFramebuffer(P.FRAMEBUFFER,null),P.viewport(0,0,eh,eu),P.useProgram(T),P.activeTexture(P.TEXTURE0),P.bindTexture(P.TEXTURE_2D,ei),P.uniform1i(e_.scene,0),P.activeTexture(P.TEXTURE1),P.bindTexture(P.TEXTURE_2D,r),P.uniform1i(e_.bloom,1),P.uniform1f(e_.bloomStrength,1.05),P.drawArrays(P.TRIANGLES,0,6)}P.bindVertexArray(null),eO=requestAnimationFrame(eV)};return eO=requestAnimationFrame(eV),()=>{w=!0,I.current=null,cancelAnimationFrame(eO),ev.disconnect(),window.removeEventListener("resize",em),e&&(M.removeEventListener("contextmenu",eE),M.removeEventListener("pointerdown",ex),M.removeEventListener("pointermove",ey),M.removeEventListener("pointerup",eR),M.removeEventListener("pointercancel",eR),M.removeEventListener("pointerleave",eT),M.removeEventListener("wheel",eM)),ec(),[t,r,i,o,a,s,T].forEach(e=>P.deleteProgram(e)),[V,k,W,j.vao,Q.vao,Z.vao,K].forEach(e=>P.deleteVertexArray(e)),[q,H,X,G,j.vbo,Q.vbo,Z.vbo,J].forEach(e=>P.deleteBuffer(e))}},[e]),(0,i.jsxs)("div",{className:`relative h-full w-full overflow-hidden bg-[#020509] ${L}`,children:[(0,i.jsx)("canvas",{ref:C,className:`block h-full w-full transition-opacity duration-500 ${"ready"===U?"opacity-100":"opacity-0"} ${e?"cursor-crosshair touch-none":"pointer-events-none"}`}),"fallback"===U&&(0,i.jsx)("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(52,211,153,0.22),#020509_70%)]",children:(0,i.jsx)("span",{className:"rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 text-xs text-white/80",children:"Myriad Swords \xb7 WebGL2 3D Swarm"})})]})}}}]);