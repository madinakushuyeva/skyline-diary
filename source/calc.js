const R=Math.PI/180,norm=x=>((x%360)+360)%360;
function jdOf(ms){return ms/864e5+2440587.5}
function kep(M,e){let E=M+e*Math.sin(M)*(1+e*Math.cos(M));for(let i=0;i<8;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E}
function orb(o){const N=o.N*R,i=o.i*R,w=o.w*R,M=norm(o.M)*R,e=o.e,a=o.a,E=kep(M,e),xv=a*(Math.cos(E)-e),yv=a*Math.sqrt(1-e*e)*Math.sin(E),v=Math.atan2(yv,xv),r=Math.hypot(xv,yv),u=v+w;return{x:r*(Math.cos(N)*Math.cos(u)-Math.sin(N)*Math.sin(u)*Math.cos(i)),y:r*(Math.sin(N)*Math.cos(u)+Math.cos(N)*Math.sin(u)*Math.cos(i))}}
function positions(ms){const d=jdOf(ms)-2451543.5;
const el={mercury:{N:48.3313+3.24587e-5*d,i:7.0047,w:29.1241+1.01444e-5*d,a:.387098,e:.205635+5.59e-10*d,M:168.6562+4.0923344368*d},
venus:{N:76.6799+2.4659e-5*d,i:3.3946,w:54.891+1.38374e-5*d,a:.72333,e:.006773-1.302e-9*d,M:48.0052+1.6021302244*d},
mars:{N:49.5574+2.11081e-5*d,i:1.8497,w:286.5016+2.92961e-5*d,a:1.523688,e:.093405+2.516e-9*d,M:18.6021+.5240207766*d},
jupiter:{N:100.4542+2.76854e-5*d,i:1.303,w:273.8777+1.64505e-5*d,a:5.20256,e:.048498+4.469e-9*d,M:19.895+.0830853001*d},
saturn:{N:113.6634+2.3898e-5*d,i:2.4886,w:339.3939+2.97661e-5*d,a:9.55475,e:.055546-9.499e-9*d,M:316.967+.0334442282*d},
uranus:{N:74.0005+1.3978e-5*d,i:.7733,w:96.6612+3.0565e-5*d,a:19.18171,e:.047318+7.45e-9*d,M:142.5905+.011725806*d},
neptune:{N:131.7806+3.0173e-5*d,i:1.77,w:272.8461-6.027e-6*d,a:30.05826,e:.008606+2.15e-9*d,M:260.2471+.005995147*d}};
const sw=282.9404+4.70935e-5*d,sM=356.047+.9856002585*d,s=orb({N:0,i:0,w:sw,a:1,e:.016709-1.151e-9*d,M:sM});
const out={sun:norm(Math.atan2(s.y,s.x)/R)};
const mo={N:125.1228-.0529538083*d,i:5.1454,w:318.0634+.1643573223*d,a:60.2666,e:.0549,M:115.3654+13.0649929509*d},m=orb(mo);
const Ms=sM*R,Mm=mo.M*R,Ls=(sM+sw)*R,Lm=(mo.M+mo.w+mo.N)*R,D=Lm-Ls,F=Lm-mo.N*R,S=Math.sin;
out.moon=norm(Math.atan2(m.y,m.x)/R-1.274*S(Mm-2*D)+.658*S(2*D)-.186*S(Ms)-.059*S(2*Mm-2*D)-.057*S(Mm-2*D+Ms)+.053*S(Mm+2*D)+.046*S(2*D-Ms)+.041*S(Mm-Ms)-.035*S(D)-.031*S(Mm+Ms)-.015*S(2*F-2*D)+.011*S(Mm-4*D));
for(const k in el){const h=orb(el[k]);out[k]=norm(Math.atan2(h.y+s.y,h.x+s.x)/R)}return out}
function angles(ms,lat,lon){const jd=jdOf(ms),d=jd-2451543.5,ramc=norm(280.46061837+360.98564736629*(jd-2451545)+lon)*R,eps=(23.4393-3.563e-7*d)*R;
return{asc:norm(Math.atan2(Math.cos(ramc),-(Math.sin(ramc)*Math.cos(eps)+Math.tan(lat*R)*Math.sin(eps)))/R),mc:norm(Math.atan2(Math.sin(ramc),Math.cos(ramc)*Math.cos(eps))/R)}}
if(typeof module!=='undefined')module.exports={positions,angles};
