var Gp=0,Hu=1,Vp=2;var pr=1,Xp=2,uo=3,Vi=0,Nn=1,ln=2,mr=0,fo=1,Mn=2,zu=3,Gu=4,Mc=5;var gr=100,Wp=101,qp=102,Yp=103,Kp=104,Sc=200,Oa=201,Zp=202,$p=203,Ba=204,Vu=205,Jp=206,jp=207,Qp=208,em=209,tm=210,nm=211,im=212,sm=213,rm=214,Xl=0,Wl=1,ql=2,Kr=3,Yl=4,Kl=5,Zl=6,$l=7,ka=0,om=1,am=2,Xi=0,Xu=1,Wu=2,qu=3,po=4,Ha=5,Yu=6,Ku=7,Ru="attached",lm="detached",Zu=300,xr=301,mo=302,bc=303,Ec=304,oi=1e3,Ei=1001,Zr=1002,an=1003,Tc=1004;var _r=1005;var Yt=1006,go=1007;var ti=1008;var Xn=1009,$u=1010,Ju=1011,xo=1012,wc=1013,Di=1014,gi=1015,xi=1016,Ac=1017,Rc=1018,yr=1020,ju=35902,Qu=35899,ef=1021,tf=1022,ni=1023,ls=1026,vs=1027,Cc=1028,Ic=1029,Wi=1030,Pc=1031;var Lc=1033,za=33776,Ga=33777,Va=33778,Xa=33779,Nc=35840,Dc=35841,Uc=35842,Fc=35843,Oc=36196,Bc=37492,kc=37496,Hc=37488,zc=37489,Wa=37490,Gc=37491,Vc=37808,Xc=37809,Wc=37810,qc=37811,Yc=37812,Kc=37813,Zc=37814,$c=37815,Jc=37816,jc=37817,Qc=37818,eh=37819,th=37820,nh=37821,ih=36492,sh=36494,rh=36495,oh=36283,ah=36284,qa=36285,lh=36286,ch=2200,cm=2201,hm=2202,er=2300,tr=2301,Gl=2302,Cu=2303,$s=2400,Js=2401,na=2402,hh=2500,um=2501,nf=0,Ya=1,_o=2,fm=3200;var yo=0,dm=1,Ms="",Zt="srgb",Jn="srgb-linear",ia="linear",Dt="srgb";var Vl=7680;var pm=519,mm=512,gm=513,xm=514,sf=515,_m=516,ym=517,rf=518,of=519,af=35044;var lf="300 es",Ti=2e3,$r=2001;function Rg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vm(){let i=Jr("canvas");return i.style.display="block",i}var Kd={},jr=null;function sa(...i){let e="THREE."+i.shift();jr?jr("log",e,...i):console.log(e,...i)}function Mm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Mm(i);let e="THREE."+i.shift();if(jr)jr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Mm(i);let e="THREE."+i.shift();if(jr)jr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qs(...i){let e=i.join(" ");e in Kd||(Kd[e]=!0,Oe(...i))}function Sm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bm={[Xl]:Xl,[ql]:Zl,[Yl]:Yl,[Kr]:Kl,[Wl]:Wl,[Zl]:ql,[$l]:$l,[Kl]:Kr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zd=1234567,jo=Math.PI/180,nr=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function cf(i,e){return(i%e+e)%e}function Ig(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pg(i,e,t){return i!==e?(t-i)/(e-i):0}function Qo(i,e,t){return(1-t)*i+t*e}function Lg(i,e,t,n){return Qo(i,e,1-Math.exp(-t*n))}function Ng(i,e=1){return e-Math.abs(cf(i,e*2)-e)}function Dg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Og(i,e){return i+Math.random()*(e-i)}function Bg(i){return i*(.5-Math.random())}function kg(i){i!==void 0&&(Zd=i);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hg(i){return i*jo}function zg(i){return i*nr}function Gg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(i,e){if(e.constructor===Float32Array)return i;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ff(i,e){if(e.constructor===Float32Array)return i;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fh={DEG2RAD:jo,RAD2DEG:nr,generateUUID:Ui,clamp:mt,euclideanModulo:cf,mapLinear:Ig,inverseLerp:Pg,lerp:Qo,damp:Lg,pingpong:Ng,smoothstep:Dg,smootherstep:Ug,randInt:Fg,randFloat:Og,randFloatSpread:Bg,seededRandom:kg,degToRad:Hg,radToDeg:zg,isPowerOfTwo:Gg,ceilPowerOfTwo:Vg,floorPowerOfTwo:hf,setQuaternionFromProperEuler:Xg,normalize:ff,denormalize:uf},_f=class _f{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_f.prototype.isVector2=!0;var oe=_f,Ht=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yf=class yf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yf.prototype.isVector3=!0;var D=yf,eu=new D,$d=new Ht,vf=class vf{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],M=s[4],S=s[7],E=s[2],_=s[5],v=s[8];return r[0]=o*x+a*y+l*E,r[3]=o*m+a*M+l*_,r[6]=o*g+a*S+l*v,r[1]=c*x+h*y+u*E,r[4]=c*m+h*M+u*_,r[7]=c*g+h*S+u*v,r[2]=f*x+d*y+p*E,r[5]=f*m+d*M+p*_,r[8]=f*g+d*S+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tu.makeScale(e,t)),this}rotate(e){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tu.makeRotation(-e)),this}translate(e,t){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vf.prototype.isMatrix3=!0;var nt=vf,tu=new nt,Jd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wg(){let i={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jn]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:Jd,fromXYZ:jd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Jd,fromXYZ:jd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var pt=Wg();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cr===void 0&&(Cr=Jr("canvas")),Cr.width=e.width,Cr.height=e.height;let s=Cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qg=0,Qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nu(s[o].image)):r.push(nu(s[o]))}else r=nu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Yg=0,iu=new D,yn=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Yt,o=ti,a=ni,l=Xn,c=i.DEFAULT_ANISOTROPY,h=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Ui(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Zu;yn.DEFAULT_ANISOTROPY=1;var Mf=class Mf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,S=(d+1)/2,E=(g+1)/2,_=(h+f)/4,v=(u+x)/4,b=(p+m)/4;return M>S&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=_/n,r=v/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mf.prototype.isVector4=!0;var St=Mf,jl=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vc=class vc{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kg,e,Zg)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Cs.crossVectors(n,di),Cs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Cs.crossVectors(n,di)),Cs.normalize(),fl.crossVectors(di,Cs),s[0]=Cs.x,s[4]=fl.x,s[8]=di.x,s[1]=Cs.y,s[5]=fl.y,s[9]=di.y,s[2]=Cs.z,s[6]=fl.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],M=n[7],S=n[11],E=n[15],_=s[0],v=s[4],b=s[8],P=s[12],C=s[1],L=s[5],R=s[9],U=s[13],I=s[2],O=s[6],w=s[10],F=s[14],K=s[3],G=s[7],q=s[11],Q=s[15];return r[0]=o*_+a*C+l*I+c*K,r[4]=o*v+a*L+l*O+c*G,r[8]=o*b+a*R+l*w+c*q,r[12]=o*P+a*U+l*F+c*Q,r[1]=h*_+u*C+f*I+d*K,r[5]=h*v+u*L+f*O+d*G,r[9]=h*b+u*R+f*w+d*q,r[13]=h*P+u*U+f*F+d*Q,r[2]=p*_+x*C+m*I+g*K,r[6]=p*v+x*L+m*O+g*G,r[10]=p*b+x*R+m*w+g*q,r[14]=p*P+x*U+m*F+g*Q,r[3]=y*_+M*C+S*I+E*K,r[7]=y*v+M*L+S*O+E*G,r[11]=y*b+M*R+S*w+E*q,r[15]=y*P+M*U+S*F+E*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*d-c*f,M=a*d-c*u,S=a*f-l*u,E=o*d-c*h,_=o*f-l*h,v=o*u-a*h;return t*(x*y-m*M+g*S)-n*(p*y-m*E+g*_)+s*(p*M-x*E+g*v)-r*(p*S-x*_+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*a-n*o,M=t*l-s*o,S=t*c-r*o,E=n*l-s*a,_=n*c-r*a,v=s*c-r*l,b=h*x-u*p,P=h*m-f*p,C=h*g-d*p,L=u*m-f*x,R=u*g-d*x,U=f*g-d*m,I=y*U-M*R+S*L+E*C-_*P+v*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(a*U-l*R+c*L)*O,e[1]=(s*R-n*U-r*L)*O,e[2]=(x*v-m*_+g*E)*O,e[3]=(f*_-u*v-d*E)*O,e[4]=(l*C-o*U-c*P)*O,e[5]=(t*U-s*C+r*P)*O,e[6]=(m*S-p*v-g*M)*O,e[7]=(h*v-f*S+d*M)*O,e[8]=(o*R-a*C+c*b)*O,e[9]=(n*C-t*R-r*b)*O,e[10]=(p*_-x*S+g*y)*O,e[11]=(u*S-h*_-d*y)*O,e[12]=(a*P-o*L-l*b)*O,e[13]=(t*L-n*P+s*b)*O,e[14]=(x*M-p*E-m*y)*O,e[15]=(h*E-u*M+f*y)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,M=l*h,S=l*u,E=n.x,_=n.y,v=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+S)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(f+g))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(p+M)*v,s[9]=(m-y)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),l=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let c=1/o,h=1/a,u=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,t.setFromRotationMatrix(Ci),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ti,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Ti)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$r)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Ti)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===$r)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};vc.prototype.isMatrix4=!0;var Fe=vc,Ir=new D,Ci=new Fe,Kg=new D(0,0,0),Zg=new D(1,1,1),Cs=new D,fl=new D,di=new D,Qd=new Fe,ep=new Ht,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ep.setFromEuler(this),this.setFromQuaternion(ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$g=0,tp=new D,Pr=new Ht,es=new Fe,dl=new D,ko=new D,Jg=new D,jg=new Ht,np=new D(1,0,0),ip=new D(0,1,0),sp=new D(0,0,1),rp={type:"added"},Qg={type:"removed"},Lr={type:"childadded",child:null},su={type:"childremoved",child:null},Xt=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new vn,n=new Ht,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new nt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(ip,e)}rotateZ(e){return this.rotateOnAxis(sp,e)}translateOnAxis(e,t){return tp.copy(e).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(ip,e)}translateZ(e){return this.translateOnAxis(sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dl.copy(e):dl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(ko,dl,this.up):es.lookAt(dl,ko,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(es),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rp),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qg),su.child=e,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rp),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,Jg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new D(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},pl={h:0,s:0,l:0};function ru(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=cf(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ru(o,r,e+1/3),this.g=ru(o,r,e),this.b=ru(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=Em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return pt.workingToColorSpace(Hn.copy(this),e),Math.round(mt(Hn.r*255,0,255))*65536+Math.round(mt(Hn.g*255,0,255))*256+Math.round(mt(Hn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Zt){pt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,s=Hn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(pl);let n=Qo(Is.h,pl.h,t),s=Qo(Is.s,pl.s,t),r=Qo(Is.l,pl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new re;re.NAMES=Em;var oa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ii=new D,ts=new D,ou=new D,ns=new D,Nr=new D,Dr=new D,op=new D,au=new D,lu=new D,cu=new D,hu=new St,uu=new St,fu=new St,os=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ii.subVectors(s,t),ts.subVectors(n,t),ou.subVectors(e,t);let o=Ii.dot(Ii),a=Ii.dot(ts),l=Ii.dot(ou),c=ts.dot(ts),h=ts.dot(ou),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return hu.setScalar(0),uu.setScalar(0),fu.setScalar(0),hu.fromBufferAttribute(e,t),uu.fromBufferAttribute(e,n),fu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hu,r.x),o.addScaledVector(uu,r.y),o.addScaledVector(fu,r.z),o}static isFrontFacing(e,t,n,s){return Ii.subVectors(n,t),ts.subVectors(e,t),Ii.cross(ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ii.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,n),Dr.subVectors(r,n),au.subVectors(e,n);let l=Nr.dot(au),c=Dr.dot(au);if(l<=0&&c<=0)return t.copy(n);lu.subVectors(e,s);let h=Nr.dot(lu),u=Dr.dot(lu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Nr,o);cu.subVectors(e,r);let d=Nr.dot(cu),p=Dr.dot(cu);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Dr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return op.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(op,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Nr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ml.copy(n.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),gl.subVectors(this.max,Ho),Ur.subVectors(e.a,Ho),Fr.subVectors(e.b,Ho),Or.subVectors(e.c,Ho),Ps.subVectors(Fr,Ur),Ls.subVectors(Or,Fr),qs.subVectors(Ur,Or);let t=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-qs.z,qs.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,qs.z,0,-qs.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-qs.y,qs.x,0];return!du(t,Ur,Fr,Or,gl)||(t=[1,0,0,0,1,0,0,0,1],!du(t,Ur,Fr,Or,gl))?!1:(xl.crossVectors(Ps,Ls),t=[xl.x,xl.y,xl.z],du(t,Ur,Fr,Or,gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new D,new D,new D,new D,new D,new D,new D,new D],Pi=new D,ml=new Pn,Ur=new D,Fr=new D,Or=new D,Ps=new D,Ls=new D,qs=new D,Ho=new D,gl=new D,xl=new D,Ys=new D;function du(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ys.fromArray(i,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var pn=new D,_l=new oe,tx=0,wt=class extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=af,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.array)}};var aa=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},nx=new Pn,zo=new D,pu=new D,ai=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(pu)),this.expandByPoint(zo.copy(e.center).sub(pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ix=0,bi=new Fe,mu=new Xt,Br=new D,pi=new Pn,Go=new Pn,wn=new D,gt=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rg(e)?la:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return mu.lookAt(e),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(pi.min,Go.min),pi.expandByPoint(wn),wn.addVectors(pi.max,Go.max),pi.expandByPoint(wn)):(pi.expandByPoint(Go.min),pi.expandByPoint(Go.max))}pi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(Br.fromBufferAttribute(e,c),wn.add(Br)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let h=new D,u=new D,f=new D,d=new oe,p=new oe,x=new oe,m=new D,g=new D;function y(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(R),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),a[P].add(m),a[C].add(m),a[L].add(m),l[P].add(g),l[C].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,C=M.length;P<C;++P){let L=M[P],R=L.start,U=L.count;for(let I=R,O=R+U;I<O;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new D,E=new D,_=new D,v=new D;function b(P){_.fromBufferAttribute(s,P),v.copy(_);let C=a[P];S.copy(C),S.sub(_.multiplyScalar(_.dot(C))).normalize(),E.crossVectors(v,C);let R=E.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,R)}for(let P=0,C=n.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new wt(f,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=af,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ap(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $n=new D,Us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?uh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.data.array)}},gu=new D,sx=new D,rx=new nt,Li=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gu.subVectors(n,t).cross(sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rx.getNormalMatrix(e),s=this.coplanarPoint(gu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ox=0,Ln=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=fo,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=Vu,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vl,this.stencilZFail=Vl,this.stencilZPass=Vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zn=class extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kr,Vo=new D,Hr=new D,zr=new D,Gr=new oe,Xo=new oe,Tm=new Fe,yl=new D,Wo=new D,vl=new D,lp=new oe,xu=new oe,cp=new oe,Qn=class extends Xt{constructor(e=new zn){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sr(t,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new Us(n,3,0,!1)),kr.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=kr,this.material=e,this.center=new oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),Tm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ml(yl.set(-.5,-.5,0),zr,o,Hr,s,r),Ml(Wo.set(.5,-.5,0),zr,o,Hr,s,r),Ml(vl.set(.5,.5,0),zr,o,Hr,s,r),lp.set(0,0),xu.set(1,0),cp.set(1,1);let a=e.ray.intersectTriangle(yl,Wo,vl,!1,Vo);if(a===null&&(Ml(Wo.set(-.5,.5,0),zr,o,Hr,s,r),xu.set(0,1),a=e.ray.intersectTriangle(yl,vl,Wo,!1,Vo),a===null))return;let l=e.ray.origin.distanceTo(Vo);l<e.near||l>e.far||t.push({distance:l,point:Vo.clone(),uv:os.getInterpolation(Vo,yl,Wo,vl,lp,xu,cp,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ml(i,e,t,n,s,r){Gr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xo.x=r*Gr.x-s*Gr.y,Xo.y=s*Gr.x+r*Gr.y):Xo.copy(Gr),i.copy(e),i.x+=Xo.x,i.y+=Xo.y,i.applyMatrix4(Tm)}var ss=new D,_u=new D,Sl=new D,bl=new D,rr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_u.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),bl.copy(this.origin).sub(_u);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sl),a=bl.dot(this.direction),l=-bl.dot(Sl),c=bl.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_u).addScaledVector(Sl,f),d}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,S=Math.abs(l),E=Math.abs(c),_=Math.abs(h),v,b,P,C,L,R,U,I,O,w,F,K;if(S>=E&&S>=_?(P=l,R=u,O=p,K=g,l>=0?(v=c,b=h,C=f,L=d,U=x,I=m,w=y,F=M):(v=h,b=c,C=d,L=f,U=m,I=x,w=M,F=y)):E>=_?(P=c,R=f,O=x,K=y,c>=0?(v=h,b=l,C=d,L=u,U=m,I=p,w=M,F=g):(v=l,b=h,C=u,L=d,U=p,I=m,w=g,F=M)):(P=h,R=d,O=m,K=M,h>=0?(v=l,b=c,C=u,L=f,U=p,I=x,w=g,F=y):(v=c,b=l,C=f,L=u,U=x,I=p,w=y,F=g)),P===0)return null;let G=v/P,q=b/P,Q=1/P,ae=C-G*R,Ce=L-q*R,Z=U-G*O,pe=I-q*O,Re=w-G*K,Xe=F-q*K,be=Re*pe-Xe*Z,Ke=ae*Xe-Ce*Re,Kt=Z*Ce-pe*ae;if(s){if(be<0||Ke<0||Kt<0)return null}else if((be<0||Ke<0||Kt<0)&&(be>0||Ke>0||Kt>0))return null;let je=be+Ke+Kt;if(je===0)return null;let dt=Q*(be*R+Ke*O+Kt*K);return(je>0?dt<0:dt>0)?null:this.at(dt/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hp=new Fe,Ks=new rr,El=new ai,up=new D,Tl=new D,wl=new D,Al=new D,yu=new D,Rl=new D,fp=new D,Cl=new D,ke=class extends Xt{constructor(e=new gt,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(yu.fromBufferAttribute(u,e),o?Rl.addScaledVector(yu,h):Rl.addScaledVector(yu.sub(t),h))}t.add(Rl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(El.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(El,up)===null||Ks.origin.distanceToSquared(up)>(e.far-e.near)**2))&&(hp.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(hp),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,E=M;S<E;S+=3){let _=a.getX(S),v=a.getX(S+1),b=a.getX(S+2);s=Il(this,g,e,n,c,h,u,_,v,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=Il(this,o,e,n,c,h,u,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,E=M;S<E;S+=3){let _=S,v=S+1,b=S+2;s=Il(this,g,e,n,c,h,u,_,v,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,S=m+2;s=Il(this,o,e,n,c,h,u,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ax(i,e,t,n,s,r,o,a){let l;if(e.side===Nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vi,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cl);return c<t.near||c>t.far?null:{distance:c,point:Cl.clone(),object:i}}function Il(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Tl),i.getVertexPosition(l,wl),i.getVertexPosition(c,Al);let h=ax(i,e,t,n,Tl,wl,Al,fp);if(h){let u=new D;os.getBarycoord(fp,Tl,wl,Al,u),s&&(h.uv=os.getInterpolatedAttribute(s,a,l,c,u,new oe)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,l,c,u,new oe)),o&&(h.normal=os.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};os.getNormal(Tl,wl,Al,f.normal),h.face=f,h.barycoord=u}return h}var qo=new St,dp=new St,pp=new St,lx=new St,mp=new Fe,Pl=new D,vu=new ai,gp=new Fe,Mu=new rr,ca=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pl),this.boundingBox.expandByPoint(Pl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pl),this.boundingSphere.expandByPoint(Pl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vu.copy(this.boundingSphere),vu.applyMatrix4(s),e.ray.intersectsSphere(vu)!==!1&&(gp.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(gp),!(this.boundingBox!==null&&Mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;dp.fromBufferAttribute(s.attributes.skinIndex,e),pp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(qo.copy(t),t.set(0,0,0,0)):(qo.set(t.x,t.y,t.z,1),t.set(0,0,0)),qo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=pp.getComponent(r);if(o!==0){let a=dp.getComponent(r);mp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(lx.copy(qo).applyMatrix4(mp),o)}}return t.isVector4&&(t.w=qo.w),t.applyMatrix4(this.bindMatrixInverse)}},to=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hs=class extends yn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=an,h=an,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xp=new Fe,cx=new Fe,ha=class i{constructor(e=[],t=[]){this.uuid=Ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:cx;xp.multiplyMatrices(a,t[r]),xp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hs(t,e,e,ni,gi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new to),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},us=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new Fe,_p=new Fe,Ll=[],yp=new Pn,hx=new Fe,Yo=new ke,Ko=new ai,Gn=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),yp.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(yp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Ko.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),_p.multiplyMatrices(n,Vr),Yo.matrixWorld=_p,Yo.raycast(e,Ll);for(let o=0,a=Ll.length;o<a;o++){let l=Ll[o];l.instanceId=r,l.object=this,t.push(l)}Ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,Cc,gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zs=new ai,ux=new oe(.5,.5),Nl=new D,Fs=class{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,g-p,E-y).normalize(),s[1].setComponents(c+o,d+h,g+p,E+y).normalize(),s[2].setComponents(c+a,d+u,g+x,E+M).normalize(),s[3].setComponents(c-a,d-u,g-x,E-M).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,g-m,E-S).normalize();else if(s[4].setComponents(c-l,d-f,g-m,E-S).normalize(),t===Ti)s[5].setComponents(c+l,d+f,g+m,E+S).normalize();else if(t===$r)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=ux.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Nl.x=s.normal.x>0?e.max.x:e.min.x,Nl.y=s.normal.y>0?e.max.y:e.min.y,Nl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vp=new Fe,ec=class i{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(vp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var no=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tc=new D,nc=new D,Mp=new Fe,Zo=new rr,Dl=new ai,Su=new D,Sp=new D,or=class extends Xt{constructor(e=new gt,t=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)tc.fromBufferAttribute(t,s-1),nc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=tc.distanceTo(nc);e.setAttribute("lineDistance",new qe(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;Mp.copy(s).invert(),Zo.copy(e.ray).applyMatrix4(Mp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),M=Ul(this,e,Zo,l,g,y,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Ul(this,e,Zo,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Ul(this,e,Zo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ul(this,e,Zo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ul(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(tc.fromBufferAttribute(a,s),nc.fromBufferAttribute(a,r),t.distanceSqToSegment(tc,nc,Su,Sp)>n)return;Su.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Su);if(!(c<e.near||c>e.far))return{distance:c,point:Sp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var bp=new D,Ep=new D,ua=class extends or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bp.fromBufferAttribute(t,s),Ep.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bp.distanceTo(Ep);e.setAttribute("lineDistance",new qe(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Os=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tp=new Fe,Iu=new rr,Fl=new ai,Ol=new D,fs=class extends Xt{constructor(e=new gt,t=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=r,e.ray.intersectsSphere(Fl)===!1)return;Tp.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(Tp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Ol.fromBufferAttribute(u,m),wp(Ol,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Ol.fromBufferAttribute(u,p),wp(Ol,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wp(i,e,t,n,s,r,o){let a=Iu.distanceSqToPoint(i);if(a<t){let l=new D;Iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends yn{constructor(e=[],t=xr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ds=class extends yn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends yn{constructor(e,t,n=Di,s,r,o,a=an,l=an,c,h=ls,u=1){if(h!==ls&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends ps{constructor(e,t=Di,n=xr,s,r,o=an,a=an,l,c=ls){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ge=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2));function p(x,m,g,y,M,S,E,_,v,b,P){let C=S/v,L=E/b,R=S/2,U=E/2,I=_/2,O=v+1,w=b+1,F=0,K=0,G=new D;for(let q=0;q<w;q++){let Q=q*L-U;for(let ae=0;ae<O;ae++){let Ce=ae*C-R;G[x]=Ce*y,G[m]=Q*M,G[g]=I,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=_>0?1:-1,h.push(G.x,G.y,G.z),u.push(ae/v),u.push(1-q/b),F+=1}}for(let q=0;q<b;q++)for(let Q=0;Q<v;Q++){let ae=f+Q+O*q,Ce=f+Q+O*(q+1),Z=f+(Q+1)+O*(q+1),pe=f+(Q+1)+O*q;l.push(ae,Ce,pe),l.push(Ce,Z,pe),K+=6}a.addGroup(d,K,P),d+=K,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},io=class i extends gt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,m=new D,g=new D;for(let y=0;y<=p;y++){let M=0,S=0,E=0,_=0;if(y<=n){let P=y/n,C=P*Math.PI/2;S=-h-e*Math.cos(C),E=e*Math.sin(C),_=-e*Math.cos(C),M=P*u}else if(y<=n+r){let P=(y-n)/r;S=-h+P*t,E=e,_=0,M=u+P*f}else{let P=(y-n-r)/n,C=P*Math.PI/2;S=h+e*Math.sin(C),E=e*Math.cos(C),_=e*Math.sin(C),M=u+f+P*u}let v=Math.max(0,Math.min(1,M/d)),b=0;y===0?b=.5/s:y===p&&(b=-.5/s);for(let P=0;P<=s;P++){let C=P/s,L=C*Math.PI*2,R=Math.sin(L),U=Math.cos(L);g.x=-E*U,g.y=S,g.z=E*R,a.push(g.x,g.y,g.z),m.set(-E*U,_,E*R),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,v)}if(y>0){let P=(y-1)*x;for(let C=0;C<s;C++){let L=P+C,R=P+C+1,U=y*x+C,I=y*x+C+1;o.push(L,R,U),o.push(R,I,U)}}}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},li=class i extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$e=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function y(){let S=new D,E=new D,_=0,v=(t-e)/n;for(let b=0;b<=r;b++){let P=[],C=b/r,L=C*(t-e)+e;for(let R=0;R<=s;R++){let U=R/s,I=U*l+a,O=Math.sin(I),w=Math.cos(I);E.x=L*O,E.y=-C*n+m,E.z=L*w,u.push(E.x,E.y,E.z),S.set(O,v,w).normalize(),f.push(S.x,S.y,S.z),d.push(U,1-C),P.push(p++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let C=x[P][b],L=x[P+1][b],R=x[P+1][b+1],U=x[P][b+1];(e>0||P!==0)&&(h.push(C,L,U),_+=3),(t>0||P!==r-1)&&(h.push(L,R,U),_+=3)}c.addGroup(g,_,0),g+=_}function M(S){let E=p,_=new oe,v=new D,b=0,P=S===!0?e:t,C=S===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;let L=p;for(let R=0;R<=s;R++){let I=R/s*l+a,O=Math.cos(I),w=Math.sin(I);v.x=P*w,v.y=m*C,v.z=P*O,u.push(v.x,v.y,v.z),f.push(0,C,0),_.x=O*.5+.5,_.y=w*.5*C+.5,d.push(_.x,_.y),p++}for(let R=0;R<s;R++){let U=E+R,I=L+R;S===!0?h.push(I,I+1,U):h.push(I+1,I,U),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ci=class i extends $e{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new D,S=new D,E=new D;for(let _=0;_<t.length;_+=3)d(t[_+0],M),d(t[_+1],S),d(t[_+2],E),l(M,S,E,y)}function l(y,M,S,E){let _=E+1,v=[];for(let b=0;b<=_;b++){v[b]=[];let P=y.clone().lerp(S,b/_),C=M.clone().lerp(S,b/_),L=_-b;for(let R=0;R<=L;R++)R===0&&b===_?v[b][R]=P:v[b][R]=P.clone().lerp(C,R/L)}for(let b=0;b<_;b++)for(let P=0;P<2*(_-b)-1;P++){let C=Math.floor(P/2);P%2===0?(f(v[b][C+1]),f(v[b+1][C]),f(v[b][C])):(f(v[b][C+1]),f(v[b+1][C+1]),f(v[b+1][C]))}}function c(y){let M=new D;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){let y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let S=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(S,1-E)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],S=o[y+2],E=o[y+4],_=Math.max(M,S,E),v=Math.min(M,S,E);_>.9&&v<.1&&(M<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let S=y*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function p(){let y=new D,M=new D,S=new D,E=new D,_=new oe,v=new oe,b=new oe;for(let P=0,C=0;P<r.length;P+=9,C+=6){y.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),_.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),E.copy(y).add(M).add(S).divideScalar(3);let L=m(E);x(_,C+0,y,L),x(v,C+2,M,L),x(b,C+4,S,L)}}function x(y,M,S,E){E<0&&y.x===1&&(o[M]=y.x-1),S.x===0&&S.z===0&&(o[M]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Fe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},so=class extends mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ic=class extends so{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function df(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ap=new D,Rp=new D,bu=new df,Eu=new df,Tu=new df,ro=class extends mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Rp.subVectors(s[0],s[1]).add(s[0]),c=Rp);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ap.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ap),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),bu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Eu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Tu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Eu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Tu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(bu.calc(l),Eu.calc(l),Tu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function fx(i,e){let t=1-i;return t*t*e}function dx(i,e){return 2*(1-i)*i*e}function px(i,e){return i*i*e}function ea(i,e,t,n){return fx(i,e)+dx(i,t)+px(i,n)}function mx(i,e){let t=1-i;return t*t*t*e}function gx(i,e){let t=1-i;return 3*t*t*i*e}function xx(i,e){return 3*(1-i)*i*i*e}function _x(i,e){return i*i*i*e}function ta(i,e,t,n,s){return mx(i,e)+gx(i,t)+xx(i,n)+_x(i,s)}var xa=class extends mi{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sc=class extends mi{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y),ta(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends mi{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends mi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends mi{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends mi{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y),ea(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cp(a,l.x,c.x,h.x,u.x),Cp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:ro,CubicBezierCurve:xa,CubicBezierCurve3:sc,EllipseCurve:so,LineCurve:_a,LineCurve3:rc,QuadraticBezierCurve:ya,QuadraticBezierCurve3:va,SplineCurve:Ma}),ac=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sa=class extends ac{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _a(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ya(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new xa(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new so(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ar=class extends Sa{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Sa().fromJSON(s))}return this}};function yx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ex(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ba(r,o,t,a,l,c,0),o}function wm(i,e,t,n,s){let r;if(s===Ux(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ip(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ip(o/n|0,i[o],i[o+1],r);return r&&oo(r,r.next)&&(Ta(r),r=r.next),r}function lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oo(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Cx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mx(i,n,s,r):vx(i)){e.push(l.i,i.i,c.i),Ta(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Sx(lr(i),e),ba(i,e,t,n,s,r,2)):o===2&&bx(i,e,t,n,s,r):ba(lr(i),e,t,n,s,r,1);break}}}function vx(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&$o(s,a,r,l,o,c,p.x,p.y)&&Qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Mx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=Pu(d,p,e,t,n),y=Pu(x,m,e,t,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=g&&S&&S.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&$o(a,h,l,u,c,f,M.x,M.y)&&Qt(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&$o(a,h,l,u,c,f,S.x,S.y)&&Qt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&$o(a,h,l,u,c,f,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&$o(a,h,l,u,c,f,S.x,S.y)&&Qt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Sx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!oo(n,s)&&Rm(n,t,t.next,s)&&Ea(n,s)&&Ea(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return lr(t)}function bx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lx(o,a)){let l=Cm(o,a);o=lr(o,o.next),l=lr(l,l.next),ba(o,e,t,n,s,r,0),ba(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ex(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=wm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Px(c))}s.sort(Tx);for(let r=0;r<s.length;r++)t=wx(s[r],t);return t}function Tx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function wx(i,e){let t=Ax(i,e);if(!t)return e;let n=Cm(t,i);return lr(n,n.next),lr(t,t.next)}function Ax(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(oo(i,t))return t;do{if(oo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Am(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ea(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Rx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Rx(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Cx(i,e,t,n){let s=i;do s.z===0&&(s.z=Pu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ix(s)}function Ix(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Pu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Px(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Am(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function $o(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Am(i,e,t,n,s,r,o,a)}function Lx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nx(i,e)&&(Ea(i,e)&&Ea(e,i)&&Dx(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||oo(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oo(i,e){return i.x===e.x&&i.y===e.y}function Rm(i,e,t,n){let s=kl(Qt(i,e,t)),r=kl(Qt(i,e,n)),o=kl(Qt(t,n,i)),a=kl(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Bl(i,t,e)||r===0&&Bl(i,n,e)||o===0&&Bl(t,i,n)||a===0&&Bl(t,e,n))}function Bl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function kl(i){return i>0?1:i<0?-1:0}function Nx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ea(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function Dx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cm(i,e){let t=Lu(i.i,i.x,i.y),n=Lu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ip(i,e,t,n){let s=Lu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ux(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nu=class{static triangulate(e,t,n=2){return yx(e,t,n)}},js=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pp(e),Lp(n,e);let o=e.length;t.forEach(Pp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Lp(n,t[l]);let a=Nu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ao=class i extends gt{constructor(e=new ar([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Fx,M,S=!1,E,_,v,b;if(g){M=g.getSpacedPoints(h),S=!0,f=!1;let se=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,se),_=new D,v=new D,b=new D}f||(m=0,d=0,p=0,x=0);let P=a.extractPoints(c),C=P.shape,L=P.holes;if(!js.isClockWise(C)){C=C.reverse();for(let se=0,me=L.length;se<me;se++){let ue=L[se];js.isClockWise(ue)&&(L[se]=ue.reverse())}}function U(se){let ue=10000000000000001e-36,Ae=se[0];for(let Se=1;Se<=se.length;Se++){let at=Se%se.length,Be=se[at],Mt=Be.x-Ae.x,bt=Be.y-Ae.y,It=Mt*Mt+bt*bt,z=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ae.x),Math.abs(Ae.y)),fn=ue*z*z;if(It<=fn){se.splice(at,1),Se--;continue}Ae=Be}}U(C),L.forEach(U);let I=L.length,O=C;for(let se=0;se<I;se++){let me=L[se];C=C.concat(me)}function w(se,me,ue){return me||Qe("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(me,ue)}let F=C.length;function K(se,me,ue){let Ae,Se,at,Be=se.x-me.x,Mt=se.y-me.y,bt=ue.x-se.x,It=ue.y-se.y,z=Be*Be+Mt*Mt,fn=Be*It-Mt*bt;if(Math.abs(fn)>Number.EPSILON){let _t=Math.sqrt(z),Gt=Math.sqrt(bt*bt+It*It),ye=me.x-Mt/_t,nn=me.y+Be/_t,Ze=ue.x-It/Gt,et=ue.y+bt/Gt,N=((Ze-ye)*It-(et-nn)*bt)/(Be*It-Mt*bt);Ae=ye+Be*N-se.x,Se=nn+Mt*N-se.y;let T=Ae*Ae+Se*Se;if(T<=2)return new oe(Ae,Se);at=Math.sqrt(T/2)}else{let _t=!1;Be>Number.EPSILON?bt>Number.EPSILON&&(_t=!0):Be<-Number.EPSILON?bt<-Number.EPSILON&&(_t=!0):Math.sign(Mt)===Math.sign(It)&&(_t=!0),_t?(Ae=-Mt,Se=Be,at=Math.sqrt(z)):(Ae=Be,Se=Mt,at=Math.sqrt(z/2))}return new oe(Ae/at,Se/at)}let G=[];for(let se=0,me=O.length,ue=me-1,Ae=se+1;se<me;se++,ue++,Ae++)ue===me&&(ue=0),Ae===me&&(Ae=0),G[se]=K(O[se],O[ue],O[Ae]);let q=[],Q,ae=G.concat();for(let se=0,me=I;se<me;se++){let ue=L[se];Q=[];for(let Ae=0,Se=ue.length,at=Se-1,Be=Ae+1;Ae<Se;Ae++,at++,Be++)at===Se&&(at=0),Be===Se&&(Be=0),Q[Ae]=K(ue[Ae],ue[at],ue[Be]);q.push(Q),ae=ae.concat(Q)}let Ce;if(m===0)Ce=js.triangulateShape(O,L);else{let se=[],me=[];for(let ue=0;ue<m;ue++){let Ae=ue/m,Se=d*Math.cos(Ae*Math.PI/2),at=p*Math.sin(Ae*Math.PI/2)+x;for(let Be=0,Mt=O.length;Be<Mt;Be++){let bt=w(O[Be],G[Be],at);Ke(bt.x,bt.y,-Se),Ae===0&&se.push(bt)}for(let Be=0,Mt=I;Be<Mt;Be++){let bt=L[Be];Q=q[Be];let It=[];for(let z=0,fn=bt.length;z<fn;z++){let _t=w(bt[z],Q[z],at);Ke(_t.x,_t.y,-Se),Ae===0&&It.push(_t)}Ae===0&&me.push(It)}}Ce=js.triangulateShape(se,me)}let Z=Ce.length,pe=p+x;for(let se=0;se<F;se++){let me=f?w(C[se],ae[se],pe):C[se];S?(v.copy(E.normals[0]).multiplyScalar(me.x),_.copy(E.binormals[0]).multiplyScalar(me.y),b.copy(M[0]).add(v).add(_),Ke(b.x,b.y,b.z)):Ke(me.x,me.y,0)}for(let se=1;se<=h;se++)for(let me=0;me<F;me++){let ue=f?w(C[me],ae[me],pe):C[me];S?(v.copy(E.normals[se]).multiplyScalar(ue.x),_.copy(E.binormals[se]).multiplyScalar(ue.y),b.copy(M[se]).add(v).add(_),Ke(b.x,b.y,b.z)):Ke(ue.x,ue.y,u/h*se)}for(let se=m-1;se>=0;se--){let me=se/m,ue=d*Math.cos(me*Math.PI/2),Ae=p*Math.sin(me*Math.PI/2)+x;for(let Se=0,at=O.length;Se<at;Se++){let Be=w(O[Se],G[Se],Ae);Ke(Be.x,Be.y,u+ue)}for(let Se=0,at=L.length;Se<at;Se++){let Be=L[Se];Q=q[Se];for(let Mt=0,bt=Be.length;Mt<bt;Mt++){let It=w(Be[Mt],Q[Mt],Ae);S?Ke(It.x,It.y+M[h-1].y,M[h-1].x+ue):Ke(It.x,It.y,u+ue)}}}Re(),Xe();function Re(){let se=s.length/3;if(f){let me=0,ue=F*me;for(let Ae=0;Ae<Z;Ae++){let Se=Ce[Ae];Kt(Se[2]+ue,Se[1]+ue,Se[0]+ue)}me=h+m*2,ue=F*me;for(let Ae=0;Ae<Z;Ae++){let Se=Ce[Ae];Kt(Se[0]+ue,Se[1]+ue,Se[2]+ue)}}else{for(let me=0;me<Z;me++){let ue=Ce[me];Kt(ue[2],ue[1],ue[0])}for(let me=0;me<Z;me++){let ue=Ce[me];Kt(ue[0]+F*h,ue[1]+F*h,ue[2]+F*h)}}n.addGroup(se,s.length/3-se,0)}function Xe(){let se=s.length/3,me=0;be(O,me),me+=O.length;for(let ue=0,Ae=L.length;ue<Ae;ue++){let Se=L[ue];be(Se,me),me+=Se.length}n.addGroup(se,s.length/3-se,1)}function be(se,me){let ue=se.length;for(;--ue>=0;){let Ae=ue,Se=ue-1;Se<0&&(Se=se.length-1);for(let at=0,Be=h+m*2;at<Be;at++){let Mt=F*at,bt=F*(at+1),It=me+Ae+Mt,z=me+Se+Mt,fn=me+Se+bt,_t=me+Ae+bt;je(It,z,fn,_t)}}}function Ke(se,me,ue){l.push(se),l.push(me),l.push(ue)}function Kt(se,me,ue){dt(se),dt(me),dt(ue);let Ae=s.length/3,Se=y.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);vt(Se[0]),vt(Se[1]),vt(Se[2])}function je(se,me,ue,Ae){dt(se),dt(me),dt(Ae),dt(me),dt(ue),dt(Ae);let Se=s.length/3,at=y.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);vt(at[0]),vt(at[1]),vt(at[3]),vt(at[1]),vt(at[2]),vt(at[3])}function dt(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function vt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ox(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new oc[s.type]().fromJSON(s)),new i(n,e.options)}},Fx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,o),new oe(a,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-u),new oe(f,1-p),new oe(x,1-g)]:[new oe(a,1-l),new oe(h,1-u),new oe(d,1-p),new oe(m,1-g)]}};function Ox(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wi=class i extends ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bs=class i extends ga{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vn=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let M=0;M<c;M++){let S=M*u-r;p.push(S,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,S=y+c*(g+1),E=y+1+c*(g+1),_=y+1+c*g;d.push(M,S,_),d.push(S,E,_)}this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ft=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,S=o+M*a,E=e*Math.cos(S),_=Math.sqrt(e*e-E*E),v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=s+P*r;u.x=-_*Math.cos(C),u.y=E,u.z=_*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let M=h[g][y+1],S=h[g][y],E=h[g+1][y],_=h[g+1][y+1];(g!==0||o>0)&&d.push(M,S,_),(g!==n-1||l<Math.PI)&&d.push(S,E,_)}this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sn=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(g,y,S),l.push(y,M,S)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},wa=class i extends gt{constructor(e=1,t=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],h=[],u=new D,f=new D,d=new D,p=new D,x=new D,m=new D,g=new D;for(let M=0;M<=n;++M){let S=M/n*r*Math.PI*2;y(S,r,o,e,d),y(S+.01,r,o,e,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let E=0;E<=s;++E){let _=E/s*Math.PI*2,v=-t*Math.cos(_),b=t*Math.sin(_);u.x=d.x+(v*g.x+b*x.x),u.y=d.y+(v*g.y+b*x.y),u.z=d.z+(v*g.z+b*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(M/n),h.push(E/s)}}for(let M=1;M<=n;M++)for(let S=1;S<=s;S++){let E=(s+1)*(M-1)+(S-1),_=(s+1)*M+(S-1),v=(s+1)*M+S,b=(s+1)*(M-1)+S;a.push(E,_,b),a.push(_,v,b)}this.setIndex(a),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(h,2));function y(M,S,E,_,v){let b=Math.cos(M),P=Math.sin(M),C=E/S*M,L=Math.cos(C);v.x=_*(2+L)*.5*b,v.y=_*(2+L)*P*.5,v.z=_*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Aa=class i extends gt{constructor(e=new va(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new oe,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),g()}function m(M){h=e.getPointAt(M/t,h);let S=o.normals[M],E=o.binormals[M];for(let _=0;_<=s;_++){let v=_/s*Math.PI*2,b=Math.sin(v),P=-Math.cos(v);l.x=P*S.x+b*E.x,l.y=P*S.y+b*E.y,l.z=P*S.z+b*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let S=1;S<=s;S++){let E=(s+1)*(M-1)+(S-1),_=(s+1)*M+(S-1),v=(s+1)*M+S,b=(s+1)*(M-1)+S;p.push(E,_,b),p.push(_,v,b)}}function y(){for(let M=0;M<=t;M++)for(let S=0;S<=s;S++)c.x=M/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new oc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Np(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Np(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=vr(i[t]);for(let s in n)e[s]=n[s]}return e}function Np(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Im={clone:vr,merge:Wn},kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Bx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lc=class extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rn=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ei=class extends Rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ra=class extends Ln{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new re(16777215),this.specular=new re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bt=class extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cc=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hc=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function zx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Dp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Gx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$s,endingEnd:$s}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Js:r=e,a=2*t-n;break;case na:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Js:o=e,l=2*n-t;break;case na:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,S=d*m-d*x;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+y*o[c+E]+M*o[l+E]+S*o[u+E];return r}},Ca=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dc=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,y=u[g],M=u[g+1],S=e*f+p*2,E=h[S],_=h[S+1],v=Xx(n,t,y,E,s);r[p]=Pm(v,x,M,_,m)}return r}};function Pm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Vx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Pm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Vx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ds(t,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ds(e.times,Array),values:Ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Jo(e.settings)&&(n.settings={inTangents:Ds(e.settings.inTangents,Array),outTangents:Ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break;case Cu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Jo(this.settings)&&(Up(this.settings.inTangents,e),Up(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Jo(this.settings)&&(Fp(this.settings.inTangents,e),Fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Cg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Up(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=tr;var ms=class extends hi{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=er;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="color";var gs=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="number";var pc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ht.slerpFlat(r,0,o,c-a,o,c,l);return r}},xs=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends hi{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=er;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};ks.prototype.ValueTypeName="vector";var cr=class{constructor(e="",t=-1,n=[],s=hh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(qx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(hi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=zx(l);l=Dp(l,1,h),c=Dp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new gs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Wx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gs;case"vector":case"vector2":case"vector3":case"vector4":return ks;case"color":return Ia;case"quaternion":return xs;case"bool":case"boolean":return ms;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function qx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wx(i.type);if(i.times===void 0){let n=[],s=[];Gx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Jo(i.settings)&&(t.settings={inTangents:Ds(i.settings.inTangents,Float32Array),outTangents:Ds(i.settings.outTangents,Float32Array)}),t}var Hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Op(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Op(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Op(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var mc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lm=new mc,Gi=class{constructor(e){this.manager=e!==void 0?e:Lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs={},Du=class extends Error{constructor(e,t){super(e),this.response=t}},lo=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:s});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=rs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){y();function y(){u.read().then(({done:M,value:S})=>{if(M)g.close();else{x+=S.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let _=0,v=h.length;_<v;_++){let b=h[_];b.onProgress&&b.onProgress(E)}g.enqueue(S),y()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Du(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Hi.add(`file:${e}`,c);let h=rs[e];delete rs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=rs[e];if(h===void 0)throw this.manager.itemError(e),c;delete rs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xr=new WeakMap,gc=class extends Gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Xr.get(o);u===void 0&&(u=[],Xr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Jr("img");function l(){h(),t&&t(this);let u=Xr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Xr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Hi.remove(`image:${e}`);let f=Xr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Pa=class extends Gi{constructor(e){super(e)}load(e,t,n,s){let r=new yn,o=new gc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},hr=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},La=class extends hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wu=new Fe,Bp=new D,kp=new D,co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bp),kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$r||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hl=new D,zl=new Ht,ki=new D,ur=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hl,zl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,zl,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hl,zl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,zl,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new D,Hp=new oe,zp=new oe,_n=class extends ur{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Hp,zp),t.subVectors(zp,Hp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uu=class extends co{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Na=class extends hr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fu=class extends co{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},Da=class extends hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fr=class extends ur{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ou=class extends co{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ys=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Au=new WeakMap,Ua=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Au.has(o)===!0?(s&&s(Au.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Au.set(l,c),Hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wr=-90,qr=1,ho=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Wr,qr,e,t);s.layers=this.layers,this.add(s);let r=new _n(Wr,qr,e,t);r.layers=this.layers,this.add(r);let o=new _n(Wr,qr,e,t);o.layers=this.layers,this.add(o);let a=new _n(Wr,qr,e,t);a.layers=this.layers,this.add(a);let l=new _n(Wr,qr,e,t);l.layers=this.layers,this.add(l);let c=new _n(Wr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xc=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _c=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Ht.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Ht.multiplyQuaternionsFlat(e,o,e,t,e,n),Ht.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},mf="\\[\\]\\.:\\/",Yx=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",Kx="[^"+mf.replace("\\.","")+"]",Zx=/((?:WC+[\/:])*)/.source.replace("WC",gf),$x=/(WCOD+)?/.source.replace("WCOD",Kx),Jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),Qx=new RegExp("^"+Zx+$x+Jx+jx+"$"),e_=["material","materials","bones","map"],Bu=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yx,"")}static parseTrackName(e){let t=Qx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Bu;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:$s,endingEnd:$s};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=cm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case um:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case hh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===hm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===ch){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Js,s.endingEnd=Js):(e?s.endingStart=this.zeroSlopeAtStart?Js:$s:s.endingStart=na,t?s.endingEnd=this.zeroSlopeAtEnd?Js:$s:s.endingEnd=na)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},t_=new Float32Array(1),Fa=class extends Ni{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new _c(kt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ca(new Float32Array(2),new Float32Array(2),1,t_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?cr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=hh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new yc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?cr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Sf=class Sf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Sf.prototype.isMatrix2=!0;var ku=Sf;function xf(i,e,t,n){let s=n_(n);switch(t){case ef:return i*e;case Cc:return i*e/s.components*s.byteLength;case Ic:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case Pc:return i*e*2/s.components*s.byteLength;case tf:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case Lc:return i*e*4/s.components*s.byteLength;case za:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Fc:return Math.max(i,16)*Math.max(e,8)/4;case Nc:case Uc:return Math.max(i,8)*Math.max(e,8)/2;case Oc:case Bc:case Hc:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kc:case Wa:case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ih:case sh:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oh:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qa:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n_(i){switch(i){case Xn:case $u:return{byteLength:1,components:1};case xo:case Ju:case xi:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case Di:case wc:case gi:return{byteLength:4,components:1};case ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function e0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function s_(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var r_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,a_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,f_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,p_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,__=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,y_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,C_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D_="gl_FragColor = linearToOutputTexel( gl_FragColor );",U_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,$_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,J_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ty=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ny=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,iy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,py=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,my=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,by=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Vy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,uv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_v=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Tv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Cv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ov=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:r_,alphahash_pars_fragment:o_,alphamap_fragment:a_,alphamap_pars_fragment:l_,alphatest_fragment:c_,alphatest_pars_fragment:h_,aomap_fragment:u_,aomap_pars_fragment:f_,batching_pars_vertex:d_,batching_vertex:p_,begin_vertex:m_,beginnormal_vertex:g_,bsdfs:x_,iridescence_fragment:__,bumpmap_pars_fragment:y_,clipping_planes_fragment:v_,clipping_planes_pars_fragment:M_,clipping_planes_pars_vertex:S_,clipping_planes_vertex:b_,color_fragment:E_,color_pars_fragment:T_,color_pars_vertex:w_,color_vertex:A_,common:R_,defaultnormal_vertex:C_,displacementmap_pars_vertex:I_,displacementmap_vertex:P_,emissivemap_fragment:L_,emissivemap_pars_fragment:N_,colorspace_fragment:D_,colorspace_pars_fragment:U_,envmap_fragment:F_,envmap_common_pars_fragment:O_,envmap_pars_fragment:B_,envmap_pars_vertex:k_,envmap_physical_pars_fragment:$_,envmap_vertex:H_,fog_vertex:z_,fog_pars_vertex:G_,fog_fragment:V_,fog_pars_fragment:X_,gradientmap_pars_fragment:W_,lightmap_pars_fragment:q_,lights_lambert_fragment:Y_,lights_lambert_pars_fragment:K_,lights_pars_begin:Z_,lights_toon_fragment:J_,lights_toon_pars_fragment:j_,lights_phong_fragment:Q_,lights_phong_pars_fragment:ey,lights_physical_fragment:ty,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:sy,lights_fragment_end:ry,lightprobes_pars_fragment:oy,logdepthbuf_fragment:ay,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:hy,map_fragment:uy,map_pars_fragment:fy,map_particle_fragment:dy,map_particle_pars_fragment:py,metalnessmap_fragment:my,metalnessmap_pars_fragment:gy,morphinstance_vertex:xy,morphcolor_vertex:_y,morphnormal_vertex:yy,morphtarget_pars_vertex:vy,morphtarget_vertex:My,normal_fragment_begin:Sy,normal_fragment_maps:by,normal_pars_fragment:Ey,normal_pars_vertex:Ty,normal_vertex:wy,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Ry,clearcoat_normal_fragment_maps:Cy,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Py,opaque_fragment:Ly,packing:Ny,premultiplied_alpha_fragment:Dy,project_vertex:Uy,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:Hy,shadowmap_pars_vertex:zy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Vy,skinbase_vertex:Xy,skinning_pars_vertex:Wy,skinning_vertex:qy,skinnormal_vertex:Yy,specularmap_fragment:Ky,specularmap_pars_fragment:Zy,tonemapping_fragment:$y,tonemapping_pars_fragment:Jy,transmission_fragment:jy,transmission_pars_fragment:Qy,uv_pars_fragment:ev,uv_pars_vertex:tv,uv_vertex:nv,worldpos_vertex:iv,background_vert:sv,background_frag:rv,backgroundCube_vert:ov,backgroundCube_frag:av,cube_vert:lv,cube_frag:cv,depth_vert:hv,depth_frag:uv,distance_vert:fv,distance_frag:dv,equirect_vert:pv,equirect_frag:mv,linedashed_vert:gv,linedashed_frag:xv,meshbasic_vert:_v,meshbasic_frag:yv,meshlambert_vert:vv,meshlambert_frag:Mv,meshmatcap_vert:Sv,meshmatcap_frag:bv,meshnormal_vert:Ev,meshnormal_frag:Tv,meshphong_vert:wv,meshphong_frag:Av,meshphysical_vert:Rv,meshphysical_frag:Cv,meshtoon_vert:Iv,meshtoon_frag:Pv,points_vert:Lv,points_frag:Nv,shadow_vert:Dv,shadow_frag:Uv,sprite_vert:Fv,sprite_frag:Ov},Te={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Yi={basic:{uniforms:Wn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Wn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Wn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Wn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Wn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new re(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Wn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Wn([Te.points,Te.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Wn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Wn([Te.common,Te.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Wn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Wn([Te.sprite,Te.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Wn([Te.common,Te.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Wn([Te.lights,Te.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Yi.physical={uniforms:Wn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var dh={r:0,b:0,g:0},Bv=new Fe,t0=new nt;t0.set(-1,0,0,0,1,0,0,0,1);function kv(i,e,t,n,s,r){let o=new re(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let S=y.backgroundBlurriness>0;M=e.get(M,S)}return M}function p(y){let M=!1,S=d(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let S=d(M);S&&S.isCubeTexture?(c===void 0&&(c=new ke(new Ge(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:vr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,_,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(t0),c.material.toneMapped=pt.getTransfer(S.colorSpace)!==Dt,(h!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ke(new Vn(2,2),new An({name:"BackgroundMaterial",uniforms:vr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=pt.getTransfer(S.colorSpace)!==Dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(dh,pf(i)),t.buffers.color.setClear(dh.r,dh.g,dh.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Hv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(L,R,U,I,O){let w=!1,F=u(L,I,U,R);r!==F&&(r=F,c(r.object)),w=d(L,I,U,O),w&&p(L,I,U,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(w||o)&&(o=!1,S(L,R,U,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,R,U,I){let O=I.wireframe===!0,w=n[R.id];w===void 0&&(w={},n[R.id]=w);let F=L.isInstancedMesh===!0?L.id:0,K=w[F];K===void 0&&(K={},w[F]=K);let G=K[U.id];G===void 0&&(G={},K[U.id]=G);let q=G[O];return q===void 0&&(q=f(l()),G[O]=q),q}function f(L){let R=[],U=[],I=[];for(let O=0;O<t;O++)R[O]=0,U[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:I,object:L,attributes:{},index:null}}function d(L,R,U,I){let O=r.attributes,w=R.attributes,F=0,K=U.getAttributes();for(let G in K)if(K[G].location>=0){let Q=O[G],ae=w[G];if(ae===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),Q===void 0||Q.attribute!==ae||ae&&Q.data!==ae.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function p(L,R,U,I){let O={},w=R.attributes,F=0,K=U.getAttributes();for(let G in K)if(K[G].location>=0){let Q=w[G];Q===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let ae={};ae.attribute=Q,Q&&Q.data&&(ae.data=Q.data),O[G]=ae,F++}r.attributes=O,r.attributesNum=F,r.index=I}function x(){let L=r.newAttributes;for(let R=0,U=L.length;R<U;R++)L[R]=0}function m(L){g(L,0)}function g(L,R){let U=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;U[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),O[L]!==R&&(i.vertexAttribDivisor(L,R),O[L]=R)}function y(){let L=r.newAttributes,R=r.enabledAttributes;for(let U=0,I=R.length;U<I;U++)R[U]!==L[U]&&(i.disableVertexAttribArray(U),R[U]=0)}function M(L,R,U,I,O,w,F){F===!0?i.vertexAttribIPointer(L,R,U,O,w):i.vertexAttribPointer(L,R,U,I,O,w)}function S(L,R,U,I){x();let O=I.attributes,w=U.getAttributes(),F=R.defaultAttributeValues;for(let K in w){let G=w[K];if(G.location>=0){let q=O[K];if(q===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let Q=q.normalized,ae=q.itemSize,Ce=e.get(q);if(Ce===void 0)continue;let Z=Ce.buffer,pe=Ce.type,Re=Ce.bytesPerElement,Xe=pe===i.INT||pe===i.UNSIGNED_INT||q.gpuType===wc;if(q.isInterleavedBufferAttribute){let be=q.data,Ke=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Kt=q.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let je=0;je<G.locationSize;je++)g(G.location+je,be.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let je=0;je<G.locationSize;je++)m(G.location+je);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let je=0;je<G.locationSize;je++)M(G.location+je,ae/G.locationSize,pe,Q,Ke*Re,(Kt+ae/G.locationSize*je)*Re,Xe)}else{if(q.isInstancedBufferAttribute){for(let be=0;be<G.locationSize;be++)g(G.location+be,q.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let be=0;be<G.locationSize;be++)m(G.location+be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let be=0;be<G.locationSize;be++)M(G.location+be,ae/G.locationSize,pe,Q,ae*Re,ae/G.locationSize*be*Re,Xe)}}else if(F!==void 0){let Q=F[K];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}y()}function E(){P();for(let L in n){let R=n[L];for(let U in R){let I=R[U];for(let O in I){let w=I[O];for(let F in w)h(w[F].object),delete w[F];delete I[O]}}delete n[L]}}function _(L){if(n[L.id]===void 0)return;let R=n[L.id];for(let U in R){let I=R[U];for(let O in I){let w=I[O];for(let F in w)h(w[F].object),delete w[F];delete I[O]}}delete n[L.id]}function v(L){for(let R in n){let U=n[R];for(let I in U){let O=U[I];if(O[L.id]===void 0)continue;let w=O[L.id];for(let F in w)h(w[F].object),delete w[F];delete O[L.id]}}}function b(L){for(let R in n){let U=n[R],I=L.isInstancedMesh===!0?L.id:0,O=U[I];if(O!==void 0){for(let w in O){let F=O[w];for(let K in F)h(F[K].object),delete F[K];delete O[w]}delete U[I],Object.keys(U).length===0&&delete n[R]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function zv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ni&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Xn&&v!==gi&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:E,samples:_}}function Vv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Li,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,S=g.clippingState||null;l.value=S,S=h(p,f,M,d);for(let E=0;E!==M;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,S=d;M!==x;++M,S+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var $a=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ge(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:mr});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=Yt),new ho(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Nm=256,Xv=3,Wv=20,n0=256,i0=16,qv=3,Yv=new D,Kv=new re,Mo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ho(1,10,null),this._boxMesh=new ke(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Kv));let m=new ho(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nm,hf(e))}_fromTexture(e,t){e.mapping===xr||e.mapping===mo?this._setSize(e.image.length===0?Nm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dm(e,!1,!1),n=Math.log2(e)-Xv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xr||e.mapping===mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Um()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zv(),this._integrationMaterial=$v());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/i0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-qv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(n0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Dm(i,e,t){return new $a(i,{minFilter:ti,generateMipmaps:e,type:xi,colorSpace:Jn,depthBuffer:t})}function Ja(i,e,t){return new An({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Nn,blending:mr,depthTest:!1,depthWrite:!1})}function Zv(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $v(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jv(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Um(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fm(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===bc||d===Ec)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new $a(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===bc||d===Ec,x=d===xr||d===mo;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Mo(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Mo(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===bc?f.mapping=xr:d===Ec&&(f.mapping=mo),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Qv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qs("WebGLRenderer: "+n+" extension not supported."),s}}}function eM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?la:aa,S=new M(Math.ceil(y/3)*6,1),E=S.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,P=0;b<y;b+=3){let C=v[b+0],L=v[b+1],R=v[b+2];E[P++]=C,E[P++]=L,E[P++]=L,E[P++]=R,E[P++]=R,E[P++]=C}}else{g=m.version;for(let v=0,b=0;v<y;v+=3){let P=v+0,C=v+1,L=v+2;E[b++]=P,E[b++]=C,E[b++]=C,E[b++]=L,E[b++]=L,E[b++]=P}}S.version=g;let _=r.get(p);_&&e.remove(_),r.set(p,S)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function tM(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function iM(i,e,t){let n=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let S=a.attributes.position.count*M,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let _=new Float32Array(S*E*4*u),v=new ir(_,S,E,u);v.type=gi,v.needsUpdate=!0;let b=M*4;for(let C=0;C<u;C++){let L=m[C],R=g[C],U=y[C],I=S*E*4*C;for(let O=0;O<L.count;O++){let w=O*b;d===!0&&(s.fromBufferAttribute(L,O),_[I+w+0]=s.x,_[I+w+1]=s.y,_[I+w+2]=s.z,_[I+w+3]=0),p===!0&&(s.fromBufferAttribute(R,O),_[I+w+4]=s.x,_[I+w+5]=s.y,_[I+w+6]=s.z,_[I+w+7]=0),x===!0&&(s.fromBufferAttribute(U,O),_[I+w+8]=s.x,_[I+w+9]=s.y,_[I+w+10]=s.z,_[I+w+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new oe(S,E)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function sM(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var rM={[Xu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[qu]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[Yu]:"AGX_TONE_MAPPING",[Ku]:"NEUTRAL_TONE_MAPPING",[Ha]:"CUSTOM_TONE_MAPPING"};function oM(i,e,t,n,s,r){let o=new jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new gt;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));let u=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ke(h,u),d=new fr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],S=!1;this.setSize=function(E,_){o.setSize(E,_),a!==null&&a.setSize(E,_),l!==null&&l.setSize(E,_);for(let v=0;v<M.length;v++){let b=M[v];b.setSize&&b.setSize(E,_)}},this.setEffects=function(E){M=E,S=M.length>0&&M[0].isRenderPass===!0;let _=o.width,v=o.height;M.length>0&&a===null&&(a=new jn(_,v,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new jn(_,v,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(P=>P.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ps(_,v),r===!0&&(c.format=vs,c.type=yr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let P=0;P<M.length;P++){let C=M[P];C.setSize&&C.setSize(_,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,_){if(m||E.toneMapping===Xi&&M.length===0)return!1;if(y=_,_!==null){let v=_.width,b=_.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return S===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Xi,!0},this.hasRenderPass=function(){return S},this.end=function(E,_){E.toneMapping=g,m=!0;let v=o,b=a;for(let P=0;P<M.length;P++){let C=M[P];C.enabled!==!1&&(C.render(E,b,v,_),C.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},pt.getTransfer(p)===Dt&&(u.defines.SRGB_TRANSFER="");let P=rM[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var s0=new yn,r0=new ps(1,1),o0=new pa(1),a0=new ir,l0=new Ql,c0=new da,Om=[],Bm=[],km=new Float32Array(16),Hm=new Float32Array(9),zm=new Float32Array(4);function So(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Om[s];if(r===void 0&&(r=new Float32Array(s),Om[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gh(i,e){let t=Bm[e];t===void 0&&(t=new Int32Array(e),Bm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function aM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function uM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Sn(t,n))return;zm.set(n),i.uniformMatrix2fv(this.addr,!1,zm),bn(t,n)}}function fM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Sn(t,n))return;Hm.set(n),i.uniformMatrix3fv(this.addr,!1,Hm),bn(t,n)}}function dM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Sn(t,n))return;km.set(n),i.uniformMatrix4fv(this.addr,!1,km),bn(t,n)}}function pM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function _M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function xh(i){return i.version===0&&(i.compareFunction=of,i.needsUpdate=!0),i}function SM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xh(r0):r=s0,t.setTexture2D(e||r,s)}function bM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||l0,s)}function EM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xh(o0):r=c0,t.setTextureCube(e||r,s)}function TM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||a0,s)}function wM(i){switch(i){case 5126:return aM;case 35664:return lM;case 35665:return cM;case 35666:return hM;case 35674:return uM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return _M;case 36294:return yM;case 36295:return vM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return TM}}function AM(i,e){i.uniform1fv(this.addr,e)}function RM(i,e){let t=So(e,this.size,2);i.uniform2fv(this.addr,t)}function CM(i,e){let t=So(e,this.size,3);i.uniform3fv(this.addr,t)}function IM(i,e){let t=So(e,this.size,4);i.uniform4fv(this.addr,t)}function PM(i,e){let t=So(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function LM(i,e){let t=So(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function NM(i,e){let t=So(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function DM(i,e){i.uniform1iv(this.addr,e)}function UM(i,e){i.uniform2iv(this.addr,e)}function FM(i,e){i.uniform3iv(this.addr,e)}function OM(i,e){i.uniform4iv(this.addr,e)}function BM(i,e){i.uniform1uiv(this.addr,e)}function kM(i,e){i.uniform2uiv(this.addr,e)}function HM(i,e){i.uniform3uiv(this.addr,e)}function zM(i,e){i.uniform4uiv(this.addr,e)}function GM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xh(r0):o=s0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function VM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||l0,r[o])}function XM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xh(o0):o=c0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function WM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||a0,r[o])}function qM(i){switch(i){case 5126:return AM;case 35664:return RM;case 35665:return CM;case 35666:return IM;case 35674:return PM;case 35675:return LM;case 35676:return NM;case 5124:case 35670:return DM;case 35667:case 35671:return UM;case 35668:case 35672:return FM;case 35669:case 35673:return OM;case 5125:return BM;case 36294:return kM;case 36295:return HM;case 36296:return zM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return WM}}var Tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wM(t.type)}},wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qM(t.type)}},Af=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bf=/(\w+)(\])?(\[|\.)?/g;function Gm(i,e){i.seq.push(e),i.map[e.id]=e}function YM(i,e,t){let n=i.name,s=n.length;for(bf.lastIndex=0;;){let r=bf.exec(n),o=bf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gm(t,c===void 0?new Tf(a,i,e):new wf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Af(a),Gm(t,u)),t=u}}}var vo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);YM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var KM=37297,ZM=0;function $M(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Xm=new nt;function JM(i){pt._getMatrix(Xm,pt.workingColorSpace,i);let e=`mat3( ${Xm.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$M(i.getShaderSource(e),a)}else return r}function jM(i,e){let t=JM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QM={[Xu]:"Linear",[Wu]:"Reinhard",[qu]:"Cineon",[po]:"ACESFilmic",[Yu]:"AgX",[Ku]:"Neutral",[Ha]:"Custom"};function e1(i,e){let t=QM[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ph=new D;function t1(){pt.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),e=ph.y.toFixed(4),t=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function i1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Za(i){return i!==""}function qm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ym(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rf(i){return i.replace(r1,o1)}function o1(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rf(t)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(i){return i.replace(a1,l1)}function l1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var c1={[pr]:"SHADOWMAP_TYPE_PCF",[uo]:"SHADOWMAP_TYPE_VSM"};function h1(i){return c1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u1={[mo]:"ENVMAP_MODE_REFRACTION"};function f1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d1={[ka]:"ENVMAP_BLENDING_MULTIPLY",[om]:"ENVMAP_BLENDING_MIX",[am]:"ENVMAP_BLENDING_ADD"};function p1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d1[i.combine]||"ENVMAP_BLENDING_NONE"}function m1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=h1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f1(t),u=p1(t),f=n1(t),d=i1(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Za).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Za).join(`
`),m.length>0&&(m+=`
`)):(x=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),m=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?lt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?e1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,jM("linearToOutputTexel",t.outputColorSpace),t1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Za).join(`
`)),o=Rf(o),o=qm(o,t),o=Ym(o,t),a=Rf(a),a=qm(a,t),a=Ym(a,t),o=Km(o),a=Km(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,M=g+m+a,S=Vm(s,s.VERTEX_SHADER,y),E=Vm(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(E)||"",I=L.trim(),O=R.trim(),w=U.trim(),F=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,E);else{let G=Wm(s,S,"vertex"),q=Wm(s,E,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+G+`
`+q)}else I!==""?Oe("WebGLProgram: Program Info Log:",I):(O===""||w==="")&&(K=!1);K&&(C.diagnostics={runnable:F,programLog:I,vertexShader:{log:O,prefix:x},fragmentShader:{log:w,prefix:m}})}s.deleteShader(S),s.deleteShader(E),v=new vo(s,p),b=s1(s,p)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,KM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ZM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var g1=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new If(e),t.set(e,n)),n}},If=class{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}};function x1(i){return i===Wi||i===Wa||i===qa}function _1(i,e,t,n,s,r){let o=new ra,a=new Cf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,P,C,L,R){let U=C.fog,I=L.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,w=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||O,w),K=f[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Oe("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=q!==void 0?q.length:0,ae=0;I.morphAttributes.position!==void 0&&(ae=1),I.morphAttributes.normal!==void 0&&(ae=2),I.morphAttributes.color!==void 0&&(ae=3);let Ce,Z,pe,Re;if(K){let Ee=Yi[K];Ce=Ee.vertexShader,Z=Ee.fragmentShader}else{Ce=v.vertexShader,Z=v.fragmentShader;let Ee=a.getVertexShaderStage(v),Ot=a.getFragmentShaderStage(v);a.update(v,Ee,Ot),pe=Ee.id,Re=Ot.id}let Xe=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ke=L.isInstancedMesh===!0,Kt=L.isBatchedMesh===!0,je=!!v.map,dt=!!v.matcap,vt=!!F,se=vt&&F.isPMREMTexture===!0,me=!!v.aoMap,ue=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,Se=!!v.normalMap,at=!!v.displacementMap,Be=!!v.emissiveMap,Mt=!!v.metalnessMap,bt=!!v.roughnessMap,It=v.anisotropy>0,z=v.clearcoat>0,fn=v.diffuseRoughness>0,_t=v.dispersion>0,Gt=v.retroreflectivity>0,ye=v.iridescence>0,nn=v.sheen>0,Ze=v.transmission>0,et=It&&!!v.anisotropyMap,N=z&&!!v.clearcoatMap,T=z&&!!v.clearcoatNormalMap,X=z&&!!v.clearcoatRoughnessMap,le=fn&&!!v.diffuseRoughnessMap,ne=ye&&!!v.iridescenceMap,fe=ye&&!!v.iridescenceThicknessMap,ve=nn&&!!v.sheenColorMap,j=nn&&!!v.sheenRoughnessMap,ee=!!v.specularMap,ge=!!v.specularColorMap,B=!!v.specularIntensityMap,te=Ze&&!!v.transmissionMap,J=Ze&&!!v.thicknessMap,xe=!!v.gradientMap,he=!!v.alphaMap,de=v.alphaTest>0,He=!!v.alphaHash,ht=!!v.extensions,ce=Xi;v.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ce=i.toneMapping);let We=se?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ct={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Ce,fragmentShader:Z,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:Re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Kt,batchingColor:Kt&&L._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&L.instanceColor!==null,instancingMorph:Ke&&L.morphTexture!==null,outputColorSpace:Xe===null?i.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:je,matcap:dt,envMap:vt,envMapMode:vt&&F.mapping,envMapPMREM:se,envMapMaxLod:se?We.length-1:null,envMapSize:se?We[0].width:null,aoMap:me,lightMap:ue,bumpMap:Ae,normalMap:Se,displacementMap:at,emissiveMap:Be,normalMapObjectSpace:Se&&v.normalMapType===dm,normalMapTangentSpace:Se&&v.normalMapType===yo,packedNormalMap:Se&&v.normalMapType===yo&&x1(v.normalMap.format),metalnessMap:Mt,roughnessMap:bt,anisotropy:It,anisotropyMap:et,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:fn,diffuseRoughnessMap:le,dispersion:_t,retroreflection:Gt,iridescence:ye,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:nn,sheenColorMap:ve,sheenRoughnessMap:j,specularMap:ee,specularColorMap:ge,specularIntensityMap:B,transmission:Ze,transmissionMap:te,thicknessMap:J,gradientMap:xe,opaque:v.transparent===!1&&v.blending===fo&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:He,combine:v.combine,mapUv:je&&d(v.map.channel),aoMapUv:me&&d(v.aoMap.channel),lightMapUv:ue&&d(v.lightMap.channel),bumpMapUv:Ae&&d(v.bumpMap.channel),normalMapUv:Se&&d(v.normalMap.channel),displacementMapUv:at&&d(v.displacementMap.channel),emissiveMapUv:Be&&d(v.emissiveMap.channel),metalnessMapUv:Mt&&d(v.metalnessMap.channel),roughnessMapUv:bt&&d(v.roughnessMap.channel),anisotropyMapUv:et&&d(v.anisotropyMap.channel),clearcoatMapUv:N&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:ee&&d(v.specularMap.channel),specularColorMapUv:ge&&d(v.specularColorMap.channel),specularIntensityMapUv:B&&d(v.specularIntensityMap.channel),transmissionMapUv:te&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:he&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Se||It),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(je||he),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:je&&v.map.isVideoTexture===!0&&pt.getTransfer(v.map.colorSpace)===Dt,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&pt.getTransfer(v.emissiveMap.colorSpace)===Dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ln,flipSided:v.side===Nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ht&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&v.extensions.multiDraw===!0||Kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let b=f[v.type],P;if(b){let C=Yi[b];P=Im.clone(C.uniforms)}else P=v.uniforms;return P}function M(v,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new m1(i,b,v,s),c.push(P),h.set(b,P)),P}function S(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:_}}function y1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function v1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $m(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||v1),n.length>1&&n.sort(d||$m),s.length>1&&s.sort(d||$m)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function M1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jm,i.set(n,[o])):s>=r.length?(o=new Jm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new re};break;case"SpotLight":t={position:new D,direction:new D,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function b1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E1=0;function T1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function w1(i){let e=new S1,t=b1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Fe,o=new Fe;function a(c){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,M=0,S=0,E=0,_=0,v=0,b=0,P=0,C=0;c.sort(T1);for(let R=0,U=c.length;R<U;R++){let I=c[R],O=I.color,w=I.intensity,F=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Wi?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*w,u+=O.g*w,f+=O.b*w;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],w);C++}else if(I.isSunLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=K;let ae=q.getViewportCount();for(let Ce=0;Ce<ae;Ce++)n.sunShadowMatrix[x+Ce]=q.getMatrix(Ce),n.sunShadowCascade[x+Ce]=q._cascadeData[Ce];x+=ae,p++}n.sun[d]=G,d++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=G,m++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(O).multiplyScalar(w),G.distance=F,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[y]=G;let q=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,q.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[y]=q.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=K,v++}y++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(O).multiplyScalar(w),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=G,M++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(w),G.groundColor.copy(I.groundColor).multiplyScalar(w),n.hemi[S]=G,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==S||L.numSunShadows!==p||L.numDirectionalShadows!==E||L.numPointShadows!==_||L.numSpotShadows!==v||L.numSpotMaps!==b||L.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=S,L.numSunShadows=p,L.numDirectionalShadows=E,L.numPointShadows=_,L.numSpotShadows=v,L.numSpotMaps=b,L.numLightProbes=C,n.version=E1++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let S=c[y];if(S.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(S.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function jm(i){let e=new w1(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function A1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jm(i),e.set(s,[a])):r>=o.length?(a=new jm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,I1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],P1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Qm=new Fe,Ka=new D,Ef=new D;function L1(i,e,t){let n=new Fs,s=new oe,r=new oe,o=new St,a=new cc,l=new hc,c={},h=t.maxTextureSize,u={[Vi]:Nn,[Nn]:Vi,[ln]:ln},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:R1,fragmentShader:C1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let g=this.type;this.render=function(_,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Xp&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),R=i.state;R.setBlending(mr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let U=g!==this.type;U&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=_.length;I<O;I++){let w=_[I],F=w.shadow;if(F===void 0){Oe("WebGLShadowMap:",w,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let K=F.getFrameExtents();s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||U===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===uo){if(w.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new jn(s.x,s.y,{format:Wi,type:xi,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),F.map.texture.name=w.name+".shadowMap",F.map.depthTexture=new ps(s.x,s.y,gi),F.map.depthTexture.name=w.name+".shadowMapDepth",F.map.depthTexture.format=ls,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=an,F.map.depthTexture.magFilter=an}else w.isPointLight?(F.map=new $a(s.x),F.map.depthTexture=new pa(s.x,Di)):(F.map=new jn(s.x,s.y),F.map.depthTexture=new ps(s.x,s.y,Di)),F.map.depthTexture.name=w.name+".shadowMap",F.map.depthTexture.format=ls,this.type===pr?(F.map.depthTexture.compareFunction=G?rf:sf,F.map.depthTexture.minFilter=Yt,F.map.depthTexture.magFilter=Yt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=an,F.map.depthTexture.magFilter=an);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();w.isPointLight!==!0&&F.updateMatrices(w,b);let Q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let ae=0;ae<q;ae++){let Ce=F.getCamera(ae);if(w.isPointLight){let Z=F.camera,pe=F.matrix,Re=w.distance||Z.far;Re!==Z.far&&(Z.far=Re,Z.updateProjectionMatrix()),Ka.setFromMatrixPosition(w.matrixWorld),Z.position.copy(Ka),Ef.copy(Z.position),Ef.add(I1[ae]),Z.up.copy(P1[ae]),Z.lookAt(Ef),Z.updateMatrixWorld(),pe.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Qm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Qm,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport(ae);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),R.viewport(o)}n=F.getFrustum(ae),S(v,b,Ce,w,Q,this.type)}F.isPointLightShadow!==!0&&this.type===uo&&y(F,b),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,L)};function y(_,v){let b=e.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new jn(s.x,s.y,{format:Wi,type:xi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(v,null,b,f,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(v,null,b,d,x,null)}function M(_,v,b,P){let C=null,L=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=C.uuid,U=v.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let O=I[U];O===void 0&&(O=C.clone(),I[U]=O,v.addEventListener("dispose",E)),C=O}if(C.visible=v.visible,C.wireframe=v.wireframe,P===uo?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let R=i.properties.get(C);R.light=b}return C}function S(_,v,b,P,C,L){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&L===uo)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let I=e.update(_),O=_.material;if(Array.isArray(O)){let w=I.groups;for(let F=0,K=w.length;F<K;F++){let G=w[F],q=O[G.materialIndex];if(q&&q.visible){let Q=M(_,q,P,L);_.onBeforeShadow(i,_,v,b,I,Q,G),i.renderBufferDirect(b,null,I,Q,_,G),_.onAfterShadow(i,_,v,b,I,Q,G)}}}else if(O.visible){let w=M(_,O,P,L);_.onBeforeShadow(i,_,v,b,I,w,null),i.renderBufferDirect(b,null,I,w,_,null),_.onAfterShadow(i,_,v,b,I,w,null)}}let U=_.children;for(let I=0,O=U.length;I<O;I++)S(U[I],v,b,P,C,L)}function E(_){_.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],C=_.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function N1(i,e){function t(){let B=!1,te=new St,J=null,xe=new St(0,0,0,0);return{setMask:function(he){J!==he&&!B&&(i.colorMask(he,he,he,he),J=he)},setLocked:function(he){B=he},setClear:function(he,de,He,ht,ce){ce===!0&&(he*=ht,de*=ht,He*=ht),te.set(he,de,He,ht),xe.equals(te)===!1&&(i.clearColor(he,de,He,ht),xe.copy(te))},reset:function(){B=!1,J=null,xe.set(-1,0,0,0)}}}function n(){let B=!1,te=!1,J=null,xe=null,he=null;return{setReversed:function(de){if(te!==de){let He=e.get("EXT_clip_control");de?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),te=de;let ht=he;he=null,this.setClear(ht)}},getReversed:function(){return te},setTest:function(de){de?be(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(de){J!==de&&!B&&(i.depthMask(de),J=de)},setFunc:function(de){if(te&&(de=bm[de]),xe!==de){switch(de){case Xl:i.depthFunc(i.NEVER);break;case Wl:i.depthFunc(i.ALWAYS);break;case ql:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case Yl:i.depthFunc(i.EQUAL);break;case Kl:i.depthFunc(i.GEQUAL);break;case Zl:i.depthFunc(i.GREATER);break;case $l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=de}},setLocked:function(de){B=de},setClear:function(de){he!==de&&(he=de,te&&(de=1-de),i.clearDepth(de))},reset:function(){B=!1,J=null,xe=null,he=null,te=!1}}}function s(){let B=!1,te=null,J=null,xe=null,he=null,de=null,He=null,ht=null,ce=null;return{setTest:function(We){B||(We?be(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(We){te!==We&&!B&&(i.stencilMask(We),te=We)},setFunc:function(We,ct,Ee){(J!==We||xe!==ct||he!==Ee)&&(i.stencilFunc(We,ct,Ee),J=We,xe=ct,he=Ee)},setOp:function(We,ct,Ee){(de!==We||He!==ct||ht!==Ee)&&(i.stencilOp(We,ct,Ee),de=We,He=ct,ht=Ee)},setLocked:function(We){B=We},setClear:function(We){ce!==We&&(i.clearStencil(We),ce=We)},reset:function(){B=!1,te=null,J=null,xe=null,he=null,de=null,He=null,ht=null,ce=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,S=null,E=null,_=null,v=null,b=new re(0,0,0),P=0,C=!1,L=null,R=null,U=null,I=null,O=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,K=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=K>=2);let q=null,Q={},ae=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Z=new St().fromArray(ae),pe=new St().fromArray(Ce);function Re(B,te,J,xe){let he=new Uint8Array(4),de=i.createTexture();i.bindTexture(B,de),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<J;He++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(te+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return de}let Xe={};Xe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Xe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(i.DEPTH_TEST),o.setFunc(Kr),Ae(!1),Se(Hu),be(i.CULL_FACE),me(mr);function be(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ke(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Kt(B,te){return f[B]!==te?(i.bindFramebuffer(B,te),f[B]=te,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=te),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=te),!0):!1}function je(B,te){let J=p,xe=!1;if(B){J=d.get(te),J===void 0&&(J=[],d.set(te,J));let he=B.textures;if(J.length!==he.length||J[0]!==i.COLOR_ATTACHMENT0){for(let de=0,He=he.length;de<He;de++)J[de]=i.COLOR_ATTACHMENT0+de;J.length=he.length,xe=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,xe=!0);xe&&i.drawBuffers(J)}function dt(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let vt={[gr]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};vt[Yp]=i.MIN,vt[Kp]=i.MAX;let se={[Sc]:i.ZERO,[Oa]:i.ONE,[Zp]:i.SRC_COLOR,[Ba]:i.SRC_ALPHA,[tm]:i.SRC_ALPHA_SATURATE,[Qp]:i.DST_COLOR,[Jp]:i.DST_ALPHA,[$p]:i.ONE_MINUS_SRC_COLOR,[Vu]:i.ONE_MINUS_SRC_ALPHA,[em]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[nm]:i.CONSTANT_COLOR,[im]:i.ONE_MINUS_CONSTANT_COLOR,[sm]:i.CONSTANT_ALPHA,[rm]:i.ONE_MINUS_CONSTANT_ALPHA};function me(B,te,J,xe,he,de,He,ht,ce,We){if(B===mr){m===!0&&(Ke(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),B!==Mc){if(B!==g||We!==C){if((y!==gr||E!==gr)&&(i.blendEquation(i.FUNC_ADD),y=gr,E=gr),We)switch(B){case fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",B);break}else switch(B){case fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",B);break}M=null,S=null,_=null,v=null,b.set(0,0,0),P=0,g=B,C=We}return}he=he||te,de=de||J,He=He||xe,(te!==y||he!==E)&&(i.blendEquationSeparate(vt[te],vt[he]),y=te,E=he),(J!==M||xe!==S||de!==_||He!==v)&&(i.blendFuncSeparate(se[J],se[xe],se[de],se[He]),M=J,S=xe,_=de,v=He),(ht.equals(b)===!1||ce!==P)&&(i.blendColor(ht.r,ht.g,ht.b,ce),b.copy(ht),P=ce),g=B,C=!1}function ue(B,te){B.side===ln?Ke(i.CULL_FACE):be(i.CULL_FACE);let J=B.side===Nn;te&&(J=!J),Ae(J),B.blending===fo&&B.transparent===!1?me(mr):me(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let xe=B.stencilWrite;a.setTest(xe),xe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Be(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function Se(B){B!==Gp?(be(i.CULL_FACE),B!==R&&(B===Hu?i.cullFace(i.BACK):B===Vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),R=B}function at(B){B!==U&&(F&&i.lineWidth(B),U=B)}function Be(B,te,J){B?(be(i.POLYGON_OFFSET_FILL),(I!==te||O!==J)&&(I=te,O=J,o.getReversed()&&(te=-te,J=-J),i.polygonOffset(te,J))):Ke(i.POLYGON_OFFSET_FILL)}function Mt(B){B?be(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function bt(B){B===void 0&&(B=i.TEXTURE0+w-1),q!==B&&(i.activeTexture(B),q=B)}function It(B,te,J){J===void 0&&(q===null?J=i.TEXTURE0+w-1:J=q);let xe=Q[J];xe===void 0&&(xe={type:void 0,texture:void 0},Q[J]=xe),(xe.type!==B||xe.texture!==te)&&(q!==J&&(i.activeTexture(J),q=J),i.bindTexture(B,te||Xe[B]),xe.type=B,xe.texture=te)}function z(){let B=Q[q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function fn(){try{i.compressedTexImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ye(){try{i.texSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function nn(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function et(){try{i.texStorage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function N(){try{i.texStorage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function X(){try{i.texImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function le(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function ne(B,te){u[B]!==te&&(i.pixelStorei(B,te),u[B]=te)}function fe(B){Z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function ve(B){pe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),pe.copy(B))}function j(B,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let xe=J.get(B);xe===void 0&&(xe=i.getUniformBlockIndex(te,B.name),i.uniformBlockBinding(te,xe,xe),J.set(B,xe))}function ee(B,te,J){let he=c.get(te).get(B);l[he]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,J),l[he]=J)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,Q={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,S=null,E=null,_=null,v=null,b=new re(0,0,0),P=0,C=!1,L=null,R=null,U=null,I=null,O=null,Z.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:be,disable:Ke,bindFramebuffer:Kt,drawBuffers:je,useProgram:dt,setBlending:me,setMaterial:ue,setFlipSided:Ae,setCullFace:Se,setLineWidth:at,setPolygonOffset:Be,setScissorTest:Mt,activeTexture:bt,bindTexture:It,unbindTexture:z,compressedTexImage2D:fn,compressedTexImage3D:_t,texImage2D:T,texImage3D:X,pixelStorei:ne,getParameter:le,updateUBOMapping:j,uniformBlockBinding:ee,texStorage2D:et,texStorage3D:N,texSubImage2D:Gt,texSubImage3D:ye,compressedTexSubImage2D:nn,compressedTexSubImage3D:Ze,scissor:fe,viewport:ve,reset:ge}}function D1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,T){return m?new OffscreenCanvas(N,T):Jr("canvas")}function y(N,T,X){let le=1,ne=et(N);if((ne.width>X||ne.height>X)&&(le=X/Math.max(ne.width,ne.height)),le<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let fe=Math.floor(le*ne.width),ve=Math.floor(le*ne.height);f===void 0&&(f=g(fe,ve));let j=T?g(fe,ve):f;return j.width=fe,j.height=ve,j.getContext("2d").drawImage(N,0,0,fe,ve),Oe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+ve+")."),j}else return"data"in N&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),N;return N}function M(N){return N.generateMipmaps}function S(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,T,X,le,ne,fe=!1){if(N!==null){if(i[N]!==void 0)return i[N];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ve;le&&(ve=e.get("EXT_texture_norm16"),ve||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&ve&&(j=ve.R16_EXT),X===i.SHORT&&ve&&(j=ve.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),T===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&ve&&(j=ve.RG16_EXT),X===i.SHORT&&ve&&(j=ve.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&ve&&(j=ve.RGB16_EXT),X===i.SHORT&&ve&&(j=ve.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),T===i.RGBA){let ee=fe?ia:pt.getTransfer(ne);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=ee===Dt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ve&&(j=ve.RGBA16_EXT),X===i.SHORT&&ve&&(j=ve.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(N,T){let X;return N?T===null||T===Di||T===yr?X=i.DEPTH24_STENCIL8:T===gi?X=i.DEPTH32F_STENCIL8:T===xo&&(X=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===yr?X=i.DEPTH_COMPONENT24:T===gi?X=i.DEPTH_COMPONENT32F:T===xo&&(X=i.DEPTH_COMPONENT16),X}function b(N,T){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==an&&N.minFilter!==Yt?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function P(N){let T=new WeakRef(N);n.get(N).__ref=T,p.add(T),x.register(N,T,T)}function C(N){let T=n.get(N).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(N){U(N.target)}function R(N){I(N.target)}function U(N){N.removeEventListener("dispose",L),C(N),w(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function I(N){N.removeEventListener("dispose",R),C(N),K(N)}function O(){for(let N of p){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):U(T))}p.clear(),u.clear()}function w(N){let T=n.get(N);if(T.__webglInit===void 0)return;let X=N.source,le=d.get(X);if(le){let ne=le[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&F(N),Object.keys(le).length===0&&d.delete(X)}n.remove(N)}function F(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let X=N.source,le=d.get(X);delete le[T.__cacheKey],o.memory.textures--}function K(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&U(X),N.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let fe=0;fe<T.__webglFramebuffer[ne].length;fe++)i.deleteFramebuffer(T.__webglFramebuffer[ne][fe]);else i.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)i.deleteFramebuffer(T.__webglFramebuffer[ne]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=N.textures;for(let ne=0,fe=le.length;ne<fe;ne++){let ve=n.get(le[ne]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(le[ne])}n.remove(N)}let G=0;function q(){G=0}function Q(){return G}function ae(N){G=N}function Ce(){let N=G;return N>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function Z(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function pe(N,T){let X=n.get(N);if(N.isVideoTexture&&nn(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let le=N.image;if(le===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(X,N,T);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function Re(N,T){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ue(X,N,T);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function Xe(N,T){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ue(X,N,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function be(N,T){let X=n.get(N);if(N.version>0&&X.__version!==N.version){Ae(X,N,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Ke={[oi]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},Kt={[an]:i.NEAREST,[Tc]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},je={[mm]:i.NEVER,[of]:i.ALWAYS,[gm]:i.LESS,[sf]:i.LEQUAL,[xm]:i.EQUAL,[rf]:i.GEQUAL,[_m]:i.GREATER,[ym]:i.NOTEQUAL};function dt(N,T){if(T.type===gi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Yt||T.magFilter===go||T.magFilter===_r||T.magFilter===ti||T.minFilter===Yt||T.minFilter===go||T.minFilter===_r||T.minFilter===ti)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Ke[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Ke[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Ke[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Kt[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Kt[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,je[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==_r&&T.minFilter!==ti||T.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function vt(N,T){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",L),P(T));let le=T.source,ne=d.get(le);ne===void 0&&(ne={},d.set(le,ne));let fe=Z(T);if(fe!==N.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ne[fe].usedTimes++;let ve=ne[N.__cacheKey];ve!==void 0&&(ne[N.__cacheKey].usedTimes--,ve.usedTimes===0&&F(T)),N.__cacheKey=fe,N.__webglTexture=ne[fe].texture}return X}function se(N,T,X){return Math.floor(Math.floor(N/X)/T)}function me(N,T,X,le){let fe=N.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,le,T.data);else{fe.sort((B,te)=>B.start-te.start);let ve=0;for(let B=1;B<fe.length;B++){let te=fe[ve],J=fe[B],xe=te.start+te.count,he=se(J.start,T.width,4),de=se(te.start,T.width,4);J.start<=xe+1&&he===de&&se(J.start+J.count-1,T.width,4)===he?te.count=Math.max(te.count,J.start+J.count-te.start):(++ve,fe[ve]=J)}fe.length=ve+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,te=fe.length;B<te;B++){let J=fe[B],xe=Math.floor(J.start/4),he=Math.ceil(J.count/4),de=xe%T.width,He=Math.floor(xe/T.width),ht=he,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,de,He,ht,ce,X,le,T.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function ue(N,T,X){let le=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=i.TEXTURE_3D);let ne=vt(N,T),fe=T.source;t.bindTexture(le,N.__webglTexture,i.TEXTURE0+X);let ve=n.get(fe);if(fe.version!==ve.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ce=pt.getPrimaries(pt.workingColorSpace),We=T.colorSpace===Ms?null:pt.getPrimaries(T.colorSpace),ct=T.colorSpace===Ms||ce===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=y(T.image,!1,s.maxTextureSize);ee=Ze(T,ee);let ge=r.convert(T.format,T.colorSpace),B=r.convert(T.type),te=_(T.internalFormat,ge,B,T.normalized,T.colorSpace,T.isVideoTexture);dt(le,T);let J,xe=T.mipmaps,he=T.isVideoTexture!==!0,de=ve.__version===void 0||ne===!0,He=fe.dataReady,ht=b(T,ee);if(T.isDepthTexture)te=v(T.format===vs,T.type),de&&(he?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ge,B,null));else if(T.isDataTexture)if(xe.length>0){he&&de&&t.texStorage2D(i.TEXTURE_2D,ht,te,xe[0].width,xe[0].height);for(let ce=0,We=xe.length;ce<We;ce++)J=xe[ce],he?He&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,ge,B,J.data):t.texImage2D(i.TEXTURE_2D,ce,te,J.width,J.height,0,ge,B,J.data);T.generateMipmaps=!1}else he?(de&&t.texStorage2D(i.TEXTURE_2D,ht,te,ee.width,ee.height),He&&me(T,ee,ge,B)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ge,B,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,te,xe[0].width,xe[0].height,ee.depth);for(let ce=0,We=xe.length;ce<We;ce++)if(J=xe[ce],T.format!==ni)if(ge!==null)if(he){if(He)if(T.layerUpdates.size>0){let ct=xf(J.width,J.height,T.format,T.type);for(let Ee of T.layerUpdates){let Ot=J.data.subarray(Ee*ct/J.data.BYTES_PER_ELEMENT,(Ee+1)*ct/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ee,J.width,J.height,1,ge,Ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,ee.depth,ge,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,te,J.width,J.height,ee.depth,0,J.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,ee.depth,ge,B,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,te,J.width,J.height,ee.depth,0,ge,B,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{he&&de&&t.texStorage2D(i.TEXTURE_2D,ht,te,xe[0].width,xe[0].height);for(let ce=0,We=xe.length;ce<We;ce++)J=xe[ce],T.format!==ni?ge!==null?he?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,te,J.width,J.height,0,J.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?He&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,ge,B,J.data):t.texImage2D(i.TEXTURE_2D,ce,te,J.width,J.height,0,ge,B,J.data)}else if(T.isDataArrayTexture)if(he){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,te,ee.width,ee.height,ee.depth),He)if(T.layerUpdates.size>0){let ce=xf(ee.width,ee.height,T.format,T.type);for(let We of T.layerUpdates){let ct=ee.data.subarray(We*ce/ee.data.BYTES_PER_ELEMENT,(We+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,ee.width,ee.height,1,ge,B,ct)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,B,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ge,B,ee.data);else if(T.isData3DTexture)he?(de&&t.texStorage3D(i.TEXTURE_3D,ht,te,ee.width,ee.height,ee.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,B,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ge,B,ee.data);else if(T.isFramebufferTexture){if(de)if(he)t.texStorage2D(i.TEXTURE_2D,ht,te,ee.width,ee.height);else{let ce=ee.width,We=ee.height;for(let ct=0;ct<ht;ct++)t.texImage2D(i.TEXTURE_2D,ct,te,ce,We,0,ge,B,null),ce>>=1,We>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ee.parentNode!==ce){ce.appendChild(ee),u.add(T),ce.onpaint=We=>{let ct=We.changedElements;for(let Ee of u)ct.includes(Ee.image)&&(Ee.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let ct=i.RGBA,Ee=i.RGBA,Ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Ee,Ot,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(he&&de){let ce=et(xe[0]);t.texStorage2D(i.TEXTURE_2D,ht,te,ce.width,ce.height)}for(let ce=0,We=xe.length;ce<We;ce++)J=xe[ce],he?He&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ge,B,J):t.texImage2D(i.TEXTURE_2D,ce,te,ge,B,J);T.generateMipmaps=!1}else if(he){if(de){let ce=et(ee);t.texStorage2D(i.TEXTURE_2D,ht,te,ce.width,ce.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,B,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,ge,B,ee);M(T)&&T.mipmapsAutoUpdate===!0&&S(le),ve.__version=fe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ae(N,T,X){if(T.image.length!==6)return;let le=vt(N,T),ne=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+X);let fe=n.get(ne);if(ne.version!==fe.__version||le===!0){t.activeTexture(i.TEXTURE0+X);let ve=pt.getPrimaries(pt.workingColorSpace),j=T.colorSpace===Ms?null:pt.getPrimaries(T.colorSpace),ee=T.colorSpace===Ms||ve===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,te=[];for(let Ee=0;Ee<6;Ee++)!ge&&!B?te[Ee]=y(T.image[Ee],!0,s.maxCubemapSize):te[Ee]=B?T.image[Ee].image:T.image[Ee],te[Ee]=Ze(T,te[Ee]);let J=te[0],xe=r.convert(T.format,T.colorSpace),he=r.convert(T.type),de=_(T.internalFormat,xe,he,T.normalized,T.colorSpace),He=T.isVideoTexture!==!0,ht=fe.__version===void 0||le===!0,ce=ne.dataReady,We=b(T,J);dt(i.TEXTURE_CUBE_MAP,T);let ct;if(T.isDepthTexture){if(de=v(T.format===vs,T.type),ht)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,J.width,J.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,de,J.width,J.height,0,xe,he,null)}else if(ge){He&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,de,J.width,J.height);for(let Ee=0;Ee<6;Ee++){ct=te[Ee].mipmaps;for(let Ot=0;Ot<ct.length;Ot++){let En=ct[Ot];T.format!==ni?xe!==null?He?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ot,0,0,En.width,En.height,xe,En.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ot,de,En.width,En.height,0,En.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ot,0,0,En.width,En.height,xe,he,En.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ot,de,En.width,En.height,0,xe,he,En.data)}}}else{if(ct=T.mipmaps,He&&ht){ct.length>0&&We++;let Ee=et(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,de,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(B){He?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,te[Ee].width,te[Ee].height,xe,he,te[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,de,te[Ee].width,te[Ee].height,0,xe,he,te[Ee].data);for(let Ot=0;Ot<ct.length;Ot++){let As=ct[Ot].image[Ee].image;He?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ot+1,0,0,As.width,As.height,xe,he,As.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ot+1,de,As.width,As.height,0,xe,he,As.data)}}else{He?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,xe,he,te[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,de,xe,he,te[Ee]);for(let Ot=0;Ot<ct.length;Ot++){let En=ct[Ot];He?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ot+1,0,0,xe,he,En.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ot+1,de,xe,he,En.image[Ee])}}}M(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),fe.__version=ne.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Se(N,T,X,le,ne,fe){let ve=r.convert(X.format,X.colorSpace),j=r.convert(X.type),ee=_(X.internalFormat,ve,j,X.normalized,X.colorSpace),ge=n.get(T),B=n.get(X);if(B.__renderTarget=T,!ge.__hasExternalTextures){let te=Math.max(1,T.width>>fe),J=Math.max(1,T.height>>fe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,ee,te,J,T.depth,0,ve,j,null):t.texImage2D(ne,fe,ee,te,J,0,ve,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ne,B.__webglTexture,0,Gt(T)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ne,B.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(N,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let le=T.depthTexture,ne=le&&le.isDepthTexture?le.type:null,fe=v(T.stencilBuffer,ne),ve=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(T),fe,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(T),fe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,fe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,N)}else{let le=T.textures;for(let ne=0;ne<le.length;ne++){let fe=le[ne],ve=r.convert(fe.format,fe.colorSpace),j=r.convert(fe.type),ee=_(fe.internalFormat,ve,j,fe.normalized,fe.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(T),ee,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(T),ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ee,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(N,T,X){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(T.depthTexture);ne.__renderTarget=T;let fe=le?T.depthTexture.image[0]:T.depthTexture.image;(!ne.__webglTexture||fe.width!==T.width||fe.height!==T.height)&&(fe.width=T.width,fe.height=T.height,T.depthTexture.needsUpdate=!0),le?be(T.depthTexture,0):pe(T.depthTexture,0);let ve=ne.__webglTexture,j=Gt(T),ee=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ge=T.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ls)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ve,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ve,0);else if(T.depthTexture.format===vs)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ve,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(N){let T=n.get(N),X=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let le=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",ne)};le.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=le}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)Be(T.__webglFramebuffer[le],N,le);else N.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],N,0):Be(T.__webglFramebuffer,N,0);else if(X){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=i.createRenderbuffer(),at(T.__webglDepthbuffer[le],N,!1);else{let ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),at(T.__webglDepthbuffer,N,!1);else{let ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(N,T,X){let le=n.get(N);T!==void 0&&Se(le.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Mt(N)}function It(N){let T=N.texture,X=n.get(N),le=n.get(T);N.addEventListener("dispose",R),P(N);let ne=N.textures,fe=N.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=T.version,o.memory.textures++),fe){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let ee=0;ee<T.mipmaps.length;ee++)X.__webglFramebuffer[j][ee]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ve)for(let j=0,ee=ne.length;j<ee;j++){let ge=n.get(ne[j]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ye(N)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let ee=ne[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let ge=r.convert(ee.format,ee.colorSpace),B=r.convert(ee.type),te=_(ee.internalFormat,ge,B,ee.normalized,ee.colorSpace,N.isXRRenderTarget===!0),J=Gt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,te,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),at(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),dt(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Se(X.__webglFramebuffer[j][ee],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else Se(X.__webglFramebuffer[j],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let j=0,ee=ne.length;j<ee;j++){let ge=ne[j],B=n.get(ge),te=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,B.__webglTexture),dt(te,ge),Se(X.__webglFramebuffer,N,ge,i.COLOR_ATTACHMENT0+j,te,0),M(ge)&&S(te)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(j=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,le.__webglTexture),dt(j,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Se(X.__webglFramebuffer[ee],N,T,i.COLOR_ATTACHMENT0,j,ee);else Se(X.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,j,0);M(T)?S(j):T.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Mt(N)}function z(N){let T=N.textures;for(let X=0,le=T.length;X<le;X++){let ne=T[X];if(M(ne)&&ne.mipmapsAutoUpdate===!0){let fe=E(N),ve=n.get(ne).__webglTexture;t.bindTexture(fe,ve),S(fe),t.unbindTexture()}}}let fn=[];function _t(N){if(N.samples>0){if(ye(N)===!1){let T=N.textures,X=N.width,le=N.height,ne=i.COLOR_BUFFER_BIT,fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(N),j=T.length>1;if(j)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let B=n.get(T[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,X,le,0,0,X,le,ne,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+ge),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&fn.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let B=n.get(T[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Gt(N){return Math.min(s.maxSamples,N.samples)}function ye(N){let T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function nn(N){let T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function Ze(N,T){let X=N.colorSpace,le=N.format,ne=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==Jn&&X!==Ms&&(pt.getTransfer(X)===Dt?(le!==ni||ne!==Xn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",X)),T}function et(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=ae,this.setTexture2D=pe,this.setTexture2DArray=Re,this.setTexture3D=Xe,this.setTextureCube=be,this.rebindTextures=bt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ye,this.dispose=O}function U1(i,e){function t(n,s=Ms){let r,o=pt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return i.BYTE;if(n===Ju)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===ef)return i.ALPHA;if(n===tf)return i.RGB;if(n===ni)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===za||n===Ga||n===Va||n===Xa)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nc||n===Dc||n===Uc||n===Fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oc||n===Bc||n===kc||n===Hc||n===zc||n===Wa||n===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oc||n===Bc)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hc)return r.COMPRESSED_R11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return r.COMPRESSED_RG11_EAC;if(n===Gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vc||n===Xc||n===Wc||n===qc||n===Yc||n===Kc||n===Zc||n===$c||n===Jc||n===jc||n===Qc||n===eh||n===th||n===nh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===th)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ih||n===sh||n===rh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ih)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===ah||n===qa||n===lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:F1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Pf,g={},y=t.getContextAttributes(),M=null,S=null,E=[],_=[],v=new oe,b=null,P=null,C=new _n;C.viewport=new St;let L=new _n;L.viewport=new St;let R=[C,L],U=new xc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=E[Z];return pe===void 0&&(pe=new eo,E[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=E[Z];return pe===void 0&&(pe=new eo,E[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=E[Z];return pe===void 0&&(pe=new eo,E[Z]=pe),pe.getHandSpace()};function w(Z){let pe=_.indexOf(Z.inputSource);if(pe===-1)return;let Re=E[pe];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,c||o),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let pe=_[Z];pe!==null&&(_[Z]=null,E[Z].disconnect(pe))}I=null,O=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,S=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",F),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Xe=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=y.stencil?vs:ls,Xe=y.stencil?yr:Di);let Ke={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new jn(f.textureWidth,f.textureHeight,{format:ni,type:Xn,depthTexture:new ps(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new jn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let pe=0;pe<Z.removed.length;pe++){let Re=Z.removed[pe],Xe=_.indexOf(Re);Xe>=0&&(_[Xe]=null,E[Xe].disconnect(Re))}for(let pe=0;pe<Z.added.length;pe++){let Re=Z.added[pe],Xe=_.indexOf(Re);if(Xe===-1){for(let Ke=0;Ke<E.length;Ke++)if(Ke>=_.length){_.push(Re),Xe=Ke;break}else if(_[Ke]===null){_[Ke]=Re,Xe=Ke;break}if(Xe===-1)break}let be=E[Xe];be&&be.connect(Re)}}function G(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pe=Z.near,Re=Z.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),U.near=L.near=C.near=pe,U.far=L.far=C.far=Re,(I!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,O=U.far),U.layers.mask=Z.layers.mask|6,C.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Xe=Z.parent,be=U.cameras;G(U,Xe);for(let Ke=0;Ke<be.length;Ke++)G(be[Ke],Xe);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,U,Xe)};function q(Z,pe,Re){Re===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=nr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return g[Z]};let Q=null;function ae(Z,pe){if(h=pe.getViewerPose(c||o),p=pe,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Xe=!1;Re.length!==U.cameras.length&&(U.cameras.length=0,Xe=!0);for(let je=0;je<Re.length;je++){let dt=Re[je],vt=null;if(d!==null)vt=d.getViewport(dt);else{let me=u.getViewSubImage(f,dt);vt=me.viewport,je===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let se=R[je];se===void 0&&(se=new _n,se.layers.enable(je),se.viewport=new St,R[je]=se),se.matrix.fromArray(dt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(dt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(vt.x,vt.y,vt.width,vt.height),je===0&&(U.matrix.copy(se.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Xe===!0&&U.cameras.push(se)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let je=u.getDepthInformation(Re[0]);je&&je.isValid&&je.texture&&m.init(je,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let je=0;je<Re.length;je++){let dt=Re[je].camera;if(dt){let vt=g[dt];vt||(vt=new ma,g[dt]=vt);let se=u.getCameraImage(dt);vt.sourceTexture=se}}}}for(let Re=0;Re<E.length;Re++){let Xe=_[Re],be=E[Re];Xe!==null&&be!==void 0&&be.update(Xe,pe,c||o)}Q&&Q(Z,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let Ce=new e0;Ce.setAnimationLoop(ae),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},B1=new Fe,h0=new nt;h0.set(-1,0,0,0,1,0,0,0,1);function k1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,pf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,S=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(h0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H1(i,e,t,n){let s={},r={};function o(y,M){let S=M.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,M){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(y,E);let _=e.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let M=i.createBuffer(),S=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],S=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let _=0,v=S.length;_<v;_++){let b=S[_];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)h(b[P],_,P,E);else h(b,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,S,E){if(f(y,M,S,E)===!0){let _=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let P=0;P<v.length;P++){let C=v[P],L=x(C,!0);u(C,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function u(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function f(y,M,S,E){let _=y.value,v=M+"_"+S;if(Array.isArray(_)){E[v]===void 0&&(E[v]=[]);let b=E[v],P=!1;for(let C=0;C<_.length;C++)d(_[C],b,C)===!0&&(P=!0);return P}return d(_,E,v)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let E=M[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let M=y.uniforms,S=0,E=16;for(let v=0,b=M.length;v<b;v++){let P=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,L=P.length;C<L;C++){let R=P[C],U=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(M[v])||Array.isArray(R.value),O=S;for(let F=0,K=U.length;F<K;F++){let G=U[F],q=x(G,I),Q=S%E,ae=Q%q.boundary,Ce=Q+ae;S+=ae,Ce!==0&&E-Ce<q.storage&&(S+=E-Ce),F===0&&(O=S),S+=q.storage}let w=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new w((S-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}let _=S%E;return _>0&&(S+=E-_),y.__size=S,y.__cache={},this}function x(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function G1(){return qi===null&&(qi=new hs(z1,16,16,Wi,xi),qi.name="DFG_LUT",qi.minFilter=Yt,qi.magFilter=Yt,qi.wrapS=Ei,qi.wrapT=Ei,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var mh=class{constructor(e={}){let{canvas:t=vm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Lc,Pc,Ic]),g=new Set([Xn,Di,xo,yr,Ac,Rc]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,_=null,v=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,R=null,U=null,I=null,O=null;this._outputColorSpace=Zt;let w=0,F=0,K=null,G=-1,q=null,Q=new St,ae=new St,Ce=null,Z=new re(0),pe=0,Re=t.width,Xe=t.height,be=1,Ke=null,Kt=null,je=new St(0,0,Re,Xe),dt=new St(0,0,Re,Xe),vt=!1,se=new Fs,me=new ec,ue=!1,Ae=!1,Se=new Fe,at=new D,Be=new St,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function It(){return K===null?be:1}let z=n;function fn(A,H){return t.getContext(A,H)}let _t,Gt,ye,nn,Ze,et,N,T,X,le,ne,fe,ve,j,ee,ge,B,te,J,xe,he,de,He;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),z===null){let H="webgl2";if(z=fn(H,A),z===null)throw fn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(A){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Qe("WebGLRenderer: "+A.message),A}function ht(){_t=new Qv(z),_t.init(),he=new U1(z,_t),Gt=new Gv(z,_t,e,he),ye=new N1(z,_t),Gt.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),U=z.createFramebuffer(),I=z.createFramebuffer(),O=z.createFramebuffer(),nn=new nM(z),Ze=new y1,et=new D1(z,_t,ye,Ze,Gt,he,nn),N=new jv(C),T=new s_(z),de=new Hv(z,T),X=new eM(z,T,nn,de),le=new sM(z,X,T,de,nn),te=new iM(z,Gt,et),ee=new Vv(Ze),ne=new _1(C,N,_t,Gt,de,ee),fe=new k1(C,Ze),ve=new M1,j=new A1(_t),B=new kv(C,N,ye,le,p,l),ge=new L1(C,le,Gt),He=new H1(z,nn,Gt,ye),J=new zv(z,_t,nn),xe=new tM(z,_t,nn),nn.programs=ne.programs,C.capabilities=Gt,C.extensions=_t,C.properties=Ze,C.renderLists=ve,C.shadowMap=ge,C.state=ye,C.info=nn}x!==Xn&&(P=new oM(x,t.width,t.height,a,s,r));let ce=new Lf(C,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=_t.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=_t.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(A){A!==void 0&&(be=A,this.setSize(Re,Xe,!1))},this.getSize=function(A){return A.set(Re,Xe)},this.setSize=function(A,H,Y=!0){if(ce.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,Xe=H,t.width=Math.floor(A*be),t.height=Math.floor(H*be),Y===!0&&(t.style.width=A+"px",t.style.height=H+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Re*be,Xe*be).floor()},this.setDrawingBufferSize=function(A,H,Y){Re=A,Xe=H,be=Y,t.width=Math.floor(A*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(x===Xn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(je)},this.setViewport=function(A,H,Y,V){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,H,Y,V),ye.viewport(Q.copy(je).multiplyScalar(It()).round())},this.getScissor=function(A){return A.copy(dt)},this.setScissor=function(A,H,Y,V){A.isVector4?dt.set(A.x,A.y,A.z,A.w):dt.set(A,H,Y,V),ye.scissor(ae.copy(dt).multiplyScalar(It()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(A){ye.setScissorTest(vt=A)},this.setOpaqueSort=function(A){Ke=A},this.setTransparentSort=function(A){Kt=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,Y=!0){let V=0;if(A){let W=!1;if(K!==null){let Me=K.texture.format;W=m.has(Me)}if(W){let Me=K.texture.type,Ie=g.has(Me),_e=B.getClearColor(),we=B.getClearAlpha(),Ue=_e.r,ot=_e.g,Et=_e.b;Ie?(y[0]=Ue,y[1]=ot,y[2]=Et,y[3]=we,z.clearBufferuiv(z.COLOR,0,y)):(M[0]=Ue,M[1]=ot,M[2]=Et,M[3]=we,z.clearBufferiv(z.COLOR,0,M))}else V|=z.COLOR_BUFFER_BIT}H&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),B.dispose(),ve.dispose(),j.dispose(),et.dispose(),Ze.dispose(),N.dispose(),le.dispose(),X.dispose(),de.dispose(),He.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Bd),ce.removeEventListener("sessionend",kd),Vs.stop()};function We(A){A.preventDefault(),sa("WebGLRenderer: Context Lost."),L=!0}function ct(){sa("WebGLRenderer: Context Restored."),L=!1;let A=nn.autoReset,H=ge.enabled,Y=ge.autoUpdate,V=ge.needsUpdate,W=ge.type;ht(),nn.autoReset=A,ge.enabled=H,ge.autoUpdate=Y,ge.needsUpdate=V,ge.type=W}function Ee(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ot(A){let H=A.target;H.removeEventListener("dispose",Ot),En(H)}function En(A){As(A),Ze.remove(A)}function As(A){let H=Ze.get(A).programs;H!==void 0&&(H.forEach(function(Y){ne.releaseProgram(Y)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,Y,V,W,Me){H===null&&(H=Mt);let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=Tg(A,H,Y,V,W);ye.setMaterial(V,Ie);let we=Y.index,Ue=1;if(V.wireframe===!0){if(we=X.getWireframeAttribute(Y),we===void 0)return;Ue=2}let ot=Y.drawRange,Et=Y.attributes.position,Ne=ot.start*Ue,Tt=(ot.start+ot.count)*Ue;Me!==null&&(Ne=Math.max(Ne,Me.start*Ue),Tt=Math.min(Tt,(Me.start+Me.count)*Ue)),we!==null?(Ne=Math.max(Ne,0),Tt=Math.min(Tt,we.count)):Et!=null&&(Ne=Math.max(Ne,0),Tt=Math.min(Tt,Et.count));let dn=Tt-Ne;if(dn<0||dn===1/0)return;de.setup(W,V,_e,Y,we);let qt,Vt=J;if(we!==null&&(qt=T.get(we),Vt=xe,Vt.setIndex(qt)),W.isMesh)V.wireframe===!0?(ye.setLineWidth(V.wireframeLinewidth*It()),Vt.setMode(z.LINES)):Vt.setMode(z.TRIANGLES);else if(W.isLine){let On=V.linewidth;On===void 0&&(On=1),ye.setLineWidth(On*It()),W.isLineSegments?Vt.setMode(z.LINES):W.isLineLoop?Vt.setMode(z.LINE_LOOP):Vt.setMode(z.LINE_STRIP)}else W.isPoints?Vt.setMode(z.POINTS):W.isSprite&&Vt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))Vt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let On=W._multiDrawStarts,De=W._multiDrawCounts,Zn=W._multiDrawCount,Nt=we?T.get(we).bytesPerElement:1,Xs=Ze.get(V).currentProgram.getUniforms();for(let Bn=0;Bn<Zn;Bn++)Xs.setValue(z,"_gl_DrawID",Bn),Vt.render(On[Bn]/Nt,De[Bn])}else if(W.isInstancedMesh)Vt.renderInstances(Ne,dn,W.count);else if(Y.isInstancedBufferGeometry){let On=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,De=Math.min(Y.instanceCount,On);Vt.renderInstances(Ne,dn,De)}else Vt.render(Ne,dn)};function Od(A,H,Y,V){R!==null&&A.isNodeMaterial&&R.setObject(V,A),ue===!0&&ee.setState(A,Y,!1),A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,Bo(A,H,V),A.side=Vi,A.needsUpdate=!0,Bo(A,H,V),A.side=ln):Bo(A,H,V)}this.compile=function(A,H,Y=null){Y===null&&(Y=A),R!==null&&R.renderStart(A,H,Y),_=j.get(Y),_.init(H),b.push(_),Y.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),A!==Y&&A.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights(),R!==null&&R.updateLights(_.state.lightsArray),Ae=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Ae),ue===!0&&ee.setGlobalState(this.clippingPlanes,H),R!==null&&ge.render(_.state.shadowsArray,Y,H);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Me=W.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let _e=Me[Ie];Od(_e,Y,H,W),V.add(_e)}else Od(Me,Y,H,W),V.add(Me)}),_=b.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(A,H,Y=null){let V=this.compile(A,H,Y);return new Promise(W=>{function Me(){if(V.forEach(function(Ie){let we=Ze.get(Ie).currentProgram;(we===void 0||we.isReady())&&V.delete(Ie)}),V.size===0){W(A);return}setTimeout(Me,10)}_t.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let jh=null;function bg(A){jh&&jh(A)}function Bd(){Vs.stop()}function kd(){Vs.start()}let Vs=new e0;Vs.setAnimationLoop(bg),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(A){jh=A,ce.setAnimationLoop(A),A===null?Vs.stop():Vs.start()},ce.addEventListener("sessionstart",Bd),ce.addEventListener("sessionend",kd),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;R!==null&&R.renderStart(A,H);let Y=ce.enabled===!0&&ce.isPresenting===!0,V=P!==null&&(K===null||Y)&&P.begin(C,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,H,K),_=j.get(A,b.length),_.init(H),_.state.textureUnits=et.getTextureUnits(),b.push(_),Se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?me.setFromArrayCamera(H):se.setFromProjectionMatrix(Se,Ti,H.reversedDepth),Ae=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Ae),E=ve.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ie=C.xr.getDepthSensingMesh();Ie!==null&&Qh(Ie,H,-1/0,C.sortObjects)}Qh(A,H,0,C.sortObjects),E.finish(),R!==null&&R.updateLights(_.state.lightsArray),C.sortObjects===!0&&E.sort(Ke,Kt),bt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,bt&&B.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ee.beginShadows();let W=_.state.shadowsArray;if(ge.render(W,A,H),ue===!0&&ee.endShadows(),(V&&P.hasRenderPass())===!1){let Ie=E.opaque,_e=E.transmissive;if(_.setupLights(),H.isArrayCamera){let we=H.cameras;if(_e.length>0)for(let Ue=0,ot=we.length;Ue<ot;Ue++){let Et=we[Ue];zd(Ie,_e,A,Et)}bt&&B.render(A);for(let Ue=0,ot=we.length;Ue<ot;Ue++){let Et=we[Ue];Hd(E,A,Et,Et.viewport)}}else _e.length>0&&zd(Ie,_e,A,H),bt&&B.render(A),Hd(E,A,H)}K!==null&&F===0&&(et.updateMultisampleRenderTarget(K),et.updateRenderTargetMipmap(K)),V&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,H),de.resetDefaultState(),G=-1,q=null,b.pop(),b.length>0?(_=b[b.length-1],et.setTextureUnits(_.state.textureUnits),ue===!0&&ee.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,R!==null&&R.renderEnd()};function Qh(A,H,Y,V){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let Ie=H.isArrayCamera?me:se;if(!A.frustumCulled||A.intersectsFrustum(Ie)){V&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);let _e=le.update(A),we=A.material;we.visible&&E.push(A,_e,we,Y,Be.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let Ie=H.isArrayCamera?me:se;if(!A.frustumCulled||A.intersectsFrustum(Ie)){let _e=le.update(A),we=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Be.copy(_e.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(we)){let Ue=_e.groups;for(let ot=0,Et=Ue.length;ot<Et;ot++){let Ne=Ue[ot],Tt=we[Ne.materialIndex];Tt&&Tt.visible&&E.push(A,_e,Tt,Y,Be.z,Ne,H)}}else we.visible&&E.push(A,_e,we,Y,Be.z,null,H)}}}let Me=A.children;for(let Ie=0,_e=Me.length;Ie<_e;Ie++)Qh(Me[Ie],H,Y,V)}function Hd(A,H,Y,V){let{opaque:W,transmissive:Me,transparent:Ie}=A;_.setupLightsView(Y),ue===!0&&ee.setGlobalState(C.clippingPlanes,Y),V&&ye.viewport(Q.copy(V)),W.length>0&&hl(W,H,Y),Me.length>0&&hl(Me,H,Y),Ie.length>0&&hl(Ie,H,Y),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function zd(A,H,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0){let Ne=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[V.id]=new jn(1,1,{generateMipmaps:!0,type:Ne?xi:Xn,minFilter:ti,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Me=_.state.transmissionRenderTarget[V.id],Ie=V.viewport||Q;Me.setSize(Ie.z*C.transmissionResolutionScale,Ie.w*C.transmissionResolutionScale);let _e=C.getRenderTarget(),we=C.getActiveCubeFace(),Ue=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(Z),pe=C.getClearAlpha(),pe<1&&C.setClearColor(16777215,.5),C.clear(),bt&&B.render(Y);let ot=C.toneMapping;C.toneMapping=Xi;let Et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),_.setupLightsView(V),ue===!0&&ee.setGlobalState(C.clippingPlanes,V),hl(A,Y,V),et.updateMultisampleRenderTarget(Me),et.updateRenderTargetMipmap(Me),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Tt=0,dn=H.length;Tt<dn;Tt++){let qt=H[Tt],{object:Vt,geometry:On,material:De,group:Zn}=qt;if(De.side===ln&&Vt.layers.test(V.layers)){let Nt=De.side;De.side=Nn,De.needsUpdate=!0,Gd(Vt,Y,V,On,De,Zn),De.side=Nt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(et.updateMultisampleRenderTarget(Me),et.updateRenderTargetMipmap(Me))}C.setRenderTarget(_e,we,Ue),C.setClearColor(Z,pe),Et!==void 0&&(V.viewport=Et),C.toneMapping=ot}function hl(A,H,Y){let V=H.isScene===!0?H.overrideMaterial:null;for(let W=0,Me=A.length;W<Me;W++){let Ie=A[W],{object:_e,geometry:we,group:Ue}=Ie,ot=Ie.material;ot.allowOverride===!0&&V!==null&&(ot=V),_e.layers.test(Y.layers)&&Gd(_e,H,Y,we,ot,Ue)}}function Gd(A,H,Y,V,W,Me){R!==null&&W.isNodeMaterial&&R.setObject(A,W),A.onBeforeRender(C,H,Y,V,W,Me),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(C,H,Y,V,A,Me),W.transparent===!0&&W.side===ln&&W.forceSinglePass===!1?(W.side=Nn,W.needsUpdate=!0,C.renderBufferDirect(Y,H,V,W,A,Me),W.side=Vi,W.needsUpdate=!0,C.renderBufferDirect(Y,H,V,W,A,Me),W.side=ln):C.renderBufferDirect(Y,H,V,W,A,Me),A.onAfterRender(C,H,Y,V,W,Me)}function Vd(A){let H=0;for(let Y of A)Y.texture!==null&&H++;return H}function Bo(A,H,Y){H.isScene!==!0&&(H=Mt);let V=Ze.get(A),W=_.state.lights,Me=_.state.shadowsArray,Ie=W.state.version,_e=ne.getParameters(A,W.state,Me,H,Y,_.state.lightProbeGridArray),we=ne.getProgramCacheKey(_e),Ue=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,V.fog=H.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=N.get(A.envMap||V.environment,ot),V.envMapRotation=V.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",Ot),Ue=new Map,V.programs=Ue,V.programVariants=new Map);let Et=Ue.get(we);if(Et!==void 0){if(V.currentProgram===Et&&V.lightsStateVersion===Ie)return Wd(A,_e),Et}else _e.uniforms=ne.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,Y,_e),A.onBeforeCompile(_e,C),Et=ne.acquireProgram(_e,we),Ue.set(we,Et),V.uniforms=_e.uniforms;let Ne=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=ee.uniform),Wd(A,_e),V.needsLights=Ag(A),V.lightsStateVersion=Ie,V.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.lightProbe.value=W.state.probe,Ne.sunLights.value=W.state.sun,Ne.sunLightShadows.value=W.state.sunShadow,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.sunShadowMatrix.value=W.state.sunShadowMatrix,Ne.sunShadowCascade.value=W.state.sunShadowCascade,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Vd(_.state.lightProbeGridArray),V.currentProgram=Et,V.uniformsList=null,Et}function Eg(A,H,Y,V,W){let Me=Ze.get(A),Ie=Me.currentProgram.id+","+V+","+W,_e=Me.programVariants.get(Ie);return _e===void 0?(_e=Bo(A,H,Y),Me.programVariants.set(Ie,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=V,Me.toneMapping=W),_e}function Xd(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=vo.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Wd(A,H){let Y=Ze.get(A);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Tg(A,H,Y,V,W){H.isScene!==!0&&(H=Mt),et.resetTextureUnits();let Me=H.fog,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?H.environment:null,_e=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:pt.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ue=N.get(V.envMap||Ie,we),ot=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Et=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!Y.morphAttributes.position,Tt=!!Y.morphAttributes.normal,dn=!!Y.morphAttributes.color,qt=Xi;V.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(qt=C.toneMapping);let Vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,On=Vt!==void 0?Vt.length:0,De=Ze.get(V),Zn=_.state.lights;if(ue===!0&&(Ae===!0||A!==q)){let jt=A===q&&V.id===G;ee.setState(V,A,jt)}let Nt=!1,Xs=!1;V.version===De.__version?De.needsLights&&De.lightsStateVersion!==Zn.state.version||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==Ue||V.fog===!0&&De.fog!==Me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ee.numPlanes||De.numIntersection!==ee.numIntersection)||De.vertexAlphas!==ot||De.vertexTangents!==Et||De.morphTargets!==Ne||De.morphNormals!==Tt||De.morphColors!==dn||De.morphTargetsCount!==On||De.numLightProbeGrids!==Vd(_.state.lightProbeGridArray)?Nt=!0:(De.outputColorSpace!==_e||De.toneMapping!==qt)&&(Xs=!0):(Nt=!0,De.__version=V.version);let Bn=De.currentProgram;(Nt===!0||Xs===!0)&&(Bn=Xs===!0?Eg(V,H,W,_e,qt):Bo(V,H,W),R&&V.isNodeMaterial&&R.onUpdateProgram(V,Bn,De));let ul=!1,Rs=!1,Ws=!1,Rt=Bn.getUniforms(),In=De.uniforms;if(ye.useProgram(Bn.program)&&(ul=!0,Rs=!0,Ws=!0),V.id!==G&&(G=V.id,Rs=!0),ul||q!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Rt.setValue(z,"projectionMatrix",A.projectionMatrix),Rt.setValue(z,"viewMatrix",A.matrixWorldInverse);let Tn=Rt.map.cameraPosition;Tn!==void 0&&Tn.setValue(z,at.setFromMatrixPosition(A.matrixWorld)),Gt.logarithmicDepthBuffer&&Rt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Rt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Rs=!0,Ws=!0)}if(De.needsLights&&(Zn.state.sunShadowMap.length>0&&Rt.setValue(z,"sunShadowMap",Zn.state.sunShadowMap,et),Zn.state.directionalShadowMap.length>0&&Rt.setValue(z,"directionalShadowMap",Zn.state.directionalShadowMap,et),Zn.state.spotShadowMap.length>0&&Rt.setValue(z,"spotShadowMap",Zn.state.spotShadowMap,et),Zn.state.pointShadowMap.length>0&&Rt.setValue(z,"pointShadowMap",Zn.state.pointShadowMap,et)),W.isSkinnedMesh){Rt.setOptional(z,W,"bindMatrix"),Rt.setOptional(z,W,"bindMatrixInverse");let jt=W.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Rt.setValue(z,"boneTexture",jt.boneTexture,et))}W.isBatchedMesh&&(Rt.setOptional(z,W,"batchingTexture"),Rt.setValue(z,"batchingTexture",W._matricesTexture,et),Rt.setOptional(z,W,"batchingIdTexture"),Rt.setValue(z,"batchingIdTexture",W._indirectTexture,et),Rt.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(z,"batchingColorTexture",W._colorsTexture,et));let Ri=Y.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&te.update(W,Y,Bn),(Rs||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,Rt.setValue(z,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&H.environment!==null&&(In.envMapIntensity.value=H.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=G1()),Rs){if(Rt.setValue(z,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&wg(In,Ws),Me&&V.fog===!0&&fe.refreshFogUniforms(In,Me),fe.refreshMaterialUniforms(In,V,be,Xe,_.state.transmissionRenderTarget[A.id]),De.needsLights&&De.numLightProbeGrids>0){let jt=S,Tn=0;for(let Qi of _.state.lightProbeGridArray)Qi.texture!==null&&(jt.textures[Tn]=Qi.texture,jt.min[Tn]=Qi.boundingBox.min,jt.max[Tn]=Qi.boundingBox.max,jt.resolution[Tn]=Qi.resolution,Tn++);for(let Qi in jt)jt[Qi].length=Tn;In.probesSH.value=jt.textures,In.probesMin.value=jt.min,In.probesMax.value=jt.max,In.probesResolution.value=jt.resolution}vo.upload(z,Xd(De),In,et)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vo.upload(z,Xd(De),In,et),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Rt.setValue(z,"center",W.center),Rt.setValue(z,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(z,"normalMatrix",W.normalMatrix),Rt.setValue(z,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let jt=V.uniformsGroups;for(let Tn=0,Qi=jt.length;Tn<Qi;Tn++){let Yd=jt[Tn];He.update(Yd,Bn),He.bind(Yd,Bn)}}return Bn}function wg(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Ag(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,H,Y){let V=Ze.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ze.get(A.texture).__webglTexture=H,Ze.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let Y=Ze.get(A);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,Y=0){K=A,w=H,F=Y;let V=null,W=!1,Me=!1;if(A){let _e=Ze.get(A);if(_e.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(z.FRAMEBUFFER,_e.__webglFramebuffer),Q.copy(A.viewport),ae.copy(A.scissor),Ce=A.scissorTest,ye.viewport(Q),ye.scissor(ae),ye.setScissorTest(Ce),G=-1;return}else if(_e.__webglFramebuffer===void 0)et.setupRenderTarget(A);else if(_e.__hasExternalTextures)et.rebindTextures(A,Ze.get(A.texture).__webglTexture,Ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if(_e.__boundDepthTexture!==ot){if(ot!==null&&Ze.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Me=!0);let Ue=Ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ue[H])?V=Ue[H][Y]:V=Ue[H],W=!0):A.samples>0&&et.useMultisampledRTT(A)===!1?V=Ze.get(A).__webglMultisampledFramebuffer:Array.isArray(Ue)?V=Ue[Y]:V=Ue,Q.copy(A.viewport),ae.copy(A.scissor),Ce=A.scissorTest}else Q.copy(je).multiplyScalar(be).floor(),ae.copy(dt).multiplyScalar(be).floor(),Ce=vt;if(Y!==0&&(V=U),ye.bindFramebuffer(z.FRAMEBUFFER,V)&&ye.drawBuffers(A,V),ye.viewport(Q),ye.scissor(ae),ye.setScissorTest(Ce),W){let _e=Ze.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,_e.__webglTexture,Y)}else if(Me){let _e=H;for(let we=0;we<A.textures.length;we++){let Ue=Ze.get(A.textures[we]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+we,Ue.__webglTexture,Y,_e)}}else if(A!==null&&Y!==0){let _e=Ze.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,Y)}G=-1};function qd(A){let H=Ze.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Gt.textureFormatReadable(A.format),H.__typeReadable=Gt.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,Y,V,W,Me,Ie,_e=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we){ye.bindFramebuffer(z.FRAMEBUFFER,we);try{let Ue=A.textures[_e],ot=Ue.format,Et=Ue.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let Ne=qd(Ue);if(Ne.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-V&&Y>=0&&Y<=A.height-W&&z.readPixels(H,Y,V,W,he.convert(ot),he.convert(Et),Me)}finally{let Ue=K!==null?Ze.get(K).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,H,Y,V,W,Me,Ie,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we)if(H>=0&&H<=A.width-V&&Y>=0&&Y<=A.height-W){ye.bindFramebuffer(z.FRAMEBUFFER,we);let Ue=A.textures[_e],ot=Ue.format,Et=Ue.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let Ne=qd(Ue);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Tt),z.bufferData(z.PIXEL_PACK_BUFFER,Me.byteLength,z.STREAM_READ),z.readPixels(H,Y,V,W,he.convert(ot),he.convert(Et),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let dn=K!==null?Ze.get(K).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,dn);let qt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sm(z,qt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Tt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Tt),z.deleteSync(qt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(A.image.width*V),Me=Math.floor(A.image.height*V),Ie=H!==null?H.x:0,_e=H!==null?H.y:0;et.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Ie,_e,W,Me),ye.unbindTexture()},this.copyTextureToTexture=function(A,H,Y=null,V=null,W=0,Me=0){let Ie,_e,we,Ue,ot,Et,Ne,Tt,dn,qt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(Y!==null)Ie=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Ue=Y.min.x,ot=Y.min.y,Et=Y.isBox3?Y.min.z:0;else{let Rt=Math.pow(2,-W);Ie=Math.floor(qt.width*Rt),_e=Math.floor(qt.height*Rt),A.isDataArrayTexture?we=qt.depth:A.isData3DTexture?we=Math.floor(qt.depth*Rt):we=1,Ue=0,ot=0,Et=0}V!==null?(Ne=V.x,Tt=V.y,dn=V.z):(Ne=0,Tt=0,dn=0);let Vt=he.convert(H.format),On=he.convert(H.type),De;H.isData3DTexture?(et.setTexture3D(H,0),De=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(et.setTexture2DArray(H,0),De=z.TEXTURE_2D_ARRAY):(et.setTexture2D(H,0),De=z.TEXTURE_2D),ye.activeTexture(z.TEXTURE0),ye.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),ye.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ye.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);let Zn=ye.getParameter(z.UNPACK_ROW_LENGTH),Nt=ye.getParameter(z.UNPACK_IMAGE_HEIGHT),Xs=ye.getParameter(z.UNPACK_SKIP_PIXELS),Bn=ye.getParameter(z.UNPACK_SKIP_ROWS),ul=ye.getParameter(z.UNPACK_SKIP_IMAGES);ye.pixelStorei(z.UNPACK_ROW_LENGTH,qt.width),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,qt.height),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,Ue),ye.pixelStorei(z.UNPACK_SKIP_ROWS,ot),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,Et);let Rs=A.isDataArrayTexture||A.isData3DTexture,Ws=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Rt=Ze.get(A),In=Ze.get(H),Ri=Ze.get(Rt.__renderTarget),jt=Ze.get(In.__renderTarget);ye.bindFramebuffer(z.READ_FRAMEBUFFER,Ri.__webglFramebuffer),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Tn=0;Tn<we;Tn++)Rs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.get(A).__webglTexture,W,Et+Tn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.get(H).__webglTexture,Me,dn+Tn)),z.blitFramebuffer(Ue,ot,Ue+Ie,ot+_e,Ne,Tt,Ne+Ie,Tt+_e,z.DEPTH_BUFFER_BIT,z.NEAREST);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Ze.has(A)){let Rt=Ze.get(A),In=Ze.get(H);ye.bindFramebuffer(z.READ_FRAMEBUFFER,I),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let Ri=0;Ri<we;Ri++)Rs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.__webglTexture,W,Et+Ri):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Rt.__webglTexture,W),Ws?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,In.__webglTexture,Me,dn+Ri):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,In.__webglTexture,Me),W!==0?z.blitFramebuffer(Ue,ot,Ue+Ie,ot+_e,Ne,Tt,Ne+Ie,Tt+_e,z.COLOR_BUFFER_BIT,z.NEAREST):Ws?z.copyTexSubImage3D(De,Me,Ne,Tt,dn+Ri,Ue,ot,Ie,_e):z.copyTexSubImage2D(De,Me,Ne,Tt,Ue,ot,Ie,_e);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ws?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(De,Me,Ne,Tt,dn,Ie,_e,we,Vt,On,qt.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(De,Me,Ne,Tt,dn,Ie,_e,we,Vt,qt.data):z.texSubImage3D(De,Me,Ne,Tt,dn,Ie,_e,we,Vt,On,qt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Me,Ne,Tt,Ie,_e,Vt,On,qt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Me,Ne,Tt,qt.width,qt.height,Vt,qt.data):z.texSubImage2D(z.TEXTURE_2D,Me,Ne,Tt,Ie,_e,Vt,On,qt);ye.pixelStorei(z.UNPACK_ROW_LENGTH,Zn),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Nt),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,Xs),ye.pixelStorei(z.UNPACK_SKIP_ROWS,Bn),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,ul),Me===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&z.generateMipmap(De),ye.unbindTexture()},this.initRenderTarget=function(A){Ze.get(A).__webglFramebuffer===void 0&&et.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?et.setTextureCube(A,0):A.isData3DTexture?et.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?et.setTexture2DArray(A,0):et.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){w=0,F=0,K=null,ye.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};function bo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new gt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=u0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=u0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function u0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Nf(i,e){if(e===nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===_o||e===Ya){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===_o)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var f0=new Fe,d0=new Ht,p0=new vn,m0=new D,g0=new D;function it(i,e,t=0,n=0,s=0,r=0,o=0,a=0,l=1,c=1,h=1){let u=i.index?i.toNonIndexed():i.clone();p0.set(r,o,a),d0.setFromEuler(p0),g0.set(t,n,s),m0.set(l,c,h),f0.compose(g0,d0,m0),u.applyMatrix4(f0);let f=new re(e),d=u.attributes.position.count,p=new Float32Array(d*3);for(let x=0;x<d;x++)p[x*3]=f.r,p[x*3+1]=f.g,p[x*3+2]=f.b;return u.setAttribute("color",new wt(p,3)),u.attributes.uv||u.setAttribute("uv",new wt(new Float32Array(d*2),2)),u}function ui(i){return bo(i,!1)}var yi=new Ge(1,1,1),cn=(i,e,t,n=7)=>new $e(i,e,t,n),Ss=(i,e=0)=>new wi(i,e),Df=(i,e,t=6)=>new ci(i,e,t),x0={tree:()=>ui([it(cn(.16,.22,2.6),"#6b4a2e",0,1.3,0),it(Ss(1.6,1),"#4f8f3a",0,3.4,0,0,0,0,1,.9,1),it(Ss(1.1,1),"#5fa244",.6,4.1,.3),it(Ss(1,1),"#467f33",-.7,3.7,-.4)]),palm:()=>{let i=[it(cn(.16,.24,3.2),"#9c7a52",0,1.6,0,0,0,.05),it(cn(.12,.16,3.2),"#a78457",.16,4.7,0,0,0,.12),it(Ss(.35,0),"#7a5a33",.36,6.3,0)];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;i.push(it(Df(.35,3.2,4),e%2?"#3f8f3a":"#4ea545",.36+Math.cos(t)*1.4,6,Math.sin(t)*1.4,Math.sin(t)*1.25,0,-Math.cos(t)*1.25,1,1,.25))}return ui(i)},car:()=>ui([it(yi,"#ffffff",0,.62,0,0,0,0,1.8,.7,4.3),it(yi,"#ffffff",0,1.18,-.15,0,0,0,1.6,.55,2.2),it(yi,"#26313d",0,1.2,-.15,0,0,0,1.64,.4,2),it(cn(.34,.34,.25,6),"#151515",.85,.34,1.35,0,0,Math.PI/2),it(cn(.34,.34,.25,6),"#151515",-.85,.34,1.35,0,0,Math.PI/2),it(cn(.34,.34,.25,6),"#151515",.85,.34,-1.35,0,0,Math.PI/2),it(cn(.34,.34,.25,6),"#151515",-.85,.34,-1.35,0,0,Math.PI/2)]),lamp:()=>ui([it(cn(.07,.1,6,6),"#3b4148",0,3,0),it(yi,"#3b4148",.6,6,0,0,0,0,1.3,.1,.12),it(yi,"#fff4c8",1.15,5.9,0,0,0,0,.45,.14,.3)]),waterTower:()=>{let i=[it(cn(1.6,1.6,3.2,10),"#7a5638",0,4.2,0),it(Df(1.75,1.3,10),"#4a3a2c",0,6.45,0)];for(let[e,t]of[[1,1],[-1,1],[1,-1],[-1,-1]])i.push(it(cn(.07,.07,2.6,4),"#3a2f28",e*1.1,1.3,t*1.1));return ui(i)},sage:()=>ui([it(Ss(.6,0),"#8a9a6a",0,.35,0,0,0,0,1,.6,1),it(Ss(.45,0),"#77885a",.4,.3,.2)]),joshua:()=>{let i=[it(cn(.18,.26,3,5),"#7b6a4f",0,1.5,0)];for(let e=0;e<4;e++){let t=e*1.7,n=Math.cos(t)*.7,s=Math.sin(t)*.7;i.push(it(cn(.11,.14,1.6,5),"#7b6a4f",n*.6,3.2,s*.6,s*.8,0,-n*.8)),i.push(it(Ss(.4,0),"#5a7a3e",n*1.2,4,s*1.2,0,0,0,.8,1.3,.8))}return ui(i)},rock:()=>ui([it(Ss(1,0),"#a6876a",0,.4,0,0,0,0,1.3,.7,1),it(Ss(.6,0),"#957659",.8,.25,.4)]),cactus:()=>ui([it(cn(.25,.3,3,7),"#4c8a4a",0,1.5,0),it(cn(.15,.15,1.1,6),"#4c8a4a",.5,1.7,0,0,0,Math.PI/2),it(cn(.15,.15,1,6),"#4c8a4a",.95,2.2,0)]),bench:()=>ui([it(yi,"#7a5a3a",0,.45,0,0,0,0,1.8,.08,.5),it(yi,"#7a5a3a",0,.75,-.23,0,0,0,1.8,.4,.06),it(yi,"#333",.8,.22,0,0,0,0,.08,.45,.45),it(yi,"#333",-.8,.22,0,0,0,0,.08,.45,.45)]),umbrella:()=>ui([it(cn(.04,.04,2.3,5),"#ddd",0,1.15,0),it(Df(1.4,.6,8),"#ffffff",0,2.35,0),it(cn(.5,.5,.05,8),"#eee",0,.75,0),it(cn(.05,.05,.75,5),"#ccc",0,.37,0)]),flood:()=>ui([it(cn(.12,.16,9,6),"#555b63",0,4.5,0),it(yi,"#3a3f45",0,9,0,0,0,0,1.6,.6,.4),it(yi,"#fffbe8",0,9,.21,0,0,0,1.4,.45,.02)]),ac:()=>ui([it(yi,"#b8bcc0",0,.7,0,0,0,0,2.4,1.4,1.8),it(cn(.6,.6,.1,10),"#555",0,1.42,.2)]),flag:()=>ui([it(cn(.04,.05,7,5),"#ccc",0,3.5,0),it(yi,"#ffffff",.62,6.4,0,0,0,0,1.2,.8,.03)])};var Uf={tile:{asphalt:5,paving:6,grass:5,plain:7,stone:4.8},bump:{asphalt:.55,paving:.6,grass:.9,plain:.25,stone:.5},tint:{asphalt:.9,paving:.75,grass:1,plain:.55,stone:.7},rough:{asphalt:.62,paving:.72,grass:.95,plain:.8,stone:.85},damp:.82,dampSize:26,dampCover:.52,dampShine:2.6,stoneColors:[],glassMetal:{masonry:.35,glass:.62},glassRough:.14,paneTilt:.02,litChance:{masonry:.36,glass:.3},aniso:1,bakePx:1536,aoRadius:3.2,aoGround:.62,aoWall:.5,aoWallHeight:9,poolColor:"#ffb464",poolRadius:8.5,pool:1.5,poolWallHeight:5,lampReach:1.15,fill:"#8a86c8",fillAmt:.14,env:.9,envAt:[0,14,0],envSize:256,heroEnv:.55,cloud:{cover:.56,soft:.2,scale:.5,drift:[.004,.0016],lit:"#ffb27a",shade:"#5a4a86",alpha:.85,low:.02},glow:{windows:1,lamps:4.5,tight:.44,wide:.7,vignette:.22,fade:420,shrink:4,cone:1.1,coneWidth:2.6},haze:{color:"#c79a9c",amt:.3,height:22,near:60,far:520},grade:{saturation:1.08,contrast:.22,shadow:"#3a3aa0",shadowAmt:.035,light:"#ffb070",lightAmt:.045},water:{deep:"#102c44",shallow:"#235d6b",rough:.07,env:1.05,ripple:.17,rippleScale:.11,foam:.5,foamWidth:1.6,step:5,reach:260,calm:9,waves:[[250,34,.34,5.2],[285,19,.2,3.9],[215,11,.1,3]],river:.16}},y0=(i,e)=>{let t={...i};for(let n in e)t[n]=e[n]&&typeof e[n]=="object"&&!Array.isArray(e[n])&&i[n]?y0(i[n],e[n]):e[n];return t},hn={asphalt:0,paving:1,grass:2,plain:3,stone:4},Eo=Object.keys(hn);function To(i){let e=i;return()=>(e=e*16807%2147483647)/2147483647}function wo(i,e,t,n){let s=new Float32Array(i*i),r=1,o=0;for(let a=0,l=e;a<t&&l<=i/2;a++,l*=2){let c=To(n+a*101+1),h=new Float32Array(l*l);for(let p=0;p<h.length;p++)h[p]=c();let u=new Int32Array(i),f=new Int32Array(i),d=new Float32Array(i);for(let p=0;p<i;p++){let x=p/i*l,m=Math.floor(x),g=x-m;u[p]=m,f[p]=(m+1)%l,d[p]=g*g*(3-2*g)}for(let p=0;p<i;p++){let x=u[p]*l,m=f[p]*l,g=d[p];for(let y=0;y<i;y++){let M=d[y],S=h[x+u[y]]*(1-M)+h[x+f[y]]*M,E=h[m+u[y]]*(1-M)+h[m+f[y]]*M;s[p*i+y]+=r*(S*(1-g)+E*g)}}o+=r,r*=.55}for(let a=0;a<s.length;a++)s[a]/=o;return s}function V1(i){let t=Eo.length,n=new Uint8Array(512*512*4*t),s=wo(512,64,3,11),r=wo(512,8,5,23),o=wo(512,3,4,37),a=new Float32Array(512*512),l=new Float32Array(512*512),c=new Float32Array(512*512),h=(f,d)=>{let p=f*512*512*4;for(let x=0;x<512;x++)for(let m=0;m<512;m++){let g=x*512+m,y=a[x*512+(m+1&511)]-a[x*512+(m-1&511)],M=a[(x+1&511)*512+m]-a[(x-1&511)*512+m];n[p++]=Math.max(0,Math.min(255,l[g]*255)),n[p++]=Math.max(0,Math.min(255,127.5-y*d*127)),n[p++]=Math.max(0,Math.min(255,127.5-M*d*127)),n[p++]=Math.max(0,Math.min(255,c[g]*255))}};{let f=To(5),d=new Float32Array(512*512);for(let x=0;x<d.length;x++)d[x]=f();let p=new Float32Array(512*512);for(let x=0;x<2;x++){let m=f()*512,g=f()*512,y=f()*6.28;for(let M=0;M<520;M++){y+=(f()-.5)*.5,m+=Math.cos(y),g+=Math.sin(y);let S=(m|0)+512&511,E=(g|0)+512&511;p[E*512+S]=1,p[E*512+(S+1&511)]=1}}for(let x=0;x<a.length;x++){let m=d[x]*.45+s[x]*.55;a[x]=m*.8-p[x]*.3,l[x]=.26+m*.38+(r[x]-.5)*.36-p[x]*.1,c[x]=.55+m*.45}h(hn.asphalt,.8)}{let p=To(9),x=Array.from({length:16},()=>p());for(let m=0;m<512;m++)for(let g=0;g<512;g++){let y=m*512+g,M=Math.floor(g/128),S=Math.floor(m/128),E=Math.min(g%128,127-g%128,m%128,127-m%128),_=Math.min(1,E/2.6);a[y]=_*.9+s[y]*.25,l[y]=(.4+x[S*4+M]*.16+(r[y]-.5)*.26+(s[y]-.5)*.12)*(.5+.5*_),c[y]=.7+s[y]*.3}h(hn.paving,.7)}{let f=To(17);for(let d=0;d<a.length;d++)a[d]=r[d]*.3,l[d]=.2+r[d]*.22,c[d]=1;for(let d=0;d<15e3;d++){let p=f()*512,x=f()*512,m=f()*6.28,g=6+f()*11,y=.25+f()*.5,M=Math.cos(m),S=Math.sin(m);for(let E=0;E<g;E++){let _=((x+S*E|0)+512&511)*512+((p+M*E|0)+512&511),v=E/g;a[_]=.35+v*.6,l[_]=y*(.6+.5*v)+.1}}for(let d=0;d<a.length;d++)l[d]*=.8+o[d]*.4;h(hn.grass,.55)}for(let f=0;f<a.length;f++)a[f]=s[f]*.5+r[f]*.5,l[f]=.5+(r[f]-.5)*.4+(o[f]-.5)*.35+(s[f]-.5)*.1,c[f]=.75+r[f]*.25;h(hn.plain,.6);{let d=85.33333333333333,p=512/4,x=To(29),m=Array.from({length:64},()=>x());for(let g=0;g<512;g++)for(let y=0;y<512;y++){let M=g*512+y,S=Math.min(5,Math.floor(g/d)),E=(y+S%2*p/2)%512,_=Math.floor(E/p),v=Math.min(g-S*d,(S+1)*d-g),b=Math.min(E%p,p-1-E%p,v),P=Math.min(1,b/3);a[M]=P+s[M]*.2,l[M]=(.42+m[S*8+_]*.14+(r[M]-.5)*.24)*(.62+.38*P),c[M]=.8+s[M]*.2}h(hn.stone,.7)}let u=new ir(n,512,512,t);return u.format=ni,u.type=Xn,u.wrapS=u.wrapT=oi,u.minFilter=ti,u.magFilter=Yt,u.generateMipmaps=!0,u.anisotropy=i,u.needsUpdate=!0,u}function X1(){let e=wo(256,4,6,3),t=wo(256,16,4,51),n=wo(256,6,5,77),s=new Uint8Array(256*256*4),r=a=>Math.max(0,Math.min(255,a*255));for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=a*256+l,h=n[a*256+(l+1&255)]-n[a*256+(l+256-1&255)],u=n[(a+1&255)*256+l]-n[(a+256-1&255)*256+l];s[c*4]=r(e[c]),s[c*4+1]=r(t[c]),s[c*4+2]=r(.5+h*5),s[c*4+3]=r(.5+u*5)}let o=new hs(s,256,256,ni);return o.wrapS=o.wrapT=oi,o.minFilter=ti,o.magFilter=Yt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function W1(i,e){let s=To(i==="glass"?71:31),r=f=>{let d=document.createElement("canvas");d.width=d.height=1024;let p=d.getContext("2d");return{c:d,g:p,tex:()=>{let x=new ds(d);return x.wrapS=x.wrapT=oi,x.anisotropy=e,f&&(x.colorSpace=Zt),x}}},o=r(!0),a=r(!1),l=o.g,c=a.g;c.fillStyle="#000",c.fillRect(0,0,1024,1024),l.fillStyle="#f2f0ee",l.fillRect(0,0,1024,1024);let h=(f,d,p,x)=>{let m=c.createLinearGradient(0,d,0,d+x);if(m.addColorStop(0,"rgb(255,255,0)"),m.addColorStop(.55,"rgb(190,255,0)"),m.addColorStop(1,"rgb(105,255,0)"),c.fillStyle=m,c.fillRect(f,d,p,x),c.globalCompositeOperation="multiply",s()<.55){let g=x*(.15+s()*.35);c.fillStyle="rgb(150,255,255)",c.fillRect(f,d,p,g)}for(let g=0;g<2;g++)if(s()<.7){let y=p*(.12+s()*.22),M=x*(.15+s()*.3);c.fillStyle="rgb(95,255,255)",c.fillRect(f+s()*(p-y),d+x-M,y,M)}c.globalCompositeOperation="source-over"};if(i==="glass")for(let f=0;f<16;f++){let d=f%4*256,p=Math.floor(f/4)*256,x=58+s()*16;l.fillStyle="#c9ccd2",l.fillRect(d,p,256,256),l.fillStyle="#8e939c",l.fillRect(d,p+256-36,256,36),l.fillStyle="rgba(0,0,0,.28)",l.fillRect(d,p+256-40,256,5);for(let m=0;m<2;m++){let g=d+7+m*128,y=256/2-13,M=p+8,S=204,E=l.createLinearGradient(g,M,g+y,M+S);E.addColorStop(0,`rgb(${x+26},${x+40},${x+56})`),E.addColorStop(1,`rgb(${x-14},${x},${x+16})`),l.fillStyle=E,l.fillRect(g,M,y,S),h(g,M,y,S)}}else{for(let x=0;x<64;x++)for(let m=-1;m<16;m++){let g=222+s()*32|0;l.fillStyle=`rgb(${g},${g-3},${g-6})`,l.fillRect(m*64+x%2*64/2+1,x*16+1,62,14)}l.globalCompositeOperation="multiply",l.fillStyle="#e4e0dc",l.fillRect(0,0,1024,1024),l.globalCompositeOperation="source-over";for(let x=0;x<16;x++){let m=x%4*256,g=Math.floor(x/4)*256,y=m+64,M=g+54,S=128,E=154,_=40+s()*20;l.fillStyle="#fbf8f2",l.fillRect(y-14,M-22,S+28,20),l.fillStyle="rgba(0,0,0,.30)",l.fillRect(y-10,M-3,S+20,6),l.fillStyle="#d5d0c8",l.fillRect(y-6,M,S+12,E);let v=l.createLinearGradient(y,M,y+S,M+E);v.addColorStop(0,`rgb(${_+22},${_+32},${_+48})`),v.addColorStop(1,`rgb(${_-12},${_-4},${_+10})`),l.fillStyle=v,l.fillRect(y+3,M+4,S-6,E-8),h(y+3,M+4,S-6,E-8);for(let[P,C,L,R]of[[y+S/2-3,M,6,E],[y,M+E*.46,S,6]])l.fillStyle="#cfcac2",l.fillRect(P,C,L,R),c.fillStyle="#000",c.fillRect(P,C,L,R);l.fillStyle="rgba(0,0,0,.35)",l.fillRect(y+3,M+4,S-6,9),l.fillStyle="#fffcf6",l.fillRect(y-16,M+E,S+32,13),l.fillStyle="rgba(0,0,0,.32)",l.fillRect(y-14,M+E+13,S+28,8);let b=l.createLinearGradient(0,M+E+20,0,g+256+10);b.addColorStop(0,"rgba(0,0,0,.12)"),b.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=b,l.fillRect(y-8,M+E+20,S+16,30)}}l.fillStyle="#ffffff",l.fillRect(0,1e3,24,24),c.fillStyle="#000",c.fillRect(0,1e3,24,24);let u=a.tex();return u.anisotropy=1,{map:o.tex(),data:u}}var q1=`varying vec3 vWP; varying vec3 vWN;
`,Y1=`
 vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = mat3(modelMatrix) * objectNormal;
`,K1=`
varying vec3 vWP; varying vec3 vWN;
uniform sampler2D uBake; uniform vec4 uBakeRect; uniform vec3 uPoolCol; uniform vec4 uAO; uniform float uPoolWall;
uniform highp sampler2DArray uSurf; uniform sampler2D uNoise; uniform samplerCube uEnv; uniform vec2 uEnvK; uniform vec3 uFill; uniform vec4 uHaze; uniform vec3 uHazeCol;
// The city's own picture, mirrored. n: view-space normal, v: toward the eye, rough 0..1, f0: reflectance head on.
// Only called where a surface is glossy; uEnvK = (strength, sharpest-to-blurriest mip range).
vec3 lookMirror(vec3 n, vec3 v, float rough, vec3 f0){
  vec3 d = (vec4(reflect(-v, n), 0.0) * viewMatrix).xyz; float f = 1.0 - clamp(dot(n, v), 0.0, 1.0), f2 = f * f;
  vec3 fr = f0 + (max(vec3(1.0 - rough), f0) - f0) * f2 * f2 * f;
  return textureLod(uEnv, d, uEnvK.y * rough * (2.0 - rough)).rgb * fr * uEnvK.x;
}
// x: open sky 0..1, y: lamp light
vec2 lookBake(vec2 p){ vec2 u = (p - uBakeRect.xy) * uBakeRect.zw; vec2 b = texture2D(uBake, u).rg; vec2 q = step(vec2(0.0), u) * step(u, vec2(1.0)); return mix(vec2(1.0, 0.0), b, q.x * q.y); }
`,_0="reflectedLight.indirectDiffuse = (reflectedLight.indirectDiffuse + diffuseColor.rgb * uFill) * lookAO; reflectedLight.directDiffuse *= mix(1.0, lookAO, 0.5);",Dn=(i,e,t,n="after")=>{i.fragmentShader=i.fragmentShader.replace(`#include <${e}>`,n==="replace"?t:`#include <${e}>
${t}`)},Ff=`
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec4 litWindow(vec2 uv, vec3 seed, float chance){
  vec2 cell = floor(uv * 4.0), fwc = fwidth(uv * 4.0), sd = vec2(seed.x + seed.z, seed.y);
  float far = smoothstep(0.35, 1.1, max(fwc.x, fwc.y)), r1 = h21(cell + sd), r2 = h21(cell.yx + sd * 1.7 + 11.0);
  return vec4(mix(step(r1, chance) * mix(0.45, 1.15, r2), chance * 0.8, far), r1, r2, far);   // too small to see: use the average
}
vec3 windowTint(float r2){ return mix(vec3(1.0, 0.86, 0.7), vec3(0.92, 1.0, 1.12), r2 * r2); }
`,Z1=`
 { float hz = smoothstep(uHaze.y, uHaze.z, length(vWP - cameraPosition)) * exp(-max(vWP.y, 0.0) / uHaze.x) * uHaze.w; gl_FragColor.rgb = mix(gl_FragColor.rgb, uHazeCol, hz); }`,_h=class{constructor(e){this.cfg=y0(Uf,e);let t=this.cfg,n=s=>Eo.map(r=>s[r]);this.sig=JSON.stringify(t),this.surf=V1(t.aniso),this.noise=X1(),this.owned=[this.surf,this.noise],this.U={uEnv:{value:null},uEnvK:{value:new oe(0,0)},uFill:{value:new re(t.fill).multiplyScalar(t.fillAmt)},uHaze:{value:new St(t.haze.height,t.haze.near,t.haze.far,t.haze.amt)},uHazeCol:{value:new re(t.haze.color)},uTime:{value:0},uSurf:{value:this.surf},uNoise:{value:this.noise},uBake:{value:null},uBakeRect:{value:new St(0,0,1,1)},uPoolCol:{value:new re(t.poolColor).multiplyScalar(t.pool)},uPoolWall:{value:t.poolWallHeight},uAO:{value:new St(t.aoGround,t.aoWall,t.aoWallHeight,0)},uTile:{value:n(t.tile).map(s=>1/s)},uBump:{value:n(t.bump)},uTint:{value:n(t.tint)},uRough:{value:n(t.rough)},uDamp:{value:new St(t.damp,1/t.dampSize,.72-t.dampCover*.5,t.dampShine)}}}tick(e){this.U.uTime.value=e}_patch(e,t,n,s={}){return e.onBeforeCompile=r=>{Object.assign(r.uniforms,this.U,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+q1).replace("#include <project_vertex>","#include <project_vertex>"+Y1),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+K1),n(r),Dn(r,"fog_fragment",Z1)},e.userData.lookUniforms=s,e.customProgramCacheKey=()=>"look-"+t+this.sig,e.userData.look=!0,e}groundMaterial(){let e=new Bt({vertexColors:!0});return this._patch(e,"ground",t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aKind; flat varying int vKind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vKind = int(aKind + 0.5);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
flat varying int vKind; uniform float uTile[${Eo.length}]; uniform float uBump[${Eo.length}]; uniform float uTint[${Eo.length}]; uniform float uRough[${Eo.length}]; uniform vec4 uDamp;`),Dn(t,"color_fragment",`
        vec4 sf = texture(uSurf, vec3(vWP.xz * uTile[vKind], float(vKind)));
        vec2 nz = texture2D(uNoise, vWP.xz * uDamp.y * 0.25).rg;                       // slow variation hides the repeat
        diffuseColor.rgb *= 1.0 + (sf.r * 2.0 - 1.0) * uTint[vKind] + (nz.r - 0.5) * 0.5;
        vec2 bk = lookBake(vWP.xz); float lookAO = mix(1.0 - uAO.x, 1.0, bk.x);`),Dn(t,"specularmap_fragment",`
        float wet = vKind == 0 ? smoothstep(uDamp.z - 0.06, uDamp.z + 0.06, nz.r * 0.8 + nz.g * 0.2) * uDamp.x : 0.0;
        float roughnessFactor = uRough[vKind] * mix(0.8, 1.15, sf.a) * (1.0 - wet);
        diffuseColor.rgb *= 1.0 - wet * 0.45;`),Dn(t,"normal_fragment_maps",`
        vec2 bp = (sf.gb * 2.0 - 1.0) * uBump[vKind] * (1.0 - wet * 0.8);
        normal = normalize((viewMatrix * vec4(normalize(vec3(bp.x, 1.0, bp.y)), 0.0)).xyz);`),Dn(t,"emissivemap_fragment",`totalEmissiveRadiance += diffuseColor.rgb * uPoolCol * bk.y;
        if (wet > 0.02) totalEmissiveRadiance += lookMirror(normal, normalize(vViewPosition), roughnessFactor, vec3(0.04)) * lookAO * wet * uDamp.w;`),Dn(t,"aomap_fragment",_0)})}facadeMaterial(e,t,n){let s=this.cfg,r=W1(e,s.aniso);this.owned.push(r.map,r.data);let o=new Bt({vertexColors:!0,map:r.map});return o.userData.wall=!0,this._patch(o,"facade-"+e,a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
flat varying vec3 vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vSeed = color * 91.7 + normal.xyz * vec3(3.1, 5.3, 7.7);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        flat varying vec3 vSeed; uniform sampler2D uWin; uniform vec3 uWinCol; uniform vec4 uGlass; uniform vec2 uLit; ${Ff}`),Dn(a,"color_fragment",`
        vec3 wn = normalize(vWN); float up = step(0.5, abs(wn.y));
        vec4 wd = texture2D(uWin, vMapUv);
        vec4 lw = litWindow(vMapUv, vSeed, uLit.x); float on = lw.x, r1 = lw.y, r2 = lw.z, far = lw.w;
        if (up > 0.5) diffuseColor.rgb *= 1.0 + (texture(uSurf, vec3(vWP.xz * 0.21, 0.0)).r * 2.0 - 1.0) * 0.8;   // wear on roofs
        vec2 bk = vec2(1.0, 0.0); float lookAO = 1.0;
        if (up < 0.5 && vWP.y < uAO.z) {                                                 // only the street level is near enough to anything to be shaded by it
          bk = lookBake(vWP.xz + wn.xz * 2.2); float lift = smoothstep(0.0, uAO.z, vWP.y);
          lookAO = mix(1.0 - uAO.y, 1.0, max(lift, bk.x * 0.5 + 0.5 * lift));
        }`),Dn(a,"specularmap_fragment","float shine = uGlass.x * wd.g; vec3 f0 = mix(vec3(0.04), diffuseColor.rgb, uGlass.x); diffuseColor.rgb *= 1.0 - shine;"),Dn(a,"normal_fragment_maps",`
        if (far < 1.0 && wd.g > 0.05) normal = normalize(normal + (viewMatrix * vec4((vec3(r1, r2, fract(r1 * 7.0 + r2 * 3.0)) - 0.5) * uGlass.w * (1.0 - far), 0.0)).xyz);`),Dn(a,"emissivemap_fragment",`
        totalEmissiveRadiance += uWinCol * windowTint(r2) * wd.r * on;
        totalEmissiveRadiance += diffuseColor.rgb * uPoolCol * bk.y * (1.0 - smoothstep(0.0, uPoolWall, vWP.y)) * (1.0 - up);
        if (wd.g > 0.05) totalEmissiveRadiance += lookMirror(normal, normalize(vViewPosition), uGlass.y, f0) * lookAO * wd.g;`),Dn(a,"aomap_fragment",_0)},{uWin:{value:r.data},uWinCol:{value:new re(t||"#ffffff").multiplyScalar(n)},uGlass:{value:new St(s.glassMetal[e],s.glassRough,0,s.paneTilt*2)},uLit:{value:new oe(n?s.litChance[e]:0,0)}})}dress(e,t=!1){if(e.userData.look)return e;let n=t?"stone":"plain",s=this.cfg;return this._patch(e,"plain-"+n,r=>{Dn(r,"color_fragment",`
        vec3 wn = normalize(vWN), an = abs(wn);
        vec2 pq = an.y > 0.6 ? vWP.xz : an.x > an.z ? vWP.zy : vWP.xy;
        vec4 sf = texture(uSurf, vec3(pq * ${(1/s.tile[n]).toFixed(4)}, ${hn[n]}.0));
        diffuseColor.rgb *= 1.0 + (sf.r * 2.0 - 1.0) * ${s.tint[n].toFixed(3)};
        vec2 bk = lookBake(vWP.xz + wn.xz * 1.5); float lift = smoothstep(0.0, uAO.z, vWP.y);
        float lookAO = mix(1.0 - uAO.y * 0.8, 1.0, max(lift, bk.x * 0.6));`),Dn(r,"emissivemap_fragment","totalEmissiveRadiance += diffuseColor.rgb * uPoolCol * bk.y * (1.0 - smoothstep(0.0, uPoolWall, vWP.y));"),Dn(r,"aomap_fragment","reflectedLight.indirectDiffuse *= lookAO;")})}isStone(e){let t=e.getHexString();return this.cfg.stoneColors.some(n=>new re(n).getHexString()===t)}bake(e){let t=this.cfg,[n,s,r,o]=e.bounds,a=20,l=r-n+a*2,c=o-s+a*2,h=t.bakePx/Math.max(l,c),u=Math.ceil(l*h),f=Math.ceil(c*h),d=n-a,p=s-a,x=new Float32Array(u*f),m=new Float32Array(u*f),g=new Float32Array(u*f);for(let _ of e.boxes){let v=_.y0>1.5;if(_.y1-_.y0<.7||_.y0>14||!v&&_.y1<2||(_.x1-_.x0)*(_.z1-_.z0)<1.5)continue;let b=v?.6:1,P=Math.max(0,Math.round((_.x0-d)*h)),C=Math.min(u,Math.round((_.x1-d)*h)),L=Math.max(0,Math.round((_.z0-p)*h)),R=Math.min(f,Math.round((_.z1-p)*h));for(let U=L;U<R;U++)for(let I=P;I<C;I++){let O=U*u+I;x[O]<b&&(x[O]=b)}}let y=Math.max(1,Math.round(t.aoRadius*h)),M=2*y+1;for(let _=0;_<3;_++){for(let v=0;v<f;v++){let b=0,P=v*u;for(let C=-y;C<=y;C++)b+=x[P+Math.max(0,Math.min(u-1,C))];for(let C=0;C<u;C++)m[P+C]=b/M,b+=x[P+Math.min(u-1,C+y+1)]-x[P+Math.max(0,C-y)]}for(let v=0;v<u;v++){let b=0;for(let P=-y;P<=y;P++)b+=m[Math.max(0,Math.min(f-1,P))*u+v];for(let P=0;P<f;P++)x[P*u+v]=b/M,b+=m[Math.min(f-1,P+y+1)*u+v]-m[Math.max(0,P-y)*u+v]}}for(let _ of e.cfg.night?e.props.lamp||[]:[]){let v=(_.x+Math.cos(_.rot)*t.lampReach-d)*h,b=(_.z-Math.sin(_.rot)*t.lampReach-p)*h,P=t.poolRadius*h;for(let C=Math.max(0,Math.floor(b-P));C<Math.min(f,b+P);C++)for(let L=Math.max(0,Math.floor(v-P));L<Math.min(u,v+P);L++){let R=1-Math.hypot(L+.5-v,C+.5-b)/P;R>0&&(g[C*u+L]=Math.min(1,g[C*u+L]+R*R*(3-2*R)))}}let S=new Uint8Array(u*f*2);for(let _=0;_<x.length;_++)S[_*2]=255*(1-Math.min(1,x[_]*1.7)),S[_*2+1]=255*g[_];let E=new hs(S,u,f,Wi);E.unpackAlignment=1,E.minFilter=E.magFilter=Yt,E.needsUpdate=!0,this.owned.push(E),this.U.uBake.value=E,this.U.uBakeRect.value.set(d,p,h/u,h/f)}waterMaterial(){let e=this.cfg.water,t=new Bt({color:"#ffffff"}),n=e.waves.map(([s,r,o,a])=>{let l=s*Math.PI/180,c=Math.PI*2/r;return{d:`vec2(${(Math.cos(l)*c).toFixed(5)}, ${(Math.sin(l)*c).toFixed(5)})`,h:(o/2).toFixed(4),w:(c*a).toFixed(4)}});return this._patch(t,"water",s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWater; varying vec3 vWater; varying vec2 vSlope; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vec2 sl = vec2(0.0); float hh = 0.0, ph; vec2 wd2;
          ${n.map(r=>`wd2 = ${r.d}; ph = dot(wd2, position.xz) + uTime * ${r.w}; hh += ${r.h} * (1.0 + sin(ph)); sl += wd2 * ${r.h} * cos(ph);`).join(`
          `)}
          transformed.y += hh * aWater.x; vSlope = sl * aWater.x; vWater = vec3(aWater, hh);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWater; varying vec2 vSlope; uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec4 uRip;`),Dn(s,"color_fragment",`
        vec2 p = vWP.xz * uRip.y; float dist = length(vViewPosition);
        vec2 r1 = texture2D(uNoise, p + uTime * vec2(0.018, 0.011)).ba, r2 = texture2D(uNoise, p.yx * 0.37 - uTime * vec2(0.008, 0.011)).ba;
        vec2 rip = (r1 - 0.5) * 1.35 * mix(1.0, 0.35, smoothstep(20.0, 260.0, dist)) + (r2 - 0.5) * 1.1;
        diffuseColor.rgb = mix(uShallow, uDeep, smoothstep(0.0, 26.0, vWater.y));
        diffuseColor.rgb *= 0.85 + 0.35 * vWater.z * vWater.x;
        float fn = texture2D(uNoise, vWP.xz * 0.13 + uTime * 0.01).g, lap = vWater.y - 0.35 - 0.45 * sin(uTime * 0.9 + vWP.x * 0.12 + vWP.z * 0.1) - fn * uRip.w;
        float foam = (1.0 - smoothstep(0.0, 0.5, abs(lap))) * smoothstep(0.38, 0.6, fn) * uRip.z;
        foam += smoothstep(1.02, 1.3, vWater.z * vWater.x * 2.2 + fn * 0.35) * smoothstep(0.5, 0.7, fn) * uRip.z * 0.6;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9), clamp(foam, 0.0, 1.0));`),Dn(s,"normal_fragment_maps","normal = normalize((viewMatrix * vec4(normalize(vec3(-vSlope.x - rip.x * uRip.x, 1.0, -vSlope.y - rip.y * uRip.x)), 0.0)).xyz);"),Dn(s,"emissivemap_fragment",`foam = clamp(foam, 0.0, 1.0); totalEmissiveRadiance += lookMirror(normal, normalize(vViewPosition), ${e.rough.toFixed(3)} + 0.1 * smoothstep(60.0, 500.0, dist), vec3(0.04)) * (1.0 - foam) * ${(e.env/this.cfg.env).toFixed(3)};`)},{uDeep:{value:new re(e.deep)},uShallow:{value:new re(e.shallow)},uRip:{value:new St(e.ripple*4,e.rippleScale,e.foam,e.foamWidth)}}),t}waterGeometries(e,t,n){let s=this.cfg.water,[r,o,a,l]=t,[c,h,u,f]=e.bounds,d=Math.min(a-r,l-o)>400,p=(_,v,b,P)=>{let C=Math.max(_,b),L=Math.min(v,P),R=[],U=s.step;for(let O=C,w=s.step*4;O>_+1;O-=w,w*=1.9)R.unshift(Math.max(_,O-w)<_+w*.3?_:O-w);let I=Math.max(1,Math.round((L-C)/U));for(let O=0;O<=I;O++)R.push(C+(L-C)*O/I);for(let O=L,w=s.step*4;O<v-1;w*=1.9)O=O+w>v-w*.3?v:O+w,R.push(O);return[...new Set(R)].filter(O=>O>=_&&O<=v).sort((O,w)=>O-w)},x=p(r,a,c-40,d?r+s.reach*.45:u),m=p(o,l,h-40,f+40),g=(_,v)=>e.water.some(b=>b!==t&&_>=b[0]-1&&_<=b[2]+1&&v>=b[1]-1&&v<=b[3]+1),y=(_,v)=>{let b=1e3;g(r-.5,v)||(b=Math.min(b,_-r)),g(a+.5,v)||(b=Math.min(b,a-_)),g(_,o-.5)||(b=Math.min(b,v-o)),g(_,l+.5)||(b=Math.min(b,l-v));for(let P of e.bridges)b=Math.min(b,Math.hypot(Math.max(P[0]-_,0,_-P[2]),Math.max(P[1]-v,0,v-P[3])));return b},M=[],S=new Map;for(let _=0;_<x.length-1;_++)for(let v=0;v<m.length-1;v++){let b=Math.floor((x[_]+x[_+1])/2/n)+","+Math.floor((m[v]+m[v+1])/2/n);(S.get(b)||S.set(b,[]).get(b)).push([_,v])}let E=(_,v,b)=>{let P=1-Math.min(1,Math.max(0,Math.max(_-r-s.reach*.45,h-v,v-f)/(s.reach*.55))),C=Math.min(1,b/s.calm),L=d?P:s.river,R=d?0:Math.max(0,1-Math.abs(a-_)/40);return C*C*(3-2*C)*L*(1-R)*(d&&g(r-.5,v)?Math.min(1,(_-r)/40):1)};for(let _ of S.values()){let v=[],b=[],P=[],C=new Map,L=(I,O)=>{let w=I*1e5+O;if(C.has(w))return C.get(w);let F=x[I],K=m[O],G=y(F,K),q=v.length/3;return v.push(F,.05,K),b.push(E(F,K,G),Math.min(60,G)),C.set(w,q),q};for(let[I,O]of _){let w=L(I,O),F=L(I+1,O),K=L(I+1,O+1),G=L(I,O+1);P.push(w,G,K,w,K,F)}let R=new gt;R.setAttribute("position",new qe(v,3)),R.setAttribute("aWater",new qe(b,2));let U=new Float32Array(v.length);for(let I=1;I<U.length;I+=3)U[I]=1;R.setAttribute("normal",new wt(U,3)),R.setIndex(P),R.computeBoundingSphere(),M.push(R)}return M}depthFirst(e){let t=new ut({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});for(let n of e.children.filter(s=>s.isMesh&&s.material.userData.wall)){let s=new ke(n.geometry,t);s.renderOrder=-1,s.castShadow=s.receiveShadow=!1,e.add(s)}}warmUp(e,t,n){let s=[],r=o=>{s.push([o,o.visible,o.frustumCulled]),o.visible=!0,o.frustumCulled=!1};t.traverse(o=>{(o.isMesh||o.isPoints)&&!(o.isInstancedMesh&&o.count===0)&&r(o)}),e.setScissorTest(!0),e.setScissor(0,0,1,1),e.render(t,n),e.setScissorTest(!1);for(let[o,a,l]of s)o.visible=a,o.frustumCulled=l}capture(e,t,n){let s=this.cfg,r=n.map(a=>a.visible);n.forEach(a=>{a.visible=!1});let o=e.fromScene(t,0,.5,5e3,{size:s.envSize,position:new D(...s.envAt)}).texture;return n.forEach((a,l)=>{a.visible=r[l]}),this.U.uEnv.value=o,this.U.uEnvK.value.set(s.env,o.mipmaps.length-1),o}dispose(){this.owned.forEach(e=>e.dispose())}},v0=`
uniform sampler2D uNoise; uniform float uTime; uniform vec4 cCov; uniform vec3 cDrift; uniform vec3 cLit; uniform vec3 cShade; uniform float cAlpha;
vec4 clouds(vec3 d, vec3 sun){
  float y = max(d.y, 0.0); vec2 p = d.xz / (y + 0.16) * cCov.z * 0.25 + uTime * cDrift.xy;
  float fine = texture2D(uNoise, p * 3.1 + 0.37).r * 0.28, n = texture2D(uNoise, p).r * 0.72 + fine, m = texture2D(uNoise, p + normalize(sun.xz) * 0.022).r * 0.72 + fine;                                // a second look toward the sun gives each cloud a lit side
  float a = smoothstep(1.0 - cCov.x, 1.0 - cCov.x + cCov.y, n) * smoothstep(cCov.w, cCov.w + 0.16, d.y);
  float lit = clamp(0.5 + (n - m) * 7.0, 0.0, 1.0), toward = pow(max(dot(d, sun), 0.0), 3.0);
  vec3 c = mix(cShade, cLit, lit * (0.35 + 0.65 * (1.0 - smoothstep(0.05, 0.75, d.y))) + toward * 0.35);
  return vec4(c, a * cAlpha);
}`;function M0(i){let e=i.cfg.cloud;return{uNoise:i.U.uNoise,uTime:i.U.uTime,cCov:{value:new St(e.cover,e.soft,e.scale,e.low)},cDrift:{value:new D(e.drift[0],e.drift[1],0)},cLit:{value:new re(e.lit)},cShade:{value:new re(e.shade)},cAlpha:{value:e.alpha}}}var yh=class{constructor(e){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[],this.k=e?[]:null}quad(e,t,n,s,r,o,a=1){let l=this.p.length/3,c=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2],f=n[0]-e[0],d=n[1]-e[1],p=n[2]-e[2],x=h*p-u*d,m=u*f-c*p,g=c*d-h*f,y=Math.hypot(x,m,g)||1;x/=y,m/=y,g/=y;for(let M of[e,t,n,s])this.p.push(M[0],M[1],M[2]),this.n.push(x,m,g),this.c.push(r.r,r.g,r.b);for(let M=0;M<8;M++)this.uv.push(o?o[M]:.01);this.k&&this.k.push(a,a,a,a),this.i.push(l,l+1,l+2,l,l+2,l+3)}tri(e,t,n,s,r=1){let o=this.p.length/3,a=t[0]-e[0],l=t[1]-e[1],c=t[2]-e[2],h=n[0]-e[0],u=n[1]-e[1],f=n[2]-e[2],d=l*f-c*u,p=c*h-a*f,x=a*u-l*h,m=Math.hypot(d,p,x)||1;d/=m,p/=m,x/=m;for(let g of[e,t,n])this.p.push(g[0],g[1],g[2]),this.n.push(d,p,x),this.c.push(s.r,s.g,s.b),this.uv.push(.01,.01);this.k&&this.k.push(r,r,r),this.i.push(o,o+1,o+2)}geometry(){if(this.k){let t=[];for(let n=0;n<this.i.length;n+=3)t.push([this.p[this.i[n]*3+1],this.i[n],this.i[n+1],this.i[n+2]]);t.sort((n,s)=>s[0]-n[0]),this.i=t.flatMap(n=>[n[1],n[2],n[3]])}let e=new gt;return e.setAttribute("position",new qe(this.p,3)),e.setAttribute("normal",new qe(this.n,3)),e.setAttribute("uv",new qe(this.uv,2)),e.setAttribute("color",new qe(this.c,3)),this.k&&e.setAttribute("aKind",new qe(this.k,1)),e.setIndex(this.i),e.computeBoundingSphere(),e}get empty(){return this.i.length===0}},Bf=160,Of=(i,e,t=Bf)=>Math.floor(i/t)+","+Math.floor(e/t),$1=Bf*3,Mr=class{constructor(e=!1){this.cells=new Map,this.kinds=e}_cell(e,t){let n=Of(e,t),s=this.cells.get(n);return s||(s=new yh(this.kinds),this.cells.set(n,s)),s}quad(e,t,n,s,r,o,a){this._cell((e[0]+n[0])/2,(e[2]+n[2])/2).quad(e,t,n,s,r,o,a)}tri(e,t,n,s,r){this._cell((e[0]+t[0]+n[0])/3,(e[2]+t[2]+n[2])/3).tri(e,t,n,s,r)}geometries(){let e=[];for(let t of this.cells.values())t.empty||e.push(t.geometry());return e}get empty(){for(let e of this.cells.values())if(!e.empty)return!1;return!0}};function S0(i){let e=new re(i),t=Math.max(e.r,e.g,e.b),n=Math.min(e.r,e.g,e.b);return t>0&&(t-n)/t>.75?hn.grass:hn.paving}function Jt(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new ds(s);return r.colorSpace=Zt,n&&(r.wrapS=r.wrapT=oi),r.anisotropy=4,r}function E0(i){let e=i>0?i%2147483647:1;return()=>(e=e*16807%2147483647)/2147483647}function b0(i,e){let t=E0(i==="glass"?7:3),n=[];for(let o=0;o<16;o++)n.push(t()<e);let s=Jt(256,256,o=>{o.fillStyle="#ffffff",o.fillRect(0,0,256,256);for(let a=0;a<16;a++){let l=a%4*64,c=Math.floor(a/4)*64,h=40+Math.floor(t()*30);if(i==="glass"){let u=o.createLinearGradient(l,c,l+64,c+64);u.addColorStop(0,`rgb(${h+60},${h+90},${h+120})`),u.addColorStop(1,`rgb(${h},${h+30},${h+60})`),o.fillStyle=u,o.fillRect(l+3,c+6,58,54)}else o.fillStyle=`rgb(${h},${h+12},${h+28})`,o.fillRect(l+16,c+14,32,38),o.fillStyle="rgba(255,255,255,.18)",o.fillRect(l+16,c+14,32,5),o.fillStyle="rgba(0,0,0,.12)",o.fillRect(l+12,c+52,40,4)}}),r=Jt(256,256,o=>{o.fillStyle="#000",o.fillRect(0,0,256,256);for(let a=0;a<16;a++){if(!n[a])continue;let l=a%4*64,c=Math.floor(a/4)*64;o.fillStyle=a%3?"#ffd79a":"#fff1cf",i==="glass"?o.fillRect(l+3,c+6,58,54):o.fillRect(l+16,c+14,32,38)}});return{map:s,emi:r}}var vh=class{constructor(e,t){this.scene=e,this.cfg=t,this.root=new tt,e.add(this.root),this.boxes=[],this.grid=new Map,this.CELL=16,this.water=[],this.bridges=[],this.loops=[],this.plazas=[],this.mapOps=[],this.look=t.look?new _h(t.look):null,this.ground=new Mr(!!this.look),this.masonry=new Mr,this.glass=new Mr,this.flat=new Mr,this.props={},this.disposables=[],this.anim=[],this.bounds=t.bounds,this.R=E0(t.seed||1),this.winLit=t.winLit||0}rand(e=0,t=1){return e+(t-e)*this.R()}pick(e){return e[Math.floor(this.R()*e.length)]}addBox(e,t,n,s,r,o=0){n<e&&([e,n]=[n,e]),s<t&&([t,s]=[s,t]);let a={x0:e,z0:t,x1:n,z1:s,y0:o,y1:r};this.boxes.push(a);let l=this.CELL;for(let c=Math.floor(e/l);c<=Math.floor(n/l);c++)for(let h=Math.floor(t/l);h<=Math.floor(s/l);h++){let u=c*100003+h,f=this.grid.get(u);f||this.grid.set(u,f=[]),f.push(a)}return a}near(e,t,n=2){let s=this.CELL,r=new Set;for(let o=Math.floor((e-n)/s);o<=Math.floor((e+n)/s);o++)for(let a=Math.floor((t-n)/s);a<=Math.floor((t+n)/s);a++){let l=this.grid.get(o*100003+a);if(l)for(let c of l)r.add(c)}return r}solid(e,t,n){for(let s of this.near(e,n,.1))if(e>s.x0&&e<s.x1&&n>s.z0&&n<s.z1&&t>s.y0&&t<s.y1)return!0;return!1}groundAt(e,t,n,s=.25,r=.45){let o=0;for(let a of this.near(e,t,s))e+s*.6>a.x0&&e-s*.6<a.x1&&t+s*.6>a.z0&&t-s*.6<a.z1&&a.y1<=n+r&&a.y1>o&&(o=a.y1);return o}ceilingAt(e,t,n,s,r=.25){let o=1/0;for(let a of this.near(e,t,r))e+r>a.x0&&e-r<a.x1&&t+r>a.z0&&t-r<a.z1&&a.y0>=n+.2&&a.y0<o&&(o=a.y0);return o}pushOut(e,t,n,s=.45){let r=!1;for(let h of this.near(e.x,e.z,t+1)){if(e.y>=h.y1-s||e.y+n<=h.y0)continue;let u=Math.max(h.x0,Math.min(e.x,h.x1)),f=Math.max(h.z0,Math.min(e.z,h.z1)),d=e.x-u,p=e.z-f,x=d*d+p*p;if(!(x>=t*t))if(r=!0,x>1e-8){let m=Math.sqrt(x),g=(t-m)/m;e.x+=d*g,e.z+=p*g}else{let m=e.x-h.x0,g=h.x1-e.x,y=e.z-h.z0,M=h.z1-e.z,S=Math.min(m,g,y,M);S===m?e.x=h.x0-t:S===g?e.x=h.x1+t:S===y?e.z=h.z0-t:e.z=h.z1+t}}let[o,a,l,c]=this.bounds;return e.x<o+t&&(e.x=o+t,r=!0),e.x>l-t&&(e.x=l-t,r=!0),e.z<a+t&&(e.z=a+t,r=!0),e.z>c-t&&(e.z=c-t,r=!0),r}clearLine(e,t,n,s,r,o){let a=Math.hypot(s-e,o-n),l=Math.max(1,Math.ceil(a/2.5));for(let c=1;c<l;c++){let h=c/l,u=e+(s-e)*h,f=t+(r-t)*h,d=n+(o-n)*h;if(this.solid(u,f,d))return!1}return!0}wallDist(e,t,n,s=3){let r=1/0;for(let o of this.near(e,n,s+1)){if(o.y1<t+1.2||o.y0>t+.4)continue;let a=Math.max(o.x0,Math.min(e,o.x1)),l=Math.max(o.z0,Math.min(n,o.z1)),c=Math.hypot(e-a,n-l);c<r&&(r=c)}return r}enclosed(e,t,n,s=4.5){if(this.wallDist(e,t,n,2)<=1.3)return!0;let r=t+.9,o=(a,l)=>{for(let c=.7;c<=s;c+=.95)if(this.solid(e+a*c,r,n+l*c))return!0;return!1};return o(1,0)&&o(-1,0)||o(0,1)&&o(0,-1)}inWater(e,t){for(let n of this.bridges)if(e>n[0]&&e<n[2]&&t>n[1]&&t<n[3])return!1;for(let n of this.water)if(e>n[0]&&e<n[2]&&t>n[1]&&t<n[3])return!0;return!1}rect(e,t,n,s,r,o,a=!0,l=S0(o)){let c=new re(o);this.ground.quad([e,r,s],[n,r,s],[n,r,t],[e,r,t],c,null,l),a&&this.mapOps.push({t:"r",x0:e,z0:t,x1:n,z1:s,c:a===!0?o:a})}poly(e,t,n,s=!0,r=S0(n)){let o=new re(n);for(let a=1;a<e.length-1;a++){let l=[e[0][0],t,e[0][1]],c=[e[a][0],t,e[a][1]],h=[e[a+1][0],t,e[a+1][1]];(c[0]-l[0])*(h[2]-l[2])-(c[2]-l[2])*(h[0]-l[0])<0?this.ground.tri(l,c,h,o,r):this.ground.tri(l,h,c,o,r)}s&&this.mapOps.push({t:"p",pts:e,c:s===!0?n:s})}road(e,t,n,s,r={}){let o=r.color||this.cfg.asphalt||"#3a3d42";if(this.rect(e,t,n,s,.02,o,this.cfg.mapRoad||"#5b6270",hn.asphalt),r.paint===!1)return;let a=n-e>s-t,l=r.paintColor||"#e8d36a";if(a){let c=(t+s)/2;for(let h=e+2;h<n-4;h+=9)this.rect(h,c-.12,h+4,c+.12,.035,l,!1,hn.plain)}else{let c=(e+n)/2;for(let h=t+2;h<s-4;h+=9)this.rect(c-.12,h,c+.12,h+4,.035,l,!1,hn.plain)}}roadSeg(e,t,n,s,r,o={}){let a=n-e,l=s-t,c=Math.hypot(a,l),h=-l/c*r/2,u=a/c*r/2;if(this.poly([[e+h,t+u],[n+h,s+u],[n-h,s-u],[e-h,t-u]],o.y||.025,o.color||this.cfg.asphalt||"#3a3d42",o.map||this.cfg.mapRoad||"#5b6270",hn.asphalt),o.paint!==!1){let f=a/c,d=l/c;for(let p=2;p<c-4;p+=10){let x=[e+f*p,t+d*p],m=[e+f*(p+4),t+d*(p+4)],g=-d*.12,y=f*.12;this.poly([[x[0]+g,x[1]+y],[m[0]+g,m[1]+y],[m[0]-g,m[1]-y],[x[0]-g,x[1]-y]],(o.y||.025)+.012,o.paintColor||"#e8d36a",!1,hn.plain)}}}crosswalk(e,t,n,s){for(let r=-n/2+.8;r<n/2-.8;r+=1.6)s==="x"?this.rect(e+r-.4,t-2,e+r+.4,t+2,.04,"#e9e9e4",!1,hn.plain):this.rect(e-2,t+r-.4,e+2,t+r+.4,.04,"#e9e9e4",!1,hn.plain)}park(e,t,n,s,r={}){this.rect(e,t,n,s,r.y||.03,r.color||"#5e9a48",r.map||"#4d7f3c",hn.grass);let o=r.trees??Math.floor((n-e)*(s-t)/900);for(let a=0;a<o;a++){let l=this.rand(e+3,n-3),c=this.rand(t+3,s-3);r.avoid&&r.avoid.some(h=>l>h[0]&&l<h[2]&&c>h[1]&&c<h[3])||this.prop(r.palms?"palm":"tree",l,c,this.rand(0,6.28),this.rand(.8,1.25))}r.plaza!==!1&&this.plazas.push({r:[e+2,t+2,n-2,s-2],n:r.people??Math.ceil((n-e)*(s-t)/2500)})}plaza(e,t,n,s,r,o=10,a){r&&this.rect(e,t,n,s,.05,r,a||r),this.plazas.push({r:[e,t,n,s],n:o})}waterRect(e,t,n,s,r){this.water.push([e,t,n,s]);let o=new re(r||this.cfg.waterColor||"#2f6f9a");this.waterBuf=this.waterBuf||new Mr,this.waterBuf.quad([e,.05,s],[n,.05,s],[n,.05,t],[e,.05,t],o),this.mapOps.push({t:"r",x0:e,z0:t,x1:n,z1:s,c:"#2d6b96"})}bridge(e,t,n,s,r="#55606a"){this.bridges.push([e,t,n,s]),this.rect(e,t,n,s,.12,this.cfg.asphalt||"#3a3d42",this.cfg.mapRoad||"#5b6270",hn.asphalt),n-e>s-t?(this.solidBox(e,t,n,t+.4,1.1,r),this.solidBox(e,s-.4,n,s,1.1,r)):(this.solidBox(e,t,e+.4,s,1.1,r),this.solidBox(n-.4,t,n,s,1.1,r))}boxMesh(e,t,n,s,r,o,a,l="masonry",c={}){let h=l==="glass"?this.glass:l==="flat"?this.flat:this.masonry,u=new re(a),f=u.clone().multiplyScalar(c.roofMul??.78),d=l==="glass"?13:14,p=l==="glass"?14:14.4,x=l==="flat"?0:1,m=_=>_/d*x,g=r/p*x,y=o/p*x,M=c.uOff||0,S=n-e,E=s-t;h.quad([e,r,s],[n,r,s],[n,o,s],[e,o,s],u,[M,g,M+m(S),g,M+m(S),y,M,y]),h.quad([n,r,t],[e,r,t],[e,o,t],[n,o,t],u,[M,g,M+m(S),g,M+m(S),y,M,y]),h.quad([n,r,s],[n,r,t],[n,o,t],[n,o,s],u,[M,g,M+m(E),g,M+m(E),y,M,y]),h.quad([e,r,t],[e,r,s],[e,o,s],[e,o,t],u,[M,g,M+m(E),g,M+m(E),y,M,y]),c.noTop||h.quad([e,o,s],[n,o,s],[n,o,t],[e,o,t],f),c.bottom&&h.quad([e,r,t],[n,r,t],[n,r,s],[e,r,s],f),c.collide!==!1&&this.addBox(e,t,n,s,o,r)}solidBox(e,t,n,s,r,o,a=0,l=!0){this.boxMesh(e,t,n,s,a,a+r,o,"flat",{collide:l})}building(e,t,n,s,r,o={}){let a=o.style||(r>70&&this.R()<.55?"glass":"masonry"),l=o.color||this.pick(this.cfg.palette[a]||this.cfg.palette.masonry),c=n-e,h=s-t,u=Math.floor(this.R()*4)/4;if(r>55&&o.setback!==!1&&Math.min(c,h)>18&&this.R()<(o.setbackChance??.6)){let f=r*this.rand(.35,.6),d=Math.min(c,h)*this.rand(.12,.22);if(this.boxMesh(e,t,n,s,0,f,l,a,{uOff:u}),this.R()<.5&&r>120){let p=f+(r-f)*.6,x=d*1.9;this.boxMesh(e+d,t+d,n-d,s-d,f,p,l,a,{uOff:u}),this.boxMesh(e+x,t+x,n-x,s-x,p,r,l,a,{uOff:u})}else this.boxMesh(e+d,t+d,n-d,s-d,f,r,l,a,{uOff:u})}else this.boxMesh(e,t,n,s,0,r,l,a,{uOff:u});if(this.mapOps.push({t:"b",x0:e,z0:t,x1:n,z1:s}),o.rooftop!==!1&&r<70&&c>8&&h>8){let f=(r>55,r);if(this.R()<.55){let d=this.rand(e+3,n-3),p=this.rand(t+3,s-3);this.prop("ac",d,p,0,1,f),this.addBox(d-1.2,p-.9,d+1.2,p+.9,f+1.4,f)}if(this.cfg.waterTowers&&this.R()<this.cfg.waterTowers){let d=this.rand(e+3,n-3),p=this.rand(t+3,s-3);this.prop("waterTower",d,p,0,1,f)}}return{x0:e,z0:t,x1:n,z1:s,h:r,style:a,color:l}}block(e,t,n,s,r={}){let o=[],a=r.lot||[16,34],l=r.depth||32,c=n-e,h=s-t,u=r.hMin??15,f=r.hMax??60,d=()=>{let x=Math.pow(this.R(),r.skew??1.6),m=u+(f-u)*x;return this.R()<(r.lowChance??.12)&&(m=this.rand(7,13)),m},p=(x,m,g,y)=>{r.avoid&&r.avoid(x,m,g,y)||o.push(this.building(x,m,g,y,d(),r))};if(Math.min(c,h)<l*2.1)if(c>=h)for(let x=e;x<n-4;){let m=Math.min(this.rand(a[0],a[1]),n-x);p(x,t,x+m-(r.gap??0),s),x+=m}else for(let x=t;x<s-4;){let m=Math.min(this.rand(a[0],a[1]),s-x);p(e,x,n,x+m-(r.gap??0)),x+=m}else{for(let x=e;x<n-4;){let m=Math.min(this.rand(a[0],a[1]),n-x);p(x,t,x+m,t+l),p(x,s-l,x+m,s),x+=m}for(let x=t+l;x<s-l-4;){let m=Math.min(this.rand(a[0],a[1]),s-l-x);p(e,x,e+l,x+m),p(n-l,x,n,x+m),x+=m}r.court&&this.rect(e+l,t+l,n-l,s-l,.03,r.court,!1)}return r.walk!==!1&&this.loops.push({r:[e-2.5,t-2.5,n+2.5,s+2.5],n:r.people}),o}prop(e,t,n,s=0,r=1,o=0,a){if((this.props[e]=this.props[e]||[]).push({x:t,y:o,z:n,rot:s,s:r,color:a}),(e==="tree"||e==="palm"||e==="joshua")&&this.addBox(t-.25*r,n-.25*r,t+.25*r,n+.25*r,o+3*r,o),e==="car"){let l=Math.abs(Math.cos(s)),c=Math.abs(Math.sin(s)),h=.9*l+2.15*c,u=.9*c+2.15*l;this.addBox(t-h,n-u,t+h,n+u,o+1.45,o)}}parkCars(e,t,n,s,r=.5,o){let a=n-e>s-t,l=o||this.cfg.carColors||["#c43c3c","#2f5fa8","#e8e8e8","#222","#8a8f96","#d9b44a"];if(a)for(let c=e+6;c<n-6;c+=6.2)this.R()<r&&this.prop("car",c,t+1.4,Math.PI/2,1,0,this.pick(l)),this.R()<r&&this.prop("car",c,s-1.4,-Math.PI/2,1,0,this.pick(l));else for(let c=t+6;c<s-6;c+=6.2)this.R()<r&&this.prop("car",e+1.4,c,0,1,0,this.pick(l)),this.R()<r&&this.prop("car",n-1.4,c,Math.PI,1,0,this.pick(l))}lamps(e,t,n,s,r=30){if(n-e>s-t)for(let a=e+8;a<n;a+=r)this.prop("lamp",a,t-1,Math.PI/2),this.prop("lamp",a+r/2,s+1,-Math.PI/2);else for(let a=t+8;a<s;a+=r)this.prop("lamp",e-1,a,0),this.prop("lamp",n+1,a+r/2,Math.PI)}mesh(e){return this.root.add(e),e.traverse(t=>{t.isMesh&&(t.castShadow=t.castShadow!==!1,t.receiveShadow=!0)}),e}mapRect(e,t,n,s,r){this.mapOps.push({t:"r",x0:e,z0:t,x1:n,z1:s,c:r})}mapBuilding(e,t,n,s){this.mapOps.push({t:"b",x0:e,z0:t,x1:n,z1:s})}finish(){let e=this.cfg,t=this.look;t&&t.bake(this);let n=t?t.groundMaterial():new Bt({vertexColors:!0}),[s,r,o,a]=this.bounds,l=2500,c=new ke(new Vn(o-s+l*2,a-r+l*2),t?n:new Bt({color:e.outerGround||e.groundColor}));if(t){let m=c.geometry.attributes.position.count,g=new re(e.outerGround||e.groundColor),y=new Float32Array(m*3),M=new Float32Array(m).fill(hn.paving);for(let S=0;S<m;S++)g.toArray(y,S*3);c.geometry.setAttribute("color",new wt(y,3)),c.geometry.setAttribute("aKind",new wt(M,1))}c.rotation.x=-Math.PI/2,c.position.set((s+o)/2,-.02,(r+a)/2),c.receiveShadow=!0,this.root.add(c);let h=(m,g=0)=>(t&&(m.geometry.userData.merged=!0,m.renderOrder=g),m);if(t){let m=new yh(!0);m.quad([s,.005,a],[o,.005,a],[o,.005,r],[s,.005,r],new re(e.groundColor),null,hn.paving);let g=h(new ke(m.geometry(),n),3);g.receiveShadow=!0,this.root.add(g),h(c,3)}else this.rect(s,r,o,a,.005,e.groundColor,!1);for(let m of this.ground.geometries()){let g=new ke(m,n);t&&(g.renderOrder=1),g.receiveShadow=!0,this.root.add(g)}if(this.waterBuf&&t){let m=t.waterMaterial();for(let g of this.water)for(let y of t.waterGeometries(this,g,Bf*2)){let M=h(new ke(y,m),2);this.root.add(M)}}else if(this.waterBuf){let m=new Ra({vertexColors:!0,shininess:90,specular:8952234});for(let g of this.waterBuf.geometries()){let y=new ke(g,m);y.receiveShadow=!0,this.root.add(y)}}let u=t?null:b0("masonry",this.winLit?.32:0),f=t?null:b0("glass",this.winLit?.28:0),d=(m,g,y)=>{if(m.empty)return;let M=t&&y?t.facadeMaterial(y,this.cfg.winColor,this.winLit):new Bt({vertexColors:!0,map:g.map});t&&!y&&t.dress(M),this.winLit&&!(t&&y)&&(M.emissiveMap=g.emi,M.emissive=new re(this.cfg.winColor||16777215),M.emissiveIntensity=this.winLit);for(let S of m.geometries()){let E=new ke(S,M);E.castShadow=!0,E.receiveShadow=!0,this.root.add(E)}};d(this.masonry,u,"masonry"),d(this.glass,f,"glass"),d(this.flat,{map:null,emi:null}),t&&this.root.traverse(m=>{let g=m.material;m.isMesh&&!m.isInstancedMesh&&g&&g.isMeshLambertMaterial&&!g.map&&!g.vertexColors&&t.dress(g,t.isStone(g.color))});let p=new Xt,x=new re;for(let m in this.props){let g=this.props[m];if(!g.length)continue;let y=x0[m](),M=new Bt({vertexColors:!0});(m==="lamp"||m==="flood")&&(M.emissive=new re(this.cfg.night?10061909:0),this.cfg.night&&this.cfg.lampHeads&&(M.emissive.set("#ffcf86"),M.onBeforeCompile=E=>{E.fragmentShader=E.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= step(0.5, vColor.r);`)}));let S=new Map;for(let E of g){let _=Of(E.x,E.z,$1);(S.get(_)||S.set(_,[]).get(_)).push(E)}for(let E of S.values()){let _=new Gn(y,M,E.length);E.forEach((v,b)=>{p.position.set(v.x,v.y,v.z),p.rotation.set(0,v.rot,0),p.scale.setScalar(v.s),p.updateMatrix(),_.setMatrixAt(b,p.matrix),x.set(v.color||"#ffffff"),m==="tree"&&this.cfg.treeTint&&x.setRGB(...this.cfg.treeTint),_.setColorAt(b,x)}),_.castShadow=m!=="sage",_.receiveShadow=!0,_.computeBoundingSphere(),this.root.add(_)}}this.mergeStatic(),t&&t.depthFirst(this.root),this.buildMinimap(),this.indexCullables()}indexCullables(){this.root.updateMatrixWorld(!0),this.cull=[];for(let e of this.root.children){if(!e.isMesh||e.userData.dynamic)continue;let t=e.geometry;t.boundingSphere||t.computeBoundingSphere();let n=t.boundingSphere;if(!n||n.radius>400)continue;let s=n.center.clone().applyMatrix4(e.matrixWorld);this.cull.push({m:e,x:s.x,z:s.z,r:n.radius})}}cullFar(e,t){let n=e.position.x,s=e.position.z;for(let r of this.cull){let o=Math.hypot(r.x-n,r.z-s)-r.r;r.m.visible=o<t}}mergeStatic(){this.root.updateMatrixWorld(!0);let e=new Map;for(let t of[...this.root.children]){if(!t.isMesh||t.isInstancedMesh||t.userData.dynamic||Array.isArray(t.material)||t.geometry.userData.merged)continue;let n=t.geometry,s=t.getWorldPosition(new D),r=t.material.uuid+"|"+Object.keys(n.attributes).sort().join(",")+"|"+t.castShadow+"|"+Of(s.x,s.z);(e.get(r)||e.set(r,[]).get(r)).push(t)}for(let t of e.values()){if(t.length<2)continue;let n=t.map(o=>{let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(o.matrixWorld);for(let l of Object.keys(a.morphAttributes))delete a.morphAttributes[l];return a}),s=bo(n,!1);if(n.forEach(o=>o.dispose()),!s)continue;s.userData.merged=!0,s.computeBoundingSphere();let r=new ke(s,t[0].material);r.castShadow=t[0].castShadow,r.receiveShadow=!0,r.renderOrder=t[0].renderOrder,this.root.add(r);for(let o of t)this.root.remove(o),o.geometry.dispose()}}buildMinimap(){let[e,t,n,s]=this.bounds,r=1024,o=r/Math.max(n-e,s-t),a=document.createElement("canvas");a.width=Math.ceil((n-e)*o),a.height=Math.ceil((s-t)*o);let l=a.getContext("2d");l.fillStyle=this.cfg.mapGround||"#9aa3ad",l.fillRect(0,0,a.width,a.height);let c=u=>(u-e)*o,h=u=>(u-t)*o;for(let u of this.mapOps)u.t==="r"?(l.fillStyle=u.c,l.fillRect(c(u.x0),h(u.z0),(u.x1-u.x0)*o+.5,(u.z1-u.z0)*o+.5)):u.t==="p"&&(l.fillStyle=u.c,l.beginPath(),u.pts.forEach((f,d)=>d?l.lineTo(c(f[0]),h(f[1])):l.moveTo(c(f[0]),h(f[1]))),l.closePath(),l.fill());l.fillStyle=this.cfg.mapBuilding||"#2b3240";for(let u of this.mapOps)u.t==="b"&&l.fillRect(c(u.x0),h(u.z0),(u.x1-u.x0)*o,(u.z1-u.z0)*o);this.minimap={canvas:a,sc:o,x0:e,z0:t}}dispose(){this.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{for(let s of["map","emissiveMap","envMap"])n[s]&&n[s].dispose();n.dispose()})}),this.look&&this.look.dispose(),this.scene.remove(this.root)}};var Ao=[{id:"nevada",name:"Nevada",title:"The Crash Site",card:"You woke up alone in the desert. Past the fence is the ship your great-grandmother flew here. Get to it, and find out why it never left.",endKick:"Level 1 complete",endTitle:"The ship sleeps",endStory:"Three pieces gone, scattered to Chicago, New York and Miami. The lights inside won\u2019t wake without them.",log:"Day 1. The landing was not a landing. The hull cracked and three systems scattered on impact. The locals arrived before the smoke cleared.",music:{bpm:118,prog:[{r:33,v:[60,64,67,71]},{r:29,v:[57,60,64,67]},{r:26,v:[60,64,65,69]},{r:28,v:[59,62,64,69]}],bass:[0,null,null,0,null,null,12,null,0,null,null,7,null,10,null,null],stab:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],stabType:"keys",clap:!0,lead:[[0,69,6],[8,72,4],[12,71,2],[14,69,2],[16,67,8],[28,64,4],[32,65,6],[40,69,4],[44,67,4],[48,64,12]],leadType:"twang"}},{id:"chicago",name:"Chicago",title:"The Gravity Coil",card:"The first piece, the gravity coil, ended up on a rooftop in the Loop. The streets are watched. The roofs mostly aren\u2019t.",endKick:"Level 2 complete",endTitle:"Coil recovered",endStory:"It hums when you hold it, like it remembers the ship. One down. New York next.",log:"Day 40. They took the gravity coil east, to a city on a lake that hums all night. I followed the hum.",music:{bpm:122,prog:[{r:29,v:[60,63,67,68]},{r:34,v:[61,65,68,72]},{r:27,v:[62,65,67,70]},{r:36,v:[58,63,67,70]}],bass:[0,null,0,null,null,null,12,null,0,null,null,0,null,null,10,12],stab:[0,0,0,1,0,0,1,0,0,0,0,1,0,0,1,0],stabType:"organ",clap:!0,lead:[[2,72,2],[4,75,2],[7,77,3],[12,75,2],[14,72,2],[18,70,2],[20,72,4],[34,72,2],[36,75,2],[39,79,3],[44,77,2],[46,75,2],[50,72,6]],leadType:"keys"}},{id:"nyc",name:"New York",title:"The Nav Crystal",card:"The navigation crystal is in Manhattan, where there are a lot more people looking. You can\u2019t go around all of them. Put them to sleep.",endKick:"Level 3 complete",endTitle:"Crystal recovered",endStory:"It throws a map of stars across your hands, then goes dark again. One more piece. Miami.",log:"Day 212. The crystal is under a million windows. Too many eyes for me. Maybe not for someone smaller.",music:{bpm:120,prog:[{r:26,v:[64,65,69,72]},{r:31,v:[65,69,71,76]},{r:36,v:[62,64,67,71]},{r:33,v:[61,64,67,70]}],bass:[0,null,null,null,7,null,null,null,12,null,null,null,10,null,7,null],stab:[0,0,1,0,0,0,1,0,0,0,1,0,0,1,0,0],stabType:"keys",clap:!0,lead:[[0,74,3],[4,77,2],[6,76,2],[8,74,4],[14,72,2],[16,69,8],[32,74,3],[36,77,2],[38,79,2],[40,81,6],[48,79,2],[50,77,2],[52,76,4],[56,74,8]],leadType:"horn"}},{id:"miami",name:"Miami",title:"The Power Core",card:"The power core is in Miami, out where the lights are bright and the cover is thin. Don\u2019t walk the open stretches. Blink across them.",endKick:"Level 4 complete",endTitle:"Core recovered",endStory:"It\u2019s warm, and getting warmer. All three pieces. Back to the desert.",log:"Day 300. The core is somewhere warm. I am too slow now, so I am leaving these logs where only our kind would look.",music:{bpm:124,prog:[{r:31,v:[65,69,70,74]},{r:36,v:[64,67,70,74]},{r:29,v:[64,67,69,72]},{r:34,v:[62,65,69,70]}],bass:[0,null,null,7,null,null,12,null,0,null,null,7,null,null,12,null],stab:[1,0,1,1,0,1,1,0,1,0,1,1,0,1,0,1],stabType:"piano",clap:!0,clave:[0,3,6,10,12],conga:[7,14,15],lead:[[0,74,2],[3,77,2],[6,79,2],[8,77,2],[10,74,2],[12,72,4],[16,70,2],[19,72,2],[22,74,6],[32,74,2],[35,77,2],[38,81,2],[40,79,2],[42,77,2],[44,74,4],[48,72,2],[50,70,2],[52,69,8]],leadType:"mallet"}},{id:"area51",name:"Area 51",title:"The Long Way Home",card:"Three pieces. One ship. They doubled the guard while you were gone, and the floodlights are on. Everything you\u2019ve learned, all at once.",endKick:"Level 5 complete",endTitle:"Liftoff",endStory:"",log:"Last entry. If you found these, you are my blood. Fix her gently. She remembers the way home.",music:{bpm:112,prog:[{r:39,v:[62,65,67,70]},{r:37,v:[60,63,65,68]},{r:36,v:[62,63,67,70]},{r:32,v:[60,62,67,68]}],bass:[0,null,null,null,null,null,null,null,0,null,null,12,null,null,null,null],stab:[0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0],stabType:"keys",clap:!1,lead:[[0,67,3],[3,70,3],[6,77,4],[10,74,3],[13,69,6],[32,67,3,-12],[35,70,3,-12],[38,77,4,-12],[42,74,3,-12],[45,69,8,-12]],leadType:"signal",leadAlways:!0}}],Ro={bridge:"Day 52. The bridges hum when they lift. It is the same note as our engines.",palace:"Day 71. They sit in the dark and watch light on a wall. I understand them better now.",train:"Day 88. The trains sing on the curves. I have learned to sleep up here.",lake:"Day 103. From here the water looks like home, if I don\u2019t look down.",portal:"Day 120. I built a window, not a door. Only light gets through. Look up. That one is ours."};var Sr=new Map;function Pe(i,e={}){let t="l"+i+JSON.stringify(e);if(Sr.has(t))return Sr.get(t);let n=new Bt({color:i,...e});return Sr.set(t,n),n}function Ki(i){let e="g"+i;if(Sr.has(e))return Sr.get(e);let t=new ut({color:i});return Sr.set(e,t),t}function T0(){Sr.clear(),bh=[]}function Ve(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0,c=1,h=1,u=1){let f=new ke(e,t);return f.position.set(n,s,r),f.rotation.set(o,a,l),f.scale.set(c,h,u),f.castShadow=!0,f.receiveShadow=!0,i.root.add(f),f}function rt(i,e,t,n,s,r,o,a,l=!0){let c=Ve(i,new Ge(n-e,o-r,s-t),a,(e+n)/2,(r+o)/2,(t+s)/2);return l&&i.addBox(e,t,n,s,o,r),c}function J1(i,e={}){let t=!!e.vertical,n=e.fs||64,s=e.pad??14,r=t?i.split(""):[i],o=t?n+s*2:Math.ceil(i.length*n*.62)+s*2,a=t?r.length*n*.95+s*2:n+s*2;return Jt(Math.min(2048,o),Math.min(2048,a),(l,c,h)=>{l.fillStyle=e.bg||"#000",l.fillRect(0,0,c,h),l.font=`${e.weight||"bold"} ${n}px ${e.font||"Arial, sans-serif"}`,l.textAlign="center",l.textBaseline="middle",e.glow&&(l.shadowColor=e.glow,l.shadowBlur=n*.35),l.fillStyle=e.fg||"#fff",t?r.forEach((u,f)=>l.fillText(u,c/2,s+n*.5+f*n*.95)):l.fillText(i,c/2,h/2+2),e.border&&(l.shadowBlur=0,l.strokeStyle=e.border,l.lineWidth=6,l.strokeRect(4,4,c-8,h-8))},!1)}function bs(i,e,t,n,s,r,o,a,l={}){let c=J1(e,l),h=new ke(new Vn(r,o),l.lit===!1?new Bt({map:c}):new ut({map:c}));return h.position.set(t,n,s),h.rotation.y=a,i.root.add(h),h}var j1=[["ZORP COLA","#e8242c","#fff"],["GALAXY FONE","#121a3a","#5ef0ff"],["NEBULA+","#5a1e8c","#ffd84a"],["MOON MILK","#f4f0e6","#2b3a8a"],["ORBIT AIR","#ff7a1a","#fff"],["STARDUST","#0c0c0c","#ff4fb8"],["COMET JEANS","#1d4fa8","#fff"],["CRATER BURGER","#ffcc22","#c01818"],["PULSAR TV","#00a86b","#fff"],["ROCKET RIDE","#e8e8e8","#e8242c"],["ASTRO SNAX","#ff3a3a","#ffe94a"],["LUNAR BANK","#0a2a5a","#e8e8e8"],["SATURN SODA","#b02cd6","#fff"],["TOP HAT SHOW","#111","#ffcf4a"],["WARP 9","#17d0e8","#081a2a"],["FUSION FIT","#ff2e63","#fff"]],Mh=null,bh=[];function Q1(){return Mh||(Mh=j1.map(([i,e,t],n)=>Jt(512,256,(s,r,o)=>{let a=s.createLinearGradient(0,0,r,o);a.addColorStop(0,e),a.addColorStop(1,eS(e,n%2?-40:40)),s.fillStyle=a,s.fillRect(0,0,r,o),s.globalAlpha=.25,s.fillStyle=t;for(let l=0;l<6;l++)s.beginPath(),s.arc((l*97+n*53)%r,(l*61+n*29)%o,20+l*13%60,0,7),s.fill();s.globalAlpha=1,s.fillStyle=t,s.font=`bold ${i.length>9?62:80}px Arial Black, Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.shadowColor=t,s.shadowBlur=16,s.fillText(i,r/2,o/2)},!1)),Mh)}function eS(i,e){let t=new re(i);return t.offsetHSL(0,0,e/255),"#"+t.getHexString()}function Sh(i,e,t,n,s,r,o,a){let l=Q1(),c=a%l.length;bh[c]=bh[c]||new ut({map:l[c]});let h=new ke(new Vn(s,r),bh[c]);return h.castShadow=!1,h.position.set(e,t,n),h.rotation.y=o,i.root.add(h),h}function kf(i,e,t,n=6,s=45,r=0,o=[0,1,2,3]){let a=r;for(let l of o){let c=l<2?e.x1-e.x0:e.z1-e.z0;if(!(c<8))for(let h=0;h<t;h++){let u=Math.min(c*i.rand(.55,.9),30),f=Math.min(u*i.rand(.45,.8),18),d=i.rand(n,Math.max(n,Math.min(s,e.h-f/2-1))),p=i.rand(-(c-u)/2,(c-u)/2);l===0&&Sh(i,(e.x0+e.x1)/2+p,d,e.z1+.15,u,f,0,a++),l===1&&Sh(i,(e.x0+e.x1)/2+p,d,e.z0-.15,u,f,Math.PI,a++),l===2&&Sh(i,e.x1+.15,d,(e.z0+e.z1)/2+p,u,f,Math.PI/2,a++),l===3&&Sh(i,e.x0-.15,d,(e.z0+e.z1)/2+p,u,f,-Math.PI/2,a++)}}}function Eh(i,e,t,n,s,r,o,a=[]){let[l,c,h,u]=e;for(let f=0;f<n;f++){let d=Math.floor(i.R()*4),p,x;if(d===0?(p=i.rand(l-t,h+t),x=i.rand(c-t,c-40)):d===1?(p=i.rand(l-t,h+t),x=i.rand(u+40,u+t)):d===2?(p=i.rand(l-t,l-40),x=i.rand(c,u)):(p=i.rand(h+40,h+t),x=i.rand(c,u)),a.some(y=>p>y[0]&&p<y[2]&&x>y[1]&&x<y[3]))continue;let m=i.rand(20,45),g=s+Math.pow(i.R(),2)*(r-s);i.boxMesh(p-m/2,x-m/2,p+m/2,x+m/2,0,g,i.pick(o),g>80?"glass":"masonry",{collide:!1})}}function w0(i,e,t,n,s,r,o){let a=new ci(1,1,6,1);for(let l=0;l<r;l++){let c=l/r*Math.PI*2+i.rand(-.05,.05),h=i.rand(n,s),u=i.rand(90,260),f=i.rand(180,380),d=Ve(i,a,Pe(i.pick(o),{flatShading:!0}),e+Math.cos(c)*h,u/2-5,t+Math.sin(c)*h,0,i.rand(0,3),0,f,u,f*i.rand(.6,1));d.castShadow=!1}}function Th(i,e,t,n,s,r=0,o={}){let a=new tt;a.position.set(e,t,n),a.rotation.set(r,o.ry||0,r*.4);let l=new Rn({color:"#b8bfd0",metalness:.7,roughness:.35}),c=new Rn({color:"#5a6274",metalness:.6,roughness:.5}),h=new ut({color:o.lights||"#3ff0ff"}),u=(d,p,x,m,g,y=1,M=1,S=1)=>{let E=new ke(d,p);return E.position.set(x,m,g),E.scale.set(y,M,S),E.castShadow=!0,E.receiveShadow=!0,a.add(E),E};u(new ft(s,32,12),l,0,0,0,1,.22,1),u(new sn(s*.98,s*.05,8,40),c,0,0,0).rotation.x=Math.PI/2;let f=u(new ft(s*.38,24,12,0,Math.PI*2,0,Math.PI/2),new Rn({color:o.domeColor||"#7fd6ff",metalness:.1,roughness:.1,transparent:!0,opacity:.75}),0,s*.12,0);for(let d=0;d<12;d++){let p=d/12*Math.PI*2;u(new ft(s*.04,8,6),h,Math.cos(p)*s*.85,-s*.02,Math.sin(p)*s*.85)}return u(new $e(s*.25,s*.32,s*.1,20),c,0,-s*.2,0),i.root.add(a),{group:a,dome:f,lights:h}}function wh(i,e,t,n,s,r,o){Ve(i,new ci(n*.72,r,4),o,e,s+r/2,t,0,Math.PI/4,0)}var mn=4;function Zi(i,e,t,n,s,r){i.road(e-t/2,n,e+t/2,s,r)}function Fi(i,e,t,n,s,r){i.road(n,e-t/2,s,e+t/2,r)}function Rh(i,e,t){for(let[n,s]of e)for(let[r,o]of t)i.crosswalk(n,r-o/2-2.5,s,"x"),i.crosswalk(n,r+o/2+2.5,s,"x"),i.crosswalk(n-s/2-2.5,r,o,"z"),i.crosswalk(n+s/2+2.5,r,o,"z")}function Hf(i,e,t){for(let n=0;n<i.length-1;n++)for(let s=0;s<e.length-1;s++){let r=i[n][0]+i[n][1]/2+mn,o=i[n+1][0]-i[n+1][1]/2-mn,a=e[s][0]+e[s][1]/2+mn,l=e[s+1][0]-e[s+1][1]/2-mn;o-r>4&&l-a>4&&t(n,s,r,a,o,l)}}var C0=(i,e)=>i[0]<e[2]&&i[2]>e[0]&&i[1]<e[3]&&i[3]>e[1];function tS(i,e,t=8,n){return Jt(64,256,(s,r,o)=>{s.fillStyle=i,s.fillRect(0,0,r,o);for(let a=0;a<t;a++)if(s.fillStyle=e,s.fillRect(0,a*o/t,r,o/t*.4),n){s.fillStyle=n;for(let l=0;l<4;l++)(a*7+l*3)%5<2&&s.fillRect(l*16+3,a*o/t+o/t*.5,10,o/t*.35)}})}function nS(i){let e=i.bounds,t=[[-402,20],[-201,18],[0,24],[100,18],[201,30],[410,26],[620,44]],n=[[-560,26],[-402,18],[-302,24],[-201,20],[0,20],[201,20],[402,20],[520,20]],s=[[-1180,18],[-1005,18],[-864,14],[-804,16],[-655,0]],r=[-655,-585];i.waterRect(680,-3e3,3e3,3e3,"#2f7fa6"),i.waterRect(-3e3,r[0],680,r[1],"#2c6a8a"),i.rect(642,e[1],680,e[3],.03,"#d9cdb2","#cdbf9f"),i.plaza(645,-540,676,400,null,10);for(let[w,F]of t)Zi(i,w,F,r[1],e[3]);for(let[w,F]of n)w===-201||w===0||w===201?(Fi(i,w,F,e[0],186),Fi(i,w,F,423,598)):w===402?(Fi(i,w,F,e[0],186),Fi(i,w,F,423,620)):Fi(i,w,F,e[0],642);Rh(i,t.filter(([w])=>w<=201),n.filter(([w])=>w!==520));let o=[[-402,20],[-201,18],[0,24],[100,18],[201,30],[330,16],[410,26],[620,44]];for(let[w,F]of o)Zi(i,w,F,e[1],r[0]);for(let[w,F]of s)F&&Fi(i,w,F,e[0],642);Rh(i,o.filter(([w])=>w<=410),s.filter(([,w])=>w));for(let[w,F]of o)i.bridge(w-F/2,r[0],w+F/2,r[1]);let a=Pe("#d8cdb4");for(let w of[184,218])for(let F of[-660,-580])rt(i,w-3,F-3,w+3,F+3,0,9,a);i.plaza(e[0],-585,642,-577,"#b9ab90",26,"#b9ab90");for(let w=-440;w<640;w+=22)i.prop("tree",w,-581,0,.7);for(let w=-430;w<640;w+=40)i.prop("bench",w,-579,Math.PI);let l={};i.park(216+mn,-290+mn,397-mn,191-mn,{trees:0,plaza:!1,color:"#62a04a"}),i.plaza(220,-285,300,-150,"#c9c3b6",34,"#c9c3b6");let c=new Rn({color:"#e8ecf2",metalness:1,roughness:.06});i.reflective=[c],Ve(i,new $e(6.5,7,.8,40),Pe("#9aa3ad"),262,.4,-215),Ve(i,new sn(5.2,.85,20,64),c,262,6.6,-215,0,.35,0),Ve(i,new ft(1.7,40,20),c,262,6.6,-215),i.cfg.night&&Ve(i,new sn(4.25,.12,8,64),Ki("#ffc46b"),262,6.6,-215,0,.35,0),i.addBox(255.5,-221.5,268.5,-208.5,.8,0),i.addBox(260.5,-217,263.5,-213,12.6,.8),i.mapRect(255,-222,269,-208,"#dfe6ee"),l.bean=[262,12.7,-215];let h=new Rn({color:"#d6dbe2",metalness:.9,roughness:.25});i.reflective.push(h),rt(i,304,-282,322,-242,0,1.5,Pe("#8a7a66")),rt(i,300,-286,306,-238,0,12,Pe("#b6ab9a"));for(let w=0;w<9;w++){let F=Ve(i,new sn(10+w*1.3,.35,4,18,Math.PI*(.55+w%3*.15)),h,304,16+w%4,-262+(w-4)*4.2,0,Math.PI/2+(w%2?.3:-.3),w*.5);F.castShadow=!1}i.park(324,-296,396,-150,{y:.045,trees:0,plaza:!0,people:22,color:"#6fb354"});let u=[];for(let w=330;w<=392;w+=15.5)u.push(new $e(.4,.4,150,6).rotateX(Math.PI/2).translate(w,19,-223));for(let w=-290;w<=-156;w+=16.5)u.push(new $e(.4,.4,66,6).rotateZ(Math.PI/2).translate(361,19,w));for(let w of u){let F=Ve(i,w,h);F.castShadow=!1}for(let[w,F]of[[328,-292],[394,-292],[328,-154],[394,-154]])rt(i,w-1,F-1,w+1,F+1,0,19,Pe("#9aa2ab"));let f=Jt(128,256,(w,F,K)=>{let G=w.createLinearGradient(0,0,0,K);G.addColorStop(0,"#1b3a5c"),G.addColorStop(1,"#0d1f33"),w.fillStyle=G,w.fillRect(0,0,F,K),w.fillStyle="#7cf2c8";let q=6;["..####..",".######.","########",".#.#.#..","..#..#.."].forEach((ae,Ce)=>[...ae].forEach((Z,pe)=>{Z==="#"&&w.fillRect(40+pe*q,60+Ce*q,q-1,q-1)})),w.fillStyle="rgba(255,230,120,.9)";for(let ae=0;ae<18;ae++)w.fillRect(ae*37%120+4,120+ae*53%120,4,4);w.fillStyle="rgba(255,255,255,.10)";for(let ae=0;ae<K;ae+=6)w.fillRect(0,ae,F,2)},!1);for(let w of[40,160]){rt(i,236,w-3.5,252,w+3.5,0,15,new Bt({color:"#cfe0e8",emissive:"#203038"}));let F=new ke(new Vn(14,14),new ut({map:f}));F.position.set(244,7.5,w+(w<100?3.55:-3.55)),F.rotation.y=w<100?0:Math.PI,i.root.add(F)}i.rect(236,44,252,156,.05,"#2b2f36","#2b2f36"),i.rect(237,46,251,154,.07,"#6fa8c8",!1),i.plaza(222,30,300,175,null,18),i.rect(320,20,395,180,.04,"#6a8f3e","#557a33");for(let w=0;w<60;w++)i.rect(...(()=>{let F=i.rand(322,390),K=i.rand(22,176);return[F,K,F+3,K+3]})(),.05,i.pick(["#8a5fc0","#d96aa0","#e8c94a","#7a4aa0"]),!1);let d=Pe("#cfc6ae"),p=Pe("#b3a98f");rt(i,222,226,330,398,0,13,d),rt(i,214,268,222,356,0,1.2,p),rt(i,218,268,222,356,1.2,2.4,p);for(let w=274;w<=350;w+=9.5)rt(i,218,w-.8,220,w+.8,2.4,11,d);rt(i,216,266,224,358,11,13,p);let x=new ar;x.moveTo(-30,0),x.lineTo(30,0),x.lineTo(0,6),x.lineTo(-30,0),Ve(i,new ao(x,{depth:6,bevelEnabled:!1}),d,216,13,312,0,-Math.PI/2,0),i.mapBuilding(214,226,330,398);let m=Pe("#5f6346");for(let w of[262,362])rt(i,205,w-2,213,w+2,0,2.2,p),Ve(i,new Ge(5,1.8,1.8),m,209,3.3,w),Ve(i,new ft(1.2,10,8),m,206.8,4.4,w),Ve(i,new Ge(1,.8,.9),m,205.6,4.2,w);i.plaza(203,262,216,365,null,10),rt(i,340,300,402,398,0,14,Pe("#eef1f2")),Ve(i,new Ge(70,.6,104),Pe("#f6f7f8"),371,14.6,349),i.addBox(336,297,406,401,14.9,14.3),i.mapBuilding(340,300,402,398),l.coil=[276,13.6,312],i.building(118,-290,182,-213,30,{color:"#d9c9a3",style:"masonry",setback:!1}),i.building(226,-470,262,-420,183,{color:"#bdb6a8",style:"masonry",setback:!1}),Ve(i,new $e(.6,.8,40,6),Pe("#ddd"),244,203,-445);let g=i.building(268,-480,304,-432,230,{color:"#c2bdb6",style:"glass",setback:!1});for(let w=0;w<4;w++){let F=3+w*3.5;i.boxMesh(268+F,-480+F,304-F,-432-F,230+w*9,239+w*9,"#c2bdb6","flat")}wh(i,286,-456,6,266,40,Pe("#c2bdb6")),i.building(342,-480,398,-424,346,{color:"#f2f1ea",style:"masonry",setback:!1}),i.building(454,-545,500,-508,363,{color:"#7fb3d6",style:"glass",setbackChance:1}),i.building(440,-480,476,-436,262,{color:"#d6e2ea",style:"glass",setback:!1}),i.building(520,-540,600,-500,190,{color:"#9fb2c6",style:"glass"}),i.building(520,-470,600,-420,150,{color:"#a9bccf",style:"glass"}),i.park(426,-390,598,-320,{trees:10,people:8}),i.building(-46,-390,-14,-330,21,{color:"#c9a58a",style:"masonry",setback:!1,rooftop:!1}),Ve(i,new Ge(2,.6,26),Ki("#ffd86b"),-12,6.2,-360);let M=bs(i,"PALACE",-11,15,-360,3.2,17,Math.PI/2,{vertical:!0,fg:"#fff3c4",bg:"#c01e1e",glow:"#ffe08a",fs:72}).clone();M.rotation.y=0,M.position.set(-12.5,15,-358.5),M.scale.set(.5,1,1),i.root.add(M);let S=Pe("#3f4a3c");for(let w=-402;w<=e[3];w+=18)for(let F of[91,109])rt(i,F-.5,w-.5,F+.5,w+.5,0,6,S);rt(i,92,-409,108,e[3],6,6.8,S);for(let w=e[0];w<=92;w+=18)for(let F of[-411,-393])rt(i,w-.5,F-.5,w+.5,F+.5,0,6,S);rt(i,e[0],-410,92,-394,6,6.8,S);let E=Pe("#c9ced6");for(let w=0;w<4;w++){let F=60+w*15;rt(i,95.5,F,99.5,F+14.2,6.8,10.3,E),Ve(i,new Ge(4.05,.9,13.6),Pe("#2a3440"),97.5,9.1,F+7.1)}let _=new Bt({map:tS("#e9e6dc","#a9a59a",6)});_.map.repeat.set(4,22);for(let w of[-140,-84])Ve(i,new $e(16,16,179,20),_,w,89.5,-715),i.addBox(w-13,-728,w+13,-702,179),i.mapRect(w-16,-731,w+16,-699,"#2b3240");let v=[[22,-738,82,-668,100],[28,-732,76,-674,220],[34,-726,70,-680,360]],b=0;for(let[w,F,K,G,q]of v)i.boxMesh(w,F,K,G,b,q,"#a8b4c0","glass"),b=q;Ve(i,new $e(.8,1.4,63,6),Pe("#ccd"),52,391,-703),i.mapBuilding(22,-738,82,-668);let P="#f4f1e8";i.building(122,-735,186,-665,62,{color:P,style:"masonry",setback:!1,rooftop:!1}),i.boxMesh(160,-712,182,-690,62,110,P,"masonry"),i.boxMesh(164,-708,178,-694,110,124,P,"flat"),Ve(i,new $e(3,5,10,8),Pe(P),171,129,-701);let C=Jt(64,64,w=>{w.fillStyle="#fff",w.beginPath(),w.arc(32,32,30,0,7),w.fill(),w.strokeStyle="#222",w.lineWidth=3,w.stroke(),w.beginPath(),w.moveTo(32,32),w.lineTo(32,12),w.moveTo(32,32),w.lineTo(46,38),w.stroke()},!1);for(let[w,F,K]of[[171,-689.9,0],[171,-712.1,Math.PI],[182.1,-701,Math.PI/2],[159.9,-701,-Math.PI/2]]){let G=new ke(new li(4,20),new ut({map:C}));G.position.set(w,100,F),G.rotation.y=K,i.root.add(G)}i.building(122,-800,186,-742,52,{color:P,style:"masonry",setback:!1});let L="#d9cdb0";i.building(216,-790,270,-702,112,{color:L,style:"masonry",setback:!1,rooftop:!1}),i.boxMesh(230,-760,256,-732,112,132,L,"masonry");for(let[w,F]of[[230,-760],[256,-760],[230,-732],[256,-732],[243,-760],[243,-732],[230,-746],[256,-746]])i.boxMesh(w-1.2,F-1.2,w+1.2,F+1.2,112,140,L,"flat",{collide:!1}),wh(i,w,F,2.4,140,6,Pe(L));i.plaza(216,-698,272,-662,"#c9c1b0",5,"#c9c1b0"),i.building(318,-800,360,-700,191,{color:"#e2d7bf",style:"masonry",setbackChance:1});let R=[[214,-302,642,201],[214,210,642,520],[118,-290,182,-213],[216,-490,410,-420],[430,-560,642,-310],[-46,-390,-14,-330],[-160,-740,-60,-690],[20,-740,84,-665],[118,-805,190,-660],[214,-800,275,-660],[310,-805,365,-695]],U=(w,F,K,G,q,Q,ae={})=>{R.some(Ce=>Ce[0]<=w+1&&Ce[2]>=K-1&&Ce[1]<=F+1&&Ce[3]>=G-1)||i.block(w,F,K,G,{hMin:q,hMax:Q,lot:[18,36],depth:30,avoid:(Ce,Z,pe,Re)=>R.some(Xe=>C0([Ce,Z,pe,Re],Xe)),...ae})};Hf(t,n,(w,F,K,G,q,Q)=>{let ae=(K+q)/2;if(ae>214){Q<-302&&U(K,G,q,Q,40,160);return}U(K,G,q,Q,ae>150?35:45,ae>150?110:230,{people:ae>150?90:40})}),Hf(o,s,(w,F,K,G,q,Q)=>{let ae=(K+q)/2;ae>420||U(K,G,q,Q,30,ae>150&&ae<300?140:180,{people:ae>150&&ae<260?70:30})}),i.block(434,-1170,598,-1018,{hMin:40,hMax:200}),i.block(434,-995,598,-876,{hMin:40,hMax:180}),i.block(434,-856,598,-680,{hMin:30,hMax:170}),i.park(423+mn,-290+mn,598-mn,191-mn,{trees:45,people:14,color:"#6ba851"}),i.rect(450,-240,570,-80,.04,"#9aa3ab",!1),i.park(334,210,598,520,{trees:40,people:10}),i.park(214,402,330,520,{trees:10,people:4});for(let w=-1170;w<500;w+=14)w>r[0]-4&&w<r[1]+4||(i.prop("tree",183,w,0,.75),(w<-310||w>400)&&i.prop("tree",219,w,0,.75));i.lamps(186-.1,-1170,216,-660,34),i.lamps(186,-560,216,500,34);for(let[w,F]of t.slice(0,4))i.parkCars(w-F/2,-545,w+F/2,500,.22);for(let[w,F]of n.slice(1,7))i.parkCars(e[0],w-F/2,185,w+F/2,.22);let I=[[0,0,442],[1,0,368],[2,0,270],[0,1,442],[1,1,442],[2,1,330],[0,2,270],[1,2,368],[2,2,207]];for(let[w,F,K]of I)i.boxMesh(-830+w*23,330+F*23,-830+(w+1)*23,330+(F+1)*23,0,K,"#2a2c30","glass",{collide:!1});for(let w of[12,36])Ve(i,new $e(.8,1.2,85,6),Pe("#eee"),-830+w,484,352);Ve(i,new $e(20,33,344,4),Pe("#2a2a2e"),201,172,-1820,0,Math.PI/4,0);for(let w of[-6,6])Ve(i,new $e(.6,1,90,6),Pe("#ddd"),201+w,389,-1820);Ve(i,new Ge(1e3,6,55),Pe("#c9b79c"),1250,3,-1055);let O=Ve(i,new sn(30,.9,6,40),Pe("#e8e8e8"),1e3,38,-1055,0,Math.PI/2,0);for(let w=0;w<12;w++)Ve(i,new $e(.3,.3,60,4),Pe("#e8e8e8"),1e3,38,-1055,w*Math.PI/12,0,0);return O.userData.dynamic=!0,i.anim.push(w=>{O.rotation.x=w*.05}),Eh(i,e,600,160,30,230,i.cfg.palette.masonry.concat(i.cfg.palette.glass),[[680,-3e3,3e3,3e3]]),{spawn:[243,0,-675,0],goal:{pos:l.coil,label:"Gravity coil"},log:l.bean,hums:{places:[{id:"bridge",name:"The bridge tower",pos:[218,9,-580],line:Ro.bridge},{id:"palace",name:"The PALACE roof",pos:[-30,21,-360],line:Ro.palace},{id:"train",name:"The L train",pos:[97.5,10.3,97],line:Ro.train},{id:"lake",name:"The lakefront",pos:[660,.05,-100],line:Ro.lake}],gate:{id:"portal",name:"The Portal",pos:[262,0,-215],r:11,ring:{pos:[262,6.6,-215],ry:.35,radius:4.2},star:[.8,.46,.42],line:Ro.portal}},hunters:[{route:[[200,260],[200,350]]},{route:[[210,345],[210,265]]},{route:[[200,300],[210,320]]},{route:[[286,58],[286,142]]},{route:[[214,-498],[214,-432],[188,-432],[188,-498]]},{route:[[306,-195],[240,-195],[240,-165],[306,-165]]},{route:[[20,-412],[-60,-412]]}],checkpoints:[[243,0,-675],[201,0,-540],[218,0,-390],[220.5,0,-236.1],[262.5,0,-70],[290,0,100],[247.5,0,207.5],[185.7,2.4,309.8]]}}function iS(i){let e=i.bounds,t=R=>-(R-42)*80.6,n=[[-810,30],[-560,28],[-280,30],[0,30],[128,24],[254,40]],s=[];for(let R=55;R>=39;R--)s.push([t(R),R===42?30:18,R]);let r=s.map(R=>[R[0],R[1]]),o=[[-386,280],[-560,-322],[-741,-1080]],a=R=>R>-322?-(386+(280-R)/602*174):-(560+(-322-R)/758*181);for(let[R,U]of n)R===254?(Zi(i,R,U,e[1],-255),Zi(i,R,U,14,e[3])):Zi(i,R,U,e[1],e[3]);for(let[R,U,I]of s){let O=[[e[0],e[2]]];if(I===41){Fi(i,R,U,e[0],-295),Fi(i,R,U,15,e[2]);continue}if(I>=43&&I<=45){Fi(i,R,U,e[0],190);continue}for(let[w,F]of O)Fi(i,R,U,w,F)}i.roadSeg(o[0][0],o[0][1],o[1][0],o[1][1],24,{color:"#8f8a86",map:"#b7aaa0",paint:!1}),i.roadSeg(o[1][0],o[1][1],o[2][0],o[2][1],22),i.roadSeg(-386,280,-430,152,22),Rh(i,n.filter(([R])=>R<200),r);for(let R=10;R>-400;R-=34){let U=a(R);i.plaza(U-11,R-16,U+11,R+16,null,9)}let l={};i.park(-261,19,-110,148,{trees:40,people:30,color:"#5f9a46",avoid:[[-230,45,-140,125]]}),i.rect(-230,45,-140,125,.04,"#6fb354",!1);let c=Pe("#ece6d9"),h=Pe("#d6cebe");rt(i,-100,26,-22,146,0,24,c),rt(i,-62,60,-22,112,24,30,h),i.mapBuilding(-100,26,-22,146);for(let R=50;R<=122;R+=6)rt(i,-21,R-.7,-19.5,R+.7,2,20,c);rt(i,-21,44,-15,128,0,2,h);for(let R of[56,116])rt(i,-14,R-2,-10,R+2,0,2.5,h),Ve(i,new Ge(1.6,1.6,3.6),Pe("#e2dccd"),-12,3.3,R),Ve(i,new ft(1,8,6),Pe("#e2dccd"),-12,4.2,R-1.6);i.plaza(-18,30,-16,140,null,8),i.building(-335,-70,-297,-18,366,{color:"#c8d6df",style:"glass",setbackChance:1});let u=i.building(-540,-62,-500,-17,111,{color:"#9aa0a6",style:"masonry",setback:!1,rooftop:!1});kf(i,u,4,14,100,3,[0,2,3]),Ve(i,new $e(.4,.5,18,6),Pe("#ccc"),-520,120,-40),Ve(i,new wi(2,1),new ut({color:"#cfe8ff"}),-520,124,-40);let f=new Bt({color:"#d0202c",emissive:"#6a0010"});for(let R=0;R<7;R++)rt(i,-578,-372-R*3.6,-560,-368-R*3.6-3.6+3.6,0,.55*(R+1),f);l.tkts=[-569,4.2,-394],Zi(i,-150,12,t(51)+9,t(48)-9,{color:"#8f8a86",paint:!1});let d="#cfc5b0",p=i.building(-262,-626,-160,-590,259,{color:d,style:"masonry",setback:!1,rooftop:!1});i.boxMesh(-262,-632,-160,-584,0,60,d,"masonry"),i.boxMesh(-250,-623,-170,-593,259,266,d,"flat"),i.building(-80,-632,-18,-614,28,{color:d,style:"masonry",setback:!1}),i.building(-80,-596,-18,-578,28,{color:d,style:"masonry",setback:!1}),i.rect(-80,-612,-18,-598,.04,"#6fa055",!1),i.plaza(-80,-611,-18,-599,null,14),i.rect(-142,-630,-92,-580,.04,"#dfeef6","#dfeef6"),i.plaza(-140,-628,-94,-582,null,22);for(let R=0;R<26;R++){let U=R/26*Math.PI*2;i.prop("flag",-117+Math.cos(U)*29,-605+Math.sin(U)*29,U,1,0,["#e8242c","#2f5fa8","#f2c230","#2fa85f","#ffffff","#7a3fb8"][R%6])}let x=new Rn({color:"#d4a52c",metalness:.9,roughness:.3});i.reflective.push(x),rt(i,-146,-610,-140,-600,0,3,Pe("#8a8a8a")),Ve(i,new wi(1.6,1),x,-143,4.4,-605,0,0,0,1.4,.7,1),Ve(i,new sn(3.5,.18,6,24),x,-143,4.5,-605,0,Math.PI/2,0);let m=Pe("#1f5a2e");for(let R=0;R<5;R++)Ve(i,new ci(7-R*1.2,7,10),m,-152,4+R*4.2,-605);Ve(i,new $e(1,1.2,3,8),Pe("#5a3a2a"),-152,1.5,-605),i.addBox(-155,-608,-149,-602,24);let g=[];for(let R=0;R<90;R++){let U=Math.random(),I=(1-U)*6.6+.3,O=Math.random()*6.28;g.push(new ft(.22,4,3).translate(-152+Math.cos(O)*I,2+U*22,-605+Math.sin(O)*I))}for(let R of g)Ve(i,R,Ki(["#ffd84a","#ff4a4a","#5ef0ff","#ffffff"][Math.floor(Math.random()*4)])).castShadow=!1;Ve(i,new Bs(1.4),Ki("#fff2a8"),-152,25.5,-605),l.crystal=[-117,.6,-605],rt(i,-16,-694,-8,-686,0,3,Pe("#7a7a7a")),Ve(i,new Ge(1.6,4,1.2),x,-12,5,-690);for(let R=0;R<3;R++)Ve(i,new sn(3,.15,6,24),x,-12,9.5,-690,R*1.05,R*.6,0);i.building(-265,-717,-200,-655,30,{color:"#c9b29a",style:"masonry",setback:!1,rooftop:!1}),Ve(i,new Ge(1.5,1.2,50),Ki("#ff2a3a"),-266,6,-686),bs(i,"ROCKET CITY",-266.2,16,-660,3.4,18,-Math.PI/2,{vertical:!0,fg:"#ff3344",bg:"#140508",glow:"#ff4455",fs:64});let y=Pe("#ebe6da");rt(i,36,-712,106,-659,0,33,y),i.mapBuilding(22,-712,106,-659);let M=new ar;M.moveTo(-26,0),M.lineTo(26,0),M.lineTo(0,14),M.lineTo(-26,0),Ve(i,new ao(M,{depth:70,bevelEnabled:!1}),Pe("#7d8a86"),36,33,-685.5,0,Math.PI/2,0);for(let R of[-707,-664])rt(i,22,R-5,34,R+5,0,62,y),wh(i,28,R,9,62,40,y);rt(i,22,-697,34,-674,0,30,y);let S=Pe("#d8cbb0");rt(i,196,-150,312,-16,0,32,S),i.mapBuilding(196,-150,312,-16);let E=Jt(256,128,R=>{R.fillStyle="#d8cbb0",R.fillRect(0,0,256,128),R.fillStyle="#3a4a58";for(let U=0;U<3;U++)R.beginPath(),R.moveTo(22+U*78,120),R.lineTo(22+U*78,50),R.arc(55+U*78,50,33,Math.PI,0),R.lineTo(88+U*78,120),R.fill();R.fillStyle="#e8d070",R.beginPath(),R.arc(128,20,12,0,7),R.fill()},!1),_=new ke(new Vn(100,30),new Bt({map:E}));_.position.set(254,15,-15.8),i.root.add(_),Ve(i,new Ge(20,7,4),Pe("#6f8a6a"),254,35,-18),i.building(212,-240,296,-168,246,{color:"#b9b4aa",style:"glass",setback:!1});let v=[[-35,610,95,680,85],[-20,620,80,670,200],[0,630,60,660,320],[15,637,45,653,350]],b=0;for(let[R,U,I,O,w]of v)i.boxMesh(R,U,I,O,b,w,"#c9bfa6","masonry",{collide:!1}),b=w;Ve(i,new $e(.8,2.5,60,6),Pe("#ddd"),30,380,645);let P=[[365,-10,415,40,180],[372,-3,408,33,230],[378,3,402,27,255]];b=0;for(let[R,U,I,O,w]of P)i.boxMesh(R,U,I,O,b,w,"#c7ccd2","masonry",{collide:!1}),b=w;for(let R=0;R<5;R++)Ve(i,new $e(10-R*2,11-R*2,9,8),new Rn({color:"#d8dde4",metalness:.9,roughness:.3}),390,259+R*8,15);Ve(i,new $e(.3,1.2,40,6),Pe("#ddd"),390,318,15);let C=[[-265,15,-10,161],[-345,-75,-290,-10],[-545,-65,-495,-12],[-582,-405,-556,-366],[-265,-642,-15,-572],[-268,-720,-195,-650],[18,-717,112,-654],[190,-255,320,-10]],L=(R,U,I,O)=>{for(let w of[U,(U+O)/2,O]){let F=a(w);if(F>R-13&&F<I+13)return!0}return!1};Hf(n,r,(R,U,I,O,w,F)=>{let K=I<-270&&w>-560&&O>-420&&F<30,G=I>-280&&w<0&&O>-730&&F<-480,q=i.block(I,O,w,F,{hMin:K?30:35,hMax:G?150:K?180:210,lot:[16,30],depth:28,skew:1.4,lowChance:.1,avoid:(Q,ae,Ce,Z)=>C.some(pe=>C0([Q,ae,Ce,Z],pe))||L(Q,ae,Ce,Z),color:G?d:void 0,people:K?80:40});K&&q.forEach((Q,ae)=>kf(i,Q,2,7,48,ae*3))});for(let[R,U]of n)i.parkCars(R-U/2,e[1],R+U/2,e[3],.22,["#f2c230","#f2c230","#f2c230","#2a2a2a","#e8e8e8","#3a4a6a"]);for(let[R,U]of n)i.lamps(R-U/2-1,e[1],R+U/2+1,e[3],40);return Eh(i,e,700,260,60,280,i.cfg.palette.masonry.concat(i.cfg.palette.glass),[[-60,600,110,700],[355,-20,425,50]]),{spawn:[-790,0,150,Math.PI/2],goal:{pos:l.crystal,label:"Nav crystal"},log:l.tkts,checkpoints:[[-790,0,150],[-667.5,0,84],[-545,0,18],[-557,0,-187],[-569,3.85,-392],[-415.3,0,-392],[-262,0,-380],[-137,0,-492.5],[-12,0,-605]]}}var br=["#f7c6d0","#bfe8e0","#fde2a6","#cfe0f8","#f9d1b0","#e3d4f3","#ffffff","#c8f0d0","#ffd6e8","#fff1c1"],A0=["#ff4fb8","#3ff0ff","#ffd84a","#7cff6a","#ff6a3a","#b67aff"],R0=["OCEAN VIEW","STARLITE","THE PALMS","CORAL","FLAMINGO","TROPICS","SEA BREEZE","MOONGLOW","PELICAN","SUNRISE","NAUTILUS","BLUE WAVE","COMET","SAND DOLLAR","MERMAID"];function sS(i,e,t,n,s,r,o){let a=br[o%br.length],l=A0[o%A0.length];i.building(e,t,n,s,r,{color:a,style:"masonry",setback:!1,rooftop:!1});for(let u=4;u<r-1;u+=3.4)i.boxMesh(n,t+1,n+.9,s-1,u,u+.25,"#ffffff","flat",{collide:!1});let c=(t+s)/2;i.boxMesh(n-1,c-1.2,n+1.4,c+1.2,0,r+5,a,"flat");let h=R0[o%R0.length];bs(i,h,n+1.45,r/2+2.5,c,1.9,Math.min(r+3,h.length*1.4),Math.PI/2,{vertical:!0,fg:l,bg:"#1a1020",glow:l,fs:56,pad:8}),Ve(i,new Ge(.25,.25,s-t-2),Ki(l),n+.2,r+.1,c).castShadow=!1,Ve(i,new Ge(.25,.25,s-t-2),Ki(l),n+.95,4.3,c).castShadow=!1}function rS(i,e,t,n,s){let r=Pe("#e8e2d6");for(let[l,c]of[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]])rt(i,e+l-.12,t+c-.12,e+l+.12,t+c+.12,0,1.9,r);rt(i,e-1.8,t-2.2,e+1.8,t+2.2,1.9,2.1,Pe("#d8d0c0"));let o=Jt(128,64,l=>{let c=n.length;n.forEach((h,u)=>{l.fillStyle=h,l.fillRect(0,u*64/c,128,64/c+1)}),l.fillStyle="rgba(255,255,255,.85)",l.fillRect(48,22,32,20)},!1),a=new ke(new Ge(3,2.4,3),new Bt({map:o}));a.position.set(e,3.3,t),a.castShadow=!0,i.root.add(a),i.addBox(e-1.5,t-1.5,e+1.5,t+1.5,4.5,2.1),Ve(i,new Ge(3.6,.25,3.6),Pe(n[0]),e,4.6,t,0,0,.12);for(let l=0;l<4;l++)rt(i,e-2.2-(l+1)*1.1,t-.8,e-1.8-l*1.1,t+.8,0,1.9-l*.45,Pe("#d8d0c0"));i.mapRect(e-2,t-2,e+2,t+2,n[0])}function oS(i){let e=i.bounds,t=f=>-(f-5)*155,n=[];for(let f=5;f<=17;f++)n.push([t(f),f===5?26:f===17?24:16,f]);let s=-1470,r=-1780,o=[[-600,14],[-520,12],[-445,12],[-370,12],[-290,20],[-115,18],[0,14]];i.waterRect(262,-4e3,4e3,4e3,"#2fa0b8"),i.rect(88,e[1],262,e[3],.02,"#f0dfb4","#ecd9a8"),i.rect(256,e[1],262,e[3],.035,"#d9c79a",!1),i.park(11,t(15)+8,86,40,{trees:0,plaza:!1,color:"#76b25a"}),i.rect(70,e[1],80,40,.04,"#e6d9c0","#e6d9c0");for(let f=30;f>t(15);f-=12)i.prop("palm",20+i.rand(-3,3),f,i.rand(0,6),i.rand(.9,1.2)),i.R()<.6&&i.prop("palm",55+i.rand(-8,8),f+6,i.rand(0,6),i.rand(.9,1.3));i.plaza(12,t(15)+10,86,30,null,26);for(let[f,d]of o)f===0?Zi(i,f,d,t(15)-8,e[3]):f===-370?Zi(i,f,d,e[1],t(12)):Zi(i,f,d,e[1],e[3]);for(let[f,d,p]of n)Fi(i,f,d,e[0],p<=15?7:-106);i.rect(-600,r-12,-298,r+12,.04,"#e9e2d4","#e9e2d4"),i.plaza(-596,r-10,-302,r+10,null,46);for(let f=-590;f<-300;f+=14)i.prop("palm",f,r,i.rand(0,6),.9);i.rect(-438,s-7,-298,s+7,.04,"#e8b4a0","#e8b4a0"),i.plaza(-436,s-6,-300,s+6,null,16),Rh(i,o,n.map(f=>[f[0],f[1]]));for(let f=20;f>e[1]+20;f-=9)i.R()<.55&&i.prop("umbrella",i.rand(110,240),f,0,1,0,i.pick(["#ff6a8a","#3fb8ff","#ffd84a","#ffffff","#7cff6a","#ff8a3a"]));for(let f=0;f>e[1];f-=90)i.plaza(100,f-40,250,f,null,9);let a=["#e8242c","#ff8a1a","#ffd84a","#2fa85f","#2f5fa8","#7a3fb8"],l=[["#ffb3c6","#ffffff"],["#7fe3d8","#ffd84a"],["#ffd84a","#ff6a3a"],["#b7a4ff","#ffffff"],["#3fb8ff","#ff6a8a"],["#7cff6a","#2f5fa8"],["#ff8a3a","#ffffff"]];for(let f=5;f<=16;f++)rS(i,172,t(f)-20,f===12?a:l[f%l.length],f);let c=Jt(256,64,f=>{f.fillStyle="#fbfbf7",f.fillRect(0,0,256,64),f.fillStyle="#2a6fa8",f.fillRect(0,52,256,8);for(let d=0;d<7;d++)f.beginPath(),f.arc(20+d*36,28,10,0,7),f.fill()},!1),h=new ke(new Ge(22,7,30),[new Bt({map:c}),new Bt({map:c}),Pe("#f2f2ee"),Pe("#f2f2ee"),new Bt({map:c}),new Bt({map:c})]);h.position.set(52,3.5,t(10)),h.castShadow=!0,i.root.add(h),i.addBox(41,t(10)-15,63,t(10)+15,7),i.mapBuilding(41,t(10)-15,63,t(10)+15),Ve(i,new $e(4,4,9,16),Pe("#f6f6f2"),63,4.5,t(10)),i.addBox(60,t(10)-4,67,t(10)+4,9),Ve(i,new Ge(.4,.4,30),Ki("#3ff0ff"),63.3,7.1,t(10)).castShadow=!1;let u=0;for(let f=0;f<n.length-1;f++){let d=n[f][0]-n[f][1]/2-mn,p=n[f+1][0]+n[f+1][1]/2+mn,x=n[f][2];for(let m=0;m<o.length-1;m++){let g=o[m][0]+o[m][1]/2+mn,y=o[m+1][0]-o[m+1][1]/2-mn;if(o[m][0]===-115){if(x>=15){i.block(g,p,90,d,{hMin:25,hMax:80,color:void 0,palette:br,lot:[30,50],depth:40});continue}for(let v=p;v<d-6;){let b=Math.min(i.rand(22,36),d-v);if(b<10)break;sS(i,y-30,v+.8,y,v+b-.8,i.rand(11,18),u++),i.R()<.8&&i.building(g,v+1,y-34,v+b-1,i.rand(9,26),{color:i.pick(br),style:"masonry",setback:!1}),v+=b}i.loops.push({r:[g-2.5,p-2.5,y+2.5,d+2.5],n:120});for(let v=p+4;v<d-4;v+=7)i.R()<.6&&i.prop("umbrella",y+3.2,v,0,.7,0,i.pick(["#ffffff","#ff6a8a","#3fb8ff","#ffd84a"]));i.plaza(y+1,p,y+4,d,null,6);continue}if(o[m+1][0]===0)continue;let M=p<s+20&&d>s-20||p<r+30&&d>r-30,S=o[m][0]===-290;if(p<r&&d>r&&g<-298){i.block(g,p,y,r-12-mn,{hMin:7,hMax:16,palette:br,color:void 0,lot:[14,24],depth:24,people:30}),i.block(g,r+12+mn,y,d,{hMin:7,hMax:16,lot:[14,24],depth:24,people:30});continue}if(p<s&&d>s&&g<-298&&y>-440){i.block(g,p,y,s-7-mn,{hMin:8,hMax:12,color:"#f2b8a4",lot:[12,20],depth:20}),i.block(g,s+7+mn,y,d,{hMin:8,hMax:12,color:"#f7c9b0",lot:[12,20],depth:20});continue}let E=S?30:o[m][0]===-600||o[m][0]===-520?14:16;i.block(g,p,y,d,{hMin:S?9:7,hMax:E,lot:S?[18,32]:[14,22],depth:S?30:20,color:M?"#f4bba6":void 0,people:S?60:20,lowChance:.3}).forEach(v=>{v.h<16&&i.R()<.35&&i.prop("palm",i.rand(v.x0,v.x1),v.z1+2.5,i.rand(0,6),.8)})}}i.lamps(-8,e[1],8,e[3],30);for(let[f,d]of o.slice(0,6))i.parkCars(f-d/2,e[1],f+d/2,e[3],.18,["#ff6a8a","#3fb8ff","#ffffff","#ffd84a","#2a2a2a","#b7a4ff","#7fe3d8"]);return Eh(i,e,500,90,25,140,br,[[262,-4e3,4e3,4e3]]),{spawn:[40,0,-15,Math.PI],goal:{pos:[172,4.75,t(12)-20],label:"Power core"},log:[52,9.3,t(10)],checkpoints:[[40,0,-15],[17.5,0,-240],[-5,0,t(8)],[37.5,0,-605],[80,0,t(10)+30],[140,0,t(11)],[140,0,t(12)]]}}function I0(i,e){for(let t=0;t<e;t++){let n=i.rand(i.bounds[0],i.bounds[2]),s=i.rand(i.bounds[1],i.bounds[3]);i.props.sage=i.props.sage||[],i.props.sage.push({x:n,y:0,z:s,rot:i.rand(0,6),s:i.rand(.6,1.4)})}for(let t=0;t<e/8;t++)i.prop("joshua",i.rand(i.bounds[0],i.bounds[2]),i.rand(i.bounds[1],i.bounds[3]),i.rand(0,6),i.rand(.8,1.4));for(let t=0;t<e/10;t++){let n=i.rand(i.bounds[0],i.bounds[2]),s=i.rand(i.bounds[1],i.bounds[3]),r=i.rand(.6,2.2);i.prop("rock",n,s,i.rand(0,6),r),i.addBox(n-r,s-r*.8,n+r,s+r*.8,r*.7)}w0(i,0,0,1300,1900,34,["#b48a6a","#9a7a66","#a8826e","#8a6e62","#c29a76"])}function aS(i){I0(i,900);let e=[[-900,-260],[900,240]];i.roadSeg(e[0][0],e[0][1],e[1][0],e[1][1],11,{color:"#4a4a4e"});let t=a=>-260+(a+900)/1800*500;i.roadSeg(-120,t(-120),-200,520,8,{color:"#b89c74",map:"#c9b08a",paint:!1}),i.roadSeg(-200,520,-250,690,8,{color:"#b89c74",map:"#c9b08a",paint:!1});let n=Pe("#8a5a3a");rt(i,-40,t(-40)-48,4,t(-40)-26,0,4.4,n),i.mapBuilding(-40,t(-40)-48,4,t(-40)-26),Ve(i,new Ge(46,.4,24),Pe("#6a4a32"),-18,4.6,t(-40)-37),bs(i,"EARTHLINGS WELCOME",-18,6.6,t(-40)-25.6,14,2.2,0,{fg:"#ffe9a0",bg:"#3a2412",fs:56,glow:"#ffcc55"}),i.plaza(-50,t(-40)-24,20,t(-40)-8,"#b5a080",16,"#b5a080"),rt(i,10,t(10)-22,13,t(10)-14,0,2.6,Pe("#c8c4b8")),Ve(i,new $e(.2,.2,9,6),Pe("#444"),11.5,5,t(10)-12,-.6,0,0),Th(i,11.5,6.6,t(10)-7,3,.3,{lights:"#ffd84a"});for(let a=0;a<12;a++){let l=i.rand(30,320),c=t(l)-i.rand(30,160),h=i.rand(5,9),u=i.rand(14,20);rt(i,l,c,l+h,c+u,0,3.3,Pe(i.pick(["#e8e4da","#d9d2c2","#c9c2b0","#e2dccd"]))),i.mapBuilding(l,c,l+h,c+u),i.loops.push({r:[l-3,c-3,l+h+3,c+u+3],n:2})}for(let a=0;a<10;a++)i.prop("car",i.rand(-48,15),t(0)-i.rand(10,22),i.rand(0,6),1,0,i.pick(["#e8e8e8","#8a4a2a","#3a4a6a","#c8b070"]));let s=180,r=t(180)-12;rt(i,s-3.2,r-.2,s-2.8,r+.2,0,3.4,Pe("#555")),rt(i,s+2.8,r-.2,s+3.2,r+.2,0,3.4,Pe("#555")),bs(i,"EXTRATERRESTRIAL HWY",s,3.6,r+.25,7,1.6,0,{fg:"#fff",bg:"#5a3a22",fs:54,lit:!1,border:"#fff"}),bs(i,"EXTRATERRESTRIAL HWY",s,3.6,r-.25,7,1.6,Math.PI,{fg:"#fff",bg:"#5a3a22",fs:54,lit:!1,border:"#fff"});for(let a=-780;a<=780;a+=40)rt(i,a-.15,519.85,a+.15,520.15,0,1.6,Pe("#ff7a1a"));for(let a of[-420,-320,-80,40])bs(i,"RESTRICTED AREA  NO TRESPASSING",a,1.8,518,6,1.4,Math.PI,{fg:"#c01818",bg:"#f2efe6",fs:40,lit:!1,border:"#c01818"});for(let a=-350;a<=-50;a+=4)Math.abs(a+200)>6&&rt(i,a-2,519.9,a+2,520.1,0,2.9,Pe("#9aa0a6"));i.mapRect(-350,519,-50,521,"#9aa0a6"),rt(i,-192,505,-184,512,0,3,Pe("#d8d2c2")),i.prop("car",-170,470,.8,1,0,"#f2f2f2"),i.prop("car",120,470,-.4,1,0,"#f2f2f2"),i.plaza(-185,470,-150,500,null,3),i.plaza(110,455,135,485,null,2),i.poly(Array.from({length:16},(a,l)=>[520+Math.cos(l/16*6.283)*9,-560+Math.sin(l/16*6.283)*9]),.03,"#9c7c5a","#9c7c5a");for(let a=0;a<14;a++){let l=a/14*6.283;i.prop("rock",520+Math.cos(l)*16,-560+Math.sin(l)*16,l,i.rand(.6,1.1))}i.poly([[-330,640],[-170,640],[-150,760],[-350,760]],.03,"#c4a67e","#c4a67e");let o=Th(i,-250,1.5,700,9,.22,{lights:"#3a5a60"});return i.addBox(-258,692,-242,708,3.2),{spawn:[520,0,-560,Math.PI*.85],goal:{pos:[-250,.5,688],label:"The ship",radius:13},hunters:[{route:[[-296,656],[-204,656]]},{route:[[-250,726],[-250,648]]}],log:[180,0,t(180)-9],checkpoints:[[520,0,-560],[255,0,-293.4],[7.3,0,-16.8],[-85,0,136.6],[-160,0,300],[-200,0,490]],ship:o}}function lS(i){I0(i,600),i.poly([[-760,-760],[760,-760],[700,-260],[200,-180],[-500,-230],[-760,-300]],.025,"#e2d8c2","#e2d8c2"),i.road(-30,-680,30,640,{color:"#3a3a3e",paintColor:"#f2f2f2"});for(let l=-670;l<640;l+=30)for(let c of[-30.5,30.5])Ve(i,new Ge(.6,.3,.6),Ki(l<-600?"#3aff6a":"#fff2c8"),c,.2,l).castShadow=!1;i.road(-200,-40,-30,-20,{paint:!1}),i.road(-200,180,-30,200,{paint:!1}),i.road(-560,-40,-200,420,{color:"#4a4a4e",paint:!1});let e=Pe("#d8dbe0"),t=Pe("#9aa2ac"),n=[];for(let l=0;l<6;l++){let c=-20+l*70,h=-190,u=-130;rt(i,h,c,u,c+50,0,18,e),i.mapBuilding(h,c,u,c+50),Ve(i,new Vn(44,15),t,u+.1,7.5,c+25,0,Math.PI/2,0),bs(i,String(13+l),u+.2,16,c+25,5,2.6,Math.PI/2,{fg:"#1a1a1a",bg:"#d8dbe0",fs:80,lit:!1}),n.push([h,c])}for(let l=0;l<4;l++){let c=40+l*90;i.building(-330,c,-240,c+50,i.rand(10,18),{color:"#cbbf9f",style:"masonry",setback:!1}),i.loops.push({r:[-333,c-3,-237,c+53]})}for(let l=0;l<3;l++){let c=-40+l*80;i.building(-520,c,-440,c+40,12,{color:"#bfb59a",style:"masonry",setback:!1})}rt(i,-110,470,-100,480,0,30,Pe("#c9c2b0")),Ve(i,new Ge(14,6,14),new ut({color:"#3a9a7a"}),-105,33,475),i.addBox(-112,468,-98,482,36,30);for(let[l,c]of[[220,80],[260,300]]){rt(i,l-1,c-1,l+1,c+1,0,12,Pe("#9aa0a6"));let h=Ve(i,new ft(7,16,8,0,Math.PI*2,0,Math.PI/3),Pe("#e8e8e8",{side:ln}),l,14,c,-1.1,0,0);h.userData.dynamic=!0,i.anim.push(u=>{h.rotation.y=u*.4})}let s=new ut({color:"#fff2c8",transparent:!0,opacity:.32,depthWrite:!1,blending:Mn}),r=new ut({color:"#fff2c8",transparent:!0,opacity:.08,depthWrite:!1,blending:Mn,side:ln}),o=[[-125,0],[-125,140],[-125,280],[-125,420],[60,-380],[180,-380],[60,-480],[180,-480],[120,-330],[-220,300],[-60,520]];for(let[l,c]of o){i.prop("flood",l,c,0);let h=new ke(new li(16,24),s);h.rotation.x=-Math.PI/2,h.position.set(l,.08,c+6),i.root.add(h);let u=new ke(new ci(16,9,20,1,!0),r);u.position.set(l,4.5,c+4),i.root.add(u)}let a=Th(i,120,2.2,-430,9,.02,{lights:"#3ff0ff"});i.addBox(111,-439,129,-421,3.4);for(let l=0;l<6;l++){let c=l/6*6.283,h=120+Math.cos(c)*34,u=-430+Math.sin(c)*34;rt(i,h-4,u-3,h+4,u+3,0,3,Pe("#f2f2ee"))}i.plaza(80,-470,160,-390,null,26);for(let l=0;l<14;l++)i.prop("car",i.rand(-520,-350),i.rand(-60,420),i.rand(0,6),1,0,i.pick(["#f2f2f2","#2a2a2a","#6f7a52"]));return i.plaza(-200,-40,-40,420,null,26),i.plaza(-120,440,-60,520,null,8),{spawn:[380,0,740,Math.PI*1.15],goal:{pos:[120,.5,-418],label:"The ship",radius:14},log:[-160,18.4,375],checkpoints:[[380,0,740],[160,0,650],[-60,0,560],[-85,0,380],[-110,0,200],[-35,0,0],[40,0,-200]],ship:a}}var Ah={masonry:["#c9b9a0","#b8a68c","#a8977f","#d6c8b0","#9b8a76","#c2b5a5","#8d7b6a","#d8d0c4","#b3a18a","#7f6d5d"],glass:["#8fb0c8","#a9bccf","#7f98ad","#b8c8d6","#6d8aa0","#9ab0c0"]},qn=[{id:"nevada",name:"Nevada",place:"Rachel, NV \xB7 Extraterrestrial Highway",bounds:[-800,-800,800,800],seed:51,groundColor:"#d6b98d",outerGround:"#cfae80",mapGround:"#d6b98d",mapRoad:"#4a4a4e",asphalt:"#4a4a4e",palette:Ah,light:{sky:["#2f6fca","#a9cdef","#e5d2ae"],sunDir:[.45,.85,.35],sun:["#fff1d8",2.7],hemi:["#d2e6ff","#b8976a",1.35],fog:"#dbe5ee",fogNear:350,fogFar:2400},civ:{count:34,visR:30,panicMax:40,palette:{shirt:["#e8e8e8","#3a6fd1","#d94c4c","#6f7a52","#f2c230","#8a5a3a"],pants:["#2c3550","#6f6a52","#3b3b3b","#a8956c"]}},build:aS},{id:"chicago",name:"Chicago",place:"Millennium Park \xB7 Michigan Ave \xB7 the river",bounds:[-460,-1190,720,520],seed:312,groundColor:"#858298",outerGround:"#747188",mapGround:"#c9c6be",mapRoad:"#5b6270",asphalt:"#6a6570",palette:Ah,night:!0,winLit:.95,winColor:"#ffc27a",lampHeads:!0,treeTint:[.6,1,3.4],light:{sky:["#4650bc","#dc9484","#a87a94"],sunDir:[-.8,.3,.35],sunDisk:"#000000",sun:["#ffb98a",1.8],hemi:["#a4acff","#9a86a8",3],fog:"#9c82b0",fogNear:220,fogFar:1700},look:{envAt:[201,16,-620],stoneColors:["#cfc6ae","#b3a98f","#d8cdb4","#b6ab9a"]},day:{look:null,groundColor:"#b9b6ae",outerGround:"#a9a69e",asphalt:void 0,night:!1,winLit:0,winColor:void 0,lampHeads:!1,treeTint:null,light:{sky:["#2f6fd0","#9dc8f0","#dfe9f3"],sunDir:[.5,.72,.45],sun:["#fff0d6",2.5],hemi:["#d6e8ff","#8a8a80",1.25],fog:"#c8dcec",fogNear:280,fogFar:1900}},civ:{count:230,visR:22,panicMax:33},build:nS},{id:"nyc",name:"New York",place:"Times Square \xB7 Bryant Park \xB7 Rockefeller Center",bounds:[-870,-1080,330,300],seed:212,waterTowers:.3,groundColor:"#aeaaa4",outerGround:"#9a968f",mapGround:"#bdb9b2",palette:Ah,winLit:.35,light:{sky:["#34457f","#ee9f66","#f2bc8c"],sunDir:[-.72,.22,.4],sun:["#ffbe78",2.4],hemi:["#b8c4f0","#8a7a6a",1.75],fog:"#cf9e86",fogNear:220,fogFar:1500},civ:{count:290,visR:20,panicMax:26},build:iS},{id:"miami",name:"Miami",place:"South Beach \xB7 Ocean Drive \xB7 Lincoln Road",bounds:[-640,-1900,300,60],seed:305,groundColor:"#d8d2c4",outerGround:"#cfc6b4",mapGround:"#ddd6c6",palette:{masonry:br,glass:["#bfe8e0","#cfe0f8","#a8d8e8"]},winLit:.4,light:{sky:["#4a5fa8","#f7a070","#f8c89a"],sunDir:[-.86,.16,.2],sun:["#ffb070",2.4],hemi:["#bcc4f0","#c9a080",1.25],fog:"#f0b898",fogNear:240,fogFar:1700},civ:{count:220,visR:24,panicMax:33,palette:{shirt:["#ff6a8a","#3fb8ff","#ffffff","#ffd84a","#7cff6a","#ff8a3a","#b67aff","#f2f2f2","#2a2a2a"],pants:["#f2f2f2","#2c3550","#d9c7a0","#3fb8ff","#ff6a8a"]}},build:oS},{id:"area51",name:"Area 51",place:"Groom Lake, NV \xB7 after dark",bounds:[-800,-800,800,800],seed:5151,night:!0,winLit:.9,groundColor:"#bfae8c",outerGround:"#b3a280",mapGround:"#bfae8c",mapRoad:"#3a3a3e",asphalt:"#3a3a3e",palette:Ah,light:{sky:["#050918","#16204a","#262a44"],stars:!0,moon:"#f2f0ff",moonDir:[.35,.55,-.6],sunDir:[.35,.55,-.6],sunDisk:"#000000",sun:["#a8bcff",1.7],hemi:["#6a7ac0","#5a4a30",1.7],fog:"#121a34",fogNear:160,fogFar:1300},civ:{count:95,visR:24,panicMax:40,palette:{shirt:["#f2f2f2","#f2f2f2","#c8b68a","#6f7a52","#2b3a55"],pants:["#2b2b2b","#6f6a52","#c8b68a"],hair:["#1c1a18","#3b2a1e","#6b6b6b","#c9a36a"]}},build:lS}];function P0(i){for(let t of i.children)t.isGroup&&P0(t);let e=new Map;for(let t of[...i.children])t.isMesh&&(t.updateMatrix(),(e.get(t.material)||e.set(t.material,[]).get(t.material)).push(t));for(let[t,n]of e){if(n.length<2)continue;let s=n.map(a=>{let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();return l.applyMatrix4(a.matrix),l}),r=bo(s,!1);if(!r)continue;let o=new ke(r,t);o.castShadow=!0,i.add(o);for(let a of n)i.remove(a),a.geometry.dispose()}}var $t={skin:"#93cf3a",spot:"#5e9b2b",hoodie:"#c8322b",hoodieDark:"#9a231f",stripe:"#f2ebe3",tee:"#efe6da",denim:"#3b4766",denimDark:"#2a3350",glove:"#26262c",shoe:"#f1ece4",shoeDark:"#2d2a2e",shoeRed:"#b8312a",pack:"#6e5641",packDark:"#4a3a2c",glow:"#3ff0ff",brow:"#4a2f1f",eye:"#ffffff",iris:"#262a36",mouth:"#5a1720",tongue:"#e8737a"};function Pt(i,e={}){let t=new Rn({color:i,roughness:e.r??.75,metalness:e.m??0,emissiveIntensity:e.ei??1,map:e.map||null});return e.e&&(t.emissive=new re(e.e)),t}function Le(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0,c=1,h=1,u=1){let f=new ke(e,t);return f.position.set(n,s,r),f.rotation.set(o,a,l),f.scale.set(c,h,u),f.castShadow=!0,i.add(f),f}function cS(){return Jt(512,256,(i,e,t)=>{i.fillStyle=$t.skin,i.fillRect(0,0,e,t);let n=(()=>{let s=11;return()=>(s=s*16807%2147483647)/2147483647})();for(let s=0;s<46;s++){let r=Math.pow(n(),1.5)*t*.55,o=n()*e,a=5+n()*11;r>t*.32&&Math.abs(o-e*.25)<e*.12||(i.fillStyle=n()<.5?$t.spot:"#6aa833",i.globalAlpha=.35+n()*.3,i.beginPath(),i.ellipse(o,r,a*1.3,a,n()*3,0,Math.PI*2),i.fill())}i.globalAlpha=.35,i.fillStyle="#e88b6a";for(let s of[e*.19,e*.31])i.beginPath(),i.ellipse(s,t*.58,20,12,0,0,Math.PI*2),i.fill();i.globalAlpha=1},!1)}function hS(){return Jt(64,80,i=>{i.fillStyle=$t.tee,i.fillRect(0,0,64,80);let e=(t,n,s)=>{i.fillStyle=s,i.fillRect(t*4,n*4,4,4)};for(let t=6;t<=9;t++)for(let n=4;n<=5;n++)e(t,n,"#58c8f0");for(let t=3;t<=12;t++)e(t,6,"#9a5cd6");for(let t=2;t<=13;t++)e(t,7,"#7a3fb8");for(let t=4;t<=11;t++)e(t,8,"#5a2c90");[4,7,10].forEach(t=>e(t,7,"#ffd84a"));for(let t=9;t<=16;t++)for(let n=7-Math.floor((t-9)/2);n<=8+Math.floor((t-9)/2);n++)e(n,t,"#ffe27a");e(7,13,"#3a2a10"),e(8,13,"#3a2a10"),e(7,14,"#3a2a10"),[[2,2],[13,3],[3,12],[12,11]].forEach(([t,n])=>e(t,n,"#f0b84a"))},!1)}function uS(){return Jt(64,64,i=>{i.fillStyle=$t.stripe,i.beginPath(),i.arc(32,32,30,0,7),i.fill(),i.strokeStyle=$t.shoeRed,i.lineWidth=5,i.beginPath(),i.ellipse(32,32,26,9,-.3,0,7),i.stroke(),i.fillStyle=$t.shoeRed,i.beginPath(),i.arc(32,32,12,0,7),i.fill(),i.fillStyle="#ffd84a",i.beginPath();for(let e=0;e<10;e++){let t=e*Math.PI/5-Math.PI/2,n=e%2?4:9;i.lineTo(32+Math.cos(t)*n,32+Math.sin(t)*n)}i.fill()},!1)}function L0(){let i={skin:Pt($t.skin,{r:.55}),head:Pt("#ffffff",{r:.5,map:cS()}),hoodie:Pt($t.hoodie,{r:.85}),hoodieDark:Pt($t.hoodieDark,{r:.9}),stripe:Pt($t.stripe),tee:Pt("#ffffff",{map:hS()}),patch:Pt("#ffffff",{map:uS()}),denim:Pt($t.denim,{r:.95}),denimDark:Pt($t.denimDark,{r:.95}),glove:Pt($t.glove,{r:.6}),shoe:Pt($t.shoe,{r:.6}),shoeDark:Pt($t.shoeDark),shoeRed:Pt($t.shoeRed),pack:Pt($t.pack,{r:.8}),packDark:Pt($t.packDark),paper:Pt("#d9c39a"),glow:Pt("#0a3a40",{e:$t.glow,ei:1.6}),eye:Pt($t.eye,{r:.2}),iris:Pt($t.iris,{r:.2}),brow:Pt($t.brow),mouth:Pt($t.mouth),tongue:Pt($t.tongue),bulb:Pt("#fff6a0",{e:"#ffe45a",ei:2.2,r:.2}),metal:Pt("#b9c0c8",{r:.3,m:.6}),ufoDome:Pt("#7fd6ff",{r:.2}),ufoLight:Pt("#ffd84a",{e:"#ffcc33",ei:1.5})},e=new tt;e.name="alien";let t=new tt;t.position.y=.5,e.add(t);let n=[];for(let y of[1,-1]){let M=new tt;M.position.set(y*.085,0,0),t.add(M),Le(M,new $e(.1,.115,.3,10),i.denim,0,-.16,0),Le(M,new $e(.09,.08,.07,10),i.denimDark,0,-.34,0),Le(M,new Ge(.035,.09,.1),i.denimDark,y*.115,-.19,.01),Le(M,new Ge(.006,.012,.06),i.glow,y*.134,-.165,.01),Le(M,new $e(.04,.04,.06,8),i.skin,0,-.39,0);let S=new tt;S.position.set(0,-.44,.03),M.add(S),Le(S,new Ge(.14,.045,.27),i.shoe,0,-.035,0),Le(S,new Ge(.142,.012,.272),i.shoeRed,0,-.008,0),Le(S,new Ge(.128,.085,.23),i.shoe,0,.03,-.005),Le(S,new Ge(.13,.05,.08),i.shoeDark,0,.02,.085),Le(S,new Ge(.13,.07,.07),i.shoeRed,0,.03,-.09),Le(S,new Ge(.09,.05,.08),i.shoeRed,0,.085,-.03,-.3),Le(S,new Ge(.004,.012,.09),i.glow,y*.071,-.035,.04),Le(S,new sn(.022,.006,6,14),i.shoeRed,y*.066,.035,0,0,Math.PI/2,.4).scale.set(1,.55,1),Le(S,new ft(.011,6,4),i.shoeRed,y*.066,.035,0);for(let _=0;_<3;_++)Le(S,new Ge(.08,.008,.012),i.stripe,0,.076-_*.005,.04-_*.03);n.push(M)}let s=new tt;s.position.y=0,t.add(s),Le(s,new io(.155,.1,6,14),i.hoodie,0,.2,0,0,0,0,1,1,.8),Le(s,new $e(.15,.135,.07,14),i.hoodieDark,0,.035,0,0,0,0,1,1,.82),Le(s,new $e(.128,.115,.05,14),Pt($t.tee),0,0,0,0,0,0,1,1,.85),Le(s,new Ge(.03,.08,.012),Pt("#d8d0c2"),.02,-.03,.098),Le(s,new Vn(.135,.2),i.tee,0,.2,.1245),Le(s,new Ge(.008,.25,.01),i.metal,.072,.19,.118,0,.35),Le(s,new Ge(.008,.25,.01),i.metal,-.072,.19,.118,0,-.35),Le(s,new li(.03,14),i.patch,.105,.28,.093,0,.75),Le(s,new sn(.11,.05,8,16),i.hoodie,0,.385,-.035,Math.PI/2-.25);for(let y of[1,-1])Le(s,new $e(.006,.006,.12,4),i.stripe,y*.045,.31,.12);let r=new tt;r.position.set(0,.22,-.13),s.add(r),Le(r,new Ge(.25,.27,.12),i.pack,0,0,-.06),Le(r,new Ge(.21,.08,.04),i.packDark,0,-.08,-.13),Le(r,new sn(.06,.014,8,20),i.glow,0,.03,-.122),Le(r,new li(.047,16),Pt("#18242a"),0,.03,-.121,0,Math.PI),Le(r,new li(.02,12),i.glow,0,.03,-.123,0,Math.PI);for(let y of[1,-1])Le(r,new Ge(.012,.12,.03),i.glow,y*.128,.02,-.06),Le(r,new Ge(.035,.3,.02),i.packDark,y*.075,.02,.2,.15);for(let y=0;y<3;y++)Le(r,new Ge(.085,.13,.008),i.paper,-.06+y*.02,.17,-.04-y*.02,-.1,0,.25-y*.15);let o=new tt;o.position.set(.07,-.13,-.12),r.add(o),Le(o,new sn(.012,.003,4,10),i.metal,0,0,0),Le(o,new $e(.003,.003,.04,4),i.metal,0,-.025,0),Le(o,new ft(.04,12,6),i.metal,0,-.06,0,0,0,0,1,.32,1),Le(o,new ft(.018,10,6,0,Math.PI*2,0,Math.PI/2),i.ufoDome,0,-.055,0);for(let y=0;y<4;y++)Le(o,new ft(.006,4,3),i.ufoLight,Math.cos(y*1.57)*.032,-.063,Math.sin(y*1.57)*.032);let a=[];for(let y of[1,-1]){let M=new tt;M.position.set(y*.165,.33,0),s.add(M),Le(M,new ft(.075,10,8),i.hoodie,0,-.01,0),Le(M,new io(.062,.15,4,10),i.hoodie,0,-.12,0);for(let E of[-.075,-.105])Le(M,new $e(.0645,.0645,.016,10),i.stripe,0,E,0);Le(M,new $e(.055,.05,.04,10),i.hoodieDark,0,-.23,0),Le(M,new $e(.03,.03,.03,8),i.skin,0,-.26,0),Le(M,new $e(.036,.036,.03,10),i.glove,0,-.28,0),Le(M,new Ge(.03,.014,.008),i.glow,y*.005,-.28,.036);let S=new tt;S.position.y=-.33,M.add(S),Le(S,new ft(.052,10,8),i.glove,0,0,0,0,0,0,.9,1,1.05);for(let E=0;E<3;E++)Le(S,new ft(.016,6,5),i.skin,y*.005,-.05,.02-E*.022);Le(S,new ft(.017,6,5),i.skin,-y*.035,-.02,.035),a.push(M)}let l=new tt;l.position.y=.44,s.add(l),Le(l,new $e(.045,.055,.06,10),i.skin,0,0,0);let c=Le(l,new ft(.25,28,20),i.head,0,.24,0,0,-Math.PI/2,0,1.03,.96,.97);c.name="skull";for(let y of[1,-1]){Le(l,new ft(.085,16,12),i.eye,y*.095,.215,.195,0,0,0,1,1.12,.55),Le(l,new ft(.056,14,10),i.iris,y*.09,.205,.226,0,0,0,1,1.1,.45),Le(l,new ft(.017,6,5),i.eye,y*.09+.022,.235,.252),Le(l,new ft(.008,5,4),i.eye,y*.09-.02,.185,.25),Le(l,new Ge(.105,.026,.03),i.brow,y*.095,.315,.205,.25,0,y*.33);let M=new tt;M.position.set(y*.22,.27,-.02),M.rotation.set(0,0,y*(-Math.PI/2+.32)),l.add(M),Le(M,new ci(.085,.3,10),i.skin,0,.14,0,0,0,0,1,1,.45),Le(M,new ci(.05,.2,8),Pt("#79b430"),0,.12,.022,0,0,0,1,1,.25)}let h=new tt;h.position.set(.015,.105,.225),h.rotation.x=-.25,l.add(h),Le(h,new li(.06,14,Math.PI,Math.PI),i.mouth,0,.012,0,0,0,0,1,.75,1),Le(h,new li(.03,10,Math.PI,Math.PI),i.tongue,.01,-.012,.002),Le(h,new Ge(.1,.012,.01),i.eye,0,.008,.003),Le(h,new sn(.06,.007,4,14,Math.PI),Pt("#5d8f26"),0,.012,0,0,0,Math.PI,1,.75,1);let u=new tt;u.position.set(0,.46,-.02),l.add(u);let f=new ro([new D(0,0,0),new D(0,.16,-.02),new D(.05,.29,-.01),new D(.16,.32,0),new D(.24,.25,.01),new D(.26,.17,.01)]);Le(u,new Aa(f,24,.017,6),i.skin),Le(u,new $e(.022,.03,.035,8),Pt("#d9c25a",{r:.4,m:.4}),.26,.15,.01);let d=Le(u,new ft(.058,16,12),i.bulb,.26,.095,.01),p=Jt(64,64,y=>{let M=y.createRadialGradient(32,32,2,32,32,32);M.addColorStop(0,"rgba(255,240,150,1)"),M.addColorStop(.35,"rgba(255,220,90,.45)"),M.addColorStop(1,"rgba(255,200,60,0)"),y.fillStyle=M,y.fillRect(0,0,64,64)},!1),x=new Qn(new zn({map:p,blending:Mn,depthWrite:!1,transparent:!0}));x.scale.setScalar(.32),x.position.copy(d.position),u.add(x),P0(e),e.scale.setScalar(.92),e.traverse(y=>{y.isMesh&&(y.castShadow=!0)});let m={ph:0,sway:0,swayV:0,swayZ:0,swayZV:0,lastSpeed:0,blink:0,keyV:0,key:0};function g(y,M){let S=M.speed||0,E=Math.min(1,S/8);m.ph+=y*(S>.2?3.2+S*1.05:1.6);let _=Math.sin(m.ph),v=0,b=0,P=0,C=0,L=.12,R=[0,0];M.grounded?S>.2?(v=_*(.45+E*.4),b=-_*(.45+E*.55),P=E*.18,C=Math.abs(Math.cos(m.ph))*(.02+E*.035)):C=Math.sin(m.ph)*.006:M.floating?(v=Math.sin(m.ph*.6)*.15,L=1.05+Math.sin(m.ph)*.08,P=.05,R=[-.15,.15]):(v=0,R=[-.65,.35],L=.6,b=-.4,P=M.vy>0?-.05:.08),n[0].rotation.x=v+R[0],n[1].rotation.x=-v+R[1],a[0].rotation.set(b,0,L),a[1].rotation.set(-b,0,-L),M.casting&&(a[1].rotation.set(-1.9,0,-.3),a[0].rotation.set(-.6,0,.4)),M.cower&&(a[0].rotation.set(-2.6,0,.5),a[1].rotation.set(-2.6,0,-.5)),t.position.y=.5+C,s.rotation.x=P,l.rotation.x=-P*.6+(S<.2&&M.grounded?Math.sin(m.ph*.35)*.04:0),l.rotation.y=S<.2&&M.grounded?Math.sin(m.ph*.23)*.25:0;let U=(S-m.lastSpeed)/Math.max(y,.001);m.lastSpeed=S;let I=-Math.max(-.5,Math.min(.5,U*.02))+(M.grounded?0:(M.vy||0)*-.02);m.swayV+=((I-m.sway)*60-m.swayV*6)*y,m.sway+=m.swayV*y,m.swayZV+=((Math.sin(m.ph)*E*.12-m.swayZ)*50-m.swayZV*5)*y,m.swayZ+=m.swayZV*y,u.rotation.set(m.sway,0,m.swayZ),m.keyV+=((-s.rotation.x-m.key)*40-m.keyV*3+_*E*6)*y,m.key+=m.keyV*y,o.rotation.x=m.key;let O=M.floating||M.casting?3.6:(M.hidden?.9:M.sneaking?1.5:2.2)+(M.hum||0)*2.4;i.bulb.emissiveIntensity+=(O-i.bulb.emissiveIntensity)*Math.min(1,y*8),x.scale.setScalar(.3+(i.bulb.emissiveIntensity-2.2)*.14+Math.sin(m.ph*2)*.02),i.glow.emissiveIntensity=1.4+Math.sin(performance.now()*.004)*.3}return{root:e,update:g,bulbWorld:()=>d.getWorldPosition(new D)}}function N0(i){let e=new Map,t=new Map,n=i.clone();return D0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function D0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)D0(i.children[n],e.children[n],t)}var Ch=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Ih(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ih(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ad(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ys.extractUrlBase(e);o=ys.resolveURL(c,this.path)}else o=ys.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new lo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===k0){try{o[xt.KHR_BINARY_GLTF]=new ld(e)}catch(u){s&&s(u);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new md(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case xt.KHR_MATERIALS_UNLIT:o[u]=new Wf;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new cd(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[u]=new hd;break;case xt.KHR_MESH_QUANTIZATION:o[u]=new ud;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function fS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xf=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Jn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new dr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Da(h),c.distance=u;break;case"spot":c=new Na(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Wf=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return ut}extendParams(e,t,n){let s=[];e.color=new re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Jn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Zt))}return Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Yf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(r,r)}return Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Zf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},$f=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Jn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Zt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new re().setRGB(r[0],r[1],r[2],Jn),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new re().setRGB(r[0],r[1],r[2],Jn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Zt)),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},rd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},od=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ih=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},ad=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Ai.TRIANGLES&&c.mode!==Ai.TRIANGLE_STRIP&&c.mode!==Ai.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new Fe,m=new D,g=new Ht,y=new D(1,1,1),M=new Gn(p.geometry,p.material,f);for(let E=0;E<f;E++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,E),l.SCALE&&y.fromBufferAttribute(l.SCALE,E),M.setMatrixAt(E,x.compose(m,g,y));let S=null;for(let E in l)if(E==="_COLOR_0"){let _=l[E];M.instanceColor=new us(_.array,_.itemSize,_.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(S===null){let v=M.geometry;S=new gt,S.name=v.name;for(let b in v.attributes)S.setAttribute(b,v.attributes[b]);for(let b in v.morphAttributes)S.morphAttributes[b]=v.morphAttributes[b];v.index!==null&&S.setIndex(v.index),S.morphTargetsRelative=v.morphTargetsRelative;for(let b of v.groups)S.addGroup(b.start,b.count,b.materialIndex);v.boundingBox!==null&&(S.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(S.boundingSphere=v.boundingSphere.clone()),S.drawRange.start=v.drawRange.start,S.drawRange.count=v.drawRange.count,S.userData=Object.assign({},v.userData),M.geometry=S}let _=l[E];S.setAttribute(E,new us(_.array,_.itemSize,_.normalized))}Xt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},k0="glTF",ja=12,U0={JSON:1313821514,BIN:5130562},ld=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==k0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ja,r=new DataView(e,ja),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===U0.JSON){let c=new Uint8Array(e,ja+o,a);this.content=n.decode(c)}else if(l===U0.BIN){let c=ja+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=dd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=dd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Co[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(d)},a,c,Jn,f)})})}},hd=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ud=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Ph=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,y=1-m,M=g-f+u;for(let S=0;S!==a;S++){let E=o[x+S+a],_=o[x+S+l]*h,v=o[p+S+a],b=o[p+S]*h;r[S]=y*E+M*_+m*v+g*b}return r}},dS=new Ht,fd=class extends Ph{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return dS.fromArray(r).normalize().toArray(r),r}},Ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Co={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},F0={9728:an,9729:Yt,9984:Tc,9985:go,9986:_r,9987:ti},O0={33071:Ei,33648:Zr,10497:oi},zf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pS={CUBICSPLINE:void 0,LINEAR:tr,STEP:er},Gf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),i.DefaultMaterial}function Er(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function xS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _S(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vf(t.attributes):e=i.indices+":"+Vf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vf(i.targets[n]);return e}function Vf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vS=new Fe,md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Pa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Er(r,a,s),$i(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ys.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=zf[s.type],a=Co[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new wt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=zf[s.type],c=Co[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==u){let g=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,M=t.cache.get(y);M||(x=new c(a,g*d,s.count*d/h),M=new sr(x,d/h),t.cache.add(y,M)),m=new Us(M,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new wt(x,l,p);if(s.sparse!==void 0){let g=zf.SCALAR,y=Co[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,E=new y(o[1],M,s.sparse.count*g),_=new c(o[2],S,s.sparse.count*l);a!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,b=E.length;v<b;v++){let P=E[v];if(m.setX(P,_[v*l]),l>=2&&m.setY(P,_[v*l+1]),l>=3&&m.setZ(P,_[v*l+2]),l>=4&&m.setW(P,_[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=F0[f.magFilter]||Yt,h.minFilter=F0[f.minFilter]||ti,h.wrapS=O0[f.wrapS]||oi,h.wrapT=O0[f.wrapT]||oi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==an&&h.minFilter!==Yt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new yn(m);g.needsUpdate=!0,d(g)}),t.load(ys.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),$i(f,o),f.userData.mimeType=o.mimeType||yS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Os,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new no,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Rn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){let u=s[xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Jn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ln);let h=r.alphaMode||Gf.OPAQUE;if(h===Gf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Gf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ut&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ut&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ut){let u=r.emissiveFactor;a.emissive=new re().setRGB(u[0],u[1],u[2],Jn)}return r.emissiveTexture!==void 0&&o!==ut&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Zt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),$i(u,r),t.associations.set(u,{materials:e}),r.extensions&&Er(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return B0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=_S(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=B0(new gt,c,t),c.mode===Ai.TRIANGLE_STRIP?f=f.then(d=>Nf(d,Ya)):c.mode===Ai.TRIANGLE_FAN&&(f=f.then(d=>Nf(d,_o))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?mS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],m=o[d],g,y=c[d];if(m.mode===Ai.TRIANGLES||m.mode===Ai.TRIANGLE_STRIP||m.mode===Ai.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,S=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&S?new ca(x,y):new ke(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Ai.LINES)g=new ua(x,y);else if(m.mode===Ai.LINE_STRIP)g=new or(x,y);else if(m.mode===Ai.LINE_LOOP)g=new fa(x,y);else if(m.mode===Ai.POINTS)g=new fs(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&xS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),$i(g,r),m.extensions&&Er(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Er(s,u[0],r),u[0];let f=new tt;r.extensions&&Er(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _n(fh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new fr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$i(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Fe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ha(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let M=0,S=f.length;M<S;M++){let E=f[M],_=d[M],v=p[M],b=x[M],P=m[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let C=n._createAnimationTracks(E,_,v,b,P);if(C)for(let L=0;L<C.length;L++)g.push(C[L])}let y=new cr(r,void 0,g);return $i(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,vS)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new D().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new to:c.length>1?h=new tt:c.length===1?h=c[0]:h=new Xt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),$i(h,r),r.extensions&&Er(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new tt;n.name&&(r.name=s.createUniqueName(n.name)),$i(r,n),n.extensions&&Er(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(N0(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Ln||f instanceof yn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Hs[r.path]===Hs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Hs[r.path]){case Hs.weights:h=gs;break;case Hs.rotation:h=xs;break;case Hs.translation:case Hs.scale:h=ks;break;default:n.itemSize===1?h=gs:h=ks;break}let u=s.interpolation!==void 0?pS[s.interpolation]:tr,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new h(l[d]+"."+Hs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xs?fd:Ph;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function MS(i,e,t){let n=e.attributes,s=new Pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=pd(Co[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=pd(Co[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new ai;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function B0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=dd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return pt.workingColorSpace!==Jn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),$i(i,e),MS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?gS(i,e.targets,t):i})}var SS=new Ch,H0=i=>new Promise((e,t)=>SS.load(i,e,void 0,t)),z0={hips:["Hips","mixamorigHips","hips","pelvis"],spine:["Spine","mixamorigSpine","spine"],head:["Head","mixamorigHead","head"],legL:["LeftUpLeg","mixamorigLeftUpLeg","thigh_l","L_Thigh"],legR:["RightUpLeg","mixamorigRightUpLeg","thigh_r","R_Thigh"],armL:["LeftArm","mixamorigLeftArm","upperarm_l","L_UpperArm"],armR:["RightArm","mixamorigRightArm","upperarm_r","R_UpperArm"]};function bS(i,e){let t=null;return i.traverse(n=>{!t&&n.isBone&&e.some(s=>n.name===s||n.name.endsWith(":"+s))&&(t=n)}),t}async function G0(i,e={}){let t=await H0(i),n=t.scene;n.traverse(U=>{U.isMesh&&(U.castShadow=!0,U.receiveShadow=!1,U.frustumCulled=!1,U.material&&(U.material.envMapIntensity=.6))});let s=new Pn().setFromObject(n),r=s.max.y-s.min.y||1,o=(e.height||1.05)/r;n.scale.setScalar(o),n.position.y=-s.min.y*o;let a=new tt;a.add(n);let l=new Fa(n),c={},h=(U,I)=>{for(let O of U.tracks){if(!/hips\.position$/i.test(O.name))continue;let w=O.values,F=w[0],K=w[1],G=w[2];for(let q=0;q<w.length;q+=3)w[q]=F,w[q+2]=G,I||(w[q+1]=K)}return U},u=(U,I)=>{I&&!c[U]&&(c[U]=l.clipAction(h(I,U!=="jump")))};for(let U of t.animations){let I=U.name.toLowerCase();/idle|stand/.test(I)?u("idle",U):/run|sprint/.test(I)?u("run",U):/walk/.test(I)?u("walk",U):/jump/.test(I)?u("jump",U):/float|fly|swim/.test(I)?u("float",U):/cast|spell|point/.test(I)&&u("cast",U)}e.clips&&await Promise.all(Object.entries(e.clips).map(async([U,I])=>{try{let O=await H0(I);u(U,O.animations[0])}catch(O){console.warn("hero clip failed",U,O)}}));let f=null,d=(U,I=.18)=>{let O=c[U]||null;O!==f&&(O&&(O.reset().setEffectiveWeight(1).fadeIn(I).play(),U==="jump"&&(O.setLoop(ch,1),O.clampWhenFinished=!0,O.time=e.jumpStart??.55)),f&&f.fadeOut(I),f=O)},p={};for(let U in z0)p[U]=bS(n,z0[U]);let x={};for(let U in p)p[U]&&(x[U]=p[U].quaternion.clone());let m=new Ht,g=new vn,y=(()=>{let U=document.createElement("canvas");U.width=U.height=64;let I=U.getContext("2d"),O=I.createRadialGradient(32,32,2,32,32,32);return O.addColorStop(0,"rgba(255,240,150,1)"),O.addColorStop(.35,"rgba(255,220,90,.45)"),O.addColorStop(1,"rgba(255,200,60,0)"),I.fillStyle=O,I.fillRect(0,0,64,64),new ds(U)})(),M=new Qn(new zn({map:y,blending:Mn,depthWrite:!1,transparent:!0}));M.scale.setScalar(.3);let S=new D(...e.bulb||[0,.27,.08]).multiplyScalar(e.height||1.05),E=new D,_=new Ht,v=new Ht,b=new D;a.add(M);let P=()=>{if(!p.head){M.position.set(0,.95*(e.height||1.05),.05);return}a.updateMatrixWorld(!0),p.head.getWorldPosition(E),a.worldToLocal(E),M.position.copy(E).add(S)},C={ph:0,glow:1},L=(U,I,O,w,F)=>{U&&(m.setFromEuler(g.set(O,w,F)),U.quaternion.copy(x[I]).multiply(m))};function R(U,I){let O=I.speed||0,w=I.grounded?I.casting&&c.cast?"cast":O>4&&c.run?"run":O>.2?c.walk?"walk":c.run?"run":null:c.idle?"idle":null:I.floating&&c.float?"float":c.jump?"jump":null;if(d(w),f&&(w==="run"||w==="walk")&&(f.timeScale=Math.max(.6,Math.min(1.6,O/(w==="run"?7:2.5)))),l.update(U),!f){C.ph+=U*(O>.2?3.2+O*1.05:1.6);let G=Math.sin(C.ph),q=Math.min(1,O/8),Q=I.grounded&&O>.2?G*(.45+q*.4):I.grounded?0:.3,ae=I.grounded&&O>.2?G*(.4+q*.5):0;L(p.legL,"legL",Q,0,0),L(p.legR,"legR",-Q,0,0),L(p.armL,"armL",-ae,0,0),L(p.armR,"armR",I.casting?-1.6:ae,0,0),L(p.spine,"spine",q*.15,0,0),p.hips&&(p.hips.position.y+=0)}P();let F=I.floating||I.casting?1.6:I.hidden?.45:I.sneaking?.7:1,K=I.hum||0;C.glow+=(F-C.glow)*Math.min(1,U*8),M.scale.setScalar(.22*C.glow+Math.sin(performance.now()*.004)*.012+K*.45)}return{root:a,update:R,bulbWorld:()=>M.getWorldPosition(new D),clips:Object.keys(c)}}var $={ctx:null,master:null,mGain:null,sGain:null,padBus:null,filt:null,tGain:null,muted:!1,tense:!1,agV:null,gridV:null,stepT:0,beat:0,nextT:0,timer:null},ES=.38,V0=.6,xd=null,Po=.5,Tr={paused:!1},Lo=i=>440*Math.pow(2,(i-69)/12);function X0(i){xd=i,Po=60/i.bpm,$.step=0,$.delay&&($.delay.delayTime.value=Po*.75)}function el(){if($.ctx){$.ctx.state!=="running"&&$.ctx.resume&&$.ctx.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let e=$.ctx=new i;e.resume&&e.resume();let t=e.createDynamicsCompressor();t.threshold.value=-18,t.knee.value=20,t.ratio.value=8,$.master=e.createGain(),$.master.gain.value=$.muted?0:V0,$.master.connect(t),t.connect(e.destination),$.sGain=e.createGain(),$.sGain.gain.value=.9,$.sGain.connect($.master),$.mGain=e.createGain(),$.mGain.gain.value=ES,$.mGain.connect($.master),$.filt=e.createBiquadFilter(),$.filt.type="lowpass",$.filt.frequency.value=1500,$.leadBus=e.createGain(),$.leadBus.gain.value=1,$.leadBus.connect($.mGain),$.delay=e.createDelay(1.5),$.delay.delayTime.value=Po*.75;let n=e.createGain();n.gain.value=.32;let s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=2400;let r=e.createGain();r.gain.value=.45,$.leadBus.connect($.delay),$.delay.connect(s),s.connect(n),n.connect($.delay),s.connect(r),r.connect($.mGain),$.padBus=e.createGain(),$.padBus.gain.value=1,$.padBus.connect($.filt),$.filt.connect($.mGain),PS()}function No(i,e,t,n,s){i.setValueAtTime(1e-4,e),i.linearRampToValueAtTime(n,e+t),i.exponentialRampToValueAtTime(1e-4,e+t+s)}function Ut(i){let e=$.ctx,t=i.at||e.currentTime,n=i.a||.005,s=e.createOscillator(),r=e.createGain();s.type=i.type||"sine",s.frequency.setValueAtTime(i.f,t),i.f2&&s.frequency.exponentialRampToValueAtTime(i.f2,t+n+i.dur),No(r.gain,t,n,i.vol,i.dur),s.connect(r),r.connect(i.bus||$.sGain),s.start(t),s.stop(t+n+i.dur+.1)}var Qa=null;function fi(i){let e=$.ctx,t=i.at||e.currentTime,n=i.a||.004;if(!Qa){let a=e.createBuffer(1,e.sampleRate*.5,e.sampleRate),l=a.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;Qa=a}let s=e.createBufferSource();s.buffer=Qa,s.loop=!0;let r=e.createBiquadFilter();r.type=i.ft||"lowpass",r.frequency.value=i.fq||800,i.q&&(r.Q.value=i.q);let o=e.createGain();No(o.gain,t,n,i.vol,i.dur),s.connect(r),r.connect(o),o.connect($.sGain),s.start(t),s.stop(t+n+i.dur+.1)}var TS={scream(i){let e=$.ctx,t=e.currentTime,n=(i||1)*(520+Math.random()*180),s=e.createOscillator(),r=e.createGain(),o=e.createBiquadFilter();s.type="sawtooth",s.frequency.setValueAtTime(n*.8,t),s.frequency.linearRampToValueAtTime(n*1.25,t+.12),s.frequency.exponentialRampToValueAtTime(n*.7,t+.7);let a=e.createOscillator(),l=e.createGain();a.frequency.value=9,l.gain.value=n*.04,a.connect(l),l.connect(s.frequency),o.type="bandpass",o.frequency.value=1100,o.Q.value=1.6,No(r.gain,t,.03,.07,.65),s.connect(o),o.connect(r),r.connect($.sGain),s.start(t),a.start(t),s.stop(t+.8),a.stop(t+.8)},gasp(){fi({dur:.18,vol:.06,fq:1800,ft:"bandpass",q:1.2})},siren(){let i=$.ctx,e=i.currentTime;for(let t=0;t<4;t++)Ut({f:700,f2:1100,type:"square",vol:.05,dur:.35,at:e+t*.4})},jump(){Ut({f:240,f2:390,vol:.09,dur:.09})},land(i){fi({dur:.09,vol:i?.28:.09,fq:i?260:180}),Ut({f:i?70:90,vol:i?.22:.07,dur:.12})},stepTick(i){fi({dur:.03,vol:i?.08:.028,fq:i?2200:500,ft:"bandpass",q:1.4})},coin(){Ut({f:1046.5,vol:.09,dur:.07}),Ut({f:1568,vol:.075,dur:.12,at:$.ctx.currentTime+.06})},ckpt(){[523.25,659.25,784].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.09,dur:.22,at:$.ctx.currentTime+e*.09}))},cast(){Ut({f:320,f2:880,vol:.06,dur:.48}),Ut({f:323,f2:886,vol:.06,dur:.48})},spot(){Ut({f:1180,type:"square",vol:.09,dur:.07}),Ut({f:760,type:"square",vol:.1,dur:.22,at:$.ctx.currentTime+.07})},radio(){fi({dur:.07,vol:.07,fq:2400,ft:"bandpass",q:3}),Ut({f:900,f2:600,type:"square",vol:.045,dur:.1,at:$.ctx.currentTime+.09}),fi({dur:.05,vol:.05,fq:2e3,ft:"bandpass",q:3,at:$.ctx.currentTime+.22})},grab(){fi({dur:.3,vol:.24,fq:320}),Ut({f:120,f2:48,type:"sawtooth",vol:.16,dur:.5})},sleep(){Ut({f:660,f2:440,type:"triangle",vol:.11,dur:.3}),Ut({f:440,f2:330,type:"triangle",vol:.09,dur:.4,at:$.ctx.currentTime+.22})},blink(){Ut({f:1100,f2:180,type:"sawtooth",vol:.11,dur:.09}),fi({dur:.05,vol:.07,fq:3e3,ft:"highpass"})},sus(){Ut({f:440,vol:.13,dur:.28,a:.01}),Ut({f:466.16,vol:.13,dur:.28,a:.01})},alert(){[220,261.63,311.13].forEach(i=>Ut({f:i,f2:i*.5,type:"sawtooth",vol:.11,dur:.5,a:.008})),fi({dur:.25,vol:.18,fq:900})},zap(){Ut({f:120,f2:60,type:"square",vol:.12,dur:.3}),fi({dur:.2,vol:.16,fq:2400,ft:"bandpass",q:2})},splash(){fi({dur:.35,vol:.2,fq:900})},respawn(){fi({dur:.3,vol:.07,fq:600,ft:"highpass"}),Ut({f:200,f2:520,vol:.06,dur:.3})},wakeTick(){Ut({f:880,type:"square",vol:.045,dur:.05}),Ut({f:880,type:"square",vol:.045,dur:.05,at:$.ctx.currentTime+.12})},part(){[523.25,783.99,1046.5,1567.98].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.09,dur:.4,at:$.ctx.currentTime+e*.08}))},win(){[392,493.88,587.33,784,987.77].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.1,dur:.5,at:$.ctx.currentTime+e*.13}))},launch(){Ut({f:55,f2:440,type:"sawtooth",vol:.12,dur:2.6,a:.4}),fi({dur:2.4,vol:.16,fq:500,a:.6}),[392,493.88,587.33,784,987.77,1174.66].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.08,dur:.6,at:$.ctx.currentTime+1.6+e*.14}))},hum(){[220,330,440,660].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.1,dur:.9,a:.03,at:$.ctx.currentTime+e*.11}))},portal(){let i=$.ctx.currentTime;[220,277.18,329.63,440,554.37,659.25].forEach((e,t)=>Ut({f:e,type:"triangle",vol:.075,dur:4.2,a:.9,at:i+t*.22})),Ut({f:110,f2:440,vol:.07,dur:2.4,a:.5}),fi({dur:2.6,vol:.05,fq:2600,ft:"bandpass",q:1.2,a:1})},uiBlip(){Ut({f:520,vol:.06,dur:.06})}};function Ct(i,e){!$.ctx||$.muted||TS[i](e)}function tl(i){$.mGain&&$.mGain.gain.setTargetAtTime(i,$.ctx.currentTime,.08)}function _d(i){if(!$.ctx||$.tense===i)return;$.tense=i;let e=$.ctx.currentTime;$.tGain&&$.tGain.gain.setTargetAtTime(i?.09:1e-4,e,.4),$.filt.frequency.setTargetAtTime(i?3600:1500,e,.5)}function W0(){if(!$.ctx||$.agV)return;let i=$.ctx,e=i.createOscillator(),t=i.createOscillator(),n=i.createGain(),s=i.createOscillator(),r=i.createGain();e.type=t.type="triangle",e.frequency.value=164,t.frequency.value=166.5,n.gain.value=1e-4,n.gain.setTargetAtTime($.muted?0:.06,i.currentTime,.05),s.frequency.value=5.5,r.gain.value=6,s.connect(r),r.connect(e.frequency),r.connect(t.frequency),e.connect(n),t.connect(n),n.connect($.sGain),e.start(),t.start(),s.start(),$.agV={stop(){n.gain.setTargetAtTime(1e-4,i.currentTime,.1),setTimeout(()=>{try{e.stop(),t.stop(),s.stop()}catch{}},400)}}}function nl(){$.agV&&($.agV.stop(),$.agV=null)}var Lh=null;function Nh(i,e){if(!$.ctx||!Lh&&i<=0)return;let t=$.ctx;if(!Lh){let n=t.createGain();n.gain.value=0,n.connect($.sGain);for(let[s,r,o]of[[220,"triangle",1],[221.3,"triangle",.8],[330,"sine",.5],[440,"triangle",.25]]){let a=t.createOscillator(),l=t.createGain();a.type=r,a.frequency.value=s,l.gain.value=o,a.connect(l),l.connect(n),a.start()}Lh=n}Lh.gain.setTargetAtTime(i>0?(.008+.07*i*i)*(.55+.45*e):0,t.currentTime,.04)}function tn(i,e,t,n,s,r,o){let a=$.ctx,l=a.createOscillator(),c=a.createGain();return l.type=n,l.frequency.value=i,No(c.gain,e,r,s,t),l.connect(c),c.connect(o),l.start(e),l.stop(e+r+t+.1),l}function gd(i,e,t,n,s,r){let o=$.ctx;Qa||fi({dur:.001,vol:1e-4});let a=o.createBufferSource();a.buffer=Qa,a.loop=!0,a.playbackRate.value=.8+Math.random()*.4;let l=o.createBiquadFilter();l.type=n,l.frequency.value=s,r&&(l.Q.value=r);let c=o.createGain();No(c.gain,i,.002,t,e),a.connect(l),l.connect(c),c.connect($.mGain),a.start(i),a.stop(i+e+.1)}var Io={kick(i,e){let t=$.ctx,n=t.createOscillator(),s=t.createGain();n.type="sine",n.frequency.setValueAtTime(150,i),n.frequency.exponentialRampToValueAtTime(44,i+.12),s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(e,i+.004),s.gain.exponentialRampToValueAtTime(1e-4,i+.32),n.connect(s),s.connect($.mGain),n.start(i),n.stop(i+.4),tn(2200,i,.012,"sine",e*.12,.001,$.mGain),$.padBus.gain.setValueAtTime(.32,i),$.padBus.gain.setTargetAtTime(1,i+.03,.09)},hat(i,e){gd(i,e?.11:.035,e?.05:.018,"highpass",7600)},clap(i){gd(i,.13,.07,"bandpass",1400,.9),gd(i+.012,.08,.05,"bandpass",1700,.9)},rim(i){tn(1750,i,.025,"square",.025,.001,$.mGain)},conga(i,e){let t=$.ctx,n=t.createOscillator(),s=t.createGain(),r=e?340:230;n.type="sine",n.frequency.setValueAtTime(r,i),n.frequency.exponentialRampToValueAtTime(r*.82,i+.12),No(s.gain,i,.003,.09,.16),n.connect(s),s.connect($.mGain),n.start(i),n.stop(i+.3)}};function wS(i,e,t){tn(Lo(i),e,t,"sine",.2,.008,$.mGain),tn(Lo(i+12),e,t*.8,"triangle",.05,.008,$.mGain)}function AS(i,e,t){for(let n of i){let s=Lo(n);t==="organ"?(tn(s,e,.22,"square",.012,.004,$.padBus),tn(s,e,.26,"sine",.03,.004,$.padBus)):t==="piano"?(tn(s,e,.18,"triangle",.03,.002,$.padBus),tn(s*2,e,.08,"sine",.008,.002,$.padBus)):(tn(s,e,.55,"sine",.04,.004,$.padBus),tn(s*2,e,.25,"sine",.011,.003,$.padBus),tn(s*3,e,.08,"sine",.004,.002,$.padBus))}}function RS(i,e,t){for(let n of i)tn(Lo(n-12),e,t,"triangle",.008,.6,$.padBus),tn(Lo(n)*1.004,e,t,"sine",.008,.7,$.padBus)}function CS(i,e,t,n){let s=$.ctx,r=Lo(i),o=$.leadBus;if(n==="twang"){let a=tn(r,e,t*.9,"triangle",.06,.01,o);a.frequency.setValueAtTime(r*.94,e),a.frequency.exponentialRampToValueAtTime(r,e+.09),tn(r*2,e,t*.5,"sine",.012,.01,o)}else if(n==="horn"){let a=tn(r,e,t*.9,"sawtooth",.03,.04,o),l=s.createOscillator(),c=s.createGain();l.frequency.value=5.2,c.gain.value=r*.012,l.connect(c),c.connect(a.frequency),l.start(e+.12),l.stop(e+t+.2)}else n==="mallet"?(tn(r,e,.32,"sine",.07,.002,o),tn(r*4,e,.06,"sine",.012,.001,o)):n==="signal"?(tn(r,e,t*.95,"sine",.06,.03,o),tn(r*1.5,e,t*.8,"triangle",.012,.05,o),tn(r/2,e,t,"triangle",.02,.06,o)):(tn(r,e,t*.7,"triangle",.05,.003,o),tn(r*2,e,t*.35,"sine",.014,.002,o))}function IS(i,e){let t=xd,n=i%16,s=Math.floor(i/16)%4,r=Math.floor(i/64),o=Po/4,a=t.prog[s],l=n%2===1?o*.12:0,c=e+l;n%4===0&&Io.kick(e,t.leadType==="signal"?.42:.55),t.clap&&(n===4||n===12)&&Io.clap(e),n%4===2?Io.hat(e,!0):n%2===1&&Io.hat(c,!1);let h=t.bass[n];if(h!=null&&wS(a.r+h,c,o*1.7),t.stab[n]&&AS(a.v,c,t.stabType),n===0&&RS(a.v,e,Po*4),t.clave&&t.clave.includes(n)&&Io.rim(c),t.conga&&t.conga.includes(n)&&Io.conga(c,n>=14),t.leadAlways||r%2===1){let u=i%64;for(let f of t.lead)f[0]===u&&CS(f[1]+(f[3]||0),c,f[2]*o,t.leadType)}}function PS(){let i=$.ctx,e=i.createOscillator(),t=i.createOscillator(),n=i.createGain(),s=i.createOscillator(),r=i.createGain();e.frequency.value=622.25,t.frequency.value=659.25,n.gain.value=1e-4,s.frequency.value=7,r.gain.value=.03,s.connect(r),r.connect(n.gain),e.connect(n),t.connect(n),n.connect($.padBus),e.start(),t.start(),s.start(),$.tGain=n,$.step=0,$.nextT=i.currentTime+.15,$.timer=setInterval(()=>{if($.ctx){if(Tr.paused||!xd){$.nextT=Math.max($.nextT,$.ctx.currentTime+.1);return}for($.nextT=Math.max($.nextT,$.ctx.currentTime+.02);$.nextT<$.ctx.currentTime+.3;)IS($.step,$.nextT),$.step++,$.nextT+=Po/4}},60)}function q0(){$.muted=!$.muted,$.master&&$.master.gain.setTargetAtTime($.muted?0:V0,$.ctx.currentTime,.02),$.muted||Ct("uiBlip")}function Y0(){return $.muted}var K0=["#f2d2b6","#e0b08c","#c68b62","#a86b44","#7d4a2c","#5a3420","#f6dcc8"],Z0=["#1c1a18","#3b2a1e","#5a3d25","#8a6a3a","#c9a36a","#2a2a2a","#6b6b6b","#a33a2a"],LS=1.62;function ii(i,e){i=i.index?i.toNonIndexed():i;let t=i.attributes.position,n=new Float32Array(t.count*3);for(let s=0;s<t.count;s++){let r=e(t.getX(s),t.getY(s),t.getZ(s));n[s*3]=r[0],n[s*3+1]=r[1],n[s*3+2]=r[2]}return i.setAttribute("color",new wt(n,3)),i}var Ji=[1,1,1];function Do(i){let e=i.map(l=>l.index?l.toNonIndexed():l),t=0;for(let l of e)t+=l.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),o=0;for(let l of e)n.set(l.attributes.position.array,o*3),s.set(l.attributes.normal.array,o*3),l.attributes.color?r.set(l.attributes.color.array,o*3):r.fill(1,o*3,(o+l.attributes.position.count)*3),o+=l.attributes.position.count;let a=new gt;return a.setAttribute("position",new wt(n,3)),a.setAttribute("normal",new wt(s,3)),a.setAttribute("color",new wt(r,3)),a}var rn={torso:()=>{let i=new $e(.22,.17,.6,10,2);i.scale(1,1,.62),i.translate(0,.3,0);let e=new ft(.22,10,4,0,Math.PI*2,0,Math.PI/2);return e.scale(1,.32,.62),e.translate(0,.6,0),ii(Do([i,e]),(t,n,s)=>s>.07&&n>.5&&Math.abs(t)<(n-.44)*.6?[.55,.5,.5]:Ji)},hips:()=>ii((()=>{let i=new $e(.175,.19,.18,10);return i.scale(1,1,.66),i.translate(0,0,0),i})(),(i,e)=>e>.06?[.45,.42,.4]:Ji),leg:()=>{let i=new $e(.085,.07,.8,7);i.translate(0,-.4,0);let e=new Ge(.13,.09,.27);return e.translate(0,-.82,.05),Do([ii(i,()=>Ji),ii(e,()=>[.16,.15,.15])])},arm:()=>ii((()=>{let i=new $e(.06,.05,.58,6);return i.translate(0,-.29,0),i})(),()=>Ji),hand:()=>ii((()=>{let i=new ft(.055,6,5);return i.scale(.9,1.2,.8),i.translate(0,-.64,0),i})(),()=>Ji),head:()=>{let i=new ft(.125,16,14);i.scale(.92,1.05,.96);let e=new $e(.05,.055,.12,6);return e.translate(0,-.15,0),Do([ii(i,(n,s,r)=>r>.085&&Math.abs(Math.abs(n)-.042)<.022&&Math.abs(s+0)<.02?[.12,.1,.1]:r>.1&&Math.abs(n)<.03&&Math.abs(s+.06)<.012?[.6,.35,.35]:Ji),ii(e,()=>[.92,.9,.9])])},hairShort:()=>ii((()=>{let i=new ft(.135,12,6,0,Math.PI*2,0,Math.PI*.52);return i.scale(.95,1.05,1.02),i.rotateX(-.45),i.translate(0,.02,-.012),i})(),()=>Ji),hairLong:()=>{let i=new ft(.138,12,6,0,Math.PI*2,0,Math.PI*.55);i.scale(.96,1.05,1.04),i.rotateX(-.45);let e=new $e(.12,.1,.26,10,1,!0,Math.PI*.55,Math.PI*.9);return e.translate(0,-.1,-.015),ii(Do([i,e]),()=>Ji)},hairBun:()=>{let i=new ft(.134,12,6,0,Math.PI*2,0,Math.PI*.5);i.scale(.95,1.04,1.02),i.rotateX(-.45);let e=new ft(.06,8,6);return e.translate(0,.1,-.1),ii(Do([i,e]),()=>Ji)},cap:()=>{let i=new ft(.14,12,6,0,Math.PI*2,0,Math.PI*.5);i.scale(.98,.9,1.02),i.rotateX(-.2),i.translate(0,.03,0);let e=new $e(.1,.1,.015,10,1,!1,-Math.PI/2,Math.PI);return e.scale(1,1,1.2),e.translate(0,.03,.1),ii(Do([i,e]),()=>Ji)}},yd=["hairShort","hairLong","hairBun","cap"],NS=28900,si={sneakVis:.55,coverVis:.45,sneakBlind:1.5,noiseR:12,tierVis:1.25,tierLook:.7,panicFloor:.33,huntedR:60,airGrace:.25,sleepRefund:1},Dh=class{constructor(e,t,n){this.world=e,this.scene=t,this.cfg=n,this.R=e.R,this.civs=[],this.group=new tt,t.add(this.group);let s=n.count,r=l=>{let c=new Gn(l,new Bt({color:16777215,vertexColors:!!l.attributes.color}),s);return c.castShadow=!0,c.receiveShadow=!1,c.frustumCulled=!1,this.group.add(c),c};this.parts={torso:r(rn.torso()),hips:r(rn.hips()),head:r(rn.head()),hairShort:r(rn.hairShort()),hairLong:r(rn.hairLong()),hairBun:r(rn.hairBun()),cap:r(rn.cap()),legL:r(rn.leg()),legR:r(rn.leg()),armL:r(rn.arm()),armR:r(rn.arm()),handL:r(rn.hand()),handR:r(rn.hand())};for(let l of["hairShort","hairLong","hairBun","cap","handL","handR"])this.parts[l].castShadow=!1;this.spawn(),this.baseCol={};for(let l in this.parts)this.parts[l].instanceColor&&(this.baseCol[l]=Float32Array.from(this.parts[l].instanceColor.array));let o=Jt(64,64,l=>{l.fillStyle="#ffd23a",l.strokeStyle="#7a1a00",l.lineWidth=6,l.font="bold 58px sans-serif",l.textAlign="center",l.strokeText("!",32,54),l.fillText("!",32,54)},!1),a=Jt(64,64,l=>{l.fillStyle="#9ff7ff",l.strokeStyle="#0a3050",l.lineWidth=5,l.font="bold 40px sans-serif",l.textAlign="center",l.strokeText("z",24,54),l.fillText("z",24,54),l.font="bold 28px sans-serif",l.strokeText("z",46,26),l.fillText("z",46,26)},!1);this.pool=[];for(let l=0;l<18;l++){let c=new Qn(new zn({map:o,depthTest:!1,transparent:!0}));c.scale.setScalar(.7),c.visible=!1,c.renderOrder=10,this.group.add(c),this.pool.push(c)}this.exTex=o,this.zTex=a,this.screamT=0,this.m4=new Fe,this.m4b=new Fe,this.m4c=new Fe,this.v=new D,this.q=new Ht,this.e=new vn,this.sc=new D}spawn(){let e=this.world,t=this.cfg,n=this.R,s=t.palette||{shirt:["#d94c4c","#3a6fd1","#f0f0ea","#2c2c2c","#e6b33a","#4fa36b","#9a5fc7","#e87ea1","#7a8a99","#f28d35"],pants:["#2c3550","#3b3b3b","#5a4a3a","#7d8899","#1d1d1d","#a8956c"]},r=[],o=t.count;for(let u of e.plazas){let f=Math.min(o,Math.round(u.n*(t.plazaMul||1)));for(let d=0;d<f;d++)r.push({type:"plaza",r:u.r});o-=f}let a=e.loops.filter(u=>u.r[2]-u.r[0]>6&&u.r[3]-u.r[1]>6),l=a.map(u=>u.n??2*(u.r[2]-u.r[0]+(u.r[3]-u.r[1]))),c=l.reduce((u,f)=>u+f,0)||1;for(let u=0;u<o&&a.length;u++){let f=n()*c,d=0;for(;f>l[d]&&d<l.length-1;)f-=l[d],d++;r.push({type:"loop",r:a[d].r})}let h=new re;r.forEach((u,f)=>{let d={i:f,home:u,state:"walk",t:0,ph:n()*6,speed:1.1+n()*.6,scale:.88+n()*.22,dir:n()<.5?1:-1,s:0,off:(n()-.5)*1.6,x:0,y:0,z:0,yaw:0,tx:0,tz:0,idle:0,look:n()*.25,alarmCool:0,fleeX:0,fleeZ:0,sleepT:0,ind:null,pose:n()<.15?"phone":"",hop:0,owed:0};if(u.type==="loop"){let E=2*(u.r[2]-u.r[0]+(u.r[3]-u.r[1]));d.s=n()*E,this.loopPos(d)}else d.x=u.r[0]+n()*(u.r[2]-u.r[0]),d.z=u.r[1]+n()*(u.r[3]-u.r[1]),d.state="wander",this.newTarget(d),d.idle=n()*3;let p=this.parts;d.wide=.9+n()*.25,d.hair=yd[n()<.12?3:Math.floor(n()*3)];let x=new re(s.shirt[Math.floor(n()*s.shirt.length)]),m=new re(K0[Math.floor(n()*K0.length)]),g=new re(s.pants[Math.floor(n()*s.pants.length)]),y=n()<.3;p.torso.setColorAt(f,x),p.armL.setColorAt(f,y?m:x),p.armR.setColorAt(f,y?m:x),p.handL.setColorAt(f,m),p.handR.setColorAt(f,m),p.hips.setColorAt(f,g),p.legL.setColorAt(f,g),p.legR.setColorAt(f,g),p.head.setColorAt(f,m);let M=new re(s.hair?s.hair[Math.floor(n()*s.hair.length)]:Z0[Math.floor(n()*Z0.length)]),S=new re(s.shirt[Math.floor(n()*s.shirt.length)]);for(let E of yd)p[E].setColorAt(f,E==="cap"?S:M);d.init={x:d.x,z:d.z,s:d.s,state:d.state},this.civs.push(d)});for(let u in this.parts)this.parts[u].instanceColor&&(this.parts[u].instanceColor.needsUpdate=!0)}reset(){for(let e of this.civs)Object.assign(e,{x:e.init.x,z:e.init.z,s:e.init.s,state:e.init.state,t:0,alarmCool:0,sleepT:0,y:0,hop:0}),e.home.type==="loop"?this.loopPos(e):this.newTarget(e)}loopPos(e){let[t,n,s,r]=e.home.r,o=s-t,a=r-n,l=2*(o+a),c=(e.s%l+l)%l,h,u,f,d=e.off;c<o?(h=t+c,u=n-d,f=Math.PI/2):(c-=o)<a?(h=s+d,u=n+c,f=0):(c-=a)<o?(h=s-c,u=r+d,f=-Math.PI/2):(c-=o,h=t-d,u=r-c,f=Math.PI),e.x=h,e.z=u,e.yaw=e.dir>0?f:f+Math.PI}nearestS(e){let[t,n,s,r]=e.home.r,o=s-t,a=r-n,l=[[Math.max(0,Math.min(o,e.x-t)),Math.abs(e.z-n)],[o+Math.max(0,Math.min(a,e.z-n)),Math.abs(e.x-s)],[o+a+Math.max(0,Math.min(o,s-e.x)),Math.abs(e.z-r)],[2*o+a+Math.max(0,Math.min(a,r-e.z)),Math.abs(e.x-t)]];return l.sort((c,h)=>c[1]-h[1]),l[0][0]}newTarget(e){let t=e.home.r,n=this.R;e.tx=t[0]+n()*(t[2]-t[0]),e.tz=t[1]+n()*(t[3]-t[1])}sleepAround(e,t,n){let s=0,r=0;for(let o of this.civs)o.state!=="sleep"&&(o.x-e)**2+(o.z-t)**2<n*n&&(o.state="sleep",o.sleepT=this.cfg.sleepT||18,o.t=0,s++,r+=o.owed*si.sleepRefund,o.owed=0);return{n:s,refund:r}}awakeNear(e,t,n){for(let s of this.civs)if(s.state!=="sleep"&&(s.x-e)**2+(s.z-t)**2<n*n)return!0;return!1}scare(e,t,n,s){e.state=s?"notice":"flee",e.t=0,e.hop=s?.25:0;let r=e.x-t,o=e.z-n,a=Math.hypot(r,o)||1;e.fleeX=r/a,e.fleeZ=o/a,e.fleeSpeed=4.2+this.R()*1.8,e.yaw=Math.atan2(-r,-o)}update(e,t,n){let s=this.world,r=this.cfg,o=this.R,a=0,l=0,c=0,h=0,u=0,f=!1;this.screamT-=e;let d=(t.sneaking?si.sneakVis:1)*(t.shade?si.coverVis:1),p=t.tier>=1?si.tierVis:1,x=(r.visR||22)*d*p,m=x*x,g=Math.cos((r.fov||70)*Math.PI/180),y=t.tier>=1?si.tierLook:1,M=r.panicMax||r.panic||30,S=t.noisy?si.noiseR*si.noiseR:0,E=[];for(let _ of this.civs){_.t+=e,_.alarmCool-=e,_.ph+=e*(_.state==="flee"?11:_.state==="walk"||_.state==="return"||_.state==="wander"&&_.idle<=0?6.2*_.speed/1.4:1.5);let v=t.x-_.x,b=t.z-_.z,P=v*v+b*b;if(t.active&&!t.airborne&&_.state!=="sleep"&&_.state!=="notice"&&P<m&&Math.abs(t.y-_.y)<(r.seeUp||7)&&(_.look-=e,_.look<=0)){_.look=(.15+o()*.12)*y;let L=Math.sqrt(P),R=Math.sin(_.yaw),U=Math.cos(_.yaw),I=(R*v+U*b)/(L||1),O=_.state!=="flee"&&_.state!=="cower",w=t.sneaking?si.sneakBlind:4.5,F=P<S;if((L<w||F||I>g)&&s.clearLine(_.x,_.y+LS,_.z,t.x,t.y+.7,t.z))if(O){let K=_.alarmCool<=0;if(_.alarmCool=25,this.scare(_,t.x,t.z,!0),K){a++;let G=Math.max(0,Math.min(1,1-L/(x||1))),q=M*(si.panicFloor+(1-si.panicFloor)*G);c+=q,_.owed+=q,h=t.x,u=t.z,f=!0}}else _.fleeX=-v/(L||1),_.fleeZ=-b/(L||1),_.t=Math.min(_.t,1),_.state==="cower"&&(_.state="flee",_.t=0)}let C=0;switch(_.state){case"walk":{_.s+=_.speed*e*_.dir,this.loopPos(_),C=_.speed;break}case"wander":{if(_.idle>0){_.idle-=e,C=0;break}let L=_.tx-_.x,R=_.tz-_.z,U=Math.hypot(L,R);if(U<.6){_.idle=1+o()*4,this.newTarget(_);break}_.yaw=Math.atan2(L,R),_.x+=L/U*_.speed*e,_.z+=R/U*_.speed*e,C=_.speed,this.v.set(_.x,_.y,_.z),s.pushOut(this.v,.3,1.7)&&this.newTarget(_),_.x=this.v.x,_.z=this.v.z;break}case"notice":{_.yaw=Math.atan2(v,b),_.t>.55&&(_.state="flee",_.t=0,E.push(_));break}case"flee":{l++;let L=_.fleeSpeed*(_.t<.3?_.t/.3:1),R=Math.sin(_.ph*.13+_.i)*.35,U=_.fleeX*Math.cos(R)-_.fleeZ*Math.sin(R),I=_.fleeX*Math.sin(R)+_.fleeZ*Math.cos(R);if(_.x+=U*L*e,_.z+=I*L*e,_.yaw=Math.atan2(U,I),C=L,this.v.set(_.x,_.y,_.z),s.pushOut(this.v,.3,1.7)){let O=_.fleeX;_.fleeX=_.fleeX*.8-_.fleeZ*.6*(_.i%2?1:-1),_.fleeZ=_.fleeZ*.8+O*.6*(_.i%2?1:-1);let w=Math.hypot(_.fleeX,_.fleeZ)||1;_.fleeX/=w,_.fleeZ/=w}_.x=this.v.x,_.z=this.v.z,s.inWater(_.x,_.z)&&(_.fleeX=-_.fleeX,_.fleeZ=-_.fleeZ,_.x+=_.fleeX,_.z+=_.fleeZ),_.t>4.5&&P>784&&(_.state="cower",_.t=0),_.t>9&&(_.state="cower",_.t=0);break}case"cower":{_.t>2.6&&(_.state="return",_.t=0);break}case"return":{if(_.home.type==="plaza"){let I=_.home.r;if(_.x>I[0]&&_.x<I[2]&&_.z>I[1]&&_.z<I[3]){_.state="wander",_.idle=1;break}_.tx=(I[0]+I[2])/2,_.tz=(I[1]+I[3])/2}else if(_.t<.05){_.s=this.nearestS(_);let I=_.x,O=_.z;this.loopPos(_),_.tx=_.x,_.tz=_.z,_.x=I,_.z=O}let L=_.tx-_.x,R=_.tz-_.z,U=Math.hypot(L,R);if(U<.8||_.t>30&&P>3600){_.home.type==="loop"?(_.state="walk",this.loopPos(_)):(_.x=_.tx,_.z=_.tz,_.state="wander");break}_.yaw=Math.atan2(L,R),_.x+=L/U*_.speed*1.1*e,_.z+=R/U*_.speed*1.1*e,C=_.speed,this.v.set(_.x,_.y,_.z),s.pushOut(this.v,.3,1.7),_.x=this.v.x,_.z=this.v.z;break}case"sleep":{_.sleepT-=e,_.sleepT<=0&&(_.state="return",_.t=0);break}}_.mv=C,_.hop>0&&(_.hop=Math.max(0,_.hop-e))}for(let _ of E){this.screamT<=0&&Math.hypot(_.x-t.x,_.z-t.z)<45&&(Ct("scream",_.scale<.95?1.25:.9+this.R()*.3),this.screamT=.35);for(let v of this.civs){if(v===_||v.state==="flee"||v.state==="notice"||v.state==="sleep"||v.state==="cower")continue;let b=v.x-_.x,P=v.z-_.z;b*b+P*P<64&&(this.scare(v,t.x,t.z,!1),v.fleeSpeed*=.9)}}if(t.tier>=2&&t.lastSeen){let _=t.lastSeen.x,v=t.lastSeen.z;for(let b of this.civs){if(b.state!=="walk"&&b.state!=="wander"&&b.state!=="return")continue;let P=_-b.x,C=v-b.z,L=P*P+C*C;if(L>si.huntedR*si.huntedR||L<4)continue;let U=Math.atan2(P,C)-b.yaw;U=Math.atan2(Math.sin(U),Math.cos(U)),b.yaw+=U*Math.min(1,e*1.6)}}return this.draw(n),{witnesses:a,fleeing:l,panicGain:c,seen:f?{x:h,z:u}:null}}draw(e){let t=this.parts,n=this.m4,s=this.m4b,r=this.m4c,o=this.q,a=this.e,l=this.v,c=this.sc;this._leg||(this._leg=(x,m,g)=>{s.makeRotationX(g),s.setPosition(m*.095,.84,0),r.multiplyMatrices(n,s),x.setMatrixAt(this._ci,r)},this._arm=(x,m,g,y)=>{a.set(g,0,y,"XYZ"),o.setFromEuler(a),s.makeRotationFromQuaternion(o),s.setPosition(m*.24,1.4,0),r.multiplyMatrices(n,s),x.setMatrixAt(this._ci,r),(m>0?t.handL:t.handR).setMatrixAt(this._ci,r)},this._zero=new Fe().makeScale(0,0,0));let h=0,u=0,f=!1;this._slotOf||(this._slotOf=new Int32Array(this.civs.length).fill(-1));for(let x of this.pool)x.visible=!1;let d=e.position.x,p=e.position.z;for(let x of this.civs){if((x.x-d)**2+(x.z-p)**2>NS)continue;let g=u++;if(this._slotOf[g]!==x.i){this._slotOf[g]=x.i;for(let L in this.baseCol){let R=t[L].instanceColor.array,U=this.baseCol[L];R[g*3]=U[x.i*3],R[g*3+1]=U[x.i*3+1],R[g*3+2]=U[x.i*3+2]}f=!0}let y=x.state==="sleep",M=x.state==="cower";a.set(y?-Math.PI/2:x.state==="flee"?.18:0,x.yaw,0,"YXZ"),o.setFromEuler(a);let S=y?.14:x.y+(x.hop>0?Math.sin((.25-x.hop)/.25*Math.PI)*.22:0);l.set(x.x,S,x.z),c.set(x.scale*x.wide,x.scale*(M?.72:1),x.scale*(.85+x.wide*.15)),n.compose(l,o,c),y&&r.makeTranslation(0,0,0);let E=Math.sin(x.ph),_=Math.min(1.1,x.mv*.28),v=x.state==="flee",b=x.state==="notice";s.makeTranslation(0,.86,0),r.multiplyMatrices(n,s),t.torso.setMatrixAt(g,r),t.hips.setMatrixAt(g,r),s.makeTranslation(0,1.62,0),r.multiplyMatrices(n,s),t.head.setMatrixAt(g,r);for(let L of yd)t[L].setMatrixAt(g,L===x.hair?r:this._zero);let P=this._leg,C=this._arm;if(this._ci=g,P(t.legL,1,E*_*.7+(M?-.9:0)),P(t.legR,-1,-E*_*.7+(M?-.9:0)),v?(C(t.armL,1,-2.7+Math.sin(x.ph*1.3)*.5,.35),C(t.armR,-1,-2.7+Math.cos(x.ph*1.3)*.5,-.35)):b?(C(t.armL,1,-1.2,.6),C(t.armR,-1,-1.2,-.6)):M?(C(t.armL,1,-2.9,.9),C(t.armR,-1,-2.9,-.9)):x.pose==="phone"&&x.mv<.2?(C(t.armL,1,0,.08),C(t.armR,-1,-1.9,.3)):(C(t.armL,1,-E*_*.6,.08),C(t.armR,-1,E*_*.6,-.08)),h<this.pool.length&&(b||v&&x.t<1.6||y)){let L=this.pool[h++];L.visible=!0,L.material.map=y?this.zTex:this.exTex,L.position.set(x.x,(y?.9:2.25*x.scale)+(y?Math.sin(x.t*2)*.1:0),x.z)}}for(let x in t)t[x].count=u,t[x].instanceMatrix.needsUpdate=!0,f&&t[x].instanceColor&&(t[x].instanceColor.needsUpdate=!0)}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),this.scene.remove(this.group)}};var il=1.7,Lt={patrolSpeed:2.6,pursueSpeed:11,searchSpeed:6.5,visR:34,fov:40,lockT:.32,grabR:1.6,loseT:1.6,searchT:12,sleepT:9,sleepR:18,groggyT:2,radioT:8,maxCalled:2,sneakVis:.75,coverVis:.6,seeUp:14,lookEvery:.12},wr="#15161c";var DS=["#f2d2b6","#c68b62","#8a5a3a"];function US(){let i=ii(rn.torso(),(t,n,s)=>s>.07&&n>.5&&Math.abs(t)<(n-.44)*.6?[3.4,3.6,4]:[1,1,1]),e=ii(rn.head(),(t,n,s)=>s>.055&&n>-.035&&n<.055?[.05,.05,.07]:[1,1,1]);return{torso:i,head:e}}var vd=i=>i.state==="sleep"||i.state==="groggy",Uh=class{constructor(e,t,n){this.world=e,this.scene=t,this.group=new tt,t.add(this.group),this.men=(n||[]).map((u,f)=>this.make(u,f)),this.called=0;let s=Math.max(1,this.men.length+Lt.maxCalled);this.cap=s;let r=US(),o=(u,f)=>{let d=new Gn(u,new Bt({color:f,vertexColors:!!u.attributes.color}),s);return d.castShadow=!0,d.frustumCulled=!1,d.count=0,this.group.add(d),d};this.parts={torso:o(r.torso,wr),hips:o(rn.hips(),wr),head:o(r.head,DS[0]),hat:o(rn.cap(),wr),legL:o(rn.leg(),wr),legR:o(rn.leg(),wr),armL:o(rn.arm(),wr),armR:o(rn.arm(),wr)},this.parts.hat.castShadow=!1;let a=18,l=[0,0,0];for(let u=0;u<=a;u++){let f=(-Lt.fov+2*Lt.fov*(u/a))*Math.PI/180;l.push(Math.sin(f),0,Math.cos(f))}let c=[];for(let u=1;u<=a;u++)c.push(0,u,u+1);let h=new gt;h.setAttribute("position",new wt(new Float32Array(l),3)),h.setIndex(c),this.cone=new Gn(h,new ut({transparent:!0,opacity:.22,depthWrite:!1,side:ln,fog:!0}),s);for(let u=0;u<s;u++)this.cone.setColorAt(u,new re("#67c8ff"));this.cone.material.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
#ifdef USE_COLOR
 if (vColor.r > vColor.b * 2.0) diffuseColor.a = 0.55;
#endif`)},this.cone.frustumCulled=!1,this.cone.count=0,this.group.add(this.cone),this.m4=new Fe,this.q=new Ht,this.e=new vn,this.v=new D,this.sc=new D,this.col=new re}make(e,t){let n=e.route&&e.route.length?e.route:[[e.x,e.z]];return{i:t,route:n,routeI:0,x:n[0][0],z:n[0][1],y:e.y||0,yaw:0,state:"patrol",t:0,look:Math.random()*Lt.lookEvery,lock:0,ph:Math.random()*6,lastX:0,lastZ:0,loseT:0,searchT:0,sleepT:0,radioT:0,calledIn:!1,slide:0,slideDir:t%2?1:-1,scan:Math.random()*6,home:n[0]}}reset(){for(let e of this.men)e.state="patrol",e.t=0,e.lock=0,e.loseT=0,e.searchT=0,e.sleepT=0,e.radioT=0,e.calledIn=!1,e.routeI=0,e.x=e.home[0],e.z=e.home[1];this.men=this.men.filter(e=>!e.spawned),this.called=0}awakeNear(e,t,n){for(let s of this.men)if(!vd(s)&&(s.x-e)**2+(s.z-t)**2<n*n)return!0;return!1}chaser(e,t){let n=null,s=1/0;for(let r of this.men){if(r.state!=="pursue"&&r.state!=="lock")continue;let o=Math.hypot(r.x-e,r.z-t);o<s&&(s=o,n=r)}return n&&{m:n,d:s}}sleepAround(e,t,n){let s=0;for(let r of this.men)vd(r)||(r.x-e)**2+(r.z-t)**2<n*n&&(r.state="sleep",r.sleepT=Lt.sleepT,r.t=0,r.radioT=0,s++);return s}callIn(e,t,n){if(this.called>=Lt.maxCalled||this.men.length>=this.cap)return!1;let s=this.world,r=n||0;for(let o of[55,75,95,115])for(let a=0;a<16;a++){let l=a/16*6.283+o,c=e+Math.cos(l)*o,h=t+Math.sin(l)*o;if(s.solid(c,1,h)||s.inWater(c,h))continue;let u=s.groundAt(c,h,r+3,.34,1.2);if(Math.abs(u-r)>4)continue;let f=this.make({x:c,z:h,route:[[c,h]]},this.men.length);return f.y=u,f.spawned=!0,f.state="search",f.searchT=Lt.searchT*1.5,f.lastX=e,f.lastZ=t,this.men.push(f),this.called++,!0}return!1}update(e,t,n){let s=this.world,r=Math.cos(Lt.fov*Math.PI/180),o=!1,a=0,l=!1;for(let c of this.men){if(c.t+=e,c.ph+=e*(c.state==="pursue"?13:c.state==="search"?9:4.2),c.state==="sleep"){c.sleepT-=e,c.sleepT<=0&&(c.state="groggy",c.t=0);continue}if(c.state==="groggy"){c.t>=Lt.groggyT&&(c.state="search",c.searchT=Lt.searchT*.5,c.t=0);continue}let h=t.x-c.x,u=t.z-c.z,f=h*h+u*u,d=!1;if(t.active){let p=Lt.visR*(t.sneaking?Lt.sneakVis:1)*(t.shade?Lt.coverVis:1);if(f<p*p&&Math.abs(t.y-c.y)<Lt.seeUp&&(c.look-=e,c.look<=0)){c.look=Lt.lookEvery;let x=Math.sqrt(f)||1,m=Math.sin(c.yaw),g=Math.cos(c.yaw),y=(m*h+g*u)/x;(x<3||y>r)&&s.clearLine(c.x,c.y+il,c.z,t.x,t.y+.7,t.z)&&(d=!0)}}switch(d&&(c.lastX=t.x,c.lastZ=t.z,l=!0),c.state){case"patrol":{if(d){c.state="lock",c.lock=Lt.lockT,Ct("spot");break}this.walkRoute(c,e,Lt.patrolSpeed),c.scan+=e*.9,c.yaw+=Math.sin(c.scan)*e*.8;break}case"lock":{this.face(c,c.lastX,c.lastZ,e,14),c.lock-=e,c.lock<=0&&(c.state="pursue",c.t=0,c.radioT=0,c.loseT=0,Ct("siren"));break}case"pursue":{a++,this.face(c,c.lastX,c.lastZ,e,8),this.step(c,c.lastX,c.lastZ,e,Lt.pursueSpeed),d?c.loseT=0:c.loseT+=e,f<Lt.grabR*Lt.grabR&&d&&(o=!0),c.radioT+=e,!c.calledIn&&c.radioT>Lt.radioT&&(c.calledIn=!0,this.callIn(c.lastX,c.lastZ,t.y)&&Ct("radio")),c.loseT>Lt.loseT&&(c.state="search",c.searchT=Lt.searchT,c.t=0);break}case"search":{if(d){c.state="lock",c.lock=Lt.lockT*.5,Ct("spot");break}c.searchT-=e;let p=c.lastX-c.x,x=c.lastZ-c.z;p*p+x*x>9?(this.face(c,c.lastX,c.lastZ,e,6),this.step(c,c.lastX,c.lastZ,e,Lt.searchSpeed)):(c.scan+=e*1.6,c.yaw+=Math.sin(c.scan)*e*2.2),c.searchT<=0&&(c.state=c.spawned?"leave":"patrol",c.t=0);break}case"leave":{this.step(c,c.x+(c.x-t.x),c.z+(c.z-t.z),e,Lt.searchSpeed),(c.x-t.x)**2+(c.z-t.z)**2>4e4&&(c.gone=!0);break}}}return this.men.some(c=>c.gone)&&(this.men=this.men.filter(c=>!c.gone),this.called=Math.max(0,this.called-1)),this.draw(n),{captured:o,pursuing:a,spotted:l}}face(e,t,n,s,r){let a=Math.atan2(t-e.x,n-e.z)-e.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),e.yaw+=a*Math.min(1,s*r)}step(e,t,n,s,r){let o=t-e.x,a=n-e.z,l=Math.hypot(o,a)||1,c=o/l,h=a/l;if(e.slide>0){e.slide-=s;let p=-h*e.slideDir,x=c*e.slideDir;c=c*.4+p,h=h*.4+x;let m=Math.hypot(c,h)||1;c/=m,h/=m}let u=e.x,f=e.z;this.v.set(e.x+c*r*s,e.y,e.z+h*r*s);let d=this.world.pushOut(this.v,.34,1.7);e.x=this.v.x,e.z=this.v.z,d&&e.slide<=0&&(e.slide=.7),d&&Math.hypot(e.x-u,e.z-f)<r*s*.25&&(e.slideDir=-e.slideDir),e.y=this.world.groundAt(e.x,e.z,e.y+1,.34,.6)}walkRoute(e,t,n){let s=e.route[e.routeI%e.route.length],r=s[0]-e.x,o=s[1]-e.z;if(r*r+o*o<4){e.routeI=(e.routeI+1)%e.route.length;return}this.face(e,s[0],s[1],t,3),this.step(e,s[0],s[1],t,n)}draw(e){let t=this.parts,n=this.m4,s=this.q,r=this.e,o=this.v,a=this.sc,l=new Fe,c=new Fe,h=0;for(let u of this.men){if(e&&e.position&&Math.abs(u.x-e.position.x)>320)continue;let f=u.state==="sleep";r.set(f?-Math.PI/2:0,u.yaw,0,"YXZ"),s.setFromEuler(r),a.set(1,1,1),o.set(u.x,u.y+(f?.25:0),u.z),n.compose(o,s,a);let d=f?0:Math.sin(u.ph),x=(u.state==="pursue"||u.state==="search"||u.state==="patrol")&&!f?d*(u.state==="pursue"?.85:.4):0,m=(E,_,v,b,P)=>{l.makeRotationX(P||0),l.setPosition(_,v,b),c.multiplyMatrices(n,l),E.setMatrixAt(h,c)};m(t.torso,0,.98,0),m(t.hips,0,.98,0),m(t.head,0,1.72,0),m(t.hat,0,1.73,0),m(t.legL,-.095,.86,0,x),m(t.legR,.095,.86,0,-x),m(t.armL,-.26,1.52,0,-x*.8),m(t.armR,.26,1.52,0,x*.8);let g=u.state==="pursue"||u.state==="lock",y=u.state==="search";this.col.set(g?"#ff2a35":y?"#ffb020":"#67c8ff"),this.cone.setColorAt(h,this.col);let M=vd(u),S=M?0:Lt.visR;if(!M){let E=u.x+Math.sin(u.yaw)*S,_=u.z+Math.cos(u.yaw)*S;if(!this.world.clearLine(u.x,u.y+il,u.z,E,u.y+il,_)){let v=2,b=S;for(let P=0;P<6;P++){let C=(v+b)/2;this.world.clearLine(u.x,u.y+il,u.z,u.x+Math.sin(u.yaw)*C,u.y+il,u.z+Math.cos(u.yaw)*C)?v=C:b=C}S=v}}r.set(0,u.yaw,0,"YXZ"),s.setFromEuler(r),a.set(S,1,S),o.set(u.x,u.y+.06,u.z),l.compose(o,s,a),this.cone.setMatrixAt(h,l),h++}for(let u in t)t[u].count=h,t[u].instanceMatrix.needsUpdate=!0;this.cone.count=h,this.cone.instanceMatrix.needsUpdate=!0,this.cone.instanceColor&&(this.cone.instanceColor.needsUpdate=!0)}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),this.scene.remove(this.group)}};var Oi={range:60,gateRange:90,touch:2.6,pulseSlow:1.4,pulseFast:7,openT:2.4,gazeT:8,gazeStar:4,openGrace:11},$0="#ffc46b";function FS(){return Jt(512,512,(i,e,t)=>{let n=i.createRadialGradient(e*.55,t*.4,10,e/2,t/2,e*.6);n.addColorStop(0,"#5fe0c8"),n.addColorStop(.25,"#2a6fb0"),n.addColorStop(.6,"#2a1f6a"),n.addColorStop(1,"#0a0824"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=7,r=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<260;o++){i.fillStyle=`rgba(255,255,255,${.35+r()*.65})`;let a=r()<.08?3:1.4;i.beginPath(),i.arc(r()*e,r()*t,a,0,7),i.fill()}for(let[o,a,l,c]of[[170,330,46,"#ffd9a0"],[356,372,20,"#ff9a8a"]]){let h=i.createRadialGradient(o-l*.35,a-l*.35,l*.1,o,a,l);h.addColorStop(0,"#ffffff"),h.addColorStop(.35,c),h.addColorStop(1,"#4a2a5a"),i.fillStyle=h,i.beginPath(),i.arc(o,a,l,0,7),i.fill()}},!1)}var Fh=class{constructor(e,t,n,s){this.scene=e,this.cfg=t,this.found=n,this.group=new tt,e.add(this.group),this.phase=0,this.level=0,this.pulse=0,this.openK=0,this.told=!1;let r=(a,l)=>{let c=new Qn(new zn({map:s,color:a,blending:Mn,depthWrite:!1,transparent:!0}));return c.scale.setScalar(l),c};this.src=t.places.map(a=>{let l=new tt;l.position.set(...a.pos);let c=new ke(new wi(.22,1),new ut({color:"#fff0cc"}));c.position.y=1.1,l.add(c);let h=new ke(new sn(.55,.035,6,32),new ut({color:$0}));h.position.y=1.1,l.add(h);let u=r($0,2.4);return u.position.y=1.1,l.add(u),l.visible=!this.has(a.id),this.group.add(l),{p:a,g:l,ring:h,halo:u,at:new D(a.pos[0],a.pos[1]+.6,a.pos[2])}});let o=t.gate.ring;this.gateAt=new D(...t.gate.pos),this.window=new tt,this.window.position.set(...o.pos),this.window.rotation.y=o.ry,this.disc=new ke(new li(o.radius,48),new ut({map:FS(),side:ln,fog:!1})),this.window.add(this.disc),this.window.visible=!1,this.group.add(this.window),this.star=r("#9ffff0",150),this.star.material.fog=!1,this.star.visible=!1,this.group.add(this.star),this.starCore=r("#ffffff",46),this.starCore.material.fog=!1,this.starCore.visible=!1,this.group.add(this.starCore),this.starDir=new D(...t.gate.star).normalize(),this.seen=!1,this.opened&&(this.openK=1)}has(e){return this.found.includes(e)}get count(){return this.cfg.places.filter(e=>this.has(e.id)).length}get total(){return this.cfg.places.length}get awake(){return this.count===this.total}get opened(){return this.has(this.cfg.gate.id)}restart(){this.seen=!1}update(e,t,n){let s=null,r=0,o=n.x,a=n.y+.6,l=n.z;for(let c of this.src){if(this.has(c.p.id)){c.g.visible=!1;continue}c.g.visible=!0,c.ring.rotation.set(t*1.3,t*.9,0),c.halo.scale.setScalar(2.2+this.pulse*1.4);let h=Math.hypot(c.at.x-o,c.at.y-a,c.at.z-l);if(h<Oi.touch&&!s){this.found.push(c.p.id),c.g.visible=!1,s={type:"find",place:c.p,at:c.at,last:this.awake};continue}r=Math.max(r,1-h/Oi.range)}if(this.awake){let c=this.cfg.gate,h=Math.hypot(this.gateAt.x-o,this.gateAt.z-l);this.opened||(r=Math.max(r,1-h/Oi.gateRange)),!s&&!this.seen&&h<c.r&&Math.abs(n.y-this.gateAt.y)<7&&(this.seen=!0,this.opened?s={type:"revisit",gate:c}:(this.found.push(c.id),s={type:"open",gate:c,at:new D(...c.ring.pos)}))}if(this.opened){this.openK=Math.min(1,this.openK+e/Oi.openT);let c=1-(1-this.openK)**3;this.window.visible=!0,this.disc.scale.setScalar(Math.max(.001,c)),this.disc.rotation.z=t*.03,this.star.visible=!0,this.star.material.opacity=c*(.85+.15*Math.sin(t*3)),this.star.position.set(o+this.starDir.x*1500,this.starDir.y*1500,l+this.starDir.z*1500),this.starCore.visible=!0,this.starCore.material.opacity=c,this.starCore.position.copy(this.star.position)}return this.level=Math.max(0,r),this.level>0&&(this.phase+=e*6.283*(Oi.pulseSlow+(Oi.pulseFast-Oi.pulseSlow)*this.level**2)),this.pulse=this.level>0?.5+.5*Math.sin(this.phase):0,!s&&!this.told&&this.level>.2&&this.found.length===0&&(this.told=!0,s={type:"hear"}),s}dispose(){this.scene.remove(this.group),this.disc.material.map.dispose(),this.group.traverse(e=>{e.geometry&&!e.isSprite&&e.geometry.dispose(),e.material&&e.material.dispose()})}};function Md(i,e,t=null){let n=new tt;i.add(n);let s=new ft(2200,32,16),r=new An({side:Nn,depthWrite:!1,fog:!1,uniforms:{top:{value:new re(e.sky[0])},mid:{value:new re(e.sky[1])},bot:{value:new re(e.sky[2])},sunDir:{value:new D(...e.sunDir).normalize()},sunCol:{value:new re(e.sunDisk||"#fff4d0")},sunSize:{value:e.sunSize??.9985},...t?M0(t):{}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top, mid, bot, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
      ${t?v0:""}
      void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(mid, top, pow(clamp(h*1.6,0.0,1.0), 0.7)) : mix(mid, bot, clamp(-h*6.0,0.0,1.0));
        float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * smoothstep(sunSize, 1.0, s) * 1.5 + sunCol * pow(max(s,0.0), 24.0) * 0.25;
        ${t?"vec4 cl = clouds(normalize(vP), normalize(sunDir)); c = mix(c, cl.rgb, cl.a);":""}
        gl_FragColor = vec4(c, 1.0); }`}),o=new ke(s,r);if(t&&(o.renderOrder=4),n.add(o),e.stars){let f=new Float32Array(4200);for(let p=0;p<1400;p++){let x=Math.random()*2-1,m=Math.random()*6.283,g=Math.sqrt(1-x*x),y=Math.abs(x)*.95+.05;f[p*3]=Math.cos(m)*g*2e3,f[p*3+1]=y*2e3,f[p*3+2]=Math.sin(m)*g*2e3}let d=new gt;d.setAttribute("position",new wt(f,3)),n.add(new fs(d,new Os({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.85})))}if(e.moon){let u=new ke(new ft(40,16,12),new ut({color:e.moon,fog:!1}));u.position.set(...new D(...e.moonDir).normalize().multiplyScalar(1900).toArray()),n.add(u)}let a=new La(e.hemi[0],e.hemi[1],e.hemi[2]);n.add(a);let l=new dr(e.sun[0],e.sun[1]);l.castShadow=!0,l.shadow.mapSize.set(1024,1024);let c=l.shadow.camera;c.left=-38,c.right=38,c.top=38,c.bottom=-38,c.near=1,c.far=400,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,i.add(l),i.add(l.target);let h=new D(...e.sunDir).normalize();return i.fog=new oa(e.fog,e.fogNear,e.fogFar),{group:n,sun:l,follow(u){n.position.set(u.x,0,u.z),l.position.set(u.x+h.x*180,h.y*180,u.z+h.z*180),l.target.position.set(u.x,0,u.z)},dispose(){i.remove(n),i.remove(l),i.remove(l.target),n.traverse(u=>{u.geometry&&u.geometry.dispose(),u.material&&u.material.dispose()}),l.dispose()}}}var J0="varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 1.0, 1.0); }",OS=()=>{let i=new gt;return i.setAttribute("position",new qe([-1,-1,0,3,-1,0,-1,3,0],3)),i},Oh=class{constructor(e,t,n){let s=this.cfg=e.cfg.glow;this.look=e,this.scene=n,this.on=!0,this.owned=[];let r=p=>(this.owned.push(p),p);this.lights=new cs,this.lights.matrixWorldAutoUpdate=!0;let o=r(new ut({color:"#000000"})),a=new Map,l=p=>{let x=p.userData.lookUniforms;if(a.has(p))return a.get(p);let m=r(new An({uniforms:{uWin:x.uWin,uWinCol:x.uWinCol,uLit:x.uLit,uK:{value:s.windows},uFade:{value:s.fade}},vertexShader:"attribute vec3 color; varying vec2 vUv; flat varying vec3 vSeed; varying float vD; void main(){ vUv = uv; vSeed = color * 91.7 + normal * vec3(3.1, 5.3, 7.7); vec4 p = modelViewMatrix * vec4(position, 1.0); vD = -p.z; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 vUv; flat varying vec3 vSeed; varying float vD; uniform sampler2D uWin; uniform vec3 uWinCol; uniform vec2 uLit; uniform float uK, uFade; ${Ff}
          void main(){ vec4 w = litWindow(vUv, vSeed, uLit.x); gl_FragColor = vec4(uWinCol * windowTint(w.z) * texture2D(uWin, vUv).r * w.x * uK * exp(-vD / uFade), 1.0); }`}));return a.set(p,m),m},c=[],h=new D;for(let p of t.root.children){if(!p.isMesh||p.isInstancedMesh||p.renderOrder<0)continue;let x=p.material,m=null;if(x.userData.wall?m=l(x):x.isMeshBasicMaterial&&!x.transparent?m=x:x.isMeshLambertMaterial&&p.renderOrder===0&&(m=o),!m)continue;if(m===o){p.updateWorldMatrix(!0,!1);let y=p.geometry.attributes.position,M=p.geometry.index,S=M?M.count:y.count;for(let E=0;E<S;E++)h.fromBufferAttribute(y,M?M.getX(E):E).applyMatrix4(p.matrixWorld),c.push(h.x,h.y,h.z);continue}let g=new ke(p.geometry,m);g.matrixAutoUpdate=!1,p.updateWorldMatrix(!0,!1),g.matrix.copy(p.matrixWorld),this.lights.add(g)}if(c.length){let p=r(new gt);p.setAttribute("position",new qe(c,3)),this.lights.add(new ke(p,o))}let u=t.cfg.night?t.props.lamp||[]:[],f=e.cfg.lampReach;if(this.lampAt=u.map(p=>[p.x+Math.cos(p.rot)*f,p.y+5.85,p.z-Math.sin(p.rot)*f]),u.length){let p=r(new gt);p.setAttribute("position",new qe(this.lampAt.flat(),3)),this.lampMat=r(new An({uniforms:{uCol:{value:new re(e.cfg.poolColor).multiplyScalar(s.lamps)},uPx:{value:1},uFade:{value:s.fade}},vertexShader:`uniform float uPx, uFade; varying float vK; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; float s = uPx * 0.55 / -p.z; gl_PointSize = max(s, 2.0); vec2 n = abs(gl_Position.xy / gl_Position.w);
          vK = min(1.0, s * s / 4.0 + 0.12) * exp(p.z / uFade) * (1.0 - smoothstep(0.7, 0.98, max(n.x, n.y))); }`,fragmentShader:"uniform vec3 uCol; varying float vK; void main(){ vec2 d = gl_PointCoord - 0.5; gl_FragColor = vec4(uCol * vK * (1.0 - smoothstep(0.35, 0.5, length(d))), 1.0); }"}));let x=new fs(p,this.lampMat);x.frustumCulled=!1,this.lights.add(x)}let d=p=>r(new jn(4,4,{depthBuffer:p,type:xi,magFilter:Yt,minFilter:Yt}));if(this.rtLights=d(!0),this.rtA=d(!1),this.rtTight=d(!1),this.rtB=d(!1),this.rtWide=d(!1),this.quad=new ke(r(OS()),null),this.quad.frustumCulled=!1,this.quadScene=new cs,this.quadScene.add(this.quad),this.quadCam=new ur,this.blur=r(new An({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},d:{value:new oe}},vertexShader:J0,fragmentShader:`uniform sampler2D t; uniform vec2 d; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb * 0.227;
        c += (texture2D(t, vUv + d * 1.3846).rgb + texture2D(t, vUv - d * 1.3846).rgb) * 0.3162; c += (texture2D(t, vUv + d * 3.2308).rgb + texture2D(t, vUv - d * 3.2308).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }`})),this.over=new ke(this.quad.geometry,r(new An({transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,blending:Mc,blendSrc:Oa,blendDst:Ba,blendSrcAlpha:Sc,blendDstAlpha:Oa,uniforms:{a:{value:this.rtTight.texture},b:{value:this.rtWide.texture},uK:{value:new D(s.tight,s.wide,s.vignette)}},vertexShader:J0,fragmentShader:`uniform sampler2D a, b; uniform vec3 uK; varying vec2 vUv; void main(){ vec3 g = texture2D(a, vUv).rgb * uK.x + texture2D(b, vUv).rgb * uK.y;
        vec2 q = vUv - 0.5; gl_FragColor = vec4(1.0 - exp(-g), 1.0 - uK.z * smoothstep(0.12, 0.5, dot(q, q))); }`}))),this.over.frustumCulled=!1,this.over.renderOrder=999,n.add(this.over),u.length&&s.cone>0){let x=r(new $e(.16,s.coneWidth,5.8,14,1,!0).translate(0,-2.9,0)),m=this.cones=new Gn(x,r(new An({transparent:!0,depthWrite:!1,blending:Mn,fog:!1,toneMapped:!1,uniforms:{uCol:{value:new re(e.cfg.poolColor).multiplyScalar(s.cone)},uNoise:e.U.uNoise,uTime:e.U.uTime},vertexShader:"varying vec3 vN, vV, vW; varying float vH; void main(){ vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; vH = -position.y / 5.8; vec4 p = viewMatrix * w; vV = -p.xyz; vN = normalMatrix * mat3(instanceMatrix) * normal; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 vN, vV, vW; varying float vH; uniform vec3 uCol; uniform sampler2D uNoise; uniform float uTime; void main(){
          float d = length(vV), e = abs(dot(normalize(vN), vV / d)), n = texture2D(uNoise, vec2(vW.x + vW.z, vW.y) * 0.05 + uTime * vec2(0.012, -0.006)).r;
          gl_FragColor = vec4(uCol * e * e * (1.0 - vH) * (0.35 + 0.65 * (1.0 - vH)) * (0.6 + 0.8 * n) * smoothstep(1.5, 5.0, d) * exp(-d / 130.0), 1.0); }`})),u.length),g=new Fe;this.lampAt.forEach((y,M)=>{g.makeTranslation(y[0],y[1],y[2]),m.setMatrixAt(M,g)}),m.frustumCulled=!1,m.renderOrder=5,n.add(m)}this.size=new oe,this.w=0}_fit(e){e.getDrawingBufferSize(this.size);let t=Math.max(8,Math.round(this.size.x/this.cfg.shrink)),n=Math.max(8,Math.round(this.size.y/this.cfg.shrink));if(!(t===this.w&&n===this.h)){this.w=t,this.h=n,this.rtLights.setSize(t,n);for(let[s,r]of[[this.rtA,2],[this.rtTight,2],[this.rtB,5],[this.rtWide,5]])s.setSize(Math.ceil(t/r),Math.ceil(n/r))}}_blur(e,t,n,s){this.quad.material=this.blur;let r=this.blur.uniforms;r.t.value=t.texture,r.d.value.set(1/n.width,0),e.setRenderTarget(n),e.render(this.quadScene,this.quadCam),r.t.value=n.texture,r.d.value.set(0,1/s.height),e.setRenderTarget(s),e.render(this.quadScene,this.quadCam)}update(e,t){if(!this.on)return;this._fit(e),this.lampMat&&(this.lampMat.uniforms.uPx.value=this.h*t.projectionMatrix.elements[5]);let n=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rtLights),e.render(this.lights,t),this._blur(e,this.rtLights,this.rtA,this.rtTight),this._blur(e,this.rtTight,this.rtB,this.rtWide),e.setRenderTarget(null),e.shadowMap.autoUpdate=n}set(e){this.on=e,this.over.visible=e,this.cones&&(this.cones.visible=e)}get parts(){return[this.over,this.cones].filter(Boolean)}dispose(){for(let e of this.parts)this.scene.remove(e);this.cones&&this.cones.dispose(),this.owned.forEach(e=>e.dispose())}};function j0(i){let e=t=>{let n=new re(t);return`vec3(${n.r.toFixed(4)}, ${n.g.toFixed(4)}, ${n.b.toFixed(4)})`};lt.tonemapping_pars_fragment=lt.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{[^]*?return color; \}/,`vec3 CustomToneMapping( vec3 color ) {
    color = ACESFilmicToneMapping( color ); float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
    color = mix( vec3( l ), color, ${i.saturation.toFixed(3)} );
    color = mix( color, color * color * ( 3.0 - 2.0 * color ), ${i.contrast.toFixed(3)} );
    color += ${e(i.shadow)} * ${i.shadowAmt.toFixed(3)} * ( 1.0 - smoothstep( 0.0, 0.35, l ) ) + ${e(i.light)} * ${i.lightAmt.toFixed(3)} * smoothstep( 0.25, 0.9, l );
    return clamp( color, 0.0, 1.0 ); return color; }`)}var st={mx:0,my:0,camDX:0,camDY:0,jump:!1,jumpPressed:!1,power:!1,powerPressed:!1,keys:new Set};function Q0(i,e){let t={id:null,ox:0,oy:0},n={id:null,x:0,y:0},s=60,r=e.joyBase,o=e.joyKnob,a=(f,d)=>{let p=m=>{m.preventDefault(),m.stopPropagation(),st[d]||(st[d+"Pressed"]=!0),st[d]=!0,f.classList.add("down")},x=m=>{m.preventDefault(),m.stopPropagation(),st[d]=!1,f.classList.remove("down")};f.addEventListener("touchstart",p,{passive:!1}),f.addEventListener("touchend",x,{passive:!1}),f.addEventListener("touchcancel",x,{passive:!1}),f.addEventListener("mousedown",p),f.addEventListener("mouseup",x),f.addEventListener("mouseleave",x)};a(e.btnJump,"jump"),a(e.btnPower,"power"),i.addEventListener("touchstart",f=>{f.preventDefault();for(let d of f.changedTouches)d.clientX<window.innerWidth*.45&&t.id===null?(t.id=d.identifier,t.ox=d.clientX,t.oy=d.clientY,r.style.display="block",r.style.left=d.clientX-s+"px",r.style.top=d.clientY-s+"px",o.style.transform="translate(0px,0px)"):n.id===null&&(n.id=d.identifier,n.x=d.clientX,n.y=d.clientY)},{passive:!1}),i.addEventListener("touchmove",f=>{f.preventDefault();for(let d of f.changedTouches)if(d.identifier===t.id){let p=d.clientX-t.ox,x=d.clientY-t.oy,m=Math.hypot(p,x);m>s&&(p*=s/m,x*=s/m),st.mx=p/s,st.my=x/s,o.style.transform=`translate(${p}px,${x}px)`}else d.identifier===n.id&&(st.camDX+=d.clientX-n.x,st.camDY+=d.clientY-n.y,n.x=d.clientX,n.y=d.clientY)},{passive:!1});let l=f=>{for(let d of f.changedTouches)d.identifier===t.id&&(t.id=null,st.mx=st.my=0,r.style.display="none"),d.identifier===n.id&&(n.id=null)};i.addEventListener("touchend",l),i.addEventListener("touchcancel",l);let c=!1,h=0,u=0;i.addEventListener("mousedown",f=>{c=!0,h=f.clientX,u=f.clientY}),window.addEventListener("mouseup",()=>{c=!1}),window.addEventListener("mousemove",f=>{c&&(st.camDX+=f.clientX-h,st.camDY+=f.clientY-u,h=f.clientX,u=f.clientY)}),window.addEventListener("keydown",f=>{let d=f.key.toLowerCase();st.keys.has(d)||(st.keys.add(d),d===" "&&(st.jump=!0,st.jumpPressed=!0,f.preventDefault()),(d==="e"||d==="shift")&&(st.power=!0,st.powerPressed=!0))}),window.addEventListener("keyup",f=>{let d=f.key.toLowerCase();st.keys.delete(d),d===" "&&(st.jump=!1),(d==="e"||d==="shift")&&(st.power=!1)})}function Sd(){let i=st.mx,e=st.my,t=st.keys;(t.has("w")||t.has("arrowup"))&&(e-=1),(t.has("s")||t.has("arrowdown"))&&(e+=1),(t.has("a")||t.has("arrowleft"))&&(i-=1),(t.has("d")||t.has("arrowright"))&&(i+=1);let n=Math.hypot(i,e);return n>1&&(i/=n,e/=n),[i,e]}function eg(){st.jumpPressed=!1,st.powerPressed=!1,st.camDX=0,st.camDY=0}function tg(){st.mx=st.my=0,st.jump=st.power=!1,st.keys.clear()}var Td=new URLSearchParams(location.search).has("perf"),zs=[],al="",Ed=0,Bh=[],kh=0,sl=0,vi=null,rl=[],Uo=0,ol=!1,ll="",Hh=0,zh=0,Gh=1/0,bd=0,wd="";function ig(){Td&&(vi=document.createElement("div"),vi.style.cssText="position:fixed;left:max(10px,env(safe-area-inset-left));bottom:10px;z-index:50;font:11px/1.35 ui-monospace,Menlo,monospace;color:#9fffb0;background:rgba(0,0,0,.72);padding:6px 8px;border-radius:8px;white-space:pre;pointer-events:auto;max-width:70vw",vi.textContent="perf: waiting for play\u2026",vi.addEventListener("click",i=>{i.stopPropagation();let e=ll?ll+(al?`
`+al:""):vi.textContent;navigator.clipboard&&navigator.clipboard.writeText(e).then(()=>ng("copied"),()=>ng("copy failed"))}),document.body.appendChild(vi))}function ng(i){if(!vi)return;let e=vi.style.color;vi.style.color="#fff",vi.dataset.msg=i,setTimeout(()=>{vi.style.color=e},400)}function sg(i){Td&&(wd=i,zs=[],al="",Ed=sl=0,Bh=[],kh=0,rl=[],Uo=0,ol=!1,ll="",Hh=0,zh=0,Gh=1/0)}function rg(i,e,t,n,s=i){if(!Td||!vi)return;let r=e.info.render,o=e.getPixelRatio();if(t&&(zs.push(i),zs.length>9e3&&zs.splice(0,3e3)),t&&!ol&&(Uo+=i,rl.push(i),Uo>.5&&(s>.025&&Bh.push(Uo),s>kh&&(kh=s)),r.calls>Hh&&(Hh=r.calls),r.triangles>zh&&(zh=r.triangles),o<Gh&&(Gh=o),Uo>=60&&BS(o,n)),sl+=t?i:0,bd+=i,bd<.5)return;if(bd=0,ol&&sl-Ed>5){Ed=sl;let u=0,f=zs.length;for(;f>0&&u<60;)u+=zs[--f];let d=zs.slice(f),p=[...d].sort((x,m)=>m-x).slice(0,Math.max(1,Math.floor(d.length*.01)));al=`played ${Math.floor(sl/60)} min. last minute: avg ${(d.length/u).toFixed(1)}, 1% low ${(p.length/p.reduce((x,m)=>x+m,0)).toFixed(1)}`}let a=zs.slice(-60),l=a.length?a.length/a.reduce((u,f)=>u+f,0):0,c=a.length?Math.max(...a)*1e3:0,h=`${wd||"\u2014"}
fps ${l.toFixed(0)}  worst ${c.toFixed(0)}ms
calls ${r.calls}  tris ${(r.triangles/1e3).toFixed(0)}k
res x${o.toFixed(2)}  crowd ${n}`+(ol?`

FIRST MINUTE (tap to copy)
${ll}
${al}`:t?`
baseline in ${Math.max(0,60-Uo).toFixed(0)}s`:`
(paused)`);vi.textContent=h}function BS(i,e){ol=!0;let t=rl.length,n=rl.reduce((l,c)=>l+c,0),s=[...rl].sort((l,c)=>c-l),r=s.slice(0,Math.max(1,Math.floor(t*.01))),o=r.length/r.reduce((l,c)=>l+c,0),a=navigator.userAgent.match(/\(([^)]+)\)/)?.[1]||navigator.userAgent;ll=[`level: ${wd}`,`avg fps: ${(t/n).toFixed(1)}`,`1% low fps: ${o.toFixed(1)}`,`worst frame: ${(s[0]*1e3).toFixed(0)} ms (capped at 50; real longest ${(kh*1e3).toFixed(0)} ms)`,`frames over 25 ms: ${Bh.length} (${Bh.filter(l=>l<15).length} in the first 15 s)`,`max draw calls: ${Hh}`,`max triangles: ${(zh/1e3).toFixed(0)}k`,`lowest res scale: x${Gh.toFixed(2)} (start x${Math.min(window.devicePixelRatio||1,1.6).toFixed(2)})`,`crowd: ${e}`,`screen: ${screen.width}x${screen.height} @${window.devicePixelRatio}`,`device: ${a}`].join(`
`)}var At={walk:4.2,run:8.6,accel:34,airAccel:14,jumpV:8.6,grav:24,agMax:2.6,agRise:5.6,glideV:-2.6,radius:.3,height:1.15,blinkDist:11,blinkCD:1.3,sleepR:9,sleepCD:2.4,camDist:5.4,panicHold:4,panicDrain:1.2,tierEdgy:40,tierHunted:75,heroWait:6e3,sneakMag:.72},Ye=i=>document.getElementById(i),cg="lwh3d_save",Un={unlocked:1,best:{}};try{let i=JSON.parse(localStorage.getItem(cg)||"null");i&&i.unlocked&&(Un=i)}catch{}Un.hums||(Un.hums={});var Pd=()=>{try{localStorage.setItem(cg,JSON.stringify(Un))}catch{}},ws=new URLSearchParams(location.search),kS=ws.get("q")?ws.get("q")==="mobile":matchMedia("(pointer: coarse)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent),og=700,Ld=3e3,hg=Ye("gl"),xn=new mh({canvas:hg,antialias:!0,powerPreference:"high-performance"}),Wh=Math.min(window.devicePixelRatio||1,1.6);xn.setPixelRatio(Wh);xn.outputColorSpace=Zt;j0(Uf.grade);xn.toneMapping=po;xn.toneMappingExposure=1.05;xn.shadowMap.enabled=!0;xn.shadowMap.type=pr;var zt=new cs,on=new _n(62,1,.3,2600);function Dd(){xn.setSize(window.innerWidth,window.innerHeight,!1),on.aspect=window.innerWidth/window.innerHeight,on.fov=on.aspect<1?75:62,on.updateProjectionMatrix()}window.addEventListener("resize",Dd);Dd();var ag=new Mo(xn),Mi=L0();zt.add(Mi.root);var ug=Promise.resolve();if(ws.get("hero")!=="proc"){let i=new Pn().setFromObject(Mi.root).getSize(new D).y;ug=G0("assets/hero.glb?v="+(window.__BUILD||""),{height:i,clips:{run:"assets/hero_run.glb",jump:"assets/hero_jump.glb"}}).then(async e=>{try{let t=new Set;e.root.traverse(n=>{if(n.material)for(let s of Object.values(n.material))s&&s.isTexture&&t.add(s)});for(let n of t)xn.initTexture(n),await new Promise(s=>setTimeout(s,30));await xn.compileAsync(e.root,on,zt)}catch{}return e}).then(e=>{e.root.position.copy(Mi.root.position),e.root.rotation.copy(Mi.root.rotation),e.root.visible=Mi.root.visible,zt.remove(Mi.root),Mi=e,zt.add(e.root),console.log("hero glb loaded, clips:",e.clips.join(",")||"none")}).catch(e=>console.info("hero.glb not used:",e&&e.message?e.message:e))}var Fn=0,Yn=qn[0],Bi=null,Vh=0,ze=null,Kn=null,un=null,Wt=null,cl=null,gn=null,Gs=null,yt="loading",k={pos:new D,vel:new D,yaw:0,grounded:!0,coyote:0,ag:At.agMax,floating:!1,airT:0,blinkCD:0,powerCD:0,cast:0,cp:new D,cpYaw:0,sneaking:!0,noisy:!1,inShade:!1},Ft={yaw:0,pitch:.32,lastDrag:-10,dist:At.camDist,pos:new D},ie={t:0,time:0,panic:0,witnesses:0,coins:0,logs:0,caughtT:0,launchT:0,cpIndex:0,toastT:0,hintT:0,calmT:99,tier:0,lastSeen:null,shadeT:0,lastRefund:0,refundT:0,pursued:0},Rr=null,Fo=[],Oo=[],Cn=null,Si=null,Ud=[],qh=Jt(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)},!1),Fd=new tt;zt.add(Fd);for(let i=0;i<40;i++){let e=new Qn(new zn({map:qh,color:4190463,blending:Mn,depthWrite:!1,transparent:!0}));e.visible=!1,Fd.add(e),Ud.push({s:e,v:new D,life:0})}function Ts(i,e,t=14,n=4){let s=0;for(let r of Ud)if(!(r.life>0)&&(r.life=.5+Math.random()*.4,r.s.visible=!0,r.s.material.color.set(e),r.s.position.copy(i),r.s.scale.setScalar(.5),r.v.set((Math.random()-.5)*n,Math.random()*n,(Math.random()-.5)*n),++s>=t))break}function Ad(i,e=80,t=1.2){let n=new ke(new $e(t,t,e,12,1,!0),new ut({color:i,transparent:!0,opacity:.22,blending:Mn,depthWrite:!1,side:ln,fog:!1}));return n.position.y=e/2,n}function HS(){Bi&&(Bi.dispose(),Bi=null),ze&&ze.dispose(),Kn&&Kn.dispose(),cl&&cl.dispose(),un&&(un.dispose(),un=null),Wt&&(Wt.dispose(),Wt=null,Nh(0,0));for(let i of[Rr,Cn,Si,...Oo.map(e=>e.g)])i&&(zt.remove(i),i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==void 0&&e.material.dispose?.()}));Oo=[],Rr=null,Cn=null,Si=null,Gs&&(Gs.dispose(),Gs=null),zt.environment=null,T0()}function fg(i){if(HS(),Fn=i,Yn=ws.get("time")==="day"&&qn[i].day?{...qn[i],...qn[i].day}:qn[i],sg(Yn.name),ze=new vh(zt,{...Yn,night:Yn.night,look:ws.get("look")==="classic"?null:Yn.look}),ze.reflective=[],xn.toneMapping=ze.look?Ha:po,gn=Yn.build(ze),ze.finish(),cl=Md(zt,Yn.light,ze.look),Ld=Yn.light.fogFar,kS&&zt.fog&&(zt.fog.far=Math.min(zt.fog.far,og),zt.fog.near=Math.min(zt.fog.near,og*.3),Ld=zt.fog.far),ze.look){cl.follow(new D(...ze.look.cfg.envAt)),ze.root.updateMatrixWorld(!0),Gs=ze.look.capture(ag,zt,[Mi.root,Fd]);for(let a of ze.reflective)a.envMap=Gs,a.needsUpdate=!0;zt.environment=Gs,zt.environmentIntensity=ze.look.cfg.heroEnv}else if(ze.reflective.length){let a=new cs,l=Md(a,Yn.light);Gs=ag.fromScene(a,.02,.1,5e3).texture,l.dispose();for(let c of ze.reflective)c.envMap=Gs,c.needsUpdate=!0}Kn=new Dh(ze,zt,{...Yn.civ,plazaMul:1}),un=new Uh(ze,zt,gn.hunters||[]),gn.hums&&(Wt=new Fh(zt,gn.hums,Un.hums[Yn.id]||(Un.hums[Yn.id]=[]),qh)),Ye("humPill").hidden=!Wt;let e=[],t=ze.R;for(let a=0;a<400&&e.length<32;a++){let l,c;if(t()<.5&&ze.loops.length){let h=ze.loops[Math.floor(t()*ze.loops.length)].r,u=Math.floor(t()*4);l=u<2?h[0]+t()*(h[2]-h[0]):h[u===2?0:2],c=u>=2?h[1]+t()*(h[3]-h[1]):h[u===0?1:3]}else if(ze.plazas.length){let h=ze.plazas[Math.floor(t()*ze.plazas.length)].r;l=h[0]+t()*(h[2]-h[0]),c=h[1]+t()*(h[3]-h[1])}else continue;ze.inWater(l,c)||ze.solid(l,.8,c)||e.push([l,ze.groundAt(l,c,.5)+1,c])}let n=ze.boxes.filter(a=>a.y1>5&&a.y1<14&&a.y0===0&&(a.x1-a.x0)*(a.z1-a.z0)>80);for(let a=0;a<8&&n.length;a++){let l=n[Math.floor(t()*n.length)],c=(l.x0+l.x1)/2,h=(l.z0+l.z1)/2;e.push([c,ze.groundAt(c,h,l.y1+.2)+1,h])}Fo=e.map(a=>({p:new D(...a),got:!1})),Rr=new Gn(new Bs(.32),new ut({color:"#ffe45a"}),Fo.length),Rr.frustumCulled=!1,zt.add(Rr),Oo=gn.checkpoints.map((a,l)=>{let c=new tt;c.position.set(...a);let h=new ke(new sn(1.6,.12,8,32),new ut({color:"#3ff0ff"}));h.rotation.x=Math.PI/2,h.position.y=.15,c.add(h);let u=Ad("#3ff0ff",14,.9);return c.add(u),l===0&&(c.visible=!1),zt.add(c),{g:c,ring:h,beam:u,on:l===0,pos:new D(...a)}}),Cn=new tt,Cn.position.set(...gn.goal.pos);let s=["#c08bff","#c08bff","#5ef0ff","#ffa040","#ffe45a"][i];if(Fn===0||Fn===4)Cn.add(Ad("#ffe45a",140,2.5));else{let a=Fn===1?new wa(.35,.12,48,8):Fn===2?new Bs(.5):new wi(.45,1),l=new ke(a,new ut({color:s}));l.position.y=1,l.name="core",Cn.add(l);let c=new Qn(new zn({map:qh,color:s,blending:Mn,depthWrite:!1,transparent:!0}));c.scale.setScalar(3),c.position.y=1,Cn.add(c),Cn.add(Ad(s,140,1.6))}zt.add(Cn),Si=new tt,Si.position.set(...gn.log);let r=new ke(new Ge(.5,.7,.08),new ut({color:"#3ff0ff"}));r.position.y=.8,r.name="tab",Si.add(r);let o=new Qn(new zn({map:qh,color:"#3ff0ff",blending:Mn,depthWrite:!1,transparent:!0}));o.scale.setScalar(2),o.position.y=.8,Si.add(o),zt.add(Si),gn.ship&&(gn.ship.group.visible=!0),Zh(!0),ie.time=0,ie.panic=0,ie.witnesses=0,ie.coins=0,ie.logs=0,ie.calmT=99,ie.tier=0,ie.lastSeen=null,ie.shadeT=0,ie.refundT=0,k.inShade=!1,ze.look&&(ws.get("glow")!=="off"&&(Bi=new Oh(ze.look,ze,zt),Bi.update(xn,on)),ze.look.warmUp(xn,zt,on)),X0(Ao[i].music)}function Zh(i){let e=gn.spawn;if(i){k.cp.set(e[0],e[1],e[2]),k.cpYaw=e[3],ie.cpIndex=0;for(let[t,n]of Oo.entries())n.on=t===0,dg(n)}k.pos.copy(k.cp),k.pos.y=ze.groundAt(k.pos.x,k.pos.z,k.pos.y+1),k.vel.set(0,0,0),k.yaw=k.cpYaw,k.grounded=!0,k.ag=At.agMax,k.floating=!1,k.cast=0,Ft.yaw=k.yaw+Math.PI,Ft.pitch=.32,ie.grace=3,Mi.root.visible=!0}function dg(i){i.ring.material.color.set(i.on?"#5aff8a":"#3ff0ff"),i.beam.material.color.set(i.on?"#5aff8a":"#3ff0ff"),i.beam.material.opacity=i.on?.08:.22}function ri(i){for(let e of["ovTitle","ovLevels","ovCard","ovPause","ovEnd","ovCaught"])Ye(e).hidden=e!==i;Ye("hud").classList.toggle("hidden",i!==null&&i!=="ovCaught")}function Es(i,e,t=5.5,n=!1){let s=Ye("toast");s.classList.toggle("low",n),s.innerHTML=(i?"<b>"+i+"</b>":"")+e,s.hidden=!1,ie.toastT=t}var pg=["Hold JUMP in the air to float. POWER blinks you forward when nobody is close.","The roofs are quieter than Michigan Ave. Float up onto the low ones and stay out of sight.","Times Square is packed. Walk up to a crowd and tap POWER to put everyone nearby to sleep.","The beach is wide open. Blink across the gaps and use the lifeguard towers as cover.","The base is crawling with staff around the ship. Sleep them in groups, then make a run for it."];function $h(i){let e=Ao[i],t=qn[i];Ye("cardKick").textContent=`Level ${i+1} \xB7 ${t.place}`,Ye("cardTitle").textContent=e.title,Ye("cardText").textContent=e.card,Ye("cardTip").textContent=pg[i],Ye("btnGo").onclick=()=>{el(),xg(),gg(i)},ri("ovCard"),yt="card"}function Jh(){let i=Ye("levelGrid");i.innerHTML="",qn.forEach((e,t)=>{let n=document.createElement("button");n.className="lv",n.disabled=t>=Un.unlocked;let s=Un.best[e.id];n.innerHTML=`${t+1}. ${e.name}<small>${s?mg(s.time)+" \xB7 \u2726"+s.coins:t>=Un.unlocked?"Locked":Ao[t].title}</small>`,n.onclick=()=>{Ct("uiBlip"),$h(t)},i.appendChild(n)})}var mg=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;function gg(i){Ye("loadingText").textContent=`Loading ${qn[i].name}\u2026`,Ye("loading").hidden=!1,setTimeout(()=>{i!==Fn||!ze?fg(i):(Kn.reset(),Kh()),Kh(),Ye("loading").hidden=!0,ri(null),yt="play",Tr.paused=!1,tl(.38),Ye("hint").textContent=pg[i],ie.hintT=9},30)}function Kh(){Zh(!0),Kn.reset(),un&&un.reset(),Wt&&Wt.restart(),ie.gazeT=0,ie.time=0,ie.panic=0,ie.witnesses=0,ie.coins=0,ie.logs=0,ie.calmT=99,ie.tier=0,ie.lastSeen=null,ie.shadeT=0,ie.refundT=0,k.inShade=!1;for(let i of Fo)i.got=!1;Si.visible=!0,Cn.visible=!0,gn.ship&&(gn.ship.group.position.y=Fn===4?2.2:gn.ship.group.position.y)}function xg(){let i=document.documentElement;try{!document.fullscreenElement&&i.requestFullscreen&&i.requestFullscreen({navigationUI:"hide"}).then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{})}catch{}}Ye("btnPlay").onclick=()=>{el(),Ct("uiBlip");let i=0;for(let e=0;e<Un.unlocked&&e<qn.length&&(i=e,!!Un.best[qn[e].id]);e++);$h(i)};Ye("btnLevels").onclick=()=>{el(),Ct("uiBlip"),Jh(),ri("ovLevels")};Ye("btnLvBack").onclick=()=>{ri("ovTitle"),yt="title"};Ye("btnCardBack").onclick=()=>{Jh(),ri("ovLevels")};Ye("btnPause").onclick=()=>{yt==="play"&&(yt="paused",Tr.paused=!0,nl(),tg(),ri("ovPause"))};Ye("btnResume").onclick=()=>{yt="play",Tr.paused=!1,ri(null)};Ye("btnRestart").onclick=()=>{ri(null),Kh(),yt="play",Tr.paused=!1};Ye("btnQuit").onclick=()=>{Tr.paused=!1,Jh(),ri("ovLevels"),yt="title"};Ye("btnMute").onclick=()=>{q0(),Ye("btnMute").textContent="Sound: "+(Y0()?"off":"on")};Ye("btnFs").onclick=xg;Ye("btnReplay").onclick=()=>$h(Fn);Ye("btnEndLevels").onclick=()=>{Jh(),ri("ovLevels"),yt="title"};Ye("btnNext").onclick=()=>{Fn+1<qn.length&&$h(Fn+1)};for(let i of["touchend","mouseup","keydown"])window.addEventListener(i,el,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden&&yt==="play"&&Ye("btnPause").onclick()});Q0(hg,{joyBase:Ye("joyBase"),joyKnob:Ye("joyKnob"),btnJump:Ye("btnJump"),btnPower:Ye("btnPower")});var Yh=new D;function _g(i){let[e,t]=Sd(),n=-Math.sin(Ft.yaw),s=-Math.cos(Ft.yaw),r=Math.cos(Ft.yaw),o=-Math.sin(Ft.yaw),a=n*-t+r*e,l=s*-t+o*e,c=Math.min(1,Math.hypot(a,l));c>.01&&(a/=c,l/=c);let h=c<=At.sneakMag,u=h?At.walk*(c/At.sneakMag):At.run;k.sneaking=h,k.noisy=!h&&k.grounded;let f=k.grounded?At.accel:At.airAccel,d=a*u,p=l*u;if(k.vel.x+=Math.max(-f*i,Math.min(f*i,d-k.vel.x)),k.vel.z+=Math.max(-f*i,Math.min(f*i,p-k.vel.z)),k.cast>0&&(k.vel.x*=.5,k.vel.z*=.5),c>.05){let b=Math.atan2(a,l)-k.yaw;b=Math.atan2(Math.sin(b),Math.cos(b)),k.yaw+=b*Math.min(1,i*12)}k.coyote-=i,st.jumpPressed&&(k.grounded||k.coyote>0)&&(k.vel.y=At.jumpV,k.grounded=!1,k.coyote=0,k.airT=0,Ct("jump"));let x=k.floating;k.floating=!1,k.grounded||(k.airT+=i,st.jump&&(k.airT>.22||k.vel.y<1.5)?k.ag>0?(k.floating=!0,k.ag-=i,k.vel.y+=(At.agRise-k.vel.y)*Math.min(1,i*6)):(k.vel.y=Math.max(k.vel.y-At.grav*i,At.glideV),k.floating=!0):k.vel.y=Math.max(k.vel.y-At.grav*i,-40)),k.floating&&!x&&W0(),!k.floating&&x&&nl(),k.pos.x+=k.vel.x*i,k.pos.z+=k.vel.z*i,ze.pushOut(k.pos,At.radius,At.height),k.pos.y+=k.vel.y*i;let m=ze.ceilingAt(k.pos.x,k.pos.z,k.pos.y-k.vel.y*i,At.height,At.radius*.8);k.vel.y>0&&k.pos.y+At.height>m&&(k.pos.y=m-At.height,k.vel.y=0);let g=ze.groundAt(k.pos.x,k.pos.z,k.pos.y,At.radius,.5);if(k.pos.y<=g+.001?(!k.grounded&&k.vel.y<-13?Ct("land",!0):k.grounded||Ct("land",!1),k.pos.y=g,k.vel.y<0&&(k.vel.y=0),k.grounded=!0,k.ag=At.agMax,k.coyote=.12):k.grounded&&k.pos.y-g<.55&&k.vel.y<=0?k.pos.y=g:k.grounded&&(k.grounded=!1,k.airT=.3),ze.inWater(k.pos.x,k.pos.z)&&k.pos.y<.4){Ct("splash"),Ts(k.pos.clone().setY(.3),"#9fe8ff",18,5),Es("","Splash. Aliens don\u2019t swim. Back to the last checkpoint.",3),Zh(!1),Ct("respawn");return}k.blinkCD-=i,k.powerCD-=i,k.cast-=i;let y=un&&un.chaser(k.pos.x,k.pos.z),S=(Kn.awakeNear(k.pos.x,k.pos.z,At.sleepR)||un&&un.awakeNear(k.pos.x,k.pos.z,Lt.sleepR))&&!(y&&k.powerCD>0),E=Ye("btnPower"),_=S?"SLEEP":"BLINK";if(E.textContent!==_&&(E.textContent=_),E.classList.toggle("cool",S?k.powerCD>0:k.blinkCD>0),E.classList.toggle("danger",!!(S&&y&&y.d<Lt.sleepR)),st.powerPressed){if(S&&k.powerCD<=0){let v=Kn.sleepAround(k.pos.x,k.pos.z,At.sleepR),b=un?un.sleepAround(k.pos.x,k.pos.z,Lt.sleepR):0,P=v.n+b;v.refund>0&&(ie.panic=Math.max(0,ie.panic-v.refund),ie.lastRefund=v.refund,ie.refundT=1.2),k.powerCD=At.sleepCD,k.cast=.45,Ct("cast"),setTimeout(()=>Ct("sleep"),200),Ts(k.pos.clone().setY(k.pos.y+1.3),"#9ff7ff",20,7),P>2&&Es("",`${P} people out cold.`,2)}else if(!S&&k.blinkCD<=0){let v=R=>{let U=Math.sin(R),I=Math.cos(R),O=0;for(let w=.5;w<=At.blinkDist;w+=.5){let F=k.pos.x+U*w,K=k.pos.z+I*w;if(ze.solid(F,k.pos.y+.5,K)||ze.solid(F,k.pos.y+1,K)||ze.inWater(F,K)&&k.pos.y<.5||F<ze.bounds[0]+1||F>ze.bounds[2]-1||K<ze.bounds[1]+1||K>ze.bounds[3]-1)break;O=w}return O},b=k.yaw,P=v(b);if(y&&c<=.05){let R=Math.atan2(k.pos.x-y.m.x,k.pos.z-y.m.z);P=-1;for(let U of[0,.6,-.6,1.2,-1.2]){let I=v(R+U);I>P&&(P=I,b=R+U)}k.yaw=b}let C=Math.sin(b),L=Math.cos(b);P>.6&&(Ts(k.pos.clone().setY(k.pos.y+.6),"#3ff0ff",12,3),k.pos.x+=C*(P-.3),k.pos.z+=L*(P-.3),Ts(k.pos.clone().setY(k.pos.y+.6),"#3ff0ff",12,3),Ct("blink"),k.blinkCD=At.blinkCD)}}}function Nd(i){if((st.camDX||st.camDY)&&(Ft.yaw-=st.camDX*.0065,Ft.pitch=Math.max(-.05,Math.min(1.15,Ft.pitch+st.camDY*.0045)),Ft.lastDrag=ie.t),ie.gazeT>0&&Wt){ie.gazeT-=i,(st.camDX||st.camDY)&&(ie.gazeT=0);let f=ie.gazeT<Oi.gazeStar,d=Wt.starDir,p=(f?Math.atan2(-d.x,-d.z):Math.atan2(k.pos.x-Wt.gateAt.x,k.pos.z-Wt.gateAt.z))-Ft.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),Ft.yaw+=p*Math.min(1,i*2.5),Ft.pitch+=((f?-.22:-.05)-Ft.pitch)*Math.min(1,i*2.5),ie.gazeT<=0&&(Ft.pitch=Math.max(Ft.pitch,-.05))}let[,e]=Sd(),t=Math.hypot(k.vel.x,k.vel.z);if(ie.t-Ft.lastDrag>1.2&&t>1&&e<-.3){let f=k.yaw+Math.PI-Ft.yaw;f=Math.atan2(Math.sin(f),Math.cos(f)),Ft.yaw+=f*Math.min(1,i*1.4)}let n=k.pos.x,s=k.pos.y+1.15,r=k.pos.z,o=Math.cos(Ft.pitch),a=k.floating?At.camDist+1.2:At.camDist;Ft.dist+=(a-Ft.dist)*Math.min(1,i*3);let l=Math.sin(Ft.yaw)*o,c=Math.sin(Ft.pitch),h=Math.cos(Ft.yaw)*o,u=Ft.dist;for(let f=.6;f<=Ft.dist;f+=.35)if(ze.solid(n+l*f,s+c*f,r+h*f)){u=Math.max(.8,f-.45);break}on.position.set(n+l*u,Math.max(s+c*u,ze.groundAt(n+l*u,r+h*u,s+c*u)+.35),r+h*u),on.lookAt(n,s+.25,r)}var yg=Ye("mini"),Je=yg.getContext("2d"),ji={},Ar=(i,e)=>{ji[i]!==e&&(ji[i]=e,Ye(i).textContent=e)},Xh=(i,e,t)=>{let n=i+e;ji[n]!==t&&(ji[n]=t,Ye(i).style[e]=t)};function zS(){let i=Ft.yaw,e=Cn.position,t=e.x-k.pos.x,n=e.z-k.pos.z,s=Math.hypot(t,n),r=t*Math.cos(i)-n*Math.sin(i),o=t*Math.sin(i)+n*Math.cos(i);Xh("objArrow","transform",`rotate(${Math.atan2(r,-o).toFixed(2)}rad)`),Ar("objLabel",gn.goal.label),Ar("objDist",s>1e3?(s/1e3).toFixed(1)+" km":Math.round(s)+" m"),Xh("panicFill","width",Math.min(100,ie.panic).toFixed(1)+"%");let a=ie.tier>=2;ji.hot!==a&&(ji.hot=a,Ye("panic").classList.toggle("hot",a)),Ar("panicLbl",ie.tier>=2?"HUNTED":ie.tier>=1?"EDGY":"PANIC"),ie.refundT=Math.max(0,ie.refundT-1/60);let l=!k.grounded&&k.airT>si.airGrace,c=ie.pursued>0?"HUNTED":ie.refundT>0?"\u2212"+Math.round(ie.lastRefund)+" PANIC":l?"UNSEEN":k.inShade?"HIDDEN":k.sneaking?"QUIET":"";Ar("pip",c),Xh("pip","opacity",c?"1":"0");let h=ie.pursued===0&&(c==="HIDDEN"||c==="UNSEEN"||ie.refundT>0);ji.pipHunt!==ie.pursued>0&&(ji.pipHunt=ie.pursued>0,Ye("pip").classList.toggle("hunt",ie.pursued>0)),ji.pipHid!==h&&(ji.pipHid=h,Ye("pip").classList.toggle("hid",h)),Xh("vig","opacity",k.inShade?"1":"0"),Ar("coinN",`${ie.coins}/${Fo.length}`),Ar("logN",`${ie.logs}/1`),Wt&&Ar("humN",`${Wt.count}/${Wt.total}`);let u=ze.minimap,f=yg.width,d=f/2,p=d/230/u.sc;Je.save(),Je.clearRect(0,0,f,f),Je.beginPath(),Je.arc(d,d,d-2,0,7),Je.clip(),Je.fillStyle=Yn.outerGround,Je.fillRect(0,0,f,f),Je.translate(d,d),Je.rotate(i),Je.scale(p,p);let x=_=>(_-u.x0)*u.sc,m=_=>(_-u.z0)*u.sc;Je.translate(-x(k.pos.x),-m(k.pos.z)),Je.drawImage(u.canvas,0,0);let g=1/p;for(let _ of Kn.civs)Math.abs(_.x-k.pos.x)>240||Math.abs(_.z-k.pos.z)>240||(Je.fillStyle=_.state==="flee"||_.state==="notice"?"#ff3a3a":_.state==="sleep"?"#5ef0ff":"#ffffff",Je.fillRect(x(_.x)-2*g,m(_.z)-2*g,4*g,4*g));if(un)for(let _ of un.men)Math.abs(_.x-k.pos.x)>240||Math.abs(_.z-k.pos.z)>240||(Je.fillStyle=_.state==="sleep"||_.state==="groggy"?"#5ef0ff":_.state==="pursue"||_.state==="lock"?"#ff2a35":_.state==="search"?"#ffb020":"#c9d6ff",Je.beginPath(),Je.arc(x(_.x),m(_.z),4*g,0,7),Je.fill(),Je.strokeStyle="#0b1020",Je.lineWidth=1.5*g,Je.stroke());for(let _ of Oo)_.on||(Je.fillStyle="#3ff0ff",Je.beginPath(),Je.arc(x(_.pos.x),m(_.pos.z),4*g,0,7),Je.fill());Je.restore();let y=r*(d/230),M=o*(d/230),S=Math.hypot(y,M);S>d-12&&(y*=(d-12)/S,M*=(d-12)/S),Je.fillStyle="#ffe45a",Je.strokeStyle="#3a2600",Je.lineWidth=3,Je.beginPath(),Je.arc(d+y,d+M,8,0,7),Je.fill(),Je.stroke();let E=k.yaw-(Ft.yaw+Math.PI);Je.save(),Je.translate(d,d),Je.rotate(-E+Math.PI),Je.fillStyle="#93cf3a",Je.strokeStyle="#102000",Je.lineWidth=3,Je.beginPath(),Je.moveTo(0,-11),Je.lineTo(8,8),Je.lineTo(0,4),Je.lineTo(-8,8),Je.closePath(),Je.stroke(),Je.fill(),Je.restore(),Je.fillStyle="#fff",Je.font="bold 20px sans-serif",Je.textAlign="center",Je.textBaseline="middle",Je.fillText("N",d+Math.sin(-i)*(d-14)*-1,d-Math.cos(i)*(d-14))}function vg(i){ie.time+=i,ie.shadeT-=i,ie.shadeT<=0&&(ie.shadeT=.1,k.inShade=ze.enclosed(k.pos.x,k.pos.y,k.pos.z));let e=Kn.update(i,{x:k.pos.x,y:k.pos.y,z:k.pos.z,active:yt==="play"&&ie.grace<=0,sneaking:k.sneaking,noisy:k.noisy,shade:k.inShade,tier:ie.tier,lastSeen:ie.lastSeen,airborne:!k.grounded&&k.airT>si.airGrace},on);ie.grace-=i,e.panicGain>0?(ie.panic+=e.panicGain,ie.witnesses+=e.witnesses,ie.calmT=0,e.seen&&(ie.lastSeen=e.seen)):e.fleeing?ie.calmT=0:ie.calmT+=i,ie.panic>=100&&yt==="play"&&(un&&un.callIn(k.pos.x,k.pos.z,k.pos.y)&&(Ct("radio"),Ct("siren"),Es("SPOTTED","They called it in. Something is coming.",3)),ie.panic=At.tierHunted,ie.calmT=0),ie.calmT>At.panicHold&&(ie.panic=Math.max(0,ie.panic-i*At.panicDrain)),ie.tier=ie.panic>=At.tierHunted?2:ie.panic>=At.tierEdgy?1:0;let t=un?un.update(i,{x:k.pos.x,y:k.pos.y,z:k.pos.z,active:yt==="play"&&ie.grace<=0,sneaking:k.sneaking,shade:k.inShade},on):{captured:!1,pursuing:0,spotted:!1};if(ie.pursued=t.pursuing,_d(ie.tier>=1||t.pursuing>0),t.captured&&yt==="play"){yt="caught",ie.caughtT=0,Ct("grab"),Ct("alert"),nl(),Ye("flash").style.opacity=1,ri("ovCaught"),tl(.12);return}let n=Yh,s=new Fe,r=new Ht,o=new D;if(Fo.forEach((c,h)=>{!c.got&&c.p.distanceToSquared(n.set(k.pos.x,k.pos.y+.6,k.pos.z))<1.6&&(c.got=!0,ie.coins++,Ct("coin"),Ts(c.p,"#ffe45a",8,3)),r.setFromAxisAngle(new D(0,1,0),ie.t*2+h),o.setScalar(c.got?1e-4:1),s.compose(new D(c.p.x,c.p.y+Math.sin(ie.t*2.5+h)*.15,c.p.z),r,o),Rr.setMatrixAt(h,s)}),Rr.instanceMatrix.needsUpdate=!0,Oo.forEach((c,h)=>{c.ring.rotation.z+=i,!c.on&&c.pos.distanceTo(Yh.set(k.pos.x,c.pos.y,k.pos.z))<3&&Math.abs(k.pos.y-c.pos.y)<3&&(c.on=!0,dg(c),k.cp.copy(c.pos),k.cpYaw=k.yaw,Ct("ckpt"),Es("","Checkpoint",1.6))}),Si.visible&&(Si.getObjectByName("tab").rotation.y+=i*1.5,Si.position.y=gn.log[1]+Math.sin(ie.t*2)*.12,Si.position.distanceTo(Yh.set(k.pos.x,k.pos.y+.3,k.pos.z))<1.8&&(Si.visible=!1,ie.logs=1,Ct("ckpt"),Es("Ship\u2019s log \xB7 "+Yn.name,Ao[Fn].log,8))),Wt){let c=Wt.update(i,ie.t,k.pos);Nh(Wt.level,Wt.pulse),c&&c.type==="hear"?Es("","Something close by is humming. It sounds like home.",4.5):c&&c.type==="find"?(Pd(),Ct("hum"),Ts(c.at,"#ffc46b",24,5),Es(`${c.place.name} \xB7 ${Wt.count}/${Wt.total}`,c.place.line+(c.last?" <i>Something in the park has started to hum.</i>":""),c.last?11:8)):c&&c.type==="open"?(Pd(),Ct("portal"),Ts(c.at,"#9ffff0",40,9),ie.grace=Math.max(ie.grace,Oi.openGrace),ie.gazeT=Oi.gazeT,Es(c.gate.name,c.gate.line,11,!0)):c&&c.type==="revisit"&&Es(c.gate.name,c.gate.line,8,!0)}let a=Cn.getObjectByName("core");a&&(a.rotation.y+=i*1.6,a.rotation.x+=i*.7,a.position.y=1+Math.sin(ie.t*2)*.15);let l=gn.goal.radius||1.6;Cn.visible&&Math.hypot(Cn.position.x-k.pos.x,Cn.position.z-k.pos.z)<l&&Math.abs(Cn.position.y-k.pos.y)<2.5&&GS();for(let c of ze.anim)c(ie.t)}function GS(){if(nl(),_d(!1),Fn===4){yt="launch",ie.launchT=0,Ct("part"),setTimeout(()=>Ct("launch"),900),Mi.root.visible=!1,Cn.visible=!1,Ts(k.pos.clone().setY(1),"#ffe45a",30,6);return}Ct(Fn===0?"win":"part"),Cn.visible=!1,Ts(k.pos.clone().setY(1),"#ffe45a",30,6),Mg()}function Mg(){yt="end";let i=Yn.id,e=Un.best[i];!e||ie.time<e.time?Un.best[i]={time:ie.time,coins:Math.max(ie.coins,e?e.coins:0)}:Un.best[i].coins=Math.max(e.coins,ie.coins),Un.unlocked=Math.max(Un.unlocked,Math.min(qn.length,Fn+2)),Pd();let t=Ao[Fn];Ye("endKick").textContent=t.endKick,Ye("endTitle").textContent=t.endTitle,Ye("endStory").textContent=Fn===4?"The ship remembered the way. Thanks for playing Long Way Home.":t.endStory,Ye("endStats").innerHTML=`<div><b>${mg(ie.time)}</b>time</div><div><b>${ie.coins}/${Fo.length}</b>stardust</div><div><b>${ie.witnesses}</b>people spooked</div>${Wt?`<div><b>${Wt.count}/${Wt.total}</b>hums found</div>`:""}`,Ye("btnNext").hidden=Fn>=qn.length-1,ri("ovEnd"),tl(.2)}var lg=performance.now(),Rd=0,Cd=0,Id=0;function Sg(i){requestAnimationFrame(Sg);let e=(i-lg)/1e3,t=Math.min(.05,e);if(lg=i,ie.t+=t,!!ze){if(Rd+=t,Cd++,Id+=t,Id>2.5){let n=Cd/Rd;Vh=n<34?Vh+1:0,Vh&&Bi&&Bi.on&&ws.get("glow")!=="on"?Vh>1&&Bi.set(!1):n<34&&Wh>.9&&(Wh-=.15,xn.setPixelRatio(Wh),Dd()),Rd=0,Cd=0,Id=0,window.__fps=n}if(yt==="play")_g(t),Nd(t),vg(t);else if(yt==="caught")ie.caughtT+=t,Kn.update(t,{x:k.pos.x,y:k.pos.y,z:k.pos.z,active:!1},on),Nd(t),ie.caughtT>2.4&&(Ye("flash").style.opacity=0,ie.panic=0,ie.calmT=99,ie.tier=0,ie.lastSeen=null,Kn.reset(),un&&un.reset(),Zh(!1),Ct("respawn"),ri(null),yt="play",tl(.38));else if(yt==="launch"){ie.launchT+=t;let n=gn.ship.group,s=ie.launchT;n.position.y=2.2+Math.max(0,s-1)**2*2.2,n.rotation.y+=t*(1+s*2),n.rotation.x*=.98,gn.ship.lights.color.setHSL(s*.3%1,1,.6),on.position.lerp(Yh.set(n.position.x+30,8+s*3,n.position.z+34),t*1.5),on.lookAt(n.position),Kn.update(t,{x:0,y:-999,z:0,active:!1},on),s>6&&Mg()}else if(yt==="title"||yt==="card"||yt==="end"||yt==="loading"){let n=ie.t*.2;on.position.set(k.pos.x+Math.sin(n)*4.6,k.pos.y+1.5,k.pos.z+Math.cos(n)*4.6),on.lookAt(k.pos.x-Math.cos(n)*1.7,k.pos.y+1.3,k.pos.z+Math.sin(n)*1.7),Kn.update(t,{x:k.pos.x,y:k.pos.y,z:k.pos.z,active:!1},on)}for(let n of Ud)n.life<=0||(n.life-=t,n.s.position.addScaledVector(n.v,t),n.v.y-=6*t,n.s.scale.setScalar(Math.max(.01,n.life)*.9),n.life<=0&&(n.s.visible=!1));ie.toastT>0&&(ie.toastT-=t,ie.toastT<=0&&(Ye("toast").hidden=!0)),ie.hintT>0&&(ie.hintT-=t,ie.hintT<=0&&(Ye("hint").textContent="")),Mi.root.position.copy(k.pos),Mi.root.rotation.y=k.yaw,Mi.update(t,{speed:yt==="play"?Math.hypot(k.vel.x,k.vel.z):0,grounded:k.grounded,vy:k.vel.y,floating:k.floating,casting:k.cast>0,sneaking:k.sneaking&&yt==="play",hidden:k.inShade&&yt==="play",hum:Wt&&yt==="play"?Wt.pulse*(.35+.65*Wt.level):0}),yt!=="play"&&Nh(0,0),cl.follow(k.pos),ze.look&&ze.look.tick(ie.t),ze.cullFar(on,Ld+40),xn.info.autoReset=!1,xn.info.reset(),Bi&&Bi.update(xn,on),xn.render(zt,on),rg(t,xn,yt==="play",Kn?Kn.civs.length:0,e),yt==="play"&&zS(),eg()}}function VS(){ig();let i=Math.min(qn.length-1,Number(ws.get("level")||0));fg(i),yt="title",ri("ovTitle"),Ye("hud").classList.add("hidden"),ws.has("play")&&(Ye("loadingText").textContent=`Loading ${Yn.name}\u2026`,Ye("loading").hidden=!1,ri(null),yt="loading",Promise.race([ug,new Promise(e=>setTimeout(e,At.heroWait))]).then(async()=>{for(let e=0;e<4;e++)await new Promise(t=>requestAnimationFrame(t))}).then(()=>{Ye("loading").hidden=!0,yt="play",Kh()})),requestAnimationFrame(Sg)}window.__game={sim(i){let e=.016666666666666666;for(let t=0;t<i*60;t++)ie.t+=e,yt==="play"&&(_g(e),Nd(e),vg(e)),st.jumpPressed=!1,st.powerPressed=!1},renderer:xn,camera:on,P:k,G:ie,cam:Ft,get world(){return ze},get glow(){return Bi},get crowd(){return Kn},input:st,startLevel:gg,LEVELS:qn,setState:i=>{yt=i},get state(){return yt},get cpList(){return gn?gn.checkpoints.map(i=>[i[0],i[2]]):[]},get hunters(){return un},HUNT:Lt,get hums(){return Wt},save:Un};VS();"serviceWorker"in navigator&&navigator.serviceWorker.register("../sw.js").catch(()=>{});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
