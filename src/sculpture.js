// A 3D bust carved out of signal lines. A fragment shader ray-marches the form and
// varies the thickness of each line with the light, like a line engraving.
const fragment = `#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 res,look;uniform float time,dark,drawn;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 hp(vec3 p){p.y+=.055;p.yz=rot(look.y)*p.yz;p.xz=rot(look.x)*p.xz;p.y+=.04;return p;}
float map(vec3 p){
  vec3 h=hp(p);vec3 s=vec3(abs(h.x),h.yz);
  float d=ell(h-vec3(0,.445,-.035),vec3(.288,.295,.345));
  d=smin(d,ell(h-vec3(0,.245,.045),vec3(.238,.262,.262)),.15);
  d=smin(d,cap(s,vec3(.1,.09,.17),vec3(.19,.2,.0),.055),.12);
  d=smin(d,ell(h-vec3(0,.052,.215),vec3(.085,.062,.075)),.11);
  d=smin(d,cap(s,vec3(.02,.475,.292),vec3(.145,.468,.245),.028),.07);
  d=-smin(-d,length(s-vec3(.11,.4,.358))-.05,.085);
  d=smin(d,ell(s-vec3(.108,.4,.262),vec3(.052,.034,.035)),.03);
  d=smin(d,cap(h,vec3(0,.43,.312),vec3(0,.305,.372),.022),.06);
  d=smin(d,length(s-vec3(.032,.288,.335))-.02,.04);
  d=smin(d,ell(h-vec3(0,.193,.298),vec3(.066,.015,.022)),.05);
  d=smin(d,ell(h-vec3(0,.16,.288),vec3(.054,.015,.022)),.05);
  d=smin(d,ell(s-vec3(.297,.36,-.02),vec3(.03,.085,.055)),.025);
  d=smin(d,cap(p,vec3(0,-.3,-.08),vec3(0,.14,-.06),.2),.07);
  vec3 t=vec3(abs(p.x),p.yz);
  float b=cap(t,vec3(0.,-.56,-.07),vec3(.52,-.62,-.09),.215);
  b=smin(b,ell(p-vec3(0,-1.02,-.02),vec3(.62,.62,.33)),.2);
  b=smin(b,cap(t,vec3(.58,-.66,-.08),vec3(.68,-1.3,-.04),.17),.12);
  b=smin(b,cap(t,vec3(.1,-.3,-.1),vec3(.42,-.5,-.1),.1),.2);
  d=smin(d,b,.1);
  return d;
}
vec3 nor(vec3 p){vec2 e=vec2(.0015,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec4 shade(vec2 uv){
  vec3 ro=vec3(uv.x*.86,uv.y*.86-.12,3.),rd=normalize(vec3(uv.x*.05,uv.y*.05,-1.));
  float t=1.9;float d;bool hit=false;
  for(int i=0;i<90;i++){vec3 p=ro+rd*t;d=map(p);if(d<.0009){hit=true;break;}t+=d*.8;if(t>4.2)break;}
  if(!hit)return vec4(0);
  vec3 p=ro+rd*t;
  vec3 n=nor(p);
  float key=max(dot(n,normalize(vec3(-.62,.55,.62))),0.);
  float rim=pow(1.-max(n.z,0.),2.5)*max(dot(n,normalize(vec3(.9,.25,-.1))),0.);
  float ao=clamp(map(p+n*.07)/.07,0.,1.)*clamp(map(p+n*.16)/.16+.15,0.,1.);
  float light=(pow(key,1.7)*.86+rim*.8)*mix(.35,1.,ao)+.03;
  float w=dark>.5?clamp(light,.07,.76):clamp(.9-light*.95,.09,.84);
  float fade=smoothstep(-1.02,-.5,p.y-.16*p.x);fade*=smoothstep(0.,.4,drawn*2.6-p.y-1.35);w*=fade;
  float f=dot(p,vec3(.10,1.,.34))*46.;
  f+=.35*sin(p.x*9.+time*1.3)*exp(-pow((p.y+.75)*2.6,2.));
  float g=abs(fract(f)-.5)*2.,aa=fwidth(f)*2.;aa=min(aa,.9);
  float line=1.-smoothstep(w-aa*.5,w+aa*.5,g);
  line*=smoothstep(.0,.12,fade);
  vec3 lo=dark>.5?vec3(.27,.38,1.):vec3(.16,.29,.93),hi=dark>.5?vec3(.97,.97,.94):vec3(.08,.09,.12);
  vec3 col=mix(lo,hi,dark>.5?smoothstep(.12,.62,light):smoothstep(.62,.12,light));
  return vec4(col,line);
}
void main(){vec2 uv=(gl_FragCoord.xy*2.-res)/res.y;gl_FragColor=shade(uv);gl_FragColor.rgb*=gl_FragColor.a;}`;
const vertex = "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}";

export function createSculpture(portrait, reduced) {
  const canvas = document.createElement("canvas");
  canvas.className = "sculpture";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl", { alpha: true, powerPreference: "low-power" });
  if (!gl || !gl.getExtension("OES_standard_derivatives")) throw new Error("WebGL unavailable");

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Shader failed");
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const uniform = Object.fromEntries(
    ["res", "look", "time", "dark", "drawn"].map((name) => [
      name,
      gl.getUniformLocation(program, name),
    ]),
  );
  portrait.querySelector("svg").after(canvas);

  const rest = [0.38, -0.03]; // Facing the headline.
  const look = [...rest];
  let target = rest;
  let scale = Math.min(devicePixelRatio || 1, 2);
  let shown = false;
  let visible = true;
  let started = 0;
  let last = 0;
  let slow = 0;
  let frame;

  function draw(now) {
    const width = Math.round(canvas.clientWidth * scale);
    const height = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    const seconds = reduced.matches ? 0 : (now - started) / 1000;
    const sway = target === rest && !reduced.matches ? Math.sin(seconds * 0.6) * 0.12 : 0;
    look[0] += (target[0] + sway - look[0]) * 0.07;
    look[1] += (target[1] - look[1]) * 0.07;
    gl.uniform2f(uniform.res, width, height);
    gl.uniform2f(uniform.look, ...look);
    gl.uniform1f(uniform.time, seconds);
    gl.uniform1f(uniform.dark, document.documentElement.dataset.theme === "dark" ? 1 : 0);
    gl.uniform1f(uniform.drawn, reduced.matches ? 1 : Math.min(1, seconds / 1.3));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function tick(now) {
    // Lower the resolution on devices that cannot keep up.
    slow = now - last > 30 && now - last < 250 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 12 && scale > 0.75) {
      scale *= 0.8;
      slow = 0;
    }
    last = now;
    draw(now);
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (!shown || !visible) return;
    if (reduced.matches) draw(started);
    else frame = requestAnimationFrame(tick);
  }

  addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      const x = (event.clientX - box.left - box.width / 2) / innerWidth;
      const y = (event.clientY - box.top - box.height * 0.3) / innerHeight;
      target = [Math.max(-0.75, Math.min(0.75, -x * 1.5)), Math.max(-0.3, Math.min(0.3, y * 0.6))];
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => (target = rest));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  new MutationObserver(update).observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  new ResizeObserver(update).observe(canvas);
  reduced.addEventListener("change", update);

  return (show) => {
    shown = show;
    started = performance.now();
    update();
  };
}
