/** WebGL programs for SketchReveal. */
export const vertexShader = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

/**
 * q: 0 = only the sketch, 1 = fully painted.
 * Output is transparent where the scene is painted, so the real SVG shows through.
 */
export const fragmentShader = `
precision highp float;
uniform sampler2D img;uniform vec2 res,moon;uniform float q,t,px,light;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+7.1;a*=.5;}return v;}
vec3 s(vec2 o){return texture2D(img,(gl_FragCoord.xy+o)/res).rgb;}
void main(){

  // distance from the moon, so everything grows out of it
  vec2 p=(gl_FragCoord.xy-moon)/min(res.x,res.y);float d=length(p),e=1.25*px;

  // outlines: where neighbouring pixels differ, draw a line
  vec3 gx=s(vec2(e,0))-s(vec2(-e,0)),gy=s(vec2(0,e))-s(vec2(0,-e));
  float line=smoothstep(.035,.2,length(gx)+length(gy));

  // r is how far the colour has spread, w makes its edge ragged
  float far=length(max(moon,res-moon))/min(res.x,res.y);
  float r=max(0.,(q-.16)/.84);r=pow(r,1.5)*(far+.5)-.06;
  float w=(fbm(p*3.2+t*.05)-.5)*.62+(fbm(p*11.-t*.08)-.5)*.12;
  float edge=d+w*smoothstep(.0,.35,r)-r;

  // open = painted, band = azure edge, spark = dots along that edge
  float open=1.-smoothstep(-.045,.015,edge);
  float live=smoothstep(-.03,.06,r);
  float band=(exp(-max(edge,0.)*15.)*step(0.,edge)+exp(min(edge,0.)*26.)*step(edge,0.))*live;
  float spark=step(.988,h(floor(gl_FragCoord.xy/(1.6*px))+floor(t*9.)))*smoothstep(.12,.7,band);

  // the light inside the moon, before the colour spreads
  float grow=smoothstep(0.,.22,q),fade=1.-smoothstep(.3,.72,q);
  float core=(exp(-d*d/(.0016+.012*grow))*1.3+exp(-d/(.05+.13*grow))*.55)*grow*fade;

  // white on black at night, purple ink on paper in light mode
  vec3 paper=mix(vec3(.018,.02,.035),vec3(.965,.953,1.),light),pen=mix(vec3(.9,.87,.95),vec3(.27,.2,.5),light);
  paper+=(1.-light)*core*.12;
  vec3 az=mix(vec3(.36,.78,1.),vec3(.1,.55,.95),light);
  vec3 sk=mix(paper,pen,line*.92);
  float a=1.-open;vec3 c=sk*a;
  float b=clamp(band*.85,0.,1.);c=mix(c,az,b);a=max(a,b);
  c+=vec3(1.)*spark*(1.-light*.3);a=max(a,spark);
  float k=clamp(core,0.,1.);c=mix(c,vec3(1.),k);a=max(a,k);

  // fully open: the layer disappears
  float out1=1.-smoothstep(.97,1.,q);
  gl_FragColor=vec4(c,a)*out1;
}`;
