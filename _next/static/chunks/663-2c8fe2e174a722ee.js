"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[663],{1663:(e,t,o)=>{o.d(t,{A:()=>c});var a=o(5155),r=o(2115);let i=`#version 300 es
precision highp float;
layout(location = 0) in vec3 a_pos;
layout(location = 1) in vec3 a_normal;
layout(location = 2) in vec2 a_uv;
layout(location = 3) in float a_part;
layout(location = 4) in float a_seed;
layout(location = 5) in float a_growth;

uniform mat4 u_mvp;
uniform float u_time;
uniform float u_sway;

out vec3 v_world_pos;
out vec3 v_normal;
out vec2 v_uv;
out float v_part;
out float v_seed;

void main() {
  float h = max(a_pos.y + 1.15, 0.0);
  float sx = sin(u_time * 1.15 + h * 1.6 + a_seed * 4.0) * 0.008 * h * u_sway;
  float sz = cos(u_time * 0.90 + h * 1.3 + a_seed * 2.5) * 0.006 * h * u_sway;
  vec3 pos = a_pos + vec3(sx, 0.0, sz);
  v_world_pos = pos;
  v_normal = normalize(a_normal);
  v_uv = a_uv;
  v_part = a_part;
  v_seed = a_seed;
  gl_Position = u_mvp * vec4(pos, 1.0);
}`,s=`#version 300 es
precision highp float;
in vec3 v_world_pos;
in vec3 v_normal;
in vec2 v_uv;
in float v_part;
in float v_seed;

uniform vec3 u_cam_pos;
uniform float u_solid_mix;
uniform float u_wire_mode;

out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float papillae_spots(vec2 uv, float seed) {
  float zone_u = smoothstep(0.08, 0.18, uv.x) * (1.0 - smoothstep(0.42, 0.65, uv.x));
  float zone_v = 1.0 - smoothstep(0.20, 0.56, abs(uv.y));
  float zone = zone_u * zone_v;
  if (zone <= 0.001) return 0.0;
  vec2 p = vec2(uv.x * 26.0 + seed * 17.3, uv.y * 16.0 + seed * 9.7);
  vec2 cell = floor(p);
  vec2 f = fract(p) - 0.5;
  float spot = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = cell + vec2(float(i), float(j));
      float rnd = hash21(g);
      if (rnd > 0.46) {
        vec2 jitter = vec2(hash21(g + 3.1), hash21(g + 7.7)) - 0.5;
        vec2 d = (vec2(float(i), float(j)) + jitter * 0.65) - f;
        d.x *= 0.62;
        float r = 0.13 + 0.11 * hash21(g + 13.4);
        spot = max(spot, smoothstep(r, r * 0.35, length(d)));
      }
    }
  }
  return spot * zone;
}

void main() {
  vec3 N = normalize(v_normal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(u_cam_pos - v_world_pos);

  vec3 L_key = normalize(vec3(0.55, 0.72, 0.78));
  vec3 L_rim = normalize(vec3(-0.48, 0.68, -0.82));
  vec3 L_fill = normalize(vec3(-0.72, -0.20, 0.48));

  float ndl_fill = max(dot(N, L_fill), 0.0);
  float wrap_key = clamp((dot(N, L_key) + 0.42) / 1.42, 0.0, 1.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

  vec3 H_key = normalize(L_key + N * 0.38);
  float sss_key = pow(clamp(dot(V, -H_key), 0.0, 1.0), 3.0);
  vec3 H_rim = normalize(L_rim + N * 0.35);
  float sss_rim = pow(clamp(dot(V, -H_rim), 0.0, 1.0), 2.4);

  vec3 albedo = vec3(0.8);
  vec3 sss_color = vec3(0.95, 0.32, 0.58);
  float sss_strength = 0.2;
  float spec_power = 28.0;
  float spec_strength = 0.18;
  float alpha = 1.0;

  float u = v_uv.x;
  float v = v_uv.y;

  if (v_part < 0.5) {
    float striation = 0.5 + 0.5 * sin(v * 18.0 + u * 4.0);
    albedo = mix(vec3(0.08, 0.12, 0.03), vec3(0.24, 0.31, 0.09), striation * 0.45 + 0.25);
    albedo = mix(albedo, vec3(0.56, 0.66, 0.24), smoothstep(0.75, 1.0, u) * 0.55);
    sss_color = vec3(0.32, 0.44, 0.12);
    sss_strength = 0.14;
    spec_power = 36.0;
    spec_strength = 0.26;
  } else if (v_part < 1.5) {
    float midrib = exp(-pow(abs(v) / 0.075, 2.0)) * (1.0 - u * 0.60);
    float veins = 0.5 + 0.5 * cos(v * 44.0);
    vec3 top_col = mix(vec3(0.025, 0.075, 0.022), vec3(0.09, 0.21, 0.06), veins * 0.42);
    vec3 back_col = vec3(0.11, 0.20, 0.07);
    albedo = gl_FrontFacing ? top_col : back_col;
    albedo = mix(albedo, vec3(0.36, 0.48, 0.16), midrib * 0.65);
    albedo = mix(albedo, vec3(0.42, 0.17, 0.10), smoothstep(0.86, 0.99, u) * 0.62);
    sss_color = vec3(0.24, 0.42, 0.12);
    sss_strength = 0.28;
    spec_power = 48.0;
    spec_strength = gl_FrontFacing ? 0.58 : 0.16;
  } else if (v_part < 2.5) {
    float abs_v = abs(v);
    float center_band = 1.0 - smoothstep(0.14, 0.84, abs_v);
    float edge_white = clamp(smoothstep(0.64, 0.93, abs_v) + smoothstep(0.85, 0.99, u) * 0.42, 0.0, 1.0);
    vec3 rich_pink = mix(vec3(0.88, 0.16, 0.46), vec3(0.95, 0.26, 0.56), v_seed);
    vec3 soft_blush = vec3(0.99, 0.66, 0.80);
    vec3 cream_white = vec3(0.99, 0.96, 0.97);
    float vein_wave = 0.5 + 0.5 * sin(abs_v * 64.0 + sin(u * 6.0) * 0.7);
    vec3 base_pink = mix(soft_blush, rich_pink, center_band * (0.72 + 0.26 * vein_wave));
    base_pink = mix(base_pink, rich_pink * 1.06, smoothstep(0.16, 0.54, u) * (1.0 - smoothstep(0.66, 0.95, u)) * 0.34);
    albedo = mix(base_pink, cream_white, edge_white);
    float throat_mask = (1.0 - smoothstep(0.05, 0.26, u)) * (1.0 - smoothstep(0.12, 0.64, abs_v));
    float central_nectary = exp(-pow(abs_v / 0.085, 2.0)) * (1.0 - smoothstep(0.14, 0.44, u));
    albedo = mix(albedo, vec3(0.74, 0.83, 0.32), clamp(throat_mask * 0.94 + central_nectary * 0.62, 0.0, 1.0));
    float spots = gl_FrontFacing ? papillae_spots(v_uv, v_seed) : papillae_spots(v_uv, v_seed) * 0.12;
    albedo = mix(albedo, vec3(0.48, 0.015, 0.16), spots * 0.92);
    float micro_bump = vein_wave * 0.035 + spots * 0.08;
    vec3 surf_t = normalize(dFdx(v_world_pos) * dFdx(micro_bump) + dFdy(v_world_pos) * dFdy(micro_bump) + vec3(1e-6));
    N = normalize(N - surf_t * 0.14);
    albedo *= mix(0.46, 1.0, smoothstep(0.0, 0.24, u));
    sss_color = mix(vec3(1.00, 0.34, 0.60), vec3(0.99, 0.78, 0.88), edge_white);
    sss_strength = 0.68;
    spec_power = mix(26.0, 46.0, spots);
    spec_strength = mix(0.22, 0.44, spots);
    alpha = u_wire_mode > 0.5 ? max(u_solid_mix, 0.16) : max(u_solid_mix, 0.08);
  } else if (v_part < 3.5) {
    float keel = 0.5 + 0.5 * cos(v * 3.14159);
    float groove = pow(1.0 - keel, 1.5);
    albedo = mix(vec3(0.92, 0.72, 0.52), vec3(0.84, 0.38, 0.46), keel * smoothstep(0.14, 0.85, u) * 0.88);
    albedo = mix(albedo, vec3(0.76, 0.78, 0.46), groove * 0.55);
    albedo = mix(vec3(0.56, 0.66, 0.24), albedo, smoothstep(0.05, 0.40, u));
    albedo = mix(albedo, vec3(0.58, 0.66, 0.28), smoothstep(0.88, 0.99, u) * 0.65);
    sss_color = vec3(0.96, 0.52, 0.52);
    sss_strength = 0.44;
    spec_power = 32.0;
    spec_strength = 0.28;
    alpha = max(u_solid_mix, 0.12);
  } else if (v_part < 4.5) {
    albedo = mix(vec3(0.70, 0.78, 0.38), vec3(0.97, 0.84, 0.86), smoothstep(0.08, 0.65, u));
    sss_color = vec3(0.98, 0.70, 0.75);
    sss_strength = 0.35;
    spec_power = 30.0;
    spec_strength = 0.22;
  } else if (v_part < 5.5) {
    float dust = 0.5 + 0.5 * sin(v * 14.0 + u * 22.0);
    albedo = mix(vec3(0.34, 0.03, 0.04), vec3(0.54, 0.14, 0.08), dust * 0.35);
    sss_color = vec3(0.55, 0.10, 0.06);
    sss_strength = 0.10;
    spec_power = 18.0;
    spec_strength = 0.18;
  } else {
    albedo = vec3(0.68, 0.82, 0.34);
    sss_color = vec3(0.75, 0.88, 0.42);
    sss_strength = 0.30;
    spec_power = 36.0;
    spec_strength = 0.28;
  }

  vec3 H_spec = normalize(L_key + V);
  float spec = pow(max(dot(N, H_spec), 0.0), spec_power) * spec_strength;
  vec3 color = albedo * 0.11
    + albedo * wrap_key * vec3(1.06, 0.99, 0.97) * 0.96
    + albedo * ndl_fill * vec3(0.38, 0.30, 0.44) * 0.24
    + sss_color * fresnel * 0.34
    + sss_color * (sss_key * 0.58 + sss_rim * 0.82) * sss_strength
    + vec3(1.0, 0.96, 0.97) * spec;

  color = (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14);
  fragColor = vec4(clamp(color, 0.0, 1.0), alpha);
}`,l=`#version 300 es
precision highp float;
layout(location = 0) in vec3 a_pos;
layout(location = 2) in vec2 a_uv;
layout(location = 3) in float a_part;
layout(location = 4) in float a_seed;
uniform mat4 u_mvp;
uniform float u_time;
uniform float u_sway;
out vec2 v_uv;
out float v_part;
void main() {
  float h = max(a_pos.y + 1.15, 0.0);
  float sx = sin(u_time * 1.15 + h * 1.6 + a_seed * 4.0) * 0.008 * h * u_sway;
  float sz = cos(u_time * 0.90 + h * 1.3 + a_seed * 2.5) * 0.006 * h * u_sway;
  v_uv = a_uv;
  v_part = a_part;
  gl_Position = u_mvp * vec4(a_pos + vec3(sx, 0.0, sz), 1.0);
}`,n=`#version 300 es
precision highp float;
in vec2 v_uv;
in float v_part;
uniform float u_wire_alpha;
out vec4 fragColor;
void main() {
  vec3 col = mix(vec3(0.95, 0.56, 0.74), vec3(0.98, 0.88, 0.92), smoothstep(0.2, 0.95, v_uv.x));
  if (v_part > 2.5 && v_part < 3.5) {
    col = mix(vec3(0.75, 0.86, 0.54), vec3(0.96, 0.68, 0.76), smoothstep(0.15, 0.85, v_uv.x));
  }
  fragColor = vec4(col, u_wire_alpha);
}`;function c({interactive:e=!1,autoRotate:t=!0,paused:o=!1,wireMode:_=!1,resetSignal:v=0,className:m=""}){let f=(0,r.useRef)(null),[p,u]=(0,r.useState)("loading"),d=(0,r.useRef)({autoRotate:t,paused:o,wireMode:_});d.current={autoRotate:t,paused:o,wireMode:_};let h=(0,r.useRef)(null);return(0,r.useEffect)(()=>{v>0&&h.current?.()},[v]),(0,r.useEffect)(()=>{let t,o,a=f.current;if(!a)return;let r=a.getContext("webgl2",{antialias:!0,alpha:!1});if(!r)return void u("fallback");let c=!1,_=new AbortController,v=(e,t)=>{let o=r.createShader(e);if(!o)throw Error("Unable to create WebGL shader");if(r.shaderSource(o,t),r.compileShader(o),!r.getShaderParameter(o,r.COMPILE_STATUS)){let e=r.getShaderInfoLog(o)||"Shader compile error";throw r.deleteShader(o),Error(e)}return o},m=(e,t)=>{let o=r.createProgram();if(!o)throw Error("Unable to create WebGL program");let a=v(r.VERTEX_SHADER,e),i=v(r.FRAGMENT_SHADER,t);if(r.attachShader(o,a),r.attachShader(o,i),r.linkProgram(o),r.deleteShader(a),r.deleteShader(i),!r.getProgramParameter(o,r.LINK_STATUS)){let e=r.getProgramInfoLog(o)||"Program link error";throw r.deleteProgram(o),Error(e)}return o};try{t=m(i,s),o=m(l,n)}catch{u("fallback");return}let p=r.createVertexArray(),b=r.createBuffer(),g=r.createBuffer(),w=r.createBuffer();r.bindVertexArray(p),r.bindBuffer(r.ARRAY_BUFFER,b),[[0,3,0],[1,3,12],[2,2,24],[3,1,32],[4,1,36],[5,1,40]].forEach(([e,t,o])=>{r.enableVertexAttribArray(e),r.vertexAttribPointer(e,t,r.FLOAT,!1,44,o)}),r.bindVertexArray(null);let x={mvp:r.getUniformLocation(t,"u_mvp"),camPos:r.getUniformLocation(t,"u_cam_pos"),time:r.getUniformLocation(t,"u_time"),sway:r.getUniformLocation(t,"u_sway"),solidMix:r.getUniformLocation(t,"u_solid_mix"),wireMode:r.getUniformLocation(t,"u_wire_mode")},y={mvp:r.getUniformLocation(o,"u_mvp"),time:r.getUniformLocation(o,"u_time"),sway:r.getUniformLocation(o,"u_sway"),wireAlpha:r.getUniformLocation(o,"u_wire_alpha")},E=0,A=0,L=e?3.45:3.05,M=e?[0,.24,.04]:[0,.26,.04],R=4,F=7,k=L,N=[...M],U=4,S=7,P=L,B=[...M];h.current=()=>{U=4,S=7,P=L,B=[...M]};let T=()=>{let e=Math.min(window.devicePixelRatio||1,2),t=a.getBoundingClientRect(),o=Math.max(1,Math.floor(t.width*e)),i=Math.max(1,Math.floor(t.height*e));(a.width!==o||a.height!==i)&&(a.width=o,a.height=i),r.viewport(0,0,a.width,a.height)};T();let z=new ResizeObserver(T);z.observe(a),window.addEventListener("resize",T);let I=null,C=0,D=0,j=e=>e.preventDefault(),V=e=>{a.setPointerCapture(e.pointerId),C=e.clientX,D=e.clientY,I=2===e.button||e.shiftKey?"pan":"orbit"},Y=e=>{if(!I)return;let t=e.clientX-C,o=e.clientY-D;if(C=e.clientX,D=e.clientY,"orbit"===I)U-=.42*t,S=Math.max(-80,Math.min(80,S+.36*o));else{let e=R*Math.PI/180,a=F*Math.PI/180,r=[-Math.cos(a)*Math.sin(e),-Math.sin(a),-Math.cos(a)*Math.cos(e)],i=[r[2],0,-r[0]],s=Math.hypot(...i)||1;i[0]/=s,i[2]/=s;let l=[i[1]*r[2]-i[2]*r[1],i[2]*r[0]-i[0]*r[2],i[0]*r[1]-i[1]*r[0]],n=.0014*k;for(let e=0;e<3;e++)B[e]=Math.max(-2.2,Math.min(2.2,B[e]-i[e]*t*n+l[e]*o*n))}},H=()=>{I=null},G=e=>{e.preventDefault(),P=Math.max(.85,Math.min(7.2,P*Math.pow(1.0014,e.deltaY)))};e&&(a.addEventListener("contextmenu",j),a.addEventListener("pointerdown",V),a.addEventListener("pointermove",Y),a.addEventListener("pointerup",H),a.addEventListener("pointercancel",H),a.addEventListener("wheel",G,{passive:!1})),fetch("/assets/lilium-mesh.bin",{signal:_.signal}).then(e=>{if(!e.ok)throw Error("Failed to load mesh");return e.arrayBuffer()}).then(e=>{if(c)return;let t=new Uint32Array(e,0,3),o=t[0];E=t[1],A=t[2];let a=11*o*4,i=4*E,s=new Float32Array(e,12,11*o),l=new Uint32Array(e,12+a,E),n=new Uint32Array(e,12+a+i,A);r.bindVertexArray(p),r.bindBuffer(r.ARRAY_BUFFER,b),r.bufferData(r.ARRAY_BUFFER,s,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,g),r.bufferData(r.ELEMENT_ARRAY_BUFFER,l,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,w),r.bufferData(r.ELEMENT_ARRAY_BUFFER,n,r.STATIC_DRAW),r.bindVertexArray(null),u("ready")}).catch(()=>{c||u("fallback")});let O=performance.now(),W=0,X=0,$=e=>{if(c)return;let i=Math.min(.05,(e-O)/1e3);O=e;let{autoRotate:s,paused:l,wireMode:n}=d.current;!l&&(W+=i,s&&"orbit"!==I&&(U+=13*i)),R+=(U-R)*.16,F+=(S-F)*.16,k+=(P-k)*.16;for(let e=0;e<3;e++)N[e]+=(B[e]-N[e])*.16;if(r.clearColor(.012,.011,.016,1),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),r.enable(r.DEPTH_TEST),r.enable(r.BLEND),r.blendFunc(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA),E>0){var _;let e,i,s,c,v,m,f,u=R*Math.PI/180,d=F*Math.PI/180,h=[N[0]+k*Math.cos(d)*Math.sin(u),N[1]+k*Math.sin(d),N[2]+k*Math.cos(d)*Math.cos(u)],b=function(e,t){let o=new Float32Array(16);for(let a=0;a<4;a++)for(let r=0;r<4;r++)o[4*a+r]=e[0+r]*t[4*a+0]+e[4+r]*t[4*a+1]+e[8+r]*t[4*a+2]+e[12+r]*t[4*a+3];return o}((_=Math.max(.1,a.width/Math.max(1,a.height)),i=-1/39.92,new Float32Array([(e=1/Math.tan(38*Math.PI/360))/_,0,0,0,0,e,0,0,0,0,40.08*i,-1,0,0,6.4*i,0])),(c=Math.hypot(...s=[N[0]-h[0],N[1]-h[1],N[2]-h[2]])||1e-6,s[0]/=c,s[1]/=c,s[2]/=c,m=Math.hypot(...v=[0*s[1]-s[2],0*s[2]-0*s[0],s[0]-0*s[1]])||1e-6,v[0]/=m,v[1]/=m,v[2]/=m,f=[v[1]*s[2]-v[2]*s[1],v[2]*s[0]-v[0]*s[2],v[0]*s[1]-v[1]*s[0]],new Float32Array([v[0],f[0],-s[0],0,v[1],f[1],-s[1],0,v[2],f[2],-s[2],0,-(v[0]*h[0]+v[1]*h[1]+v[2]*h[2]),-(f[0]*h[0]+f[1]*h[1]+f[2]*h[2]),s[0]*h[0]+s[1]*h[1]+s[2]*h[2],1]))),L=.62*!!n;r.bindVertexArray(p),r.useProgram(t),r.uniformMatrix4fv(x.mvp,!1,b),r.uniform3fv(x.camPos,h),r.uniform1f(x.time,W),r.uniform1f(x.sway,+!l),r.uniform1f(x.solidMix,n?.24:1),r.uniform1f(x.wireMode,+!!n),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,g),r.drawElements(r.TRIANGLES,E,r.UNSIGNED_INT,0),L>.02&&A>0&&(r.depthMask(!1),r.useProgram(o),r.uniformMatrix4fv(y.mvp,!1,b),r.uniform1f(y.time,W),r.uniform1f(y.sway,+!l),r.uniform1f(y.wireAlpha,L),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,w),r.drawElements(r.LINES,A,r.UNSIGNED_INT,0),r.depthMask(!0)),r.bindVertexArray(null)}X=requestAnimationFrame($)};return X=requestAnimationFrame($),()=>{c=!0,_.abort(),cancelAnimationFrame(X),z.disconnect(),window.removeEventListener("resize",T),e&&(a.removeEventListener("contextmenu",j),a.removeEventListener("pointerdown",V),a.removeEventListener("pointermove",Y),a.removeEventListener("pointerup",H),a.removeEventListener("pointercancel",H),a.removeEventListener("wheel",G)),r.deleteBuffer(b),r.deleteBuffer(g),r.deleteBuffer(w),r.deleteVertexArray(p),r.deleteProgram(t),r.deleteProgram(o)}},[e]),(0,a.jsxs)("div",{className:`relative h-full w-full overflow-hidden bg-[#030305] ${m}`,children:[(0,a.jsx)("canvas",{ref:f,className:`block h-full w-full transition-opacity duration-500 ${"ready"===p?"opacity-100":"opacity-0"} ${e?"cursor-grab active:cursor-grabbing touch-none":"pointer-events-none"}`}),"loading"===p&&(0,a.jsx)("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(232,68,132,0.16),#030305_70%)]",children:(0,a.jsx)("span",{className:"rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 text-xs tracking-wide text-white/75 backdrop-blur-md",children:"Loading 3D Lilium Mesh…"})}),"fallback"===p&&(0,a.jsx)("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(232,68,132,0.22),#030305_70%)]",children:(0,a.jsx)("span",{className:"rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 text-xs text-white/80",children:"Lilium Orientalis \xb7 WebGL2 3D Sculpture"})})]})}}}]);