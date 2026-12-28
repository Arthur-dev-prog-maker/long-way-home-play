var Rp=0,wu=1,Cp=2;var cr=1,Ip=2,la=3,Gi=0,In=1,ln=2,hr=0,ca=1,Pn=2,Au=3,Ru=4,Pp=5;var ur=100,Lp=101,Np=102,Dp=103,Up=104,Fp=200,Op=201,Bp=202,kp=203,Cu=204,Iu=205,zp=206,Hp=207,Gp=208,Vp=209,Xp=210,Wp=211,qp=212,Yp=213,Kp=214,Dl=0,Ul=1,Fl=2,Xr=3,Ol=4,Bl=5,kl=6,zl=7,Do=0,Zp=1,$p=2,Vi=0,Pu=1,Lu=2,Nu=3,Uo=4,Du=5,Uu=6,Fu=7,pu="attached",Jp="detached",Ou=300,fr=301,ha=302,uc=303,fc=304,ni=1e3,vi=1001,Wr=1002,on=1003,dc=1004;var dr=1005;var Qt=1006,ua=1007;var $n=1008;var Hn=1009,Bu=1010,ku=1011,fa=1012,pc=1013,Ni=1014,pi=1015,Di=1016,mc=1017,gc=1018,pr=1020,zu=35902,Hu=35899,Gu=1021,Vu=1022,Jn=1023,os=1026,xs=1027,xc=1028,_c=1029,Xi=1030,yc=1031;var vc=1033,Fo=33776,Oo=33777,Bo=33778,ko=33779,Mc=35840,Sc=35841,bc=35842,Tc=35843,Ec=36196,wc=37492,Ac=37496,Rc=37488,Cc=37489,zo=37490,Ic=37491,Pc=37808,Lc=37809,Nc=37810,Dc=37811,Uc=37812,Fc=37813,Oc=37814,Bc=37815,kc=37816,zc=37817,Hc=37818,Gc=37819,Vc=37820,Xc=37821,Wc=36492,qc=36494,Yc=36495,Kc=36283,Zc=36284,Ho=36285,$c=36286,Jc=2200,jp=2201,Qp=2202,Zs=2300,$s=2301,Ll=2302,mu=2303,Ws=2400,qs=2401,Ja=2402,jc=2500,em=2501,Xu=0,Go=1,da=2,tm=3200;var pa=0,nm=1,_s="",qt="srgb",Yn="srgb-linear",ja="linear",Dt="srgb";var Nl=7680;var im=519,sm=512,rm=513,am=514,Wu=515,om=516,lm=517,qu=518,Yu=519,Ku=35044;var Zu="300 es",Mi=2e3,qr=2001;function pg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){let i=Yr("canvas");return i.style.display="block",i}var Dd={},Kr=null;function Qa(...i){let e="THREE."+i.shift();Kr?Kr("log",e,...i):console.log(e,...i)}function hm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=hm(i);let e="THREE."+i.shift();if(Kr)Kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=hm(i);let e="THREE."+i.shift();if(Kr)Kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ks(...i){let e=i.join(" ");e in Dd||(Dd[e]=!0,Fe(...i))}function um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fm={[Dl]:Dl,[Fl]:kl,[Ol]:Ol,[Xr]:Bl,[Ul]:Ul,[kl]:Fl,[zl]:zl,[Bl]:Xr},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,Ya=Math.PI/180,Js=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function $u(i,e){return(i%e+e)%e}function gg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xg(i,e,t){return i!==e?(t-i)/(e-i):0}function Ka(i,e,t){return(1-t)*i+t*e}function _g(i,e,t,n){return Ka(i,e,1-Math.exp(-t*n))}function yg(i,e=1){return e-Math.abs($u(i,e*2)-e)}function vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bg(i,e){return i+Math.random()*(e-i)}function Tg(i){return i*(.5-Math.random())}function Eg(i){i!==void 0&&(Ud=i);let e=Ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wg(i){return i*Ya}function Ag(i){return i*Js}function Rg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ig(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ju(i,e){if(e.constructor===Float32Array)return i;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qu(i,e){if(e.constructor===Float32Array)return i;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var eh={DEG2RAD:Ya,RAD2DEG:Js,generateUUID:Ui,clamp:pt,euclideanModulo:$u,mapLinear:gg,inverseLerp:xg,lerp:Ka,damp:_g,pingpong:yg,smoothstep:vg,smootherstep:Mg,randInt:Sg,randFloat:bg,randFloatSpread:Tg,seededRandom:Eg,degToRad:wg,radToDeg:Ag,isPowerOfTwo:Rg,ceilPowerOfTwo:Cg,floorPowerOfTwo:Ju,setQuaternionFromProperEuler:Ig,normalize:Qu,denormalize:ju},af=class af{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};af.prototype.isVector2=!0;var ae=af,kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},of=class of{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};of.prototype.isVector3=!0;var D=of,zh=new D,Fd=new kt,lf=class lf{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],S=s[4],M=s[7],T=s[2],_=s[5],y=s[8];return r[0]=a*x+o*v+l*T,r[3]=a*m+o*S+l*_,r[6]=a*g+o*M+l*y,r[1]=c*x+h*v+u*T,r[4]=c*m+h*S+u*_,r[7]=c*g+h*M+u*y,r[2]=f*x+d*v+p*T,r[5]=f*m+d*S+p*_,r[8]=f*g+d*M+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lf.prototype.isMatrix3=!0;var nt=lf,Hh=new nt,Od=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pg(){let i={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yn]:{primaries:e,whitePoint:n,transfer:ja,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var dt=Pg();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=Yr("canvas")),Er.width=e.width,Er.height=e.height;let s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,Zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gh(s[a].image)):r.push(Gh(s[a]))}else r=Gh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Ng=0,Vh=new D,_n=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,s=vi,r=Qt,a=$n,o=Jn,l=Hn,c=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Ui(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ou;_n.DEFAULT_ANISOTROPY=1;var cf=class cf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,T=(g+1)/2,_=(h+f)/4,y=(u+x)/4,b=(p+m)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=y/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cf.prototype.isVector4=!0;var bt=cf,Gl=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},js=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var hc=class hc{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dg,e,Ug)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Es.crossVectors(n,hi),Es.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Es.crossVectors(n,hi)),Es.normalize(),nl.crossVectors(hi,Es),s[0]=Es.x,s[4]=nl.x,s[8]=hi.x,s[1]=Es.y,s[5]=nl.y,s[9]=hi.y,s[2]=Es.z,s[6]=nl.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],M=n[11],T=n[15],_=s[0],y=s[4],b=s[8],P=s[12],R=s[1],N=s[5],C=s[9],U=s[13],I=s[2],O=s[6],w=s[10],F=s[14],K=s[3],G=s[7],q=s[11],Q=s[15];return r[0]=a*_+o*R+l*I+c*K,r[4]=a*y+o*N+l*O+c*G,r[8]=a*b+o*C+l*w+c*q,r[12]=a*P+o*U+l*F+c*Q,r[1]=h*_+u*R+f*I+d*K,r[5]=h*y+u*N+f*O+d*G,r[9]=h*b+u*C+f*w+d*q,r[13]=h*P+u*U+f*F+d*Q,r[2]=p*_+x*R+m*I+g*K,r[6]=p*y+x*N+m*O+g*G,r[10]=p*b+x*C+m*w+g*q,r[14]=p*P+x*U+m*F+g*Q,r[3]=v*_+S*R+M*I+T*K,r[7]=v*y+S*N+M*O+T*G,r[11]=v*b+S*C+M*w+T*q,r[15]=v*P+S*U+M*F+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*d-c*f,S=o*d-c*u,M=o*f-l*u,T=a*d-c*h,_=a*f-l*h,y=a*u-o*h;return t*(x*v-m*S+g*M)-n*(p*v-m*T+g*_)+s*(p*S-x*T+g*y)-r*(p*M-x*_+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,S=t*l-s*a,M=t*c-r*a,T=n*l-s*o,_=n*c-r*o,y=s*c-r*l,b=h*x-u*p,P=h*m-f*p,R=h*g-d*p,N=u*m-f*x,C=u*g-d*x,U=f*g-d*m,I=v*U-S*C+M*N+T*R-_*P+y*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(o*U-l*C+c*N)*O,e[1]=(s*C-n*U-r*N)*O,e[2]=(x*y-m*_+g*T)*O,e[3]=(f*_-u*y-d*T)*O,e[4]=(l*R-a*U-c*P)*O,e[5]=(t*U-s*R+r*P)*O,e[6]=(m*M-p*y-g*S)*O,e[7]=(h*y-f*M+d*S)*O,e[8]=(a*C-o*R+c*b)*O,e[9]=(n*R-t*C-r*b)*O,e[10]=(p*_-x*M+g*v)*O,e[11]=(u*M-h*_-d*v)*O,e[12]=(o*P-a*N-l*b)*O,e[13]=(t*N-n*P+s*b)*O,e[14]=(x*S-p*T-m*v)*O,e[15]=(h*T-u*S+f*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,S=l*h,M=l*u,T=n.x,_=n.y,y=n.z;return s[0]=(1-(x+g))*T,s[1]=(d+M)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(d-M)*_,s[5]=(1-(f+g))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(p+S)*y,s[9]=(m-v)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let c=1/a,h=1/o,u=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,t.setFromRotationMatrix(Ri),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Mi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Mi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===qr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Mi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===qr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};hc.prototype.isMatrix4=!0;var Be=hc,wr=new D,Ri=new Be,Dg=new D(0,0,0),Ug=new D(1,1,1),Es=new D,nl=new D,hi=new D,kd=new Be,zd=new kt,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fg=0,Hd=new D,Ar=new kt,Qi=new Be,il=new D,Da=new D,Og=new D,Bg=new kt,Gd=new D(1,0,0),Vd=new D(0,1,0),Xd=new D(0,0,1),Wd={type:"added"},kg={type:"removed"},Rr={type:"childadded",child:null},Xh={type:"childremoved",child:null},Gt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new yn,n=new kt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new nt}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Xd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?il.copy(e):il.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Da,il,this.up):Qi.lookAt(il,Da,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kg),Xh.child=e,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,Og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,Bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new D(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=$u(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wh(a,r,e+1/3),this.g=Wh(a,r,e),this.b=Wh(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=dm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return dt.workingToColorSpace(Bn.copy(this),e),Math.round(pt(Bn.r*255,0,255))*65536+Math.round(pt(Bn.g*255,0,255))*256+Math.round(pt(Bn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,s=Bn.g,r=Bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=qt){dt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,s=Bn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(sl);let n=Ka(ws.h,sl.h,t),s=Ka(ws.s,sl.s,t),r=Ka(ws.l,sl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new oe;oe.NAMES=dm;var to=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jr=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new D,es=new D,qh=new D,ts=new D,Cr=new D,Ir=new D,qd=new D,Yh=new D,Kh=new D,Zh=new D,$h=new bt,Jh=new bt,jh=new bt,rs=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ci.subVectors(s,t),es.subVectors(n,t),qh.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(es),l=Ci.dot(qh),c=es.dot(es),h=es.dot(qh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $h.setScalar(0),Jh.setScalar(0),jh.setScalar(0),$h.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($h,r.x),a.addScaledVector(Jh,r.y),a.addScaledVector(jh,r.z),a}static isFrontFacing(e,t,n,s){return Ci.subVectors(n,t),es.subVectors(e,t),Ci.cross(es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ci.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,n),Ir.subVectors(r,n),Yh.subVectors(e,n);let l=Cr.dot(Yh),c=Ir.dot(Yh);if(l<=0&&c<=0)return t.copy(n);Kh.subVectors(e,s);let h=Cr.dot(Kh),u=Ir.dot(Kh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Cr,a);Zh.subVectors(e,r);let d=Cr.dot(Zh),p=Ir.dot(Zh);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ir,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return qd.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(qd,o);let g=1/(m+x+f);return a=x*g,o=f*g,t.copy(n).addScaledVector(Cr,a).addScaledVector(Ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rl.copy(n.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),al.subVectors(this.max,Ua),Pr.subVectors(e.a,Ua),Lr.subVectors(e.b,Ua),Nr.subVectors(e.c,Ua),As.subVectors(Lr,Pr),Rs.subVectors(Nr,Lr),Hs.subVectors(Pr,Nr);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-Hs.z,Hs.y,As.z,0,-As.x,Rs.z,0,-Rs.x,Hs.z,0,-Hs.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-Hs.y,Hs.x,0];return!Qh(t,Pr,Lr,Nr,al)||(t=[1,0,0,0,1,0,0,0,1],!Qh(t,Pr,Lr,Nr,al))?!1:(ol.crossVectors(As,Rs),t=[ol.x,ol.y,ol.z],Qh(t,Pr,Lr,Nr,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new D,new D,new D,new D,new D,new D,new D,new D],Ii=new D,rl=new Rn,Pr=new D,Lr=new D,Nr=new D,As=new D,Rs=new D,Hs=new D,Ua=new D,al=new D,ol=new D,Gs=new D;function Qh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gs.fromArray(i,r);let o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dn=new D,ll=new ae,Hg=0,Et=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?Qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.array)}};var no=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var io=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gg=new Rn,Fa=new D,eu=new D,ii=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);let t=Fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(eu)),this.expandByPoint(Fa.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vg=0,yi=new Be,tu=new Gt,Dr=new D,ui=new Rn,Oa=new Rn,Tn=new D,wt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pg(e)?io:no)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(ui.min,Oa.min),ui.expandByPoint(Tn),Tn.addVectors(ui.max,Oa.max),ui.expandByPoint(Tn)):(ui.expandByPoint(Oa.min),ui.expandByPoint(Oa.max))}ui.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tn.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(e,c),Tn.add(Dr)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;let h=new D,u=new D,f=new D,d=new ae,p=new ae,x=new ae,m=new D,g=new D;function v(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(C),o[P].add(m),o[R].add(m),o[N].add(m),l[P].add(g),l[R].add(g),l[N].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,R=S.length;P<R;++P){let N=S[P],C=N.start,U=N.count;for(let I=C,O=C+U;I<O;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new D,T=new D,_=new D,y=new D;function b(P){_.fromBufferAttribute(s,P),y.copy(_);let R=o[P];M.copy(R),M.sub(_.multiplyScalar(_.dot(R))).normalize(),T.crossVectors(y,R);let C=T.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,C)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Et(f,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new D,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Qc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.data.array)}},nu=new D,Xg=new D,Wg=new nt,Pi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nu.subVectors(n,t).cross(Xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wg.getNormalMatrix(e),s=this.coplanarPoint(nu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qg=0,Cn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=ca,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Iu,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nl,this.stencilZFail=Nl,this.stencilZPass=Nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kn=class extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur,Ba=new D,Fr=new D,Or=new D,Br=new ae,ka=new ae,pm=new Be,cl=new D,za=new D,hl=new D,Kd=new ae,iu=new ae,Zd=new ae,Kn=class extends Gt{constructor(e=new kn){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qs(t,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new Ps(n,3,0,!1)),Ur.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),pm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ul(cl.set(-.5,-.5,0),Or,a,Fr,s,r),ul(za.set(.5,-.5,0),Or,a,Fr,s,r),ul(hl.set(.5,.5,0),Or,a,Fr,s,r),Kd.set(0,0),iu.set(1,0),Zd.set(1,1);let o=e.ray.intersectTriangle(cl,za,hl,!1,Ba);if(o===null&&(ul(za.set(-.5,.5,0),Or,a,Fr,s,r),iu.set(0,1),o=e.ray.intersectTriangle(cl,hl,za,!1,Ba),o===null))return;let l=e.ray.origin.distanceTo(Ba);l<e.near||l>e.far||t.push({distance:l,point:Ba.clone(),uv:rs.getInterpolation(Ba,cl,za,hl,Kd,iu,Zd,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ul(i,e,t,n,s,r){Br.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ka.x=r*Br.x-s*Br.y,ka.y=s*Br.x+r*Br.y):ka.copy(Br),i.copy(e),i.x+=ka.x,i.y+=ka.y,i.applyMatrix4(pm)}var is=new D,su=new D,fl=new D,dl=new D,er=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){su.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),dl.copy(this.origin).sub(su);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fl),o=dl.dot(this.direction),l=-dl.dot(fl),c=dl.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(su).addScaledVector(fl,f),d}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),T=Math.abs(c),_=Math.abs(h),y,b,P,R,N,C,U,I,O,w,F,K;if(M>=T&&M>=_?(P=l,C=u,O=p,K=g,l>=0?(y=c,b=h,R=f,N=d,U=x,I=m,w=v,F=S):(y=h,b=c,R=d,N=f,U=m,I=x,w=S,F=v)):T>=_?(P=c,C=f,O=x,K=v,c>=0?(y=h,b=l,R=d,N=u,U=m,I=p,w=S,F=g):(y=l,b=h,R=u,N=d,U=p,I=m,w=g,F=S)):(P=h,C=d,O=m,K=S,h>=0?(y=l,b=c,R=u,N=f,U=p,I=x,w=g,F=v):(y=c,b=l,R=f,N=u,U=x,I=p,w=v,F=g)),P===0)return null;let G=y/P,q=b/P,Q=1/P,re=R-G*C,Ce=N-q*C,Z=U-G*O,pe=I-q*O,Re=w-G*K,Ge=F-q*K,be=Re*pe-Ge*Z,Xe=re*Ge-Ce*Re,Wt=Z*Ce-pe*re;if(s){if(be<0||Xe<0||Wt<0)return null}else if((be<0||Xe<0||Wt<0)&&(be>0||Xe>0||Wt>0))return null;let Ke=be+Xe+Wt;if(Ke===0)return null;let ft=Q*(be*C+Xe*O+Wt*K);return(Ke>0?ft<0:ft>0)?null:this.at(ft/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$d=new Be,Vs=new er,pl=new ii,Jd=new D,ml=new D,gl=new D,xl=new D,ru=new D,_l=new D,jd=new D,yl=new D,je=class extends Gt{constructor(e=new wt,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_l.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ru.fromBufferAttribute(u,e),a?_l.addScaledVector(ru,h):_l.addScaledVector(ru.sub(t),h))}t.add(_l)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(pl.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(pl,Jd)===null||Vs.origin.distanceToSquared(Jd)>(e.far-e.near)**2))&&($d.copy(r).invert(),Vs.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=S;M<T;M+=3){let _=o.getX(M),y=o.getX(M+1),b=o.getX(M+2);s=vl(this,g,e,n,c,h,u,_,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=vl(this,a,e,n,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=S;M<T;M+=3){let _=M,y=M+1,b=M+2;s=vl(this,g,e,n,c,h,u,_,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,S=m+1,M=m+2;s=vl(this,a,e,n,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Yg(i,e,t,n,s,r,a,o){let l;if(e.side===In?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;yl.copy(o),yl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yl);return c<t.near||c>t.far?null:{distance:c,point:yl.clone(),object:i}}function vl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ml),i.getVertexPosition(l,gl),i.getVertexPosition(c,xl);let h=Yg(i,e,t,n,ml,gl,xl,jd);if(h){let u=new D;rs.getBarycoord(jd,ml,gl,xl,u),s&&(h.uv=rs.getInterpolatedAttribute(s,o,l,c,u,new ae)),r&&(h.uv1=rs.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};rs.getNormal(ml,gl,xl,f.normal),h.face=f,h.barycoord=u}return h}var Ha=new bt,Qd=new bt,ep=new bt,Kg=new bt,tp=new Be,Ml=new D,au=new ii,np=new Be,ou=new er,so=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pu,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingBox.expandByPoint(Ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingSphere.expandByPoint(Ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),au.copy(this.boundingSphere),au.applyMatrix4(s),e.ray.intersectsSphere(au)!==!1&&(np.copy(s).invert(),ou.copy(e.ray).applyMatrix4(np),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ou)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Qd.fromBufferAttribute(s.attributes.skinIndex,e),ep.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ha.copy(t),t.set(0,0,0,0)):(Ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ha.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ep.getComponent(r);if(a!==0){let o=Qd.getComponent(r);tp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Kg.copy(Ha).applyMatrix4(tp),a)}}return t.isVector4&&(t.w=Ha.w),t.applyMatrix4(this.bindMatrixInverse)}},jr=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ls=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=on,h=on,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ip=new Be,Zg=new Be,ro=class i{constructor(e=[],t=[]){this.uuid=Ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Zg;ip.multiplyMatrices(o,t[r]),ip.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ls(t,e,e,Jn,pi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new jr),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},cs=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new Be,sp=new Be,Sl=[],rp=new Rn,$g=new Be,Ga=new je,Va=new ii,si=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),rp.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Va.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(n),e.ray.intersectsSphere(Va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),sp.multiplyMatrices(n,kr),Ga.matrixWorld=sp,Ga.raycast(e,Sl);for(let a=0,o=Sl.length;a<o;a++){let l=Sl[a];l.instanceId=r,l.object=this,t.push(l)}Sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ls(new Float32Array(s*this.count),s,this.count,xc,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new ii,Jg=new ae(.5,.5),bl=new D,Ls=class{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,g-p,T-v).normalize(),s[1].setComponents(c+a,d+h,g+p,T+v).normalize(),s[2].setComponents(c+o,d+u,g+x,T+S).normalize(),s[3].setComponents(c-o,d-u,g-x,T-S).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,T-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,T-M).normalize(),t===Mi)s[5].setComponents(c+l,d+f,g+m,T+M).normalize();else if(t===qr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=Jg.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bl.x=s.normal.x>0?e.max.x:e.min.x,bl.y=s.normal.y>0?e.max.y:e.min.y,bl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ap=new Be,Xl=class i{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ap.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ls),n[s].setFromProjectionMatrix(ap,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ls),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qr=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wl=new D,ql=new D,op=new Be,Xa=new er,Tl=new ii,lu=new D,lp=new D,tr=class extends Gt{constructor(e=new wt,t=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wl.fromBufferAttribute(t,s-1),ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wl.distanceTo(ql);e.setAttribute("lineDistance",new Je(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;op.copy(s).invert(),Xa.copy(e.ray).applyMatrix4(op);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),S=El(this,e,Xa,l,g,v,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=El(this,e,Xa,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=El(this,e,Xa,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=El(this,e,Xa,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function El(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Wl.fromBufferAttribute(o,s),ql.fromBufferAttribute(o,r),t.distanceSqToSegment(Wl,ql,lu,lp)>n)return;lu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lu);if(!(c<e.near||c>e.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var cp=new D,hp=new D,ao=class extends tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cp.fromBufferAttribute(t,s),hp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cp.distanceTo(hp);e.setAttribute("lineDistance",new Je(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oo=class extends tr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ns=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},up=new Be,gu=new er,wl=new ii,Al=new D,nr=class extends Gt{constructor(e=new wt,t=new Ns){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;up.copy(s).invert(),gu.copy(e.ray).applyMatrix4(up);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Al.fromBufferAttribute(u,m),fp(Al,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Al.fromBufferAttribute(u,p),fp(Al,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fp(i,e,t,n,s,r,a){let o=gu.distanceSqToPoint(i);if(o<t){let l=new D;gu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var lo=class extends _n{constructor(e=[],t=fr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hs=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends _n{constructor(e,t,n=Ni,s,r,a,o=on,l=on,c,h=os,u=1){if(h!==os&&h!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},co=class extends us{constructor(e,t=Ni,n=fr,s,r,a=on,o=on,l,c=os){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ho=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ze=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function p(x,m,g,v,S,M,T,_,y,b,P){let R=M/y,N=T/b,C=M/2,U=T/2,I=_/2,O=y+1,w=b+1,F=0,K=0,G=new D;for(let q=0;q<w;q++){let Q=q*N-U;for(let re=0;re<O;re++){let Ce=re*R-C;G[x]=Ce*v,G[m]=Q*S,G[g]=I,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=_>0?1:-1,h.push(G.x,G.y,G.z),u.push(re/y),u.push(1-q/b),F+=1}}for(let q=0;q<b;q++)for(let Q=0;Q<y;Q++){let re=f+Q+O*q,Ce=f+Q+O*(q+1),Z=f+(Q+1)+O*(q+1),pe=f+(Q+1)+O*q;l.push(re,Ce,pe),l.push(Ce,Z,pe),K+=6}o.addGroup(d,K,P),d+=K,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ea=class i extends wt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,m=new D,g=new D;for(let v=0;v<=p;v++){let S=0,M=0,T=0,_=0;if(v<=n){let P=v/n,R=P*Math.PI/2;M=-h-e*Math.cos(R),T=e*Math.sin(R),_=-e*Math.cos(R),S=P*u}else if(v<=n+r){let P=(v-n)/r;M=-h+P*t,T=e,_=0,S=u+P*f}else{let P=(v-n-r)/n,R=P*Math.PI/2;M=h+e*Math.sin(R),T=e*Math.cos(R),_=e*Math.sin(R),S=u+f+P*u}let y=Math.max(0,Math.min(1,S/d)),b=0;v===0?b=.5/s:v===p&&(b=-.5/s);for(let P=0;P<=s;P++){let R=P/s,N=R*Math.PI*2,C=Math.sin(N),U=Math.cos(N);g.x=-T*U,g.y=M,g.z=T*C,o.push(g.x,g.y,g.z),m.set(-T*U,_,T*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+b,y)}if(v>0){let P=(v-1)*x;for(let R=0;R<s;R++){let N=P+R,C=P+R+1,U=v*x+R,I=v*x+R+1;a.push(N,C,U),a.push(C,I,U)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ri=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ze=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function v(){let M=new D,T=new D,_=0,y=(t-e)/n;for(let b=0;b<=r;b++){let P=[],R=b/r,N=R*(t-e)+e;for(let C=0;C<=s;C++){let U=C/s,I=U*l+o,O=Math.sin(I),w=Math.cos(I);T.x=N*O,T.y=-R*n+m,T.z=N*w,u.push(T.x,T.y,T.z),M.set(O,y,w).normalize(),f.push(M.x,M.y,M.z),d.push(U,1-R),P.push(p++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=x[P][b],N=x[P+1][b],C=x[P+1][b+1],U=x[P][b+1];(e>0||P!==0)&&(h.push(R,N,U),_+=3),(t>0||P!==r-1)&&(h.push(N,C,U),_+=3)}c.addGroup(g,_,0),g+=_}function S(M){let T=p,_=new ae,y=new D,b=0,P=M===!0?e:t,R=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let N=p;for(let C=0;C<=s;C++){let I=C/s*l+o,O=Math.cos(I),w=Math.sin(I);y.x=P*w,y.y=m*R,y.z=P*O,u.push(y.x,y.y,y.z),f.push(0,R,0),_.x=O*.5+.5,_.y=w*.5*R+.5,d.push(_.x,_.y),p++}for(let C=0;C<s;C++){let U=T+C,I=N+C;M===!0?h.push(I,I+1,U):h.push(I+1,I,U),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ai=class i extends Ze{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uo=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new D,M=new D,T=new D;for(let _=0;_<t.length;_+=3)d(t[_+0],S),d(t[_+1],M),d(t[_+2],T),l(S,M,T,v)}function l(v,S,M,T){let _=T+1,y=[];for(let b=0;b<=_;b++){y[b]=[];let P=v.clone().lerp(M,b/_),R=S.clone().lerp(M,b/_),N=_-b;for(let C=0;C<=N;C++)C===0&&b===_?y[b][C]=P:y[b][C]=P.clone().lerp(R,C/N)}for(let b=0;b<_;b++)for(let P=0;P<2*(_-b)-1;P++){let R=Math.floor(P/2);P%2===0?(f(y[b][R+1]),f(y[b+1][R]),f(y[b][R])):(f(y[b][R+1]),f(y[b+1][R+1]),f(y[b+1][R]))}}function c(v){let S=new D;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new D;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(M,1-T)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],T=a[v+4],_=Math.max(S,M,T),y=Math.min(S,M,T);_>.9&&y<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){let M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function p(){let v=new D,S=new D,M=new D,T=new D,_=new ae,y=new ae,b=new ae;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),_.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),T.copy(v).add(S).add(M).divideScalar(3);let N=m(T);x(_,R+0,v,N),x(y,R+2,S,N),x(b,R+4,M,N)}}function x(v,S,M,T){T<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Be;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends di{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yl=class extends ta{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var dp=new D,pp=new D,cu=new ef,hu=new ef,uu=new ef,na=class extends di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pp.subVectors(s[0],s[1]).add(s[0]),c=pp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),cu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),hu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),uu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),hu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),uu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(cu.calc(l),hu.calc(l),uu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function jg(i,e){let t=1-i;return t*t*e}function Qg(i,e){return 2*(1-i)*i*e}function ex(i,e){return i*i*e}function Za(i,e,t,n){return jg(i,e)+Qg(i,t)+ex(i,n)}function tx(i,e){let t=1-i;return t*t*t*e}function nx(i,e){let t=1-i;return 3*t*t*i*e}function ix(i,e){return 3*(1-i)*i*i*e}function sx(i,e){return i*i*i*e}function $a(i,e,t,n,s){return tx(i,e)+nx(i,t)+ix(i,n)+sx(i,s)}var fo=class extends di{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($a(e,s.x,r.x,a.x,o.x),$a(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends di{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($a(e,s.x,r.x,a.x,o.x),$a(e,s.y,r.y,a.y,o.y),$a(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends di{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends di{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends di{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(e,s.x,r.x,a.x),Za(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends di{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(e,s.x,r.x,a.x),Za(e,s.y,r.y,a.y),Za(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(mp(o,l.x,c.x,h.x,u.x),mp(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},$l=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:na,CubicBezierCurve:fo,CubicBezierCurve3:Kl,EllipseCurve:ta,LineCurve:po,LineCurve3:Zl,QuadraticBezierCurve:mo,QuadraticBezierCurve3:go,SplineCurve:xo}),Jl=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_o=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new po(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new mo(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new fo(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ta(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ir=class extends _o{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _o().fromJSON(s))}return this}};function rx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=mm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=hx(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return yo(r,a,t,o,l,c,0),a}function mm(i,e,t,n,s){let r;if(s===Mx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=gp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=gp(a/n|0,i[a],i[a+1],r);return r&&ia(r,r.next)&&(Mo(r),r=r.next),r}function sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ia(t,t.next)||jt(t.prev,t,t.next)===0)){if(Mo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&mx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ox(i,n,s,r):ax(i)){e.push(l.i,i.i,c.i),Mo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=lx(sr(i),e),yo(i,e,t,n,s,r,2)):a===2&&cx(i,e,t,n,s,r):yo(sr(i),e,t,n,s,r,1);break}}}function ax(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Wa(s,o,r,l,a,c,p.x,p.y)&&jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ox(i,e,t,n){let s=i.prev,r=i,a=i.next;if(jt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=xu(d,p,e,t,n),v=xu(x,m,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Wa(o,h,l,u,c,f,S.x,S.y)&&jt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Wa(o,h,l,u,c,f,M.x,M.y)&&jt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Wa(o,h,l,u,c,f,S.x,S.y)&&jt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Wa(o,h,l,u,c,f,M.x,M.y)&&jt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ia(n,s)&&xm(n,t,t.next,s)&&vo(n,s)&&vo(s,n)&&(e.push(n.i,t.i,s.i),Mo(t),Mo(t.next),t=i=s),t=t.next}while(t!==i);return sr(t)}function cx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_x(a,o)){let l=_m(a,o);a=sr(a,a.next),l=sr(l,l.next),yo(a,e,t,n,s,r,0),yo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function hx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=mm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xx(c))}s.sort(ux);for(let r=0;r<s.length;r++)t=fx(s[r],t);return t}function ux(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fx(i,e){let t=dx(i,e);if(!t)return e;let n=_m(t,i);return sr(n,n.next),sr(t,t.next)}function dx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ia(i,t))return t;do{if(ia(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);vo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&px(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function px(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function mx(i,e,t,n){let s=i;do s.z===0&&(s.z=xu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gx(s)}function gx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function xu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Wa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&gm(i,e,t,n,s,r,a,o)}function _x(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yx(i,e)&&(vo(i,e)&&vo(e,i)&&vx(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||ia(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ia(i,e){return i.x===e.x&&i.y===e.y}function xm(i,e,t,n){let s=Cl(jt(i,e,t)),r=Cl(jt(i,e,n)),a=Cl(jt(t,n,i)),o=Cl(jt(t,n,e));return!!(s!==r&&a!==o||s===0&&Rl(i,t,e)||r===0&&Rl(i,n,e)||a===0&&Rl(t,i,n)||o===0&&Rl(t,e,n))}function Rl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Cl(i){return i>0?1:i<0?-1:0}function yx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vo(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function vx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _m(i,e){let t=_u(i.i,i.x,i.y),n=_u(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gp(i,e,t,n){let s=_u(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _u(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yu=class{static triangulate(e,t,n=2){return rx(e,t,n)}},Ys=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xp(e),_p(n,e);let a=e.length;t.forEach(xp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,_p(n,t[l]);let o=yu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _p(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var sa=class i extends wt{constructor(e=new ir([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Sx,S,M=!1,T,_,y,b;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;let se=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,se),_=new D,y=new D,b=new D}f||(m=0,d=0,p=0,x=0);let P=o.extractPoints(c),R=P.shape,N=P.holes;if(!Ys.isClockWise(R)){R=R.reverse();for(let se=0,me=N.length;se<me;se++){let ue=N[se];Ys.isClockWise(ue)&&(N[se]=ue.reverse())}}function U(se){let ue=10000000000000001e-36,Ae=se[0];for(let Se=1;Se<=se.length;Se++){let ot=Se%se.length,Oe=se[ot],_t=Oe.x-Ae.x,vt=Oe.y-Ae.y,It=_t*_t+vt*vt,H=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ae.x),Math.abs(Ae.y)),un=ue*H*H;if(It<=un){se.splice(ot,1),Se--;continue}Ae=Oe}}U(R),N.forEach(U);let I=N.length,O=R;for(let se=0;se<I;se++){let me=N[se];R=R.concat(me)}function w(se,me,ue){return me||Qe("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(me,ue)}let F=R.length;function K(se,me,ue){let Ae,Se,ot,Oe=se.x-me.x,_t=se.y-me.y,vt=ue.x-se.x,It=ue.y-se.y,H=Oe*Oe+_t*_t,un=Oe*It-_t*vt;if(Math.abs(un)>Number.EPSILON){let gt=Math.sqrt(H),zt=Math.sqrt(vt*vt+It*It),ye=me.x-_t/gt,nn=me.y+Oe/gt,We=ue.x-It/zt,et=ue.y+vt/zt,L=((We-ye)*It-(et-nn)*vt)/(Oe*It-_t*vt);Ae=ye+Oe*L-se.x,Se=nn+_t*L-se.y;let E=Ae*Ae+Se*Se;if(E<=2)return new ae(Ae,Se);ot=Math.sqrt(E/2)}else{let gt=!1;Oe>Number.EPSILON?vt>Number.EPSILON&&(gt=!0):Oe<-Number.EPSILON?vt<-Number.EPSILON&&(gt=!0):Math.sign(_t)===Math.sign(It)&&(gt=!0),gt?(Ae=-_t,Se=Oe,ot=Math.sqrt(H)):(Ae=Oe,Se=_t,ot=Math.sqrt(H/2))}return new ae(Ae/ot,Se/ot)}let G=[];for(let se=0,me=O.length,ue=me-1,Ae=se+1;se<me;se++,ue++,Ae++)ue===me&&(ue=0),Ae===me&&(Ae=0),G[se]=K(O[se],O[ue],O[Ae]);let q=[],Q,re=G.concat();for(let se=0,me=I;se<me;se++){let ue=N[se];Q=[];for(let Ae=0,Se=ue.length,ot=Se-1,Oe=Ae+1;Ae<Se;Ae++,ot++,Oe++)ot===Se&&(ot=0),Oe===Se&&(Oe=0),Q[Ae]=K(ue[Ae],ue[ot],ue[Oe]);q.push(Q),re=re.concat(Q)}let Ce;if(m===0)Ce=Ys.triangulateShape(O,N);else{let se=[],me=[];for(let ue=0;ue<m;ue++){let Ae=ue/m,Se=d*Math.cos(Ae*Math.PI/2),ot=p*Math.sin(Ae*Math.PI/2)+x;for(let Oe=0,_t=O.length;Oe<_t;Oe++){let vt=w(O[Oe],G[Oe],ot);Xe(vt.x,vt.y,-Se),Ae===0&&se.push(vt)}for(let Oe=0,_t=I;Oe<_t;Oe++){let vt=N[Oe];Q=q[Oe];let It=[];for(let H=0,un=vt.length;H<un;H++){let gt=w(vt[H],Q[H],ot);Xe(gt.x,gt.y,-Se),Ae===0&&It.push(gt)}Ae===0&&me.push(It)}}Ce=Ys.triangulateShape(se,me)}let Z=Ce.length,pe=p+x;for(let se=0;se<F;se++){let me=f?w(R[se],re[se],pe):R[se];M?(y.copy(T.normals[0]).multiplyScalar(me.x),_.copy(T.binormals[0]).multiplyScalar(me.y),b.copy(S[0]).add(y).add(_),Xe(b.x,b.y,b.z)):Xe(me.x,me.y,0)}for(let se=1;se<=h;se++)for(let me=0;me<F;me++){let ue=f?w(R[me],re[me],pe):R[me];M?(y.copy(T.normals[se]).multiplyScalar(ue.x),_.copy(T.binormals[se]).multiplyScalar(ue.y),b.copy(S[se]).add(y).add(_),Xe(b.x,b.y,b.z)):Xe(ue.x,ue.y,u/h*se)}for(let se=m-1;se>=0;se--){let me=se/m,ue=d*Math.cos(me*Math.PI/2),Ae=p*Math.sin(me*Math.PI/2)+x;for(let Se=0,ot=O.length;Se<ot;Se++){let Oe=w(O[Se],G[Se],Ae);Xe(Oe.x,Oe.y,u+ue)}for(let Se=0,ot=N.length;Se<ot;Se++){let Oe=N[Se];Q=q[Se];for(let _t=0,vt=Oe.length;_t<vt;_t++){let It=w(Oe[_t],Q[_t],Ae);M?Xe(It.x,It.y+S[h-1].y,S[h-1].x+ue):Xe(It.x,It.y,u+ue)}}}Re(),Ge();function Re(){let se=s.length/3;if(f){let me=0,ue=F*me;for(let Ae=0;Ae<Z;Ae++){let Se=Ce[Ae];Wt(Se[2]+ue,Se[1]+ue,Se[0]+ue)}me=h+m*2,ue=F*me;for(let Ae=0;Ae<Z;Ae++){let Se=Ce[Ae];Wt(Se[0]+ue,Se[1]+ue,Se[2]+ue)}}else{for(let me=0;me<Z;me++){let ue=Ce[me];Wt(ue[2],ue[1],ue[0])}for(let me=0;me<Z;me++){let ue=Ce[me];Wt(ue[0]+F*h,ue[1]+F*h,ue[2]+F*h)}}n.addGroup(se,s.length/3-se,0)}function Ge(){let se=s.length/3,me=0;be(O,me),me+=O.length;for(let ue=0,Ae=N.length;ue<Ae;ue++){let Se=N[ue];be(Se,me),me+=Se.length}n.addGroup(se,s.length/3-se,1)}function be(se,me){let ue=se.length;for(;--ue>=0;){let Ae=ue,Se=ue-1;Se<0&&(Se=se.length-1);for(let ot=0,Oe=h+m*2;ot<Oe;ot++){let _t=F*ot,vt=F*(ot+1),It=me+Ae+_t,H=me+Se+_t,un=me+Se+vt,gt=me+Ae+vt;Ke(It,H,un,gt)}}}function Xe(se,me,ue){l.push(se),l.push(me),l.push(ue)}function Wt(se,me,ue){ft(se),ft(me),ft(ue);let Ae=s.length/3,Se=v.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);xt(Se[0]),xt(Se[1]),xt(Se[2])}function Ke(se,me,ue,Ae){ft(se),ft(me),ft(Ae),ft(me),ft(ue),ft(Ae);let Se=s.length/3,ot=v.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);xt(ot[0]),xt(ot[1]),xt(ot[3]),xt(ot[1]),xt(ot[2]),xt(ot[3])}function ft(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function xt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $l[s.type]().fromJSON(s)),new i(n,e.options)}},Sx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-u),new ae(f,1-p),new ae(x,1-g)]:[new ae(o,1-l),new ae(h,1-u),new ae(d,1-p),new ae(m,1-g)]}};function bx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Si=class i extends uo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ds=class i extends uo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zn=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let S=0;S<c;S++){let M=S*u-r;p.push(M,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,M=v+c*(g+1),T=v+1+c*(g+1),_=v+1+c*g;d.push(S,M,_),d.push(M,T,_)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ht=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=a+S*o,T=e*Math.cos(M),_=Math.sqrt(e*e-T*T),y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let P=b/t,R=s+P*r;u.x=-_*Math.cos(R),u.y=T,u.z=_*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+y,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let S=h[g][v+1],M=h[g][v],T=h[g+1][v],_=h[g+1][v+1];(g!==0||a>0)&&d.push(S,M,_),(g!==n-1||l<Math.PI)&&d.push(M,T,_)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sn=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(g,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},So=class i extends wt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new D,f=new D,d=new D,p=new D,x=new D,m=new D,g=new D;for(let S=0;S<=n;++S){let M=S/n*r*Math.PI*2;v(M,r,a,e,d),v(M+.01,r,a,e,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let T=0;T<=s;++T){let _=T/s*Math.PI*2,y=-t*Math.cos(_),b=t*Math.sin(_);u.x=d.x+(y*g.x+b*x.x),u.y=d.y+(y*g.y+b*x.y),u.z=d.z+(y*g.z+b*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(S/n),h.push(T/s)}}for(let S=1;S<=n;S++)for(let M=1;M<=s;M++){let T=(s+1)*(S-1)+(M-1),_=(s+1)*S+(M-1),y=(s+1)*S+M,b=(s+1)*(S-1)+M;o.push(T,_,b),o.push(_,y,b)}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2));function v(S,M,T,_,y){let b=Math.cos(S),P=Math.sin(S),R=T/M*S,N=Math.cos(R);y.x=_*(2+N)*.5*b,y.y=_*(2+N)*P*.5,y.z=_*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},bo=class i extends wt{constructor(e=new go(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ae,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function x(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),v(),g()}function m(S){h=e.getPointAt(S/t,h);let M=a.normals[S],T=a.binormals[S];for(let _=0;_<=s;_++){let y=_/s*Math.PI*2,b=Math.sin(y),P=-Math.cos(y);l.x=P*M.x+b*T.x,l.y=P*M.y+b*T.y,l.z=P*M.z+b*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let T=(s+1)*(S-1)+(M-1),_=(s+1)*S+(M-1),y=(s+1)*S+M,b=(s+1)*(S-1)+M;p.push(T,_,b),p.push(_,y,b)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yp(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Gn(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function yp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var ym={clone:mr,merge:Gn},Ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ex,this.fragmentShader=wx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=Tx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jl=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},To=class extends Cn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new oe(16777215),this.specular=new oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Do,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yt=class extends Cn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Do,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ql=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ax(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Rx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qs:r=e,o=2*t-n;break;case Ja:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qs:a=e,l=2*n-t;break;case Ja:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+v*a[c+T]+S*a[l+T]+M*a[u+T];return r}},Eo=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},nc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ic=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,v=u[g],S=u[g+1],M=e*f+p*2,T=h[M],_=h[M+1],y=Ix(n,t,v,T,s);r[p]=vm(y,x,S,_,m)}return r}};function vm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ix(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=vm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Cx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qa(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case $s:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth;break;case mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;qa(this.settings)&&(Mp(this.settings.inTangents,e),Mp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qa(this.settings)&&(Sp(this.settings.inTangents,e),Sp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&mg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=$s;var fs=class extends oi{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Zs;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="color";var ds=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};ds.prototype.ValueTypeName="number";var sc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)kt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ps=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends oi{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Zs;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Us.prototype.ValueTypeName="vector";var rr=class{constructor(e="",t=-1,n=[],s=jc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Lx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(oi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Ax(l);l=vp(l,1,h),c=vp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ds(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Px(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Us;case"color":return wo;case"quaternion":return ps;case"bool":case"boolean":return fs;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Lx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Px(i.type);if(i.times===void 0){let n=[],s=[];Rx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),qa(i.settings)&&(t.settings={inTangents:Is(i.settings.inTangents,Float32Array),outTangents:Is(i.settings.outTangents,Float32Array)}),t}var ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mm=new rc,Hi=class{constructor(e){this.manager=e!==void 0?e:Mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss={},vu=class extends Error{constructor(e,t){super(e),this.response=t}},ra=class extends Hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ki.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ss[e]!==void 0){ss[e].push({onLoad:t,onProgress:n,onError:s});return}ss[e]=[],ss[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ss[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:S,value:M})=>{if(S)g.close();else{x+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let _=0,y=h.length;_<y;_++){let b=h[_];b.onProgress&&b.onProgress(T)}g.enqueue(M),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new vu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ki.add(`file:${e}`,c);let h=ss[e];delete ss[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ss[e];if(h===void 0)throw this.manager.itemError(e),c;delete ss[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zr=new WeakMap,ac=class extends Hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ki.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=zr.get(a);u===void 0&&(u=[],zr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Yr("img");function l(){h(),t&&t(this);let u=zr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}zr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ki.remove(`image:${e}`);let f=zr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}zr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ao=class extends Hi{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new ac(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ar=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ro=class extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fu=new Be,Tp=new D,Ep=new D,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tp),Ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===qr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Il=new D,Pl=new kt,Bi=new D,Co=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Pl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Pl,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Il,Pl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Pl,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new D,wp=new ae,Ap=new ae,xn=class extends Co{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,wp,Ap),t.subVectors(Ap,wp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mu=class extends aa{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Io=class extends ar{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Su=class extends aa{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Po=class extends ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},or=class extends Co{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends aa{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var du=new WeakMap,Lo=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ki.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{du.has(a)===!0?(s&&s(du.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),du.set(l,c),ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hr=-90,Gr=1,oa=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Hr,Gr,e,t);s.layers=this.layers,this.add(s);let r=new xn(Hr,Gr,e,t);r.layers=this.layers,this.add(r);let a=new xn(Hr,Gr,e,t);a.layers=this.layers,this.add(a);let o=new xn(Hr,Gr,e,t);o.layers=this.layers,this.add(o);let l=new xn(Hr,Gr,e,t);l.layers=this.layers,this.add(l);let c=new xn(Hr,Gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oc=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){kt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;kt.multiplyQuaternionsFlat(e,a,e,t,e,n),kt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},nf="\\[\\]\\.:\\/",Nx=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",Dx="[^"+nf.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",sf),Fx=/(WCOD+)?/.source.replace("WCOD",Dx),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),kx=new RegExp("^"+Ux+Fx+Ox+Bx+"$"),zx=["material","materials","bones","map"],Tu=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(e){let t=kx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Tu;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Ws,endingEnd:Ws};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=jp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case em:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case jc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Qp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Jc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=qs,s.endingEnd=qs):(e?s.endingStart=this.zeroSlopeAtStart?qs:Ws:s.endingStart=Ja,t?s.endingEnd=this.zeroSlopeAtEnd?qs:Ws:s.endingEnd=Ja)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Hx=new Float32Array(1),No=class extends Li{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new lc(Bt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Eo(new Float32Array(2),new Float32Array(2),1,Hx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?rr.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=jc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new cc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?rr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var hf=class hf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};hf.prototype.isMatrix2=!0;var Eu=hf;function rf(i,e,t,n){let s=Gx(n);switch(t){case Gu:return i*e;case xc:return i*e/s.components*s.byteLength;case _c:return i*e/s.components*s.byteLength;case Xi:return i*e*2/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case Vu:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case vc:return i*e*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Tc:return Math.max(i,16)*Math.max(e,8)/4;case Mc:case bc:return Math.max(i,8)*Math.max(e,8)/2;case Ec:case wc:case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ac:case zo:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wc:case qc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gx(i){switch(i){case Hn:case Bu:return{byteLength:1,components:1};case fa:case ku:case Di:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Ni:case pc:case pi:return{byteLength:4,components:1};case zu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xx(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jx=`#ifdef USE_AOMAP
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
#endif`,jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,e_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s_=`#ifdef USE_IRIDESCENCE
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
#endif`,r_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p_=`#define PI 3.141592653589793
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
} // validated`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,__=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v_="gl_FragColor = linearToOutputTexel( gl_FragColor );",M_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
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
#endif`,G_=`uniform sampler2D dfgLUT;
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
}`,V_=`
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ey=`#if defined( USE_POINTS_UV )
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
#endif`,ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dy=`#ifdef USE_NORMALMAP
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
#endif`,py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,my=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cy=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,By=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wy=`uniform sampler2D t2D;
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform float backgroundBlurriness;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`#include <common>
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
}`,Jy=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Wx,alphahash_pars_fragment:qx,alphamap_fragment:Yx,alphamap_pars_fragment:Kx,alphatest_fragment:Zx,alphatest_pars_fragment:$x,aomap_fragment:Jx,aomap_pars_fragment:jx,batching_pars_vertex:Qx,batching_vertex:e_,begin_vertex:t_,beginnormal_vertex:n_,bsdfs:i_,iridescence_fragment:s_,bumpmap_pars_fragment:r_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:o_,clipping_planes_pars_vertex:l_,clipping_planes_vertex:c_,color_fragment:h_,color_pars_fragment:u_,color_pars_vertex:f_,color_vertex:d_,common:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:x_,emissivemap_fragment:__,emissivemap_pars_fragment:y_,colorspace_fragment:v_,colorspace_pars_fragment:M_,envmap_fragment:S_,envmap_common_pars_fragment:b_,envmap_pars_fragment:T_,envmap_pars_vertex:E_,envmap_physical_pars_fragment:F_,envmap_vertex:w_,fog_vertex:A_,fog_pars_vertex:R_,fog_fragment:C_,fog_pars_fragment:I_,gradientmap_pars_fragment:P_,lightmap_pars_fragment:L_,lights_lambert_fragment:N_,lights_lambert_pars_fragment:D_,lights_pars_begin:U_,lights_toon_fragment:O_,lights_toon_pars_fragment:B_,lights_phong_fragment:k_,lights_phong_pars_fragment:z_,lights_physical_fragment:H_,lights_physical_pars_fragment:G_,lights_fragment_begin:V_,lights_fragment_maps:X_,lights_fragment_end:W_,lightprobes_pars_fragment:q_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:Z_,logdepthbuf_vertex:$_,map_fragment:J_,map_pars_fragment:j_,map_particle_fragment:Q_,map_particle_pars_fragment:ey,metalnessmap_fragment:ty,metalnessmap_pars_fragment:ny,morphinstance_vertex:iy,morphcolor_vertex:sy,morphnormal_vertex:ry,morphtarget_pars_vertex:ay,morphtarget_vertex:oy,normal_fragment_begin:ly,normal_fragment_maps:cy,normal_pars_fragment:hy,normal_pars_vertex:uy,normal_vertex:fy,normalmap_pars_fragment:dy,clearcoat_normal_fragment_begin:py,clearcoat_normal_fragment_maps:my,clearcoat_pars_fragment:gy,iridescence_pars_fragment:xy,opaque_fragment:_y,packing:yy,premultiplied_alpha_fragment:vy,project_vertex:My,dithering_fragment:Sy,dithering_pars_fragment:by,roughnessmap_fragment:Ty,roughnessmap_pars_fragment:Ey,shadowmap_pars_fragment:wy,shadowmap_pars_vertex:Ay,shadowmap_vertex:Ry,shadowmask_pars_fragment:Cy,skinbase_vertex:Iy,skinning_pars_vertex:Py,skinning_vertex:Ly,skinnormal_vertex:Ny,specularmap_fragment:Dy,specularmap_pars_fragment:Uy,tonemapping_fragment:Fy,tonemapping_pars_fragment:Oy,transmission_fragment:By,transmission_pars_fragment:ky,uv_pars_fragment:zy,uv_pars_vertex:Hy,uv_vertex:Gy,worldpos_vertex:Vy,background_vert:Xy,background_frag:Wy,backgroundCube_vert:qy,backgroundCube_frag:Yy,cube_vert:Ky,cube_frag:Zy,depth_vert:$y,depth_frag:Jy,distance_vert:jy,distance_frag:Qy,equirect_vert:ev,equirect_frag:tv,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:av,meshlambert_frag:ov,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:fv,meshphong_frag:dv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:_v,points_frag:yv,shadow_vert:vv,shadow_frag:Mv,sprite_vert:Sv,sprite_frag:bv},Ee={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},qi={basic:{uniforms:Gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Gn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Gn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new oe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Gn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Gn([Ee.points,Ee.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Gn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Gn([Ee.common,Ee.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Gn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Gn([Ee.sprite,Ee.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Gn([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Gn([Ee.lights,Ee.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};qi.physical={uniforms:Gn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var th={r:0,b:0,g:0},Tv=new Be,Xm=new nt;Xm.set(-1,0,0,0,1,0,0,0,1);function Ev(i,e,t,n,s,r){let a=new oe(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function p(v){let S=!1,M=d(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,S){let M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new je(new ze(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:mr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,_,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xm),c.material.toneMapped=dt.getTransfer(M.colorSpace)!==Dt,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new je(new zn(2,2),new bi({name:"BackgroundMaterial",uniforms:mr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=dt.getTransfer(M.colorSpace)!==Dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(th,tf(i)),t.buffers.color.setClear(th.r,th.g,th.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,C,U,I,O){let w=!1,F=u(N,I,U,C);r!==F&&(r=F,c(r.object)),w=d(N,I,U,O),w&&p(N,I,U,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(w||a)&&(a=!1,M(N,C,U,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,C,U,I){let O=I.wireframe===!0,w=n[C.id];w===void 0&&(w={},n[C.id]=w);let F=N.isInstancedMesh===!0?N.id:0,K=w[F];K===void 0&&(K={},w[F]=K);let G=K[U.id];G===void 0&&(G={},K[U.id]=G);let q=G[O];return q===void 0&&(q=f(l()),G[O]=q),q}function f(N){let C=[],U=[],I=[];for(let O=0;O<t;O++)C[O]=0,U[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:I,object:N,attributes:{},index:null}}function d(N,C,U,I){let O=r.attributes,w=C.attributes,F=0,K=U.getAttributes();for(let G in K)if(K[G].location>=0){let Q=O[G],re=w[G];if(re===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(re=N.instanceColor)),Q===void 0||Q.attribute!==re||re&&Q.data!==re.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function p(N,C,U,I){let O={},w=C.attributes,F=0,K=U.getAttributes();for(let G in K)if(K[G].location>=0){let Q=w[G];Q===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor));let re={};re.attribute=Q,Q&&Q.data&&(re.data=Q.data),O[G]=re,F++}r.attributes=O,r.attributesNum=F,r.index=I}function x(){let N=r.newAttributes;for(let C=0,U=N.length;C<U;C++)N[C]=0}function m(N){g(N,0)}function g(N,C){let U=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;U[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),O[N]!==C&&(i.vertexAttribDivisor(N,C),O[N]=C)}function v(){let N=r.newAttributes,C=r.enabledAttributes;for(let U=0,I=C.length;U<I;U++)C[U]!==N[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function S(N,C,U,I,O,w,F){F===!0?i.vertexAttribIPointer(N,C,U,O,w):i.vertexAttribPointer(N,C,U,I,O,w)}function M(N,C,U,I){x();let O=I.attributes,w=U.getAttributes(),F=C.defaultAttributeValues;for(let K in w){let G=w[K];if(G.location>=0){let q=O[K];if(q===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let Q=q.normalized,re=q.itemSize,Ce=e.get(q);if(Ce===void 0)continue;let Z=Ce.buffer,pe=Ce.type,Re=Ce.bytesPerElement,Ge=pe===i.INT||pe===i.UNSIGNED_INT||q.gpuType===pc;if(q.isInterleavedBufferAttribute){let be=q.data,Xe=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Wt=q.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ke=0;Ke<G.locationSize;Ke++)g(G.location+Ke,be.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ke=0;Ke<G.locationSize;Ke++)m(G.location+Ke);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ke=0;Ke<G.locationSize;Ke++)S(G.location+Ke,re/G.locationSize,pe,Q,Xe*Re,(Wt+re/G.locationSize*Ke)*Re,Ge)}else{if(q.isInstancedBufferAttribute){for(let be=0;be<G.locationSize;be++)g(G.location+be,q.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let be=0;be<G.locationSize;be++)m(G.location+be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let be=0;be<G.locationSize;be++)S(G.location+be,re/G.locationSize,pe,Q,re*Re,re/G.locationSize*be*Re,Ge)}}else if(F!==void 0){let Q=F[K];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}v()}function T(){P();for(let N in n){let C=n[N];for(let U in C){let I=C[U];for(let O in I){let w=I[O];for(let F in w)h(w[F].object),delete w[F];delete I[O]}}delete n[N]}}function _(N){if(n[N.id]===void 0)return;let C=n[N.id];for(let U in C){let I=C[U];for(let O in I){let w=I[O];for(let F in w)h(w[F].object),delete w[F];delete I[O]}}delete n[N.id]}function y(N){for(let C in n){let U=n[C];for(let I in U){let O=U[I];if(O[N.id]===void 0)continue;let w=O[N.id];for(let F in w)h(w[F].object),delete w[F];delete O[N.id]}}}function b(N){for(let C in n){let U=n[C],I=N.isInstancedMesh===!0?N.id:0,O=U[I];if(O!==void 0){for(let w in O){let F=O[w];for(let K in F)h(F[K].object),delete F[K];delete O[w]}delete U[I],Object.keys(U).length===0&&delete n[C]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Av(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Jn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Hn&&y!==pi&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:_}}function Cv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pi,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,M=g.clippingState||null;l.value=M,M=h(p,f,S,d);for(let T=0;T!==S;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=d;S!==x;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Wo=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:hr});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=Qt),new oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Sm=256,Iv=3,Pv=20,Wm=256,qm=16,Lv=3,Nv=new D,Dv=new oe,ga=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oa(1,10,null),this._boxMesh=new je(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Nv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Dv));let m=new oa(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sm,Ju(e))}_fromTexture(e,t){e.mapping===fr||e.mapping===ha?this._setSize(e.image.length===0?Sm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bm(e,!1,!1),n=Math.log2(e)-Iv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fr||e.mapping===ha?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Uv(),this._integrationMaterial=Fv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Lv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Wm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ov());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function bm(i,e,t){return new Wo(i,{minFilter:$n,generateMipmaps:e,type:Di,colorSpace:Yn,depthBuffer:t})}function qo(i,e,t){return new bi({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:In,blending:hr,depthTest:!1,depthWrite:!1})}function Uv(){return qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wm}u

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
	`)}function Fv(){return qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qm}},`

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
	`)}function Ov(){return qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pv}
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
	`)}function Tm(){return qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Em(){return qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===uc||d===fc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Wo(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===uc||d===fc,x=d===fr||d===ha;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ga(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new ga(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===uc?f.mapping=fr:d===fc&&(f.mapping=ha),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function kv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function zv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?io:no,M=new S(Math.ceil(v/3)*6,1),T=M.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,P=0;b<v;b+=3){let R=y[b+0],N=y[b+1],C=y[b+2];T[P++]=R,T[P++]=N,T[P++]=N,T[P++]=C,T[P++]=C,T[P++]=R}}else{g=m.version;for(let y=0,b=0;y<v;y+=3){let P=y+0,R=y+1,N=y+2;T[b++]=P,T[b++]=R,T[b++]=R,T[b++]=N,T[b++]=N,T[b++]=P}}M.version=g;let _=r.get(p);_&&e.remove(_),r.set(p,M)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Hv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vv(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*T*4*u),y=new js(_,M,T,u);y.type=pi,y.needsUpdate=!0;let b=S*4;for(let R=0;R<u;R++){let N=m[R],C=g[R],U=v[R],I=M*T*4*R;for(let O=0;O<N.count;O++){let w=O*b;d===!0&&(s.fromBufferAttribute(N,O),_[I+w+0]=s.x,_[I+w+1]=s.y,_[I+w+2]=s.z,_[I+w+3]=0),p===!0&&(s.fromBufferAttribute(C,O),_[I+w+4]=s.x,_[I+w+5]=s.y,_[I+w+6]=s.z,_[I+w+7]=0),x===!0&&(s.fromBufferAttribute(U,O),_[I+w+8]=s.x,_[I+w+9]=s.y,_[I+w+10]=s.z,_[I+w+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new ae(M,T)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Xv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Wv={[Pu]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Uo]:"ACES_FILMIC_TONE_MAPPING",[Uu]:"AGX_TONE_MAPPING",[Fu]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function qv(i,e,t,n,s,r){let a=new fi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new wt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let u=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new je(h,u),d=new or(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,S=[],M=!1;this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let y=0;y<S.length;y++){let b=S[y];b.setSize&&b.setSize(T,_)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,y=a.height;S.length>0&&o===null&&(o=new fi(_,y,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new fi(_,y,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new us(_,y),r===!0&&(c.format=xs,c.type=pr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<S.length;P++){let R=S[P];R.setSize&&R.setSize(_,y),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,_){if(m||T.toneMapping===Vi&&S.length===0)return!1;if(v=_,_!==null){let y=_.width,b=_.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Vi,!0},this.hasRenderPass=function(){return M},this.end=function(T,_){T.toneMapping=g,m=!0;let y=a,b=o;for(let P=0;P<S.length;P++){let R=S[P];R.enabled!==!1&&(R.render(T,b,y,_),R.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},dt.getTransfer(p)===Dt&&(u.defines.SRGB_TRANSFER="");let P=Wv[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(v),T.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ym=new _n,Km=new us(1,1),Zm=new co(1),$m=new js,Jm=new Vl,jm=new lo,wm=[],Am=[],Rm=new Float32Array(16),Cm=new Float32Array(9),Im=new Float32Array(4);function xa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wm[s];if(r===void 0&&(r=new Float32Array(s),wm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sh(i,e){let t=Am[e];t===void 0&&(t=new Int32Array(e),Am[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function Jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;Im.set(n),i.uniformMatrix2fv(this.addr,!1,Im),Mn(t,n)}}function jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;Cm.set(n),i.uniformMatrix3fv(this.addr,!1,Cm),Mn(t,n)}}function Qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;Rm.set(n),i.uniformMatrix4fv(this.addr,!1,Rm),Mn(t,n)}}function eM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function sM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function rh(i){return i.version===0&&(i.compareFunction=Yu,i.needsUpdate=!0),i}function lM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rh(Km):r=Ym,t.setTexture2D(e||r,s)}function cM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jm,s)}function hM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rh(Zm):r=jm,t.setTextureCube(e||r,s)}function uM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$m,s)}function fM(i){switch(i){case 5126:return Yv;case 35664:return Kv;case 35665:return Zv;case 35666:return $v;case 35674:return Jv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return aM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}function dM(i,e){i.uniform1fv(this.addr,e)}function pM(i,e){let t=xa(e,this.size,2);i.uniform2fv(this.addr,t)}function mM(i,e){let t=xa(e,this.size,3);i.uniform3fv(this.addr,t)}function gM(i,e){let t=xa(e,this.size,4);i.uniform4fv(this.addr,t)}function xM(i,e){let t=xa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _M(i,e){let t=xa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yM(i,e){let t=xa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vM(i,e){i.uniform1iv(this.addr,e)}function MM(i,e){i.uniform2iv(this.addr,e)}function SM(i,e){i.uniform3iv(this.addr,e)}function bM(i,e){i.uniform4iv(this.addr,e)}function TM(i,e){i.uniform1uiv(this.addr,e)}function EM(i,e){i.uniform2uiv(this.addr,e)}function wM(i,e){i.uniform3uiv(this.addr,e)}function AM(i,e){i.uniform4uiv(this.addr,e)}function RM(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rh(Km):a=Ym;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function CM(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jm,r[a])}function IM(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rh(Zm):a=jm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function PM(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$m,r[a])}function LM(i){switch(i){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return xM;case 35675:return _M;case 35676:return yM;case 5124:case 35670:return vM;case 35667:case 35671:return MM;case 35668:case 35672:return SM;case 35669:case 35673:return bM;case 5125:return TM;case 36294:return EM;case 36295:return wM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return PM}}var df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fM(t.type)}},pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LM(t.type)}},mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uf=/(\w+)(\])?(\[|\.)?/g;function Pm(i,e){i.seq.push(e),i.map[e.id]=e}function NM(i,e,t){let n=i.name,s=n.length;for(uf.lastIndex=0;;){let r=uf.exec(n),a=uf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pm(t,c===void 0?new df(o,i,e):new pf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new mf(o),Pm(t,u)),t=u}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);NM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Lm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var DM=37297,UM=0;function FM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nm=new nt;function OM(i){dt._getMatrix(Nm,dt.workingColorSpace,i);let e=`mat3( ${Nm.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ja:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+FM(i.getShaderSource(e),o)}else return r}function BM(i,e){let t=OM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kM={[Pu]:"Linear",[Lu]:"Reinhard",[Nu]:"Cineon",[Uo]:"ACESFilmic",[Uu]:"AgX",[Fu]:"Neutral",[Du]:"Custom"};function zM(i,e){let t=kM[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nh=new D;function HM(){dt.getLuminanceCoefficients(nh);let i=nh.x.toFixed(4),e=nh.y.toFixed(4),t=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function VM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function XM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xo(i){return i!==""}function Um(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var WM=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(i){return i.replace(WM,qM)}function qM(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gf(t)}var YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(i){return i.replace(YM,KM)}function KM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ZM={[cr]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};function $M(i){return ZM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JM={[ha]:"ENVMAP_MODE_REFRACTION"};function jM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":JM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QM={[Do]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function e1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":QM[i.combine]||"ENVMAP_BLENDING_NONE"}function t1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$M(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jM(t),u=e1(t),f=GM(t),d=VM(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(x=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?ut.tonemapping_pars_fragment:"",t.toneMapping!==Vi?zM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,BM("linearToOutputTexel",t.outputColorSpace),HM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),a=gf(a),a=Um(a,t),a=Fm(a,t),o=gf(o),o=Um(o,t),o=Fm(o,t),a=Om(a),o=Om(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,M=Lm(s,s.VERTEX_SHADER,v),T=Lm(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(T)||"",I=N.trim(),O=C.trim(),w=U.trim(),F=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let G=Dm(s,M,"vertex"),q=Dm(s,T,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+G+`
`+q)}else I!==""?Fe("WebGLProgram: Program Info Log:",I):(O===""||w==="")&&(K=!1);K&&(R.diagnostics={runnable:F,programLog:I,vertexShader:{log:O,prefix:x},fragmentShader:{log:w,prefix:m}})}s.deleteShader(M),s.deleteShader(T),y=new ma(s,p),b=XM(s,p)}let y;this.getUniforms=function(){return y===void 0&&_(this),y};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,DM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var n1=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _f(e),t.set(e,n)),n}},_f=class{constructor(e){this.id=n1++,this.code=e,this.usedTimes=0}};function i1(i){return i===Xi||i===zo||i===Ho}function s1(i,e,t,n,s,r){let a=new eo,o=new xf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,P,R,N,C){let U=R.fog,I=N.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,w=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,F=e.get(y.envMap||O,w),K=f[y.type],G=n.precision;y.precision!==null&&(G=n.getMaxPrecision(y.precision),G!==y.precision&&Fe("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=q!==void 0?q.length:0,re=0;I.morphAttributes.position!==void 0&&(re=1),I.morphAttributes.normal!==void 0&&(re=2),I.morphAttributes.color!==void 0&&(re=3);let Ce,Z,pe,Re;if(K){let Te=qi[K];Ce=Te.vertexShader,Z=Te.fragmentShader}else{Ce=y.vertexShader,Z=y.fragmentShader;let Te=o.getVertexShaderStage(y),Ot=o.getFragmentShaderStage(y);o.update(y,Te,Ot),pe=Te.id,Re=Ot.id}let Ge=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Xe=N.isInstancedMesh===!0,Wt=N.isBatchedMesh===!0,Ke=!!y.map,ft=!!y.matcap,xt=!!F,se=xt&&F.isPMREMTexture===!0,me=!!y.aoMap,ue=!!y.lightMap,Ae=!!y.bumpMap&&y.wireframe===!1,Se=!!y.normalMap,ot=!!y.displacementMap,Oe=!!y.emissiveMap,_t=!!y.metalnessMap,vt=!!y.roughnessMap,It=y.anisotropy>0,H=y.clearcoat>0,un=y.diffuseRoughness>0,gt=y.dispersion>0,zt=y.retroreflectivity>0,ye=y.iridescence>0,nn=y.sheen>0,We=y.transmission>0,et=It&&!!y.anisotropyMap,L=H&&!!y.clearcoatMap,E=H&&!!y.clearcoatNormalMap,X=H&&!!y.clearcoatRoughnessMap,le=un&&!!y.diffuseRoughnessMap,ne=ye&&!!y.iridescenceMap,fe=ye&&!!y.iridescenceThicknessMap,ve=nn&&!!y.sheenColorMap,j=nn&&!!y.sheenRoughnessMap,ee=!!y.specularMap,ge=!!y.specularColorMap,B=!!y.specularIntensityMap,te=We&&!!y.transmissionMap,J=We&&!!y.thicknessMap,xe=!!y.gradientMap,he=!!y.alphaMap,de=y.alphaTest>0,ke=!!y.alphaHash,ct=!!y.extensions,ce=Vi;y.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(ce=i.toneMapping);let Ve=se?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,lt={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Ce,fragmentShader:Z,defines:y.defines,customVertexShaderID:pe,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:Wt,batchingColor:Wt&&N._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&N.instanceColor!==null,instancingMorph:Xe&&N.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ke,matcap:ft,envMap:xt,envMapMode:xt&&F.mapping,envMapPMREM:se,envMapMaxLod:se?Ve.length-1:null,envMapSize:se?Ve[0].width:null,aoMap:me,lightMap:ue,bumpMap:Ae,normalMap:Se,displacementMap:ot,emissiveMap:Oe,normalMapObjectSpace:Se&&y.normalMapType===nm,normalMapTangentSpace:Se&&y.normalMapType===pa,packedNormalMap:Se&&y.normalMapType===pa&&i1(y.normalMap.format),metalnessMap:_t,roughnessMap:vt,anisotropy:It,anisotropyMap:et,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:un,diffuseRoughnessMap:le,dispersion:gt,retroreflection:zt,iridescence:ye,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:nn,sheenColorMap:ve,sheenRoughnessMap:j,specularMap:ee,specularColorMap:ge,specularIntensityMap:B,transmission:We,transmissionMap:te,thicknessMap:J,gradientMap:xe,opaque:y.transparent===!1&&y.blending===ca&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:ke,combine:y.combine,mapUv:Ke&&d(y.map.channel),aoMapUv:me&&d(y.aoMap.channel),lightMapUv:ue&&d(y.lightMap.channel),bumpMapUv:Ae&&d(y.bumpMap.channel),normalMapUv:Se&&d(y.normalMap.channel),displacementMapUv:ot&&d(y.displacementMap.channel),emissiveMapUv:Oe&&d(y.emissiveMap.channel),metalnessMapUv:_t&&d(y.metalnessMap.channel),roughnessMapUv:vt&&d(y.roughnessMap.channel),anisotropyMapUv:et&&d(y.anisotropyMap.channel),clearcoatMapUv:L&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(y.sheenRoughnessMap.channel),specularMapUv:ee&&d(y.specularMap.channel),specularColorMapUv:ge&&d(y.specularColorMap.channel),specularIntensityMapUv:B&&d(y.specularIntensityMap.channel),transmissionMapUv:te&&d(y.transmissionMap.channel),thicknessMapUv:J&&d(y.thicknessMap.channel),alphaMapUv:he&&d(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Se||It),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Ke||he),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&Se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ke&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===Dt,decodeVideoTextureEmissive:Oe&&y.emissiveMap.isVideoTexture===!0&&dt.getTransfer(y.emissiveMap.colorSpace)===Dt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ln,flipSided:y.side===In,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ct&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&y.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let b=f[y.type],P;if(b){let R=qi[b];P=ym.clone(R.uniforms)}else P=y.uniforms;return P}function S(y,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new t1(i,b,y,s),c.push(P),h.set(b,P)),P}function M(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function _(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:_}}function r1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function a1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function km(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(f,d,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(f,d,p,x,m,g){let v=o(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||a1),n.length>1&&n.sort(d||km),s.length>1&&s.sort(d||km)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function o1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new zm,i.set(n,[a])):s>=r.length?(a=new zm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function l1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new oe};break;case"SpotLight":t={position:new D,direction:new D,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function c1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var h1=0;function u1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function f1(i){let e=new l1,t=c1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Be,a=new Be;function o(c){let h=0,u=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,S=0,M=0,T=0,_=0,y=0,b=0,P=0,R=0;c.sort(u1);for(let C=0,U=c.length;C<U;C++){let I=c[C],O=I.color,w=I.intensity,F=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xi?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*w,u+=O.g*w,f+=O.b*w;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],w);R++}else if(I.isSunLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=K;let re=q.getViewportCount();for(let Ce=0;Ce<re;Ce++)n.sunShadowMatrix[x+Ce]=q.getMatrix(Ce),n.sunShadowCascade[x+Ce]=q._cascadeData[Ce];x+=re,p++}n.sun[d]=G,d++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=G,m++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(O).multiplyScalar(w),G.distance=F,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[v]=G;let q=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,q.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[v]=q.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=K,y++}v++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(O).multiplyScalar(w),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=G,S++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(w),G.groundColor.copy(I.groundColor).multiplyScalar(w),n.hemi[M]=G,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==S||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==T||N.numPointShadows!==_||N.numSpotShadows!==y||N.numSpotMaps!==b||N.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=S,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=T,N.numPointShadows=_,N.numSpotShadows=y,N.numSpotMaps=b,N.numLightProbes=R,n.version=h1++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Hm(i){let e=new f1(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hm(i),e.set(s,[o])):r>=a.length?(o=new Hm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var p1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m1=`uniform sampler2D shadow_pass;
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
}`,g1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],x1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Gm=new Be,Vo=new D,ff=new D;function _1(i,e,t){let n=new Ls,s=new ae,r=new ae,a=new bt,o=new Ql,l=new ec,c={},h=t.maxTextureSize,u={[Gi]:In,[In]:Gi,[ln]:ln},f=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:p1,fragmentShader:m1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(_,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Ip&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),C=i.state;C.setBlending(hr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=g!==this.type;U&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=_.length;I<O;I++){let w=_[I],F=w.shadow;if(F===void 0){Fe("WebGLShadowMap:",w,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let K=F.getFrameExtents();s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||U===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===la){if(w.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new fi(s.x,s.y,{format:Xi,type:Di,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),F.map.texture.name=w.name+".shadowMap",F.map.depthTexture=new us(s.x,s.y,pi),F.map.depthTexture.name=w.name+".shadowMapDepth",F.map.depthTexture.format=os,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on}else w.isPointLight?(F.map=new Wo(s.x),F.map.depthTexture=new co(s.x,Ni)):(F.map=new fi(s.x,s.y),F.map.depthTexture=new us(s.x,s.y,Ni)),F.map.depthTexture.name=w.name+".shadowMap",F.map.depthTexture.format=os,this.type===cr?(F.map.depthTexture.compareFunction=G?qu:Wu,F.map.depthTexture.minFilter=Qt,F.map.depthTexture.magFilter=Qt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();w.isPointLight!==!0&&F.updateMatrices(w,b);let Q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let re=0;re<q;re++){let Ce=F.getCamera(re);if(w.isPointLight){let Z=F.camera,pe=F.matrix,Re=w.distance||Z.far;Re!==Z.far&&(Z.far=Re,Z.updateProjectionMatrix()),Vo.setFromMatrixPosition(w.matrixWorld),Z.position.copy(Vo),ff.copy(Z.position),ff.add(g1[re]),Z.up.copy(x1[re]),Z.lookAt(ff),Z.updateMatrixWorld(),pe.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Gm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Gm,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,re),i.clear();else{re===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport(re);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),C.viewport(a)}n=F.getFrustum(re),M(y,b,Ce,w,Q,this.type)}F.isPointLightShadow!==!0&&this.type===la&&v(F,b),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,N)};function v(_,y){let b=e.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new fi(s.x,s.y,{format:Xi,type:Di}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(y,null,b,f,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(y,null,b,d,x,null)}function S(_,y,b,P){let R=null,N=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=R.uuid,U=y.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let O=I[U];O===void 0&&(O=R.clone(),I[U]=O,y.addEventListener("dispose",T)),R=O}if(R.visible=y.visible,R.wireframe=y.wireframe,P===la?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=i.properties.get(R);C.light=b}return R}function M(_,y,b,P,R,N){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&N===la)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let I=e.update(_),O=_.material;if(Array.isArray(O)){let w=I.groups;for(let F=0,K=w.length;F<K;F++){let G=w[F],q=O[G.materialIndex];if(q&&q.visible){let Q=S(_,q,P,N);_.onBeforeShadow(i,_,y,b,I,Q,G),i.renderBufferDirect(b,null,I,Q,_,G),_.onAfterShadow(i,_,y,b,I,Q,G)}}}else if(O.visible){let w=S(_,O,P,N);_.onBeforeShadow(i,_,y,b,I,w,null),i.renderBufferDirect(b,null,I,w,_,null),_.onAfterShadow(i,_,y,b,I,w,null)}}let U=_.children;for(let I=0,O=U.length;I<O;I++)M(U[I],y,b,P,R,N)}function T(_){_.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],R=_.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function y1(i,e){function t(){let B=!1,te=new bt,J=null,xe=new bt(0,0,0,0);return{setMask:function(he){J!==he&&!B&&(i.colorMask(he,he,he,he),J=he)},setLocked:function(he){B=he},setClear:function(he,de,ke,ct,ce){ce===!0&&(he*=ct,de*=ct,ke*=ct),te.set(he,de,ke,ct),xe.equals(te)===!1&&(i.clearColor(he,de,ke,ct),xe.copy(te))},reset:function(){B=!1,J=null,xe.set(-1,0,0,0)}}}function n(){let B=!1,te=!1,J=null,xe=null,he=null;return{setReversed:function(de){if(te!==de){let ke=e.get("EXT_clip_control");de?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),te=de;let ct=he;he=null,this.setClear(ct)}},getReversed:function(){return te},setTest:function(de){de?be(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(de){J!==de&&!B&&(i.depthMask(de),J=de)},setFunc:function(de){if(te&&(de=fm[de]),xe!==de){switch(de){case Dl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=de}},setLocked:function(de){B=de},setClear:function(de){he!==de&&(he=de,te&&(de=1-de),i.clearDepth(de))},reset:function(){B=!1,J=null,xe=null,he=null,te=!1}}}function s(){let B=!1,te=null,J=null,xe=null,he=null,de=null,ke=null,ct=null,ce=null;return{setTest:function(Ve){B||(Ve?be(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Ve){te!==Ve&&!B&&(i.stencilMask(Ve),te=Ve)},setFunc:function(Ve,lt,Te){(J!==Ve||xe!==lt||he!==Te)&&(i.stencilFunc(Ve,lt,Te),J=Ve,xe=lt,he=Te)},setOp:function(Ve,lt,Te){(de!==Ve||ke!==lt||ct!==Te)&&(i.stencilOp(Ve,lt,Te),de=Ve,ke=lt,ct=Te)},setLocked:function(Ve){B=Ve},setClear:function(Ve){ce!==Ve&&(i.clearStencil(Ve),ce=Ve)},reset:function(){B=!1,te=null,J=null,xe=null,he=null,de=null,ke=null,ct=null,ce=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,M=null,T=null,_=null,y=null,b=new oe(0,0,0),P=0,R=!1,N=null,C=null,U=null,I=null,O=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,K=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=K>=2);let q=null,Q={},re=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Z=new bt().fromArray(re),pe=new bt().fromArray(Ce);function Re(B,te,J,xe){let he=new Uint8Array(4),de=i.createTexture();i.bindTexture(B,de),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<J;ke++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(te+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return de}let Ge={};Ge[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(Xr),Ae(!1),Se(wu),be(i.CULL_FACE),me(hr);function be(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Xe(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Wt(B,te){return f[B]!==te?(i.bindFramebuffer(B,te),f[B]=te,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=te),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ke(B,te){let J=p,xe=!1;if(B){J=d.get(te),J===void 0&&(J=[],d.set(te,J));let he=B.textures;if(J.length!==he.length||J[0]!==i.COLOR_ATTACHMENT0){for(let de=0,ke=he.length;de<ke;de++)J[de]=i.COLOR_ATTACHMENT0+de;J.length=he.length,xe=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,xe=!0);xe&&i.drawBuffers(J)}function ft(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let xt={[ur]:i.FUNC_ADD,[Lp]:i.FUNC_SUBTRACT,[Np]:i.FUNC_REVERSE_SUBTRACT};xt[Dp]=i.MIN,xt[Up]=i.MAX;let se={[Fp]:i.ZERO,[Op]:i.ONE,[Bp]:i.SRC_COLOR,[Cu]:i.SRC_ALPHA,[Xp]:i.SRC_ALPHA_SATURATE,[Gp]:i.DST_COLOR,[zp]:i.DST_ALPHA,[kp]:i.ONE_MINUS_SRC_COLOR,[Iu]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[Hp]:i.ONE_MINUS_DST_ALPHA,[Wp]:i.CONSTANT_COLOR,[qp]:i.ONE_MINUS_CONSTANT_COLOR,[Yp]:i.CONSTANT_ALPHA,[Kp]:i.ONE_MINUS_CONSTANT_ALPHA};function me(B,te,J,xe,he,de,ke,ct,ce,Ve){if(B===hr){m===!0&&(Xe(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),B!==Pp){if(B!==g||Ve!==R){if((v!==ur||T!==ur)&&(i.blendEquation(i.FUNC_ADD),v=ur,T=ur),Ve)switch(B){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",B);break}else switch(B){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Au:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",B);break}S=null,M=null,_=null,y=null,b.set(0,0,0),P=0,g=B,R=Ve}return}he=he||te,de=de||J,ke=ke||xe,(te!==v||he!==T)&&(i.blendEquationSeparate(xt[te],xt[he]),v=te,T=he),(J!==S||xe!==M||de!==_||ke!==y)&&(i.blendFuncSeparate(se[J],se[xe],se[de],se[ke]),S=J,M=xe,_=de,y=ke),(ct.equals(b)===!1||ce!==P)&&(i.blendColor(ct.r,ct.g,ct.b,ce),b.copy(ct),P=ce),g=B,R=!1}function ue(B,te){B.side===ln?Xe(i.CULL_FACE):be(i.CULL_FACE);let J=B.side===In;te&&(J=!J),Ae(J),B.blending===ca&&B.transparent===!1?me(hr):me(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let xe=B.stencilWrite;o.setTest(xe),xe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Oe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(B){N!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),N=B)}function Se(B){B!==Rp?(be(i.CULL_FACE),B!==C&&(B===wu?i.cullFace(i.BACK):B===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),C=B}function ot(B){B!==U&&(F&&i.lineWidth(B),U=B)}function Oe(B,te,J){B?(be(i.POLYGON_OFFSET_FILL),(I!==te||O!==J)&&(I=te,O=J,a.getReversed()&&(te=-te,J=-J),i.polygonOffset(te,J))):Xe(i.POLYGON_OFFSET_FILL)}function _t(B){B?be(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function vt(B){B===void 0&&(B=i.TEXTURE0+w-1),q!==B&&(i.activeTexture(B),q=B)}function It(B,te,J){J===void 0&&(q===null?J=i.TEXTURE0+w-1:J=q);let xe=Q[J];xe===void 0&&(xe={type:void 0,texture:void 0},Q[J]=xe),(xe.type!==B||xe.texture!==te)&&(q!==J&&(i.activeTexture(J),q=J),i.bindTexture(B,te||Ge[B]),xe.type=B,xe.texture=te)}function H(){let B=Q[q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function un(){try{i.compressedTexImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function zt(){try{i.texSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ye(){try{i.texSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function nn(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function et(){try{i.texStorage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function L(){try{i.texStorage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function E(){try{i.texImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function X(){try{i.texImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function le(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function ne(B,te){u[B]!==te&&(i.pixelStorei(B,te),u[B]=te)}function fe(B){Z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function ve(B){pe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),pe.copy(B))}function j(B,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let xe=J.get(B);xe===void 0&&(xe=i.getUniformBlockIndex(te,B.name),i.uniformBlockBinding(te,xe,xe),J.set(B,xe))}function ee(B,te,J){let he=c.get(te).get(B);l[he]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,J),l[he]=J)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,Q={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,M=null,T=null,_=null,y=null,b=new oe(0,0,0),P=0,R=!1,N=null,C=null,U=null,I=null,O=null,Z.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Xe,bindFramebuffer:Wt,drawBuffers:Ke,useProgram:ft,setBlending:me,setMaterial:ue,setFlipSided:Ae,setCullFace:Se,setLineWidth:ot,setPolygonOffset:Oe,setScissorTest:_t,activeTexture:vt,bindTexture:It,unbindTexture:H,compressedTexImage2D:un,compressedTexImage3D:gt,texImage2D:E,texImage3D:X,pixelStorei:ne,getParameter:le,updateUBOMapping:j,uniformBlockBinding:ee,texStorage2D:et,texStorage3D:L,texSubImage2D:zt,texSubImage3D:ye,compressedTexSubImage2D:nn,compressedTexSubImage3D:We,scissor:fe,viewport:ve,reset:ge}}function v1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return m?new OffscreenCanvas(L,E):Yr("canvas")}function v(L,E,X){let le=1,ne=et(L);if((ne.width>X||ne.height>X)&&(le=X/Math.max(ne.width,ne.height)),le<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let fe=Math.floor(le*ne.width),ve=Math.floor(le*ne.height);f===void 0&&(f=g(fe,ve));let j=E?g(fe,ve):f;return j.width=fe,j.height=ve,j.getContext("2d").drawImage(L,0,0,fe,ve),Fe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+ve+")."),j}else return"data"in L&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function S(L){return L.generateMipmaps}function M(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,E,X,le,ne,fe=!1){if(L!==null){if(i[L]!==void 0)return i[L];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ve;le&&(ve=e.get("EXT_texture_norm16"),ve||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&ve&&(j=ve.R16_EXT),X===i.SHORT&&ve&&(j=ve.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),E===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&ve&&(j=ve.RG16_EXT),X===i.SHORT&&ve&&(j=ve.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&ve&&(j=ve.RGB16_EXT),X===i.SHORT&&ve&&(j=ve.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let ee=fe?ja:dt.getTransfer(ne);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=ee===Dt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ve&&(j=ve.RGBA16_EXT),X===i.SHORT&&ve&&(j=ve.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(L,E){let X;return L?E===null||E===Ni||E===pr?X=i.DEPTH24_STENCIL8:E===pi?X=i.DEPTH32F_STENCIL8:E===fa&&(X=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===pr?X=i.DEPTH_COMPONENT24:E===pi?X=i.DEPTH_COMPONENT32F:E===fa&&(X=i.DEPTH_COMPONENT16),X}function b(L,E){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==Qt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function P(L){let E=new WeakRef(L);n.get(L).__ref=E,p.add(E),x.register(L,E,E)}function R(L){let E=n.get(L).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function N(L){U(L.target)}function C(L){I(L.target)}function U(L){L.removeEventListener("dispose",N),R(L),w(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function I(L){L.removeEventListener("dispose",C),R(L),K(L)}function O(){for(let L of p){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):U(E))}p.clear(),u.clear()}function w(L){let E=n.get(L);if(E.__webglInit===void 0)return;let X=L.source,le=d.get(X);if(le){let ne=le[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&F(L),Object.keys(le).length===0&&d.delete(X)}n.remove(L)}function F(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let X=L.source,le=d.get(X);delete le[E.__cacheKey],a.memory.textures--}function K(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&U(X),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let fe=0;fe<E.__webglFramebuffer[ne].length;fe++)i.deleteFramebuffer(E.__webglFramebuffer[ne][fe]);else i.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ne]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let le=L.textures;for(let ne=0,fe=le.length;ne<fe;ne++){let ve=n.get(le[ne]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(le[ne])}n.remove(L)}let G=0;function q(){G=0}function Q(){return G}function re(L){G=L}function Ce(){let L=G;return L>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function Z(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function pe(L,E){let X=n.get(L);if(L.isVideoTexture&&nn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let le=L.image;if(le===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(X,L,E);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function Re(L,E){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ue(X,L,E);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function Ge(L,E){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ue(X,L,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function be(L,E){let X=n.get(L);if(L.version>0&&X.__version!==L.version){Ae(X,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let Xe={[ni]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},Wt={[on]:i.NEAREST,[dc]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Ke={[sm]:i.NEVER,[Yu]:i.ALWAYS,[rm]:i.LESS,[Wu]:i.LEQUAL,[am]:i.EQUAL,[qu]:i.GEQUAL,[om]:i.GREATER,[lm]:i.NOTEQUAL};function ft(L,E){if(E.type===pi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Qt||E.magFilter===ua||E.magFilter===dr||E.magFilter===$n||E.minFilter===Qt||E.minFilter===ua||E.minFilter===dr||E.minFilter===$n)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Xe[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Xe[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Xe[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Wt[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Wt[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ke[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==dr&&E.minFilter!==$n||E.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function xt(L,E){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",N),P(E));let le=E.source,ne=d.get(le);ne===void 0&&(ne={},d.set(le,ne));let fe=Z(E);if(fe!==L.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[fe].usedTimes++;let ve=ne[L.__cacheKey];ve!==void 0&&(ne[L.__cacheKey].usedTimes--,ve.usedTimes===0&&F(E)),L.__cacheKey=fe,L.__webglTexture=ne[fe].texture}return X}function se(L,E,X){return Math.floor(Math.floor(L/X)/E)}function me(L,E,X,le){let fe=L.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,le,E.data);else{fe.sort((B,te)=>B.start-te.start);let ve=0;for(let B=1;B<fe.length;B++){let te=fe[ve],J=fe[B],xe=te.start+te.count,he=se(J.start,E.width,4),de=se(te.start,E.width,4);J.start<=xe+1&&he===de&&se(J.start+J.count-1,E.width,4)===he?te.count=Math.max(te.count,J.start+J.count-te.start):(++ve,fe[ve]=J)}fe.length=ve+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let B=0,te=fe.length;B<te;B++){let J=fe[B],xe=Math.floor(J.start/4),he=Math.ceil(J.count/4),de=xe%E.width,ke=Math.floor(xe/E.width),ct=he,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,de,ke,ct,ce,X,le,E.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function ue(L,E,X){let le=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=i.TEXTURE_3D);let ne=xt(L,E),fe=E.source;t.bindTexture(le,L.__webglTexture,i.TEXTURE0+X);let ve=n.get(fe);if(fe.version!==ve.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ce=dt.getPrimaries(dt.workingColorSpace),Ve=E.colorSpace===_s?null:dt.getPrimaries(E.colorSpace),lt=E.colorSpace===_s||ce===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=v(E.image,!1,s.maxTextureSize);ee=We(E,ee);let ge=r.convert(E.format,E.colorSpace),B=r.convert(E.type),te=_(E.internalFormat,ge,B,E.normalized,E.colorSpace,E.isVideoTexture);ft(le,E);let J,xe=E.mipmaps,he=E.isVideoTexture!==!0,de=ve.__version===void 0||ne===!0,ke=fe.dataReady,ct=b(E,ee);if(E.isDepthTexture)te=y(E.format===xs,E.type),de&&(he?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ge,B,null));else if(E.isDataTexture)if(xe.length>0){he&&de&&t.texStorage2D(i.TEXTURE_2D,ct,te,xe[0].width,xe[0].height);for(let ce=0,Ve=xe.length;ce<Ve;ce++)J=xe[ce],he?ke&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,ge,B,J.data):t.texImage2D(i.TEXTURE_2D,ce,te,J.width,J.height,0,ge,B,J.data);E.generateMipmaps=!1}else he?(de&&t.texStorage2D(i.TEXTURE_2D,ct,te,ee.width,ee.height),ke&&me(E,ee,ge,B)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ge,B,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,te,xe[0].width,xe[0].height,ee.depth);for(let ce=0,Ve=xe.length;ce<Ve;ce++)if(J=xe[ce],E.format!==Jn)if(ge!==null)if(he){if(ke)if(E.layerUpdates.size>0){let lt=rf(J.width,J.height,E.format,E.type);for(let Te of E.layerUpdates){let Ot=J.data.subarray(Te*lt/J.data.BYTES_PER_ELEMENT,(Te+1)*lt/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Te,J.width,J.height,1,ge,Ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,ee.depth,ge,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,te,J.width,J.height,ee.depth,0,J.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,ee.depth,ge,B,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,te,J.width,J.height,ee.depth,0,ge,B,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&de&&t.texStorage2D(i.TEXTURE_2D,ct,te,xe[0].width,xe[0].height);for(let ce=0,Ve=xe.length;ce<Ve;ce++)J=xe[ce],E.format!==Jn?ge!==null?he?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,te,J.width,J.height,0,J.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?ke&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,ge,B,J.data):t.texImage2D(i.TEXTURE_2D,ce,te,J.width,J.height,0,ge,B,J.data)}else if(E.isDataArrayTexture)if(he){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,te,ee.width,ee.height,ee.depth),ke)if(E.layerUpdates.size>0){let ce=rf(ee.width,ee.height,E.format,E.type);for(let Ve of E.layerUpdates){let lt=ee.data.subarray(Ve*ce/ee.data.BYTES_PER_ELEMENT,(Ve+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,ee.width,ee.height,1,ge,B,lt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,B,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ge,B,ee.data);else if(E.isData3DTexture)he?(de&&t.texStorage3D(i.TEXTURE_3D,ct,te,ee.width,ee.height,ee.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,B,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ge,B,ee.data);else if(E.isFramebufferTexture){if(de)if(he)t.texStorage2D(i.TEXTURE_2D,ct,te,ee.width,ee.height);else{let ce=ee.width,Ve=ee.height;for(let lt=0;lt<ct;lt++)t.texImage2D(i.TEXTURE_2D,lt,te,ce,Ve,0,ge,B,null),ce>>=1,Ve>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ee.parentNode!==ce){ce.appendChild(ee),u.add(E),ce.onpaint=Ve=>{let lt=Ve.changedElements;for(let Te of u)lt.includes(Te.image)&&(Te.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let lt=i.RGBA,Te=i.RGBA,Ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,lt,Te,Ot,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(he&&de){let ce=et(xe[0]);t.texStorage2D(i.TEXTURE_2D,ct,te,ce.width,ce.height)}for(let ce=0,Ve=xe.length;ce<Ve;ce++)J=xe[ce],he?ke&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ge,B,J):t.texImage2D(i.TEXTURE_2D,ce,te,ge,B,J);E.generateMipmaps=!1}else if(he){if(de){let ce=et(ee);t.texStorage2D(i.TEXTURE_2D,ct,te,ce.width,ce.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,B,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,ge,B,ee);S(E)&&E.mipmapsAutoUpdate===!0&&M(le),ve.__version=fe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ae(L,E,X){if(E.image.length!==6)return;let le=xt(L,E),ne=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);let fe=n.get(ne);if(ne.version!==fe.__version||le===!0){t.activeTexture(i.TEXTURE0+X);let ve=dt.getPrimaries(dt.workingColorSpace),j=E.colorSpace===_s?null:dt.getPrimaries(E.colorSpace),ee=E.colorSpace===_s||ve===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ge=E.isCompressedTexture||E.image[0].isCompressedTexture,B=E.image[0]&&E.image[0].isDataTexture,te=[];for(let Te=0;Te<6;Te++)!ge&&!B?te[Te]=v(E.image[Te],!0,s.maxCubemapSize):te[Te]=B?E.image[Te].image:E.image[Te],te[Te]=We(E,te[Te]);let J=te[0],xe=r.convert(E.format,E.colorSpace),he=r.convert(E.type),de=_(E.internalFormat,xe,he,E.normalized,E.colorSpace),ke=E.isVideoTexture!==!0,ct=fe.__version===void 0||le===!0,ce=ne.dataReady,Ve=b(E,J);ft(i.TEXTURE_CUBE_MAP,E);let lt;if(E.isDepthTexture){if(de=y(E.format===xs,E.type),ct)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,J.width,J.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,J.width,J.height,0,xe,he,null)}else if(ge){ke&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,de,J.width,J.height);for(let Te=0;Te<6;Te++){lt=te[Te].mipmaps;for(let Ot=0;Ot<lt.length;Ot++){let Sn=lt[Ot];E.format!==Jn?xe!==null?ke?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ot,0,0,Sn.width,Sn.height,xe,Sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ot,de,Sn.width,Sn.height,0,Sn.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ot,0,0,Sn.width,Sn.height,xe,he,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ot,de,Sn.width,Sn.height,0,xe,he,Sn.data)}}}else{if(lt=E.mipmaps,ke&&ct){lt.length>0&&Ve++;let Te=et(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,de,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(B){ke?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,te[Te].width,te[Te].height,xe,he,te[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,te[Te].width,te[Te].height,0,xe,he,te[Te].data);for(let Ot=0;Ot<lt.length;Ot++){let bs=lt[Ot].image[Te].image;ke?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ot+1,0,0,bs.width,bs.height,xe,he,bs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ot+1,de,bs.width,bs.height,0,xe,he,bs.data)}}else{ke?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,xe,he,te[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,xe,he,te[Te]);for(let Ot=0;Ot<lt.length;Ot++){let Sn=lt[Ot];ke?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ot+1,0,0,xe,he,Sn.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ot+1,de,xe,he,Sn.image[Te])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),fe.__version=ne.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Se(L,E,X,le,ne,fe){let ve=r.convert(X.format,X.colorSpace),j=r.convert(X.type),ee=_(X.internalFormat,ve,j,X.normalized,X.colorSpace),ge=n.get(E),B=n.get(X);if(B.__renderTarget=E,!ge.__hasExternalTextures){let te=Math.max(1,E.width>>fe),J=Math.max(1,E.height>>fe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,ee,te,J,E.depth,0,ve,j,null):t.texImage2D(ne,fe,ee,te,J,0,ve,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ye(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ne,B.__webglTexture,0,zt(E)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ne,B.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(L,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let le=E.depthTexture,ne=le&&le.isDepthTexture?le.type:null,fe=y(E.stencilBuffer,ne),ve=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(E),fe,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(E),fe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,fe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,L)}else{let le=E.textures;for(let ne=0;ne<le.length;ne++){let fe=le[ne],ve=r.convert(fe.format,fe.colorSpace),j=r.convert(fe.type),ee=_(fe.internalFormat,ve,j,fe.normalized,fe.colorSpace);ye(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(E),ee,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(E),ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(L,E,X){let le=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(E.depthTexture);ne.__renderTarget=E;let fe=le?E.depthTexture.image[0]:E.depthTexture.image;(!ne.__webglTexture||fe.width!==E.width||fe.height!==E.height)&&(fe.width=E.width,fe.height=E.height,E.depthTexture.needsUpdate=!0),le?be(E.depthTexture,0):pe(E.depthTexture,0);let ve=ne.__webglTexture,j=zt(E),ee=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ge=E.depthTexture.format===xs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===os)ye(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ve,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ve,0);else if(E.depthTexture.format===xs)ye(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ve,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(L){let E=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let le=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){let ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",ne)};le.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=le}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)Oe(E.__webglFramebuffer[le],L,le);else L.texture.mipmaps.length>0?Oe(E.__webglFramebuffer[0],L,0):Oe(E.__webglFramebuffer,L,0);else if(X){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=i.createRenderbuffer(),ot(E.__webglDepthbuffer[le],L,!1);else{let ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ot(E.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(L,E,X){let le=n.get(L);E!==void 0&&Se(le.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&_t(L)}function It(L){let E=L.texture,X=n.get(L),le=n.get(E);L.addEventListener("dispose",C),P(L);let ne=L.textures,fe=L.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=E.version,a.memory.textures++),fe){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let ee=0;ee<E.mipmaps.length;ee++)X.__webglFramebuffer[j][ee]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ve)for(let j=0,ee=ne.length;j<ee;j++){let ge=n.get(ne[j]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ye(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let ee=ne[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let ge=r.convert(ee.format,ee.colorSpace),B=r.convert(ee.type),te=_(ee.internalFormat,ge,B,ee.normalized,ee.colorSpace,L.isXRRenderTarget===!0),J=zt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,te,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),ft(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Se(X.__webglFramebuffer[j][ee],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else Se(X.__webglFramebuffer[j],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let j=0,ee=ne.length;j<ee;j++){let ge=ne[j],B=n.get(ge),te=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,B.__webglTexture),ft(te,ge),Se(X.__webglFramebuffer,L,ge,i.COLOR_ATTACHMENT0+j,te,0),S(ge)&&M(te)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,le.__webglTexture),ft(j,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Se(X.__webglFramebuffer[ee],L,E,i.COLOR_ATTACHMENT0,j,ee);else Se(X.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,j,0);S(E)?M(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&_t(L)}function H(L){let E=L.textures;for(let X=0,le=E.length;X<le;X++){let ne=E[X];if(S(ne)&&ne.mipmapsAutoUpdate===!0){let fe=T(L),ve=n.get(ne).__webglTexture;t.bindTexture(fe,ve),M(fe),t.unbindTexture()}}}let un=[];function gt(L){if(L.samples>0){if(ye(L)===!1){let E=L.textures,X=L.width,le=L.height,ne=i.COLOR_BUFFER_BIT,fe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(L),j=E.length>1;if(j)for(let ge=0;ge<E.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let B=n.get(E[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,X,le,0,0,X,le,ne,i.NEAREST),l===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&un.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ge=0;ge<E.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let B=n.get(E[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function zt(L){return Math.min(s.maxSamples,L.samples)}function ye(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function nn(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function We(L,E){let X=L.colorSpace,le=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Yn&&X!==_s&&(dt.getTransfer(X)===Dt?(le!==Jn||ne!==Hn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",X)),E}function et(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=re,this.setTexture2D=pe,this.setTexture2DArray=Re,this.setTexture3D=Ge,this.setTextureCube=be,this.rebindTextures=vt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ye,this.dispose=O}function M1(i,e){function t(n,s=_s){let r,a=dt.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===ku)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===pc)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===Jn)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===_c)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===Bo||n===ko)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===bc||n===Tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===wc||n===Ac||n===Rc||n===Cc||n===zo||n===Ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===wc)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rc)return r.COMPRESSED_R11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return r.COMPRESSED_RG11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Lc||n===Nc||n===Dc||n===Uc||n===Fc||n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Gc||n===Vc||n===Xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===qc||n===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===Zc||n===Ho||n===$c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bi({vertexShader:S1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vf=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new yf,g={},v=t.getContextAttributes(),S=null,M=null,T=[],_=[],y=new ae,b=null,P=null,R=new xn;R.viewport=new bt;let N=new xn;N.viewport=new bt;let C=[R,N],U=new oc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=T[Z];return pe===void 0&&(pe=new $r,T[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=T[Z];return pe===void 0&&(pe=new $r,T[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=T[Z];return pe===void 0&&(pe=new $r,T[Z]=pe),pe.getHandSpace()};function w(Z){let pe=_.indexOf(Z.inputSource);if(pe===-1)return;let Re=T[pe];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,c||a),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<T.length;Z++){let pe=_[Z];pe!==null&&(_[Z]=null,T[Z].disconnect(pe))}I=null,O=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,M=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",F),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ge=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?xs:os,Ge=v.stencil?pr:Ni);let Xe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new fi(f.textureWidth,f.textureHeight,{format:Jn,type:Hn,depthTexture:new us(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new fi(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let pe=0;pe<Z.removed.length;pe++){let Re=Z.removed[pe],Ge=_.indexOf(Re);Ge>=0&&(_[Ge]=null,T[Ge].disconnect(Re))}for(let pe=0;pe<Z.added.length;pe++){let Re=Z.added[pe],Ge=_.indexOf(Re);if(Ge===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=_.length){_.push(Re),Ge=Xe;break}else if(_[Xe]===null){_[Xe]=Re,Ge=Xe;break}if(Ge===-1)break}let be=T[Ge];be&&be.connect(Re)}}function G(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pe=Z.near,Re=Z.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),U.near=N.near=R.near=pe,U.far=N.far=R.far=Re,(I!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,O=U.far),U.layers.mask=Z.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Ge=Z.parent,be=U.cameras;G(U,Ge);for(let Xe=0;Xe<be.length;Xe++)G(be[Xe],Ge);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,U,Ge)};function q(Z,pe,Re){Re===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Js*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return g[Z]};let Q=null;function re(Z,pe){if(h=pe.getViewerPose(c||a),p=pe,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ge=!1;Re.length!==U.cameras.length&&(U.cameras.length=0,Ge=!0);for(let Ke=0;Ke<Re.length;Ke++){let ft=Re[Ke],xt=null;if(d!==null)xt=d.getViewport(ft);else{let me=u.getViewSubImage(f,ft);xt=me.viewport,Ke===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let se=C[Ke];se===void 0&&(se=new xn,se.layers.enable(Ke),se.viewport=new bt,C[Ke]=se),se.matrix.fromArray(ft.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ft.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(xt.x,xt.y,xt.width,xt.height),Ke===0&&(U.matrix.copy(se.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ge===!0&&U.cameras.push(se)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ke=u.getDepthInformation(Re[0]);Ke&&Ke.isValid&&Ke.texture&&m.init(Ke,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ke=0;Ke<Re.length;Ke++){let ft=Re[Ke].camera;if(ft){let xt=g[ft];xt||(xt=new ho,g[ft]=xt);let se=u.getCameraImage(ft);xt.sourceTexture=se}}}}for(let Re=0;Re<T.length;Re++){let Ge=_[Re],be=T[Re];Ge!==null&&be!==void 0&&be.update(Ge,pe,c||a)}Q&&Q(Z,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let Ce=new Vm;Ce.setAnimationLoop(re),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},T1=new Be,Qm=new nt;Qm.set(-1,0,0,0,1,0,0,0,1);function E1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,tf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===In&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===In&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(T1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===In&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w1(i,e,t,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(v,T);let _=e.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let S=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,y=M.length;_<y;_++){let b=M[_];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],_,P,T);else h(b,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,T){if(f(v,S,M,T)===!0){let _=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let P=0;P<y.length;P++){let R=y[P],N=x(R,!0);u(R,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,T){let _=v.value,y=S+"_"+M;if(Array.isArray(_)){T[y]===void 0&&(T[y]=[]);let b=T[y],P=!1;for(let R=0;R<_.length;R++)d(_[R],b,R)===!0&&(P=!0);return P}return d(_,T,y)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let T=S[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,T=16;for(let y=0,b=S.length;y<b;y++){let P=Array.isArray(S[y])?S[y]:[S[y]];for(let R=0,N=P.length;R<N;R++){let C=P[R],U=Array.isArray(C.value)?C.value:[C.value],I=Array.isArray(S[y])||Array.isArray(C.value),O=M;for(let F=0,K=U.length;F<K;F++){let G=U[F],q=x(G,I),Q=M%T,re=Q%q.boundary,Ce=Q+re;M+=re,Ce!==0&&T-Ce<q.storage&&(M+=T-Ce),F===0&&(O=M),M+=q.storage}let w=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new w((M-O)/Float32Array.BYTES_PER_ELEMENT),C.__offset=O}}let _=M%T;return _>0&&(M+=T-_),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var A1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function R1(){return Wi===null&&(Wi=new ls(A1,16,16,Xi,Di),Wi.name="DFG_LUT",Wi.minFilter=Qt,Wi.magFilter=Qt,Wi.wrapS=vi,Wi.wrapT=vi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var ih=class{constructor(e={}){let{canvas:t=cm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([vc,yc,_c]),g=new Set([Hn,Ni,fa,pr,mc,gc]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,_=null,y=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,C=null,U=null,I=null,O=null;this._outputColorSpace=qt;let w=0,F=0,K=null,G=-1,q=null,Q=new bt,re=new bt,Ce=null,Z=new oe(0),pe=0,Re=t.width,Ge=t.height,be=1,Xe=null,Wt=null,Ke=new bt(0,0,Re,Ge),ft=new bt(0,0,Re,Ge),xt=!1,se=new Ls,me=new Xl,ue=!1,Ae=!1,Se=new Be,ot=new D,Oe=new bt,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function It(){return K===null?be:1}let H=n;function un(A,z){return t.getContext(A,z)}let gt,zt,ye,nn,We,et,L,E,X,le,ne,fe,ve,j,ee,ge,B,te,J,xe,he,de,ke;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Te,!1),H===null){let z="webgl2";if(H=un(z,A),H===null)throw un(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(A){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Qe("WebGLRenderer: "+A.message),A}function ct(){gt=new kv(H),gt.init(),he=new M1(H,gt),zt=new Rv(H,gt,e,he),ye=new y1(H,gt),zt.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),U=H.createFramebuffer(),I=H.createFramebuffer(),O=H.createFramebuffer(),nn=new Gv(H),We=new r1,et=new v1(H,gt,ye,We,zt,he,nn),L=new Bv(R),E=new Xx(H),de=new wv(H,E),X=new zv(H,E,nn,de),le=new Xv(H,X,E,de,nn),te=new Vv(H,zt,et),ee=new Cv(We),ne=new s1(R,L,gt,zt,de,ee),fe=new E1(R,We),ve=new o1,j=new d1(gt),B=new Ev(R,L,ye,le,p,l),ge=new _1(R,le,zt),ke=new w1(H,nn,zt,ye),J=new Av(H,gt,nn),xe=new Hv(H,gt,nn),nn.programs=ne.programs,R.capabilities=zt,R.extensions=gt,R.properties=We,R.renderLists=ve,R.shadowMap=ge,R.state=ye,R.info=nn}x!==Hn&&(P=new qv(x,t.width,t.height,o,s,r));let ce=new vf(R,H);this.xr=ce,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(A){A!==void 0&&(be=A,this.setSize(Re,Ge,!1))},this.getSize=function(A){return A.set(Re,Ge)},this.setSize=function(A,z,Y=!0){if(ce.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,Ge=z,t.width=Math.floor(A*be),t.height=Math.floor(z*be),Y===!0&&(t.style.width=A+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Re*be,Ge*be).floor()},this.setDrawingBufferSize=function(A,z,Y){Re=A,Ge=z,be=Y,t.width=Math.floor(A*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(x===Hn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(Ke)},this.setViewport=function(A,z,Y,V){A.isVector4?Ke.set(A.x,A.y,A.z,A.w):Ke.set(A,z,Y,V),ye.viewport(Q.copy(Ke).multiplyScalar(It()).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,z,Y,V){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,z,Y,V),ye.scissor(re.copy(ft).multiplyScalar(It()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){ye.setScissorTest(xt=A)},this.setOpaqueSort=function(A){Xe=A},this.setTransparentSort=function(A){Wt=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Y=!0){let V=0;if(A){let W=!1;if(K!==null){let Me=K.texture.format;W=m.has(Me)}if(W){let Me=K.texture.type,Ie=g.has(Me),_e=B.getClearColor(),we=B.getClearAlpha(),Ue=_e.r,at=_e.g,Mt=_e.b;Ie?(v[0]=Ue,v[1]=at,v[2]=Mt,v[3]=we,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=Ue,S[1]=at,S[2]=Mt,S[3]=we,H.clearBufferiv(H.COLOR,0,S))}else V|=H.COLOR_BUFFER_BIT}z&&(V|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&H.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),C=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),B.dispose(),ve.dispose(),j.dispose(),et.dispose(),We.dispose(),L.dispose(),le.dispose(),X.dispose(),de.dispose(),ke.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Td),ce.removeEventListener("sessionend",Ed),Bs.stop()};function Ve(A){A.preventDefault(),Qa("WebGLRenderer: Context Lost."),N=!0}function lt(){Qa("WebGLRenderer: Context Restored."),N=!1;let A=nn.autoReset,z=ge.enabled,Y=ge.autoUpdate,V=ge.needsUpdate,W=ge.type;ct(),nn.autoReset=A,ge.enabled=z,ge.autoUpdate=Y,ge.needsUpdate=V,ge.type=W}function Te(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ot(A){let z=A.target;z.removeEventListener("dispose",Ot),Sn(z)}function Sn(A){bs(A),We.remove(A)}function bs(A){let z=We.get(A).programs;z!==void 0&&(z.forEach(function(Y){ne.releaseProgram(Y)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Y,V,W,Me){z===null&&(z=_t);let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=ug(A,z,Y,V,W);ye.setMaterial(V,Ie);let we=Y.index,Ue=1;if(V.wireframe===!0){if(we=X.getWireframeAttribute(Y),we===void 0)return;Ue=2}let at=Y.drawRange,Mt=Y.attributes.position,Ne=at.start*Ue,St=(at.start+at.count)*Ue;Me!==null&&(Ne=Math.max(Ne,Me.start*Ue),St=Math.min(St,(Me.start+Me.count)*Ue)),we!==null?(Ne=Math.max(Ne,0),St=Math.min(St,we.count)):Mt!=null&&(Ne=Math.max(Ne,0),St=Math.min(St,Mt.count));let fn=St-Ne;if(fn<0||fn===1/0)return;de.setup(W,V,_e,Y,we);let Xt,Ht=J;if(we!==null&&(Xt=E.get(we),Ht=xe,Ht.setIndex(Xt)),W.isMesh)V.wireframe===!0?(ye.setLineWidth(V.wireframeLinewidth*It()),Ht.setMode(H.LINES)):Ht.setMode(H.TRIANGLES);else if(W.isLine){let Un=V.linewidth;Un===void 0&&(Un=1),ye.setLineWidth(Un*It()),W.isLineSegments?Ht.setMode(H.LINES):W.isLineLoop?Ht.setMode(H.LINE_LOOP):Ht.setMode(H.LINE_STRIP)}else W.isPoints?Ht.setMode(H.POINTS):W.isSprite&&Ht.setMode(H.TRIANGLES);if(W.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Un=W._multiDrawStarts,De=W._multiDrawCounts,Wn=W._multiDrawCount,Nt=we?E.get(we).bytesPerElement:1,ks=We.get(V).currentProgram.getUniforms();for(let Fn=0;Fn<Wn;Fn++)ks.setValue(H,"_gl_DrawID",Fn),Ht.render(Un[Fn]/Nt,De[Fn])}else if(W.isInstancedMesh)Ht.renderInstances(Ne,fn,W.count);else if(Y.isInstancedBufferGeometry){let Un=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,De=Math.min(Y.instanceCount,Un);Ht.renderInstances(Ne,fn,De)}else Ht.render(Ne,fn)};function bd(A,z,Y,V){C!==null&&A.isNodeMaterial&&C.setObject(V,A),ue===!0&&ee.setState(A,Y,!1),A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=In,A.needsUpdate=!0,Na(A,z,V),A.side=Gi,A.needsUpdate=!0,Na(A,z,V),A.side=ln):Na(A,z,V)}this.compile=function(A,z,Y=null){Y===null&&(Y=A),C!==null&&C.renderStart(A,z,Y),_=j.get(Y),_.init(z),b.push(_),Y.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),A!==Y&&A.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights(),C!==null&&C.updateLights(_.state.lightsArray),Ae=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Ae),ue===!0&&ee.setGlobalState(this.clippingPlanes,z),C!==null&&ge.render(_.state.shadowsArray,Y,z);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Me=W.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let _e=Me[Ie];bd(_e,Y,z,W),V.add(_e)}else bd(Me,Y,z,W),V.add(Me)}),_=b.pop(),C!==null&&C.renderEnd(),V},this.compileAsync=function(A,z,Y=null){let V=this.compile(A,z,Y);return new Promise(W=>{function Me(){if(V.forEach(function(Ie){let we=We.get(Ie).currentProgram;(we===void 0||we.isReady())&&V.delete(Ie)}),V.size===0){W(A);return}setTimeout(Me,10)}gt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Bh=null;function cg(A){Bh&&Bh(A)}function Td(){Bs.stop()}function Ed(){Bs.start()}let Bs=new Vm;Bs.setAnimationLoop(cg),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(A){Bh=A,ce.setAnimationLoop(A),A===null?Bs.stop():Bs.start()},ce.addEventListener("sessionstart",Td),ce.addEventListener("sessionend",Ed),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;C!==null&&C.renderStart(A,z);let Y=ce.enabled===!0&&ce.isPresenting===!0,V=P!==null&&(K===null||Y)&&P.begin(R,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(z),z=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,z,K),_=j.get(A,b.length),_.init(z),_.state.textureUnits=et.getTextureUnits(),b.push(_),Se.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?me.setFromArrayCamera(z):se.setFromProjectionMatrix(Se,Mi,z.reversedDepth),Ae=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Ae),T=ve.get(A,y.length),T.init(),y.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&kh(Ie,z,-1/0,R.sortObjects)}kh(A,z,0,R.sortObjects),T.finish(),C!==null&&C.updateLights(_.state.lightsArray),R.sortObjects===!0&&T.sort(Xe,Wt),vt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,vt&&B.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ee.beginShadows();let W=_.state.shadowsArray;if(ge.render(W,A,z),ue===!0&&ee.endShadows(),(V&&P.hasRenderPass())===!1){let Ie=T.opaque,_e=T.transmissive;if(_.setupLights(),z.isArrayCamera){let we=z.cameras;if(_e.length>0)for(let Ue=0,at=we.length;Ue<at;Ue++){let Mt=we[Ue];Ad(Ie,_e,A,Mt)}vt&&B.render(A);for(let Ue=0,at=we.length;Ue<at;Ue++){let Mt=we[Ue];wd(T,A,Mt,Mt.viewport)}}else _e.length>0&&Ad(Ie,_e,A,z),vt&&B.render(A),wd(T,A,z)}K!==null&&F===0&&(et.updateMultisampleRenderTarget(K),et.updateRenderTargetMipmap(K)),V&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,z),de.resetDefaultState(),G=-1,q=null,b.pop(),b.length>0?(_=b[b.length-1],et.setTextureUnits(_.state.textureUnits),ue===!0&&ee.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,C!==null&&C.renderEnd()};function kh(A,z,Y,V){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let Ie=z.isArrayCamera?me:se;if(!A.frustumCulled||A.intersectsFrustum(Ie)){V&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);let _e=le.update(A),we=A.material;we.visible&&T.push(A,_e,we,Y,Oe.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Ie=z.isArrayCamera?me:se;if(!A.frustumCulled||A.intersectsFrustum(Ie)){let _e=le.update(A),we=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Oe.copy(_e.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(we)){let Ue=_e.groups;for(let at=0,Mt=Ue.length;at<Mt;at++){let Ne=Ue[at],St=we[Ne.materialIndex];St&&St.visible&&T.push(A,_e,St,Y,Oe.z,Ne,z)}}else we.visible&&T.push(A,_e,we,Y,Oe.z,null,z)}}}let Me=A.children;for(let Ie=0,_e=Me.length;Ie<_e;Ie++)kh(Me[Ie],z,Y,V)}function wd(A,z,Y,V){let{opaque:W,transmissive:Me,transparent:Ie}=A;_.setupLightsView(Y),ue===!0&&ee.setGlobalState(R.clippingPlanes,Y),V&&ye.viewport(Q.copy(V)),W.length>0&&el(W,z,Y),Me.length>0&&el(Me,z,Y),Ie.length>0&&el(Ie,z,Y),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Ad(A,z,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0){let Ne=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[V.id]=new fi(1,1,{generateMipmaps:!0,type:Ne?Di:Hn,minFilter:$n,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Me=_.state.transmissionRenderTarget[V.id],Ie=V.viewport||Q;Me.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),we=R.getActiveCubeFace(),Ue=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(Z),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),vt&&B.render(Y);let at=R.toneMapping;R.toneMapping=Vi;let Mt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),_.setupLightsView(V),ue===!0&&ee.setGlobalState(R.clippingPlanes,V),el(A,Y,V),et.updateMultisampleRenderTarget(Me),et.updateRenderTargetMipmap(Me),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let St=0,fn=z.length;St<fn;St++){let Xt=z[St],{object:Ht,geometry:Un,material:De,group:Wn}=Xt;if(De.side===ln&&Ht.layers.test(V.layers)){let Nt=De.side;De.side=In,De.needsUpdate=!0,Rd(Ht,Y,V,Un,De,Wn),De.side=Nt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(et.updateMultisampleRenderTarget(Me),et.updateRenderTargetMipmap(Me))}R.setRenderTarget(_e,we,Ue),R.setClearColor(Z,pe),Mt!==void 0&&(V.viewport=Mt),R.toneMapping=at}function el(A,z,Y){let V=z.isScene===!0?z.overrideMaterial:null;for(let W=0,Me=A.length;W<Me;W++){let Ie=A[W],{object:_e,geometry:we,group:Ue}=Ie,at=Ie.material;at.allowOverride===!0&&V!==null&&(at=V),_e.layers.test(Y.layers)&&Rd(_e,z,Y,we,at,Ue)}}function Rd(A,z,Y,V,W,Me){C!==null&&W.isNodeMaterial&&C.setObject(A,W),A.onBeforeRender(R,z,Y,V,W,Me),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,z,Y,V,A,Me),W.transparent===!0&&W.side===ln&&W.forceSinglePass===!1?(W.side=In,W.needsUpdate=!0,R.renderBufferDirect(Y,z,V,W,A,Me),W.side=Gi,W.needsUpdate=!0,R.renderBufferDirect(Y,z,V,W,A,Me),W.side=ln):R.renderBufferDirect(Y,z,V,W,A,Me),A.onAfterRender(R,z,Y,V,W,Me)}function Cd(A){let z=0;for(let Y of A)Y.texture!==null&&z++;return z}function Na(A,z,Y){z.isScene!==!0&&(z=_t);let V=We.get(A),W=_.state.lights,Me=_.state.shadowsArray,Ie=W.state.version,_e=ne.getParameters(A,W.state,Me,z,Y,_.state.lightProbeGridArray),we=ne.getProgramCacheKey(_e),Ue=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let at=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=L.get(A.envMap||V.environment,at),V.envMapRotation=V.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",Ot),Ue=new Map,V.programs=Ue,V.programVariants=new Map);let Mt=Ue.get(we);if(Mt!==void 0){if(V.currentProgram===Mt&&V.lightsStateVersion===Ie)return Pd(A,_e),Mt}else _e.uniforms=ne.getUniforms(A),C!==null&&A.isNodeMaterial&&C.build(A,Y,_e),A.onBeforeCompile(_e,R),Mt=ne.acquireProgram(_e,we),Ue.set(we,Mt),V.uniforms=_e.uniforms;let Ne=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=ee.uniform),Pd(A,_e),V.needsLights=dg(A),V.lightsStateVersion=Ie,V.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.lightProbe.value=W.state.probe,Ne.sunLights.value=W.state.sun,Ne.sunLightShadows.value=W.state.sunShadow,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.sunShadowMatrix.value=W.state.sunShadowMatrix,Ne.sunShadowCascade.value=W.state.sunShadowCascade,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Cd(_.state.lightProbeGridArray),V.currentProgram=Mt,V.uniformsList=null,Mt}function hg(A,z,Y,V,W){let Me=We.get(A),Ie=Me.currentProgram.id+","+V+","+W,_e=Me.programVariants.get(Ie);return _e===void 0?(_e=Na(A,z,Y),Me.programVariants.set(Ie,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=V,Me.toneMapping=W),_e}function Id(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=ma.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Pd(A,z){let Y=We.get(A);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function ug(A,z,Y,V,W){z.isScene!==!0&&(z=_t),et.resetTextureUnits();let Me=z.fog,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,_e=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:dt.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ue=L.get(V.envMap||Ie,we),at=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Mt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!Y.morphAttributes.position,St=!!Y.morphAttributes.normal,fn=!!Y.morphAttributes.color,Xt=Vi;V.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Xt=R.toneMapping);let Ht=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Un=Ht!==void 0?Ht.length:0,De=We.get(V),Wn=_.state.lights;if(ue===!0&&(Ae===!0||A!==q)){let Jt=A===q&&V.id===G;ee.setState(V,A,Jt)}let Nt=!1,ks=!1;V.version===De.__version?De.needsLights&&De.lightsStateVersion!==Wn.state.version||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==Ue||V.fog===!0&&De.fog!==Me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ee.numPlanes||De.numIntersection!==ee.numIntersection)||De.vertexAlphas!==at||De.vertexTangents!==Mt||De.morphTargets!==Ne||De.morphNormals!==St||De.morphColors!==fn||De.morphTargetsCount!==Un||De.numLightProbeGrids!==Cd(_.state.lightProbeGridArray)?Nt=!0:(De.outputColorSpace!==_e||De.toneMapping!==Xt)&&(ks=!0):(Nt=!0,De.__version=V.version);let Fn=De.currentProgram;(Nt===!0||ks===!0)&&(Fn=ks===!0?hg(V,z,W,_e,Xt):Na(V,z,W),C&&V.isNodeMaterial&&C.onUpdateProgram(V,Fn,De));let tl=!1,Ts=!1,zs=!1,Rt=Fn.getUniforms(),An=De.uniforms;if(ye.useProgram(Fn.program)&&(tl=!0,Ts=!0,zs=!0),V.id!==G&&(G=V.id,Ts=!0),tl||q!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Rt.setValue(H,"projectionMatrix",A.projectionMatrix),Rt.setValue(H,"viewMatrix",A.matrixWorldInverse);let bn=Rt.map.cameraPosition;bn!==void 0&&bn.setValue(H,ot.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&Rt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Rt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Ts=!0,zs=!0)}if(De.needsLights&&(Wn.state.sunShadowMap.length>0&&Rt.setValue(H,"sunShadowMap",Wn.state.sunShadowMap,et),Wn.state.directionalShadowMap.length>0&&Rt.setValue(H,"directionalShadowMap",Wn.state.directionalShadowMap,et),Wn.state.spotShadowMap.length>0&&Rt.setValue(H,"spotShadowMap",Wn.state.spotShadowMap,et),Wn.state.pointShadowMap.length>0&&Rt.setValue(H,"pointShadowMap",Wn.state.pointShadowMap,et)),W.isSkinnedMesh){Rt.setOptional(H,W,"bindMatrix"),Rt.setOptional(H,W,"bindMatrixInverse");let Jt=W.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Rt.setValue(H,"boneTexture",Jt.boneTexture,et))}W.isBatchedMesh&&(Rt.setOptional(H,W,"batchingTexture"),Rt.setValue(H,"batchingTexture",W._matricesTexture,et),Rt.setOptional(H,W,"batchingIdTexture"),Rt.setValue(H,"batchingIdTexture",W._indirectTexture,et),Rt.setOptional(H,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(H,"batchingColorTexture",W._colorsTexture,et));let Ai=Y.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&te.update(W,Y,Fn),(Ts||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,Rt.setValue(H,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(An.envMapIntensity.value=z.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=R1()),Ts){if(Rt.setValue(H,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&fg(An,zs),Me&&V.fog===!0&&fe.refreshFogUniforms(An,Me),fe.refreshMaterialUniforms(An,V,be,Ge,_.state.transmissionRenderTarget[A.id]),De.needsLights&&De.numLightProbeGrids>0){let Jt=M,bn=0;for(let ji of _.state.lightProbeGridArray)ji.texture!==null&&(Jt.textures[bn]=ji.texture,Jt.min[bn]=ji.boundingBox.min,Jt.max[bn]=ji.boundingBox.max,Jt.resolution[bn]=ji.resolution,bn++);for(let ji in Jt)Jt[ji].length=bn;An.probesSH.value=Jt.textures,An.probesMin.value=Jt.min,An.probesMax.value=Jt.max,An.probesResolution.value=Jt.resolution}ma.upload(H,Id(De),An,et)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ma.upload(H,Id(De),An,et),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Rt.setValue(H,"center",W.center),Rt.setValue(H,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(H,"normalMatrix",W.normalMatrix),Rt.setValue(H,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Jt=V.uniformsGroups;for(let bn=0,ji=Jt.length;bn<ji;bn++){let Nd=Jt[bn];ke.update(Nd,Fn),ke.bind(Nd,Fn)}}return Fn}function fg(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function dg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,z,Y){let V=We.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),We.get(A.texture).__webglTexture=z,We.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Y=We.get(A);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Y=0){K=A,w=z,F=Y;let V=null,W=!1,Me=!1;if(A){let _e=We.get(A);if(_e.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(H.FRAMEBUFFER,_e.__webglFramebuffer),Q.copy(A.viewport),re.copy(A.scissor),Ce=A.scissorTest,ye.viewport(Q),ye.scissor(re),ye.setScissorTest(Ce),G=-1;return}else if(_e.__webglFramebuffer===void 0)et.setupRenderTarget(A);else if(_e.__hasExternalTextures)et.rebindTextures(A,We.get(A.texture).__webglTexture,We.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let at=A.depthTexture;if(_e.__boundDepthTexture!==at){if(at!==null&&We.has(at)&&(A.width!==at.image.width||A.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Me=!0);let Ue=We.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ue[z])?V=Ue[z][Y]:V=Ue[z],W=!0):A.samples>0&&et.useMultisampledRTT(A)===!1?V=We.get(A).__webglMultisampledFramebuffer:Array.isArray(Ue)?V=Ue[Y]:V=Ue,Q.copy(A.viewport),re.copy(A.scissor),Ce=A.scissorTest}else Q.copy(Ke).multiplyScalar(be).floor(),re.copy(ft).multiplyScalar(be).floor(),Ce=xt;if(Y!==0&&(V=U),ye.bindFramebuffer(H.FRAMEBUFFER,V)&&ye.drawBuffers(A,V),ye.viewport(Q),ye.scissor(re),ye.setScissorTest(Ce),W){let _e=We.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e.__webglTexture,Y)}else if(Me){let _e=z;for(let we=0;we<A.textures.length;we++){let Ue=We.get(A.textures[we]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+we,Ue.__webglTexture,Y,_e)}}else if(A!==null&&Y!==0){let _e=We.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_e.__webglTexture,Y)}G=-1};function Ld(A){let z=We.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=zt.textureFormatReadable(A.format),z.__typeReadable=zt.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Y,V,W,Me,Ie,_e=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we){ye.bindFramebuffer(H.FRAMEBUFFER,we);try{let Ue=A.textures[_e],at=Ue.format,Mt=Ue.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_e);let Ne=Ld(Ue);if(Ne.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-V&&Y>=0&&Y<=A.height-W&&H.readPixels(z,Y,V,W,he.convert(at),he.convert(Mt),Me)}finally{let Ue=K!==null?We.get(K).__webglFramebuffer:null;ye.bindFramebuffer(H.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,z,Y,V,W,Me,Ie,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we)if(z>=0&&z<=A.width-V&&Y>=0&&Y<=A.height-W){ye.bindFramebuffer(H.FRAMEBUFFER,we);let Ue=A.textures[_e],at=Ue.format,Mt=Ue.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_e);let Ne=Ld(Ue);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,St),H.bufferData(H.PIXEL_PACK_BUFFER,Me.byteLength,H.STREAM_READ),H.readPixels(z,Y,V,W,he.convert(at),he.convert(Mt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let fn=K!==null?We.get(K).__webglFramebuffer:null;ye.bindFramebuffer(H.FRAMEBUFFER,fn);let Xt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await um(H,Xt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,St),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(St),H.deleteSync(Xt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(A.image.width*V),Me=Math.floor(A.image.height*V),Ie=z!==null?z.x:0,_e=z!==null?z.y:0;et.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,Ie,_e,W,Me),ye.unbindTexture()},this.copyTextureToTexture=function(A,z,Y=null,V=null,W=0,Me=0){let Ie,_e,we,Ue,at,Mt,Ne,St,fn,Xt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(Y!==null)Ie=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Ue=Y.min.x,at=Y.min.y,Mt=Y.isBox3?Y.min.z:0;else{let Rt=Math.pow(2,-W);Ie=Math.floor(Xt.width*Rt),_e=Math.floor(Xt.height*Rt),A.isDataArrayTexture?we=Xt.depth:A.isData3DTexture?we=Math.floor(Xt.depth*Rt):we=1,Ue=0,at=0,Mt=0}V!==null?(Ne=V.x,St=V.y,fn=V.z):(Ne=0,St=0,fn=0);let Ht=he.convert(z.format),Un=he.convert(z.type),De;z.isData3DTexture?(et.setTexture3D(z,0),De=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(et.setTexture2DArray(z,0),De=H.TEXTURE_2D_ARRAY):(et.setTexture2D(z,0),De=H.TEXTURE_2D),ye.activeTexture(H.TEXTURE0),ye.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),ye.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ye.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Wn=ye.getParameter(H.UNPACK_ROW_LENGTH),Nt=ye.getParameter(H.UNPACK_IMAGE_HEIGHT),ks=ye.getParameter(H.UNPACK_SKIP_PIXELS),Fn=ye.getParameter(H.UNPACK_SKIP_ROWS),tl=ye.getParameter(H.UNPACK_SKIP_IMAGES);ye.pixelStorei(H.UNPACK_ROW_LENGTH,Xt.width),ye.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Xt.height),ye.pixelStorei(H.UNPACK_SKIP_PIXELS,Ue),ye.pixelStorei(H.UNPACK_SKIP_ROWS,at),ye.pixelStorei(H.UNPACK_SKIP_IMAGES,Mt);let Ts=A.isDataArrayTexture||A.isData3DTexture,zs=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Rt=We.get(A),An=We.get(z),Ai=We.get(Rt.__renderTarget),Jt=We.get(An.__renderTarget);ye.bindFramebuffer(H.READ_FRAMEBUFFER,Ai.__webglFramebuffer),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let bn=0;bn<we;bn++)Ts&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,We.get(A).__webglTexture,W,Mt+bn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,We.get(z).__webglTexture,Me,fn+bn)),H.blitFramebuffer(Ue,at,Ue+Ie,at+_e,Ne,St,Ne+Ie,St+_e,H.DEPTH_BUFFER_BIT,H.NEAREST);ye.bindFramebuffer(H.READ_FRAMEBUFFER,null),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||We.has(A)){let Rt=We.get(A),An=We.get(z);ye.bindFramebuffer(H.READ_FRAMEBUFFER,I),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let Ai=0;Ai<we;Ai++)Ts?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rt.__webglTexture,W,Mt+Ai):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rt.__webglTexture,W),zs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,An.__webglTexture,Me,fn+Ai):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,An.__webglTexture,Me),W!==0?H.blitFramebuffer(Ue,at,Ue+Ie,at+_e,Ne,St,Ne+Ie,St+_e,H.COLOR_BUFFER_BIT,H.NEAREST):zs?H.copyTexSubImage3D(De,Me,Ne,St,fn+Ai,Ue,at,Ie,_e):H.copyTexSubImage2D(De,Me,Ne,St,Ue,at,Ie,_e);ye.bindFramebuffer(H.READ_FRAMEBUFFER,null),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else zs?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(De,Me,Ne,St,fn,Ie,_e,we,Ht,Un,Xt.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(De,Me,Ne,St,fn,Ie,_e,we,Ht,Xt.data):H.texSubImage3D(De,Me,Ne,St,fn,Ie,_e,we,Ht,Un,Xt):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Me,Ne,St,Ie,_e,Ht,Un,Xt.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Me,Ne,St,Xt.width,Xt.height,Ht,Xt.data):H.texSubImage2D(H.TEXTURE_2D,Me,Ne,St,Ie,_e,Ht,Un,Xt);ye.pixelStorei(H.UNPACK_ROW_LENGTH,Wn),ye.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Nt),ye.pixelStorei(H.UNPACK_SKIP_PIXELS,ks),ye.pixelStorei(H.UNPACK_SKIP_ROWS,Fn),ye.pixelStorei(H.UNPACK_SKIP_IMAGES,tl),Me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(De),ye.unbindTexture()},this.initRenderTarget=function(A){We.get(A).__webglFramebuffer===void 0&&et.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?et.setTextureCube(A,0):A.isData3DTexture?et.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?et.setTexture2DArray(A,0):et.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){w=0,F=0,K=null,ye.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function _a(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=e0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=e0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function e0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Et(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Mf(i,e){if(e===Xu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===da||e===Go){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===da)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var t0=new Be,n0=new kt,i0=new yn,s0=new D,r0=new D;function it(i,e,t=0,n=0,s=0,r=0,a=0,o=0,l=1,c=1,h=1){let u=i.index?i.toNonIndexed():i.clone();i0.set(r,a,o),n0.setFromEuler(i0),r0.set(t,n,s),s0.set(l,c,h),t0.compose(r0,n0,s0),u.applyMatrix4(t0);let f=new oe(e),d=u.attributes.position.count,p=new Float32Array(d*3);for(let x=0;x<d;x++)p[x*3]=f.r,p[x*3+1]=f.g,p[x*3+2]=f.b;return u.setAttribute("color",new Et(p,3)),u.attributes.uv||u.setAttribute("uv",new Et(new Float32Array(d*2),2)),u}function li(i){return _a(i,!1)}var mi=new ze(1,1,1),cn=(i,e,t,n=7)=>new Ze(i,e,t,n),ys=(i,e=0)=>new Si(i,e),Sf=(i,e,t=6)=>new ai(i,e,t),a0={tree:()=>li([it(cn(.16,.22,2.6),"#6b4a2e",0,1.3,0),it(ys(1.6,1),"#4f8f3a",0,3.4,0,0,0,0,1,.9,1),it(ys(1.1,1),"#5fa244",.6,4.1,.3),it(ys(1,1),"#467f33",-.7,3.7,-.4)]),palm:()=>{let i=[it(cn(.16,.24,3.2),"#9c7a52",0,1.6,0,0,0,.05),it(cn(.12,.16,3.2),"#a78457",.16,4.7,0,0,0,.12),it(ys(.35,0),"#7a5a33",.36,6.3,0)];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;i.push(it(Sf(.35,3.2,4),e%2?"#3f8f3a":"#4ea545",.36+Math.cos(t)*1.4,6,Math.sin(t)*1.4,Math.sin(t)*1.25,0,-Math.cos(t)*1.25,1,1,.25))}return li(i)},car:()=>li([it(mi,"#ffffff",0,.62,0,0,0,0,1.8,.7,4.3),it(mi,"#ffffff",0,1.18,-.15,0,0,0,1.6,.55,2.2),it(mi,"#26313d",0,1.2,-.15,0,0,0,1.64,.4,2),it(cn(.34,.34,.25,6),"#151515",.85,.34,1.35,0,0,Math.PI/2),it(cn(.34,.34,.25,6),"#151515",-.85,.34,1.35,0,0,Math.PI/2),it(cn(.34,.34,.25,6),"#151515",.85,.34,-1.35,0,0,Math.PI/2),it(cn(.34,.34,.25,6),"#151515",-.85,.34,-1.35,0,0,Math.PI/2)]),lamp:()=>li([it(cn(.07,.1,6,6),"#3b4148",0,3,0),it(mi,"#3b4148",.6,6,0,0,0,0,1.3,.1,.12),it(mi,"#fff4c8",1.15,5.9,0,0,0,0,.45,.14,.3)]),waterTower:()=>{let i=[it(cn(1.6,1.6,3.2,10),"#7a5638",0,4.2,0),it(Sf(1.75,1.3,10),"#4a3a2c",0,6.45,0)];for(let[e,t]of[[1,1],[-1,1],[1,-1],[-1,-1]])i.push(it(cn(.07,.07,2.6,4),"#3a2f28",e*1.1,1.3,t*1.1));return li(i)},sage:()=>li([it(ys(.6,0),"#8a9a6a",0,.35,0,0,0,0,1,.6,1),it(ys(.45,0),"#77885a",.4,.3,.2)]),joshua:()=>{let i=[it(cn(.18,.26,3,5),"#7b6a4f",0,1.5,0)];for(let e=0;e<4;e++){let t=e*1.7,n=Math.cos(t)*.7,s=Math.sin(t)*.7;i.push(it(cn(.11,.14,1.6,5),"#7b6a4f",n*.6,3.2,s*.6,s*.8,0,-n*.8)),i.push(it(ys(.4,0),"#5a7a3e",n*1.2,4,s*1.2,0,0,0,.8,1.3,.8))}return li(i)},rock:()=>li([it(ys(1,0),"#a6876a",0,.4,0,0,0,0,1.3,.7,1),it(ys(.6,0),"#957659",.8,.25,.4)]),cactus:()=>li([it(cn(.25,.3,3,7),"#4c8a4a",0,1.5,0),it(cn(.15,.15,1.1,6),"#4c8a4a",.5,1.7,0,0,0,Math.PI/2),it(cn(.15,.15,1,6),"#4c8a4a",.95,2.2,0)]),bench:()=>li([it(mi,"#7a5a3a",0,.45,0,0,0,0,1.8,.08,.5),it(mi,"#7a5a3a",0,.75,-.23,0,0,0,1.8,.4,.06),it(mi,"#333",.8,.22,0,0,0,0,.08,.45,.45),it(mi,"#333",-.8,.22,0,0,0,0,.08,.45,.45)]),umbrella:()=>li([it(cn(.04,.04,2.3,5),"#ddd",0,1.15,0),it(Sf(1.4,.6,8),"#ffffff",0,2.35,0),it(cn(.5,.5,.05,8),"#eee",0,.75,0),it(cn(.05,.05,.75,5),"#ccc",0,.37,0)]),flood:()=>li([it(cn(.12,.16,9,6),"#555b63",0,4.5,0),it(mi,"#3a3f45",0,9,0,0,0,0,1.6,.6,.4),it(mi,"#fffbe8",0,9,.21,0,0,0,1.4,.45,.02)]),ac:()=>li([it(mi,"#b8bcc0",0,.7,0,0,0,0,2.4,1.4,1.8),it(cn(.6,.6,.1,10),"#555",0,1.42,.2)]),flag:()=>li([it(cn(.04,.05,7,5),"#ccc",0,3.5,0),it(mi,"#ffffff",.62,6.4,0,0,0,0,1.2,.8,.03)])};var C1={tile:{asphalt:5,paving:6,grass:5,plain:7,stone:4.8},bump:{asphalt:.55,paving:.6,grass:.9,plain:.25,stone:.5},tint:{asphalt:.9,paving:.75,grass:1,plain:.55,stone:.7},rough:{asphalt:.62,paving:.72,grass:.95,plain:.8,stone:.85},damp:.82,dampSize:26,dampCover:.52,dampShine:2.6,stoneColors:[],glassMetal:{masonry:.35,glass:.62},glassRough:.14,wallRough:.88,paneTilt:.02,litChance:{masonry:.36,glass:.3},bakePx:1536,aoRadius:3.2,aoGround:.62,aoWall:.5,aoWallHeight:9,poolColor:"#ffb464",poolRadius:8.5,pool:1.5,poolWallHeight:5,lampReach:1.15,env:.55,envAt:[0,14,0],envSize:256,heroEnv:.55,cloud:{cover:.56,soft:.2,scale:.5,drift:[.004,.0016],lit:"#ffb27a",shade:"#5a4a86",alpha:.85,low:.02},water:{deep:"#173c56",shallow:"#2f7480",rough:.09,env:1,ripple:.16,rippleScale:.11,foam:.5,foamWidth:1.6,step:4,reach:260,calm:9,waves:[[250,34,.34,5.2],[285,19,.2,3.9],[215,11,.1,3]],river:.16}},l0=(i,e)=>{let t={...i};for(let n in e)t[n]=e[n]&&typeof e[n]=="object"&&!Array.isArray(e[n])&&i[n]?l0(i[n],e[n]):e[n];return t},pn={asphalt:0,paving:1,grass:2,plain:3,stone:4},ya=Object.keys(pn);function va(i){let e=i;return()=>(e=e*16807%2147483647)/2147483647}function Ma(i,e,t,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0,l=e;o<t&&l<=i/2;o++,l*=2){let c=va(n+o*101+1),h=new Float32Array(l*l);for(let p=0;p<h.length;p++)h[p]=c();let u=new Int32Array(i),f=new Int32Array(i),d=new Float32Array(i);for(let p=0;p<i;p++){let x=p/i*l,m=Math.floor(x),g=x-m;u[p]=m,f[p]=(m+1)%l,d[p]=g*g*(3-2*g)}for(let p=0;p<i;p++){let x=u[p]*l,m=f[p]*l,g=d[p];for(let v=0;v<i;v++){let S=d[v],M=h[x+u[v]]*(1-S)+h[x+f[v]]*S,T=h[m+u[v]]*(1-S)+h[m+f[v]]*S;s[p*i+v]+=r*(M*(1-g)+T*g)}}a+=r,r*=.55}for(let o=0;o<s.length;o++)s[o]/=a;return s}function I1(){let e=ya.length,t=new Uint8Array(512*512*4*e),n=Ma(512,64,3,11),s=Ma(512,8,5,23),r=Ma(512,3,4,37),a=new Float32Array(512*512),o=new Float32Array(512*512),l=new Float32Array(512*512),c=(u,f)=>{let d=u*512*512*4;for(let p=0;p<512;p++)for(let x=0;x<512;x++){let m=p*512+x,g=a[p*512+(x+1&511)]-a[p*512+(x-1&511)],v=a[(p+1&511)*512+x]-a[(p-1&511)*512+x];t[d++]=Math.max(0,Math.min(255,o[m]*255)),t[d++]=Math.max(0,Math.min(255,127.5-g*f*127)),t[d++]=Math.max(0,Math.min(255,127.5-v*f*127)),t[d++]=Math.max(0,Math.min(255,l[m]*255))}};{let u=va(5),f=new Float32Array(512*512);for(let p=0;p<f.length;p++)f[p]=u();let d=new Float32Array(512*512);for(let p=0;p<2;p++){let x=u()*512,m=u()*512,g=u()*6.28;for(let v=0;v<520;v++){g+=(u()-.5)*.5,x+=Math.cos(g),m+=Math.sin(g);let S=(x|0)+512&511,M=(m|0)+512&511;d[M*512+S]=1,d[M*512+(S+1&511)]=1}}for(let p=0;p<a.length;p++){let x=f[p]*.45+n[p]*.55;a[p]=x*.8-d[p]*.3,o[p]=.26+x*.38+(s[p]-.5)*.36-d[p]*.1,l[p]=.55+x*.45}c(pn.asphalt,.8)}{let d=va(9),p=Array.from({length:16},()=>d());for(let x=0;x<512;x++)for(let m=0;m<512;m++){let g=x*512+m,v=Math.floor(m/128),S=Math.floor(x/128),M=Math.min(m%128,127-m%128,x%128,127-x%128),T=Math.min(1,M/2.6);a[g]=T*.9+n[g]*.25,o[g]=(.4+p[S*4+v]*.16+(s[g]-.5)*.26+(n[g]-.5)*.12)*(.5+.5*T),l[g]=.7+n[g]*.3}c(pn.paving,.7)}{let u=va(17);for(let f=0;f<a.length;f++)a[f]=s[f]*.3,o[f]=.2+s[f]*.22,l[f]=1;for(let f=0;f<15e3;f++){let d=u()*512,p=u()*512,x=u()*6.28,m=6+u()*11,g=.25+u()*.5,v=Math.cos(x),S=Math.sin(x);for(let M=0;M<m;M++){let T=((p+S*M|0)+512&511)*512+((d+v*M|0)+512&511),_=M/m;a[T]=.35+_*.6,o[T]=g*(.6+.5*_)+.1}}for(let f=0;f<a.length;f++)o[f]*=.8+r[f]*.4;c(pn.grass,.55)}for(let u=0;u<a.length;u++)a[u]=n[u]*.5+s[u]*.5,o[u]=.5+(s[u]-.5)*.4+(r[u]-.5)*.35+(n[u]-.5)*.1,l[u]=.75+s[u]*.25;c(pn.plain,.6);{let f=85.33333333333333,d=512/4,p=va(29),x=Array.from({length:64},()=>p());for(let m=0;m<512;m++)for(let g=0;g<512;g++){let v=m*512+g,S=Math.min(5,Math.floor(m/f)),M=(g+S%2*d/2)%512,T=Math.floor(M/d),_=Math.min(m-S*f,(S+1)*f-m),y=Math.min(M%d,d-1-M%d,_),b=Math.min(1,y/3);a[v]=b+n[v]*.2,o[v]=(.42+x[S*8+T]*.14+(s[v]-.5)*.24)*(.62+.38*b),l[v]=.8+n[v]*.2}c(pn.stone,.7)}let h=new js(t,512,512,e);return h.format=Jn,h.type=Hn,h.wrapS=h.wrapT=ni,h.minFilter=$n,h.magFilter=Qt,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}function P1(){let e=Ma(256,4,6,3),t=Ma(256,16,4,51),n=Ma(256,6,5,77),s=new Uint8Array(256*256*4),r=o=>Math.max(0,Math.min(255,o*255));for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=o*256+l,h=n[o*256+(l+1&255)]-n[o*256+(l+256-1&255)],u=n[(o+1&255)*256+l]-n[(o+256-1&255)*256+l];s[c*4]=r(e[c]),s[c*4+1]=r(t[c]),s[c*4+2]=r(.5+h*5),s[c*4+3]=r(.5+u*5)}let a=new ls(s,256,256,Jn);return a.wrapS=a.wrapT=ni,a.minFilter=$n,a.magFilter=Qt,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function L1(i){let n=va(i==="glass"?71:31),s=h=>{let u=document.createElement("canvas");u.width=u.height=1024;let f=u.getContext("2d");return{c:u,g:f,tex:()=>{let d=new hs(u);return d.wrapS=d.wrapT=ni,d.anisotropy=4,h&&(d.colorSpace=qt),d}}},r=s(!0),a=s(!1),o=r.g,l=a.g;l.fillStyle="#000",l.fillRect(0,0,1024,1024),o.fillStyle="#f2f0ee",o.fillRect(0,0,1024,1024);let c=(h,u,f,d)=>{let p=l.createLinearGradient(0,u,0,u+d);if(p.addColorStop(0,"rgb(255,255,0)"),p.addColorStop(.55,"rgb(190,255,0)"),p.addColorStop(1,"rgb(105,255,0)"),l.fillStyle=p,l.fillRect(h,u,f,d),l.globalCompositeOperation="multiply",n()<.55){let x=d*(.15+n()*.35);l.fillStyle="rgb(150,255,255)",l.fillRect(h,u,f,x)}for(let x=0;x<2;x++)if(n()<.7){let m=f*(.12+n()*.22),g=d*(.15+n()*.3);l.fillStyle="rgb(95,255,255)",l.fillRect(h+n()*(f-m),u+d-g,m,g)}l.globalCompositeOperation="source-over"};if(i==="glass")for(let h=0;h<16;h++){let u=h%4*256,f=Math.floor(h/4)*256,d=58+n()*16;o.fillStyle="#c9ccd2",o.fillRect(u,f,256,256),o.fillStyle="#8e939c",o.fillRect(u,f+256-36,256,36),o.fillStyle="rgba(0,0,0,.28)",o.fillRect(u,f+256-40,256,5);for(let p=0;p<2;p++){let x=u+7+p*128,m=256/2-13,g=f+8,v=204,S=o.createLinearGradient(x,g,x+m,g+v);S.addColorStop(0,`rgb(${d+26},${d+40},${d+56})`),S.addColorStop(1,`rgb(${d-14},${d},${d+16})`),o.fillStyle=S,o.fillRect(x,g,m,v),c(x,g,m,v)}}else{for(let d=0;d<64;d++)for(let p=-1;p<16;p++){let x=222+n()*32|0;o.fillStyle=`rgb(${x},${x-3},${x-6})`,o.fillRect(p*64+d%2*64/2+1,d*16+1,62,14)}o.globalCompositeOperation="multiply",o.fillStyle="#e4e0dc",o.fillRect(0,0,1024,1024),o.globalCompositeOperation="source-over";for(let d=0;d<16;d++){let p=d%4*256,x=Math.floor(d/4)*256,m=p+64,g=x+54,v=128,S=154,M=40+n()*20;o.fillStyle="#fbf8f2",o.fillRect(m-14,g-22,v+28,20),o.fillStyle="rgba(0,0,0,.30)",o.fillRect(m-10,g-3,v+20,6),o.fillStyle="#d5d0c8",o.fillRect(m-6,g,v+12,S);let T=o.createLinearGradient(m,g,m+v,g+S);T.addColorStop(0,`rgb(${M+22},${M+32},${M+48})`),T.addColorStop(1,`rgb(${M-12},${M-4},${M+10})`),o.fillStyle=T,o.fillRect(m+3,g+4,v-6,S-8),c(m+3,g+4,v-6,S-8);for(let[y,b,P,R]of[[m+v/2-3,g,6,S],[m,g+S*.46,v,6]])o.fillStyle="#cfcac2",o.fillRect(y,b,P,R),l.fillStyle="#000",l.fillRect(y,b,P,R);o.fillStyle="rgba(0,0,0,.35)",o.fillRect(m+3,g+4,v-6,9),o.fillStyle="#fffcf6",o.fillRect(m-16,g+S,v+32,13),o.fillStyle="rgba(0,0,0,.32)",o.fillRect(m-14,g+S+13,v+28,8);let _=o.createLinearGradient(0,g+S+20,0,x+256+10);_.addColorStop(0,"rgba(0,0,0,.12)"),_.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=_,o.fillRect(m-8,g+S+20,v+16,30)}}return o.fillStyle="#ffffff",o.fillRect(0,1e3,24,24),l.fillStyle="#000",l.fillRect(0,1e3,24,24),{map:r.tex(),data:a.tex()}}var N1=`varying vec3 vWP; varying vec3 vWN;
`,D1=`
 vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = mat3(modelMatrix) * objectNormal;
`,U1=`
varying vec3 vWP; varying vec3 vWN;
uniform sampler2D uBake; uniform vec4 uBakeRect; uniform vec3 uPoolCol; uniform vec4 uAO; uniform float uPoolWall;
uniform highp sampler2DArray uSurf; uniform sampler2D uNoise;
// x: open sky 0..1, y: lamp light
vec2 lookBake(vec2 p){ vec2 u = (p - uBakeRect.xy) * uBakeRect.zw; vec2 b = texture2D(uBake, u).rg; vec2 q = step(vec2(0.0), u) * step(u, vec2(1.0)); return mix(vec2(1.0, 0.0), b, q.x * q.y); }
`,o0="reflectedLight.indirectDiffuse *= lookAO; reflectedLight.directDiffuse *= mix(1.0, lookAO, 0.5); reflectedLight.indirectSpecular *= lookAO;",Ln=(i,e,t,n="after")=>{i.fragmentShader=i.fragmentShader.replace(`#include <${e}>`,n==="replace"?t:`#include <${e}>
${t}`)},ah=class{constructor(e){this.cfg=l0(C1,e);let t=this.cfg,n=s=>ya.map(r=>s[r]);this.sig=JSON.stringify(t),this.surf=I1(),this.noise=P1(),this.owned=[this.surf,this.noise],this.std=[],this.U={uTime:{value:0},uSurf:{value:this.surf},uNoise:{value:this.noise},uBake:{value:null},uBakeRect:{value:new bt(0,0,1,1)},uPoolCol:{value:new oe(t.poolColor).multiplyScalar(t.pool)},uPoolWall:{value:t.poolWallHeight},uAO:{value:new bt(t.aoGround,t.aoWall,t.aoWallHeight,0)},uTile:{value:n(t.tile).map(s=>1/s)},uBump:{value:n(t.bump)},uTint:{value:n(t.tint)},uRough:{value:n(t.rough)},uDamp:{value:new bt(t.damp,1/t.dampSize,.72-t.dampCover*.5,t.dampShine)}}}tick(e){this.U.uTime.value=e}_patch(e,t,n,s={}){return e.onBeforeCompile=r=>{Object.assign(r.uniforms,this.U,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+N1).replace("#include <project_vertex>","#include <project_vertex>"+D1),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+U1),n(r)},e.customProgramCacheKey=()=>"look-"+t+this.sig,e.userData.look=!0,e.isMeshStandardMaterial&&(e.envMapIntensity=this.cfg.env,this.std.push(e)),e}groundMaterial(){let e=new rn({vertexColors:!0,metalness:0,roughness:1});return this._patch(e,"ground",t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aKind; flat varying int vKind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vKind = int(aKind + 0.5);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
flat varying int vKind; uniform float uTile[${ya.length}]; uniform float uBump[${ya.length}]; uniform float uTint[${ya.length}]; uniform float uRough[${ya.length}]; uniform vec4 uDamp;`),Ln(t,"color_fragment",`
        vec4 sf = texture(uSurf, vec3(vWP.xz * uTile[vKind], float(vKind)));
        vec2 nz = texture2D(uNoise, vWP.xz * uDamp.y * 0.25).rg;                       // slow variation hides the repeat
        diffuseColor.rgb *= 1.0 + (sf.r * 2.0 - 1.0) * uTint[vKind] + (nz.r - 0.5) * 0.5;
        vec2 bk = lookBake(vWP.xz); float lookAO = mix(1.0 - uAO.x, 1.0, bk.x);`),Ln(t,"roughnessmap_fragment",`
        float wet = vKind == 0 ? smoothstep(uDamp.z - 0.06, uDamp.z + 0.06, nz.r * 0.8 + nz.g * 0.2) * uDamp.x : 0.0;
        float roughnessFactor = uRough[vKind] * mix(0.8, 1.15, sf.a) * (1.0 - wet);
        diffuseColor.rgb *= 1.0 - wet * 0.45;`,"replace"),Ln(t,"normal_fragment_maps",`
        vec2 bp = (sf.gb * 2.0 - 1.0) * uBump[vKind] * (1.0 - wet * 0.8);
        normal = normalize((viewMatrix * vec4(normalize(vec3(bp.x, 1.0, bp.y)), 0.0)).xyz);`),Ln(t,"emissivemap_fragment","totalEmissiveRadiance += diffuseColor.rgb * uPoolCol * bk.y;"),Ln(t,"aomap_fragment",o0+" reflectedLight.indirectSpecular *= 1.0 + wet * uDamp.w;")})}facadeMaterial(e,t,n){let s=this.cfg,r=L1(e);this.owned.push(r.map,r.data);let a=new rn({vertexColors:!0,map:r.map,metalness:0,roughness:1});return this._patch(a,"facade-"+e,o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
flat varying vec3 vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vSeed = color * 91.7 + normal.xyz * vec3(3.1, 5.3, 7.7);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        flat varying vec3 vSeed; uniform sampler2D uWin; uniform vec3 uWinCol; uniform vec4 uGlass; uniform vec2 uLit;
        float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }`),Ln(o,"color_fragment",`
        vec3 wn = normalize(vWN); float up = step(0.5, abs(wn.y));
        vec4 wd = texture2D(uWin, vMapUv);
        vec2 cell = floor(vMapUv * 4.0), fwc = fwidth(vMapUv * 4.0);
        float far = smoothstep(0.35, 1.1, max(fwc.x, fwc.y));                            // once a window is smaller than a pixel, use the average
        vec2 sd = vec2(vSeed.x + vSeed.z, vSeed.y);
        float r1 = h21(cell + sd), r2 = h21(cell.yx + sd * 1.7 + 11.0);
        float on = mix(step(r1, uLit.x) * mix(0.45, 1.15, r2), uLit.x * 0.8, far);
        vec2 along = abs(wn.x) > abs(wn.z) ? vWP.zy : vWP.xy;
        vec4 sf = texture(uSurf, vec3(mix(along * vec2(0.07, 0.035), vWP.xz * 0.21, up), up > 0.5 ? 0.0 : 3.0));   // stains on walls, wear on roofs
        diffuseColor.rgb *= 1.0 + (sf.r * 2.0 - 1.0) * mix(0.35, 0.8, up) * (1.0 - wd.g);
        vec2 bk = lookBake(vWP.xz + wn.xz * 2.2);
        float lift = smoothstep(0.0, uAO.z, vWP.y);
        float lookAO = up > 0.5 ? 1.0 : mix(1.0 - uAO.y, 1.0, max(lift, bk.x * 0.5 + 0.5 * lift));`),Ln(o,"roughnessmap_fragment","float roughnessFactor = mix(uGlass.z, uGlass.y, wd.g);","replace"),Ln(o,"metalnessmap_fragment","float metalnessFactor = uGlass.x * wd.g;","replace"),Ln(o,"normal_fragment_maps",`
        vec3 tilt = (vec3(r1, r2, h21(cell * 1.3 + sd)) - 0.5) * uGlass.w * wd.g * (1.0 - far);
        normal = normalize(normal + (viewMatrix * vec4(tilt, 0.0)).xyz);`),Ln(o,"emissivemap_fragment",`
        totalEmissiveRadiance += uWinCol * mix(vec3(1.0, 0.86, 0.7), vec3(0.92, 1.0, 1.12), r2 * r2) * wd.r * on;
        totalEmissiveRadiance += diffuseColor.rgb * uPoolCol * bk.y * (1.0 - smoothstep(0.0, uPoolWall, vWP.y)) * (1.0 - up);`),Ln(o,"aomap_fragment",o0)},{uWin:{value:r.data},uWinCol:{value:new oe(t||"#ffffff").multiplyScalar(n)},uGlass:{value:new bt(s.glassMetal[e],s.glassRough,s.wallRough,s.paneTilt*2)},uLit:{value:new ae(n?s.litChance[e]:0,0)}})}dress(e,t=!1){if(e.userData.look)return e;let n=t?"stone":"plain",s=this.cfg;return this._patch(e,"plain-"+n,r=>{Ln(r,"color_fragment",`
        vec3 wn = normalize(vWN), an = abs(wn);
        vec2 pq = an.y > 0.6 ? vWP.xz : an.x > an.z ? vWP.zy : vWP.xy;
        vec4 sf = texture(uSurf, vec3(pq * ${(1/s.tile[n]).toFixed(4)}, ${pn[n]}.0));
        diffuseColor.rgb *= 1.0 + (sf.r * 2.0 - 1.0) * ${s.tint[n].toFixed(3)};
        vec2 bk = lookBake(vWP.xz + wn.xz * 1.5); float lift = smoothstep(0.0, uAO.z, vWP.y);
        float lookAO = mix(1.0 - uAO.y * 0.8, 1.0, max(lift, bk.x * 0.6));`),Ln(r,"emissivemap_fragment","totalEmissiveRadiance += diffuseColor.rgb * uPoolCol * bk.y * (1.0 - smoothstep(0.0, uPoolWall, vWP.y));"),Ln(r,"aomap_fragment","reflectedLight.indirectDiffuse *= lookAO;")})}isStone(e){let t=e.getHexString();return this.cfg.stoneColors.some(n=>new oe(n).getHexString()===t)}bake(e){let t=this.cfg,[n,s,r,a]=e.bounds,o=20,l=r-n+o*2,c=a-s+o*2,h=t.bakePx/Math.max(l,c),u=Math.ceil(l*h),f=Math.ceil(c*h),d=n-o,p=s-o,x=new Float32Array(u*f),m=new Float32Array(u*f),g=new Float32Array(u*f);for(let _ of e.boxes){let y=_.y0>1.5;if(_.y1-_.y0<.7||_.y0>14||!y&&_.y1<2||(_.x1-_.x0)*(_.z1-_.z0)<1.5)continue;let b=y?.6:1,P=Math.max(0,Math.round((_.x0-d)*h)),R=Math.min(u,Math.round((_.x1-d)*h)),N=Math.max(0,Math.round((_.z0-p)*h)),C=Math.min(f,Math.round((_.z1-p)*h));for(let U=N;U<C;U++)for(let I=P;I<R;I++){let O=U*u+I;x[O]<b&&(x[O]=b)}}let v=Math.max(1,Math.round(t.aoRadius*h)),S=2*v+1;for(let _=0;_<3;_++){for(let y=0;y<f;y++){let b=0,P=y*u;for(let R=-v;R<=v;R++)b+=x[P+Math.max(0,Math.min(u-1,R))];for(let R=0;R<u;R++)m[P+R]=b/S,b+=x[P+Math.min(u-1,R+v+1)]-x[P+Math.max(0,R-v)]}for(let y=0;y<u;y++){let b=0;for(let P=-v;P<=v;P++)b+=m[Math.max(0,Math.min(f-1,P))*u+y];for(let P=0;P<f;P++)x[P*u+y]=b/S,b+=m[Math.min(f-1,P+v+1)*u+y]-m[Math.max(0,P-v)*u+y]}}for(let _ of e.cfg.night?e.props.lamp||[]:[]){let y=(_.x+Math.cos(_.rot)*t.lampReach-d)*h,b=(_.z-Math.sin(_.rot)*t.lampReach-p)*h,P=t.poolRadius*h;for(let R=Math.max(0,Math.floor(b-P));R<Math.min(f,b+P);R++)for(let N=Math.max(0,Math.floor(y-P));N<Math.min(u,y+P);N++){let C=1-Math.hypot(N+.5-y,R+.5-b)/P;C>0&&(g[R*u+N]=Math.min(1,g[R*u+N]+C*C*(3-2*C)))}}let M=new Uint8Array(u*f*2);for(let _=0;_<x.length;_++)M[_*2]=255*(1-Math.min(1,x[_]*1.7)),M[_*2+1]=255*g[_];let T=new ls(M,u,f,Xi);T.unpackAlignment=1,T.minFilter=T.magFilter=Qt,T.needsUpdate=!0,this.owned.push(T),this.U.uBake.value=T,this.U.uBakeRect.value.set(d,p,h/u,h/f)}waterMaterial(){let e=this.cfg.water,t=new rn({color:"#ffffff",metalness:0,roughness:e.rough}),n=e.waves.map(([s,r,a,o])=>{let l=s*Math.PI/180,c=Math.PI*2/r;return{d:`vec2(${(Math.cos(l)*c).toFixed(5)}, ${(Math.sin(l)*c).toFixed(5)})`,h:(a/2).toFixed(4),w:(c*o).toFixed(4)}});return this._patch(t,"water",s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWater; varying vec3 vWater; varying vec2 vSlope; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vec2 sl = vec2(0.0); float hh = 0.0, ph; vec2 wd2;
          ${n.map(r=>`wd2 = ${r.d}; ph = dot(wd2, position.xz) + uTime * ${r.w}; hh += ${r.h} * (1.0 + sin(ph)); sl += wd2 * ${r.h} * cos(ph);`).join(`
          `)}
          transformed.y += hh * aWater.x; vSlope = sl * aWater.x; vWater = vec3(aWater, hh);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWater; varying vec2 vSlope; uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec4 uRip;`),Ln(s,"color_fragment",`
        vec2 p = vWP.xz * uRip.y; float dist = length(vViewPosition);
        vec2 r1 = texture2D(uNoise, p + uTime * vec2(0.018, 0.011)).ba, r2 = texture2D(uNoise, p.yx * 2.3 - uTime * vec2(0.021, 0.027)).ba, r3 = texture2D(uNoise, p * 0.21 + uTime * vec2(-0.004, 0.006)).ba;
        vec2 rip = ((r1 - 0.5) + (r2 - 0.5) * 0.7) * mix(1.0, 0.35, smoothstep(20.0, 260.0, dist)) + (r3 - 0.5) * 0.9;
        vec2 bk = lookBake(vWP.xz);
        diffuseColor.rgb = mix(uShallow, uDeep, smoothstep(0.0, 26.0, vWater.y));
        diffuseColor.rgb *= 0.85 + 0.35 * vWater.z * vWater.x;
        float fn = texture2D(uNoise, vWP.xz * 0.13 + uTime * 0.01).g, lap = vWater.y - 0.35 - 0.45 * sin(uTime * 0.9 + vWP.x * 0.12 + vWP.z * 0.1) - fn * uRip.w;
        float foam = (1.0 - smoothstep(0.0, 0.5, abs(lap))) * smoothstep(0.38, 0.6, fn) * uRip.z;
        foam += smoothstep(1.02, 1.3, vWater.z * vWater.x * 2.2 + fn * 0.35) * smoothstep(0.5, 0.7, fn) * uRip.z * 0.6;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9), clamp(foam, 0.0, 1.0));`),Ln(s,"roughnessmap_fragment","float roughnessFactor = mix(roughness, 0.8, clamp(foam, 0.0, 1.0)) + 0.1 * smoothstep(60.0, 500.0, dist);","replace"),Ln(s,"normal_fragment_maps","normal = normalize((viewMatrix * vec4(normalize(vec3(-vSlope.x - rip.x * uRip.x, 1.0, -vSlope.y - rip.y * uRip.x)), 0.0)).xyz);")},{uDeep:{value:new oe(e.deep)},uShallow:{value:new oe(e.shallow)},uRip:{value:new bt(e.ripple*4,e.rippleScale,e.foam,e.foamWidth)}}),t.envMapIntensity=e.env,t.userData.ownEnv=!0,t}waterGeometries(e,t,n){let s=this.cfg.water,[r,a,o,l]=t,[c,h,u,f]=e.bounds,d=Math.min(o-r,l-a)>400,p=(_,y,b,P)=>{let R=Math.max(_,b),N=Math.min(y,P),C=[],U=s.step;for(let O=R,w=s.step*4;O>_+1;O-=w,w*=1.9)C.unshift(Math.max(_,O-w)<_+w*.3?_:O-w);let I=Math.max(1,Math.round((N-R)/U));for(let O=0;O<=I;O++)C.push(R+(N-R)*O/I);for(let O=N,w=s.step*4;O<y-1;w*=1.9)O=O+w>y-w*.3?y:O+w,C.push(O);return[...new Set(C)].filter(O=>O>=_&&O<=y).sort((O,w)=>O-w)},x=p(r,o,c-40,d?r+s.reach*.45:u),m=p(a,l,h-40,f+40),g=(_,y)=>e.water.some(b=>b!==t&&_>=b[0]-1&&_<=b[2]+1&&y>=b[1]-1&&y<=b[3]+1),v=(_,y)=>{let b=1e3;g(r-.5,y)||(b=Math.min(b,_-r)),g(o+.5,y)||(b=Math.min(b,o-_)),g(_,a-.5)||(b=Math.min(b,y-a)),g(_,l+.5)||(b=Math.min(b,l-y));for(let P of e.bridges)b=Math.min(b,Math.hypot(Math.max(P[0]-_,0,_-P[2]),Math.max(P[1]-y,0,y-P[3])));return b},S=[],M=new Map;for(let _=0;_<x.length-1;_++)for(let y=0;y<m.length-1;y++){let b=Math.floor((x[_]+x[_+1])/2/n)+","+Math.floor((m[y]+m[y+1])/2/n);(M.get(b)||M.set(b,[]).get(b)).push([_,y])}let T=(_,y,b)=>{let P=1-Math.min(1,Math.max(0,Math.max(_-r-s.reach*.45,h-y,y-f)/(s.reach*.55))),R=Math.min(1,b/s.calm),N=d?P:s.river,C=d?0:Math.max(0,1-Math.abs(o-_)/40);return R*R*(3-2*R)*N*(1-C)*(d&&g(r-.5,y)?Math.min(1,(_-r)/40):1)};for(let _ of M.values()){let y=[],b=[],P=[],R=new Map,N=(I,O)=>{let w=I*1e5+O;if(R.has(w))return R.get(w);let F=x[I],K=m[O],G=v(F,K),q=y.length/3;return y.push(F,.05,K),b.push(T(F,K,G),Math.min(60,G)),R.set(w,q),q};for(let[I,O]of _){let w=N(I,O),F=N(I+1,O),K=N(I+1,O+1),G=N(I,O+1);P.push(w,G,K,w,K,F)}let C=new wt;C.setAttribute("position",new Je(y,3)),C.setAttribute("aWater",new Je(b,2));let U=new Float32Array(y.length);for(let I=1;I<U.length;I+=3)U[I]=1;C.setAttribute("normal",new Et(U,3)),C.setIndex(P),C.computeBoundingSphere(),S.push(C)}return S}capture(e,t,n){let s=this.cfg,r=n.map(o=>o.visible);n.forEach(o=>{o.visible=!1});let a=e.fromScene(t,0,.5,5e3,{size:s.envSize,position:new D(...s.envAt)}).texture;n.forEach((o,l)=>{o.visible=r[l]});for(let o of this.std)o.envMap=a,o.needsUpdate=!0;return a}dispose(){this.owned.forEach(e=>e.dispose()),this.std=[]}},c0=`
uniform sampler2D uNoise; uniform float uTime; uniform vec4 cCov; uniform vec3 cDrift; uniform vec3 cLit; uniform vec3 cShade; uniform float cAlpha;
float cd(vec2 p){ return texture2D(uNoise, p).r * 0.72 + texture2D(uNoise, p * 3.1 + 0.37).r * 0.28; }
vec4 clouds(vec3 d, vec3 sun){
  float y = max(d.y, 0.0); vec2 p = d.xz / (y + 0.16) * cCov.z * 0.25 + uTime * cDrift.xy;
  float n = cd(p), m = cd(p + normalize(sun.xz) * 0.022);                                // a second look toward the sun gives each cloud a lit side
  float a = smoothstep(1.0 - cCov.x, 1.0 - cCov.x + cCov.y, n) * smoothstep(cCov.w, cCov.w + 0.16, d.y);
  float lit = clamp(0.5 + (n - m) * 7.0, 0.0, 1.0), toward = pow(max(dot(d, sun), 0.0), 3.0);
  vec3 c = mix(cShade, cLit, lit * (0.35 + 0.65 * (1.0 - smoothstep(0.05, 0.75, d.y))) + toward * 0.35);
  return vec4(c, a * cAlpha);
}`;function h0(i){let e=i.cfg.cloud;return{uNoise:i.U.uNoise,uTime:i.U.uTime,cCov:{value:new bt(e.cover,e.soft,e.scale,e.low)},cDrift:{value:new D(e.drift[0],e.drift[1],0)},cLit:{value:new oe(e.lit)},cShade:{value:new oe(e.shade)},cAlpha:{value:e.alpha}}}var bf=class{constructor(e){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[],this.k=e?[]:null}quad(e,t,n,s,r,a,o=1){let l=this.p.length/3,c=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2],f=n[0]-e[0],d=n[1]-e[1],p=n[2]-e[2],x=h*p-u*d,m=u*f-c*p,g=c*d-h*f,v=Math.hypot(x,m,g)||1;x/=v,m/=v,g/=v;for(let S of[e,t,n,s])this.p.push(S[0],S[1],S[2]),this.n.push(x,m,g),this.c.push(r.r,r.g,r.b);for(let S=0;S<8;S++)this.uv.push(a?a[S]:.01);this.k&&this.k.push(o,o,o,o),this.i.push(l,l+1,l+2,l,l+2,l+3)}tri(e,t,n,s,r=1){let a=this.p.length/3,o=t[0]-e[0],l=t[1]-e[1],c=t[2]-e[2],h=n[0]-e[0],u=n[1]-e[1],f=n[2]-e[2],d=l*f-c*u,p=c*h-o*f,x=o*u-l*h,m=Math.hypot(d,p,x)||1;d/=m,p/=m,x/=m;for(let g of[e,t,n])this.p.push(g[0],g[1],g[2]),this.n.push(d,p,x),this.c.push(s.r,s.g,s.b),this.uv.push(.01,.01);this.k&&this.k.push(r,r,r),this.i.push(a,a+1,a+2)}geometry(){let e=new wt;return e.setAttribute("position",new Je(this.p,3)),e.setAttribute("normal",new Je(this.n,3)),e.setAttribute("uv",new Je(this.uv,2)),e.setAttribute("color",new Je(this.c,3)),this.k&&e.setAttribute("aKind",new Je(this.k,1)),e.setIndex(this.i),e.computeBoundingSphere(),e}get empty(){return this.i.length===0}},Ef=160,Tf=(i,e,t=Ef)=>Math.floor(i/t)+","+Math.floor(e/t),F1=Ef*3,gr=class{constructor(e=!1){this.cells=new Map,this.kinds=e}_cell(e,t){let n=Tf(e,t),s=this.cells.get(n);return s||(s=new bf(this.kinds),this.cells.set(n,s)),s}quad(e,t,n,s,r,a,o){this._cell((e[0]+n[0])/2,(e[2]+n[2])/2).quad(e,t,n,s,r,a,o)}tri(e,t,n,s,r){this._cell((e[0]+t[0]+n[0])/3,(e[2]+t[2]+n[2])/3).tri(e,t,n,s,r)}geometries(){let e=[];for(let t of this.cells.values())t.empty||e.push(t.geometry());return e}get empty(){for(let e of this.cells.values())if(!e.empty)return!1;return!0}};function u0(i){let e=new oe(i),t=Math.max(e.r,e.g,e.b),n=Math.min(e.r,e.g,e.b);return t>0&&(t-n)/t>.75?pn.grass:pn.paving}function $t(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new hs(s);return r.colorSpace=qt,n&&(r.wrapS=r.wrapT=ni),r.anisotropy=4,r}function d0(i){let e=i>0?i%2147483647:1;return()=>(e=e*16807%2147483647)/2147483647}function f0(i,e){let t=d0(i==="glass"?7:3),n=[];for(let a=0;a<16;a++)n.push(t()<e);let s=$t(256,256,a=>{a.fillStyle="#ffffff",a.fillRect(0,0,256,256);for(let o=0;o<16;o++){let l=o%4*64,c=Math.floor(o/4)*64,h=40+Math.floor(t()*30);if(i==="glass"){let u=a.createLinearGradient(l,c,l+64,c+64);u.addColorStop(0,`rgb(${h+60},${h+90},${h+120})`),u.addColorStop(1,`rgb(${h},${h+30},${h+60})`),a.fillStyle=u,a.fillRect(l+3,c+6,58,54)}else a.fillStyle=`rgb(${h},${h+12},${h+28})`,a.fillRect(l+16,c+14,32,38),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(l+16,c+14,32,5),a.fillStyle="rgba(0,0,0,.12)",a.fillRect(l+12,c+52,40,4)}}),r=$t(256,256,a=>{a.fillStyle="#000",a.fillRect(0,0,256,256);for(let o=0;o<16;o++){if(!n[o])continue;let l=o%4*64,c=Math.floor(o/4)*64;a.fillStyle=o%3?"#ffd79a":"#fff1cf",i==="glass"?a.fillRect(l+3,c+6,58,54):a.fillRect(l+16,c+14,32,38)}});return{map:s,emi:r}}var oh=class{constructor(e,t){this.scene=e,this.cfg=t,this.root=new tt,e.add(this.root),this.boxes=[],this.grid=new Map,this.CELL=16,this.water=[],this.bridges=[],this.loops=[],this.plazas=[],this.mapOps=[],this.look=t.look?new ah(t.look):null,this.ground=new gr(!!this.look),this.masonry=new gr,this.glass=new gr,this.flat=new gr,this.props={},this.disposables=[],this.anim=[],this.bounds=t.bounds,this.R=d0(t.seed||1),this.winLit=t.winLit||0}rand(e=0,t=1){return e+(t-e)*this.R()}pick(e){return e[Math.floor(this.R()*e.length)]}addBox(e,t,n,s,r,a=0){n<e&&([e,n]=[n,e]),s<t&&([t,s]=[s,t]);let o={x0:e,z0:t,x1:n,z1:s,y0:a,y1:r};this.boxes.push(o);let l=this.CELL;for(let c=Math.floor(e/l);c<=Math.floor(n/l);c++)for(let h=Math.floor(t/l);h<=Math.floor(s/l);h++){let u=c*100003+h,f=this.grid.get(u);f||this.grid.set(u,f=[]),f.push(o)}return o}near(e,t,n=2){let s=this.CELL,r=new Set;for(let a=Math.floor((e-n)/s);a<=Math.floor((e+n)/s);a++)for(let o=Math.floor((t-n)/s);o<=Math.floor((t+n)/s);o++){let l=this.grid.get(a*100003+o);if(l)for(let c of l)r.add(c)}return r}solid(e,t,n){for(let s of this.near(e,n,.1))if(e>s.x0&&e<s.x1&&n>s.z0&&n<s.z1&&t>s.y0&&t<s.y1)return!0;return!1}groundAt(e,t,n,s=.25,r=.45){let a=0;for(let o of this.near(e,t,s))e+s*.6>o.x0&&e-s*.6<o.x1&&t+s*.6>o.z0&&t-s*.6<o.z1&&o.y1<=n+r&&o.y1>a&&(a=o.y1);return a}ceilingAt(e,t,n,s,r=.25){let a=1/0;for(let o of this.near(e,t,r))e+r>o.x0&&e-r<o.x1&&t+r>o.z0&&t-r<o.z1&&o.y0>=n+.2&&o.y0<a&&(a=o.y0);return a}pushOut(e,t,n,s=.45){let r=!1;for(let h of this.near(e.x,e.z,t+1)){if(e.y>=h.y1-s||e.y+n<=h.y0)continue;let u=Math.max(h.x0,Math.min(e.x,h.x1)),f=Math.max(h.z0,Math.min(e.z,h.z1)),d=e.x-u,p=e.z-f,x=d*d+p*p;if(!(x>=t*t))if(r=!0,x>1e-8){let m=Math.sqrt(x),g=(t-m)/m;e.x+=d*g,e.z+=p*g}else{let m=e.x-h.x0,g=h.x1-e.x,v=e.z-h.z0,S=h.z1-e.z,M=Math.min(m,g,v,S);M===m?e.x=h.x0-t:M===g?e.x=h.x1+t:M===v?e.z=h.z0-t:e.z=h.z1+t}}let[a,o,l,c]=this.bounds;return e.x<a+t&&(e.x=a+t,r=!0),e.x>l-t&&(e.x=l-t,r=!0),e.z<o+t&&(e.z=o+t,r=!0),e.z>c-t&&(e.z=c-t,r=!0),r}clearLine(e,t,n,s,r,a){let o=Math.hypot(s-e,a-n),l=Math.max(1,Math.ceil(o/2.5));for(let c=1;c<l;c++){let h=c/l,u=e+(s-e)*h,f=t+(r-t)*h,d=n+(a-n)*h;if(this.solid(u,f,d))return!1}return!0}wallDist(e,t,n,s=3){let r=1/0;for(let a of this.near(e,n,s+1)){if(a.y1<t+1.2||a.y0>t+.4)continue;let o=Math.max(a.x0,Math.min(e,a.x1)),l=Math.max(a.z0,Math.min(n,a.z1)),c=Math.hypot(e-o,n-l);c<r&&(r=c)}return r}enclosed(e,t,n,s=4.5){if(this.wallDist(e,t,n,2)<=1.3)return!0;let r=t+.9,a=(o,l)=>{for(let c=.7;c<=s;c+=.95)if(this.solid(e+o*c,r,n+l*c))return!0;return!1};return a(1,0)&&a(-1,0)||a(0,1)&&a(0,-1)}inWater(e,t){for(let n of this.bridges)if(e>n[0]&&e<n[2]&&t>n[1]&&t<n[3])return!1;for(let n of this.water)if(e>n[0]&&e<n[2]&&t>n[1]&&t<n[3])return!0;return!1}rect(e,t,n,s,r,a,o=!0,l=u0(a)){let c=new oe(a);this.ground.quad([e,r,s],[n,r,s],[n,r,t],[e,r,t],c,null,l),o&&this.mapOps.push({t:"r",x0:e,z0:t,x1:n,z1:s,c:o===!0?a:o})}poly(e,t,n,s=!0,r=u0(n)){let a=new oe(n);for(let o=1;o<e.length-1;o++){let l=[e[0][0],t,e[0][1]],c=[e[o][0],t,e[o][1]],h=[e[o+1][0],t,e[o+1][1]];(c[0]-l[0])*(h[2]-l[2])-(c[2]-l[2])*(h[0]-l[0])<0?this.ground.tri(l,c,h,a,r):this.ground.tri(l,h,c,a,r)}s&&this.mapOps.push({t:"p",pts:e,c:s===!0?n:s})}road(e,t,n,s,r={}){let a=r.color||this.cfg.asphalt||"#3a3d42";if(this.rect(e,t,n,s,.02,a,this.cfg.mapRoad||"#5b6270",pn.asphalt),r.paint===!1)return;let o=n-e>s-t,l=r.paintColor||"#e8d36a";if(o){let c=(t+s)/2;for(let h=e+2;h<n-4;h+=9)this.rect(h,c-.12,h+4,c+.12,.035,l,!1,pn.plain)}else{let c=(e+n)/2;for(let h=t+2;h<s-4;h+=9)this.rect(c-.12,h,c+.12,h+4,.035,l,!1,pn.plain)}}roadSeg(e,t,n,s,r,a={}){let o=n-e,l=s-t,c=Math.hypot(o,l),h=-l/c*r/2,u=o/c*r/2;if(this.poly([[e+h,t+u],[n+h,s+u],[n-h,s-u],[e-h,t-u]],a.y||.025,a.color||this.cfg.asphalt||"#3a3d42",a.map||this.cfg.mapRoad||"#5b6270",pn.asphalt),a.paint!==!1){let f=o/c,d=l/c;for(let p=2;p<c-4;p+=10){let x=[e+f*p,t+d*p],m=[e+f*(p+4),t+d*(p+4)],g=-d*.12,v=f*.12;this.poly([[x[0]+g,x[1]+v],[m[0]+g,m[1]+v],[m[0]-g,m[1]-v],[x[0]-g,x[1]-v]],(a.y||.025)+.012,a.paintColor||"#e8d36a",!1,pn.plain)}}}crosswalk(e,t,n,s){for(let r=-n/2+.8;r<n/2-.8;r+=1.6)s==="x"?this.rect(e+r-.4,t-2,e+r+.4,t+2,.04,"#e9e9e4",!1,pn.plain):this.rect(e-2,t+r-.4,e+2,t+r+.4,.04,"#e9e9e4",!1,pn.plain)}park(e,t,n,s,r={}){this.rect(e,t,n,s,r.y||.03,r.color||"#5e9a48",r.map||"#4d7f3c",pn.grass);let a=r.trees??Math.floor((n-e)*(s-t)/900);for(let o=0;o<a;o++){let l=this.rand(e+3,n-3),c=this.rand(t+3,s-3);r.avoid&&r.avoid.some(h=>l>h[0]&&l<h[2]&&c>h[1]&&c<h[3])||this.prop(r.palms?"palm":"tree",l,c,this.rand(0,6.28),this.rand(.8,1.25))}r.plaza!==!1&&this.plazas.push({r:[e+2,t+2,n-2,s-2],n:r.people??Math.ceil((n-e)*(s-t)/2500)})}plaza(e,t,n,s,r,a=10,o){r&&this.rect(e,t,n,s,.05,r,o||r),this.plazas.push({r:[e,t,n,s],n:a})}waterRect(e,t,n,s,r){this.water.push([e,t,n,s]);let a=new oe(r||this.cfg.waterColor||"#2f6f9a");this.waterBuf=this.waterBuf||new gr,this.waterBuf.quad([e,.05,s],[n,.05,s],[n,.05,t],[e,.05,t],a),this.mapOps.push({t:"r",x0:e,z0:t,x1:n,z1:s,c:"#2d6b96"})}bridge(e,t,n,s,r="#55606a"){this.bridges.push([e,t,n,s]),this.rect(e,t,n,s,.12,this.cfg.asphalt||"#3a3d42",this.cfg.mapRoad||"#5b6270",pn.asphalt),n-e>s-t?(this.solidBox(e,t,n,t+.4,1.1,r),this.solidBox(e,s-.4,n,s,1.1,r)):(this.solidBox(e,t,e+.4,s,1.1,r),this.solidBox(n-.4,t,n,s,1.1,r))}boxMesh(e,t,n,s,r,a,o,l="masonry",c={}){let h=l==="glass"?this.glass:l==="flat"?this.flat:this.masonry,u=new oe(o),f=u.clone().multiplyScalar(c.roofMul??.78),d=l==="glass"?13:14,p=l==="glass"?14:14.4,x=l==="flat"?0:1,m=_=>_/d*x,g=r/p*x,v=a/p*x,S=c.uOff||0,M=n-e,T=s-t;h.quad([e,r,s],[n,r,s],[n,a,s],[e,a,s],u,[S,g,S+m(M),g,S+m(M),v,S,v]),h.quad([n,r,t],[e,r,t],[e,a,t],[n,a,t],u,[S,g,S+m(M),g,S+m(M),v,S,v]),h.quad([n,r,s],[n,r,t],[n,a,t],[n,a,s],u,[S,g,S+m(T),g,S+m(T),v,S,v]),h.quad([e,r,t],[e,r,s],[e,a,s],[e,a,t],u,[S,g,S+m(T),g,S+m(T),v,S,v]),c.noTop||h.quad([e,a,s],[n,a,s],[n,a,t],[e,a,t],f),c.bottom&&h.quad([e,r,t],[n,r,t],[n,r,s],[e,r,s],f),c.collide!==!1&&this.addBox(e,t,n,s,a,r)}solidBox(e,t,n,s,r,a,o=0,l=!0){this.boxMesh(e,t,n,s,o,o+r,a,"flat",{collide:l})}building(e,t,n,s,r,a={}){let o=a.style||(r>70&&this.R()<.55?"glass":"masonry"),l=a.color||this.pick(this.cfg.palette[o]||this.cfg.palette.masonry),c=n-e,h=s-t,u=Math.floor(this.R()*4)/4;if(r>55&&a.setback!==!1&&Math.min(c,h)>18&&this.R()<(a.setbackChance??.6)){let f=r*this.rand(.35,.6),d=Math.min(c,h)*this.rand(.12,.22);if(this.boxMesh(e,t,n,s,0,f,l,o,{uOff:u}),this.R()<.5&&r>120){let p=f+(r-f)*.6,x=d*1.9;this.boxMesh(e+d,t+d,n-d,s-d,f,p,l,o,{uOff:u}),this.boxMesh(e+x,t+x,n-x,s-x,p,r,l,o,{uOff:u})}else this.boxMesh(e+d,t+d,n-d,s-d,f,r,l,o,{uOff:u})}else this.boxMesh(e,t,n,s,0,r,l,o,{uOff:u});if(this.mapOps.push({t:"b",x0:e,z0:t,x1:n,z1:s}),a.rooftop!==!1&&r<70&&c>8&&h>8){let f=(r>55,r);if(this.R()<.55){let d=this.rand(e+3,n-3),p=this.rand(t+3,s-3);this.prop("ac",d,p,0,1,f),this.addBox(d-1.2,p-.9,d+1.2,p+.9,f+1.4,f)}if(this.cfg.waterTowers&&this.R()<this.cfg.waterTowers){let d=this.rand(e+3,n-3),p=this.rand(t+3,s-3);this.prop("waterTower",d,p,0,1,f)}}return{x0:e,z0:t,x1:n,z1:s,h:r,style:o,color:l}}block(e,t,n,s,r={}){let a=[],o=r.lot||[16,34],l=r.depth||32,c=n-e,h=s-t,u=r.hMin??15,f=r.hMax??60,d=()=>{let x=Math.pow(this.R(),r.skew??1.6),m=u+(f-u)*x;return this.R()<(r.lowChance??.12)&&(m=this.rand(7,13)),m},p=(x,m,g,v)=>{r.avoid&&r.avoid(x,m,g,v)||a.push(this.building(x,m,g,v,d(),r))};if(Math.min(c,h)<l*2.1)if(c>=h)for(let x=e;x<n-4;){let m=Math.min(this.rand(o[0],o[1]),n-x);p(x,t,x+m-(r.gap??0),s),x+=m}else for(let x=t;x<s-4;){let m=Math.min(this.rand(o[0],o[1]),s-x);p(e,x,n,x+m-(r.gap??0)),x+=m}else{for(let x=e;x<n-4;){let m=Math.min(this.rand(o[0],o[1]),n-x);p(x,t,x+m,t+l),p(x,s-l,x+m,s),x+=m}for(let x=t+l;x<s-l-4;){let m=Math.min(this.rand(o[0],o[1]),s-l-x);p(e,x,e+l,x+m),p(n-l,x,n,x+m),x+=m}r.court&&this.rect(e+l,t+l,n-l,s-l,.03,r.court,!1)}return r.walk!==!1&&this.loops.push({r:[e-2.5,t-2.5,n+2.5,s+2.5],n:r.people}),a}prop(e,t,n,s=0,r=1,a=0,o){if((this.props[e]=this.props[e]||[]).push({x:t,y:a,z:n,rot:s,s:r,color:o}),(e==="tree"||e==="palm"||e==="joshua")&&this.addBox(t-.25*r,n-.25*r,t+.25*r,n+.25*r,a+3*r,a),e==="car"){let l=Math.abs(Math.cos(s)),c=Math.abs(Math.sin(s)),h=.9*l+2.15*c,u=.9*c+2.15*l;this.addBox(t-h,n-u,t+h,n+u,a+1.45,a)}}parkCars(e,t,n,s,r=.5,a){let o=n-e>s-t,l=a||this.cfg.carColors||["#c43c3c","#2f5fa8","#e8e8e8","#222","#8a8f96","#d9b44a"];if(o)for(let c=e+6;c<n-6;c+=6.2)this.R()<r&&this.prop("car",c,t+1.4,Math.PI/2,1,0,this.pick(l)),this.R()<r&&this.prop("car",c,s-1.4,-Math.PI/2,1,0,this.pick(l));else for(let c=t+6;c<s-6;c+=6.2)this.R()<r&&this.prop("car",e+1.4,c,0,1,0,this.pick(l)),this.R()<r&&this.prop("car",n-1.4,c,Math.PI,1,0,this.pick(l))}lamps(e,t,n,s,r=30){if(n-e>s-t)for(let o=e+8;o<n;o+=r)this.prop("lamp",o,t-1,Math.PI/2),this.prop("lamp",o+r/2,s+1,-Math.PI/2);else for(let o=t+8;o<s;o+=r)this.prop("lamp",e-1,o,0),this.prop("lamp",n+1,o+r/2,Math.PI)}mesh(e){return this.root.add(e),e.traverse(t=>{t.isMesh&&(t.castShadow=t.castShadow!==!1,t.receiveShadow=!0)}),e}mapRect(e,t,n,s,r){this.mapOps.push({t:"r",x0:e,z0:t,x1:n,z1:s,c:r})}mapBuilding(e,t,n,s){this.mapOps.push({t:"b",x0:e,z0:t,x1:n,z1:s})}finish(){let e=this.cfg,t=this.look;t&&t.bake(this);let n=t?t.groundMaterial():new Yt({vertexColors:!0}),[s,r,a,o]=this.bounds,l=2500,c=new je(new zn(a-s+l*2,o-r+l*2),t?n:new Yt({color:e.outerGround||e.groundColor}));if(t){let x=c.geometry.attributes.position.count,m=new oe(e.outerGround||e.groundColor),g=new Float32Array(x*3),v=new Float32Array(x).fill(pn.paving);for(let S=0;S<x;S++)m.toArray(g,S*3);c.geometry.setAttribute("color",new Et(g,3)),c.geometry.setAttribute("aKind",new Et(v,1))}c.rotation.x=-Math.PI/2,c.position.set((s+a)/2,-.02,(r+o)/2),c.receiveShadow=!0,this.root.add(c),this.rect(s,r,a,o,.005,e.groundColor,!1);for(let x of this.ground.geometries()){let m=new je(x,n);m.receiveShadow=!0,this.root.add(m)}if(this.waterBuf&&t){let x=t.waterMaterial();for(let m of this.water)for(let g of t.waterGeometries(this,m,Ef*2)){let v=new je(g,x);this.root.add(v)}}else if(this.waterBuf){let x=new To({vertexColors:!0,shininess:90,specular:8952234});for(let m of this.waterBuf.geometries()){let g=new je(m,x);g.receiveShadow=!0,this.root.add(g)}}let h=t?null:f0("masonry",this.winLit?.32:0),u=t?null:f0("glass",this.winLit?.28:0),f=(x,m,g)=>{if(x.empty)return;let v=t&&g?t.facadeMaterial(g,this.cfg.winColor,this.winLit):new Yt({vertexColors:!0,map:m.map});t&&!g&&t.dress(v),this.winLit&&!(t&&g)&&(v.emissiveMap=m.emi,v.emissive=new oe(this.cfg.winColor||16777215),v.emissiveIntensity=this.winLit);for(let S of x.geometries()){let M=new je(S,v);M.castShadow=!0,M.receiveShadow=!0,this.root.add(M)}};f(this.masonry,h,"masonry"),f(this.glass,u,"glass"),f(this.flat,{map:null,emi:null}),t&&this.root.traverse(x=>{let m=x.material;x.isMesh&&!x.isInstancedMesh&&m&&m.isMeshLambertMaterial&&!m.map&&!m.vertexColors&&t.dress(m,t.isStone(m.color))});let d=new Gt,p=new oe;for(let x in this.props){let m=this.props[x];if(!m.length)continue;let g=a0[x](),v=new Yt({vertexColors:!0});(x==="lamp"||x==="flood")&&(v.emissive=new oe(this.cfg.night?10061909:0),this.cfg.night&&this.cfg.lampHeads&&(v.emissive.set("#ffcf86"),v.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= step(0.5, vColor.r);`)}));let S=new Map;for(let M of m){let T=Tf(M.x,M.z,F1);(S.get(T)||S.set(T,[]).get(T)).push(M)}for(let M of S.values()){let T=new si(g,v,M.length);M.forEach((_,y)=>{d.position.set(_.x,_.y,_.z),d.rotation.set(0,_.rot,0),d.scale.setScalar(_.s),d.updateMatrix(),T.setMatrixAt(y,d.matrix),p.set(_.color||"#ffffff"),x==="tree"&&this.cfg.treeTint&&p.setRGB(...this.cfg.treeTint),T.setColorAt(y,p)}),T.castShadow=x!=="sage",T.receiveShadow=!0,T.computeBoundingSphere(),this.root.add(T)}}this.mergeStatic(),this.buildMinimap(),this.indexCullables()}indexCullables(){this.root.updateMatrixWorld(!0),this.cull=[];for(let e of this.root.children){if(!e.isMesh||e.userData.dynamic)continue;let t=e.geometry;t.boundingSphere||t.computeBoundingSphere();let n=t.boundingSphere;if(!n||n.radius>400)continue;let s=n.center.clone().applyMatrix4(e.matrixWorld);this.cull.push({m:e,x:s.x,z:s.z,r:n.radius})}}cullFar(e,t){let n=e.position.x,s=e.position.z;for(let r of this.cull){let a=Math.hypot(r.x-n,r.z-s)-r.r;r.m.visible=a<t}}mergeStatic(){this.root.updateMatrixWorld(!0);let e=new Map;for(let t of[...this.root.children]){if(!t.isMesh||t.isInstancedMesh||t.userData.dynamic||Array.isArray(t.material)||t.geometry.userData.merged)continue;let n=t.geometry,s=t.getWorldPosition(new D),r=t.material.uuid+"|"+Object.keys(n.attributes).sort().join(",")+"|"+t.castShadow+"|"+Tf(s.x,s.z);(e.get(r)||e.set(r,[]).get(r)).push(t)}for(let t of e.values()){if(t.length<2)continue;let n=t.map(a=>{let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();o.applyMatrix4(a.matrixWorld);for(let l of Object.keys(o.morphAttributes))delete o.morphAttributes[l];return o}),s=_a(n,!1);if(n.forEach(a=>a.dispose()),!s)continue;s.userData.merged=!0,s.computeBoundingSphere();let r=new je(s,t[0].material);r.castShadow=t[0].castShadow,r.receiveShadow=!0,r.renderOrder=t[0].renderOrder,this.root.add(r);for(let a of t)this.root.remove(a),a.geometry.dispose()}}buildMinimap(){let[e,t,n,s]=this.bounds,r=1024,a=r/Math.max(n-e,s-t),o=document.createElement("canvas");o.width=Math.ceil((n-e)*a),o.height=Math.ceil((s-t)*a);let l=o.getContext("2d");l.fillStyle=this.cfg.mapGround||"#9aa3ad",l.fillRect(0,0,o.width,o.height);let c=u=>(u-e)*a,h=u=>(u-t)*a;for(let u of this.mapOps)u.t==="r"?(l.fillStyle=u.c,l.fillRect(c(u.x0),h(u.z0),(u.x1-u.x0)*a+.5,(u.z1-u.z0)*a+.5)):u.t==="p"&&(l.fillStyle=u.c,l.beginPath(),u.pts.forEach((f,d)=>d?l.lineTo(c(f[0]),h(f[1])):l.moveTo(c(f[0]),h(f[1]))),l.closePath(),l.fill());l.fillStyle=this.cfg.mapBuilding||"#2b3240";for(let u of this.mapOps)u.t==="b"&&l.fillRect(c(u.x0),h(u.z0),(u.x1-u.x0)*a,(u.z1-u.z0)*a);this.minimap={canvas:o,sc:a,x0:e,z0:t}}dispose(){this.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{for(let s of["map","emissiveMap","envMap"])n[s]&&n[s].dispose();n.dispose()})}),this.look&&this.look.dispose(),this.scene.remove(this.root)}};var Sa=[{id:"nevada",name:"Nevada",title:"The Crash Site",card:"You woke up alone in the desert. Past the fence is the ship your great-grandmother flew here. Get to it, and find out why it never left.",endKick:"Level 1 complete",endTitle:"The ship sleeps",endStory:"Three pieces gone, scattered to Chicago, New York and Miami. The lights inside won\u2019t wake without them.",log:"Day 1. The landing was not a landing. The hull cracked and three systems scattered on impact. The locals arrived before the smoke cleared.",music:{bpm:118,prog:[{r:33,v:[60,64,67,71]},{r:29,v:[57,60,64,67]},{r:26,v:[60,64,65,69]},{r:28,v:[59,62,64,69]}],bass:[0,null,null,0,null,null,12,null,0,null,null,7,null,10,null,null],stab:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],stabType:"keys",clap:!0,lead:[[0,69,6],[8,72,4],[12,71,2],[14,69,2],[16,67,8],[28,64,4],[32,65,6],[40,69,4],[44,67,4],[48,64,12]],leadType:"twang"}},{id:"chicago",name:"Chicago",title:"The Gravity Coil",card:"The first piece, the gravity coil, ended up on a rooftop in the Loop. The streets are watched. The roofs mostly aren\u2019t.",endKick:"Level 2 complete",endTitle:"Coil recovered",endStory:"It hums when you hold it, like it remembers the ship. One down. New York next.",log:"Day 40. They took the gravity coil east, to a city on a lake that hums all night. I followed the hum.",music:{bpm:122,prog:[{r:29,v:[60,63,67,68]},{r:34,v:[61,65,68,72]},{r:27,v:[62,65,67,70]},{r:36,v:[58,63,67,70]}],bass:[0,null,0,null,null,null,12,null,0,null,null,0,null,null,10,12],stab:[0,0,0,1,0,0,1,0,0,0,0,1,0,0,1,0],stabType:"organ",clap:!0,lead:[[2,72,2],[4,75,2],[7,77,3],[12,75,2],[14,72,2],[18,70,2],[20,72,4],[34,72,2],[36,75,2],[39,79,3],[44,77,2],[46,75,2],[50,72,6]],leadType:"keys"}},{id:"nyc",name:"New York",title:"The Nav Crystal",card:"The navigation crystal is in Manhattan, where there are a lot more people looking. You can\u2019t go around all of them. Put them to sleep.",endKick:"Level 3 complete",endTitle:"Crystal recovered",endStory:"It throws a map of stars across your hands, then goes dark again. One more piece. Miami.",log:"Day 212. The crystal is under a million windows. Too many eyes for me. Maybe not for someone smaller.",music:{bpm:120,prog:[{r:26,v:[64,65,69,72]},{r:31,v:[65,69,71,76]},{r:36,v:[62,64,67,71]},{r:33,v:[61,64,67,70]}],bass:[0,null,null,null,7,null,null,null,12,null,null,null,10,null,7,null],stab:[0,0,1,0,0,0,1,0,0,0,1,0,0,1,0,0],stabType:"keys",clap:!0,lead:[[0,74,3],[4,77,2],[6,76,2],[8,74,4],[14,72,2],[16,69,8],[32,74,3],[36,77,2],[38,79,2],[40,81,6],[48,79,2],[50,77,2],[52,76,4],[56,74,8]],leadType:"horn"}},{id:"miami",name:"Miami",title:"The Power Core",card:"The power core is in Miami, out where the lights are bright and the cover is thin. Don\u2019t walk the open stretches. Blink across them.",endKick:"Level 4 complete",endTitle:"Core recovered",endStory:"It\u2019s warm, and getting warmer. All three pieces. Back to the desert.",log:"Day 300. The core is somewhere warm. I am too slow now, so I am leaving these logs where only our kind would look.",music:{bpm:124,prog:[{r:31,v:[65,69,70,74]},{r:36,v:[64,67,70,74]},{r:29,v:[64,67,69,72]},{r:34,v:[62,65,69,70]}],bass:[0,null,null,7,null,null,12,null,0,null,null,7,null,null,12,null],stab:[1,0,1,1,0,1,1,0,1,0,1,1,0,1,0,1],stabType:"piano",clap:!0,clave:[0,3,6,10,12],conga:[7,14,15],lead:[[0,74,2],[3,77,2],[6,79,2],[8,77,2],[10,74,2],[12,72,4],[16,70,2],[19,72,2],[22,74,6],[32,74,2],[35,77,2],[38,81,2],[40,79,2],[42,77,2],[44,74,4],[48,72,2],[50,70,2],[52,69,8]],leadType:"mallet"}},{id:"area51",name:"Area 51",title:"The Long Way Home",card:"Three pieces. One ship. They doubled the guard while you were gone, and the floodlights are on. Everything you\u2019ve learned, all at once.",endKick:"Level 5 complete",endTitle:"Liftoff",endStory:"",log:"Last entry. If you found these, you are my blood. Fix her gently. She remembers the way home.",music:{bpm:112,prog:[{r:39,v:[62,65,67,70]},{r:37,v:[60,63,65,68]},{r:36,v:[62,63,67,70]},{r:32,v:[60,62,67,68]}],bass:[0,null,null,null,null,null,null,null,0,null,null,12,null,null,null,null],stab:[0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0],stabType:"keys",clap:!1,lead:[[0,67,3],[3,70,3],[6,77,4],[10,74,3],[13,69,6],[32,67,3,-12],[35,70,3,-12],[38,77,4,-12],[42,74,3,-12],[45,69,8,-12]],leadType:"signal",leadAlways:!0}}],ba={bridge:"Day 52. The bridges hum when they lift. It is the same note as our engines.",palace:"Day 71. They sit in the dark and watch light on a wall. I understand them better now.",train:"Day 88. The trains sing on the curves. I have learned to sleep up here.",lake:"Day 103. From here the water looks like home, if I don\u2019t look down.",portal:"Day 120. I built a window, not a door. Only light gets through. Look up. That one is ours."};var xr=new Map;function Pe(i,e={}){let t="l"+i+JSON.stringify(e);if(xr.has(t))return xr.get(t);let n=new Yt({color:i,...e});return xr.set(t,n),n}function Yi(i){let e="g"+i;if(xr.has(e))return xr.get(e);let t=new Tt({color:i});return xr.set(e,t),t}function p0(){xr.clear(),hh=[]}function He(i,e,t,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=1,u=1){let f=new je(e,t);return f.position.set(n,s,r),f.rotation.set(a,o,l),f.scale.set(c,h,u),f.castShadow=!0,f.receiveShadow=!0,i.root.add(f),f}function rt(i,e,t,n,s,r,a,o,l=!0){let c=He(i,new ze(n-e,a-r,s-t),o,(e+n)/2,(r+a)/2,(t+s)/2);return l&&i.addBox(e,t,n,s,a,r),c}function O1(i,e={}){let t=!!e.vertical,n=e.fs||64,s=e.pad??14,r=t?i.split(""):[i],a=t?n+s*2:Math.ceil(i.length*n*.62)+s*2,o=t?r.length*n*.95+s*2:n+s*2;return $t(Math.min(2048,a),Math.min(2048,o),(l,c,h)=>{l.fillStyle=e.bg||"#000",l.fillRect(0,0,c,h),l.font=`${e.weight||"bold"} ${n}px ${e.font||"Arial, sans-serif"}`,l.textAlign="center",l.textBaseline="middle",e.glow&&(l.shadowColor=e.glow,l.shadowBlur=n*.35),l.fillStyle=e.fg||"#fff",t?r.forEach((u,f)=>l.fillText(u,c/2,s+n*.5+f*n*.95)):l.fillText(i,c/2,h/2+2),e.border&&(l.shadowBlur=0,l.strokeStyle=e.border,l.lineWidth=6,l.strokeRect(4,4,c-8,h-8))},!1)}function vs(i,e,t,n,s,r,a,o,l={}){let c=O1(e,l),h=new je(new zn(r,a),l.lit===!1?new Yt({map:c}):new Tt({map:c}));return h.position.set(t,n,s),h.rotation.y=o,i.root.add(h),h}var B1=[["ZORP COLA","#e8242c","#fff"],["GALAXY FONE","#121a3a","#5ef0ff"],["NEBULA+","#5a1e8c","#ffd84a"],["MOON MILK","#f4f0e6","#2b3a8a"],["ORBIT AIR","#ff7a1a","#fff"],["STARDUST","#0c0c0c","#ff4fb8"],["COMET JEANS","#1d4fa8","#fff"],["CRATER BURGER","#ffcc22","#c01818"],["PULSAR TV","#00a86b","#fff"],["ROCKET RIDE","#e8e8e8","#e8242c"],["ASTRO SNAX","#ff3a3a","#ffe94a"],["LUNAR BANK","#0a2a5a","#e8e8e8"],["SATURN SODA","#b02cd6","#fff"],["TOP HAT SHOW","#111","#ffcf4a"],["WARP 9","#17d0e8","#081a2a"],["FUSION FIT","#ff2e63","#fff"]],lh=null,hh=[];function k1(){return lh||(lh=B1.map(([i,e,t],n)=>$t(512,256,(s,r,a)=>{let o=s.createLinearGradient(0,0,r,a);o.addColorStop(0,e),o.addColorStop(1,z1(e,n%2?-40:40)),s.fillStyle=o,s.fillRect(0,0,r,a),s.globalAlpha=.25,s.fillStyle=t;for(let l=0;l<6;l++)s.beginPath(),s.arc((l*97+n*53)%r,(l*61+n*29)%a,20+l*13%60,0,7),s.fill();s.globalAlpha=1,s.fillStyle=t,s.font=`bold ${i.length>9?62:80}px Arial Black, Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.shadowColor=t,s.shadowBlur=16,s.fillText(i,r/2,a/2)},!1)),lh)}function z1(i,e){let t=new oe(i);return t.offsetHSL(0,0,e/255),"#"+t.getHexString()}function ch(i,e,t,n,s,r,a,o){let l=k1(),c=o%l.length;hh[c]=hh[c]||new Tt({map:l[c]});let h=new je(new zn(s,r),hh[c]);return h.castShadow=!1,h.position.set(e,t,n),h.rotation.y=a,i.root.add(h),h}function wf(i,e,t,n=6,s=45,r=0,a=[0,1,2,3]){let o=r;for(let l of a){let c=l<2?e.x1-e.x0:e.z1-e.z0;if(!(c<8))for(let h=0;h<t;h++){let u=Math.min(c*i.rand(.55,.9),30),f=Math.min(u*i.rand(.45,.8),18),d=i.rand(n,Math.max(n,Math.min(s,e.h-f/2-1))),p=i.rand(-(c-u)/2,(c-u)/2);l===0&&ch(i,(e.x0+e.x1)/2+p,d,e.z1+.15,u,f,0,o++),l===1&&ch(i,(e.x0+e.x1)/2+p,d,e.z0-.15,u,f,Math.PI,o++),l===2&&ch(i,e.x1+.15,d,(e.z0+e.z1)/2+p,u,f,Math.PI/2,o++),l===3&&ch(i,e.x0-.15,d,(e.z0+e.z1)/2+p,u,f,-Math.PI/2,o++)}}}function uh(i,e,t,n,s,r,a,o=[]){let[l,c,h,u]=e;for(let f=0;f<n;f++){let d=Math.floor(i.R()*4),p,x;if(d===0?(p=i.rand(l-t,h+t),x=i.rand(c-t,c-40)):d===1?(p=i.rand(l-t,h+t),x=i.rand(u+40,u+t)):d===2?(p=i.rand(l-t,l-40),x=i.rand(c,u)):(p=i.rand(h+40,h+t),x=i.rand(c,u)),o.some(v=>p>v[0]&&p<v[2]&&x>v[1]&&x<v[3]))continue;let m=i.rand(20,45),g=s+Math.pow(i.R(),2)*(r-s);i.boxMesh(p-m/2,x-m/2,p+m/2,x+m/2,0,g,i.pick(a),g>80?"glass":"masonry",{collide:!1})}}function m0(i,e,t,n,s,r,a){let o=new ai(1,1,6,1);for(let l=0;l<r;l++){let c=l/r*Math.PI*2+i.rand(-.05,.05),h=i.rand(n,s),u=i.rand(90,260),f=i.rand(180,380),d=He(i,o,Pe(i.pick(a),{flatShading:!0}),e+Math.cos(c)*h,u/2-5,t+Math.sin(c)*h,0,i.rand(0,3),0,f,u,f*i.rand(.6,1));d.castShadow=!1}}function fh(i,e,t,n,s,r=0,a={}){let o=new tt;o.position.set(e,t,n),o.rotation.set(r,a.ry||0,r*.4);let l=new rn({color:"#b8bfd0",metalness:.7,roughness:.35}),c=new rn({color:"#5a6274",metalness:.6,roughness:.5}),h=new Tt({color:a.lights||"#3ff0ff"}),u=(d,p,x,m,g,v=1,S=1,M=1)=>{let T=new je(d,p);return T.position.set(x,m,g),T.scale.set(v,S,M),T.castShadow=!0,T.receiveShadow=!0,o.add(T),T};u(new ht(s,32,12),l,0,0,0,1,.22,1),u(new sn(s*.98,s*.05,8,40),c,0,0,0).rotation.x=Math.PI/2;let f=u(new ht(s*.38,24,12,0,Math.PI*2,0,Math.PI/2),new rn({color:a.domeColor||"#7fd6ff",metalness:.1,roughness:.1,transparent:!0,opacity:.75}),0,s*.12,0);for(let d=0;d<12;d++){let p=d/12*Math.PI*2;u(new ht(s*.04,8,6),h,Math.cos(p)*s*.85,-s*.02,Math.sin(p)*s*.85)}return u(new Ze(s*.25,s*.32,s*.1,20),c,0,-s*.2,0),i.root.add(o),{group:o,dome:f,lights:h}}function dh(i,e,t,n,s,r,a){He(i,new ai(n*.72,r,4),a,e,s+r/2,t,0,Math.PI/4,0)}var mn=4;function Ki(i,e,t,n,s,r){i.road(e-t/2,n,e+t/2,s,r)}function Fi(i,e,t,n,s,r){i.road(n,e-t/2,s,e+t/2,r)}function mh(i,e,t){for(let[n,s]of e)for(let[r,a]of t)i.crosswalk(n,r-a/2-2.5,s,"x"),i.crosswalk(n,r+a/2+2.5,s,"x"),i.crosswalk(n-s/2-2.5,r,a,"z"),i.crosswalk(n+s/2+2.5,r,a,"z")}function Af(i,e,t){for(let n=0;n<i.length-1;n++)for(let s=0;s<e.length-1;s++){let r=i[n][0]+i[n][1]/2+mn,a=i[n+1][0]-i[n+1][1]/2-mn,o=e[s][0]+e[s][1]/2+mn,l=e[s+1][0]-e[s+1][1]/2-mn;a-r>4&&l-o>4&&t(n,s,r,o,a,l)}}var _0=(i,e)=>i[0]<e[2]&&i[2]>e[0]&&i[1]<e[3]&&i[3]>e[1];function H1(i,e,t=8,n){return $t(64,256,(s,r,a)=>{s.fillStyle=i,s.fillRect(0,0,r,a);for(let o=0;o<t;o++)if(s.fillStyle=e,s.fillRect(0,o*a/t,r,a/t*.4),n){s.fillStyle=n;for(let l=0;l<4;l++)(o*7+l*3)%5<2&&s.fillRect(l*16+3,o*a/t+a/t*.5,10,a/t*.35)}})}function G1(i){let e=i.bounds,t=[[-402,20],[-201,18],[0,24],[100,18],[201,30],[410,26],[620,44]],n=[[-560,26],[-402,18],[-302,24],[-201,20],[0,20],[201,20],[402,20],[520,20]],s=[[-1180,18],[-1005,18],[-864,14],[-804,16],[-655,0]],r=[-655,-585];i.waterRect(680,-3e3,3e3,3e3,"#2f7fa6"),i.waterRect(-3e3,r[0],680,r[1],"#2c6a8a"),i.rect(642,e[1],680,e[3],.03,"#d9cdb2","#cdbf9f"),i.plaza(645,-540,676,400,null,10);for(let[w,F]of t)Ki(i,w,F,r[1],e[3]);for(let[w,F]of n)w===-201||w===0||w===201?(Fi(i,w,F,e[0],186),Fi(i,w,F,423,598)):w===402?(Fi(i,w,F,e[0],186),Fi(i,w,F,423,620)):Fi(i,w,F,e[0],642);mh(i,t.filter(([w])=>w<=201),n.filter(([w])=>w!==520));let a=[[-402,20],[-201,18],[0,24],[100,18],[201,30],[330,16],[410,26],[620,44]];for(let[w,F]of a)Ki(i,w,F,e[1],r[0]);for(let[w,F]of s)F&&Fi(i,w,F,e[0],642);mh(i,a.filter(([w])=>w<=410),s.filter(([,w])=>w));for(let[w,F]of a)i.bridge(w-F/2,r[0],w+F/2,r[1]);let o=Pe("#d8cdb4");for(let w of[184,218])for(let F of[-660,-580])rt(i,w-3,F-3,w+3,F+3,0,9,o);i.plaza(e[0],-585,642,-577,"#b9ab90",26,"#b9ab90");for(let w=-440;w<640;w+=22)i.prop("tree",w,-581,0,.7);for(let w=-430;w<640;w+=40)i.prop("bench",w,-579,Math.PI);let l={};i.park(216+mn,-290+mn,397-mn,191-mn,{trees:0,plaza:!1,color:"#62a04a"}),i.plaza(220,-285,300,-150,"#c9c3b6",34,"#c9c3b6");let c=new rn({color:"#e8ecf2",metalness:1,roughness:.06});i.reflective=[c],He(i,new Ze(6.5,7,.8,40),Pe("#9aa3ad"),262,.4,-215),He(i,new sn(5.2,.85,20,64),c,262,6.6,-215,0,.35,0),He(i,new ht(1.7,40,20),c,262,6.6,-215),i.cfg.night&&He(i,new sn(4.25,.12,8,64),Yi("#ffc46b"),262,6.6,-215,0,.35,0),i.addBox(255.5,-221.5,268.5,-208.5,.8,0),i.addBox(260.5,-217,263.5,-213,12.6,.8),i.mapRect(255,-222,269,-208,"#dfe6ee"),l.bean=[262,12.7,-215];let h=new rn({color:"#d6dbe2",metalness:.9,roughness:.25});i.reflective.push(h),rt(i,304,-282,322,-242,0,1.5,Pe("#8a7a66")),rt(i,300,-286,306,-238,0,12,Pe("#b6ab9a"));for(let w=0;w<9;w++){let F=He(i,new sn(10+w*1.3,.35,4,18,Math.PI*(.55+w%3*.15)),h,304,16+w%4,-262+(w-4)*4.2,0,Math.PI/2+(w%2?.3:-.3),w*.5);F.castShadow=!1}i.park(324,-296,396,-150,{y:.045,trees:0,plaza:!0,people:22,color:"#6fb354"});let u=[];for(let w=330;w<=392;w+=15.5)u.push(new Ze(.4,.4,150,6).rotateX(Math.PI/2).translate(w,19,-223));for(let w=-290;w<=-156;w+=16.5)u.push(new Ze(.4,.4,66,6).rotateZ(Math.PI/2).translate(361,19,w));for(let w of u){let F=He(i,w,h);F.castShadow=!1}for(let[w,F]of[[328,-292],[394,-292],[328,-154],[394,-154]])rt(i,w-1,F-1,w+1,F+1,0,19,Pe("#9aa2ab"));let f=$t(128,256,(w,F,K)=>{let G=w.createLinearGradient(0,0,0,K);G.addColorStop(0,"#1b3a5c"),G.addColorStop(1,"#0d1f33"),w.fillStyle=G,w.fillRect(0,0,F,K),w.fillStyle="#7cf2c8";let q=6;["..####..",".######.","########",".#.#.#..","..#..#.."].forEach((re,Ce)=>[...re].forEach((Z,pe)=>{Z==="#"&&w.fillRect(40+pe*q,60+Ce*q,q-1,q-1)})),w.fillStyle="rgba(255,230,120,.9)";for(let re=0;re<18;re++)w.fillRect(re*37%120+4,120+re*53%120,4,4);w.fillStyle="rgba(255,255,255,.10)";for(let re=0;re<K;re+=6)w.fillRect(0,re,F,2)},!1);for(let w of[40,160]){rt(i,236,w-3.5,252,w+3.5,0,15,new Yt({color:"#cfe0e8",emissive:"#203038"}));let F=new je(new zn(14,14),new Tt({map:f}));F.position.set(244,7.5,w+(w<100?3.55:-3.55)),F.rotation.y=w<100?0:Math.PI,i.root.add(F)}i.rect(236,44,252,156,.05,"#2b2f36","#2b2f36"),i.rect(237,46,251,154,.07,"#6fa8c8",!1),i.plaza(222,30,300,175,null,18),i.rect(320,20,395,180,.04,"#6a8f3e","#557a33");for(let w=0;w<60;w++)i.rect(...(()=>{let F=i.rand(322,390),K=i.rand(22,176);return[F,K,F+3,K+3]})(),.05,i.pick(["#8a5fc0","#d96aa0","#e8c94a","#7a4aa0"]),!1);let d=Pe("#cfc6ae"),p=Pe("#b3a98f");rt(i,222,226,330,398,0,13,d),rt(i,214,268,222,356,0,1.2,p),rt(i,218,268,222,356,1.2,2.4,p);for(let w=274;w<=350;w+=9.5)rt(i,218,w-.8,220,w+.8,2.4,11,d);rt(i,216,266,224,358,11,13,p);let x=new ir;x.moveTo(-30,0),x.lineTo(30,0),x.lineTo(0,6),x.lineTo(-30,0),He(i,new sa(x,{depth:6,bevelEnabled:!1}),d,216,13,312,0,-Math.PI/2,0),i.mapBuilding(214,226,330,398);let m=Pe("#5f6346");for(let w of[262,362])rt(i,205,w-2,213,w+2,0,2.2,p),He(i,new ze(5,1.8,1.8),m,209,3.3,w),He(i,new ht(1.2,10,8),m,206.8,4.4,w),He(i,new ze(1,.8,.9),m,205.6,4.2,w);i.plaza(203,262,216,365,null,10),rt(i,340,300,402,398,0,14,Pe("#eef1f2")),He(i,new ze(70,.6,104),Pe("#f6f7f8"),371,14.6,349),i.addBox(336,297,406,401,14.9,14.3),i.mapBuilding(340,300,402,398),l.coil=[276,13.6,312],i.building(118,-290,182,-213,30,{color:"#d9c9a3",style:"masonry",setback:!1}),i.building(226,-470,262,-420,183,{color:"#bdb6a8",style:"masonry",setback:!1}),He(i,new Ze(.6,.8,40,6),Pe("#ddd"),244,203,-445);let g=i.building(268,-480,304,-432,230,{color:"#c2bdb6",style:"glass",setback:!1});for(let w=0;w<4;w++){let F=3+w*3.5;i.boxMesh(268+F,-480+F,304-F,-432-F,230+w*9,239+w*9,"#c2bdb6","flat")}dh(i,286,-456,6,266,40,Pe("#c2bdb6")),i.building(342,-480,398,-424,346,{color:"#f2f1ea",style:"masonry",setback:!1}),i.building(454,-545,500,-508,363,{color:"#7fb3d6",style:"glass",setbackChance:1}),i.building(440,-480,476,-436,262,{color:"#d6e2ea",style:"glass",setback:!1}),i.building(520,-540,600,-500,190,{color:"#9fb2c6",style:"glass"}),i.building(520,-470,600,-420,150,{color:"#a9bccf",style:"glass"}),i.park(426,-390,598,-320,{trees:10,people:8}),i.building(-46,-390,-14,-330,21,{color:"#c9a58a",style:"masonry",setback:!1,rooftop:!1}),He(i,new ze(2,.6,26),Yi("#ffd86b"),-12,6.2,-360);let S=vs(i,"PALACE",-11,15,-360,3.2,17,Math.PI/2,{vertical:!0,fg:"#fff3c4",bg:"#c01e1e",glow:"#ffe08a",fs:72}).clone();S.rotation.y=0,S.position.set(-12.5,15,-358.5),S.scale.set(.5,1,1),i.root.add(S);let M=Pe("#3f4a3c");for(let w=-402;w<=e[3];w+=18)for(let F of[91,109])rt(i,F-.5,w-.5,F+.5,w+.5,0,6,M);rt(i,92,-409,108,e[3],6,6.8,M);for(let w=e[0];w<=92;w+=18)for(let F of[-411,-393])rt(i,w-.5,F-.5,w+.5,F+.5,0,6,M);rt(i,e[0],-410,92,-394,6,6.8,M);let T=Pe("#c9ced6");for(let w=0;w<4;w++){let F=60+w*15;rt(i,95.5,F,99.5,F+14.2,6.8,10.3,T),He(i,new ze(4.05,.9,13.6),Pe("#2a3440"),97.5,9.1,F+7.1)}let _=new Yt({map:H1("#e9e6dc","#a9a59a",6)});_.map.repeat.set(4,22);for(let w of[-140,-84])He(i,new Ze(16,16,179,20),_,w,89.5,-715),i.addBox(w-13,-728,w+13,-702,179),i.mapRect(w-16,-731,w+16,-699,"#2b3240");let y=[[22,-738,82,-668,100],[28,-732,76,-674,220],[34,-726,70,-680,360]],b=0;for(let[w,F,K,G,q]of y)i.boxMesh(w,F,K,G,b,q,"#a8b4c0","glass"),b=q;He(i,new Ze(.8,1.4,63,6),Pe("#ccd"),52,391,-703),i.mapBuilding(22,-738,82,-668);let P="#f4f1e8";i.building(122,-735,186,-665,62,{color:P,style:"masonry",setback:!1,rooftop:!1}),i.boxMesh(160,-712,182,-690,62,110,P,"masonry"),i.boxMesh(164,-708,178,-694,110,124,P,"flat"),He(i,new Ze(3,5,10,8),Pe(P),171,129,-701);let R=$t(64,64,w=>{w.fillStyle="#fff",w.beginPath(),w.arc(32,32,30,0,7),w.fill(),w.strokeStyle="#222",w.lineWidth=3,w.stroke(),w.beginPath(),w.moveTo(32,32),w.lineTo(32,12),w.moveTo(32,32),w.lineTo(46,38),w.stroke()},!1);for(let[w,F,K]of[[171,-689.9,0],[171,-712.1,Math.PI],[182.1,-701,Math.PI/2],[159.9,-701,-Math.PI/2]]){let G=new je(new ri(4,20),new Tt({map:R}));G.position.set(w,100,F),G.rotation.y=K,i.root.add(G)}i.building(122,-800,186,-742,52,{color:P,style:"masonry",setback:!1});let N="#d9cdb0";i.building(216,-790,270,-702,112,{color:N,style:"masonry",setback:!1,rooftop:!1}),i.boxMesh(230,-760,256,-732,112,132,N,"masonry");for(let[w,F]of[[230,-760],[256,-760],[230,-732],[256,-732],[243,-760],[243,-732],[230,-746],[256,-746]])i.boxMesh(w-1.2,F-1.2,w+1.2,F+1.2,112,140,N,"flat",{collide:!1}),dh(i,w,F,2.4,140,6,Pe(N));i.plaza(216,-698,272,-662,"#c9c1b0",5,"#c9c1b0"),i.building(318,-800,360,-700,191,{color:"#e2d7bf",style:"masonry",setbackChance:1});let C=[[214,-302,642,201],[214,210,642,520],[118,-290,182,-213],[216,-490,410,-420],[430,-560,642,-310],[-46,-390,-14,-330],[-160,-740,-60,-690],[20,-740,84,-665],[118,-805,190,-660],[214,-800,275,-660],[310,-805,365,-695]],U=(w,F,K,G,q,Q,re={})=>{C.some(Ce=>Ce[0]<=w+1&&Ce[2]>=K-1&&Ce[1]<=F+1&&Ce[3]>=G-1)||i.block(w,F,K,G,{hMin:q,hMax:Q,lot:[18,36],depth:30,avoid:(Ce,Z,pe,Re)=>C.some(Ge=>_0([Ce,Z,pe,Re],Ge)),...re})};Af(t,n,(w,F,K,G,q,Q)=>{let re=(K+q)/2;if(re>214){Q<-302&&U(K,G,q,Q,40,160);return}U(K,G,q,Q,re>150?35:45,re>150?110:230,{people:re>150?90:40})}),Af(a,s,(w,F,K,G,q,Q)=>{let re=(K+q)/2;re>420||U(K,G,q,Q,30,re>150&&re<300?140:180,{people:re>150&&re<260?70:30})}),i.block(434,-1170,598,-1018,{hMin:40,hMax:200}),i.block(434,-995,598,-876,{hMin:40,hMax:180}),i.block(434,-856,598,-680,{hMin:30,hMax:170}),i.park(423+mn,-290+mn,598-mn,191-mn,{trees:45,people:14,color:"#6ba851"}),i.rect(450,-240,570,-80,.04,"#9aa3ab",!1),i.park(334,210,598,520,{trees:40,people:10}),i.park(214,402,330,520,{trees:10,people:4});for(let w=-1170;w<500;w+=14)w>r[0]-4&&w<r[1]+4||(i.prop("tree",183,w,0,.75),(w<-310||w>400)&&i.prop("tree",219,w,0,.75));i.lamps(186-.1,-1170,216,-660,34),i.lamps(186,-560,216,500,34);for(let[w,F]of t.slice(0,4))i.parkCars(w-F/2,-545,w+F/2,500,.22);for(let[w,F]of n.slice(1,7))i.parkCars(e[0],w-F/2,185,w+F/2,.22);let I=[[0,0,442],[1,0,368],[2,0,270],[0,1,442],[1,1,442],[2,1,330],[0,2,270],[1,2,368],[2,2,207]];for(let[w,F,K]of I)i.boxMesh(-830+w*23,330+F*23,-830+(w+1)*23,330+(F+1)*23,0,K,"#2a2c30","glass",{collide:!1});for(let w of[12,36])He(i,new Ze(.8,1.2,85,6),Pe("#eee"),-830+w,484,352);He(i,new Ze(20,33,344,4),Pe("#2a2a2e"),201,172,-1820,0,Math.PI/4,0);for(let w of[-6,6])He(i,new Ze(.6,1,90,6),Pe("#ddd"),201+w,389,-1820);He(i,new ze(1e3,6,55),Pe("#c9b79c"),1250,3,-1055);let O=He(i,new sn(30,.9,6,40),Pe("#e8e8e8"),1e3,38,-1055,0,Math.PI/2,0);for(let w=0;w<12;w++)He(i,new Ze(.3,.3,60,4),Pe("#e8e8e8"),1e3,38,-1055,w*Math.PI/12,0,0);return O.userData.dynamic=!0,i.anim.push(w=>{O.rotation.x=w*.05}),uh(i,e,600,160,30,230,i.cfg.palette.masonry.concat(i.cfg.palette.glass),[[680,-3e3,3e3,3e3]]),{spawn:[243,0,-675,0],goal:{pos:l.coil,label:"Gravity coil"},log:l.bean,hums:{places:[{id:"bridge",name:"The bridge tower",pos:[218,9,-580],line:ba.bridge},{id:"palace",name:"The PALACE roof",pos:[-30,21,-360],line:ba.palace},{id:"train",name:"The L train",pos:[97.5,10.3,97],line:ba.train},{id:"lake",name:"The lakefront",pos:[660,.05,-100],line:ba.lake}],gate:{id:"portal",name:"The Portal",pos:[262,0,-215],r:11,ring:{pos:[262,6.6,-215],ry:.35,radius:4.2},star:[.8,.46,.42],line:ba.portal}},hunters:[{route:[[200,260],[200,350]]},{route:[[210,345],[210,265]]},{route:[[200,300],[210,320]]},{route:[[286,58],[286,142]]},{route:[[214,-498],[214,-432],[188,-432],[188,-498]]},{route:[[306,-195],[240,-195],[240,-165],[306,-165]]},{route:[[20,-412],[-60,-412]]}],checkpoints:[[243,0,-675],[201,0,-540],[218,0,-390],[220.5,0,-236.1],[262.5,0,-70],[290,0,100],[247.5,0,207.5],[185.7,2.4,309.8]]}}function V1(i){let e=i.bounds,t=C=>-(C-42)*80.6,n=[[-810,30],[-560,28],[-280,30],[0,30],[128,24],[254,40]],s=[];for(let C=55;C>=39;C--)s.push([t(C),C===42?30:18,C]);let r=s.map(C=>[C[0],C[1]]),a=[[-386,280],[-560,-322],[-741,-1080]],o=C=>C>-322?-(386+(280-C)/602*174):-(560+(-322-C)/758*181);for(let[C,U]of n)C===254?(Ki(i,C,U,e[1],-255),Ki(i,C,U,14,e[3])):Ki(i,C,U,e[1],e[3]);for(let[C,U,I]of s){let O=[[e[0],e[2]]];if(I===41){Fi(i,C,U,e[0],-295),Fi(i,C,U,15,e[2]);continue}if(I>=43&&I<=45){Fi(i,C,U,e[0],190);continue}for(let[w,F]of O)Fi(i,C,U,w,F)}i.roadSeg(a[0][0],a[0][1],a[1][0],a[1][1],24,{color:"#8f8a86",map:"#b7aaa0",paint:!1}),i.roadSeg(a[1][0],a[1][1],a[2][0],a[2][1],22),i.roadSeg(-386,280,-430,152,22),mh(i,n.filter(([C])=>C<200),r);for(let C=10;C>-400;C-=34){let U=o(C);i.plaza(U-11,C-16,U+11,C+16,null,9)}let l={};i.park(-261,19,-110,148,{trees:40,people:30,color:"#5f9a46",avoid:[[-230,45,-140,125]]}),i.rect(-230,45,-140,125,.04,"#6fb354",!1);let c=Pe("#ece6d9"),h=Pe("#d6cebe");rt(i,-100,26,-22,146,0,24,c),rt(i,-62,60,-22,112,24,30,h),i.mapBuilding(-100,26,-22,146);for(let C=50;C<=122;C+=6)rt(i,-21,C-.7,-19.5,C+.7,2,20,c);rt(i,-21,44,-15,128,0,2,h);for(let C of[56,116])rt(i,-14,C-2,-10,C+2,0,2.5,h),He(i,new ze(1.6,1.6,3.6),Pe("#e2dccd"),-12,3.3,C),He(i,new ht(1,8,6),Pe("#e2dccd"),-12,4.2,C-1.6);i.plaza(-18,30,-16,140,null,8),i.building(-335,-70,-297,-18,366,{color:"#c8d6df",style:"glass",setbackChance:1});let u=i.building(-540,-62,-500,-17,111,{color:"#9aa0a6",style:"masonry",setback:!1,rooftop:!1});wf(i,u,4,14,100,3,[0,2,3]),He(i,new Ze(.4,.5,18,6),Pe("#ccc"),-520,120,-40),He(i,new Si(2,1),new Tt({color:"#cfe8ff"}),-520,124,-40);let f=new Yt({color:"#d0202c",emissive:"#6a0010"});for(let C=0;C<7;C++)rt(i,-578,-372-C*3.6,-560,-368-C*3.6-3.6+3.6,0,.55*(C+1),f);l.tkts=[-569,4.2,-394],Ki(i,-150,12,t(51)+9,t(48)-9,{color:"#8f8a86",paint:!1});let d="#cfc5b0",p=i.building(-262,-626,-160,-590,259,{color:d,style:"masonry",setback:!1,rooftop:!1});i.boxMesh(-262,-632,-160,-584,0,60,d,"masonry"),i.boxMesh(-250,-623,-170,-593,259,266,d,"flat"),i.building(-80,-632,-18,-614,28,{color:d,style:"masonry",setback:!1}),i.building(-80,-596,-18,-578,28,{color:d,style:"masonry",setback:!1}),i.rect(-80,-612,-18,-598,.04,"#6fa055",!1),i.plaza(-80,-611,-18,-599,null,14),i.rect(-142,-630,-92,-580,.04,"#dfeef6","#dfeef6"),i.plaza(-140,-628,-94,-582,null,22);for(let C=0;C<26;C++){let U=C/26*Math.PI*2;i.prop("flag",-117+Math.cos(U)*29,-605+Math.sin(U)*29,U,1,0,["#e8242c","#2f5fa8","#f2c230","#2fa85f","#ffffff","#7a3fb8"][C%6])}let x=new rn({color:"#d4a52c",metalness:.9,roughness:.3});i.reflective.push(x),rt(i,-146,-610,-140,-600,0,3,Pe("#8a8a8a")),He(i,new Si(1.6,1),x,-143,4.4,-605,0,0,0,1.4,.7,1),He(i,new sn(3.5,.18,6,24),x,-143,4.5,-605,0,Math.PI/2,0);let m=Pe("#1f5a2e");for(let C=0;C<5;C++)He(i,new ai(7-C*1.2,7,10),m,-152,4+C*4.2,-605);He(i,new Ze(1,1.2,3,8),Pe("#5a3a2a"),-152,1.5,-605),i.addBox(-155,-608,-149,-602,24);let g=[];for(let C=0;C<90;C++){let U=Math.random(),I=(1-U)*6.6+.3,O=Math.random()*6.28;g.push(new ht(.22,4,3).translate(-152+Math.cos(O)*I,2+U*22,-605+Math.sin(O)*I))}for(let C of g)He(i,C,Yi(["#ffd84a","#ff4a4a","#5ef0ff","#ffffff"][Math.floor(Math.random()*4)])).castShadow=!1;He(i,new Ds(1.4),Yi("#fff2a8"),-152,25.5,-605),l.crystal=[-117,.6,-605],rt(i,-16,-694,-8,-686,0,3,Pe("#7a7a7a")),He(i,new ze(1.6,4,1.2),x,-12,5,-690);for(let C=0;C<3;C++)He(i,new sn(3,.15,6,24),x,-12,9.5,-690,C*1.05,C*.6,0);i.building(-265,-717,-200,-655,30,{color:"#c9b29a",style:"masonry",setback:!1,rooftop:!1}),He(i,new ze(1.5,1.2,50),Yi("#ff2a3a"),-266,6,-686),vs(i,"ROCKET CITY",-266.2,16,-660,3.4,18,-Math.PI/2,{vertical:!0,fg:"#ff3344",bg:"#140508",glow:"#ff4455",fs:64});let v=Pe("#ebe6da");rt(i,36,-712,106,-659,0,33,v),i.mapBuilding(22,-712,106,-659);let S=new ir;S.moveTo(-26,0),S.lineTo(26,0),S.lineTo(0,14),S.lineTo(-26,0),He(i,new sa(S,{depth:70,bevelEnabled:!1}),Pe("#7d8a86"),36,33,-685.5,0,Math.PI/2,0);for(let C of[-707,-664])rt(i,22,C-5,34,C+5,0,62,v),dh(i,28,C,9,62,40,v);rt(i,22,-697,34,-674,0,30,v);let M=Pe("#d8cbb0");rt(i,196,-150,312,-16,0,32,M),i.mapBuilding(196,-150,312,-16);let T=$t(256,128,C=>{C.fillStyle="#d8cbb0",C.fillRect(0,0,256,128),C.fillStyle="#3a4a58";for(let U=0;U<3;U++)C.beginPath(),C.moveTo(22+U*78,120),C.lineTo(22+U*78,50),C.arc(55+U*78,50,33,Math.PI,0),C.lineTo(88+U*78,120),C.fill();C.fillStyle="#e8d070",C.beginPath(),C.arc(128,20,12,0,7),C.fill()},!1),_=new je(new zn(100,30),new Yt({map:T}));_.position.set(254,15,-15.8),i.root.add(_),He(i,new ze(20,7,4),Pe("#6f8a6a"),254,35,-18),i.building(212,-240,296,-168,246,{color:"#b9b4aa",style:"glass",setback:!1});let y=[[-35,610,95,680,85],[-20,620,80,670,200],[0,630,60,660,320],[15,637,45,653,350]],b=0;for(let[C,U,I,O,w]of y)i.boxMesh(C,U,I,O,b,w,"#c9bfa6","masonry",{collide:!1}),b=w;He(i,new Ze(.8,2.5,60,6),Pe("#ddd"),30,380,645);let P=[[365,-10,415,40,180],[372,-3,408,33,230],[378,3,402,27,255]];b=0;for(let[C,U,I,O,w]of P)i.boxMesh(C,U,I,O,b,w,"#c7ccd2","masonry",{collide:!1}),b=w;for(let C=0;C<5;C++)He(i,new Ze(10-C*2,11-C*2,9,8),new rn({color:"#d8dde4",metalness:.9,roughness:.3}),390,259+C*8,15);He(i,new Ze(.3,1.2,40,6),Pe("#ddd"),390,318,15);let R=[[-265,15,-10,161],[-345,-75,-290,-10],[-545,-65,-495,-12],[-582,-405,-556,-366],[-265,-642,-15,-572],[-268,-720,-195,-650],[18,-717,112,-654],[190,-255,320,-10]],N=(C,U,I,O)=>{for(let w of[U,(U+O)/2,O]){let F=o(w);if(F>C-13&&F<I+13)return!0}return!1};Af(n,r,(C,U,I,O,w,F)=>{let K=I<-270&&w>-560&&O>-420&&F<30,G=I>-280&&w<0&&O>-730&&F<-480,q=i.block(I,O,w,F,{hMin:K?30:35,hMax:G?150:K?180:210,lot:[16,30],depth:28,skew:1.4,lowChance:.1,avoid:(Q,re,Ce,Z)=>R.some(pe=>_0([Q,re,Ce,Z],pe))||N(Q,re,Ce,Z),color:G?d:void 0,people:K?80:40});K&&q.forEach((Q,re)=>wf(i,Q,2,7,48,re*3))});for(let[C,U]of n)i.parkCars(C-U/2,e[1],C+U/2,e[3],.22,["#f2c230","#f2c230","#f2c230","#2a2a2a","#e8e8e8","#3a4a6a"]);for(let[C,U]of n)i.lamps(C-U/2-1,e[1],C+U/2+1,e[3],40);return uh(i,e,700,260,60,280,i.cfg.palette.masonry.concat(i.cfg.palette.glass),[[-60,600,110,700],[355,-20,425,50]]),{spawn:[-790,0,150,Math.PI/2],goal:{pos:l.crystal,label:"Nav crystal"},log:l.tkts,checkpoints:[[-790,0,150],[-667.5,0,84],[-545,0,18],[-557,0,-187],[-569,3.85,-392],[-415.3,0,-392],[-262,0,-380],[-137,0,-492.5],[-12,0,-605]]}}var _r=["#f7c6d0","#bfe8e0","#fde2a6","#cfe0f8","#f9d1b0","#e3d4f3","#ffffff","#c8f0d0","#ffd6e8","#fff1c1"],g0=["#ff4fb8","#3ff0ff","#ffd84a","#7cff6a","#ff6a3a","#b67aff"],x0=["OCEAN VIEW","STARLITE","THE PALMS","CORAL","FLAMINGO","TROPICS","SEA BREEZE","MOONGLOW","PELICAN","SUNRISE","NAUTILUS","BLUE WAVE","COMET","SAND DOLLAR","MERMAID"];function X1(i,e,t,n,s,r,a){let o=_r[a%_r.length],l=g0[a%g0.length];i.building(e,t,n,s,r,{color:o,style:"masonry",setback:!1,rooftop:!1});for(let u=4;u<r-1;u+=3.4)i.boxMesh(n,t+1,n+.9,s-1,u,u+.25,"#ffffff","flat",{collide:!1});let c=(t+s)/2;i.boxMesh(n-1,c-1.2,n+1.4,c+1.2,0,r+5,o,"flat");let h=x0[a%x0.length];vs(i,h,n+1.45,r/2+2.5,c,1.9,Math.min(r+3,h.length*1.4),Math.PI/2,{vertical:!0,fg:l,bg:"#1a1020",glow:l,fs:56,pad:8}),He(i,new ze(.25,.25,s-t-2),Yi(l),n+.2,r+.1,c).castShadow=!1,He(i,new ze(.25,.25,s-t-2),Yi(l),n+.95,4.3,c).castShadow=!1}function W1(i,e,t,n,s){let r=Pe("#e8e2d6");for(let[l,c]of[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]])rt(i,e+l-.12,t+c-.12,e+l+.12,t+c+.12,0,1.9,r);rt(i,e-1.8,t-2.2,e+1.8,t+2.2,1.9,2.1,Pe("#d8d0c0"));let a=$t(128,64,l=>{let c=n.length;n.forEach((h,u)=>{l.fillStyle=h,l.fillRect(0,u*64/c,128,64/c+1)}),l.fillStyle="rgba(255,255,255,.85)",l.fillRect(48,22,32,20)},!1),o=new je(new ze(3,2.4,3),new Yt({map:a}));o.position.set(e,3.3,t),o.castShadow=!0,i.root.add(o),i.addBox(e-1.5,t-1.5,e+1.5,t+1.5,4.5,2.1),He(i,new ze(3.6,.25,3.6),Pe(n[0]),e,4.6,t,0,0,.12);for(let l=0;l<4;l++)rt(i,e-2.2-(l+1)*1.1,t-.8,e-1.8-l*1.1,t+.8,0,1.9-l*.45,Pe("#d8d0c0"));i.mapRect(e-2,t-2,e+2,t+2,n[0])}function q1(i){let e=i.bounds,t=f=>-(f-5)*155,n=[];for(let f=5;f<=17;f++)n.push([t(f),f===5?26:f===17?24:16,f]);let s=-1470,r=-1780,a=[[-600,14],[-520,12],[-445,12],[-370,12],[-290,20],[-115,18],[0,14]];i.waterRect(262,-4e3,4e3,4e3,"#2fa0b8"),i.rect(88,e[1],262,e[3],.02,"#f0dfb4","#ecd9a8"),i.rect(256,e[1],262,e[3],.035,"#d9c79a",!1),i.park(11,t(15)+8,86,40,{trees:0,plaza:!1,color:"#76b25a"}),i.rect(70,e[1],80,40,.04,"#e6d9c0","#e6d9c0");for(let f=30;f>t(15);f-=12)i.prop("palm",20+i.rand(-3,3),f,i.rand(0,6),i.rand(.9,1.2)),i.R()<.6&&i.prop("palm",55+i.rand(-8,8),f+6,i.rand(0,6),i.rand(.9,1.3));i.plaza(12,t(15)+10,86,30,null,26);for(let[f,d]of a)f===0?Ki(i,f,d,t(15)-8,e[3]):f===-370?Ki(i,f,d,e[1],t(12)):Ki(i,f,d,e[1],e[3]);for(let[f,d,p]of n)Fi(i,f,d,e[0],p<=15?7:-106);i.rect(-600,r-12,-298,r+12,.04,"#e9e2d4","#e9e2d4"),i.plaza(-596,r-10,-302,r+10,null,46);for(let f=-590;f<-300;f+=14)i.prop("palm",f,r,i.rand(0,6),.9);i.rect(-438,s-7,-298,s+7,.04,"#e8b4a0","#e8b4a0"),i.plaza(-436,s-6,-300,s+6,null,16),mh(i,a,n.map(f=>[f[0],f[1]]));for(let f=20;f>e[1]+20;f-=9)i.R()<.55&&i.prop("umbrella",i.rand(110,240),f,0,1,0,i.pick(["#ff6a8a","#3fb8ff","#ffd84a","#ffffff","#7cff6a","#ff8a3a"]));for(let f=0;f>e[1];f-=90)i.plaza(100,f-40,250,f,null,9);let o=["#e8242c","#ff8a1a","#ffd84a","#2fa85f","#2f5fa8","#7a3fb8"],l=[["#ffb3c6","#ffffff"],["#7fe3d8","#ffd84a"],["#ffd84a","#ff6a3a"],["#b7a4ff","#ffffff"],["#3fb8ff","#ff6a8a"],["#7cff6a","#2f5fa8"],["#ff8a3a","#ffffff"]];for(let f=5;f<=16;f++)W1(i,172,t(f)-20,f===12?o:l[f%l.length],f);let c=$t(256,64,f=>{f.fillStyle="#fbfbf7",f.fillRect(0,0,256,64),f.fillStyle="#2a6fa8",f.fillRect(0,52,256,8);for(let d=0;d<7;d++)f.beginPath(),f.arc(20+d*36,28,10,0,7),f.fill()},!1),h=new je(new ze(22,7,30),[new Yt({map:c}),new Yt({map:c}),Pe("#f2f2ee"),Pe("#f2f2ee"),new Yt({map:c}),new Yt({map:c})]);h.position.set(52,3.5,t(10)),h.castShadow=!0,i.root.add(h),i.addBox(41,t(10)-15,63,t(10)+15,7),i.mapBuilding(41,t(10)-15,63,t(10)+15),He(i,new Ze(4,4,9,16),Pe("#f6f6f2"),63,4.5,t(10)),i.addBox(60,t(10)-4,67,t(10)+4,9),He(i,new ze(.4,.4,30),Yi("#3ff0ff"),63.3,7.1,t(10)).castShadow=!1;let u=0;for(let f=0;f<n.length-1;f++){let d=n[f][0]-n[f][1]/2-mn,p=n[f+1][0]+n[f+1][1]/2+mn,x=n[f][2];for(let m=0;m<a.length-1;m++){let g=a[m][0]+a[m][1]/2+mn,v=a[m+1][0]-a[m+1][1]/2-mn;if(a[m][0]===-115){if(x>=15){i.block(g,p,90,d,{hMin:25,hMax:80,color:void 0,palette:_r,lot:[30,50],depth:40});continue}for(let y=p;y<d-6;){let b=Math.min(i.rand(22,36),d-y);if(b<10)break;X1(i,v-30,y+.8,v,y+b-.8,i.rand(11,18),u++),i.R()<.8&&i.building(g,y+1,v-34,y+b-1,i.rand(9,26),{color:i.pick(_r),style:"masonry",setback:!1}),y+=b}i.loops.push({r:[g-2.5,p-2.5,v+2.5,d+2.5],n:120});for(let y=p+4;y<d-4;y+=7)i.R()<.6&&i.prop("umbrella",v+3.2,y,0,.7,0,i.pick(["#ffffff","#ff6a8a","#3fb8ff","#ffd84a"]));i.plaza(v+1,p,v+4,d,null,6);continue}if(a[m+1][0]===0)continue;let S=p<s+20&&d>s-20||p<r+30&&d>r-30,M=a[m][0]===-290;if(p<r&&d>r&&g<-298){i.block(g,p,v,r-12-mn,{hMin:7,hMax:16,palette:_r,color:void 0,lot:[14,24],depth:24,people:30}),i.block(g,r+12+mn,v,d,{hMin:7,hMax:16,lot:[14,24],depth:24,people:30});continue}if(p<s&&d>s&&g<-298&&v>-440){i.block(g,p,v,s-7-mn,{hMin:8,hMax:12,color:"#f2b8a4",lot:[12,20],depth:20}),i.block(g,s+7+mn,v,d,{hMin:8,hMax:12,color:"#f7c9b0",lot:[12,20],depth:20});continue}let T=M?30:a[m][0]===-600||a[m][0]===-520?14:16;i.block(g,p,v,d,{hMin:M?9:7,hMax:T,lot:M?[18,32]:[14,22],depth:M?30:20,color:S?"#f4bba6":void 0,people:M?60:20,lowChance:.3}).forEach(y=>{y.h<16&&i.R()<.35&&i.prop("palm",i.rand(y.x0,y.x1),y.z1+2.5,i.rand(0,6),.8)})}}i.lamps(-8,e[1],8,e[3],30);for(let[f,d]of a.slice(0,6))i.parkCars(f-d/2,e[1],f+d/2,e[3],.18,["#ff6a8a","#3fb8ff","#ffffff","#ffd84a","#2a2a2a","#b7a4ff","#7fe3d8"]);return uh(i,e,500,90,25,140,_r,[[262,-4e3,4e3,4e3]]),{spawn:[40,0,-15,Math.PI],goal:{pos:[172,4.75,t(12)-20],label:"Power core"},log:[52,9.3,t(10)],checkpoints:[[40,0,-15],[17.5,0,-240],[-5,0,t(8)],[37.5,0,-605],[80,0,t(10)+30],[140,0,t(11)],[140,0,t(12)]]}}function y0(i,e){for(let t=0;t<e;t++){let n=i.rand(i.bounds[0],i.bounds[2]),s=i.rand(i.bounds[1],i.bounds[3]);i.props.sage=i.props.sage||[],i.props.sage.push({x:n,y:0,z:s,rot:i.rand(0,6),s:i.rand(.6,1.4)})}for(let t=0;t<e/8;t++)i.prop("joshua",i.rand(i.bounds[0],i.bounds[2]),i.rand(i.bounds[1],i.bounds[3]),i.rand(0,6),i.rand(.8,1.4));for(let t=0;t<e/10;t++){let n=i.rand(i.bounds[0],i.bounds[2]),s=i.rand(i.bounds[1],i.bounds[3]),r=i.rand(.6,2.2);i.prop("rock",n,s,i.rand(0,6),r),i.addBox(n-r,s-r*.8,n+r,s+r*.8,r*.7)}m0(i,0,0,1300,1900,34,["#b48a6a","#9a7a66","#a8826e","#8a6e62","#c29a76"])}function Y1(i){y0(i,900);let e=[[-900,-260],[900,240]];i.roadSeg(e[0][0],e[0][1],e[1][0],e[1][1],11,{color:"#4a4a4e"});let t=o=>-260+(o+900)/1800*500;i.roadSeg(-120,t(-120),-200,520,8,{color:"#b89c74",map:"#c9b08a",paint:!1}),i.roadSeg(-200,520,-250,690,8,{color:"#b89c74",map:"#c9b08a",paint:!1});let n=Pe("#8a5a3a");rt(i,-40,t(-40)-48,4,t(-40)-26,0,4.4,n),i.mapBuilding(-40,t(-40)-48,4,t(-40)-26),He(i,new ze(46,.4,24),Pe("#6a4a32"),-18,4.6,t(-40)-37),vs(i,"EARTHLINGS WELCOME",-18,6.6,t(-40)-25.6,14,2.2,0,{fg:"#ffe9a0",bg:"#3a2412",fs:56,glow:"#ffcc55"}),i.plaza(-50,t(-40)-24,20,t(-40)-8,"#b5a080",16,"#b5a080"),rt(i,10,t(10)-22,13,t(10)-14,0,2.6,Pe("#c8c4b8")),He(i,new Ze(.2,.2,9,6),Pe("#444"),11.5,5,t(10)-12,-.6,0,0),fh(i,11.5,6.6,t(10)-7,3,.3,{lights:"#ffd84a"});for(let o=0;o<12;o++){let l=i.rand(30,320),c=t(l)-i.rand(30,160),h=i.rand(5,9),u=i.rand(14,20);rt(i,l,c,l+h,c+u,0,3.3,Pe(i.pick(["#e8e4da","#d9d2c2","#c9c2b0","#e2dccd"]))),i.mapBuilding(l,c,l+h,c+u),i.loops.push({r:[l-3,c-3,l+h+3,c+u+3],n:2})}for(let o=0;o<10;o++)i.prop("car",i.rand(-48,15),t(0)-i.rand(10,22),i.rand(0,6),1,0,i.pick(["#e8e8e8","#8a4a2a","#3a4a6a","#c8b070"]));let s=180,r=t(180)-12;rt(i,s-3.2,r-.2,s-2.8,r+.2,0,3.4,Pe("#555")),rt(i,s+2.8,r-.2,s+3.2,r+.2,0,3.4,Pe("#555")),vs(i,"EXTRATERRESTRIAL HWY",s,3.6,r+.25,7,1.6,0,{fg:"#fff",bg:"#5a3a22",fs:54,lit:!1,border:"#fff"}),vs(i,"EXTRATERRESTRIAL HWY",s,3.6,r-.25,7,1.6,Math.PI,{fg:"#fff",bg:"#5a3a22",fs:54,lit:!1,border:"#fff"});for(let o=-780;o<=780;o+=40)rt(i,o-.15,519.85,o+.15,520.15,0,1.6,Pe("#ff7a1a"));for(let o of[-420,-320,-80,40])vs(i,"RESTRICTED AREA  NO TRESPASSING",o,1.8,518,6,1.4,Math.PI,{fg:"#c01818",bg:"#f2efe6",fs:40,lit:!1,border:"#c01818"});for(let o=-350;o<=-50;o+=4)Math.abs(o+200)>6&&rt(i,o-2,519.9,o+2,520.1,0,2.9,Pe("#9aa0a6"));i.mapRect(-350,519,-50,521,"#9aa0a6"),rt(i,-192,505,-184,512,0,3,Pe("#d8d2c2")),i.prop("car",-170,470,.8,1,0,"#f2f2f2"),i.prop("car",120,470,-.4,1,0,"#f2f2f2"),i.plaza(-185,470,-150,500,null,3),i.plaza(110,455,135,485,null,2),i.poly(Array.from({length:16},(o,l)=>[520+Math.cos(l/16*6.283)*9,-560+Math.sin(l/16*6.283)*9]),.03,"#9c7c5a","#9c7c5a");for(let o=0;o<14;o++){let l=o/14*6.283;i.prop("rock",520+Math.cos(l)*16,-560+Math.sin(l)*16,l,i.rand(.6,1.1))}i.poly([[-330,640],[-170,640],[-150,760],[-350,760]],.03,"#c4a67e","#c4a67e");let a=fh(i,-250,1.5,700,9,.22,{lights:"#3a5a60"});return i.addBox(-258,692,-242,708,3.2),{spawn:[520,0,-560,Math.PI*.85],goal:{pos:[-250,.5,688],label:"The ship",radius:13},hunters:[{route:[[-296,656],[-204,656]]},{route:[[-250,726],[-250,648]]}],log:[180,0,t(180)-9],checkpoints:[[520,0,-560],[255,0,-293.4],[7.3,0,-16.8],[-85,0,136.6],[-160,0,300],[-200,0,490]],ship:a}}function K1(i){y0(i,600),i.poly([[-760,-760],[760,-760],[700,-260],[200,-180],[-500,-230],[-760,-300]],.025,"#e2d8c2","#e2d8c2"),i.road(-30,-680,30,640,{color:"#3a3a3e",paintColor:"#f2f2f2"});for(let l=-670;l<640;l+=30)for(let c of[-30.5,30.5])He(i,new ze(.6,.3,.6),Yi(l<-600?"#3aff6a":"#fff2c8"),c,.2,l).castShadow=!1;i.road(-200,-40,-30,-20,{paint:!1}),i.road(-200,180,-30,200,{paint:!1}),i.road(-560,-40,-200,420,{color:"#4a4a4e",paint:!1});let e=Pe("#d8dbe0"),t=Pe("#9aa2ac"),n=[];for(let l=0;l<6;l++){let c=-20+l*70,h=-190,u=-130;rt(i,h,c,u,c+50,0,18,e),i.mapBuilding(h,c,u,c+50),He(i,new zn(44,15),t,u+.1,7.5,c+25,0,Math.PI/2,0),vs(i,String(13+l),u+.2,16,c+25,5,2.6,Math.PI/2,{fg:"#1a1a1a",bg:"#d8dbe0",fs:80,lit:!1}),n.push([h,c])}for(let l=0;l<4;l++){let c=40+l*90;i.building(-330,c,-240,c+50,i.rand(10,18),{color:"#cbbf9f",style:"masonry",setback:!1}),i.loops.push({r:[-333,c-3,-237,c+53]})}for(let l=0;l<3;l++){let c=-40+l*80;i.building(-520,c,-440,c+40,12,{color:"#bfb59a",style:"masonry",setback:!1})}rt(i,-110,470,-100,480,0,30,Pe("#c9c2b0")),He(i,new ze(14,6,14),new Tt({color:"#3a9a7a"}),-105,33,475),i.addBox(-112,468,-98,482,36,30);for(let[l,c]of[[220,80],[260,300]]){rt(i,l-1,c-1,l+1,c+1,0,12,Pe("#9aa0a6"));let h=He(i,new ht(7,16,8,0,Math.PI*2,0,Math.PI/3),Pe("#e8e8e8",{side:ln}),l,14,c,-1.1,0,0);h.userData.dynamic=!0,i.anim.push(u=>{h.rotation.y=u*.4})}let s=new Tt({color:"#fff2c8",transparent:!0,opacity:.32,depthWrite:!1,blending:Pn}),r=new Tt({color:"#fff2c8",transparent:!0,opacity:.08,depthWrite:!1,blending:Pn,side:ln}),a=[[-125,0],[-125,140],[-125,280],[-125,420],[60,-380],[180,-380],[60,-480],[180,-480],[120,-330],[-220,300],[-60,520]];for(let[l,c]of a){i.prop("flood",l,c,0);let h=new je(new ri(16,24),s);h.rotation.x=-Math.PI/2,h.position.set(l,.08,c+6),i.root.add(h);let u=new je(new ai(16,9,20,1,!0),r);u.position.set(l,4.5,c+4),i.root.add(u)}let o=fh(i,120,2.2,-430,9,.02,{lights:"#3ff0ff"});i.addBox(111,-439,129,-421,3.4);for(let l=0;l<6;l++){let c=l/6*6.283,h=120+Math.cos(c)*34,u=-430+Math.sin(c)*34;rt(i,h-4,u-3,h+4,u+3,0,3,Pe("#f2f2ee"))}i.plaza(80,-470,160,-390,null,26);for(let l=0;l<14;l++)i.prop("car",i.rand(-520,-350),i.rand(-60,420),i.rand(0,6),1,0,i.pick(["#f2f2f2","#2a2a2a","#6f7a52"]));return i.plaza(-200,-40,-40,420,null,26),i.plaza(-120,440,-60,520,null,8),{spawn:[380,0,740,Math.PI*1.15],goal:{pos:[120,.5,-418],label:"The ship",radius:14},log:[-160,18.4,375],checkpoints:[[380,0,740],[160,0,650],[-60,0,560],[-85,0,380],[-110,0,200],[-35,0,0],[40,0,-200]],ship:o}}var ph={masonry:["#c9b9a0","#b8a68c","#a8977f","#d6c8b0","#9b8a76","#c2b5a5","#8d7b6a","#d8d0c4","#b3a18a","#7f6d5d"],glass:["#8fb0c8","#a9bccf","#7f98ad","#b8c8d6","#6d8aa0","#9ab0c0"]},Vn=[{id:"nevada",name:"Nevada",place:"Rachel, NV \xB7 Extraterrestrial Highway",bounds:[-800,-800,800,800],seed:51,groundColor:"#d6b98d",outerGround:"#cfae80",mapGround:"#d6b98d",mapRoad:"#4a4a4e",asphalt:"#4a4a4e",palette:ph,light:{sky:["#2f6fca","#a9cdef","#e5d2ae"],sunDir:[.45,.85,.35],sun:["#fff1d8",2.7],hemi:["#d2e6ff","#b8976a",1.35],fog:"#dbe5ee",fogNear:350,fogFar:2400},civ:{count:34,visR:30,panicMax:40,palette:{shirt:["#e8e8e8","#3a6fd1","#d94c4c","#6f7a52","#f2c230","#8a5a3a"],pants:["#2c3550","#6f6a52","#3b3b3b","#a8956c"]}},build:Y1},{id:"chicago",name:"Chicago",place:"Millennium Park \xB7 Michigan Ave \xB7 the river",bounds:[-460,-1190,720,520],seed:312,groundColor:"#858298",outerGround:"#747188",mapGround:"#c9c6be",mapRoad:"#5b6270",asphalt:"#6a6570",palette:ph,night:!0,winLit:.95,winColor:"#ffc27a",lampHeads:!0,treeTint:[.6,1,3.4],light:{sky:["#4650bc","#dc9484","#a87a94"],sunDir:[-.8,.3,.35],sunDisk:"#000000",sun:["#ffb98a",1.8],hemi:["#a4acff","#9a86a8",3],fog:"#9c82b0",fogNear:220,fogFar:1700},look:{envAt:[201,16,-620],stoneColors:["#cfc6ae","#b3a98f","#d8cdb4","#b6ab9a"]},day:{look:null,groundColor:"#b9b6ae",outerGround:"#a9a69e",asphalt:void 0,night:!1,winLit:0,winColor:void 0,lampHeads:!1,treeTint:null,light:{sky:["#2f6fd0","#9dc8f0","#dfe9f3"],sunDir:[.5,.72,.45],sun:["#fff0d6",2.5],hemi:["#d6e8ff","#8a8a80",1.25],fog:"#c8dcec",fogNear:280,fogFar:1900}},civ:{count:230,visR:22,panicMax:33},build:G1},{id:"nyc",name:"New York",place:"Times Square \xB7 Bryant Park \xB7 Rockefeller Center",bounds:[-870,-1080,330,300],seed:212,waterTowers:.3,groundColor:"#aeaaa4",outerGround:"#9a968f",mapGround:"#bdb9b2",palette:ph,winLit:.35,light:{sky:["#34457f","#ee9f66","#f2bc8c"],sunDir:[-.72,.22,.4],sun:["#ffbe78",2.4],hemi:["#b8c4f0","#8a7a6a",1.75],fog:"#cf9e86",fogNear:220,fogFar:1500},civ:{count:290,visR:20,panicMax:26},build:V1},{id:"miami",name:"Miami",place:"South Beach \xB7 Ocean Drive \xB7 Lincoln Road",bounds:[-640,-1900,300,60],seed:305,groundColor:"#d8d2c4",outerGround:"#cfc6b4",mapGround:"#ddd6c6",palette:{masonry:_r,glass:["#bfe8e0","#cfe0f8","#a8d8e8"]},winLit:.4,light:{sky:["#4a5fa8","#f7a070","#f8c89a"],sunDir:[-.86,.16,.2],sun:["#ffb070",2.4],hemi:["#bcc4f0","#c9a080",1.25],fog:"#f0b898",fogNear:240,fogFar:1700},civ:{count:220,visR:24,panicMax:33,palette:{shirt:["#ff6a8a","#3fb8ff","#ffffff","#ffd84a","#7cff6a","#ff8a3a","#b67aff","#f2f2f2","#2a2a2a"],pants:["#f2f2f2","#2c3550","#d9c7a0","#3fb8ff","#ff6a8a"]}},build:q1},{id:"area51",name:"Area 51",place:"Groom Lake, NV \xB7 after dark",bounds:[-800,-800,800,800],seed:5151,night:!0,winLit:.9,groundColor:"#bfae8c",outerGround:"#b3a280",mapGround:"#bfae8c",mapRoad:"#3a3a3e",asphalt:"#3a3a3e",palette:ph,light:{sky:["#050918","#16204a","#262a44"],stars:!0,moon:"#f2f0ff",moonDir:[.35,.55,-.6],sunDir:[.35,.55,-.6],sunDisk:"#000000",sun:["#a8bcff",1.7],hemi:["#6a7ac0","#5a4a30",1.7],fog:"#121a34",fogNear:160,fogFar:1300},civ:{count:95,visR:24,panicMax:40,palette:{shirt:["#f2f2f2","#f2f2f2","#c8b68a","#6f7a52","#2b3a55"],pants:["#2b2b2b","#6f6a52","#c8b68a"],hair:["#1c1a18","#3b2a1e","#6b6b6b","#c9a36a"]}},build:K1}];function v0(i){for(let t of i.children)t.isGroup&&v0(t);let e=new Map;for(let t of[...i.children])t.isMesh&&(t.updateMatrix(),(e.get(t.material)||e.set(t.material,[]).get(t.material)).push(t));for(let[t,n]of e){if(n.length<2)continue;let s=n.map(o=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return l.applyMatrix4(o.matrix),l}),r=_a(s,!1);if(!r)continue;let a=new je(r,t);a.castShadow=!0,i.add(a);for(let o of n)i.remove(o),o.geometry.dispose()}}var Kt={skin:"#93cf3a",spot:"#5e9b2b",hoodie:"#c8322b",hoodieDark:"#9a231f",stripe:"#f2ebe3",tee:"#efe6da",denim:"#3b4766",denimDark:"#2a3350",glove:"#26262c",shoe:"#f1ece4",shoeDark:"#2d2a2e",shoeRed:"#b8312a",pack:"#6e5641",packDark:"#4a3a2c",glow:"#3ff0ff",brow:"#4a2f1f",eye:"#ffffff",iris:"#262a36",mouth:"#5a1720",tongue:"#e8737a"};function Pt(i,e={}){let t=new rn({color:i,roughness:e.r??.75,metalness:e.m??0,emissiveIntensity:e.ei??1,map:e.map||null});return e.e&&(t.emissive=new oe(e.e)),t}function Le(i,e,t,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=1,u=1){let f=new je(e,t);return f.position.set(n,s,r),f.rotation.set(a,o,l),f.scale.set(c,h,u),f.castShadow=!0,i.add(f),f}function Z1(){return $t(512,256,(i,e,t)=>{i.fillStyle=Kt.skin,i.fillRect(0,0,e,t);let n=(()=>{let s=11;return()=>(s=s*16807%2147483647)/2147483647})();for(let s=0;s<46;s++){let r=Math.pow(n(),1.5)*t*.55,a=n()*e,o=5+n()*11;r>t*.32&&Math.abs(a-e*.25)<e*.12||(i.fillStyle=n()<.5?Kt.spot:"#6aa833",i.globalAlpha=.35+n()*.3,i.beginPath(),i.ellipse(a,r,o*1.3,o,n()*3,0,Math.PI*2),i.fill())}i.globalAlpha=.35,i.fillStyle="#e88b6a";for(let s of[e*.19,e*.31])i.beginPath(),i.ellipse(s,t*.58,20,12,0,0,Math.PI*2),i.fill();i.globalAlpha=1},!1)}function $1(){return $t(64,80,i=>{i.fillStyle=Kt.tee,i.fillRect(0,0,64,80);let e=(t,n,s)=>{i.fillStyle=s,i.fillRect(t*4,n*4,4,4)};for(let t=6;t<=9;t++)for(let n=4;n<=5;n++)e(t,n,"#58c8f0");for(let t=3;t<=12;t++)e(t,6,"#9a5cd6");for(let t=2;t<=13;t++)e(t,7,"#7a3fb8");for(let t=4;t<=11;t++)e(t,8,"#5a2c90");[4,7,10].forEach(t=>e(t,7,"#ffd84a"));for(let t=9;t<=16;t++)for(let n=7-Math.floor((t-9)/2);n<=8+Math.floor((t-9)/2);n++)e(n,t,"#ffe27a");e(7,13,"#3a2a10"),e(8,13,"#3a2a10"),e(7,14,"#3a2a10"),[[2,2],[13,3],[3,12],[12,11]].forEach(([t,n])=>e(t,n,"#f0b84a"))},!1)}function J1(){return $t(64,64,i=>{i.fillStyle=Kt.stripe,i.beginPath(),i.arc(32,32,30,0,7),i.fill(),i.strokeStyle=Kt.shoeRed,i.lineWidth=5,i.beginPath(),i.ellipse(32,32,26,9,-.3,0,7),i.stroke(),i.fillStyle=Kt.shoeRed,i.beginPath(),i.arc(32,32,12,0,7),i.fill(),i.fillStyle="#ffd84a",i.beginPath();for(let e=0;e<10;e++){let t=e*Math.PI/5-Math.PI/2,n=e%2?4:9;i.lineTo(32+Math.cos(t)*n,32+Math.sin(t)*n)}i.fill()},!1)}function M0(){let i={skin:Pt(Kt.skin,{r:.55}),head:Pt("#ffffff",{r:.5,map:Z1()}),hoodie:Pt(Kt.hoodie,{r:.85}),hoodieDark:Pt(Kt.hoodieDark,{r:.9}),stripe:Pt(Kt.stripe),tee:Pt("#ffffff",{map:$1()}),patch:Pt("#ffffff",{map:J1()}),denim:Pt(Kt.denim,{r:.95}),denimDark:Pt(Kt.denimDark,{r:.95}),glove:Pt(Kt.glove,{r:.6}),shoe:Pt(Kt.shoe,{r:.6}),shoeDark:Pt(Kt.shoeDark),shoeRed:Pt(Kt.shoeRed),pack:Pt(Kt.pack,{r:.8}),packDark:Pt(Kt.packDark),paper:Pt("#d9c39a"),glow:Pt("#0a3a40",{e:Kt.glow,ei:1.6}),eye:Pt(Kt.eye,{r:.2}),iris:Pt(Kt.iris,{r:.2}),brow:Pt(Kt.brow),mouth:Pt(Kt.mouth),tongue:Pt(Kt.tongue),bulb:Pt("#fff6a0",{e:"#ffe45a",ei:2.2,r:.2}),metal:Pt("#b9c0c8",{r:.3,m:.6}),ufoDome:Pt("#7fd6ff",{r:.2}),ufoLight:Pt("#ffd84a",{e:"#ffcc33",ei:1.5})},e=new tt;e.name="alien";let t=new tt;t.position.y=.5,e.add(t);let n=[];for(let v of[1,-1]){let S=new tt;S.position.set(v*.085,0,0),t.add(S),Le(S,new Ze(.1,.115,.3,10),i.denim,0,-.16,0),Le(S,new Ze(.09,.08,.07,10),i.denimDark,0,-.34,0),Le(S,new ze(.035,.09,.1),i.denimDark,v*.115,-.19,.01),Le(S,new ze(.006,.012,.06),i.glow,v*.134,-.165,.01),Le(S,new Ze(.04,.04,.06,8),i.skin,0,-.39,0);let M=new tt;M.position.set(0,-.44,.03),S.add(M),Le(M,new ze(.14,.045,.27),i.shoe,0,-.035,0),Le(M,new ze(.142,.012,.272),i.shoeRed,0,-.008,0),Le(M,new ze(.128,.085,.23),i.shoe,0,.03,-.005),Le(M,new ze(.13,.05,.08),i.shoeDark,0,.02,.085),Le(M,new ze(.13,.07,.07),i.shoeRed,0,.03,-.09),Le(M,new ze(.09,.05,.08),i.shoeRed,0,.085,-.03,-.3),Le(M,new ze(.004,.012,.09),i.glow,v*.071,-.035,.04),Le(M,new sn(.022,.006,6,14),i.shoeRed,v*.066,.035,0,0,Math.PI/2,.4).scale.set(1,.55,1),Le(M,new ht(.011,6,4),i.shoeRed,v*.066,.035,0);for(let _=0;_<3;_++)Le(M,new ze(.08,.008,.012),i.stripe,0,.076-_*.005,.04-_*.03);n.push(S)}let s=new tt;s.position.y=0,t.add(s),Le(s,new ea(.155,.1,6,14),i.hoodie,0,.2,0,0,0,0,1,1,.8),Le(s,new Ze(.15,.135,.07,14),i.hoodieDark,0,.035,0,0,0,0,1,1,.82),Le(s,new Ze(.128,.115,.05,14),Pt(Kt.tee),0,0,0,0,0,0,1,1,.85),Le(s,new ze(.03,.08,.012),Pt("#d8d0c2"),.02,-.03,.098),Le(s,new zn(.135,.2),i.tee,0,.2,.1245),Le(s,new ze(.008,.25,.01),i.metal,.072,.19,.118,0,.35),Le(s,new ze(.008,.25,.01),i.metal,-.072,.19,.118,0,-.35),Le(s,new ri(.03,14),i.patch,.105,.28,.093,0,.75),Le(s,new sn(.11,.05,8,16),i.hoodie,0,.385,-.035,Math.PI/2-.25);for(let v of[1,-1])Le(s,new Ze(.006,.006,.12,4),i.stripe,v*.045,.31,.12);let r=new tt;r.position.set(0,.22,-.13),s.add(r),Le(r,new ze(.25,.27,.12),i.pack,0,0,-.06),Le(r,new ze(.21,.08,.04),i.packDark,0,-.08,-.13),Le(r,new sn(.06,.014,8,20),i.glow,0,.03,-.122),Le(r,new ri(.047,16),Pt("#18242a"),0,.03,-.121,0,Math.PI),Le(r,new ri(.02,12),i.glow,0,.03,-.123,0,Math.PI);for(let v of[1,-1])Le(r,new ze(.012,.12,.03),i.glow,v*.128,.02,-.06),Le(r,new ze(.035,.3,.02),i.packDark,v*.075,.02,.2,.15);for(let v=0;v<3;v++)Le(r,new ze(.085,.13,.008),i.paper,-.06+v*.02,.17,-.04-v*.02,-.1,0,.25-v*.15);let a=new tt;a.position.set(.07,-.13,-.12),r.add(a),Le(a,new sn(.012,.003,4,10),i.metal,0,0,0),Le(a,new Ze(.003,.003,.04,4),i.metal,0,-.025,0),Le(a,new ht(.04,12,6),i.metal,0,-.06,0,0,0,0,1,.32,1),Le(a,new ht(.018,10,6,0,Math.PI*2,0,Math.PI/2),i.ufoDome,0,-.055,0);for(let v=0;v<4;v++)Le(a,new ht(.006,4,3),i.ufoLight,Math.cos(v*1.57)*.032,-.063,Math.sin(v*1.57)*.032);let o=[];for(let v of[1,-1]){let S=new tt;S.position.set(v*.165,.33,0),s.add(S),Le(S,new ht(.075,10,8),i.hoodie,0,-.01,0),Le(S,new ea(.062,.15,4,10),i.hoodie,0,-.12,0);for(let T of[-.075,-.105])Le(S,new Ze(.0645,.0645,.016,10),i.stripe,0,T,0);Le(S,new Ze(.055,.05,.04,10),i.hoodieDark,0,-.23,0),Le(S,new Ze(.03,.03,.03,8),i.skin,0,-.26,0),Le(S,new Ze(.036,.036,.03,10),i.glove,0,-.28,0),Le(S,new ze(.03,.014,.008),i.glow,v*.005,-.28,.036);let M=new tt;M.position.y=-.33,S.add(M),Le(M,new ht(.052,10,8),i.glove,0,0,0,0,0,0,.9,1,1.05);for(let T=0;T<3;T++)Le(M,new ht(.016,6,5),i.skin,v*.005,-.05,.02-T*.022);Le(M,new ht(.017,6,5),i.skin,-v*.035,-.02,.035),o.push(S)}let l=new tt;l.position.y=.44,s.add(l),Le(l,new Ze(.045,.055,.06,10),i.skin,0,0,0);let c=Le(l,new ht(.25,28,20),i.head,0,.24,0,0,-Math.PI/2,0,1.03,.96,.97);c.name="skull";for(let v of[1,-1]){Le(l,new ht(.085,16,12),i.eye,v*.095,.215,.195,0,0,0,1,1.12,.55),Le(l,new ht(.056,14,10),i.iris,v*.09,.205,.226,0,0,0,1,1.1,.45),Le(l,new ht(.017,6,5),i.eye,v*.09+.022,.235,.252),Le(l,new ht(.008,5,4),i.eye,v*.09-.02,.185,.25),Le(l,new ze(.105,.026,.03),i.brow,v*.095,.315,.205,.25,0,v*.33);let S=new tt;S.position.set(v*.22,.27,-.02),S.rotation.set(0,0,v*(-Math.PI/2+.32)),l.add(S),Le(S,new ai(.085,.3,10),i.skin,0,.14,0,0,0,0,1,1,.45),Le(S,new ai(.05,.2,8),Pt("#79b430"),0,.12,.022,0,0,0,1,1,.25)}let h=new tt;h.position.set(.015,.105,.225),h.rotation.x=-.25,l.add(h),Le(h,new ri(.06,14,Math.PI,Math.PI),i.mouth,0,.012,0,0,0,0,1,.75,1),Le(h,new ri(.03,10,Math.PI,Math.PI),i.tongue,.01,-.012,.002),Le(h,new ze(.1,.012,.01),i.eye,0,.008,.003),Le(h,new sn(.06,.007,4,14,Math.PI),Pt("#5d8f26"),0,.012,0,0,0,Math.PI,1,.75,1);let u=new tt;u.position.set(0,.46,-.02),l.add(u);let f=new na([new D(0,0,0),new D(0,.16,-.02),new D(.05,.29,-.01),new D(.16,.32,0),new D(.24,.25,.01),new D(.26,.17,.01)]);Le(u,new bo(f,24,.017,6),i.skin),Le(u,new Ze(.022,.03,.035,8),Pt("#d9c25a",{r:.4,m:.4}),.26,.15,.01);let d=Le(u,new ht(.058,16,12),i.bulb,.26,.095,.01),p=$t(64,64,v=>{let S=v.createRadialGradient(32,32,2,32,32,32);S.addColorStop(0,"rgba(255,240,150,1)"),S.addColorStop(.35,"rgba(255,220,90,.45)"),S.addColorStop(1,"rgba(255,200,60,0)"),v.fillStyle=S,v.fillRect(0,0,64,64)},!1),x=new Kn(new kn({map:p,blending:Pn,depthWrite:!1,transparent:!0}));x.scale.setScalar(.32),x.position.copy(d.position),u.add(x),v0(e),e.scale.setScalar(.92),e.traverse(v=>{v.isMesh&&(v.castShadow=!0)});let m={ph:0,sway:0,swayV:0,swayZ:0,swayZV:0,lastSpeed:0,blink:0,keyV:0,key:0};function g(v,S){let M=S.speed||0,T=Math.min(1,M/8);m.ph+=v*(M>.2?3.2+M*1.05:1.6);let _=Math.sin(m.ph),y=0,b=0,P=0,R=0,N=.12,C=[0,0];S.grounded?M>.2?(y=_*(.45+T*.4),b=-_*(.45+T*.55),P=T*.18,R=Math.abs(Math.cos(m.ph))*(.02+T*.035)):R=Math.sin(m.ph)*.006:S.floating?(y=Math.sin(m.ph*.6)*.15,N=1.05+Math.sin(m.ph)*.08,P=.05,C=[-.15,.15]):(y=0,C=[-.65,.35],N=.6,b=-.4,P=S.vy>0?-.05:.08),n[0].rotation.x=y+C[0],n[1].rotation.x=-y+C[1],o[0].rotation.set(b,0,N),o[1].rotation.set(-b,0,-N),S.casting&&(o[1].rotation.set(-1.9,0,-.3),o[0].rotation.set(-.6,0,.4)),S.cower&&(o[0].rotation.set(-2.6,0,.5),o[1].rotation.set(-2.6,0,-.5)),t.position.y=.5+R,s.rotation.x=P,l.rotation.x=-P*.6+(M<.2&&S.grounded?Math.sin(m.ph*.35)*.04:0),l.rotation.y=M<.2&&S.grounded?Math.sin(m.ph*.23)*.25:0;let U=(M-m.lastSpeed)/Math.max(v,.001);m.lastSpeed=M;let I=-Math.max(-.5,Math.min(.5,U*.02))+(S.grounded?0:(S.vy||0)*-.02);m.swayV+=((I-m.sway)*60-m.swayV*6)*v,m.sway+=m.swayV*v,m.swayZV+=((Math.sin(m.ph)*T*.12-m.swayZ)*50-m.swayZV*5)*v,m.swayZ+=m.swayZV*v,u.rotation.set(m.sway,0,m.swayZ),m.keyV+=((-s.rotation.x-m.key)*40-m.keyV*3+_*T*6)*v,m.key+=m.keyV*v,a.rotation.x=m.key;let O=S.floating||S.casting?3.6:(S.hidden?.9:S.sneaking?1.5:2.2)+(S.hum||0)*2.4;i.bulb.emissiveIntensity+=(O-i.bulb.emissiveIntensity)*Math.min(1,v*8),x.scale.setScalar(.3+(i.bulb.emissiveIntensity-2.2)*.14+Math.sin(m.ph*2)*.02),i.glow.emissiveIntensity=1.4+Math.sin(performance.now()*.004)*.3}return{root:e,update:g,bulbWorld:()=>d.getWorldPosition(new D)}}function S0(i){let e=new Map,t=new Map,n=i.clone();return b0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function b0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)b0(i.children[n],e.children[n],t)}var gh=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new xh(t,mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new xh(t,mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=gs.extractUrlBase(e);a=gs.resolveURL(c,this.path)}else a=gs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ra(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===R0){try{a[mt.KHR_BINARY_GLTF]=new Zf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new nd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:a[u]=new Lf;break;case mt.KHR_DRACO_MESH_COMPRESSION:a[u]=new $f(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:a[u]=new Jf;break;case mt.KHR_MESH_QUANTIZATION:a[u]=new jf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function j1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Pf=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new lr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Po(h),c.distance=u;break;case"spot":c=new Io(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Lf=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,n){let s=[];e.color=new oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,qt))}return Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Df=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(r,r)}return Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Of=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,qt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new oe().setRGB(r[0],r[1],r[2],Yn),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Gf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new oe().setRGB(r[0],r[1],r[2],Yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,qt)),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},qf=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Yf=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},xh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Kf=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Ei.TRIANGLES&&c.mode!==Ei.TRIANGLE_STRIP&&c.mode!==Ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new Be,m=new D,g=new kt,v=new D(1,1,1),S=new si(p.geometry,p.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,T),l.SCALE&&v.fromBufferAttribute(l.SCALE,T),S.setMatrixAt(T,x.compose(m,g,v));let M=null;for(let T in l)if(T==="_COLOR_0"){let _=l[T];S.instanceColor=new cs(_.array,_.itemSize,_.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let y=S.geometry;M=new wt,M.name=y.name;for(let b in y.attributes)M.setAttribute(b,y.attributes[b]);for(let b in y.morphAttributes)M.morphAttributes[b]=y.morphAttributes[b];y.index!==null&&M.setIndex(y.index),M.morphTargetsRelative=y.morphTargetsRelative;for(let b of y.groups)M.addGroup(b.start,b.count,b.materialIndex);y.boundingBox!==null&&(M.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(M.boundingSphere=y.boundingSphere.clone()),M.drawRange.start=y.drawRange.start,M.drawRange.count=y.drawRange.count,M.userData=Object.assign({},y.userData),S.geometry=M}let _=l[T];M.setAttribute(T,new cs(_.array,_.itemSize,_.normalized))}Gt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},R0="glTF",Yo=12,T0={JSON:1313821514,BIN:5130562},Zf=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==R0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Yo,r=new DataView(e,Yo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===T0.JSON){let c=new Uint8Array(e,Yo+a,o);this.content=n.decode(c)}else if(l===T0.BIN){let c=Yo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$f=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=ed[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ed[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ta[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(d)},o,c,Yn,f)})})}},Jf=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},jf=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},_h=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,v=1-m,S=g-f+u;for(let M=0;M!==o;M++){let T=a[x+M+o],_=a[x+M+l]*h,y=a[p+M+o],b=a[p+M]*h;r[M]=v*T+S*_+m*y+g*b}return r}},Q1=new kt,Qf=class extends _h{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Q1.fromArray(r).normalize().toArray(r),r}},Ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},E0={9728:on,9729:Qt,9984:dc,9985:ua,9986:dr,9987:$n},w0={33071:vi,33648:Wr,10497:ni},Rf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ed={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eS={CUBICSPLINE:void 0,LINEAR:$s,STEP:Zs},Cf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gi})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function iS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sS(i){let e,t=i.extensions&&i.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+If(t.attributes):e=i.indices+":"+If(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+If(i.targets[n]);return e}function If(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function td(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var aS=new Be,nd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new j1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ra(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return yr(r,o,s),Zi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Rf[s.type],o=Ta[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Et(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Rf[s.type],c=Ta[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==u){let g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(v);S||(x=new c(o,g*d,s.count*d/h),S=new Qs(x,d/h),t.cache.add(v,S)),m=new Ps(S,l,f%d/h,p)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),m=new Et(x,l,p);if(s.sparse!==void 0){let g=Rf.SCALAR,v=Ta[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,T=new v(a[1],S,s.sparse.count*g),_=new c(a[2],M,s.sparse.count*l);o!==null&&(m=new Et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,b=T.length;y<b;y++){let P=T[y];if(m.setX(P,_[y*l]),l>=2&&m.setY(P,_[y*l+1]),l>=3&&m.setZ(P,_[y*l+2]),l>=4&&m.setW(P,_[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=E0[f.magFilter]||Qt,h.minFilter=E0[f.minFilter]||$n,h.wrapS=w0[f.wrapS]||ni,h.wrapT=w0[f.wrapT]||ni,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==on&&h.minFilter!==Qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new _n(m);g.needsUpdate=!0,d(g)}),t.load(gs.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Zi(f,a),f.userData.mimeType=a.mimeType||rS(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ns,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Qr,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[mt.KHR_MATERIALS_UNLIT]){let u=s[mt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new oe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Yn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,qt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ln);let h=r.alphaMode||Cf.OPAQUE;if(h===Cf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Cf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Tt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Tt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Tt){let u=r.emissiveFactor;o.emissive=new oe().setRGB(u[0],u[1],u[2],Yn)}return r.emissiveTexture!==void 0&&a!==Tt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,qt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Zi(u,r),t.associations.set(u,{materials:e}),r.extensions&&yr(s,u,r),u})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return A0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=sS(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=A0(new wt,c,t),c.mode===Ei.TRIANGLE_STRIP?f=f.then(d=>Mf(d,Go)):c.mode===Ei.TRIANGLE_FAN&&(f=f.then(d=>Mf(d,da))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?tS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],m=a[d],g,v=c[d];if(m.mode===Ei.TRIANGLES||m.mode===Ei.TRIANGLE_STRIP||m.mode===Ei.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&M?new so(x,v):new je(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Ei.LINES)g=new ao(x,v);else if(m.mode===Ei.LINE_STRIP)g=new tr(x,v);else if(m.mode===Ei.LINE_LOOP)g=new oo(x,v);else if(m.mode===Ei.POINTS)g=new nr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&iS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Zi(g,r),m.extensions&&yr(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&yr(s,u[0],r),u[0];let f=new tt;r.extensions&&yr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(eh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new or(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Be;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ro(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let S=0,M=f.length;S<M;S++){let T=f[S],_=d[S],y=p[S],b=x[S],P=m[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,_,y,b,P);if(R)for(let N=0;N<R.length;N++)g.push(R[N])}let v=new rr(r,void 0,g);return Zi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,aS)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new D().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new jr:c.length>1?h=new tt:c.length===1?h=c[0]:h=new Gt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Zi(h,r),r.extensions&&yr(n,h,r),r.matrix!==void 0){let u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new tt;n.name&&(r.name=s.createUniqueName(n.name)),Zi(r,n),n.extensions&&yr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(S0(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Cn||f instanceof _n)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Fs[r.path]===Fs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Fs[r.path]){case Fs.weights:h=ds;break;case Fs.rotation:h=ps;break;case Fs.translation:case Fs.scale:h=Us;break;default:n.itemSize===1?h=ds:h=Us;break}let u=s.interpolation!==void 0?eS[s.interpolation]:$s,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new h(l[d]+"."+Fs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=td(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ps?Qf:_h;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oS(i,e,t){let n=e.attributes,s=new Rn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let h=td(Ta[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=td(Ta[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ii;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function A0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=ed[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return dt.workingColorSpace!==Yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Zi(i,e),oS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?nS(i,e.targets,t):i})}var lS=new gh,C0=i=>new Promise((e,t)=>lS.load(i,e,void 0,t)),I0={hips:["Hips","mixamorigHips","hips","pelvis"],spine:["Spine","mixamorigSpine","spine"],head:["Head","mixamorigHead","head"],legL:["LeftUpLeg","mixamorigLeftUpLeg","thigh_l","L_Thigh"],legR:["RightUpLeg","mixamorigRightUpLeg","thigh_r","R_Thigh"],armL:["LeftArm","mixamorigLeftArm","upperarm_l","L_UpperArm"],armR:["RightArm","mixamorigRightArm","upperarm_r","R_UpperArm"]};function cS(i,e){let t=null;return i.traverse(n=>{!t&&n.isBone&&e.some(s=>n.name===s||n.name.endsWith(":"+s))&&(t=n)}),t}async function P0(i,e={}){let t=await C0(i),n=t.scene;n.traverse(U=>{U.isMesh&&(U.castShadow=!0,U.receiveShadow=!1,U.frustumCulled=!1,U.material&&(U.material.envMapIntensity=.6))});let s=new Rn().setFromObject(n),r=s.max.y-s.min.y||1,a=(e.height||1.05)/r;n.scale.setScalar(a),n.position.y=-s.min.y*a;let o=new tt;o.add(n);let l=new No(n),c={},h=(U,I)=>{for(let O of U.tracks){if(!/hips\.position$/i.test(O.name))continue;let w=O.values,F=w[0],K=w[1],G=w[2];for(let q=0;q<w.length;q+=3)w[q]=F,w[q+2]=G,I||(w[q+1]=K)}return U},u=(U,I)=>{I&&!c[U]&&(c[U]=l.clipAction(h(I,U!=="jump")))};for(let U of t.animations){let I=U.name.toLowerCase();/idle|stand/.test(I)?u("idle",U):/run|sprint/.test(I)?u("run",U):/walk/.test(I)?u("walk",U):/jump/.test(I)?u("jump",U):/float|fly|swim/.test(I)?u("float",U):/cast|spell|point/.test(I)&&u("cast",U)}e.clips&&await Promise.all(Object.entries(e.clips).map(async([U,I])=>{try{let O=await C0(I);u(U,O.animations[0])}catch(O){console.warn("hero clip failed",U,O)}}));let f=null,d=(U,I=.18)=>{let O=c[U]||null;O!==f&&(O&&(O.reset().setEffectiveWeight(1).fadeIn(I).play(),U==="jump"&&(O.setLoop(Jc,1),O.clampWhenFinished=!0,O.time=e.jumpStart??.55)),f&&f.fadeOut(I),f=O)},p={};for(let U in I0)p[U]=cS(n,I0[U]);let x={};for(let U in p)p[U]&&(x[U]=p[U].quaternion.clone());let m=new kt,g=new yn,v=(()=>{let U=document.createElement("canvas");U.width=U.height=64;let I=U.getContext("2d"),O=I.createRadialGradient(32,32,2,32,32,32);return O.addColorStop(0,"rgba(255,240,150,1)"),O.addColorStop(.35,"rgba(255,220,90,.45)"),O.addColorStop(1,"rgba(255,200,60,0)"),I.fillStyle=O,I.fillRect(0,0,64,64),new hs(U)})(),S=new Kn(new kn({map:v,blending:Pn,depthWrite:!1,transparent:!0}));S.scale.setScalar(.3);let M=new D(...e.bulb||[0,.27,.08]).multiplyScalar(e.height||1.05),T=new D,_=new kt,y=new kt,b=new D;o.add(S);let P=()=>{if(!p.head){S.position.set(0,.95*(e.height||1.05),.05);return}o.updateMatrixWorld(!0),p.head.getWorldPosition(T),o.worldToLocal(T),S.position.copy(T).add(M)},R={ph:0,glow:1},N=(U,I,O,w,F)=>{U&&(m.setFromEuler(g.set(O,w,F)),U.quaternion.copy(x[I]).multiply(m))};function C(U,I){let O=I.speed||0,w=I.grounded?I.casting&&c.cast?"cast":O>4&&c.run?"run":O>.2?c.walk?"walk":c.run?"run":null:c.idle?"idle":null:I.floating&&c.float?"float":c.jump?"jump":null;if(d(w),f&&(w==="run"||w==="walk")&&(f.timeScale=Math.max(.6,Math.min(1.6,O/(w==="run"?7:2.5)))),l.update(U),!f){R.ph+=U*(O>.2?3.2+O*1.05:1.6);let G=Math.sin(R.ph),q=Math.min(1,O/8),Q=I.grounded&&O>.2?G*(.45+q*.4):I.grounded?0:.3,re=I.grounded&&O>.2?G*(.4+q*.5):0;N(p.legL,"legL",Q,0,0),N(p.legR,"legR",-Q,0,0),N(p.armL,"armL",-re,0,0),N(p.armR,"armR",I.casting?-1.6:re,0,0),N(p.spine,"spine",q*.15,0,0),p.hips&&(p.hips.position.y+=0)}P();let F=I.floating||I.casting?1.6:I.hidden?.45:I.sneaking?.7:1,K=I.hum||0;R.glow+=(F-R.glow)*Math.min(1,U*8),S.scale.setScalar(.22*R.glow+Math.sin(performance.now()*.004)*.012+K*.45)}return{root:o,update:C,bulbWorld:()=>S.getWorldPosition(new D),clips:Object.keys(c)}}var $={ctx:null,master:null,mGain:null,sGain:null,padBus:null,filt:null,tGain:null,muted:!1,tense:!1,agV:null,gridV:null,stepT:0,beat:0,nextT:0,timer:null},hS=.38,L0=.6,sd=null,wa=.5,vr={paused:!1},Aa=i=>440*Math.pow(2,(i-69)/12);function N0(i){sd=i,wa=60/i.bpm,$.step=0,$.delay&&($.delay.delayTime.value=wa*.75)}function Zo(){if($.ctx){$.ctx.state!=="running"&&$.ctx.resume&&$.ctx.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let e=$.ctx=new i;e.resume&&e.resume();let t=e.createDynamicsCompressor();t.threshold.value=-18,t.knee.value=20,t.ratio.value=8,$.master=e.createGain(),$.master.gain.value=$.muted?0:L0,$.master.connect(t),t.connect(e.destination),$.sGain=e.createGain(),$.sGain.gain.value=.9,$.sGain.connect($.master),$.mGain=e.createGain(),$.mGain.gain.value=hS,$.mGain.connect($.master),$.filt=e.createBiquadFilter(),$.filt.type="lowpass",$.filt.frequency.value=1500,$.leadBus=e.createGain(),$.leadBus.gain.value=1,$.leadBus.connect($.mGain),$.delay=e.createDelay(1.5),$.delay.delayTime.value=wa*.75;let n=e.createGain();n.gain.value=.32;let s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=2400;let r=e.createGain();r.gain.value=.45,$.leadBus.connect($.delay),$.delay.connect(s),s.connect(n),n.connect($.delay),s.connect(r),r.connect($.mGain),$.padBus=e.createGain(),$.padBus.gain.value=1,$.padBus.connect($.filt),$.filt.connect($.mGain),xS()}function Ra(i,e,t,n,s){i.setValueAtTime(1e-4,e),i.linearRampToValueAtTime(n,e+t),i.exponentialRampToValueAtTime(1e-4,e+t+s)}function Ut(i){let e=$.ctx,t=i.at||e.currentTime,n=i.a||.005,s=e.createOscillator(),r=e.createGain();s.type=i.type||"sine",s.frequency.setValueAtTime(i.f,t),i.f2&&s.frequency.exponentialRampToValueAtTime(i.f2,t+n+i.dur),Ra(r.gain,t,n,i.vol,i.dur),s.connect(r),r.connect(i.bus||$.sGain),s.start(t),s.stop(t+n+i.dur+.1)}var Ko=null;function ci(i){let e=$.ctx,t=i.at||e.currentTime,n=i.a||.004;if(!Ko){let o=e.createBuffer(1,e.sampleRate*.5,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;Ko=o}let s=e.createBufferSource();s.buffer=Ko,s.loop=!0;let r=e.createBiquadFilter();r.type=i.ft||"lowpass",r.frequency.value=i.fq||800,i.q&&(r.Q.value=i.q);let a=e.createGain();Ra(a.gain,t,n,i.vol,i.dur),s.connect(r),r.connect(a),a.connect($.sGain),s.start(t),s.stop(t+n+i.dur+.1)}var uS={scream(i){let e=$.ctx,t=e.currentTime,n=(i||1)*(520+Math.random()*180),s=e.createOscillator(),r=e.createGain(),a=e.createBiquadFilter();s.type="sawtooth",s.frequency.setValueAtTime(n*.8,t),s.frequency.linearRampToValueAtTime(n*1.25,t+.12),s.frequency.exponentialRampToValueAtTime(n*.7,t+.7);let o=e.createOscillator(),l=e.createGain();o.frequency.value=9,l.gain.value=n*.04,o.connect(l),l.connect(s.frequency),a.type="bandpass",a.frequency.value=1100,a.Q.value=1.6,Ra(r.gain,t,.03,.07,.65),s.connect(a),a.connect(r),r.connect($.sGain),s.start(t),o.start(t),s.stop(t+.8),o.stop(t+.8)},gasp(){ci({dur:.18,vol:.06,fq:1800,ft:"bandpass",q:1.2})},siren(){let i=$.ctx,e=i.currentTime;for(let t=0;t<4;t++)Ut({f:700,f2:1100,type:"square",vol:.05,dur:.35,at:e+t*.4})},jump(){Ut({f:240,f2:390,vol:.09,dur:.09})},land(i){ci({dur:.09,vol:i?.28:.09,fq:i?260:180}),Ut({f:i?70:90,vol:i?.22:.07,dur:.12})},stepTick(i){ci({dur:.03,vol:i?.08:.028,fq:i?2200:500,ft:"bandpass",q:1.4})},coin(){Ut({f:1046.5,vol:.09,dur:.07}),Ut({f:1568,vol:.075,dur:.12,at:$.ctx.currentTime+.06})},ckpt(){[523.25,659.25,784].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.09,dur:.22,at:$.ctx.currentTime+e*.09}))},cast(){Ut({f:320,f2:880,vol:.06,dur:.48}),Ut({f:323,f2:886,vol:.06,dur:.48})},spot(){Ut({f:1180,type:"square",vol:.09,dur:.07}),Ut({f:760,type:"square",vol:.1,dur:.22,at:$.ctx.currentTime+.07})},radio(){ci({dur:.07,vol:.07,fq:2400,ft:"bandpass",q:3}),Ut({f:900,f2:600,type:"square",vol:.045,dur:.1,at:$.ctx.currentTime+.09}),ci({dur:.05,vol:.05,fq:2e3,ft:"bandpass",q:3,at:$.ctx.currentTime+.22})},grab(){ci({dur:.3,vol:.24,fq:320}),Ut({f:120,f2:48,type:"sawtooth",vol:.16,dur:.5})},sleep(){Ut({f:660,f2:440,type:"triangle",vol:.11,dur:.3}),Ut({f:440,f2:330,type:"triangle",vol:.09,dur:.4,at:$.ctx.currentTime+.22})},blink(){Ut({f:1100,f2:180,type:"sawtooth",vol:.11,dur:.09}),ci({dur:.05,vol:.07,fq:3e3,ft:"highpass"})},sus(){Ut({f:440,vol:.13,dur:.28,a:.01}),Ut({f:466.16,vol:.13,dur:.28,a:.01})},alert(){[220,261.63,311.13].forEach(i=>Ut({f:i,f2:i*.5,type:"sawtooth",vol:.11,dur:.5,a:.008})),ci({dur:.25,vol:.18,fq:900})},zap(){Ut({f:120,f2:60,type:"square",vol:.12,dur:.3}),ci({dur:.2,vol:.16,fq:2400,ft:"bandpass",q:2})},splash(){ci({dur:.35,vol:.2,fq:900})},respawn(){ci({dur:.3,vol:.07,fq:600,ft:"highpass"}),Ut({f:200,f2:520,vol:.06,dur:.3})},wakeTick(){Ut({f:880,type:"square",vol:.045,dur:.05}),Ut({f:880,type:"square",vol:.045,dur:.05,at:$.ctx.currentTime+.12})},part(){[523.25,783.99,1046.5,1567.98].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.09,dur:.4,at:$.ctx.currentTime+e*.08}))},win(){[392,493.88,587.33,784,987.77].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.1,dur:.5,at:$.ctx.currentTime+e*.13}))},launch(){Ut({f:55,f2:440,type:"sawtooth",vol:.12,dur:2.6,a:.4}),ci({dur:2.4,vol:.16,fq:500,a:.6}),[392,493.88,587.33,784,987.77,1174.66].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.08,dur:.6,at:$.ctx.currentTime+1.6+e*.14}))},hum(){[220,330,440,660].forEach((i,e)=>Ut({f:i,type:"triangle",vol:.1,dur:.9,a:.03,at:$.ctx.currentTime+e*.11}))},portal(){let i=$.ctx.currentTime;[220,277.18,329.63,440,554.37,659.25].forEach((e,t)=>Ut({f:e,type:"triangle",vol:.075,dur:4.2,a:.9,at:i+t*.22})),Ut({f:110,f2:440,vol:.07,dur:2.4,a:.5}),ci({dur:2.6,vol:.05,fq:2600,ft:"bandpass",q:1.2,a:1})},uiBlip(){Ut({f:520,vol:.06,dur:.06})}};function Ct(i,e){!$.ctx||$.muted||uS[i](e)}function $o(i){$.mGain&&$.mGain.gain.setTargetAtTime(i,$.ctx.currentTime,.08)}function rd(i){if(!$.ctx||$.tense===i)return;$.tense=i;let e=$.ctx.currentTime;$.tGain&&$.tGain.gain.setTargetAtTime(i?.09:1e-4,e,.4),$.filt.frequency.setTargetAtTime(i?3600:1500,e,.5)}function D0(){if(!$.ctx||$.agV)return;let i=$.ctx,e=i.createOscillator(),t=i.createOscillator(),n=i.createGain(),s=i.createOscillator(),r=i.createGain();e.type=t.type="triangle",e.frequency.value=164,t.frequency.value=166.5,n.gain.value=1e-4,n.gain.setTargetAtTime($.muted?0:.06,i.currentTime,.05),s.frequency.value=5.5,r.gain.value=6,s.connect(r),r.connect(e.frequency),r.connect(t.frequency),e.connect(n),t.connect(n),n.connect($.sGain),e.start(),t.start(),s.start(),$.agV={stop(){n.gain.setTargetAtTime(1e-4,i.currentTime,.1),setTimeout(()=>{try{e.stop(),t.stop(),s.stop()}catch{}},400)}}}function Jo(){$.agV&&($.agV.stop(),$.agV=null)}var yh=null;function vh(i,e){if(!$.ctx||!yh&&i<=0)return;let t=$.ctx;if(!yh){let n=t.createGain();n.gain.value=0,n.connect($.sGain);for(let[s,r,a]of[[220,"triangle",1],[221.3,"triangle",.8],[330,"sine",.5],[440,"triangle",.25]]){let o=t.createOscillator(),l=t.createGain();o.type=r,o.frequency.value=s,l.gain.value=a,o.connect(l),l.connect(n),o.start()}yh=n}yh.gain.setTargetAtTime(i>0?(.008+.07*i*i)*(.55+.45*e):0,t.currentTime,.04)}function tn(i,e,t,n,s,r,a){let o=$.ctx,l=o.createOscillator(),c=o.createGain();return l.type=n,l.frequency.value=i,Ra(c.gain,e,r,s,t),l.connect(c),c.connect(a),l.start(e),l.stop(e+r+t+.1),l}function id(i,e,t,n,s,r){let a=$.ctx;Ko||ci({dur:.001,vol:1e-4});let o=a.createBufferSource();o.buffer=Ko,o.loop=!0,o.playbackRate.value=.8+Math.random()*.4;let l=a.createBiquadFilter();l.type=n,l.frequency.value=s,r&&(l.Q.value=r);let c=a.createGain();Ra(c.gain,i,.002,t,e),o.connect(l),l.connect(c),c.connect($.mGain),o.start(i),o.stop(i+e+.1)}var Ea={kick(i,e){let t=$.ctx,n=t.createOscillator(),s=t.createGain();n.type="sine",n.frequency.setValueAtTime(150,i),n.frequency.exponentialRampToValueAtTime(44,i+.12),s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(e,i+.004),s.gain.exponentialRampToValueAtTime(1e-4,i+.32),n.connect(s),s.connect($.mGain),n.start(i),n.stop(i+.4),tn(2200,i,.012,"sine",e*.12,.001,$.mGain),$.padBus.gain.setValueAtTime(.32,i),$.padBus.gain.setTargetAtTime(1,i+.03,.09)},hat(i,e){id(i,e?.11:.035,e?.05:.018,"highpass",7600)},clap(i){id(i,.13,.07,"bandpass",1400,.9),id(i+.012,.08,.05,"bandpass",1700,.9)},rim(i){tn(1750,i,.025,"square",.025,.001,$.mGain)},conga(i,e){let t=$.ctx,n=t.createOscillator(),s=t.createGain(),r=e?340:230;n.type="sine",n.frequency.setValueAtTime(r,i),n.frequency.exponentialRampToValueAtTime(r*.82,i+.12),Ra(s.gain,i,.003,.09,.16),n.connect(s),s.connect($.mGain),n.start(i),n.stop(i+.3)}};function fS(i,e,t){tn(Aa(i),e,t,"sine",.2,.008,$.mGain),tn(Aa(i+12),e,t*.8,"triangle",.05,.008,$.mGain)}function dS(i,e,t){for(let n of i){let s=Aa(n);t==="organ"?(tn(s,e,.22,"square",.012,.004,$.padBus),tn(s,e,.26,"sine",.03,.004,$.padBus)):t==="piano"?(tn(s,e,.18,"triangle",.03,.002,$.padBus),tn(s*2,e,.08,"sine",.008,.002,$.padBus)):(tn(s,e,.55,"sine",.04,.004,$.padBus),tn(s*2,e,.25,"sine",.011,.003,$.padBus),tn(s*3,e,.08,"sine",.004,.002,$.padBus))}}function pS(i,e,t){for(let n of i)tn(Aa(n-12),e,t,"triangle",.008,.6,$.padBus),tn(Aa(n)*1.004,e,t,"sine",.008,.7,$.padBus)}function mS(i,e,t,n){let s=$.ctx,r=Aa(i),a=$.leadBus;if(n==="twang"){let o=tn(r,e,t*.9,"triangle",.06,.01,a);o.frequency.setValueAtTime(r*.94,e),o.frequency.exponentialRampToValueAtTime(r,e+.09),tn(r*2,e,t*.5,"sine",.012,.01,a)}else if(n==="horn"){let o=tn(r,e,t*.9,"sawtooth",.03,.04,a),l=s.createOscillator(),c=s.createGain();l.frequency.value=5.2,c.gain.value=r*.012,l.connect(c),c.connect(o.frequency),l.start(e+.12),l.stop(e+t+.2)}else n==="mallet"?(tn(r,e,.32,"sine",.07,.002,a),tn(r*4,e,.06,"sine",.012,.001,a)):n==="signal"?(tn(r,e,t*.95,"sine",.06,.03,a),tn(r*1.5,e,t*.8,"triangle",.012,.05,a),tn(r/2,e,t,"triangle",.02,.06,a)):(tn(r,e,t*.7,"triangle",.05,.003,a),tn(r*2,e,t*.35,"sine",.014,.002,a))}function gS(i,e){let t=sd,n=i%16,s=Math.floor(i/16)%4,r=Math.floor(i/64),a=wa/4,o=t.prog[s],l=n%2===1?a*.12:0,c=e+l;n%4===0&&Ea.kick(e,t.leadType==="signal"?.42:.55),t.clap&&(n===4||n===12)&&Ea.clap(e),n%4===2?Ea.hat(e,!0):n%2===1&&Ea.hat(c,!1);let h=t.bass[n];if(h!=null&&fS(o.r+h,c,a*1.7),t.stab[n]&&dS(o.v,c,t.stabType),n===0&&pS(o.v,e,wa*4),t.clave&&t.clave.includes(n)&&Ea.rim(c),t.conga&&t.conga.includes(n)&&Ea.conga(c,n>=14),t.leadAlways||r%2===1){let u=i%64;for(let f of t.lead)f[0]===u&&mS(f[1]+(f[3]||0),c,f[2]*a,t.leadType)}}function xS(){let i=$.ctx,e=i.createOscillator(),t=i.createOscillator(),n=i.createGain(),s=i.createOscillator(),r=i.createGain();e.frequency.value=622.25,t.frequency.value=659.25,n.gain.value=1e-4,s.frequency.value=7,r.gain.value=.03,s.connect(r),r.connect(n.gain),e.connect(n),t.connect(n),n.connect($.padBus),e.start(),t.start(),s.start(),$.tGain=n,$.step=0,$.nextT=i.currentTime+.15,$.timer=setInterval(()=>{if($.ctx){if(vr.paused||!sd){$.nextT=Math.max($.nextT,$.ctx.currentTime+.1);return}for($.nextT=Math.max($.nextT,$.ctx.currentTime+.02);$.nextT<$.ctx.currentTime+.3;)gS($.step,$.nextT),$.step++,$.nextT+=wa/4}},60)}function U0(){$.muted=!$.muted,$.master&&$.master.gain.setTargetAtTime($.muted?0:L0,$.ctx.currentTime,.02),$.muted||Ct("uiBlip")}function F0(){return $.muted}var O0=["#f2d2b6","#e0b08c","#c68b62","#a86b44","#7d4a2c","#5a3420","#f6dcc8"],B0=["#1c1a18","#3b2a1e","#5a3d25","#8a6a3a","#c9a36a","#2a2a2a","#6b6b6b","#a33a2a"],_S=1.62;function jn(i,e){i=i.index?i.toNonIndexed():i;let t=i.attributes.position,n=new Float32Array(t.count*3);for(let s=0;s<t.count;s++){let r=e(t.getX(s),t.getY(s),t.getZ(s));n[s*3]=r[0],n[s*3+1]=r[1],n[s*3+2]=r[2]}return i.setAttribute("color",new Et(n,3)),i}var $i=[1,1,1];function Ca(i){let e=i.map(l=>l.index?l.toNonIndexed():l),t=0;for(let l of e)t+=l.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),a=0;for(let l of e)n.set(l.attributes.position.array,a*3),s.set(l.attributes.normal.array,a*3),l.attributes.color?r.set(l.attributes.color.array,a*3):r.fill(1,a*3,(a+l.attributes.position.count)*3),a+=l.attributes.position.count;let o=new wt;return o.setAttribute("position",new Et(n,3)),o.setAttribute("normal",new Et(s,3)),o.setAttribute("color",new Et(r,3)),o}var an={torso:()=>{let i=new Ze(.22,.17,.6,10,2);i.scale(1,1,.62),i.translate(0,.3,0);let e=new ht(.22,10,4,0,Math.PI*2,0,Math.PI/2);return e.scale(1,.32,.62),e.translate(0,.6,0),jn(Ca([i,e]),(t,n,s)=>s>.07&&n>.5&&Math.abs(t)<(n-.44)*.6?[.55,.5,.5]:$i)},hips:()=>jn((()=>{let i=new Ze(.175,.19,.18,10);return i.scale(1,1,.66),i.translate(0,0,0),i})(),(i,e)=>e>.06?[.45,.42,.4]:$i),leg:()=>{let i=new Ze(.085,.07,.8,7);i.translate(0,-.4,0);let e=new ze(.13,.09,.27);return e.translate(0,-.82,.05),Ca([jn(i,()=>$i),jn(e,()=>[.16,.15,.15])])},arm:()=>jn((()=>{let i=new Ze(.06,.05,.58,6);return i.translate(0,-.29,0),i})(),()=>$i),hand:()=>jn((()=>{let i=new ht(.055,6,5);return i.scale(.9,1.2,.8),i.translate(0,-.64,0),i})(),()=>$i),head:()=>{let i=new ht(.125,16,14);i.scale(.92,1.05,.96);let e=new Ze(.05,.055,.12,6);return e.translate(0,-.15,0),Ca([jn(i,(n,s,r)=>r>.085&&Math.abs(Math.abs(n)-.042)<.022&&Math.abs(s+0)<.02?[.12,.1,.1]:r>.1&&Math.abs(n)<.03&&Math.abs(s+.06)<.012?[.6,.35,.35]:$i),jn(e,()=>[.92,.9,.9])])},hairShort:()=>jn((()=>{let i=new ht(.135,12,6,0,Math.PI*2,0,Math.PI*.52);return i.scale(.95,1.05,1.02),i.rotateX(-.45),i.translate(0,.02,-.012),i})(),()=>$i),hairLong:()=>{let i=new ht(.138,12,6,0,Math.PI*2,0,Math.PI*.55);i.scale(.96,1.05,1.04),i.rotateX(-.45);let e=new Ze(.12,.1,.26,10,1,!0,Math.PI*.55,Math.PI*.9);return e.translate(0,-.1,-.015),jn(Ca([i,e]),()=>$i)},hairBun:()=>{let i=new ht(.134,12,6,0,Math.PI*2,0,Math.PI*.5);i.scale(.95,1.04,1.02),i.rotateX(-.45);let e=new ht(.06,8,6);return e.translate(0,.1,-.1),jn(Ca([i,e]),()=>$i)},cap:()=>{let i=new ht(.14,12,6,0,Math.PI*2,0,Math.PI*.5);i.scale(.98,.9,1.02),i.rotateX(-.2),i.translate(0,.03,0);let e=new Ze(.1,.1,.015,10,1,!1,-Math.PI/2,Math.PI);return e.scale(1,1,1.2),e.translate(0,.03,.1),jn(Ca([i,e]),()=>$i)}},ad=["hairShort","hairLong","hairBun","cap"],yS=28900,Qn={sneakVis:.55,coverVis:.45,sneakBlind:1.5,noiseR:12,tierVis:1.25,tierLook:.7,panicFloor:.33,huntedR:60,airGrace:.25,sleepRefund:1},Mh=class{constructor(e,t,n){this.world=e,this.scene=t,this.cfg=n,this.R=e.R,this.civs=[],this.group=new tt,t.add(this.group);let s=n.count,r=l=>{let c=new si(l,new Yt({color:16777215,vertexColors:!!l.attributes.color}),s);return c.castShadow=!0,c.receiveShadow=!1,c.frustumCulled=!1,this.group.add(c),c};this.parts={torso:r(an.torso()),hips:r(an.hips()),head:r(an.head()),hairShort:r(an.hairShort()),hairLong:r(an.hairLong()),hairBun:r(an.hairBun()),cap:r(an.cap()),legL:r(an.leg()),legR:r(an.leg()),armL:r(an.arm()),armR:r(an.arm()),handL:r(an.hand()),handR:r(an.hand())};for(let l of["hairShort","hairLong","hairBun","cap","handL","handR"])this.parts[l].castShadow=!1;this.spawn(),this.baseCol={};for(let l in this.parts)this.parts[l].instanceColor&&(this.baseCol[l]=Float32Array.from(this.parts[l].instanceColor.array));let a=$t(64,64,l=>{l.fillStyle="#ffd23a",l.strokeStyle="#7a1a00",l.lineWidth=6,l.font="bold 58px sans-serif",l.textAlign="center",l.strokeText("!",32,54),l.fillText("!",32,54)},!1),o=$t(64,64,l=>{l.fillStyle="#9ff7ff",l.strokeStyle="#0a3050",l.lineWidth=5,l.font="bold 40px sans-serif",l.textAlign="center",l.strokeText("z",24,54),l.fillText("z",24,54),l.font="bold 28px sans-serif",l.strokeText("z",46,26),l.fillText("z",46,26)},!1);this.pool=[];for(let l=0;l<18;l++){let c=new Kn(new kn({map:a,depthTest:!1,transparent:!0}));c.scale.setScalar(.7),c.visible=!1,c.renderOrder=10,this.group.add(c),this.pool.push(c)}this.exTex=a,this.zTex=o,this.screamT=0,this.m4=new Be,this.m4b=new Be,this.m4c=new Be,this.v=new D,this.q=new kt,this.e=new yn,this.sc=new D}spawn(){let e=this.world,t=this.cfg,n=this.R,s=t.palette||{shirt:["#d94c4c","#3a6fd1","#f0f0ea","#2c2c2c","#e6b33a","#4fa36b","#9a5fc7","#e87ea1","#7a8a99","#f28d35"],pants:["#2c3550","#3b3b3b","#5a4a3a","#7d8899","#1d1d1d","#a8956c"]},r=[],a=t.count;for(let u of e.plazas){let f=Math.min(a,Math.round(u.n*(t.plazaMul||1)));for(let d=0;d<f;d++)r.push({type:"plaza",r:u.r});a-=f}let o=e.loops.filter(u=>u.r[2]-u.r[0]>6&&u.r[3]-u.r[1]>6),l=o.map(u=>u.n??2*(u.r[2]-u.r[0]+(u.r[3]-u.r[1]))),c=l.reduce((u,f)=>u+f,0)||1;for(let u=0;u<a&&o.length;u++){let f=n()*c,d=0;for(;f>l[d]&&d<l.length-1;)f-=l[d],d++;r.push({type:"loop",r:o[d].r})}let h=new oe;r.forEach((u,f)=>{let d={i:f,home:u,state:"walk",t:0,ph:n()*6,speed:1.1+n()*.6,scale:.88+n()*.22,dir:n()<.5?1:-1,s:0,off:(n()-.5)*1.6,x:0,y:0,z:0,yaw:0,tx:0,tz:0,idle:0,look:n()*.25,alarmCool:0,fleeX:0,fleeZ:0,sleepT:0,ind:null,pose:n()<.15?"phone":"",hop:0,owed:0};if(u.type==="loop"){let T=2*(u.r[2]-u.r[0]+(u.r[3]-u.r[1]));d.s=n()*T,this.loopPos(d)}else d.x=u.r[0]+n()*(u.r[2]-u.r[0]),d.z=u.r[1]+n()*(u.r[3]-u.r[1]),d.state="wander",this.newTarget(d),d.idle=n()*3;let p=this.parts;d.wide=.9+n()*.25,d.hair=ad[n()<.12?3:Math.floor(n()*3)];let x=new oe(s.shirt[Math.floor(n()*s.shirt.length)]),m=new oe(O0[Math.floor(n()*O0.length)]),g=new oe(s.pants[Math.floor(n()*s.pants.length)]),v=n()<.3;p.torso.setColorAt(f,x),p.armL.setColorAt(f,v?m:x),p.armR.setColorAt(f,v?m:x),p.handL.setColorAt(f,m),p.handR.setColorAt(f,m),p.hips.setColorAt(f,g),p.legL.setColorAt(f,g),p.legR.setColorAt(f,g),p.head.setColorAt(f,m);let S=new oe(s.hair?s.hair[Math.floor(n()*s.hair.length)]:B0[Math.floor(n()*B0.length)]),M=new oe(s.shirt[Math.floor(n()*s.shirt.length)]);for(let T of ad)p[T].setColorAt(f,T==="cap"?M:S);d.init={x:d.x,z:d.z,s:d.s,state:d.state},this.civs.push(d)});for(let u in this.parts)this.parts[u].instanceColor&&(this.parts[u].instanceColor.needsUpdate=!0)}reset(){for(let e of this.civs)Object.assign(e,{x:e.init.x,z:e.init.z,s:e.init.s,state:e.init.state,t:0,alarmCool:0,sleepT:0,y:0,hop:0}),e.home.type==="loop"?this.loopPos(e):this.newTarget(e)}loopPos(e){let[t,n,s,r]=e.home.r,a=s-t,o=r-n,l=2*(a+o),c=(e.s%l+l)%l,h,u,f,d=e.off;c<a?(h=t+c,u=n-d,f=Math.PI/2):(c-=a)<o?(h=s+d,u=n+c,f=0):(c-=o)<a?(h=s-c,u=r+d,f=-Math.PI/2):(c-=a,h=t-d,u=r-c,f=Math.PI),e.x=h,e.z=u,e.yaw=e.dir>0?f:f+Math.PI}nearestS(e){let[t,n,s,r]=e.home.r,a=s-t,o=r-n,l=[[Math.max(0,Math.min(a,e.x-t)),Math.abs(e.z-n)],[a+Math.max(0,Math.min(o,e.z-n)),Math.abs(e.x-s)],[a+o+Math.max(0,Math.min(a,s-e.x)),Math.abs(e.z-r)],[2*a+o+Math.max(0,Math.min(o,r-e.z)),Math.abs(e.x-t)]];return l.sort((c,h)=>c[1]-h[1]),l[0][0]}newTarget(e){let t=e.home.r,n=this.R;e.tx=t[0]+n()*(t[2]-t[0]),e.tz=t[1]+n()*(t[3]-t[1])}sleepAround(e,t,n){let s=0,r=0;for(let a of this.civs)a.state!=="sleep"&&(a.x-e)**2+(a.z-t)**2<n*n&&(a.state="sleep",a.sleepT=this.cfg.sleepT||18,a.t=0,s++,r+=a.owed*Qn.sleepRefund,a.owed=0);return{n:s,refund:r}}awakeNear(e,t,n){for(let s of this.civs)if(s.state!=="sleep"&&(s.x-e)**2+(s.z-t)**2<n*n)return!0;return!1}scare(e,t,n,s){e.state=s?"notice":"flee",e.t=0,e.hop=s?.25:0;let r=e.x-t,a=e.z-n,o=Math.hypot(r,a)||1;e.fleeX=r/o,e.fleeZ=a/o,e.fleeSpeed=4.2+this.R()*1.8,e.yaw=Math.atan2(-r,-a)}update(e,t,n){let s=this.world,r=this.cfg,a=this.R,o=0,l=0,c=0,h=0,u=0,f=!1;this.screamT-=e;let d=(t.sneaking?Qn.sneakVis:1)*(t.shade?Qn.coverVis:1),p=t.tier>=1?Qn.tierVis:1,x=(r.visR||22)*d*p,m=x*x,g=Math.cos((r.fov||70)*Math.PI/180),v=t.tier>=1?Qn.tierLook:1,S=r.panicMax||r.panic||30,M=t.noisy?Qn.noiseR*Qn.noiseR:0,T=[];for(let _ of this.civs){_.t+=e,_.alarmCool-=e,_.ph+=e*(_.state==="flee"?11:_.state==="walk"||_.state==="return"||_.state==="wander"&&_.idle<=0?6.2*_.speed/1.4:1.5);let y=t.x-_.x,b=t.z-_.z,P=y*y+b*b;if(t.active&&!t.airborne&&_.state!=="sleep"&&_.state!=="notice"&&P<m&&Math.abs(t.y-_.y)<(r.seeUp||7)&&(_.look-=e,_.look<=0)){_.look=(.15+a()*.12)*v;let N=Math.sqrt(P),C=Math.sin(_.yaw),U=Math.cos(_.yaw),I=(C*y+U*b)/(N||1),O=_.state!=="flee"&&_.state!=="cower",w=t.sneaking?Qn.sneakBlind:4.5,F=P<M;if((N<w||F||I>g)&&s.clearLine(_.x,_.y+_S,_.z,t.x,t.y+.7,t.z))if(O){let K=_.alarmCool<=0;if(_.alarmCool=25,this.scare(_,t.x,t.z,!0),K){o++;let G=Math.max(0,Math.min(1,1-N/(x||1))),q=S*(Qn.panicFloor+(1-Qn.panicFloor)*G);c+=q,_.owed+=q,h=t.x,u=t.z,f=!0}}else _.fleeX=-y/(N||1),_.fleeZ=-b/(N||1),_.t=Math.min(_.t,1),_.state==="cower"&&(_.state="flee",_.t=0)}let R=0;switch(_.state){case"walk":{_.s+=_.speed*e*_.dir,this.loopPos(_),R=_.speed;break}case"wander":{if(_.idle>0){_.idle-=e,R=0;break}let N=_.tx-_.x,C=_.tz-_.z,U=Math.hypot(N,C);if(U<.6){_.idle=1+a()*4,this.newTarget(_);break}_.yaw=Math.atan2(N,C),_.x+=N/U*_.speed*e,_.z+=C/U*_.speed*e,R=_.speed,this.v.set(_.x,_.y,_.z),s.pushOut(this.v,.3,1.7)&&this.newTarget(_),_.x=this.v.x,_.z=this.v.z;break}case"notice":{_.yaw=Math.atan2(y,b),_.t>.55&&(_.state="flee",_.t=0,T.push(_));break}case"flee":{l++;let N=_.fleeSpeed*(_.t<.3?_.t/.3:1),C=Math.sin(_.ph*.13+_.i)*.35,U=_.fleeX*Math.cos(C)-_.fleeZ*Math.sin(C),I=_.fleeX*Math.sin(C)+_.fleeZ*Math.cos(C);if(_.x+=U*N*e,_.z+=I*N*e,_.yaw=Math.atan2(U,I),R=N,this.v.set(_.x,_.y,_.z),s.pushOut(this.v,.3,1.7)){let O=_.fleeX;_.fleeX=_.fleeX*.8-_.fleeZ*.6*(_.i%2?1:-1),_.fleeZ=_.fleeZ*.8+O*.6*(_.i%2?1:-1);let w=Math.hypot(_.fleeX,_.fleeZ)||1;_.fleeX/=w,_.fleeZ/=w}_.x=this.v.x,_.z=this.v.z,s.inWater(_.x,_.z)&&(_.fleeX=-_.fleeX,_.fleeZ=-_.fleeZ,_.x+=_.fleeX,_.z+=_.fleeZ),_.t>4.5&&P>784&&(_.state="cower",_.t=0),_.t>9&&(_.state="cower",_.t=0);break}case"cower":{_.t>2.6&&(_.state="return",_.t=0);break}case"return":{if(_.home.type==="plaza"){let I=_.home.r;if(_.x>I[0]&&_.x<I[2]&&_.z>I[1]&&_.z<I[3]){_.state="wander",_.idle=1;break}_.tx=(I[0]+I[2])/2,_.tz=(I[1]+I[3])/2}else if(_.t<.05){_.s=this.nearestS(_);let I=_.x,O=_.z;this.loopPos(_),_.tx=_.x,_.tz=_.z,_.x=I,_.z=O}let N=_.tx-_.x,C=_.tz-_.z,U=Math.hypot(N,C);if(U<.8||_.t>30&&P>3600){_.home.type==="loop"?(_.state="walk",this.loopPos(_)):(_.x=_.tx,_.z=_.tz,_.state="wander");break}_.yaw=Math.atan2(N,C),_.x+=N/U*_.speed*1.1*e,_.z+=C/U*_.speed*1.1*e,R=_.speed,this.v.set(_.x,_.y,_.z),s.pushOut(this.v,.3,1.7),_.x=this.v.x,_.z=this.v.z;break}case"sleep":{_.sleepT-=e,_.sleepT<=0&&(_.state="return",_.t=0);break}}_.mv=R,_.hop>0&&(_.hop=Math.max(0,_.hop-e))}for(let _ of T){this.screamT<=0&&Math.hypot(_.x-t.x,_.z-t.z)<45&&(Ct("scream",_.scale<.95?1.25:.9+this.R()*.3),this.screamT=.35);for(let y of this.civs){if(y===_||y.state==="flee"||y.state==="notice"||y.state==="sleep"||y.state==="cower")continue;let b=y.x-_.x,P=y.z-_.z;b*b+P*P<64&&(this.scare(y,t.x,t.z,!1),y.fleeSpeed*=.9)}}if(t.tier>=2&&t.lastSeen){let _=t.lastSeen.x,y=t.lastSeen.z;for(let b of this.civs){if(b.state!=="walk"&&b.state!=="wander"&&b.state!=="return")continue;let P=_-b.x,R=y-b.z,N=P*P+R*R;if(N>Qn.huntedR*Qn.huntedR||N<4)continue;let U=Math.atan2(P,R)-b.yaw;U=Math.atan2(Math.sin(U),Math.cos(U)),b.yaw+=U*Math.min(1,e*1.6)}}return this.draw(n),{witnesses:o,fleeing:l,panicGain:c,seen:f?{x:h,z:u}:null}}draw(e){let t=this.parts,n=this.m4,s=this.m4b,r=this.m4c,a=this.q,o=this.e,l=this.v,c=this.sc;this._leg||(this._leg=(x,m,g)=>{s.makeRotationX(g),s.setPosition(m*.095,.84,0),r.multiplyMatrices(n,s),x.setMatrixAt(this._ci,r)},this._arm=(x,m,g,v)=>{o.set(g,0,v,"XYZ"),a.setFromEuler(o),s.makeRotationFromQuaternion(a),s.setPosition(m*.24,1.4,0),r.multiplyMatrices(n,s),x.setMatrixAt(this._ci,r),(m>0?t.handL:t.handR).setMatrixAt(this._ci,r)},this._zero=new Be().makeScale(0,0,0));let h=0,u=0,f=!1;this._slotOf||(this._slotOf=new Int32Array(this.civs.length).fill(-1));for(let x of this.pool)x.visible=!1;let d=e.position.x,p=e.position.z;for(let x of this.civs){if((x.x-d)**2+(x.z-p)**2>yS)continue;let g=u++;if(this._slotOf[g]!==x.i){this._slotOf[g]=x.i;for(let N in this.baseCol){let C=t[N].instanceColor.array,U=this.baseCol[N];C[g*3]=U[x.i*3],C[g*3+1]=U[x.i*3+1],C[g*3+2]=U[x.i*3+2]}f=!0}let v=x.state==="sleep",S=x.state==="cower";o.set(v?-Math.PI/2:x.state==="flee"?.18:0,x.yaw,0,"YXZ"),a.setFromEuler(o);let M=v?.14:x.y+(x.hop>0?Math.sin((.25-x.hop)/.25*Math.PI)*.22:0);l.set(x.x,M,x.z),c.set(x.scale*x.wide,x.scale*(S?.72:1),x.scale*(.85+x.wide*.15)),n.compose(l,a,c),v&&r.makeTranslation(0,0,0);let T=Math.sin(x.ph),_=Math.min(1.1,x.mv*.28),y=x.state==="flee",b=x.state==="notice";s.makeTranslation(0,.86,0),r.multiplyMatrices(n,s),t.torso.setMatrixAt(g,r),t.hips.setMatrixAt(g,r),s.makeTranslation(0,1.62,0),r.multiplyMatrices(n,s),t.head.setMatrixAt(g,r);for(let N of ad)t[N].setMatrixAt(g,N===x.hair?r:this._zero);let P=this._leg,R=this._arm;if(this._ci=g,P(t.legL,1,T*_*.7+(S?-.9:0)),P(t.legR,-1,-T*_*.7+(S?-.9:0)),y?(R(t.armL,1,-2.7+Math.sin(x.ph*1.3)*.5,.35),R(t.armR,-1,-2.7+Math.cos(x.ph*1.3)*.5,-.35)):b?(R(t.armL,1,-1.2,.6),R(t.armR,-1,-1.2,-.6)):S?(R(t.armL,1,-2.9,.9),R(t.armR,-1,-2.9,-.9)):x.pose==="phone"&&x.mv<.2?(R(t.armL,1,0,.08),R(t.armR,-1,-1.9,.3)):(R(t.armL,1,-T*_*.6,.08),R(t.armR,-1,T*_*.6,-.08)),h<this.pool.length&&(b||y&&x.t<1.6||v)){let N=this.pool[h++];N.visible=!0,N.material.map=v?this.zTex:this.exTex,N.position.set(x.x,(v?.9:2.25*x.scale)+(v?Math.sin(x.t*2)*.1:0),x.z)}}for(let x in t)t[x].count=u,t[x].instanceMatrix.needsUpdate=!0,f&&t[x].instanceColor&&(t[x].instanceColor.needsUpdate=!0)}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),this.scene.remove(this.group)}};var jo=1.7,Lt={patrolSpeed:2.6,pursueSpeed:11,searchSpeed:6.5,visR:34,fov:40,lockT:.32,grabR:1.6,loseT:1.6,searchT:12,sleepT:9,sleepR:18,groggyT:2,radioT:8,maxCalled:2,sneakVis:.75,coverVis:.6,seeUp:14,lookEvery:.12},Mr="#15161c";var vS=["#f2d2b6","#c68b62","#8a5a3a"];function MS(){let i=jn(an.torso(),(t,n,s)=>s>.07&&n>.5&&Math.abs(t)<(n-.44)*.6?[3.4,3.6,4]:[1,1,1]),e=jn(an.head(),(t,n,s)=>s>.055&&n>-.035&&n<.055?[.05,.05,.07]:[1,1,1]);return{torso:i,head:e}}var od=i=>i.state==="sleep"||i.state==="groggy",Sh=class{constructor(e,t,n){this.world=e,this.scene=t,this.group=new tt,t.add(this.group),this.men=(n||[]).map((u,f)=>this.make(u,f)),this.called=0;let s=Math.max(1,this.men.length+Lt.maxCalled);this.cap=s;let r=MS(),a=(u,f)=>{let d=new si(u,new Yt({color:f,vertexColors:!!u.attributes.color}),s);return d.castShadow=!0,d.frustumCulled=!1,d.count=0,this.group.add(d),d};this.parts={torso:a(r.torso,Mr),hips:a(an.hips(),Mr),head:a(r.head,vS[0]),hat:a(an.cap(),Mr),legL:a(an.leg(),Mr),legR:a(an.leg(),Mr),armL:a(an.arm(),Mr),armR:a(an.arm(),Mr)},this.parts.hat.castShadow=!1;let o=18,l=[0,0,0];for(let u=0;u<=o;u++){let f=(-Lt.fov+2*Lt.fov*(u/o))*Math.PI/180;l.push(Math.sin(f),0,Math.cos(f))}let c=[];for(let u=1;u<=o;u++)c.push(0,u,u+1);let h=new wt;h.setAttribute("position",new Et(new Float32Array(l),3)),h.setIndex(c),this.cone=new si(h,new Tt({transparent:!0,opacity:.22,depthWrite:!1,side:ln,fog:!0}),s);for(let u=0;u<s;u++)this.cone.setColorAt(u,new oe("#67c8ff"));this.cone.material.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
#ifdef USE_COLOR
 if (vColor.r > vColor.b * 2.0) diffuseColor.a = 0.55;
#endif`)},this.cone.frustumCulled=!1,this.cone.count=0,this.group.add(this.cone),this.m4=new Be,this.q=new kt,this.e=new yn,this.v=new D,this.sc=new D,this.col=new oe}make(e,t){let n=e.route&&e.route.length?e.route:[[e.x,e.z]];return{i:t,route:n,routeI:0,x:n[0][0],z:n[0][1],y:e.y||0,yaw:0,state:"patrol",t:0,look:Math.random()*Lt.lookEvery,lock:0,ph:Math.random()*6,lastX:0,lastZ:0,loseT:0,searchT:0,sleepT:0,radioT:0,calledIn:!1,slide:0,slideDir:t%2?1:-1,scan:Math.random()*6,home:n[0]}}reset(){for(let e of this.men)e.state="patrol",e.t=0,e.lock=0,e.loseT=0,e.searchT=0,e.sleepT=0,e.radioT=0,e.calledIn=!1,e.routeI=0,e.x=e.home[0],e.z=e.home[1];this.men=this.men.filter(e=>!e.spawned),this.called=0}awakeNear(e,t,n){for(let s of this.men)if(!od(s)&&(s.x-e)**2+(s.z-t)**2<n*n)return!0;return!1}chaser(e,t){let n=null,s=1/0;for(let r of this.men){if(r.state!=="pursue"&&r.state!=="lock")continue;let a=Math.hypot(r.x-e,r.z-t);a<s&&(s=a,n=r)}return n&&{m:n,d:s}}sleepAround(e,t,n){let s=0;for(let r of this.men)od(r)||(r.x-e)**2+(r.z-t)**2<n*n&&(r.state="sleep",r.sleepT=Lt.sleepT,r.t=0,r.radioT=0,s++);return s}callIn(e,t,n){if(this.called>=Lt.maxCalled||this.men.length>=this.cap)return!1;let s=this.world,r=n||0;for(let a of[55,75,95,115])for(let o=0;o<16;o++){let l=o/16*6.283+a,c=e+Math.cos(l)*a,h=t+Math.sin(l)*a;if(s.solid(c,1,h)||s.inWater(c,h))continue;let u=s.groundAt(c,h,r+3,.34,1.2);if(Math.abs(u-r)>4)continue;let f=this.make({x:c,z:h,route:[[c,h]]},this.men.length);return f.y=u,f.spawned=!0,f.state="search",f.searchT=Lt.searchT*1.5,f.lastX=e,f.lastZ=t,this.men.push(f),this.called++,!0}return!1}update(e,t,n){let s=this.world,r=Math.cos(Lt.fov*Math.PI/180),a=!1,o=0,l=!1;for(let c of this.men){if(c.t+=e,c.ph+=e*(c.state==="pursue"?13:c.state==="search"?9:4.2),c.state==="sleep"){c.sleepT-=e,c.sleepT<=0&&(c.state="groggy",c.t=0);continue}if(c.state==="groggy"){c.t>=Lt.groggyT&&(c.state="search",c.searchT=Lt.searchT*.5,c.t=0);continue}let h=t.x-c.x,u=t.z-c.z,f=h*h+u*u,d=!1;if(t.active){let p=Lt.visR*(t.sneaking?Lt.sneakVis:1)*(t.shade?Lt.coverVis:1);if(f<p*p&&Math.abs(t.y-c.y)<Lt.seeUp&&(c.look-=e,c.look<=0)){c.look=Lt.lookEvery;let x=Math.sqrt(f)||1,m=Math.sin(c.yaw),g=Math.cos(c.yaw),v=(m*h+g*u)/x;(x<3||v>r)&&s.clearLine(c.x,c.y+jo,c.z,t.x,t.y+.7,t.z)&&(d=!0)}}switch(d&&(c.lastX=t.x,c.lastZ=t.z,l=!0),c.state){case"patrol":{if(d){c.state="lock",c.lock=Lt.lockT,Ct("spot");break}this.walkRoute(c,e,Lt.patrolSpeed),c.scan+=e*.9,c.yaw+=Math.sin(c.scan)*e*.8;break}case"lock":{this.face(c,c.lastX,c.lastZ,e,14),c.lock-=e,c.lock<=0&&(c.state="pursue",c.t=0,c.radioT=0,c.loseT=0,Ct("siren"));break}case"pursue":{o++,this.face(c,c.lastX,c.lastZ,e,8),this.step(c,c.lastX,c.lastZ,e,Lt.pursueSpeed),d?c.loseT=0:c.loseT+=e,f<Lt.grabR*Lt.grabR&&d&&(a=!0),c.radioT+=e,!c.calledIn&&c.radioT>Lt.radioT&&(c.calledIn=!0,this.callIn(c.lastX,c.lastZ,t.y)&&Ct("radio")),c.loseT>Lt.loseT&&(c.state="search",c.searchT=Lt.searchT,c.t=0);break}case"search":{if(d){c.state="lock",c.lock=Lt.lockT*.5,Ct("spot");break}c.searchT-=e;let p=c.lastX-c.x,x=c.lastZ-c.z;p*p+x*x>9?(this.face(c,c.lastX,c.lastZ,e,6),this.step(c,c.lastX,c.lastZ,e,Lt.searchSpeed)):(c.scan+=e*1.6,c.yaw+=Math.sin(c.scan)*e*2.2),c.searchT<=0&&(c.state=c.spawned?"leave":"patrol",c.t=0);break}case"leave":{this.step(c,c.x+(c.x-t.x),c.z+(c.z-t.z),e,Lt.searchSpeed),(c.x-t.x)**2+(c.z-t.z)**2>4e4&&(c.gone=!0);break}}}return this.men.some(c=>c.gone)&&(this.men=this.men.filter(c=>!c.gone),this.called=Math.max(0,this.called-1)),this.draw(n),{captured:a,pursuing:o,spotted:l}}face(e,t,n,s,r){let o=Math.atan2(t-e.x,n-e.z)-e.yaw;o=Math.atan2(Math.sin(o),Math.cos(o)),e.yaw+=o*Math.min(1,s*r)}step(e,t,n,s,r){let a=t-e.x,o=n-e.z,l=Math.hypot(a,o)||1,c=a/l,h=o/l;if(e.slide>0){e.slide-=s;let p=-h*e.slideDir,x=c*e.slideDir;c=c*.4+p,h=h*.4+x;let m=Math.hypot(c,h)||1;c/=m,h/=m}let u=e.x,f=e.z;this.v.set(e.x+c*r*s,e.y,e.z+h*r*s);let d=this.world.pushOut(this.v,.34,1.7);e.x=this.v.x,e.z=this.v.z,d&&e.slide<=0&&(e.slide=.7),d&&Math.hypot(e.x-u,e.z-f)<r*s*.25&&(e.slideDir=-e.slideDir),e.y=this.world.groundAt(e.x,e.z,e.y+1,.34,.6)}walkRoute(e,t,n){let s=e.route[e.routeI%e.route.length],r=s[0]-e.x,a=s[1]-e.z;if(r*r+a*a<4){e.routeI=(e.routeI+1)%e.route.length;return}this.face(e,s[0],s[1],t,3),this.step(e,s[0],s[1],t,n)}draw(e){let t=this.parts,n=this.m4,s=this.q,r=this.e,a=this.v,o=this.sc,l=new Be,c=new Be,h=0;for(let u of this.men){if(e&&e.position&&Math.abs(u.x-e.position.x)>320)continue;let f=u.state==="sleep";r.set(f?-Math.PI/2:0,u.yaw,0,"YXZ"),s.setFromEuler(r),o.set(1,1,1),a.set(u.x,u.y+(f?.25:0),u.z),n.compose(a,s,o);let d=f?0:Math.sin(u.ph),x=(u.state==="pursue"||u.state==="search"||u.state==="patrol")&&!f?d*(u.state==="pursue"?.85:.4):0,m=(T,_,y,b,P)=>{l.makeRotationX(P||0),l.setPosition(_,y,b),c.multiplyMatrices(n,l),T.setMatrixAt(h,c)};m(t.torso,0,.98,0),m(t.hips,0,.98,0),m(t.head,0,1.72,0),m(t.hat,0,1.73,0),m(t.legL,-.095,.86,0,x),m(t.legR,.095,.86,0,-x),m(t.armL,-.26,1.52,0,-x*.8),m(t.armR,.26,1.52,0,x*.8);let g=u.state==="pursue"||u.state==="lock",v=u.state==="search";this.col.set(g?"#ff2a35":v?"#ffb020":"#67c8ff"),this.cone.setColorAt(h,this.col);let S=od(u),M=S?0:Lt.visR;if(!S){let T=u.x+Math.sin(u.yaw)*M,_=u.z+Math.cos(u.yaw)*M;if(!this.world.clearLine(u.x,u.y+jo,u.z,T,u.y+jo,_)){let y=2,b=M;for(let P=0;P<6;P++){let R=(y+b)/2;this.world.clearLine(u.x,u.y+jo,u.z,u.x+Math.sin(u.yaw)*R,u.y+jo,u.z+Math.cos(u.yaw)*R)?y=R:b=R}M=y}}r.set(0,u.yaw,0,"YXZ"),s.setFromEuler(r),o.set(M,1,M),a.set(u.x,u.y+.06,u.z),l.compose(a,s,o),this.cone.setMatrixAt(h,l),h++}for(let u in t)t[u].count=h,t[u].instanceMatrix.needsUpdate=!0;this.cone.count=h,this.cone.instanceMatrix.needsUpdate=!0,this.cone.instanceColor&&(this.cone.instanceColor.needsUpdate=!0)}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),this.scene.remove(this.group)}};var Oi={range:60,gateRange:90,touch:2.6,pulseSlow:1.4,pulseFast:7,openT:2.4,gazeT:8,gazeStar:4,openGrace:11},k0="#ffc46b";function SS(){return $t(512,512,(i,e,t)=>{let n=i.createRadialGradient(e*.55,t*.4,10,e/2,t/2,e*.6);n.addColorStop(0,"#5fe0c8"),n.addColorStop(.25,"#2a6fb0"),n.addColorStop(.6,"#2a1f6a"),n.addColorStop(1,"#0a0824"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=7,r=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<260;a++){i.fillStyle=`rgba(255,255,255,${.35+r()*.65})`;let o=r()<.08?3:1.4;i.beginPath(),i.arc(r()*e,r()*t,o,0,7),i.fill()}for(let[a,o,l,c]of[[170,330,46,"#ffd9a0"],[356,372,20,"#ff9a8a"]]){let h=i.createRadialGradient(a-l*.35,o-l*.35,l*.1,a,o,l);h.addColorStop(0,"#ffffff"),h.addColorStop(.35,c),h.addColorStop(1,"#4a2a5a"),i.fillStyle=h,i.beginPath(),i.arc(a,o,l,0,7),i.fill()}},!1)}var bh=class{constructor(e,t,n,s){this.scene=e,this.cfg=t,this.found=n,this.group=new tt,e.add(this.group),this.phase=0,this.level=0,this.pulse=0,this.openK=0,this.told=!1;let r=(o,l)=>{let c=new Kn(new kn({map:s,color:o,blending:Pn,depthWrite:!1,transparent:!0}));return c.scale.setScalar(l),c};this.src=t.places.map(o=>{let l=new tt;l.position.set(...o.pos);let c=new je(new Si(.22,1),new Tt({color:"#fff0cc"}));c.position.y=1.1,l.add(c);let h=new je(new sn(.55,.035,6,32),new Tt({color:k0}));h.position.y=1.1,l.add(h);let u=r(k0,2.4);return u.position.y=1.1,l.add(u),l.visible=!this.has(o.id),this.group.add(l),{p:o,g:l,ring:h,halo:u,at:new D(o.pos[0],o.pos[1]+.6,o.pos[2])}});let a=t.gate.ring;this.gateAt=new D(...t.gate.pos),this.window=new tt,this.window.position.set(...a.pos),this.window.rotation.y=a.ry,this.disc=new je(new ri(a.radius,48),new Tt({map:SS(),side:ln,fog:!1})),this.window.add(this.disc),this.window.visible=!1,this.group.add(this.window),this.star=r("#9ffff0",150),this.star.material.fog=!1,this.star.visible=!1,this.group.add(this.star),this.starCore=r("#ffffff",46),this.starCore.material.fog=!1,this.starCore.visible=!1,this.group.add(this.starCore),this.starDir=new D(...t.gate.star).normalize(),this.seen=!1,this.opened&&(this.openK=1)}has(e){return this.found.includes(e)}get count(){return this.cfg.places.filter(e=>this.has(e.id)).length}get total(){return this.cfg.places.length}get awake(){return this.count===this.total}get opened(){return this.has(this.cfg.gate.id)}restart(){this.seen=!1}update(e,t,n){let s=null,r=0,a=n.x,o=n.y+.6,l=n.z;for(let c of this.src){if(this.has(c.p.id)){c.g.visible=!1;continue}c.g.visible=!0,c.ring.rotation.set(t*1.3,t*.9,0),c.halo.scale.setScalar(2.2+this.pulse*1.4);let h=Math.hypot(c.at.x-a,c.at.y-o,c.at.z-l);if(h<Oi.touch&&!s){this.found.push(c.p.id),c.g.visible=!1,s={type:"find",place:c.p,at:c.at,last:this.awake};continue}r=Math.max(r,1-h/Oi.range)}if(this.awake){let c=this.cfg.gate,h=Math.hypot(this.gateAt.x-a,this.gateAt.z-l);this.opened||(r=Math.max(r,1-h/Oi.gateRange)),!s&&!this.seen&&h<c.r&&Math.abs(n.y-this.gateAt.y)<7&&(this.seen=!0,this.opened?s={type:"revisit",gate:c}:(this.found.push(c.id),s={type:"open",gate:c,at:new D(...c.ring.pos)}))}if(this.opened){this.openK=Math.min(1,this.openK+e/Oi.openT);let c=1-(1-this.openK)**3;this.window.visible=!0,this.disc.scale.setScalar(Math.max(.001,c)),this.disc.rotation.z=t*.03,this.star.visible=!0,this.star.material.opacity=c*(.85+.15*Math.sin(t*3)),this.star.position.set(a+this.starDir.x*1500,this.starDir.y*1500,l+this.starDir.z*1500),this.starCore.visible=!0,this.starCore.material.opacity=c,this.starCore.position.copy(this.star.position)}return this.level=Math.max(0,r),this.level>0&&(this.phase+=e*6.283*(Oi.pulseSlow+(Oi.pulseFast-Oi.pulseSlow)*this.level**2)),this.pulse=this.level>0?.5+.5*Math.sin(this.phase):0,!s&&!this.told&&this.level>.2&&this.found.length===0&&(this.told=!0,s={type:"hear"}),s}dispose(){this.scene.remove(this.group),this.disc.material.map.dispose(),this.group.traverse(e=>{e.geometry&&!e.isSprite&&e.geometry.dispose(),e.material&&e.material.dispose()})}};function ld(i,e,t=null){let n=new tt;i.add(n);let s=new ht(2200,32,16),r=new bi({side:In,depthWrite:!1,fog:!1,uniforms:{top:{value:new oe(e.sky[0])},mid:{value:new oe(e.sky[1])},bot:{value:new oe(e.sky[2])},sunDir:{value:new D(...e.sunDir).normalize()},sunCol:{value:new oe(e.sunDisk||"#fff4d0")},sunSize:{value:e.sunSize??.9985},...t?h0(t):{}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top, mid, bot, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
      ${t?c0:""}
      void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(mid, top, pow(clamp(h*1.6,0.0,1.0), 0.7)) : mix(mid, bot, clamp(-h*6.0,0.0,1.0));
        float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * smoothstep(sunSize, 1.0, s) * 1.5 + sunCol * pow(max(s,0.0), 24.0) * 0.25;
        ${t?"vec4 cl = clouds(normalize(vP), normalize(sunDir)); c = mix(c, cl.rgb, cl.a);":""}
        gl_FragColor = vec4(c, 1.0); }`});if(n.add(new je(s,r)),e.stars){let u=new Float32Array(4200);for(let d=0;d<1400;d++){let p=Math.random()*2-1,x=Math.random()*6.283,m=Math.sqrt(1-p*p),g=Math.abs(p)*.95+.05;u[d*3]=Math.cos(x)*m*2e3,u[d*3+1]=g*2e3,u[d*3+2]=Math.sin(x)*m*2e3}let f=new wt;f.setAttribute("position",new Et(u,3)),n.add(new nr(f,new Ns({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.85})))}if(e.moon){let h=new je(new ht(40,16,12),new Tt({color:e.moon,fog:!1}));h.position.set(...new D(...e.moonDir).normalize().multiplyScalar(1900).toArray()),n.add(h)}let a=new Ro(e.hemi[0],e.hemi[1],e.hemi[2]);n.add(a);let o=new lr(e.sun[0],e.sun[1]);o.castShadow=!0,o.shadow.mapSize.set(1024,1024);let l=o.shadow.camera;l.left=-38,l.right=38,l.top=38,l.bottom=-38,l.near=1,l.far=400,o.shadow.bias=-6e-4,o.shadow.normalBias=.04,i.add(o),i.add(o.target);let c=new D(...e.sunDir).normalize();return i.fog=new to(e.fog,e.fogNear,e.fogFar),{group:n,sun:o,follow(h){n.position.set(h.x,0,h.z),o.position.set(h.x+c.x*180,c.y*180,h.z+c.z*180),o.target.position.set(h.x,0,h.z)},dispose(){i.remove(n),i.remove(o),i.remove(o.target),n.traverse(h=>{h.geometry&&h.geometry.dispose(),h.material&&h.material.dispose()}),o.dispose()}}}var st={mx:0,my:0,camDX:0,camDY:0,jump:!1,jumpPressed:!1,power:!1,powerPressed:!1,keys:new Set};function z0(i,e){let t={id:null,ox:0,oy:0},n={id:null,x:0,y:0},s=60,r=e.joyBase,a=e.joyKnob,o=(f,d)=>{let p=m=>{m.preventDefault(),m.stopPropagation(),st[d]||(st[d+"Pressed"]=!0),st[d]=!0,f.classList.add("down")},x=m=>{m.preventDefault(),m.stopPropagation(),st[d]=!1,f.classList.remove("down")};f.addEventListener("touchstart",p,{passive:!1}),f.addEventListener("touchend",x,{passive:!1}),f.addEventListener("touchcancel",x,{passive:!1}),f.addEventListener("mousedown",p),f.addEventListener("mouseup",x),f.addEventListener("mouseleave",x)};o(e.btnJump,"jump"),o(e.btnPower,"power"),i.addEventListener("touchstart",f=>{f.preventDefault();for(let d of f.changedTouches)d.clientX<window.innerWidth*.45&&t.id===null?(t.id=d.identifier,t.ox=d.clientX,t.oy=d.clientY,r.style.display="block",r.style.left=d.clientX-s+"px",r.style.top=d.clientY-s+"px",a.style.transform="translate(0px,0px)"):n.id===null&&(n.id=d.identifier,n.x=d.clientX,n.y=d.clientY)},{passive:!1}),i.addEventListener("touchmove",f=>{f.preventDefault();for(let d of f.changedTouches)if(d.identifier===t.id){let p=d.clientX-t.ox,x=d.clientY-t.oy,m=Math.hypot(p,x);m>s&&(p*=s/m,x*=s/m),st.mx=p/s,st.my=x/s,a.style.transform=`translate(${p}px,${x}px)`}else d.identifier===n.id&&(st.camDX+=d.clientX-n.x,st.camDY+=d.clientY-n.y,n.x=d.clientX,n.y=d.clientY)},{passive:!1});let l=f=>{for(let d of f.changedTouches)d.identifier===t.id&&(t.id=null,st.mx=st.my=0,r.style.display="none"),d.identifier===n.id&&(n.id=null)};i.addEventListener("touchend",l),i.addEventListener("touchcancel",l);let c=!1,h=0,u=0;i.addEventListener("mousedown",f=>{c=!0,h=f.clientX,u=f.clientY}),window.addEventListener("mouseup",()=>{c=!1}),window.addEventListener("mousemove",f=>{c&&(st.camDX+=f.clientX-h,st.camDY+=f.clientY-u,h=f.clientX,u=f.clientY)}),window.addEventListener("keydown",f=>{let d=f.key.toLowerCase();st.keys.has(d)||(st.keys.add(d),d===" "&&(st.jump=!0,st.jumpPressed=!0,f.preventDefault()),(d==="e"||d==="shift")&&(st.power=!0,st.powerPressed=!0))}),window.addEventListener("keyup",f=>{let d=f.key.toLowerCase();st.keys.delete(d),d===" "&&(st.jump=!1),(d==="e"||d==="shift")&&(st.power=!1)})}function cd(){let i=st.mx,e=st.my,t=st.keys;(t.has("w")||t.has("arrowup"))&&(e-=1),(t.has("s")||t.has("arrowdown"))&&(e+=1),(t.has("a")||t.has("arrowleft"))&&(i-=1),(t.has("d")||t.has("arrowright"))&&(i+=1);let n=Math.hypot(i,e);return n>1&&(i/=n,e/=n),[i,e]}function H0(){st.jumpPressed=!1,st.powerPressed=!1,st.camDX=0,st.camDY=0}function G0(){st.mx=st.my=0,st.jump=st.power=!1,st.keys.clear()}var ud=new URLSearchParams(location.search).has("perf"),gi=null,Ia=[],Th=0,Eh=!1,Ch="",wh=0,Ah=0,Rh=1/0,hd=0,fd="";function X0(){ud&&(gi=document.createElement("div"),gi.style.cssText="position:fixed;left:max(10px,env(safe-area-inset-left));bottom:10px;z-index:50;font:11px/1.35 ui-monospace,Menlo,monospace;color:#9fffb0;background:rgba(0,0,0,.72);padding:6px 8px;border-radius:8px;white-space:pre;pointer-events:auto;max-width:70vw",gi.textContent="perf: waiting for play\u2026",gi.addEventListener("click",i=>{i.stopPropagation();let e=Ch||gi.textContent;navigator.clipboard&&navigator.clipboard.writeText(e).then(()=>V0("copied"),()=>V0("copy failed"))}),document.body.appendChild(gi))}function V0(i){if(!gi)return;let e=gi.style.color;gi.style.color="#fff",gi.dataset.msg=i,setTimeout(()=>{gi.style.color=e},400)}function W0(i){ud&&(fd=i,Ia=[],Th=0,Eh=!1,Ch="",wh=0,Ah=0,Rh=1/0)}function q0(i,e,t,n){if(!ud||!gi)return;let s=e.info.render,r=e.getPixelRatio();if(t&&!Eh&&(Th+=i,Ia.push(i),s.calls>wh&&(wh=s.calls),s.triangles>Ah&&(Ah=s.triangles),r<Rh&&(Rh=r),Th>=60&&bS(r,n)),hd+=i,hd<.5)return;hd=0;let a=Ia.slice(-60),o=a.length?a.length/a.reduce((h,u)=>h+u,0):0,l=a.length?Math.max(...a)*1e3:0,c=`${fd||"\u2014"}
fps ${o.toFixed(0)}  worst ${l.toFixed(0)}ms
calls ${s.calls}  tris ${(s.triangles/1e3).toFixed(0)}k
res x${r.toFixed(2)}  crowd ${n}`+(Eh?`

BASELINE (tap to copy)
${Ch}`:t?`
baseline in ${Math.max(0,60-Th).toFixed(0)}s`:`
(paused)`);gi.textContent=c}function bS(i,e){Eh=!0;let t=Ia.length,n=Ia.reduce((l,c)=>l+c,0),s=[...Ia].sort((l,c)=>c-l),r=s.slice(0,Math.max(1,Math.floor(t*.01))),a=r.length/r.reduce((l,c)=>l+c,0),o=navigator.userAgent.match(/\(([^)]+)\)/)?.[1]||navigator.userAgent;Ch=[`level: ${fd}`,`avg fps: ${(t/n).toFixed(1)}`,`1% low fps: ${a.toFixed(1)}`,`worst frame: ${(s[0]*1e3).toFixed(0)} ms`,`max draw calls: ${wh}`,`max triangles: ${(Ah/1e3).toFixed(0)}k`,`lowest res scale: x${Rh.toFixed(2)} (start x${Math.min(window.devicePixelRatio||1,1.6).toFixed(2)})`,`crowd: ${e}`,`screen: ${screen.width}x${screen.height} @${window.devicePixelRatio}`,`device: ${o}`].join(`
`)}var At={walk:4.2,run:8.6,accel:34,airAccel:14,jumpV:8.6,grav:24,agMax:2.6,agRise:5.6,glideV:-2.6,radius:.3,height:1.15,blinkDist:11,blinkCD:1.3,sleepR:9,sleepCD:2.4,camDist:5.4,panicHold:4,panicDrain:1.2,tierEdgy:40,tierHunted:75,sneakMag:.72},$e=i=>document.getElementById(i),$0="lwh3d_save",Nn={unlocked:1,best:{}};try{let i=JSON.parse(localStorage.getItem($0)||"null");i&&i.unlocked&&(Nn=i)}catch{}Nn.hums||(Nn.hums={});var xd=()=>{try{localStorage.setItem($0,JSON.stringify(Nn))}catch{}},Tr=new URLSearchParams(location.search),TS=Tr.get("q")?Tr.get("q")==="mobile":matchMedia("(pointer: coarse)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent),Y0=700,_d=3e3,J0=$e("gl"),wi=new ih({canvas:J0,antialias:!0,powerPreference:"high-performance"}),Ph=Math.min(window.devicePixelRatio||1,1.6);wi.setPixelRatio(Ph);wi.outputColorSpace=qt;wi.toneMapping=Uo;wi.toneMappingExposure=1.05;wi.shadowMap.enabled=!0;wi.shadowMap.type=cr;var Zt=new Jr,En=new xn(62,1,.3,2600);function vd(){wi.setSize(window.innerWidth,window.innerHeight,!1),En.aspect=window.innerWidth/window.innerHeight,En.fov=En.aspect<1?75:62,En.updateProjectionMatrix()}window.addEventListener("resize",vd);vd();var K0=new ga(wi),xi=M0();Zt.add(xi.root);if(Tr.get("hero")!=="proc"){let i=new Rn().setFromObject(xi.root).getSize(new D).y;P0("assets/hero.glb?v="+(window.__BUILD||""),{height:i,clips:{run:"assets/hero_run.glb",jump:"assets/hero_jump.glb"}}).then(e=>{e.root.position.copy(xi.root.position),e.root.rotation.copy(xi.root.rotation),e.root.visible=xi.root.visible,Zt.remove(xi.root),xi=e,Zt.add(e.root),console.log("hero glb loaded, clips:",e.clips.join(",")||"none")}).catch(e=>console.info("hero.glb not used:",e&&e.message?e.message:e))}var Dn=0,ei=Vn[0],Ye=null,Xn=null,hn=null,Vt=null,Qo=null,gn=null,Os=null,yt="loading",k={pos:new D,vel:new D,yaw:0,grounded:!0,coyote:0,ag:At.agMax,floating:!1,airT:0,blinkCD:0,powerCD:0,cast:0,cp:new D,cpYaw:0,sneaking:!0,noisy:!1,inShade:!1},Ft={yaw:0,pitch:.32,lastDrag:-10,dist:At.camDist,pos:new D},ie={t:0,time:0,panic:0,witnesses:0,coins:0,logs:0,caughtT:0,launchT:0,cpIndex:0,toastT:0,hintT:0,calmT:99,tier:0,lastSeen:null,shadeT:0,lastRefund:0,refundT:0,pursued:0},br=null,Pa=[],La=[],wn=null,_i=null,Md=[],Lh=$t(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)},!1),Sd=new tt;Zt.add(Sd);for(let i=0;i<40;i++){let e=new Kn(new kn({map:Lh,color:4190463,blending:Pn,depthWrite:!1,transparent:!0}));e.visible=!1,Sd.add(e),Md.push({s:e,v:new D,life:0})}function Ss(i,e,t=14,n=4){let s=0;for(let r of Md)if(!(r.life>0)&&(r.life=.5+Math.random()*.4,r.s.visible=!0,r.s.material.color.set(e),r.s.position.copy(i),r.s.scale.setScalar(.5),r.v.set((Math.random()-.5)*n,Math.random()*n,(Math.random()-.5)*n),++s>=t))break}function dd(i,e=80,t=1.2){let n=new je(new Ze(t,t,e,12,1,!0),new Tt({color:i,transparent:!0,opacity:.22,blending:Pn,depthWrite:!1,side:ln,fog:!1}));return n.position.y=e/2,n}function ES(){Ye&&Ye.dispose(),Xn&&Xn.dispose(),Qo&&Qo.dispose(),hn&&(hn.dispose(),hn=null),Vt&&(Vt.dispose(),Vt=null,vh(0,0));for(let i of[br,wn,_i,...La.map(e=>e.g)])i&&(Zt.remove(i),i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==void 0&&e.material.dispose?.()}));La=[],br=null,wn=null,_i=null,Os&&(Os.dispose(),Os=null),Zt.environment=null,p0()}function j0(i){if(ES(),Dn=i,ei=Tr.get("time")==="day"&&Vn[i].day?{...Vn[i],...Vn[i].day}:Vn[i],W0(ei.name),Ye=new oh(Zt,{...ei,night:ei.night,look:Tr.get("look")==="classic"?null:ei.look}),Ye.reflective=[],gn=ei.build(Ye),Ye.finish(),Qo=ld(Zt,ei.light,Ye.look),_d=ei.light.fogFar,TS&&Zt.fog&&(Zt.fog.far=Math.min(Zt.fog.far,Y0),Zt.fog.near=Math.min(Zt.fog.near,Y0*.3),_d=Zt.fog.far),Ye.look){Qo.follow(new D(...Ye.look.cfg.envAt)),Ye.root.updateMatrixWorld(!0),Os=Ye.look.capture(K0,Zt,[xi.root,Sd]);for(let o of Ye.reflective)o.envMap=Os,o.needsUpdate=!0;Zt.environment=Os,Zt.environmentIntensity=Ye.look.cfg.heroEnv}else if(Ye.reflective.length){let o=new Jr,l=ld(o,ei.light);Os=K0.fromScene(o,.02,.1,5e3).texture,l.dispose();for(let c of Ye.reflective)c.envMap=Os,c.needsUpdate=!0}Xn=new Mh(Ye,Zt,{...ei.civ,plazaMul:1}),hn=new Sh(Ye,Zt,gn.hunters||[]),gn.hums&&(Vt=new bh(Zt,gn.hums,Nn.hums[ei.id]||(Nn.hums[ei.id]=[]),Lh)),$e("humPill").hidden=!Vt;let e=[],t=Ye.R;for(let o=0;o<400&&e.length<32;o++){let l,c;if(t()<.5&&Ye.loops.length){let h=Ye.loops[Math.floor(t()*Ye.loops.length)].r,u=Math.floor(t()*4);l=u<2?h[0]+t()*(h[2]-h[0]):h[u===2?0:2],c=u>=2?h[1]+t()*(h[3]-h[1]):h[u===0?1:3]}else if(Ye.plazas.length){let h=Ye.plazas[Math.floor(t()*Ye.plazas.length)].r;l=h[0]+t()*(h[2]-h[0]),c=h[1]+t()*(h[3]-h[1])}else continue;Ye.inWater(l,c)||Ye.solid(l,.8,c)||e.push([l,Ye.groundAt(l,c,.5)+1,c])}let n=Ye.boxes.filter(o=>o.y1>5&&o.y1<14&&o.y0===0&&(o.x1-o.x0)*(o.z1-o.z0)>80);for(let o=0;o<8&&n.length;o++){let l=n[Math.floor(t()*n.length)],c=(l.x0+l.x1)/2,h=(l.z0+l.z1)/2;e.push([c,Ye.groundAt(c,h,l.y1+.2)+1,h])}Pa=e.map(o=>({p:new D(...o),got:!1})),br=new si(new Ds(.32),new Tt({color:"#ffe45a"}),Pa.length),br.frustumCulled=!1,Zt.add(br),La=gn.checkpoints.map((o,l)=>{let c=new tt;c.position.set(...o);let h=new je(new sn(1.6,.12,8,32),new Tt({color:"#3ff0ff"}));h.rotation.x=Math.PI/2,h.position.y=.15,c.add(h);let u=dd("#3ff0ff",14,.9);return c.add(u),l===0&&(c.visible=!1),Zt.add(c),{g:c,ring:h,beam:u,on:l===0,pos:new D(...o)}}),wn=new tt,wn.position.set(...gn.goal.pos);let s=["#c08bff","#c08bff","#5ef0ff","#ffa040","#ffe45a"][i];if(Dn===0||Dn===4)wn.add(dd("#ffe45a",140,2.5));else{let o=Dn===1?new So(.35,.12,48,8):Dn===2?new Ds(.5):new Si(.45,1),l=new je(o,new Tt({color:s}));l.position.y=1,l.name="core",wn.add(l);let c=new Kn(new kn({map:Lh,color:s,blending:Pn,depthWrite:!1,transparent:!0}));c.scale.setScalar(3),c.position.y=1,wn.add(c),wn.add(dd(s,140,1.6))}Zt.add(wn),_i=new tt,_i.position.set(...gn.log);let r=new je(new ze(.5,.7,.08),new Tt({color:"#3ff0ff"}));r.position.y=.8,r.name="tab",_i.add(r);let a=new Kn(new kn({map:Lh,color:"#3ff0ff",blending:Pn,depthWrite:!1,transparent:!0}));a.scale.setScalar(2),a.position.y=.8,_i.add(a),Zt.add(_i),gn.ship&&(gn.ship.group.visible=!0),Uh(!0),ie.time=0,ie.panic=0,ie.witnesses=0,ie.coins=0,ie.logs=0,ie.calmT=99,ie.tier=0,ie.lastSeen=null,ie.shadeT=0,ie.refundT=0,k.inShade=!1,N0(Sa[i].music)}function Uh(i){let e=gn.spawn;if(i){k.cp.set(e[0],e[1],e[2]),k.cpYaw=e[3],ie.cpIndex=0;for(let[t,n]of La.entries())n.on=t===0,Q0(n)}k.pos.copy(k.cp),k.pos.y=Ye.groundAt(k.pos.x,k.pos.z,k.pos.y+1),k.vel.set(0,0,0),k.yaw=k.cpYaw,k.grounded=!0,k.ag=At.agMax,k.floating=!1,k.cast=0,Ft.yaw=k.yaw+Math.PI,Ft.pitch=.32,ie.grace=3,xi.root.visible=!0}function Q0(i){i.ring.material.color.set(i.on?"#5aff8a":"#3ff0ff"),i.beam.material.color.set(i.on?"#5aff8a":"#3ff0ff"),i.beam.material.opacity=i.on?.08:.22}function ti(i){for(let e of["ovTitle","ovLevels","ovCard","ovPause","ovEnd","ovCaught"])$e(e).hidden=e!==i;$e("hud").classList.toggle("hidden",i!==null&&i!=="ovCaught")}function Ms(i,e,t=5.5,n=!1){let s=$e("toast");s.classList.toggle("low",n),s.innerHTML=(i?"<b>"+i+"</b>":"")+e,s.hidden=!1,ie.toastT=t}var eg=["Hold JUMP in the air to float. POWER blinks you forward when nobody is close.","The roofs are quieter than Michigan Ave. Float up onto the low ones and stay out of sight.","Times Square is packed. Walk up to a crowd and tap POWER to put everyone nearby to sleep.","The beach is wide open. Blink across the gaps and use the lifeguard towers as cover.","The base is crawling with staff around the ship. Sleep them in groups, then make a run for it."];function Fh(i){let e=Sa[i],t=Vn[i];$e("cardKick").textContent=`Level ${i+1} \xB7 ${t.place}`,$e("cardTitle").textContent=e.title,$e("cardText").textContent=e.card,$e("cardTip").textContent=eg[i],$e("btnGo").onclick=()=>{Zo(),ig(),ng(i)},ti("ovCard"),yt="card"}function Oh(){let i=$e("levelGrid");i.innerHTML="",Vn.forEach((e,t)=>{let n=document.createElement("button");n.className="lv",n.disabled=t>=Nn.unlocked;let s=Nn.best[e.id];n.innerHTML=`${t+1}. ${e.name}<small>${s?tg(s.time)+" \xB7 \u2726"+s.coins:t>=Nn.unlocked?"Locked":Sa[t].title}</small>`,n.onclick=()=>{Ct("uiBlip"),Fh(t)},i.appendChild(n)})}var tg=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;function ng(i){$e("loadingText").textContent=`Loading ${Vn[i].name}\u2026`,$e("loading").hidden=!1,setTimeout(()=>{i!==Dn||!Ye?j0(i):(Xn.reset(),Dh()),Dh(),$e("loading").hidden=!0,ti(null),yt="play",vr.paused=!1,$o(.38),$e("hint").textContent=eg[i],ie.hintT=9},30)}function Dh(){Uh(!0),Xn.reset(),hn&&hn.reset(),Vt&&Vt.restart(),ie.gazeT=0,ie.time=0,ie.panic=0,ie.witnesses=0,ie.coins=0,ie.logs=0,ie.calmT=99,ie.tier=0,ie.lastSeen=null,ie.shadeT=0,ie.refundT=0,k.inShade=!1;for(let i of Pa)i.got=!1;_i.visible=!0,wn.visible=!0,gn.ship&&(gn.ship.group.position.y=Dn===4?2.2:gn.ship.group.position.y)}function ig(){let i=document.documentElement;try{!document.fullscreenElement&&i.requestFullscreen&&i.requestFullscreen({navigationUI:"hide"}).then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{})}catch{}}$e("btnPlay").onclick=()=>{Zo(),Ct("uiBlip");let i=0;for(let e=0;e<Nn.unlocked&&e<Vn.length&&(i=e,!!Nn.best[Vn[e].id]);e++);Fh(i)};$e("btnLevels").onclick=()=>{Zo(),Ct("uiBlip"),Oh(),ti("ovLevels")};$e("btnLvBack").onclick=()=>{ti("ovTitle"),yt="title"};$e("btnCardBack").onclick=()=>{Oh(),ti("ovLevels")};$e("btnPause").onclick=()=>{yt==="play"&&(yt="paused",vr.paused=!0,Jo(),G0(),ti("ovPause"))};$e("btnResume").onclick=()=>{yt="play",vr.paused=!1,ti(null)};$e("btnRestart").onclick=()=>{ti(null),Dh(),yt="play",vr.paused=!1};$e("btnQuit").onclick=()=>{vr.paused=!1,Oh(),ti("ovLevels"),yt="title"};$e("btnMute").onclick=()=>{U0(),$e("btnMute").textContent="Sound: "+(F0()?"off":"on")};$e("btnFs").onclick=ig;$e("btnReplay").onclick=()=>Fh(Dn);$e("btnEndLevels").onclick=()=>{Oh(),ti("ovLevels"),yt="title"};$e("btnNext").onclick=()=>{Dn+1<Vn.length&&Fh(Dn+1)};for(let i of["touchend","mouseup","keydown"])window.addEventListener(i,Zo,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden&&yt==="play"&&$e("btnPause").onclick()});z0(J0,{joyBase:$e("joyBase"),joyKnob:$e("joyKnob"),btnJump:$e("btnJump"),btnPower:$e("btnPower")});var Nh=new D;function sg(i){let[e,t]=cd(),n=-Math.sin(Ft.yaw),s=-Math.cos(Ft.yaw),r=Math.cos(Ft.yaw),a=-Math.sin(Ft.yaw),o=n*-t+r*e,l=s*-t+a*e,c=Math.min(1,Math.hypot(o,l));c>.01&&(o/=c,l/=c);let h=c<=At.sneakMag,u=h?At.walk*(c/At.sneakMag):At.run;k.sneaking=h,k.noisy=!h&&k.grounded;let f=k.grounded?At.accel:At.airAccel,d=o*u,p=l*u;if(k.vel.x+=Math.max(-f*i,Math.min(f*i,d-k.vel.x)),k.vel.z+=Math.max(-f*i,Math.min(f*i,p-k.vel.z)),k.cast>0&&(k.vel.x*=.5,k.vel.z*=.5),c>.05){let b=Math.atan2(o,l)-k.yaw;b=Math.atan2(Math.sin(b),Math.cos(b)),k.yaw+=b*Math.min(1,i*12)}k.coyote-=i,st.jumpPressed&&(k.grounded||k.coyote>0)&&(k.vel.y=At.jumpV,k.grounded=!1,k.coyote=0,k.airT=0,Ct("jump"));let x=k.floating;k.floating=!1,k.grounded||(k.airT+=i,st.jump&&(k.airT>.22||k.vel.y<1.5)?k.ag>0?(k.floating=!0,k.ag-=i,k.vel.y+=(At.agRise-k.vel.y)*Math.min(1,i*6)):(k.vel.y=Math.max(k.vel.y-At.grav*i,At.glideV),k.floating=!0):k.vel.y=Math.max(k.vel.y-At.grav*i,-40)),k.floating&&!x&&D0(),!k.floating&&x&&Jo(),k.pos.x+=k.vel.x*i,k.pos.z+=k.vel.z*i,Ye.pushOut(k.pos,At.radius,At.height),k.pos.y+=k.vel.y*i;let m=Ye.ceilingAt(k.pos.x,k.pos.z,k.pos.y-k.vel.y*i,At.height,At.radius*.8);k.vel.y>0&&k.pos.y+At.height>m&&(k.pos.y=m-At.height,k.vel.y=0);let g=Ye.groundAt(k.pos.x,k.pos.z,k.pos.y,At.radius,.5);if(k.pos.y<=g+.001?(!k.grounded&&k.vel.y<-13?Ct("land",!0):k.grounded||Ct("land",!1),k.pos.y=g,k.vel.y<0&&(k.vel.y=0),k.grounded=!0,k.ag=At.agMax,k.coyote=.12):k.grounded&&k.pos.y-g<.55&&k.vel.y<=0?k.pos.y=g:k.grounded&&(k.grounded=!1,k.airT=.3),Ye.inWater(k.pos.x,k.pos.z)&&k.pos.y<.4){Ct("splash"),Ss(k.pos.clone().setY(.3),"#9fe8ff",18,5),Ms("","Splash. Aliens don\u2019t swim. Back to the last checkpoint.",3),Uh(!1),Ct("respawn");return}k.blinkCD-=i,k.powerCD-=i,k.cast-=i;let v=hn&&hn.chaser(k.pos.x,k.pos.z),M=(Xn.awakeNear(k.pos.x,k.pos.z,At.sleepR)||hn&&hn.awakeNear(k.pos.x,k.pos.z,Lt.sleepR))&&!(v&&k.powerCD>0),T=$e("btnPower"),_=M?"SLEEP":"BLINK";if(T.textContent!==_&&(T.textContent=_),T.classList.toggle("cool",M?k.powerCD>0:k.blinkCD>0),T.classList.toggle("danger",!!(M&&v&&v.d<Lt.sleepR)),st.powerPressed){if(M&&k.powerCD<=0){let y=Xn.sleepAround(k.pos.x,k.pos.z,At.sleepR),b=hn?hn.sleepAround(k.pos.x,k.pos.z,Lt.sleepR):0,P=y.n+b;y.refund>0&&(ie.panic=Math.max(0,ie.panic-y.refund),ie.lastRefund=y.refund,ie.refundT=1.2),k.powerCD=At.sleepCD,k.cast=.45,Ct("cast"),setTimeout(()=>Ct("sleep"),200),Ss(k.pos.clone().setY(k.pos.y+1.3),"#9ff7ff",20,7),P>2&&Ms("",`${P} people out cold.`,2)}else if(!M&&k.blinkCD<=0){let y=C=>{let U=Math.sin(C),I=Math.cos(C),O=0;for(let w=.5;w<=At.blinkDist;w+=.5){let F=k.pos.x+U*w,K=k.pos.z+I*w;if(Ye.solid(F,k.pos.y+.5,K)||Ye.solid(F,k.pos.y+1,K)||Ye.inWater(F,K)&&k.pos.y<.5||F<Ye.bounds[0]+1||F>Ye.bounds[2]-1||K<Ye.bounds[1]+1||K>Ye.bounds[3]-1)break;O=w}return O},b=k.yaw,P=y(b);if(v&&c<=.05){let C=Math.atan2(k.pos.x-v.m.x,k.pos.z-v.m.z);P=-1;for(let U of[0,.6,-.6,1.2,-1.2]){let I=y(C+U);I>P&&(P=I,b=C+U)}k.yaw=b}let R=Math.sin(b),N=Math.cos(b);P>.6&&(Ss(k.pos.clone().setY(k.pos.y+.6),"#3ff0ff",12,3),k.pos.x+=R*(P-.3),k.pos.z+=N*(P-.3),Ss(k.pos.clone().setY(k.pos.y+.6),"#3ff0ff",12,3),Ct("blink"),k.blinkCD=At.blinkCD)}}}function yd(i){if((st.camDX||st.camDY)&&(Ft.yaw-=st.camDX*.0065,Ft.pitch=Math.max(-.05,Math.min(1.15,Ft.pitch+st.camDY*.0045)),Ft.lastDrag=ie.t),ie.gazeT>0&&Vt){ie.gazeT-=i,(st.camDX||st.camDY)&&(ie.gazeT=0);let f=ie.gazeT<Oi.gazeStar,d=Vt.starDir,p=(f?Math.atan2(-d.x,-d.z):Math.atan2(k.pos.x-Vt.gateAt.x,k.pos.z-Vt.gateAt.z))-Ft.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),Ft.yaw+=p*Math.min(1,i*2.5),Ft.pitch+=((f?-.22:-.05)-Ft.pitch)*Math.min(1,i*2.5),ie.gazeT<=0&&(Ft.pitch=Math.max(Ft.pitch,-.05))}let[,e]=cd(),t=Math.hypot(k.vel.x,k.vel.z);if(ie.t-Ft.lastDrag>1.2&&t>1&&e<-.3){let f=k.yaw+Math.PI-Ft.yaw;f=Math.atan2(Math.sin(f),Math.cos(f)),Ft.yaw+=f*Math.min(1,i*1.4)}let n=k.pos.x,s=k.pos.y+1.15,r=k.pos.z,a=Math.cos(Ft.pitch),o=k.floating?At.camDist+1.2:At.camDist;Ft.dist+=(o-Ft.dist)*Math.min(1,i*3);let l=Math.sin(Ft.yaw)*a,c=Math.sin(Ft.pitch),h=Math.cos(Ft.yaw)*a,u=Ft.dist;for(let f=.6;f<=Ft.dist;f+=.35)if(Ye.solid(n+l*f,s+c*f,r+h*f)){u=Math.max(.8,f-.45);break}En.position.set(n+l*u,Math.max(s+c*u,Ye.groundAt(n+l*u,r+h*u,s+c*u)+.35),r+h*u),En.lookAt(n,s+.25,r)}var rg=$e("mini"),qe=rg.getContext("2d"),Ji={},Sr=(i,e)=>{Ji[i]!==e&&(Ji[i]=e,$e(i).textContent=e)},Ih=(i,e,t)=>{let n=i+e;Ji[n]!==t&&(Ji[n]=t,$e(i).style[e]=t)};function wS(){let i=Ft.yaw,e=wn.position,t=e.x-k.pos.x,n=e.z-k.pos.z,s=Math.hypot(t,n),r=t*Math.cos(i)-n*Math.sin(i),a=t*Math.sin(i)+n*Math.cos(i);Ih("objArrow","transform",`rotate(${Math.atan2(r,-a).toFixed(2)}rad)`),Sr("objLabel",gn.goal.label),Sr("objDist",s>1e3?(s/1e3).toFixed(1)+" km":Math.round(s)+" m"),Ih("panicFill","width",Math.min(100,ie.panic).toFixed(1)+"%");let o=ie.tier>=2;Ji.hot!==o&&(Ji.hot=o,$e("panic").classList.toggle("hot",o)),Sr("panicLbl",ie.tier>=2?"HUNTED":ie.tier>=1?"EDGY":"PANIC"),ie.refundT=Math.max(0,ie.refundT-1/60);let l=!k.grounded&&k.airT>Qn.airGrace,c=ie.pursued>0?"HUNTED":ie.refundT>0?"\u2212"+Math.round(ie.lastRefund)+" PANIC":l?"UNSEEN":k.inShade?"HIDDEN":k.sneaking?"QUIET":"";Sr("pip",c),Ih("pip","opacity",c?"1":"0");let h=ie.pursued===0&&(c==="HIDDEN"||c==="UNSEEN"||ie.refundT>0);Ji.pipHunt!==ie.pursued>0&&(Ji.pipHunt=ie.pursued>0,$e("pip").classList.toggle("hunt",ie.pursued>0)),Ji.pipHid!==h&&(Ji.pipHid=h,$e("pip").classList.toggle("hid",h)),Ih("vig","opacity",k.inShade?"1":"0"),Sr("coinN",`${ie.coins}/${Pa.length}`),Sr("logN",`${ie.logs}/1`),Vt&&Sr("humN",`${Vt.count}/${Vt.total}`);let u=Ye.minimap,f=rg.width,d=f/2,p=d/230/u.sc;qe.save(),qe.clearRect(0,0,f,f),qe.beginPath(),qe.arc(d,d,d-2,0,7),qe.clip(),qe.fillStyle=ei.outerGround,qe.fillRect(0,0,f,f),qe.translate(d,d),qe.rotate(i),qe.scale(p,p);let x=_=>(_-u.x0)*u.sc,m=_=>(_-u.z0)*u.sc;qe.translate(-x(k.pos.x),-m(k.pos.z)),qe.drawImage(u.canvas,0,0);let g=1/p;for(let _ of Xn.civs)Math.abs(_.x-k.pos.x)>240||Math.abs(_.z-k.pos.z)>240||(qe.fillStyle=_.state==="flee"||_.state==="notice"?"#ff3a3a":_.state==="sleep"?"#5ef0ff":"#ffffff",qe.fillRect(x(_.x)-2*g,m(_.z)-2*g,4*g,4*g));if(hn)for(let _ of hn.men)Math.abs(_.x-k.pos.x)>240||Math.abs(_.z-k.pos.z)>240||(qe.fillStyle=_.state==="sleep"||_.state==="groggy"?"#5ef0ff":_.state==="pursue"||_.state==="lock"?"#ff2a35":_.state==="search"?"#ffb020":"#c9d6ff",qe.beginPath(),qe.arc(x(_.x),m(_.z),4*g,0,7),qe.fill(),qe.strokeStyle="#0b1020",qe.lineWidth=1.5*g,qe.stroke());for(let _ of La)_.on||(qe.fillStyle="#3ff0ff",qe.beginPath(),qe.arc(x(_.pos.x),m(_.pos.z),4*g,0,7),qe.fill());qe.restore();let v=r*(d/230),S=a*(d/230),M=Math.hypot(v,S);M>d-12&&(v*=(d-12)/M,S*=(d-12)/M),qe.fillStyle="#ffe45a",qe.strokeStyle="#3a2600",qe.lineWidth=3,qe.beginPath(),qe.arc(d+v,d+S,8,0,7),qe.fill(),qe.stroke();let T=k.yaw-(Ft.yaw+Math.PI);qe.save(),qe.translate(d,d),qe.rotate(-T+Math.PI),qe.fillStyle="#93cf3a",qe.strokeStyle="#102000",qe.lineWidth=3,qe.beginPath(),qe.moveTo(0,-11),qe.lineTo(8,8),qe.lineTo(0,4),qe.lineTo(-8,8),qe.closePath(),qe.stroke(),qe.fill(),qe.restore(),qe.fillStyle="#fff",qe.font="bold 20px sans-serif",qe.textAlign="center",qe.textBaseline="middle",qe.fillText("N",d+Math.sin(-i)*(d-14)*-1,d-Math.cos(i)*(d-14))}function ag(i){ie.time+=i,ie.shadeT-=i,ie.shadeT<=0&&(ie.shadeT=.1,k.inShade=Ye.enclosed(k.pos.x,k.pos.y,k.pos.z));let e=Xn.update(i,{x:k.pos.x,y:k.pos.y,z:k.pos.z,active:yt==="play"&&ie.grace<=0,sneaking:k.sneaking,noisy:k.noisy,shade:k.inShade,tier:ie.tier,lastSeen:ie.lastSeen,airborne:!k.grounded&&k.airT>Qn.airGrace},En);ie.grace-=i,e.panicGain>0?(ie.panic+=e.panicGain,ie.witnesses+=e.witnesses,ie.calmT=0,e.seen&&(ie.lastSeen=e.seen)):e.fleeing?ie.calmT=0:ie.calmT+=i,ie.panic>=100&&yt==="play"&&(hn&&hn.callIn(k.pos.x,k.pos.z,k.pos.y)&&(Ct("radio"),Ct("siren"),Ms("SPOTTED","They called it in. Something is coming.",3)),ie.panic=At.tierHunted,ie.calmT=0),ie.calmT>At.panicHold&&(ie.panic=Math.max(0,ie.panic-i*At.panicDrain)),ie.tier=ie.panic>=At.tierHunted?2:ie.panic>=At.tierEdgy?1:0;let t=hn?hn.update(i,{x:k.pos.x,y:k.pos.y,z:k.pos.z,active:yt==="play"&&ie.grace<=0,sneaking:k.sneaking,shade:k.inShade},En):{captured:!1,pursuing:0,spotted:!1};if(ie.pursued=t.pursuing,rd(ie.tier>=1||t.pursuing>0),t.captured&&yt==="play"){yt="caught",ie.caughtT=0,Ct("grab"),Ct("alert"),Jo(),$e("flash").style.opacity=1,ti("ovCaught"),$o(.12);return}let n=Nh,s=new Be,r=new kt,a=new D;if(Pa.forEach((c,h)=>{!c.got&&c.p.distanceToSquared(n.set(k.pos.x,k.pos.y+.6,k.pos.z))<1.6&&(c.got=!0,ie.coins++,Ct("coin"),Ss(c.p,"#ffe45a",8,3)),r.setFromAxisAngle(new D(0,1,0),ie.t*2+h),a.setScalar(c.got?1e-4:1),s.compose(new D(c.p.x,c.p.y+Math.sin(ie.t*2.5+h)*.15,c.p.z),r,a),br.setMatrixAt(h,s)}),br.instanceMatrix.needsUpdate=!0,La.forEach((c,h)=>{c.ring.rotation.z+=i,!c.on&&c.pos.distanceTo(Nh.set(k.pos.x,c.pos.y,k.pos.z))<3&&Math.abs(k.pos.y-c.pos.y)<3&&(c.on=!0,Q0(c),k.cp.copy(c.pos),k.cpYaw=k.yaw,Ct("ckpt"),Ms("","Checkpoint",1.6))}),_i.visible&&(_i.getObjectByName("tab").rotation.y+=i*1.5,_i.position.y=gn.log[1]+Math.sin(ie.t*2)*.12,_i.position.distanceTo(Nh.set(k.pos.x,k.pos.y+.3,k.pos.z))<1.8&&(_i.visible=!1,ie.logs=1,Ct("ckpt"),Ms("Ship\u2019s log \xB7 "+ei.name,Sa[Dn].log,8))),Vt){let c=Vt.update(i,ie.t,k.pos);vh(Vt.level,Vt.pulse),c&&c.type==="hear"?Ms("","Something close by is humming. It sounds like home.",4.5):c&&c.type==="find"?(xd(),Ct("hum"),Ss(c.at,"#ffc46b",24,5),Ms(`${c.place.name} \xB7 ${Vt.count}/${Vt.total}`,c.place.line+(c.last?" <i>Something in the park has started to hum.</i>":""),c.last?11:8)):c&&c.type==="open"?(xd(),Ct("portal"),Ss(c.at,"#9ffff0",40,9),ie.grace=Math.max(ie.grace,Oi.openGrace),ie.gazeT=Oi.gazeT,Ms(c.gate.name,c.gate.line,11,!0)):c&&c.type==="revisit"&&Ms(c.gate.name,c.gate.line,8,!0)}let o=wn.getObjectByName("core");o&&(o.rotation.y+=i*1.6,o.rotation.x+=i*.7,o.position.y=1+Math.sin(ie.t*2)*.15);let l=gn.goal.radius||1.6;wn.visible&&Math.hypot(wn.position.x-k.pos.x,wn.position.z-k.pos.z)<l&&Math.abs(wn.position.y-k.pos.y)<2.5&&AS();for(let c of Ye.anim)c(ie.t)}function AS(){if(Jo(),rd(!1),Dn===4){yt="launch",ie.launchT=0,Ct("part"),setTimeout(()=>Ct("launch"),900),xi.root.visible=!1,wn.visible=!1,Ss(k.pos.clone().setY(1),"#ffe45a",30,6);return}Ct(Dn===0?"win":"part"),wn.visible=!1,Ss(k.pos.clone().setY(1),"#ffe45a",30,6),og()}function og(){yt="end";let i=ei.id,e=Nn.best[i];!e||ie.time<e.time?Nn.best[i]={time:ie.time,coins:Math.max(ie.coins,e?e.coins:0)}:Nn.best[i].coins=Math.max(e.coins,ie.coins),Nn.unlocked=Math.max(Nn.unlocked,Math.min(Vn.length,Dn+2)),xd();let t=Sa[Dn];$e("endKick").textContent=t.endKick,$e("endTitle").textContent=t.endTitle,$e("endStory").textContent=Dn===4?"The ship remembered the way. Thanks for playing Long Way Home.":t.endStory,$e("endStats").innerHTML=`<div><b>${tg(ie.time)}</b>time</div><div><b>${ie.coins}/${Pa.length}</b>stardust</div><div><b>${ie.witnesses}</b>people spooked</div>${Vt?`<div><b>${Vt.count}/${Vt.total}</b>hums found</div>`:""}`,$e("btnNext").hidden=Dn>=Vn.length-1,ti("ovEnd"),$o(.2)}var Z0=performance.now(),pd=0,md=0,gd=0;function lg(i){requestAnimationFrame(lg);let e=Math.min(.05,(i-Z0)/1e3);if(Z0=i,ie.t+=e,!!Ye){if(pd+=e,md++,gd+=e,gd>2.5){let t=md/pd;t<34&&Ph>.9&&(Ph-=.15,wi.setPixelRatio(Ph),vd()),pd=0,md=0,gd=0,window.__fps=t}if(yt==="play")sg(e),yd(e),ag(e);else if(yt==="caught")ie.caughtT+=e,Xn.update(e,{x:k.pos.x,y:k.pos.y,z:k.pos.z,active:!1},En),yd(e),ie.caughtT>2.4&&($e("flash").style.opacity=0,ie.panic=0,ie.calmT=99,ie.tier=0,ie.lastSeen=null,Xn.reset(),hn&&hn.reset(),Uh(!1),Ct("respawn"),ti(null),yt="play",$o(.38));else if(yt==="launch"){ie.launchT+=e;let t=gn.ship.group,n=ie.launchT;t.position.y=2.2+Math.max(0,n-1)**2*2.2,t.rotation.y+=e*(1+n*2),t.rotation.x*=.98,gn.ship.lights.color.setHSL(n*.3%1,1,.6),En.position.lerp(Nh.set(t.position.x+30,8+n*3,t.position.z+34),e*1.5),En.lookAt(t.position),Xn.update(e,{x:0,y:-999,z:0,active:!1},En),n>6&&og()}else if(yt==="title"||yt==="card"||yt==="end"||yt==="loading"){let t=ie.t*.2;En.position.set(k.pos.x+Math.sin(t)*4.6,k.pos.y+1.5,k.pos.z+Math.cos(t)*4.6),En.lookAt(k.pos.x-Math.cos(t)*1.7,k.pos.y+1.3,k.pos.z+Math.sin(t)*1.7),Xn.update(e,{x:k.pos.x,y:k.pos.y,z:k.pos.z,active:!1},En)}for(let t of Md)t.life<=0||(t.life-=e,t.s.position.addScaledVector(t.v,e),t.v.y-=6*e,t.s.scale.setScalar(Math.max(.01,t.life)*.9),t.life<=0&&(t.s.visible=!1));ie.toastT>0&&(ie.toastT-=e,ie.toastT<=0&&($e("toast").hidden=!0)),ie.hintT>0&&(ie.hintT-=e,ie.hintT<=0&&($e("hint").textContent="")),xi.root.position.copy(k.pos),xi.root.rotation.y=k.yaw,xi.update(e,{speed:yt==="play"?Math.hypot(k.vel.x,k.vel.z):0,grounded:k.grounded,vy:k.vel.y,floating:k.floating,casting:k.cast>0,sneaking:k.sneaking&&yt==="play",hidden:k.inShade&&yt==="play",hum:Vt&&yt==="play"?Vt.pulse*(.35+.65*Vt.level):0}),yt!=="play"&&vh(0,0),Qo.follow(k.pos),Ye.look&&Ye.look.tick(ie.t),Ye.cullFar(En,_d+40),wi.render(Zt,En),q0(e,wi,yt==="play",Xn?Xn.civs.length:0),yt==="play"&&wS(),H0()}}function RS(){X0();let i=Math.min(Vn.length-1,Number(Tr.get("level")||0));j0(i),yt="title",ti("ovTitle"),$e("hud").classList.add("hidden"),Tr.has("play")&&(ti(null),yt="play",Dh()),requestAnimationFrame(lg)}window.__game={sim(i){let e=.016666666666666666;for(let t=0;t<i*60;t++)ie.t+=e,yt==="play"&&(sg(e),yd(e),ag(e)),st.jumpPressed=!1,st.powerPressed=!1},renderer:wi,camera:En,P:k,G:ie,cam:Ft,get world(){return Ye},get crowd(){return Xn},input:st,startLevel:ng,LEVELS:Vn,setState:i=>{yt=i},get state(){return yt},get cpList(){return gn?gn.checkpoints.map(i=>[i[0],i[2]]):[]},get hunters(){return hn},HUNT:Lt,get hums(){return Vt},save:Nn};RS();"serviceWorker"in navigator&&navigator.serviceWorker.register("../sw.js").catch(()=>{});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
