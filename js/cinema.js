const cinema = (() => {
  let cv
  let gl
  let P = {}
  let B = {}
  let T = {}
  let raf = 0
  let cur = null
  let mort = 0
  const D = 5.2
  const NB = `precision highp float;float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n2(p)*.53+n2(p*2.1+7.)*.27+n2(p*4.3+3.)*.14+n2(p*9.1)*.06;}`
  const S1 = {
    fond: [
      `attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0,1);}`,
      NB +
        `varying vec2 v;uniform vec2 R,O;uniform float t,s,flash,glow,ombre,ray,clair;uniform vec3 c,fc;
void main(){vec2 p=(v-O)*vec2(R.x/R.y,1.);float r=length(p);vec3 k=mix(vec3(.035,.04,.075),c*.34,exp(-r*1.5));float f=fb(p*1.6+vec2(t*.05,-t*.09)+fb(p*2.3-t*.04)*.9);
k+=c*(f-.42)*.34*exp(-r*.7);vec2 z=p/max(r,.001);float y=pow(n2(z*3.4+vec2(t*.13,20.)),2.)*n2(z*8.+vec2(40.,-t*.17));k+=c*y*ray*1.5*exp(-r*.85)*smoothstep(.05,.5,r);
k+=c*glow*exp(-r*r*2.6)*.9;vec2 q=abs(p-vec2(0.,-.07))-vec2(s*.86);float d=length(max(q,0.))+min(max(q.x,q.y),0.);k*=1.-ombre*.78*smoothstep(.24,-.03,d);
k*=1.-smoothstep(.7,1.9,length(v))*.55;k=mix(k,k*.35+vec3(.93,.80,.55)*(.72-.2*r),clair);k+=fc*flash*exp(-r*.9);k+=(h1(v*R+t)-.5)*.022;gl_FragColor=vec4(k,1.);}`
    ],
    carte: [
      `attribute vec2 a,ce;attribute vec3 rn;uniform mat3 M;uniform vec3 tr;uniform vec2 O;uniform float s,asp,E,Et;varying vec2 u;varying vec3 no;varying float li;
mat3 rot(vec3 x,float g){float c=cos(g),q=sin(g),i=1.-c;return mat3(c+x.x*x.x*i,x.x*x.y*i+x.z*q,x.x*x.z*i-x.y*q,x.x*x.y*i-x.z*q,c+x.y*x.y*i,x.y*x.z*i+x.x*q,x.x*x.z*i+x.y*q,x.y*x.z*i-x.x*q,c+x.z*x.z*i);}
void main(){u=a*.5+.5;vec3 p=vec3(a,0.);no=vec3(0,0,1);if(E>0.){vec3 c=vec3(ce,0.),ax=normalize(rn-.5+.001);float r=length(ce)+.12,g=Et*(2.+7.*rn.x)/(.5+r);mat3 q=rot(ax,g);
p=q*(p-c)+c;no=q*no;vec2 di=normalize(ce+(rn.xy-.5)*.5+.001);p.xy+=di*Et*(1.1+2.1*rn.y)/(.45+r);p.z+=Et*(rn.z*3.6-.5);p.y-=Et*Et*1.15*(.6+rn.x);}
no=M*no;p=M*p+tr;li=.72+.28*abs(no.z)+.16*no.y;float w=max(.12,(${D.toFixed(1)}-p.z)/${D.toFixed(1)});gl_Position=vec4(p.x*s/asp+O.x*w,p.y*s+O.y*w,clamp(-p.z*.05,-.9,.9)*w,w);}`,
      NB +
        `varying vec2 u;varying vec3 no;varying float li;uniform sampler2D F,K;uniform float d,char,sw,gr,al,pat,jag,t,ti,E,ed;uniform vec3 e,tc;uniform vec4 cut;
float ordre(vec2 p){vec2 q=p-.5;float r=length(q)*1.414;if(pat<.5)return fb(p*4.);if(pat<1.5)return p.y;if(pat<2.5)return r;if(pat<3.5)return 1.-r;if(pat<4.5)return fract(atan(q.y,q.x)/6.2832+r*1.6)*.75+r*.25;
if(pat<5.5)return p.x;if(pat<6.5)return h1(vec2(floor(p.x*15.),3.))*.55+(1.-p.y)*.45;if(pat<7.5)return h1(floor(p*7.)+2.);if(pat<8.5)return .5+.5*sin(r*26.);if(pat<9.5)return 1.-p.y;return abs(q.x)*2.;}
void main(){vec2 c=u*2.-1.;vec2 q=abs(c)-vec2(1.-.13);float b=length(max(q,0.))+min(max(q.x,q.y),0.)-.13;if(b>0.)discard;
float bord=0.;if(cut.w>cut.z){float x=dot(c,cut.xy);vec2 pe=vec2(-cut.y,cut.x);float y=dot(c,pe);x+=jag>2.?(abs(fract(y*2.2)-.5)*4.-1.)*.17:(fb(vec2(y*5.,1.))-.5)*jag;if(x<cut.z||x>cut.w)discard;bord=1.-smoothstep(0.,.05,min(x-cut.z,cut.w-x));}
bool av=gl_FrontFacing;vec4 k=av?texture2D(F,u):texture2D(K,vec2(1.-u.x,u.y));vec3 x=k.rgb;float a=1.;float v=0.;
if(d>0.){float o=ordre(u)*.8+fb(u*7.)*.2;float g=d*1.12-.04;if(o<g)discard;v=1.-smoothstep(0.,.07,o-g);x*=mix(1.,smoothstep(0.,.26,o-g),char);x+=e*v*2.1+e*pow(1.-smoothstep(0.,.2,o-g),2.)*.5;}
x=mix(x,vec3(dot(x,vec3(.3,.59,.11)))*.8,gr);x=mix(x,x*.45+tc*.62,ti);x*=li;x+=vec3(1.,.95,.84)*.5*exp(-pow((u.x+u.y*.45-sw)*5.5,2.));x+=e*bord*ed;x+=smoothstep(-.035,0.,b)*.16;
x+=E*e*.25;gl_FragColor=vec4(x*al,al)*smoothstep(0.,-.012,b);}`
    ],
    ciel: [
      `attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`,
      NB +
        `varying vec2 v;uniform sampler2D J,N,Q;uniform vec2 R;uniform float t,k,sens,zo;
float mq(vec2 p,float c){return texture2D(Q,vec2(p.x,(clamp(p.y,.002,.998)+(1.-c))*.5)).r;}
void main(){float ia=1.5789,a=R.x/R.y;vec2 q=v;vec2 z=vec2(min(1.,a/ia),min(1.,ia/a));float cx=clamp(.5833,z.x*.5,1.-z.x*.5);vec2 p=vec2(cx+(q.x-.5)*z.x*zo,(q.y*zo+(1.-zo)*.42)*z.y);
vec2 mx=vec2(p.x*ia,p.y);float g=fb(p*vec2(5.,4.)+3.),o=sens>0.?(1.-p.y)*.55+g*.5:p.y*.5+g*.5+.02;float n=smoothstep(o-.04,o+.34,k*1.36);if(sens<0.)n=1.-n;float K=sens>0.?k:1.-k;
float ci=mq(p,0.),fe=mq(p,1.);vec3 j=texture2D(J,p).rgb,u=texture2D(N,p).rgb;
float he=smoothstep(.45,1.,K),lo=h1(floor(p*vec2(23.,30.))+1.);float al=smoothstep(lo*.8,lo*.8+.12,(K-.5)*2.);u=mix(u,vec3(.05,.055,.085),clamp(fe*1.3,0.,1.)*(1.-al));
vec2 s=vec2((.5833-.10*K)*ia,.605-K*K*.62),l=vec2((.5833+.12*(1.-he))*ia,.605-(1.-he)*(1.-he)*.5);
float ds=length(mx-s),dl=length(mx-l),r0=.1737;vec3 jc=j,nc=u;
float ha=exp(-max(0.,ds-r0)*3.6);j+=vec3(.30,.20,.04)*ha*ci*.55;float ag=atan(mx.y-s.y,mx.x-s.x)+t*.035,nr=30.,se=abs(fract(ag/6.2832*nr)-.5)*2.,ln=mod(floor(ag/6.2832*nr),2.)<.5?.095:.045;
float jg=(n2(mx*58.)-.5)*.012,ry=step(r0*1.09,ds)*smoothstep(.006,-.006,ds+jg-(r0*1.1+ln*(1.-se*1.9)));vec3 so=vec3(1.,.957,.79)*(.9+.2*fb(mx*7.));float di=smoothstep(.004,-.004,ds+jg-r0);
j=mix(j,so,clamp(di+ry,0.,1.)*ci);
u+=vec3(.15,.18,.31)*pow(clamp(1.-(dl-r0)/.36,0.,1.),2.)*(ci*.85+.15)*he;vec3 lu=vec3(.665,.72,.935)*(.84+.32*fb(mx*7.+4.));lu=mix(lu,vec3(.51,.58,.81),.55*smoothstep(.62,.7,n2((mx-l)*19.+vec2(3.1,7.7))));float dm=smoothstep(.004,-.004,dl+jg-r0);u=mix(u,lu,dm*ci);
vec2 gs=mx*17.,ig=floor(gs);float hs=h1(ig+5.);vec2 pe=fract(gs)-.5-(vec2(h1(ig+1.),h1(ig+2.))-.5)*.6;float st=step(.86,hs)*exp(-dot(pe,pe)*420.)+step(.965,hs)*(exp(-abs(pe.x)*60.-pe.y*pe.y*1800.)+exp(-abs(pe.y)*60.-pe.x*pe.x*1800.))*.8;u+=vec3(1.,.93,.76)*st*ci*(1.-dm)*smoothstep(.42,.62,p.y)*he*(.55+.45*sin(t*2.2+hs*90.));
vec3 c=mix(j,u,n);float b=4.*K*(1.-K);c=mix(c,c*vec3(1.22,.74,.66)+vec3(.13,.03,.05)*(ci*.7+.3),b*.62);c+=vec3(.95,.36,.13)*b*.34*exp(-abs(p.y-.47)*7.)*(ci*.8+.2);
float br=fb(vec2(p.x*3.4-t*.045,p.y*7.+t*.01));c=mix(c,mix(vec3(.93,.80,.58),vec3(.33,.38,.60),K),smoothstep(.45,.85,br)*.26*exp(-pow((p.y-.36)*5.,2.))*(1.-fe));
vec2 w=v-.5;c*=1.-dot(w,w)*.42*(.35+.65*K);c+=(h1(v*R+t)-.5)*.016;gl_FragColor=vec4(c,1.);}`
    ],
    acte: [
      `attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0,1);}`,
      NB +
        `varying vec2 v;uniform vec2 O,A;uniform float s,asp,k,h,m,t,u;uniform vec3 e;
vec4 o;void ov(vec3 x,float a){a=clamp(a,0.,1.);o=vec4(x*a,a)+o*(1.-a);}float bd(vec2 q){vec2 d=abs(q)-.87;return length(max(d,0.))+min(max(d.x,d.y),0.)-.13;}
vec2 rt(vec2 q,float a){float x=sin(a),y=cos(a);return vec2(q.x*y-q.y*x,q.x*x+q.y*y);}float sg(vec2 p,vec2 a,vec2 b){vec2 c=p-a,d=b-a;return length(c-d*clamp(dot(c,d)/dot(d,d),0.,1.));}
float co(vec2 q){q.x=abs(q.x);q.y+=.42;if(q.y+q.x>1.)return length(q-vec2(.25,.75))-.3536;vec2 a=q-vec2(0.,1.),b=q-.5*max(q.x+q.y,0.);return sqrt(min(dot(a,a),dot(b,b)))*sign(q.x-q.y);}
void main(){vec2 q=(v-O)*vec2(asp,1.)/s;o=vec4(0.);float px=2.2/(s*900.);
if(m<1.5){/* la lunette du Chasseur cherche, se bloque, tire */float ou=smoothstep(.0,.35,t-.55)*(1.-smoothstep(.0,.20,k));vec2 p=q-A;float r=length(p),R=mix(2.4,1.02,smoothstep(.55,1.05,t))*(1.+.35*smoothstep(0.,.06,k)*(1.-smoothstep(.06,.2,k)));
if(ou>0.){float se=smoothstep(-.02,.05,r-R);ov(vec3(.008,.009,.016),se*ou*.985);ov(vec3(.0),smoothstep(R-.34,R,r)*(1.-se)*.62*ou);ov(vec3(.55,.60,.72),exp(-pow((r-R)/.012,2.))*.55*ou);
float lk=u;vec3 c=mix(vec3(.94,.92,.84),vec3(1.,.24,.12),lk);float ax=min(abs(p.x),abs(p.y)),al=max(abs(p.x),abs(p.y));float fin=smoothstep(.0075,.0035,ax)*step(.13,al)*step(al,R);float gro=smoothstep(.022,.015,ax)*step(R*.52,al)*step(al,R);float mi=0.;for(int i=1;i<5;i++){float f=float(i)*.105+.08;mi=max(mi,smoothstep(.006,.003,abs(al-f))*step(ax,.030));}
float ri=smoothstep(.009,.004,abs(r-mix(.62,.235,lk)))*(.35+.65*lk);float an=atan(p.y,p.x);ri*=mix(1.,step(.42,abs(fract(an/1.5708+.5)-.5)*2.),lk*.9);ov(c,max(max(fin*.9,gro),max(mi*.9,ri))*ou);o.rgb+=vec3(1.,.16,.06)*exp(-r*r*2600.)*(.7+.3*sin(t*24.))*ou*(.35+.65*lk)*1.5;o.rgb+=vec3(1.,.2,.1)*exp(-r*r*260.)*.35*lk*ou;}
if(k>0.){float f=1.-smoothstep(.24,.36,k),a=atan(q.y,q.x);float r2=length(q),bo=.105*(1.+.28*n2(vec2(a*3.+9.,2.)));float cr=0.;for(int i=0;i<9;i++){float g=float(i)*.698+h1(vec2(float(i),4.))*.45;vec2 z=rt(q,-g);float ln=(.35+1.15*h1(vec2(float(i),6.)))*smoothstep(0.,.13,k);float w=.016*(1.-z.x/ln)+.002;cr=max(cr,smoothstep(w,w*.3,abs(z.y+.045*(n2(vec2(z.x*7.,float(i)))-.5)*2.))*step(.06,z.x)*step(z.x,ln));}float in_=smoothstep(.01,-.01,bd(q));ov(vec3(.05,.03,.02),cr*f*in_*.92);ov(vec3(.93,.84,.68),smoothstep(bo+.075,bo+.03,r2+.035*n2(vec2(a*6.,7.)))*f);ov(vec3(.015,.01,.01),smoothstep(bo+.012,bo-.012,r2)*f);o.rgb+=vec3(1.,.55,.18)*exp(-pow((r2-bo)/.035,2.))*exp(-k*9.)*1.6;}}
else if(m<2.5){/* la gueule du Grand Méchant Loup se referme */float g=k<0.?mix(3.1,.02,pow(smoothstep(-.95,-.02,k),2.6)):mix(.02,3.2,pow(smoothstep(.10,.75,k),1.6));for(int i=0;i<2;i++){float y=i==0?q.y:-q.y;float x=q.x*1.25+(i==0?0.:.5);float f=abs(fract(x)-.5)*2.,big=.62+.38*h1(vec2(floor(x),float(i)));float bas=g+.10*q.x*q.x*.35;float de=bas+(1.-pow(1.-f,.0+1.35))*0.+f*.62*big;float t1=smoothstep(.012,-.012,de-y);float ge=bas+.52;
vec3 iv=mix(vec3(.98,.93,.80),vec3(.62,.44,.26),smoothstep(.0,.62,y-bas-f*.2))*(.70+.45*(1.-f))*(.9+.2*n2(q*9.));ov(iv,t1);float gg=smoothstep(-.03,.03,y-ge-.10*sin(x*6.2832+3.14)*.6);ov(mix(vec3(.45,.05,.05),vec3(.05,.01,.015),smoothstep(0.,.5,y-ge))*(.8+.4*n2(q*6.)),gg);}
float ey=smoothstep(-1.1,-.6,k)*(1.-smoothstep(.25,.6,k));for(int i=0;i<2;i++){vec2 z=(q-vec2(i==0?-.62:.62,g+1.35));z=rt(z,i==0?-.35:.35);float d=length(z*vec2(1.,2.3))-.24;ov(vec3(1.,.78,.18),smoothstep(.02,-.02,d)*ey);ov(vec3(.04,.02,.01),smoothstep(.02,-.01,length(z*vec2(3.4,1.))-.15)*ey);o.rgb+=vec3(1.,.55,.1)*exp(-max(d,0.)*5.)*.35*ey;}}
else if(m<3.5){/* la flèche de Cupidon se plante */float a=smoothstep(-.42,-.02,k);a=a*a;vec2 d=normalize(vec2(1.,-.42));float vb=k>0.?sin(k*46.)*exp(-k*7.)*.055:0.;vec2 z=rt(q-d*(-4.6*(1.-a)),.3975);z.y+=vb*(z.x+.1)*step(z.x,0.);float al=(1.-smoothstep(.55,.95,k))*smoothstep(-.5,-.36,k);ov(vec3(.0),.35*exp(-abs(z.y+.09)*22.)*step(-1.75,z.x)*step(z.x,.1)*al*step(0.,k));ov(vec3(.42,.24,.12)+.10*n2(z*vec2(6.,60.)),smoothstep(.030,.018,abs(z.y))*step(-1.9,z.x)*step(z.x,.02)*al);
vec2 f=z-vec2(-1.62,0.);float pl=step(abs(f.x),.30)*smoothstep(.02,0.,abs(f.y)-(.17-.10*abs(f.x+.05))-.0)*step(.020,abs(f.y));ov(vec3(.98,.42,.58)*(.8+.3*sin(f.x*70.+abs(f.y)*40.)),pl*al);if(k<.0){float c=co(rt(z-vec2(.10,0.),1.5708)/.23);ov(vec3(.93,.16,.30),smoothstep(.04,-.04,c)*al);}if(k>0.){float r=length(q);o.rgb+=vec3(1.,.55,.72)*exp(-pow((r-k*2.6)/.10,2.))*exp(-k*3.5)*.9;float c=co(q/(.42*(1.+.22*exp(-k*6.)*sin(k*22.))));ov(vec3(.93,.14,.30),smoothstep(.03,-.03,c)*(1.-smoothstep(.12,.45,k))*.9);}}
else if(m<4.5){/* les gouttes de la Sorcière */for(int i=0;i<4;i++){float f=float(i),t0=-.62+f*.17;float a=(k-t0)/.42;vec2 z=vec2((h1(vec2(f,3.))-.5)*1.3,mix(2.9,.35-.45*h1(vec2(f,5.)),clamp(a*a,0.,1.)));if(a>0.&&a<1.){vec2 p=q-z;p.y-=max(0.,p.y)*.45;float R=.125,d=length(p)-R;float al=smoothstep(.01,-.01,d);ov(mix(vec3(.12,.42,.06),vec3(.72,1.,.30),smoothstep(-.9,.9,p.y/R+.4)),al);o.rgb+=vec3(1.)*smoothstep(.055,.0,length(p-vec2(-.04,.045)))*.9;o.rgb+=vec3(.4,.9,.15)*exp(-max(d,0.)*13.)*.25;}
if(a>1.){float w=(a-1.)*.42,r=length((q-z)*vec2(1.,1.12)),R=1.1*(1.-exp(-w*3.4))*(1.+.18*n2(vec2(atan(q.y-z.y,q.x-z.x)*3.,f)));float in_=smoothstep(.01,-.01,bd(q))*(1.-smoothstep(.25,.75,k));ov(vec3(.25,.62,.10),smoothstep(.03,-.05,r-R)*in_*.62);o.rgb+=vec3(.75,1.,.35)*exp(-pow((r-R)/.035,2.))*in_*.55;}}}
else if(m<5.5){/* l'épée du Chevalier */float a=smoothstep(-.20,.14,k);vec2 z=rt(q,.6208);float y=mix(3.6,-4.4,a);vec2 p=z-vec2(0.,y);float al=step(k,.3);float w=.115*smoothstep(-1.75,-1.35,p.y);float bl=step(-1.75,p.y)*step(p.y,1.)*smoothstep(.008,-.004,abs(p.x)-w);vec3 st=mix(vec3(.60,.64,.70),vec3(.93,.95,.98),smoothstep(-.1,.02,p.x));st=mix(st,vec3(.48,.22,.09),smoothstep(.48,.68,fb(p*vec2(9.,4.)))*.95);st*=1.-.4*smoothstep(.012,.0,abs(p.x));ov(st,bl*al);ov(vec3(.20,.12,.07),smoothstep(.01,-.01,max(abs(p.x)-.36,abs(p.y-1.05)-.06))*al);ov(vec3(.32,.17,.09),smoothstep(.01,-.01,max(abs(p.x)-.06,abs(p.y-1.4)-.32))*al);
float tr=exp(-pow(z.x/.05,2.))*smoothstep(y-.2,y+.4,z.y)*smoothstep(y+4.6,y+.6,z.y)*(1.-smoothstep(.08,.42,k))*step(-.2,k);o.rgb+=vec3(1.,.93,.80)*tr*1.1;}
else if(m<6.5){/* le bûcher */float gr=smoothstep(.75,1.7,t)*(1.-smoothstep(1.5,2.4,k));float y=(q.y+1.55)*.72,x=q.x*1.15;float f=fb(vec2(x*1.4,y*1.8-t*1.9))*1.2+fb(vec2(x*3.2+4.,y*3.4-t*3.1))*.42;float bd2=.62+.38*n2(vec2(x*1.1+3.,t*.5));float g=(f*bd2-y*mix(1.9,.60,gr)-.02+.12*gr)*smoothstep(4.2,.8,abs(q.x))*gr;vec3 a=mix(vec3(.62,.07,.02),vec3(1.,.46,.07),smoothstep(.10,.40,g));a=mix(a,vec3(1.,.78,.32),smoothstep(.45,1.0,g));a*=.62+.55*fb(vec2(x*2.6,y*2.2-t*2.4));a=mix(vec3(.40,.07,.02)*(.7+.6*fb(vec2(x*2.,y*1.6-t*1.5))),a,smoothstep(-1.75,-.90,q.y));float z=smoothstep(.06,.26,g);o=vec4(a*z,z*.80);}
else if(m<7.5){/* les yeux dans le noir, puis les griffes */float ey=smoothstep(.85,1.15,t)*(1.-smoothstep(.0,.35,k))*(1.-step(.93,sin(t*2.3+.4)));for(int j=0;j<3;j++){float f=float(j);vec2 ce=j==0?vec2(0.,1.52):j==1?vec2(-1.75,.62):vec2(1.75,.80);float sc=j==0?1.:.72,vi=j==0?1.:smoothstep(1.05+.12*f,1.3+.12*f,t);for(int i=0;i<2;i++){vec2 z=(q-ce)/sc-vec2(i==0?-.23:.23,0.);z=rt(z,i==0?.32:-.32);float d=max(length(z*vec2(1.,2.1))-.125,z.y-.045);ov(mix(vec3(1.,.55,.10),vec3(1.,.90,.35),smoothstep(.06,-.06,d)),smoothstep(.012,-.012,d)*ey*vi);ov(vec3(.03,.01,.0),smoothstep(.014,-.004,length(z*vec2(3.2,1.))-.062)*ey*vi);o.rgb+=vec3(1.,.42,.06)*exp(-max(d,0.)*9.)*.35*ey*vi;}}
vec2 w=rt(q,.5);for(int i=0;i<4;i++){float f=float(i),k1=(k+.17-f*.045)/.13;float y=1.35-2.7*clamp(k1,0.,1.);float x=w.x-(f-1.5)*.42-.05*sin(w.y*3.+f);float l=1.35-.1*abs(f-1.5);float wd=.052*sqrt(max(0.,1.-pow(w.y/l,2.)))*(.8+.5*n2(w*16.+f));float on=step(y,w.y)*step(abs(w.y),l)*step(0.,k1)*(1.-smoothstep(.12,.5,k));ov(vec3(.05,.0,.0),smoothstep(wd,wd*.3,abs(x))*on);o.rgb+=vec3(1.,.36,.14)*exp(-abs(x)/.04)*on*(.45+1.3*exp(-abs(w.y-y)*7.));}}
else{/* le souffle de glace du Loup Blanc */float a=smoothstep(-.75,-.02,k)*(1.-smoothstep(0.,.18,k));float b=-bd(q);vec2 g=q*4.6,i=floor(g);float d1=9.,d2=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 w=vec2(float(x),float(y));vec2 z=w+vec2(h1(i+w),h1(i+w+9.))-fract(g);float d=dot(z,z);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}float ar=1.-smoothstep(0.,.11,sqrt(d2)-sqrt(d1));float cr=mix(-.15,1.25,a);float fr=smoothstep(cr+.14,cr-.14,b+.34*(fb(q*5.)-.5))*smoothstep(.01,-.01,-b)*step(.01,a);ov(mix(vec3(.62,.78,.97),vec3(.95,.98,1.),ar),fr*(.62+.33*ar));}
gl_FragColor=o;}`
    ],
    pous: [
      `attribute vec4 a;uniform float t,k,s,asp,px,vie;uniform vec2 O;varying float f,g,z;void main(){vec2 c=(a.xy*2.-1.);float n=a.z,m=a.w,b=n*vie*.55,q=t-b,l=vie*(.45+.55*m),x=clamp(q/l,0.,1.);vec2 p=c*.95;float w=1.;z=m;g=q*(2.+m*4.)+n*6.;
if(k<.5){p.y+=q*(.7+1.5*n);p.x+=sin(q*3.+n*20.)*.22*(1.+q);w=.045+.05*m;}
else if(k<1.5){p*=1.5;p.y+=q*.28*(m+.2);p.x+=sin(q*1.3+n*30.)*.25;w=.035+.05*m;}
else if(k<2.5){float an=n*6.2832,v=1.6+3.6*m;q=t;x=clamp(q/(.5+.9*n),0.,1.);p=c*.2+vec2(cos(an),sin(an))*v*(1.-exp(-q*2.4))*.75;p.y-=q*q*1.3;w=.04+.05*m;}
else if(k<3.5){p.y=-1.+q*(.55+n);p.x=c.x*.95+sin(q*4.+n*20.)*.07;w=.05+.13*m*m;}
else if(k<4.5){p=vec2(c.x*1.9,1.9)-vec2(sin(q*1.7+n*9.)*.4,q*(.75+.6*m));w=.13+.09*m;}
else if(k<5.5){p=vec2(c.x*2.2,2.1)-vec2(sin(q+n*9.)*.3,q*(.8+.8*m));w=.03+.06*m;}
else{p=c*.9;p+=normalize(c+.001)*q*.35;p.y+=q*.5;w=.35+.5*m;}
f=q<0.?0.:smoothstep(0.,.12,x)*(1.-smoothstep(.55,1.,x));gl_Position=vec4(p.x*s/asp+O.x,p.y*s+O.y,0.,1.);gl_PointSize=max(1.,w*s*px*(k>5.5?1.4:1.));}`,
      `precision highp float;varying float f,g,z;uniform float k;uniform vec3 c,c2;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),a;vec3 x=mix(c,c2,z);if(k>3.5&&k<4.5){float q=g,cs=cos(q),sn=sin(q);p=vec2(p.x*cs-p.y*sn,p.x*sn+p.y*cs);p.y/=.35+.3*abs(cos(q*1.3));a=1.-smoothstep(.72,.8,length(p)+p.x*p.x*.25);x*=.78+.3*p.x+.12*cos(q*2.);gl_FragColor=vec4(x*a,a)*f;return;}
if(k>2.5&&k<3.5){a=smoothstep(1.,.86,r)*(.25+.75*smoothstep(.6,.92,r))+.8*(1.-smoothstep(0.,.2,length(p-vec2(-.35,-.4))));gl_FragColor=vec4(x*a,a*.5)*f;return;}
if(k>5.5){a=exp(-r*r*3.)*(1.-smoothstep(.8,1.,r))*.16;gl_FragColor=vec4(x*a,a)*f;return;}a=exp(-r*r*5.)+exp(-r*r*40.);a*=1.-smoothstep(.8,1.,r);gl_FragColor=vec4(x*a,k>4.5?a*.7:0.)*f;}`
    ]
  }
  const prog = ([v, f]) => {
    const p = gl.createProgram()
    for (const [t, s] of [
      [gl.VERTEX_SHADER, v],
      [gl.FRAGMENT_SHADER, f]
    ]) {
      const o = gl.createShader(t)
      gl.shaderSource(o, s)
      gl.compileShader(o)
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o))
      gl.attachShader(p, o)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('lien ' + gl.getProgramInfoLog(p))
    const u = {}
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS)
    for (let i = 0; i < n; i++) {
      const x = gl.getActiveUniform(p, i)
      u[x.name] = [gl.getUniformLocation(p, x.name), x.type]
    }
    return { p, u }
  }
  const set = (q, o) => {
    for (const k in o) {
      const l = q.u[k]
      if (!l) continue
      const v = o[k]
      if (Array.isArray(v)) {
        if (v.length === 9) gl.uniformMatrix3fv(l[0], false, v)
        else gl['uniform' + v.length + 'fv'](l[0], v)
      } else if (l[1] === gl.SAMPLER_2D) gl.uniform1i(l[0], v)
      else gl.uniform1f(l[0], v)
    }
  }
  const buf = d => {
    const b = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, b)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW)
    return b
  }
  const lie = (q, b, pas, l) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, b)
    let o = 0
    for (const [n, k] of l) {
      const i = gl.getAttribLocation(q.p, n)
      if (i >= 0) {
        gl.enableVertexAttribArray(i)
        gl.vertexAttribPointer(i, k, gl.FLOAT, false, pas * 4, o * 4)
      }
      o += k
    }
  }
  function init() {
    if (gl || mort) return !!gl
    try {
      cv = document.createElement('canvas')
      cv.className = 'cine'
      const o = { alpha: false, antialias: true, powerPreference: 'high-performance' }
      gl = cv.getContext('webgl2', o) || cv.getContext('webgl', o)
      if (!gl) throw 0
      cv.addEventListener('webglcontextlost', () => {
        mort = 1
        gl = null
        cancelAnimationFrame(raf)
      })
      for (const k in S1) P[k] = prog(S1[k])
      B.f = buf([-1, -1, 3, -1, -1, 3])
      const N = 11
      const g = []
      const m = []
      let sd = 7
      const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647
      for (let y = 0; y <= N; y++) {
        for (let x = 0; x <= N; x++) {
          const j = 0.62 / N
          g.push([
            (x / N) * 2 - 1 + (x && x < N ? (r() - 0.5) * 2 * j : 0),
            (y / N) * 2 - 1 + (y && y < N ? (r() - 0.5) * 2 * j : 0)
          ])
        }
      }
      const tri = (...l) => {
        const c = [(l[0][0] + l[1][0] + l[2][0]) / 3, (l[0][1] + l[1][1] + l[2][1]) / 3]
        const n = [r(), r(), r()]
        for (const p of l) m.push(...p, ...c, ...n)
      }
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const a = g[y * (N + 1) + x]
          const b = g[y * (N + 1) + x + 1]
          const c = g[(y + 1) * (N + 1) + x]
          const d = g[(y + 1) * (N + 1) + x + 1]
          if (r() > 0.5) {
            tri(a, b, c)
            tri(b, d, c)
          } else {
            tri(a, b, d)
            tri(a, d, c)
          }
        }
      }
      B.m = buf(m)
      B.mn = m.length / 7
      const p = []
      for (let i = 0; i < 420; i++) p.push(r(), r(), r(), r())
      B.p = buf(p)
      return true
    } catch {
      mort = 1
      gl = null
      return false
    }
  }
  const charge = u =>
    new Promise(ok => {
      const i = new Image()
      i.onload = () => ok(i)
      i.onerror = () => ok(null)
      i.src = u
    })
  async function decorTex() {
    for (const k of ['jour0', 'nuit0', 'masque']) {
      if (T['#' + k]) continue
      const im = await charge(DECOR[k])
      if (!im || !gl) throw 0
      const t = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
      for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
        gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE)
      for (const w of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
        gl.texParameteri(gl.TEXTURE_2D, w, gl.LINEAR)
      T['#' + k] = { t }
    }
  }
  async function visuel(id) {
    const u = vue(id)
    let im = u ? await charge(u) : null
    if (im && !photosCartes[id]) {
      const c = document.createElement('canvas')
      c.width = c.height = 512
      c.getContext('2d').drawImage(im, 0, 0, 512, 512)
      im = c
    }
    if (!im) {
      const c = document.createElement('canvas')
      c.width = c.height = 512
      const x = c.getContext('2d')
      const g = x.createLinearGradient(0, 0, 512, 512)
      if (id === 'dos') {
        g.addColorStop(0, '#2b3560')
        g.addColorStop(1, '#141a36')
      } else {
        g.addColorStop(0, '#fbf2d8')
        g.addColorStop(1, '#e8d6a4')
      }
      x.fillStyle = g
      x.fillRect(0, 0, 512, 512)
      x.save()
      x.fillStyle = id === 'dos' ? '#e6b43c' : '#241a1b'
      x.translate(136, 136)
      x.scale(0.94, 0.94)
      x.fill(new Path2D(ICON[id === 'dos' ? 'moon' : (carte(id) || {}).icon] || ''))
      x.restore()
      im = c
    }
    return im
  }
  async function tex(id) {
    const u = vue(id)
    const cle = id + '|' + (u ? u.length + u.slice(-24) : '')
    if (T[id] && T[id].cle === cle) return
    const im = await visuel(id)
    if (!gl) return
    const t = T[id]?.t || gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
    const g2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext
    if (g2) gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, g2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR)
    T[id] = { t, cle, c: moyenne(im) }
  }
  const moyenne = im => {
    try {
      const c = document.createElement('canvas')
      c.width = c.height = 12
      const x = c.getContext('2d')
      x.drawImage(im, 0, 0, 12, 12)
      const d = x.getImageData(0, 0, 12, 12).data
      let s = [0, 0, 0]
      let t = 0.001
      for (let i = 0; i < d.length; i += 4) {
        const a = Math.max(d[i], d[i + 1], d[i + 2])
        const w = ((a - Math.min(d[i], d[i + 1], d[i + 2])) / 255) ** 2 + 0.002
        for (let k = 0; k < 3; k++) s[k] += d[i + k] * w
        t += w
      }
      return s.map(v => v / t / 255)
    } catch {
      return [0.35, 0.42, 0.7]
    }
  }
  const mat = (x, y, z) => {
    const a = Math.cos(x)
    const b = Math.sin(x)
    const c = Math.cos(y)
    const d = Math.sin(y)
    const e = Math.cos(z)
    const f = Math.sin(z)
    return [
      c * e,
      a * f + b * d * e,
      b * f - a * d * e,
      -c * f,
      a * e - b * d * f,
      b * e + a * d * f,
      d,
      -b * c,
      a * c
    ]
  }
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
  const ss = (a, b, x) => {
    x = cl((x - a) / (b - a))
    return x * x * (3 - 2 * x)
  }
  const out = x => 1 - (1 - cl(x)) ** 4
  const inq = x => cl(x) ** 2.2
  const ress = x => {
    x = cl(x)
    return 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2
  }
  const GESTE = {
    fixe: () => [0, 0, 0, 0, 0, 0],
    flotte: q => [0.1 * Math.sin(q * 6), 0.22 * Math.sin(q * 5), 0, 0, 0.06 * Math.sin(q * 6.28), 0],
    tremble: (q, t) => [
      0,
      0.06 * Math.sin(t * 51),
      0.05 * Math.sin(t * 63) * q,
      0.03 * Math.sin(t * 71) * q,
      0.02 * Math.sin(t * 57) * q,
      0
    ],
    tourne: q => [0, 0, 6.2832 * ss(0, 1, q), 0, 0, 0.5 * Math.sin(q * 3.14)],
    hurle: q => [
      -0.55 * Math.sin(q * 3.14),
      0,
      -0.16 * Math.sin(q * 3.14),
      0,
      0.12 * Math.sin(q * 3.14),
      0.5 * Math.sin(q * 3.14)
    ],
    salut: q => [0.5 * Math.sin(q * 3.14), 0, 0, 0, 0, 0.2 * Math.sin(q * 3.14)],
    recul: q => {
      const k = Math.exp(-q * 5) * Math.sin(q * 9)
      return [-0.4 * k, 0, -0.18 * k, 0, 0.08 * k, -1.1 * Math.exp(-q * 4) * (q > 0 ? 1 : 0)]
    },
    cogne: q => {
      const k = q < 0.55 ? -1.1 * ss(0, 0.55, q) : 1.6 * ss(0.55, 0.72, q) - 1.1 - 0.5 * ss(0.72, 1, q)
      return [-0.35 * k, 0, 0.08 * k, 0, -0.14 * k, -1.2 * k]
    },
    guet: q => [0, 0.95 * Math.sin(q * 6.28), 0, 0.25 * Math.sin(q * 6.28), 0, 0],
    pantin: (q, t) => [
      0,
      0.12 * Math.sin(t * 7),
      0.26 * Math.sin(t * 9) * (1 - q * 0.4),
      0,
      0.09 * Math.abs(Math.sin(t * 9)),
      0
    ],
    pirouette: q => [0, 6.2832 * ss(0, 1, q), 0, 0, 0.1 * Math.sin(q * 3.14), 0.4 * Math.sin(q * 3.14)]
  }
  function laCarte(o) {
    const q = P.carte
    gl.useProgram(q.p)
    lie(q, B.m, 7, [
      ['a', 2],
      ['ce', 2],
      ['rn', 3]
    ])
    const f = T[o.id]?.t
    const b = T.dos?.t
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, f)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, b)
    set(q, {
      F: 0,
      K: 1,
      M: mat(...(o.r || [0, 0, 0])),
      tr: o.p || [0, 0, 0],
      O: o.O,
      s: o.s,
      asp: cur.asp,
      E: o.E ? 1 : 0,
      Et: o.E || 0,
      d: o.d || 0,
      char: o.char || 0,
      sw: o.sw ?? -3,
      gr: o.gr || 0,
      al: o.al ?? 1,
      pat: o.pat || 0,
      jag: o.jag || 0,
      ti: o.ti || 0,
      ed: o.ed || 0,
      e: o.e || [1, 0.5, 0.1],
      tc: o.tc || [0.3, 0.8, 0.2],
      cut: o.cut || [0, 0, 0, 0]
    })
    gl.drawArrays(gl.TRIANGLES, 0, B.mn)
  }
  function pous(k, t, o) {
    if (t <= 0) return
    const q = P.pous
    gl.useProgram(q.p)
    lie(q, B.p, 4, [['a', 4]])
    set(q, {
      t,
      k,
      s: o.s,
      asp: cur.asp,
      px: cv.height * 0.5,
      vie: o.vie || 2.2,
      O: o.O,
      c: o.c,
      c2: o.c2 || o.c
    })
    gl.depthMask(false)
    gl.drawArrays(gl.POINTS, 0, o.n || 260)
    gl.depthMask(true)
  }
  function image1() {
    if (!cur || !gl) return
    const c = cur
    const t = (performance.now() - c.t0) / 1000
    const W = cv.width
    const H = cv.height
    c.asp = W / H
    if (c.ciel) {
      const x = cl((t - 0.15) / c.dure)
      const k = x * x * x * (x * (x * 6 - 15) + 10)
      gl.viewport(0, 0, W, H)
      gl.disable(gl.BLEND)
      gl.disable(gl.DEPTH_TEST)
      gl.useProgram(P.ciel.p)
      lie(P.ciel, B.f, 2, [['a', 2]])
      ;['jour0', 'nuit0', 'masque'].forEach((n, i) => {
        gl.activeTexture(gl.TEXTURE0 + i)
        gl.bindTexture(gl.TEXTURE_2D, T['#' + n].t)
      })
      set(P.ciel, { J: 0, N: 1, Q: 2, R: [W, H], t, k, sens: c.ciel, zo: 1 - 0.055 * ss(0, c.dure + 0.9, t) })
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      raf = requestAnimationFrame(image1)
      return
    }
    const u = Math.min(innerWidth * 0.62, innerHeight * 0.4, 360)
    const s = u / innerHeight
    const sh = c.choc && t > c.h ? Math.exp(-(t - c.h) * 5) * c.choc : 0
    const O = [Math.sin(t * 83) * sh * 0.03, 0.17 + Math.cos(t * 97) * sh * 0.03]
    gl.viewport(0, 0, W, H)
    gl.disable(gl.DEPTH_TEST)
    gl.disable(gl.BLEND)
    gl.useProgram(P.fond.p)
    lie(P.fond, B.f, 2, [['a', 2]])
    const vis = c.vis ? c.vis(t) : 1 - ss(c.h, c.h + 0.7, t)
    set(P.fond, {
      R: [W, H],
      O,
      t,
      s,
      c: c.c,
      fc: c.fc || c.e,
      flash: c.flash && t > c.h ? Math.exp(-(t - c.h) * 7) * c.flash : 0,
      glow: ss(0.2, 1, t) * 0.35 + (t > c.h ? Math.exp(-(t - c.h) * 1.6) * 0.8 : 0),
      ombre: ss(0.45, 0.95, t) * vis,
      ray: c.ray ?? 0.5,
      clair: c.clair || 0
    })
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    c.dessine(t, { s, O })
    raf = requestAnimationFrame(image1)
  }
  function acte(m, t, h, b, x = {}) {
    const q = P.acte
    gl.useProgram(q.p)
    lie(q, B.f, 2, [['a', 2]])
    set(q, { O: b.O, A: x.A || [0, 0], s: b.s, asp: cur.asp, k: t - h, h, m, t, u: x.u || 0, e: cur.e })
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const taille = () => {
    const r = Math.min(devicePixelRatio || 1, Math.sqrt(1.9e6 / (innerWidth * innerHeight)), 2)
    cv.width = Math.round(innerWidth * r)
    cv.height = Math.round(innerHeight * r)
  }
  addEventListener('resize', () => {
    if (cur && cv) taille()
  })
  const entree = (t, d = 0) => {
    const a = out((t - d) / 0.95)
    const b = ress((t - d) / 1.05)
    return {
      r: [0.5 * (1 - a), Math.PI * (1 - b), -0.28 * (1 - a)],
      p: [0, -1.5 * (1 - a), -3.4 * (1 - a)],
      al: ss(0, 0.22, t - d)
    }
  }
  const mele = (e, g, t, h) => ({
    ...e,
    r: e.r.map((x, i) => x + g[i]),
    p: e.p.map((x, i) => x + g[i + 3] + (i === 2 ? 0.16 * ss(1, h + 1.6, t) : 0))
  })
  return {
    pret: () => init(),
    visuel,
    ciel: (sens, dure) => ({ ids: [], ciel: sens, dure }),
    async prepare(sc) {
      if (sc.ciel) return decorTex()
      await Promise.all([...new Set([...sc.ids, 'dos'])].map(tex))
      sc.c = sc.c || T[sc.ids[0]]?.c || [0.4, 0.45, 0.8]
    },
    joue(el, sc) {
      if (!gl) return
      cancelAnimationFrame(raf)
      el.prepend(cv)
      taille()
      cur = { h: 1.75, e: [1, 0.5, 0.15], ...sc, t0: performance.now() }
      image1()
    },
    stop() {
      cancelAnimationFrame(raf)
      cur = null
      cv?.remove()
    },
    mort(id, f) {
      const h = f.h || 1.75
      const G = GESTE[f.g] || GESTE.flotte
      return {
        ids: [id],
        h,
        choc: f.choc ?? 0.7,
        flash: f.flash ?? 0.5,
        e: f.e,
        fc: f.fc,
        c: f.c,
        ray: f.ray,
        vis: f.reste ? () => 1 : null,
        dessine(t, b) {
          const q = cl((t - 0.98) / (h - 0.98))
          const k = t - h - (f.retard || 0)
          const kc = t - h
          const z = mele(entree(t), t > 0.98 && q < 1 ? G(q, t) : [0, 0, 0, 0, 0, 0], t, h)
          const x = {
            id,
            ...b,
            ...z,
            sw: -0.5 + (t - 0.75) * 1.9,
            e: f.e,
            pat: f.pat,
            char: f.char || 0,
            tc: f.tc || f.e
          }
          const dd = f.dure || 1.5
          const d = k > 0 ? k / dd : 0
          if (f.avant) pous(f.avant, t - 0.9, { ...b, c: f.c1 || f.e, c2: f.c2 || f.e, n: 120, vie: 2.6 })
          if (k <= 0)
            laCarte({ ...x, ti: f.ti ? ss(h - 0.5, h, t) * f.ti : 0, gr: f.gr ? ss(1, h, t) : 0, pat: 0 })
          else if (f.grace) {
            const v = Math.sin(Math.min(1, k / 1.1) * Math.PI) * 0.42
            laCarte({ ...x, d: v > 0.004 ? v : 0, char: 1 })
          } else if (f.coupe) {
            const n = f.coupe.length - 1
            const [a, j] = f.ligne
            const nx = Math.cos(a)
            const ny = Math.sin(a)
            for (let i = 0; i < n; i++) {
              const m = n > 1 ? (i / (n - 1)) * 2 - 1 : 0
              const w = Math.max(0, k - 0.1 - i * 0.035)
              const y = {
                ...x,
                cut: [nx, ny, f.coupe[i], f.coupe[i + 1]],
                jag: j,
                ed: Math.exp(-k * 2.2) * 1.6,
                al: 1 - ss(0.75, 1.6, k),
                gr: f.gr || 0,
                r: [
                  z.r[0] + w * (i % 2 ? 0.7 : -0.5),
                  z.r[1] + w * m * 0.8,
                  z.r[2] - m * w * (f.tourne ?? 0.45)
                ],
                p: [
                  z.p[0] + nx * m * (0.05 * ss(0, 0.1, k) + w * (f.ecart ?? 0.55)),
                  z.p[1] + ny * m * w * (f.ecart ?? 0.55) - w * w * (f.chute ?? 1),
                  z.p[2] + w * 0.3 * m
                ]
              }
              if (y.al > 0) laCarte(y)
            }
          } else if (f.eclat) {
            gl.enable(gl.DEPTH_TEST)
            gl.clear(gl.DEPTH_BUFFER_BIT)
            const y = 1 - ss(0.7, 1.5, k)
            if (y > 0) laCarte({ ...x, E: 0.001 + out(k / 1.7) * 1.35, al: y })
            gl.disable(gl.DEPTH_TEST)
          } else if (f.monte) {
            const y = inq(k / 1.5)
            laCarte({
              ...x,
              p: [z.p[0], z.p[1] + y * 3.6, z.p[2]],
              r: [z.r[0] - 0.3 * y, z.r[1], z.r[2]],
              al: 1 - ss(0.9, 1.5, k)
            })
          } else if (f.glisse) {
            const y = inq(k / 0.9)
            laCarte({
              ...x,
              p: [z.p[0] + y * 6, z.p[1] + y * 0.4, z.p[2]],
              r: [z.r[0], z.r[1] + y * 0.9, z.r[2] - y * 0.7]
            })
          } else if (d < 1) laCarte({ ...x, d: cl(d) * 0.999 + 0.001, ti: f.ti || 0, gr: f.gr || 0 })
          if (f.acte) {
            let xx = {}
            if (f.acte === 1) {
              const v = ss(1.72, 2.02, t)
              const a = 1 - v
              xx = {
                A: [
                  a * (1.05 * Math.cos(t * 3.1) + 0.35 * Math.sin(t * 7.3)) +
                    (kc > 0 ? 0 : 0.012 * Math.sin(t * 9)),
                  a * (0.72 * Math.sin(t * 4.3)) +
                    (kc > 0 ? 0 : 0.014 * Math.cos(t * 7)) +
                    (kc > 0 ? 0.55 * Math.exp(-kc * 9) * ss(0, 0.05, kc) : 0)
                ],
                u: ss(1.95, 2.1, t)
              }
            }
            acte(f.acte, t, h, b, xx)
          }
          if (k > 0) {
            for (const [n, p] of (f.pous || [[0, 260]]).entries())
              pous(p[0], k - (p[3] || 0), {
                ...b,
                n: p[1],
                vie: p[2] || 2.3,
                c: f.c1 && n ? f.c1 : f.e,
                c2: f.c2 || f.e
              })
          }
        }
      }
    },
    fin(l, f) {
      const n = l.length
      return {
        ids: l,
        h: 1.3,
        choc: 0,
        flash: 0.35,
        e: f.e,
        c: f.c,
        ray: 1.5,
        clair: f.clair,
        vis: () => 1,
        dessine(t, b) {
          pous(1, t - 0.2, { ...b, n: 240, vie: 6, c: f.e, c2: f.c2 })
          l.map((id, i) => [id, i, Math.abs(i - (n - 1) / 2)])
            .sort((a, c) => c[2] - a[2])
            .forEach(([id, i, q]) => {
              const m = i - (n - 1) / 2
              const z = entree(t, 0.12 + q * 0.16)
              const v = n > 3 ? 0.68 : n > 1 ? 0.78 : 1
              const o = ss(0.6, 1.4, t)
              laCarte({
                id,
                ...b,
                s: b.s * v,
                r: [
                  z.r[0] + 0.05 * Math.sin(t * 1.1 + i),
                  z.r[1] + 0.1 * Math.sin(t * 0.9 + i * 0.7),
                  z.r[2] - m * 0.17 * o
                ],
                p: [
                  z.p[0] + m * (n > 3 ? 0.92 : 1.05) * o,
                  z.p[1] - q * q * 0.13 * o + 0.04 * Math.sin(t * 1.3 + i),
                  z.p[2] - q * 0.3
                ],
                al: z.al,
                sw: -0.6 + (t - 1.1 - i * 0.12) * 1.5,
                gr: f.gr || 0
              })
            })
          pous(f.p ?? 4, t - 1.1, { ...b, n: f.np ?? 70, vie: 4.5, c: f.e, c2: f.c2 })
        }
      }
    },
    voile() {
      return {
        ids: ['servante'],
        h: 1.25,
        choc: 0.2,
        flash: 0.3,
        e: [1, 0.75, 0.85],
        vis: () => 1,
        dessine(t, b) {
          const k = ss(0.75, 1.25, t)
          const j = ss(1.3, 2, t)
          const z = entree(t)
          laCarte({
            id: 'dos',
            ...b,
            r: [0, Math.PI, -0.1 - k * 0.5],
            p: [-k * 2.7, 0.1 * k, -0.6 - k],
            al: ss(0, 0.3, t) * (1 - ss(1.1, 1.5, t))
          })
          laCarte({
            id: 'servante',
            ...b,
            r: [0, Math.PI * (1 - j), 0.35 * (1 - ss(0.5, 1.3, t))],
            p: [3.4 * (1 - out((t - 0.45) / 0.95)), 0, 0.25],
            al: ss(0.4, 0.6, t),
            sw: -0.5 + (t - 1.8) * 1.6
          })
          pous(1, t - 1.3, { ...b, n: 160, vie: 3, c: [1, 0.8, 0.9], c2: [1, 0.95, 0.8] })
        }
      }
    }
  }
})()
