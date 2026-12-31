const EFFETS = {
  voyante: 1,
  sorciere: 2,
  salvateur: 3,
  loups: 4,
  cupidon: 5,
  amoureux: 5,
  pyromane: 6,
  blanc: 7,
  infect: 8,
  flute: 9,
  charmes: 9,
  gitane: 10,
  renard: 11,
  chien: 12,
  voleur: 13,
  gml: 14,
  necro: 15,
  soeurs: 16,
  freres: 17,
  juge: 18,
  comedien: 19,
  marion: 20,
  enfant: 21,
  corbeau: 22,
  ours: 4
}
const vivantes = (() => {
  let cv
  let gl
  let p
  let U = {}
  let raf = 0
  let mort = 0
  let cur = null
  let cle = ''
  const T = {}
  const M = 1.5
  const FS = `precision highp float;varying vec2 v;uniform sampler2D F,V,N;uniform float t,m,al,vis,rb,asp;uniform vec2 C,W;uniform vec3 c;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n2(p)*.53+n2(p*2.1+7.)*.27+n2(p*4.3+3.)*.14+n2(p*9.1)*.06;}
float bd(vec2 q){vec2 d=abs(q)-.87;return length(max(d,0.))+min(max(d.x,d.y),0.)-.13;}float mk(vec2 q){return smoothstep(.008,-.008,bd(q));}
vec3 ca(vec2 q){return texture2D(F,clamp(q*.5+.5,.002,.998)).rgb;}
vec3 fo(vec2 q){return mix(texture2D(N,clamp(vec2(.58,.52)+q*vec2(.12,.17),0.,1.)).rgb*.62,c*.34,.4);}
vec3 sc(vec2 q){return mix(fo(q),ca(q),mk(q));}
void ov(inout vec4 a,vec3 x,float k){a=vec4(x*k,k)+a*(1.-k);}
/* le verre liquide : plat et clair au milieu, un bord rond qui plie la lumière (Snell) et sépare les couleurs */
vec2 plie(vec2 p,float r,float i,float bz,float hh,float gap,float mag){float l=length(p);vec2 n=p/max(l,1e-4);float x=clamp(l/r,0.,.9992),u=max(0.,(x-(1.-bz))/bz),u3=u*u*u,q=pow(1.-u3*u,.25),th=atan(hh/bz*u3/(q*q*q)),de=th-asin(sin(th)/i);return p*(mag-(i-1.3)*.35*x*x)-n*(hh*q+gap)*r*tan(de);}
vec3 bille(vec2 q,vec2 o,float r,float vi){vec2 p=q-o;vec3 a=vec3(0.),w=vec3(0.);float x=length(p)/r;for(int k=0;k<14;k++){float f=(float(k)+.5)/14.;vec3 b=vec3(1.-smoothstep(.18,.62,f),smoothstep(.02,.34,f)*(1.-smoothstep(.62,.96,f)),smoothstep(.42,.80,f));vec2 l=plie(p,r,1.17+.46*f,.62,.86,.92,.60);vec3 s=sc(o+l);
if(vi>0.){float br=fb(p*3.4+vec2(t*.22,-t*.13)+fb(p*4.+t*.16)*1.3);vec2 z=l/r*.78+vec2(.035*sin(t*.8+p.y*7.),.03*cos(t*.7+p.x*6.));vec3 y=texture2D(V,clamp(z*.5+.5,.01,.99)).rgb;vec3 bru=mix(vec3(.42,.30,.62),vec3(.93,.86,1.),br);float g=smoothstep(0.,.5,vi);s=mix(s,bru*(.55+.6*br),g*(1.-.0*x)*.9);s=mix(s,y*1.06+bru*.10*br,smoothstep(.35+.4*br*(1.-vi),.95,vi)*(1.-smoothstep(.74,1.,x)*.55));}
a+=s*b;w+=b;}a/=w;float lm=dot(a,vec3(.3,.59,.11));a=max(vec3(0.),mix(vec3(lm),a,1.+.45*smoothstep(.2,.95,x)));a*=1.-.12*pow(x,6.)-.34*pow(x,20.);return a;}
void lueur(inout vec4 o,vec2 p,float r,float k){float x=length(p)/r;vec2 n=p/max(length(p),1e-4);vec2 A=normalize(vec2(-.62+.28*sin(t*.5),.78));float a=dot(n,A),g=pow(max(a,0.),4.2)+.58*pow(max(-a,0.),5.4);vec3 q=(vec3((x-1.)*15.)+vec3(1.20,.90,.62))/.58,w=exp(-q*q);float s=step(x,1.);
o.rgb+=s*w*(.06+.95*g)*k;o.rgb+=s*vec3(1.,.98,.94)*(.03+.18*g)*exp((x-1.)*5.)*k;vec2 h=p/r-vec2(-.33,.43);h=vec2(h.x*.82+h.y*.57,-h.x*.57+h.y*.82);o.rgb+=s*vec3(1.)*.62*k*smoothstep(1.,0.,length(h*vec2(4.6,8.5)));h=p/r-vec2(.42,-.46);o.rgb+=s*vec3(1.,.93,.82)*.16*k*exp(-dot(h,h)*16.);}
vec2 rot(vec2 q,float a){float s=sin(a),k=cos(a);return vec2(q.x*k-q.y*s,q.x*s+q.y*k);}
float coeur(vec2 q){q.x=abs(q.x);q.y+=.42;if(q.y+q.x>1.)return length(q-vec2(.25,.75))-.3536;vec2 a=q-vec2(0.,1.),b=q-.5*max(q.x+q.y,0.);return sqrt(min(dot(a,a),dot(b,b)))*sign(q.x-q.y);}
void main(){vec2 q=v*${M.toFixed(1)};vec4 o=vec4(0.);float k=mk(q),r=length(q);
if(m<1.5){float R=rb;vec2 e=q-C;float a=atan(e.y,e.x),l=length(e);float h=length(W);vec2 d=h>.001?W/h:vec2(1,0);float s=1.+.16*clamp(h,0.,1.)*(2.*pow(dot(e/max(l,1e-4),d),2.)-1.)+.012*sin(a*3.+t*2.1)+.008*sin(a*2.-t*1.6);e/=s;l/=s;vec2 sh=q-C-vec2(.04,-.17);ov(o,vec3(.02,.02,.05),.50*exp(-pow(max(0.,length(sh)-R*.72)/.17,2.))*(.35+.65*k));
float ed=smoothstep(.007,-.007,l-R);if(ed>0.){vec4 g=vec4(bille(C+e,C,R,vis),1.);lueur(g,e,R,1.);o=g*ed+o*(1.-ed);}float cau=exp(-pow(length(q-C-vec2(.10,-.80*R-.17))/.2,2.));o.rgb+=vec3(1.,.90,1.)*cau*.20*k*(1.-ed);}
else if(m<2.5){vec2 w=q+vec2(sin(q.y*9.+t*1.7),cos(q.x*8.-t*1.3))*.011;o=vec4(ca(w),1.)*k;float f=fb(vec2(q.x*2.2,q.y*1.8-t*.45));o.rgb=mix(o.rgb,vec3(.42,.86,.22)*k,.34*smoothstep(.42,.85,f)*smoothstep(.7,-1.,q.y));
for(int i=0;i<9;i++){float f1=float(i),a=h1(vec2(f1,1.)),b=h1(vec2(f1,2.)),y=fract(t*(.09+.10*b)+a);vec2 z=vec2((h1(vec2(f1,floor(t*(.09+.10*b)+a)))-.5)*1.7+.07*sin(t*1.9+f1*2.),y*2.7-1.35);float R=(.075+.15*b*b)*smoothstep(0.,.12,y)*smoothstep(1.,.9,y);vec2 e=q-z;float l=length(e);if(l<R&&R>.01){vec2 u=plie(e,R,1.36,.72,.8,.8,.66);vec4 g=vec4(mix(sc(z+u),vec3(.56,.95,.30),.20),1.);g.rgb*=1.-.3*pow(l/R,10.);lueur(g,e,R,.85);o=mix(o,g,smoothstep(0.,-.008,l-R)*.97);}}}
else if(m<3.5){float rs=pow(pow(abs(q.x),5.)+pow(abs(q.y),5.),.2),R=1.13+.012*sin(t*1.8),x=rs/R;vec2 ps=q*rs/max(r,1e-3);float f=pow(clamp(x,0.,1.),5.);vec2 g=q*5.2;vec2 s=vec2(1.,1.732);vec2 a=mod(g,s)-s*.5,b=mod(g-s*.5,s)-s*.5;vec2 z=dot(a,a)<dot(b,b)?a:b;vec2 ab=abs(z);float he=max(ab.x,dot(ab,vec2(.5,.866)));vec2 id=g-z;float on=pow(.5+.5*sin(t*1.7-length(id)*1.1+h1(id)*1.6),3.);float s1=smoothstep(.012,-.012,rs-R);vec3 cb=mix(vec3(.46,.74,1.),vec3(1.,.86,.42),.5+.5*sin(t*.6));
o.rgb+=cb*s1*(f*.85+smoothstep(.40,.5,he)*(.10+.55*on)*(.25+.75*f)+.05*on);o.a=s1*(f*.35);lueur(o,ps,R,.75);}
else if(m<4.5){float u=fract(t/3.8),z=smoothstep(.02,.16,u),fa=1.-smoothstep(.28,.85,u);vec2 w=rot(q,.52);for(int i=0;i<4;i++){float f=float(i),x=w.x-(f-1.5)*.36-.05*sin(w.y*3.+f),lg=.95-.13*abs(f-1.5);float y=(1.-w.y/lg)*.5;float wd=.034*sqrt(max(0.,1.-pow(w.y/lg,2.)))*(.8+.5*n2(w*16.+f));float s=smoothstep(wd,wd*.2,abs(x))*step(y,z*1.1)*step(abs(w.y),lg);ov(o,vec3(.06,.01,.01),s*fa*.85*k);float g=exp(-abs(x)/.045)*step(y,z*1.1)*step(abs(w.y),lg);o.rgb+=vec3(1.,.30,.12)*g*fa*(.35+1.1*exp(-abs(y-z)*13.))*k;}
float p=pow(.5+.5*sin(t*2.6),4.);o.rgb+=vec3(.85,.10,.05)*(.14+.30*p)*smoothstep(-.42,.0,bd(q))*k;}
else if(m<5.5){float p=pow(abs(sin(t*1.9)),18.)+.6*pow(abs(sin(t*1.9+.45)),18.);o.rgb+=vec3(1.,.45,.62)*(.08+.26*p)*smoothstep(-.55,0.,bd(q))*k;for(int i=0;i<8;i++){float f=float(i),a=h1(vec2(f,3.)),b=h1(vec2(f,4.)),y=fract(t*(.07+.06*b)+a);vec2 z=vec2((a-.5)*2.3+.16*sin(t*1.1+f),y*3.-1.5);float R=(.12+.17*b)*(1.+.10*p)*smoothstep(0.,.1,y)*smoothstep(1.,.86,y);vec2 e=rot(q-z,.28*sin(t*.9+f*2.))/max(R,.001);float d=coeur(e*.62);if(d<.03&&R>.02){vec2 u=e*R*(.55-.5*smoothstep(-.32,0.,d));vec3 g=mix(sc(z+u),vec3(1.,.36,.55),.48);g+=vec3(1.,.86,.9)*(.55*exp(-pow((d+.035)/.028,2.))*(.35+.65*max(0.,dot(normalize(e+.001),normalize(vec2(-.6,.8)))))+.5*smoothstep(.22,0.,length((e-vec2(-.32,.42))*vec2(1.,1.7))));ov(o,g,smoothstep(.02,-.01,d)*.95);}}}
else if(m<6.5){float x=q.x*2.6,y=(q.y+1.02)*1.15;float f=fb(vec2(x,y*1.7-t*1.7))*1.25+fb(vec2(x*2.2+4.,y*3.-t*2.8))*.45;float g=f*.92-y*1.02-.12;g*=smoothstep(1.22,.90,abs(q.x))*smoothstep(-1.16,-.92,q.y);vec3 a=mix(vec3(.75,.10,.02),vec3(1.,.55,.10),smoothstep(.12,.42,g));a=mix(a,vec3(1.,.93,.55),smoothstep(.42,.75,g));float s=smoothstep(.06,.24,g);o.rgb+=a*s*1.05;o.a+=s*.55;o.rgb+=vec3(1.,.42,.10)*.20*k*smoothstep(1.,-1.,q.y)*(.8+.2*sin(t*9.)*n2(vec2(t*3.,1.)));}
else if(m<7.5){float b=-bd(q);float cr=.24+.10*sin(t*.55);vec2 g=q*4.6,i=floor(g);float d1=9.,d2=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 w=vec2(float(x),float(y));vec2 z=w+vec2(h1(i+w),h1(i+w+9.))-fract(g);float d=dot(z,z);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}float ar=1.-smoothstep(0.,.10,sqrt(d2)-sqrt(d1));float fr=smoothstep(cr+.16,cr-.12,b+.26*(fb(q*5.)-.5));vec3 x=ca(q+(vec2(n2(q*22.),n2(q*22.+5.))-.5)*.10*fr);vec3 ic=mix(x,vec3(.80,.91,1.),.42+.34*ar);ov(o,ic,fr*k*.96);o.rgb+=vec3(1.)*fr*k*step(.985,h1(floor(q*60.)))*pow(.5+.5*sin(t*3.+h1(floor(q*60.)+3.)*40.),8.);
for(int j=0;j<14;j++){float f=float(j),a=h1(vec2(f,7.)),y=fract(a-t*(.05+.07*a));vec2 z=vec2((h1(vec2(f,8.))-.5)*2.8+.12*sin(t+f),y*3.-1.5);o.rgb+=vec3(.95,.98,1.)*.85*exp(-dot(q-z,q-z)/(.0004+.0012*a));}}
else if(m<8.5){float b=-bd(q);float ri=abs(n2(q*3.2+fb(q*3.)*1.6)-.5)*2.;float ve=smoothstep(.13,.0,ri)*smoothstep(.75+.16*sin(t*.9),.0,b);float pu=.6+.4*sin(t*2.3-b*6.);ov(o,vec3(.10,.0,.03),ve*k*.9);o.rgb+=vec3(.95,.10,.18)*exp(-ri*13.)*smoothstep(.8,0.,b)*pu*k*.6;o.rgb+=vec3(.5,.02,.08)*smoothstep(.34,0.,b)*k*(.25+.2*pu);}
else if(m<9.5){float w=0.;vec2 s=vec2(0.);for(int i=0;i<3;i++){float u=fract(t*.30+float(i)/3.),R=u*1.7,x=(r-R)/.13;float g=exp(-x*x)*(1.-u);w+=g*x;s+=vec2(g);}vec2 n=q/max(r,.001);vec3 x=vec3(ca(q+n*w*.10).r,ca(q+n*w*.125).g,ca(q+n*w*.15).b);o=vec4(x+vec3(1.,.72,.86)*s.x*.20,1.)*k;o.rgb+=vec3(1.,.65,.82)*s.x*.10*(1.-k);}
else if(m<10.5){float a=t*.16;for(int i=0;i<26;i++){float f=float(i),h=h1(vec2(f,5.)),g=h1(vec2(f,6.));float an=f*2.399+a*(1.4-h),R=.35+1.05*sqrt(g);vec2 z=vec2(cos(an),sin(an)*.92)*R;float tw=pow(.5+.5*sin(t*(1.+h*2.)+f*5.),5.);vec2 e=q-z;o.rgb+=mix(vec3(.72,.85,1.),vec3(1.,.95,.75),h)*(exp(-dot(e,e)*1800.)+.8*exp(-abs(e.x)*70.-e.y*e.y*3000.)+.8*exp(-abs(e.y)*70.-e.x*e.x*3000.))*tw;}float s=exp(-pow((q.x*.8+q.y*.5-(fract(t*.13)*4.4-2.2))*2.6,2.));o.rgb+=vec3(.55,.72,1.)*s*.30*k;}
else if(m<11.5){vec2 w=q+vec2(0.,.14*sin(q.x*2.4+t*1.3));float a=pow(fb(vec2(w.x*1.1-t*.75,w.y*6.)),3.)*2.6;a*=smoothstep(1.5,.7,abs(q.x))*smoothstep(1.25,.5,abs(q.y));o.rgb+=mix(vec3(1.,.55,.2),vec3(1.,.90,.72),a)*a*.85;o.a+=a*.12;}
else if(m<12.5){float li=q.x*.75+q.y*.66-.75*sin(t*.55),e=smoothstep(-.05,.05,li+.05*(fb(q*5.)-.5));vec3 x=ca(q);vec3 nu=vec3(dot(x,vec3(.3,.59,.11)))*vec3(.50,.66,1.12)*.95,jo=x*vec3(1.14,1.02,.80)+vec3(.05,.03,0.);o=vec4(mix(jo,nu,e),1.)*k;o.rgb+=vec3(1.,.92,.72)*exp(-abs(li)*26.)*.75*k;}
else if(m<13.5){float u=fract(t/4.6),g=smoothstep(.10,.32,u)*(1.-smoothstep(.62,.86,u));for(int i=2;i>0;i--){float f=float(i);vec2 z=q-vec2(.20*f*g,.05*f*g*sin(t));float a=mk(z)*(.55/f)*g;ov(o,ca(z)*vec3(.35,.95,.90)*.75,a);}vec2 d=vec2(.022*g*sin(t*2.),0.);ov(o,vec3(ca(q+d).r,ca(q).g,ca(q-d).b),k);}
else if(m<14.5){float s=.5+.5*sin(t*1.5);float b=.30+.22*s;vec2 n=q*(1.-b*exp(-r*r*1.5));o=vec4(ca(n),1.)*k;o.rgb*=1.-.30*smoothstep(.55,1.35,r)*s;o.rgb+=vec3(1.,.18,.08)*.22*s*smoothstep(-.4,0.,bd(q))*k;}
else if(m<15.5){float f=fb(vec2(q.x*2.1+fb(q*2.+t*.15),q.y*1.5-t*.35));float s=smoothstep(.44,.82,f)*smoothstep(1.45,.6,abs(q.x))*smoothstep(1.45,.4,abs(q.y));vec3 x=ca(q+vec2(.05*sin(t*.8),.03));o.rgb+=x*vec3(.35,1.,.62)*.30*k*(.5+.5*sin(t*1.1));o.rgb+=vec3(.45,1.,.68)*s*.42;o.a+=s*.20;}
else if(m<17.5){float n=m<16.5?2.:3.;vec3 x=vec3(0.);float w=2./n,ph=.10*sin(t*.7);float u=(q.x+1.+ph)/w,f=fract(u)*2.-1.,e=pow(abs(f),7.);vec2 z=q-vec2(sign(f)*e*.13,0.);z.x*=1.-.04*abs(f);x=vec3(ca(z-vec2(sign(f)*e*.03,0.)).r,ca(z).g,ca(z+vec2(sign(f)*e*.03,0.)).b);x*=1.-.16*e;float g=.5+.5*sin(t*.9+floor(u)*1.4);x+=vec3(1.,.96,.88)*exp(-pow((abs(f)-.93)/.035,2.))*(.18+.62*g*smoothstep(-1.,1.,q.y));o=vec4(x,1.)*k;}
else if(m<18.5){float u=fract(t/2.4),j=step(u,.24)*step(.5,fract(u*17.));vec2 d=vec2(.035*j,-.012*j);float R=smoothstep(0.,.7,u)*1.9,g=exp(-pow((r-R)/.07,2.))*(1.-u);vec2 n=q/max(r,.001);o=vec4(ca(q+d+n*g*.06),1.)*k;o.rgb+=vec3(1.,.94,.8)*g*.26;}
else if(m<19.5){vec2 z=vec2(.62*sin(t*.8),.38*cos(t*.62));float s=smoothstep(.95,.35,length(q-z));o=vec4(vec3(0.),.62*(1.-s))*k;o.rgb+=vec3(1.,.90,.66)*s*.16*k;float a=smoothstep(.22,0.,abs(q.x-mix(z.x,.0,smoothstep(z.y,1.6,q.y)))/(.4+.8*smoothstep(1.6,z.y,q.y)))*step(z.y,q.y);o.rgb+=vec3(1.,.92,.70)*a*.13;}
else if(m<20.5){float a=.11*sin(t*1.7);vec2 z=rot(q-vec2(0.,1.5),a)+vec2(0.,1.5);z.y+=.03*abs(sin(t*3.4));o=vec4(ca(z),1.)*mk(z);for(int i=0;i<3;i++){float x=(float(i)-1.)*.72;float s=smoothstep(.011,.004,abs(z.x-x))*step(.96,z.y);ov(o,vec3(.94,.88,.74),s*.9);}}
else if(m<21.5){for(int i=0;i<16;i++){float f=float(i),h=h1(vec2(f,2.)),g=h1(vec2(f,9.));vec2 z=vec2(1.25*sin(t*(.18+.22*h)+f*1.7),1.25*cos(t*(.15+.2*g)+f*2.9));float tw=pow(.5+.5*sin(t*(1.2+h)+f*3.),4.);o.rgb+=mix(vec3(.75,1.,.35),vec3(1.,.90,.45),h)*(.9*exp(-dot(q-z,q-z)*900.)+.22*exp(-dot(q-z,q-z)*60.))*tw;}float l=fb(q*2.3+vec2(t*.10,t*.06));o=o+vec4(0.,0.,0.,.38*smoothstep(.5,.72,l))*k*(1.-o.a);}
else if(m<22.5){for(int i=0;i<9;i++){float f=float(i),a=h1(vec2(f,3.)),y=fract(a-t*(.075+.05*h1(vec2(f,5.))));vec2 z=vec2((h1(vec2(f,8.))-.5)*2.6+.25*sin(t*1.3+f*2.),y*3.2-1.6);vec2 e=rot(q-z,.9*sin(t*1.3+f*2.+1.)+f);e/=vec2(.055,.21)*(.8+.6*a);float d=length(vec2(e.x*(1.+.5*e.y*e.y),e.y))-1.;float s=smoothstep(.12,-.05,d);vec3 x=mix(vec3(.05,.055,.085),vec3(.24,.29,.42),smoothstep(.2,1.,e.x+.5*e.y));x+=vec3(.35,.38,.48)*smoothstep(.09,.02,abs(e.x));ov(o,x,s);}}
if(m>1.5)o*=smoothstep(-1.34,-1.08,q.y)*smoothstep(1.42,1.16,q.x);gl_FragColor=o*al;}`
  function init() {
    if (gl || mort) return !!gl
    try {
      cv = document.createElement('canvas')
      cv.className = 'viv'
      cv.setAttribute('aria-hidden', 'true')
      gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
      if (!gl) throw 0
      cv.addEventListener('webglcontextlost', () => {
        mort = 1
        gl = null
        cancelAnimationFrame(raf)
        cv.remove()
      })
      p = gl.createProgram()
      for (const [t, s] of [
        [gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}'],
        [gl.FRAGMENT_SHADER, FS]
      ]) {
        const o = gl.createShader(t)
        gl.shaderSource(o, s)
        gl.compileShader(o)
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o))
        gl.attachShader(p, o)
      }
      gl.linkProgram(p)
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p))
      gl.useProgram(p)
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      const i = gl.getAttribLocation(p, 'a')
      gl.enableVertexAttribArray(i)
      gl.vertexAttribPointer(i, 2, gl.FLOAT, false, 0, 0)
      for (const k of ['F', 'V', 'N', 't', 'm', 'al', 'vis', 'rb', 'C', 'W', 'c'])
        U[k] = gl.getUniformLocation(p, k)
      return true
    } catch {
      mort = 1
      gl = null
      return false
    }
  }
  async function tex(k, src) {
    const c = typeof src === 'string' ? src.slice(-40) + src.length : ''
    if (T[k] && T[k].c === c && c) return
    const im =
      typeof src === 'string'
        ? await new Promise(ok => {
            const i = new Image()
            i.onload = () => ok(i)
            i.onerror = () => ok(null)
            i.src = src
          })
        : src
    if (!im || !gl) return
    const t = T[k]?.t || gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
    for (const [a, b] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR]
    ])
      gl.texParameteri(gl.TEXTURE_2D, a, b)
    T[k] = { t, c }
  }
  const reduit = async (id, n) => {
    const im = await cinema.visuel(id)
    const c = document.createElement('canvas')
    c.width = c.height = n
    const x = c.getContext('2d')
    x.imageSmoothingQuality = 'high'
    const w = im.naturalWidth || im.width
    const h = im.naturalHeight || im.height
    const q = Math.min(w, h)
    x.drawImage(im, (w - q) / 2, (h - q) / 2, q, q, 0, 0, n, n)
    return c
  }
  function place() {
    const f = cur && cur.f
    if (!f || !f.isConnected) return false
    const w = f.offsetWidth
    if (!w) return false
    const s = Math.round(w * M)
    const d = Math.min(devicePixelRatio || 1, 2)
    cv.style.cssText = `left:${f.offsetLeft - (s - w) / 2}px;top:${f.offsetTop - (s - w) / 2}px;width:${s}px;height:${s}px`
    const n = Math.min(1000, Math.round(s * d))
    if (cv.width !== n) cv.width = cv.height = n
    return true
  }
  function trame() {
    if (!cur || !gl) return
    raf = requestAnimationFrame(trame)
    const n = performance.now()
    if (n - cur.der < 14) return
    const dt = Math.min(0.05, (n - cur.der) / 1000)
    cur.der = n
    if ($('fx') || $('dlg').open || document.hidden) return
    const c = cur
    const t = (n - c.t0) / 1000
    c.al = Math.min(1, c.al + dt * 1.7)
    if (c.m === 1) {
      const x = c.vise ? c.vise[0] : 0.36 * Math.sin(t * 0.55) + 0.1 * Math.sin(t * 1.3)
      const y = c.vise ? c.vise[1] : 0.24 * Math.sin(t * 0.83 + 1) + (c.vu ? -0.02 : 0)
      for (let i = 0; i < 2; i++) {
        const cb = c.p
        const h = dt / 2
        for (const [k, z] of [
          [0, x],
          [1, y]
        ]) {
          c.v[k] += ((z - cb[k]) * 70 - c.v[k] * (c.vise ? 11 : 9)) * h
          cb[k] += c.v[k] * h
        }
      }
      const vu = note('seen').slice(-1)[0]
      const id = vu ? roleDe(vu) : ''
      if (id !== c.vu) {
        if (id) {
          if (c.vis < 0.05 || !c.vu) {
            c.vu = id
            reduit(id, 384).then(x => tex('V', x))
          }
        } else c.vu = ''
      }
      const but = c.vu && c.vu === id ? 1 : 0
      c.vis += (but - c.vis) * Math.min(1, dt * (but ? 1.5 : 6))
      if (id && c.vu !== id) c.vis *= 0.8
    }
    gl.viewport(0, 0, cv.width, cv.height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.disable(gl.BLEND)
    gl.useProgram(p)
    ;['F', 'V', 'N'].forEach((k, i) => {
      gl.activeTexture(gl.TEXTURE0 + i)
      gl.bindTexture(gl.TEXTURE_2D, (T[k] || T.F).t)
      gl.uniform1i(U[k], i)
    })
    const e = c.al * c.al * (3 - 2 * c.al)
    gl.uniform1f(U.t, t)
    gl.uniform1f(U.m, c.m)
    gl.uniform1f(U.al, e)
    gl.uniform1f(U.vis, T.V ? c.vis : 0)
    gl.uniform1f(U.rb, 0.64 * (0.72 + 0.28 * e))
    gl.uniform2f(U.C, c.p[0], c.p[1])
    gl.uniform2f(U.W, c.v[0] * 0.16, c.v[1] * 0.16)
    gl.uniform3f(U.c, ...c.c)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  return {
    async monte(keep) {
      const at = partie.at.startsWith('c-') ? partie.at.slice(2) : partie.at
      const m = !partie.win && partie.anim && EFFETS[at]
      const f = m && [...document.querySelectorAll('#stage .gau .flip')].pop()
      if (!f || matchMedia('(prefers-reduced-motion:reduce)').matches || !init()) {
        cle = ''
        cancelAnimationFrame(raf)
        cur = null
        cv?.remove()
        return
      }
      const id = at + partie.round
      if (keep && cur && cle === id) {
        cur.f = f
        f.classList.toggle('cache', m === 20)
        if (place()) f.parentNode.append(cv)
        return
      }
      cancelAnimationFrame(raf)
      cv.remove()
      cur = null
      cle = id
      const r = (APPELS.find(c => c.id === at) || {}).role || at
      const q =
        at === 'loups'
          ? [...LOUPS, 'petite'].filter(w => vivants(w) > 0 && vue(w)).pop() || 'loup'
          : at === 'charmes'
            ? 'flute'
            : carte(r)
              ? r
              : at
      try {
        await Promise.all([
          reduit(q, Math.min(800, Math.round(f.offsetWidth * Math.min(devicePixelRatio || 1, 2)))).then(x =>
            tex('F', x)
          ),
          tex(
            'N',
            (() => {
              const c = document.createElement('canvas')
              c.width = c.height = 4
              const x = c.getContext('2d')
              x.fillStyle = '#3a322e'
              x.fillRect(0, 0, 4, 4)
              return c
            })()
          )
        ])
      } catch {
        return
      }
      const pose = () => {
        if (cle !== id || cur) return
        const g = [...document.querySelectorAll('#stage .gau .flip')].pop()
        if (!g) return
        if ($('fx') || g.closest('.att')) return setTimeout(pose, 250)
        cur = {
          f: g,
          m,
          t0: performance.now() - 3000 * Math.random(),
          der: 0,
          al: 0,
          p: [0.9, 0.75],
          v: [-1.6, -1.2],
          vis: 0,
          vu: '',
          c: [0.35, 0.38, 0.62]
        }
        if (!place()) {
          cur = null
          return
        }
        g.parentNode.append(cv)
        g.classList.toggle('cache', m === 20)
        trame()
      }
      setTimeout(pose, keep ? 60 : 1250)
    },
    vise(e) {
      if (!cur || cur.m !== 1) return false
      const b = cv.getBoundingClientRect()
      if (!e) {
        cur.vise = null
        return true
      }
      const x = (((e.clientX - b.left) / b.width) * 2 - 1) * M
      const y = (1 - ((e.clientY - b.top) / b.height) * 2) * M
      cur.vise = [Math.max(-0.95, Math.min(0.95, x)), Math.max(-0.95, Math.min(0.95, y))]
      return true
    },
    actif: () => !!cur
  }
})()
addEventListener('resize', () => vivantes.monte(1))
$('stage').addEventListener('pointermove', e => {
  vivantes.vise(e.target.closest?.('.gau .pics') ? e : null)
})
$('stage').addEventListener('pointerleave', () => vivantes.vise(null))
$('stage').addEventListener('pointerup', e => {
  if (e.pointerType !== 'mouse') vivantes.vise(null)
})
$('stage').addEventListener('pointercancel', () => vivantes.vise(null))
