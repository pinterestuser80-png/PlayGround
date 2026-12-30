(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const cl="180",Ih=0,zl=1,Lh=2,_d=1,Md=2,qn=3,ui=0,en=1,Ut=2,di=0,cs=1,Zn=2,Ol=3,Fl=4,Dh=5,Ai=100,kh=101,Nh=102,Uh=103,zh=104,Oh=200,Fh=201,Bh=202,Hh=203,oo=204,lo=205,Vh=206,Gh=207,Wh=208,$h=209,Xh=210,qh=211,Yh=212,jh=213,Kh=214,co=0,ho=1,uo=2,fs=3,fo=4,po=5,mo=6,go=7,bd=0,Zh=1,Jh=2,hi=0,Qh=1,eu=2,tu=3,Sd=4,nu=5,iu=6,su=7,wd=300,ps=301,ms=302,vo=303,xo=304,dr=306,Qa=1e3,Ri=1001,yo=1002,fn=1003,au=1004,la=1005,Nn=1006,gr=1007,Pi=1008,Fn=1009,Ed=1010,Td=1011,Ys=1012,dl=1013,Di=1014,Un=1015,oa=1016,hl=1017,ul=1018,js=1020,Ad=35902,Cd=35899,Rd=1021,Pd=1022,Ln=1023,Ks=1026,Zs=1027,fl=1028,pl=1029,Id=1030,ml=1031,gl=1033,Wa=33776,$a=33777,Xa=33778,qa=33779,_o=35840,Mo=35841,bo=35842,So=35843,wo=36196,Eo=37492,To=37496,Ao=37808,Co=37809,Ro=37810,Po=37811,Io=37812,Lo=37813,Do=37814,ko=37815,No=37816,Uo=37817,zo=37818,Oo=37819,Fo=37820,Bo=37821,Ho=36492,Vo=36494,Go=36495,Wo=36283,$o=36284,Xo=36285,qo=36286,ru=3200,ou=3201,Ld=0,lu=1,Jn="",Wt="srgb",gs="srgb-linear",er="linear",xt="srgb",Fi=7680,Bl=519,cu=512,du=513,hu=514,Dd=515,uu=516,fu=517,pu=518,mu=519,Yo=35044,Hl="300 es",zn=2e3,tr=2001;class bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vl=1234567;const Vs=Math.PI/180,vs=180/Math.PI;function On(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function vl(s,e){return(s%e+e)%e}function gu(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function vu(s,e,t){return s!==e?(t-s)/(e-s):0}function Gs(s,e,t){return(1-t)*s+t*e}function xu(s,e,t,n){return Gs(s,e,1-Math.exp(-t*n))}function yu(s,e=1){return e-Math.abs(vl(s,e*2)-e)}function _u(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function bu(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Su(s,e){return s+Math.random()*(e-s)}function wu(s){return s*(.5-Math.random())}function Eu(s){s!==void 0&&(Vl=s);let e=Vl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tu(s){return s*Vs}function Au(s){return s*vs}function Cu(s){return(s&s-1)===0&&s!==0}function Ru(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Iu(s,e,t,n,i){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),d=r((e+n)/2),u=a((e-n)/2),f=r((e-n)/2),h=a((n-e)/2),m=r((n-e)/2);switch(i){case"XYX":s.set(o*d,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*d,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*d,o*c);break;case"XZX":s.set(o*d,l*m,l*h,o*c);break;case"YXY":s.set(l*h,o*d,l*m,o*c);break;case"ZYZ":s.set(l*m,l*h,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function In(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Dn={DEG2RAD:Vs,RAD2DEG:vs,generateUUID:On,clamp:st,euclideanModulo:vl,mapLinear:gu,inverseLerp:vu,lerp:Gs,damp:xu,pingpong:yu,smoothstep:_u,smootherstep:Mu,randInt:bu,randFloat:Su,randFloatSpread:wu,seededRandom:Eu,degToRad:Tu,radToDeg:Au,isPowerOfTwo:Cu,ceilPowerOfTwo:Ru,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Iu,normalize:gt,denormalize:In};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ss{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let l=n[i+0],c=n[i+1],d=n[i+2],u=n[i+3];const f=a[r+0],h=a[r+1],m=a[r+2],g=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=h,e[t+2]=m,e[t+3]=g;return}if(u!==g||l!==f||c!==h||d!==m){let v=1-o;const p=l*f+c*h+d*m+u*g,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const M=Math.sqrt(y),E=Math.atan2(M,p*x);v=Math.sin(v*E)/M,o=Math.sin(o*E)/M}const _=o*x;if(l=l*v+f*_,c=c*v+h*_,d=d*v+m*_,u=u*v+g*_,v===1-o){const M=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=M,c*=M,d*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],u=a[r],f=a[r+1],h=a[r+2],m=a[r+3];return e[t]=o*m+d*u+l*h-c*f,e[t+1]=l*m+d*f+c*u-o*h,e[t+2]=c*m+d*h+o*f-l*u,e[t+3]=d*m-o*u-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),u=o(a/2),f=l(n/2),h=l(i/2),m=l(a/2);switch(r){case"XYZ":this._x=f*d*u+c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u-f*h*m;break;case"YXZ":this._x=f*d*u+c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u+f*h*m;break;case"ZXY":this._x=f*d*u-c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u-f*h*m;break;case"ZYX":this._x=f*d*u-c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u+f*h*m;break;case"YZX":this._x=f*d*u+c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u-f*h*m;break;case"XZY":this._x=f*d*u-c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u+f*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],f=n+o+u;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-l)*h,this._y=(a-c)*h,this._z=(r-i)*h}else if(n>o&&n>u){const h=2*Math.sqrt(1+n-o-u);this._w=(d-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(a+c)/h}else if(o>u){const h=2*Math.sqrt(1+o-n-u);this._w=(a-c)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+u-n-o);this._w=(r-i)/h,this._x=(a+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+r*o+i*c-a*l,this._y=i*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-i*o,this._w=r*d-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const h=1-t;return this._w=h*r+t*this._w,this._x=h*n+t*this._x,this._y=h*i+t*this._y,this._z=h*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),d=2*(o*t-a*i),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*d,this.y=n+l*d+o*c-a*u,this.z=i+l*u+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vr.copy(this).projectOnVector(e),this.sub(vr)}reflect(e){return this.sub(vr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vr=new I,Gl=new Ss;class Qe{constructor(e,t,n,i,a,r,o,l,c){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c)}set(e,t,n,i,a,r,o,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],f=n[2],h=n[5],m=n[8],g=i[0],v=i[3],p=i[6],x=i[1],y=i[4],_=i[7],M=i[2],E=i[5],R=i[8];return a[0]=r*g+o*x+l*M,a[3]=r*v+o*y+l*E,a[6]=r*p+o*_+l*R,a[1]=c*g+d*x+u*M,a[4]=c*v+d*y+u*E,a[7]=c*p+d*_+u*R,a[2]=f*g+h*x+m*M,a[5]=f*v+h*y+m*E,a[8]=f*p+h*_+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-n*a*d+n*o*l+i*a*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*r-o*c,f=o*l-d*a,h=c*a-r*l,m=t*u+n*f+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=u*g,e[1]=(i*c-d*n)*g,e[2]=(o*n-i*r)*g,e[3]=f*g,e[4]=(d*t-i*l)*g,e[5]=(i*a-o*t)*g,e[6]=h*g,e[7]=(n*l-c*t)*g,e[8]=(r*t-n*a)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xr.makeScale(e,t)),this}rotate(e){return this.premultiply(xr.makeRotation(-e)),this}translate(e,t){return this.premultiply(xr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const xr=new Qe;function kd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lu(){const s=nr("canvas");return s.style.display="block",s}const Wl={};function Js(s){s in Wl||(Wl[s]=!0,console.warn(s))}function Du(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const $l=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ku(){const s={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===xt&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xt&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?er:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[gs]:{primaries:e,whitePoint:n,transfer:er,toXYZ:$l,fromXYZ:Xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:$l,fromXYZ:Xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),s}const ft=ku();function ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Bi;class Nu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=nr("canvas")),Bi.width=e.width,Bi.height=e.height;const i=Bi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=nr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=ti(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uu=0;class xl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(yr(i[r].image)):a.push(yr(i[r]))}else a=yr(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function yr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zu=0;const _r=new I;class Yt extends bs{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Ri,i=Ri,a=Nn,r=Pi,o=Ln,l=Fn,c=Yt.DEFAULT_ANISOTROPY,d=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=On(),this.name="",this.source=new xl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_r).x}get height(){return this.source.getSize(_r).y}get depth(){return this.source.getSize(_r).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=wd;Yt.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,n=0,i=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,c=l[0],d=l[4],u=l[8],f=l[1],h=l[5],m=l[9],g=l[2],v=l[6],p=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-v)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+v)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(h+1)/2,M=(p+1)/2,E=(d+f)/4,R=(u+g)/4,P=(m+v)/4;return y>_&&y>M?y<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(y),i=E/n,a=R/n):_>M?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=E/i,a=P/i):M<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(M),n=R/a,i=P/a),this.set(n,i,a,t),this}let x=Math.sqrt((v-m)*(v-m)+(u-g)*(u-g)+(f-d)*(f-d));return Math.abs(x)<.001&&(x=1),this.x=(v-m)/x,this.y=(u-g)/x,this.z=(f-d)/x,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ou extends bs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);const i={width:e,height:t,depth:n.depth},a=new Yt(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new xl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends Ou{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Nd extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fu extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ui{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Tn):Tn.fromBufferAttribute(a,r),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),da.subVectors(this.max,As),Hi.subVectors(e.a,As),Vi.subVectors(e.b,As),Gi.subVectors(e.c,As),ii.subVectors(Vi,Hi),si.subVectors(Gi,Vi),vi.subVectors(Hi,Gi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-vi.z,vi.y,ii.z,0,-ii.x,si.z,0,-si.x,vi.z,0,-vi.x,-ii.y,ii.x,0,-si.y,si.x,0,-vi.y,vi.x,0];return!Mr(t,Hi,Vi,Gi,da)||(t=[1,0,0,0,1,0,0,0,1],!Mr(t,Hi,Vi,Gi,da))?!1:(ha.crossVectors(ii,si),t=[ha.x,ha.y,ha.z],Mr(t,Hi,Vi,Gi,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vn=[new I,new I,new I,new I,new I,new I,new I,new I],Tn=new I,ca=new Ui,Hi=new I,Vi=new I,Gi=new I,ii=new I,si=new I,vi=new I,As=new I,da=new I,ha=new I,xi=new I;function Mr(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){xi.fromArray(s,a);const o=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),d=n.dot(xi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Bu=new Ui,Cs=new I,br=new I;class zi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Bu.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);const t=Cs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Cs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(br)),this.expandByPoint(Cs.copy(e.center).sub(br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Gn=new I,Sr=new I,ua=new I,ai=new I,wr=new I,fa=new I,Er=new I;class yl{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sr.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(Sr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ua),o=ai.dot(this.direction),l=-ai.dot(ua),c=ai.lengthSq(),d=Math.abs(1-r*r);let u,f,h,m;if(d>0)if(u=r*l-o,f=r*o-l,m=a*d,u>=0)if(f>=-m)if(f<=m){const g=1/d;u*=g,f*=g,h=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),h=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),h=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),h=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-a,-l),a),h=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),h=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),h=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sr).addScaledVector(ua,f),h}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),d>=0?(a=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(a=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,a){wr.subVectors(t,e),fa.subVectors(n,e),Er.crossVectors(wr,fa);let r=this.direction.dot(Er),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ai.subVectors(this.origin,e);const l=o*this.direction.dot(fa.crossVectors(ai,fa));if(l<0)return null;const c=o*this.direction.dot(wr.cross(ai));if(c<0||l+c>r)return null;const d=-o*ai.dot(Er);return d<0?null:this.at(d/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,n,i,a,r,o,l,c,d,u,f,h,m,g,v){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c,d,u,f,h,m,g,v)}set(e,t,n,i,a,r,o,l,c,d,u,f,h,m,g,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=f,p[3]=h,p[7]=m,p[11]=g,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Wi.setFromMatrixColumn(e,0).length(),a=1/Wi.setFromMatrixColumn(e,1).length(),r=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const f=r*d,h=r*u,m=o*d,g=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=h+m*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=m+h*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*d,h=l*u,m=c*d,g=c*u;t[0]=f+g*o,t[4]=m*o-h,t[8]=r*c,t[1]=r*u,t[5]=r*d,t[9]=-o,t[2]=h*o-m,t[6]=g+f*o,t[10]=r*l}else if(e.order==="ZXY"){const f=l*d,h=l*u,m=c*d,g=c*u;t[0]=f-g*o,t[4]=-r*u,t[8]=m+h*o,t[1]=h+m*o,t[5]=r*d,t[9]=g-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const f=r*d,h=r*u,m=o*d,g=o*u;t[0]=l*d,t[4]=m*c-h,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,h=r*c,m=o*l,g=o*c;t[0]=l*d,t[4]=g-f*u,t[8]=m*u+h,t[1]=u,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=h*u+m,t[10]=f-g*u}else if(e.order==="XZY"){const f=r*l,h=r*c,m=o*l,g=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=f*u+g,t[5]=r*d,t[9]=h*u-m,t[2]=m*u-h,t[6]=o*d,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hu,e,Vu)}lookAt(e,t,n){const i=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ri.crossVectors(n,cn),ri.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ri.crossVectors(n,cn)),ri.normalize(),pa.crossVectors(cn,ri),i[0]=ri.x,i[4]=pa.x,i[8]=cn.x,i[1]=ri.y,i[5]=pa.y,i[9]=cn.y,i[2]=ri.z,i[6]=pa.z,i[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],f=n[9],h=n[13],m=n[2],g=n[6],v=n[10],p=n[14],x=n[3],y=n[7],_=n[11],M=n[15],E=i[0],R=i[4],P=i[8],b=i[12],S=i[1],A=i[5],L=i[9],z=i[13],G=i[2],N=i[6],O=i[10],$=i[14],W=i[3],ae=i[7],fe=i[11],J=i[15];return a[0]=r*E+o*S+l*G+c*W,a[4]=r*R+o*A+l*N+c*ae,a[8]=r*P+o*L+l*O+c*fe,a[12]=r*b+o*z+l*$+c*J,a[1]=d*E+u*S+f*G+h*W,a[5]=d*R+u*A+f*N+h*ae,a[9]=d*P+u*L+f*O+h*fe,a[13]=d*b+u*z+f*$+h*J,a[2]=m*E+g*S+v*G+p*W,a[6]=m*R+g*A+v*N+p*ae,a[10]=m*P+g*L+v*O+p*fe,a[14]=m*b+g*z+v*$+p*J,a[3]=x*E+y*S+_*G+M*W,a[7]=x*R+y*A+_*N+M*ae,a[11]=x*P+y*L+_*O+M*fe,a[15]=x*b+y*z+_*$+M*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],f=e[10],h=e[14],m=e[3],g=e[7],v=e[11],p=e[15];return m*(+a*l*u-i*c*u-a*o*f+n*c*f+i*o*h-n*l*h)+g*(+t*l*h-t*c*f+a*r*f-i*r*h+i*c*d-a*l*d)+v*(+t*c*u-t*o*h-a*r*u+n*r*h+a*o*d-n*c*d)+p*(-i*o*d-t*l*u+t*o*f+i*r*u-n*r*f+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],f=e[10],h=e[11],m=e[12],g=e[13],v=e[14],p=e[15],x=u*v*c-g*f*c+g*l*h-o*v*h-u*l*p+o*f*p,y=m*f*c-d*v*c-m*l*h+r*v*h+d*l*p-r*f*p,_=d*g*c-m*u*c+m*o*h-r*g*h-d*o*p+r*u*p,M=m*u*l-d*g*l-m*o*f+r*g*f+d*o*v-r*u*v,E=t*x+n*y+i*_+a*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=x*R,e[1]=(g*f*a-u*v*a-g*i*h+n*v*h+u*i*p-n*f*p)*R,e[2]=(o*v*a-g*l*a+g*i*c-n*v*c-o*i*p+n*l*p)*R,e[3]=(u*l*a-o*f*a-u*i*c+n*f*c+o*i*h-n*l*h)*R,e[4]=y*R,e[5]=(d*v*a-m*f*a+m*i*h-t*v*h-d*i*p+t*f*p)*R,e[6]=(m*l*a-r*v*a-m*i*c+t*v*c+r*i*p-t*l*p)*R,e[7]=(r*f*a-d*l*a+d*i*c-t*f*c-r*i*h+t*l*h)*R,e[8]=_*R,e[9]=(m*u*a-d*g*a-m*n*h+t*g*h+d*n*p-t*u*p)*R,e[10]=(r*g*a-m*o*a+m*n*c-t*g*c-r*n*p+t*o*p)*R,e[11]=(d*o*a-r*u*a-d*n*c+t*u*c+r*n*h-t*o*h)*R,e[12]=M*R,e[13]=(d*g*i-m*u*i+m*n*f-t*g*f-d*n*v+t*u*v)*R,e[14]=(m*o*i-r*g*i-m*n*l+t*g*l+r*n*v-t*o*v)*R,e[15]=(r*u*i-d*o*i+d*n*l-t*u*l-r*n*f+t*o*f)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*r,0,c*l-i*o,d*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,d=r+r,u=o+o,f=a*c,h=a*d,m=a*u,g=r*d,v=r*u,p=o*u,x=l*c,y=l*d,_=l*u,M=n.x,E=n.y,R=n.z;return i[0]=(1-(g+p))*M,i[1]=(h+_)*M,i[2]=(m-y)*M,i[3]=0,i[4]=(h-_)*E,i[5]=(1-(f+p))*E,i[6]=(v+x)*E,i[7]=0,i[8]=(m+y)*R,i[9]=(v-x)*R,i[10]=(1-(f+g))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let a=Wi.set(i[0],i[1],i[2]).length();const r=Wi.set(i[4],i[5],i[6]).length(),o=Wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],An.copy(this);const c=1/a,d=1/r,u=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=d,An.elements[5]*=d,An.elements[6]*=d,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,i,a,r,o=zn,l=!1){const c=this.elements,d=2*a/(t-e),u=2*a/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let m,g;if(l)m=a/(r-a),g=r*a/(r-a);else if(o===zn)m=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===tr)m=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=zn,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i);let m,g;if(l)m=1/(r-a),g=r/(r-a);else if(o===zn)m=-2/(r-a),g=-(r+a)/(r-a);else if(o===tr)m=-1/(r-a),g=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Wi=new I,An=new pt,Hu=new I(0,0,0),Vu=new I(1,1,1),ri=new I,pa=new I,cn=new I,ql=new pt,Yl=new Ss;class Bn{constructor(e=0,t=0,n=0,i=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],d=i[9],u=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-st(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Ud{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gu=0;const jl=new I,$i=new Ss,Wn=new pt,ma=new I,Rs=new I,Wu=new I,$u=new Ss,Kl=new I(1,0,0),Zl=new I(0,1,0),Jl=new I(0,0,1),Ql={type:"added"},Xu={type:"removed"},Xi={type:"childadded",child:null},Tr={type:"childremoved",child:null};class Lt extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new I,t=new Bn,n=new Ss,i=new I(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new Qe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ud,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Kl,e)}rotateY(e){return this.rotateOnAxis(Zl,e)}rotateZ(e){return this.rotateOnAxis(Jl,e)}translateOnAxis(e,t){return jl.copy(e).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kl,e)}translateY(e){return this.translateOnAxis(Zl,e)}translateZ(e){return this.translateOnAxis(Jl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Rs,ma,this.up):Wn.lookAt(ma,Rs,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(Wn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Wu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,$u,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),u=r(e.shapes),f=r(e.skeletons),h=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Lt.DEFAULT_UP=new I(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new I,$n=new I,Ar=new I,Xn=new I,qi=new I,Yi=new I,ec=new I,Cr=new I,Rr=new I,Pr=new I,Ir=new yt,Lr=new yt,Dr=new yt;class wn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Cn.subVectors(e,t),i.cross(Cn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Cn.subVectors(i,t),$n.subVectors(n,t),Ar.subVectors(e,t);const r=Cn.dot(Cn),o=Cn.dot($n),l=Cn.dot(Ar),c=$n.dot($n),d=$n.dot(Ar),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,h=(c*l-o*d)*f,m=(r*d-o*l)*f;return a.set(1-h-m,m,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,a,r,o,l){return this.getBarycoord(e,t,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Xn.x),l.addScaledVector(r,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,i,a,r){return Ir.setScalar(0),Lr.setScalar(0),Dr.setScalar(0),Ir.fromBufferAttribute(e,t),Lr.fromBufferAttribute(e,n),Dr.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ir,a.x),r.addScaledVector(Lr,a.y),r.addScaledVector(Dr,a.z),r}static isFrontFacing(e,t,n,i){return Cn.subVectors(n,t),$n.subVectors(e,t),Cn.cross($n).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Cn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return wn.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;qi.subVectors(i,n),Yi.subVectors(a,n),Cr.subVectors(e,n);const l=qi.dot(Cr),c=Yi.dot(Cr);if(l<=0&&c<=0)return t.copy(n);Rr.subVectors(e,i);const d=qi.dot(Rr),u=Yi.dot(Rr);if(d>=0&&u<=d)return t.copy(i);const f=l*u-d*c;if(f<=0&&l>=0&&d<=0)return r=l/(l-d),t.copy(n).addScaledVector(qi,r);Pr.subVectors(e,a);const h=qi.dot(Pr),m=Yi.dot(Pr);if(m>=0&&h<=m)return t.copy(a);const g=h*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Yi,o);const v=d*m-h*u;if(v<=0&&u-d>=0&&h-m>=0)return ec.subVectors(a,i),o=(u-d)/(u-d+(h-m)),t.copy(i).addScaledVector(ec,o);const p=1/(v+g+f);return r=g*p,o=f*p,t.copy(n).addScaledVector(qi,r).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function kr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=vl(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=kr(r,a,e+1/3),this.g=kr(r,a,e),this.b=kr(r,a,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t=Wt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return ft.workingToColorSpace(qt.copy(this),e),Math.round(st(qt.r*255,0,255))*65536+Math.round(st(qt.g*255,0,255))*256+Math.round(st(qt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(qt.copy(this),t);const n=qt.r,i=qt.g,a=qt.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=d<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Wt){ft.workingToColorSpace(qt.copy(this),e);const t=qt.r,n=qt.g,i=qt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(ga);const n=Gs(oi.h,ga.h,t),i=Gs(oi.s,ga.s,t),a=Gs(oi.l,ga.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new Je;Je.NAMES=zd;let qu=0;class fi extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=On(),this.name="",this.type="Material",this.blending=cs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=lo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oo&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qn extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new I,va=new ge;let Yu=0;class $t{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),a=gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yo&&(e.usage=this.usage),e}}class Od extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fd extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ju=0;const vn=new pt,Nr=new Lt,ji=new I,dn=new Ui,Ps=new Ui,Bt=new I;class bt extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kd(e)?Fd:Od)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Qe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Nr.lookAt(e),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];dn.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(dn.min,Ps.min),dn.expandByPoint(Bt),Bt.addVectors(dn.max,Ps.max),dn.expandByPoint(Bt)):(dn.expandByPoint(Ps.min),dn.expandByPoint(Ps.max))}dn.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)Bt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Bt.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(e,c),Bt.add(ji)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;const c=new I,d=new I,u=new I,f=new ge,h=new ge,m=new ge,g=new I,v=new I;function p(P,b,S){c.fromBufferAttribute(n,P),d.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(a,P),h.fromBufferAttribute(a,b),m.fromBufferAttribute(a,S),d.sub(c),u.sub(c),h.sub(f),m.sub(f);const A=1/(h.x*m.y-m.x*h.y);isFinite(A)&&(g.copy(d).multiplyScalar(m.y).addScaledVector(u,-h.y).multiplyScalar(A),v.copy(u).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(A),o[P].add(g),o[b].add(g),o[S].add(g),l[P].add(v),l[b].add(v),l[S].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){const S=x[P],A=S.start,L=S.count;for(let z=A,G=A+L;z<G;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const y=new I,_=new I,M=new I,E=new I;function R(P){M.fromBufferAttribute(i,P),E.copy(M);const b=o[P];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(E,b);const A=_.dot(l[P])<0?-1:1;r.setXYZW(P,y.x,y.y,y.z,A)}for(let P=0,b=x.length;P<b;++P){const S=x[P],A=S.start,L=S.count;for(let z=A,G=A+L;z<G;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const i=new I,a=new I,r=new I,o=new I,l=new I,c=new I,d=new I,u=new I;if(e)for(let f=0,h=e.count;f<h;f+=3){const m=e.getX(f+0),g=e.getX(f+1),v=e.getX(f+2);i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),d.subVectors(r,a),u.subVectors(i,a),d.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),o.add(d),l.add(d),c.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),d.subVectors(r,a),u.subVectors(i,a),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,f=new c.constructor(l.length*d);let h=0,m=0;for(let g=0,v=l.length;g<v;g++){o.isInterleavedBufferAttribute?h=l[g]*o.data.stride+o.offset:h=l[g]*d;for(let p=0;p<d;p++)f[m++]=c[h++]}return new $t(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,u=c.length;d<u;d++){const f=c[d],h=e(f,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){const h=c[u];d.push(h.toJSON(e.data))}d.length>0&&(i[l]=d,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],u=a[c];for(let f=0,h=u.length;f<h;f++)d.push(u[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tc=new pt,yi=new yl,xa=new zi,nc=new I,ya=new I,_a=new I,Ma=new I,Ur=new I,ba=new I,ic=new I,Sa=new I;class U extends Lt{constructor(e=new bt,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){ba.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],u=a[l];d!==0&&(Ur.fromBufferAttribute(u,e),r?ba.addScaledVector(Ur,d):ba.addScaledVector(Ur.sub(t),d))}t.add(ba)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(a),yi.copy(e.ray).recast(e.near),!(xa.containsPoint(yi.origin)===!1&&(yi.intersectSphere(xa,nc)===null||yi.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(tc.copy(a).invert(),yi.copy(e.ray).applyMatrix4(tc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,f=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){const v=f[m],p=r[v.materialIndex],x=Math.max(v.start,h.start),y=Math.min(o.count,Math.min(v.start+v.count,h.start+h.count));for(let _=x,M=y;_<M;_+=3){const E=o.getX(_),R=o.getX(_+1),P=o.getX(_+2);i=wa(this,p,e,n,c,d,u,E,R,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let v=m,p=g;v<p;v+=3){const x=o.getX(v),y=o.getX(v+1),_=o.getX(v+2);i=wa(this,r,e,n,c,d,u,x,y,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){const v=f[m],p=r[v.materialIndex],x=Math.max(v.start,h.start),y=Math.min(l.count,Math.min(v.start+v.count,h.start+h.count));for(let _=x,M=y;_<M;_+=3){const E=_,R=_+1,P=_+2;i=wa(this,p,e,n,c,d,u,E,R,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let v=m,p=g;v<p;v+=3){const x=v,y=v+1,_=v+2;i=wa(this,r,e,n,c,d,u,x,y,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}}function Ku(s,e,t,n,i,a,r,o){let l;if(e.side===en?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,e.side===ui,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:s}}function wa(s,e,t,n,i,a,r,o,l,c){s.getVertexPosition(o,ya),s.getVertexPosition(l,_a),s.getVertexPosition(c,Ma);const d=Ku(s,e,t,n,ya,_a,Ma,ic);if(d){const u=new I;wn.getBarycoord(ic,ya,_a,Ma,u),i&&(d.uv=wn.getInterpolatedAttribute(i,o,l,c,u,new ge)),a&&(d.uv1=wn.getInterpolatedAttribute(a,o,l,c,u,new ge)),r&&(d.normal=wn.getInterpolatedAttribute(r,o,l,c,u,new I),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};wn.getNormal(ya,_a,Ma,f.normal),d.face=f,d.barycoord=u}return d}class Fe extends bt{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],u=[];let f=0,h=0;m("z","y","x",-1,-1,n,t,e,r,a,0),m("z","y","x",1,-1,n,t,-e,r,a,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,a,4),m("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(u,2));function m(g,v,p,x,y,_,M,E,R,P,b){const S=_/R,A=M/P,L=_/2,z=M/2,G=E/2,N=R+1,O=P+1;let $=0,W=0;const ae=new I;for(let fe=0;fe<O;fe++){const J=fe*A-z;for(let ie=0;ie<N;ie++){const Me=ie*S-L;ae[g]=Me*x,ae[v]=J*y,ae[p]=G,c.push(ae.x,ae.y,ae.z),ae[g]=0,ae[v]=0,ae[p]=E>0?1:-1,d.push(ae.x,ae.y,ae.z),u.push(ie/R),u.push(1-fe/P),$+=1}}for(let fe=0;fe<P;fe++)for(let J=0;J<R;J++){const ie=f+J+N*fe,Me=f+J+N*(fe+1),Ae=f+(J+1)+N*(fe+1),Pe=f+(J+1)+N*fe;l.push(ie,Me,Pe),l.push(Me,Ae,Pe),W+=6}o.addGroup(h,W,b),h+=W,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Qt(s){const e={};for(let t=0;t<s.length;t++){const n=xs(s[t]);for(const i in n)e[i]=n[i]}return e}function Zu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bd(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Hd={clone:xs,merge:Qt};var Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=Qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Vd extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new I,sc=new ge,ac=new ge;class rn extends Vd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,sc,ac),t.subVectors(ac,sc)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ki=-90,Zi=1;class ef extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(Ki,Zi,e,t);i.layers=this.layers,this.add(i);const a=new rn(Ki,Zi,e,t);a.layers=this.layers,this.add(a);const r=new rn(Ki,Zi,e,t);r.layers=this.layers,this.add(r);const o=new rn(Ki,Zi,e,t);o.layers=this.layers,this.add(o);const l=new rn(Ki,Zi,e,t);l.layers=this.layers,this.add(l);const c=new rn(Ki,Zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(u,f,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Gd extends Yt{constructor(e=[],t=ps,n,i,a,r,o,l,c,d){super(e,t,n,i,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tf extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gd(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fe(5,5,5),a=new ni({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:di});a.uniforms.tEquirect.value=t;const r=new U(i,a),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Nn),new ef(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}class $e extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nf={type:"move"};class zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const v=t.getJointPose(g,n),p=this._getHandJoint(c,g);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class _l{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new _l(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Wd extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yo,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jt=new I;class ir{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),a=gt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ir(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hs extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ji;const Is=new I,Qi=new I,es=new I,ts=new ge,Ls=new ge,$d=new pt,Ea=new I,Ds=new I,Ta=new I,rc=new ge,Or=new ge,oc=new ge;class Ws extends Lt{constructor(e=new hs){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sf(t,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new ir(n,3,0,!1)),Ji.setAttribute("uv",new ir(n,2,3,!1))}this.geometry=Ji,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),$d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-es.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;Aa(Ea.set(-.5,-.5,0),es,r,Qi,i,a),Aa(Ds.set(.5,-.5,0),es,r,Qi,i,a),Aa(Ta.set(.5,.5,0),es,r,Qi,i,a),rc.set(0,0),Or.set(1,0),oc.set(1,1);let o=e.ray.intersectTriangle(Ea,Ds,Ta,!1,Is);if(o===null&&(Aa(Ds.set(-.5,.5,0),es,r,Qi,i,a),Or.set(0,1),o=e.ray.intersectTriangle(Ea,Ta,Ds,!1,Is),o===null))return;const l=e.ray.origin.distanceTo(Is);l<e.near||l>e.far||t.push({distance:l,point:Is.clone(),uv:wn.getInterpolation(Is,Ea,Ds,Ta,rc,Or,oc,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Aa(s,e,t,n,i,a){ts.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ls.x=a*ts.x-i*ts.y,Ls.y=i*ts.x+a*ts.y):Ls.copy(ts),s.copy(e),s.x+=Ls.x,s.y+=Ls.y,s.applyMatrix4($d)}class af extends Yt{constructor(e=null,t=1,n=1,i,a,r,o,l,c=fn,d=fn,u,f){super(null,r,o,l,c,d,i,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lc extends $t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ns=new pt,cc=new pt,Ca=[],dc=new Ui,rf=new pt,ks=new U,Ns=new zi;class hc extends U{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),dc.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(dc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Ns.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),e.ray.intersectsSphere(Ns)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,ns),cc.multiplyMatrices(n,ns),ks.matrixWorld=cc,ks.raycast(e,Ca);for(let r=0,o=Ca.length;r<o;r++){const l=Ca[r];l.instanceId=a,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new af(new Float32Array(i*this.count),i,this.count,fl,Un));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fr=new I,of=new I,lf=new Qe;class Ei{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Fr.subVectors(n,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Fr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lf.getNormalMatrix(e),i=this.coplanarPoint(Fr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new zi,cf=new ge(.5,.5),Ra=new I;class Ml{constructor(e=new Ei,t=new Ei,n=new Ei,i=new Ei,a=new Ei,r=new Ei){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){const i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],u=a[5],f=a[6],h=a[7],m=a[8],g=a[9],v=a[10],p=a[11],x=a[12],y=a[13],_=a[14],M=a[15];if(i[0].setComponents(c-r,h-d,p-m,M-x).normalize(),i[1].setComponents(c+r,h+d,p+m,M+x).normalize(),i[2].setComponents(c+o,h+u,p+g,M+y).normalize(),i[3].setComponents(c-o,h-u,p-g,M-y).normalize(),n)i[4].setComponents(l,f,v,_).normalize(),i[5].setComponents(c-l,h-f,p-v,M-_).normalize();else if(i[4].setComponents(c-l,h-f,p-v,M-_).normalize(),t===zn)i[5].setComponents(c+l,h+f,p+v,M+_).normalize();else if(t===tr)i[5].setComponents(l,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);const t=cf.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ra.x=i.normal.x>0?e.max.x:e.min.x,Ra.y=i.normal.y>0?e.max.y:e.min.y,Ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xd extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const sr=new I,ar=new I,uc=new pt,Us=new yl,Pa=new zi,Br=new I,fc=new I;class df extends Lt{constructor(e=new bt,t=new Xd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)sr.fromBufferAttribute(t,i-1),ar.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=sr.distanceTo(ar);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=a,e.ray.intersectsSphere(Pa)===!1)return;uc.copy(i).invert(),Us.copy(e.ray).applyMatrix4(uc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const h=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let g=h,v=m-1;g<v;g+=c){const p=d.getX(g),x=d.getX(g+1),y=Ia(this,e,Us,l,p,x,g);y&&t.push(y)}if(this.isLineLoop){const g=d.getX(m-1),v=d.getX(h),p=Ia(this,e,Us,l,g,v,m-1);p&&t.push(p)}}else{const h=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let g=h,v=m-1;g<v;g+=c){const p=Ia(this,e,Us,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=Ia(this,e,Us,l,m-1,h,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ia(s,e,t,n,i,a,r){const o=s.geometry.attributes.position;if(sr.fromBufferAttribute(o,i),ar.fromBufferAttribute(o,a),t.distanceSqToSegment(sr,ar,Br,fc)>n)return;Br.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Br);if(!(c<e.near||c>e.far))return{distance:c,point:fc.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const pc=new I,mc=new I;class hf extends df{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)pc.fromBufferAttribute(t,i),mc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pc.distanceTo(mc);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jo extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const gc=new pt,Ko=new yl,La=new zi,Da=new I;class vc extends Lt{constructor(e=new bt,t=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=a,e.ray.intersectsSphere(La)===!1)return;gc.copy(i).invert(),Ko.copy(e.ray).applyMatrix4(gc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let m=f,g=h;m<g;m++){const v=c.getX(m);Da.fromBufferAttribute(u,v),xc(Da,v,l,i,e,t,this)}}else{const f=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let m=f,g=h;m<g;m++)Da.fromBufferAttribute(u,m),xc(Da,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function xc(s,e,t,n,i,a,r){const o=Ko.distanceSqToPoint(s);if(o<t){const l=new I;Ko.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class hr extends Yt{constructor(e,t,n,i,a,r,o,l,c){super(e,t,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qd extends Yt{constructor(e,t,n=Di,i,a,r,o=fn,l=fn,c,d=Ks,u=1){if(d!==Ks&&d!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yd extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ii extends bt{constructor(e=1,t=1,n=4,i=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,f=t,h=2*u+f,m=n*2+a,g=i+1,v=new I,p=new I;for(let x=0;x<=m;x++){let y=0,_=0,M=0,E=0;if(x<=n){const b=x/n,S=b*Math.PI/2;_=-d-e*Math.cos(S),M=e*Math.sin(S),E=-e*Math.cos(S),y=b*u}else if(x<=n+a){const b=(x-n)/a;_=-d+b*t,M=e,E=0,y=u+b*f}else{const b=(x-n-a)/n,S=b*Math.PI/2;_=d+e*Math.sin(S),M=e*Math.cos(S),E=e*Math.sin(S),y=u+f+b*u}const R=Math.max(0,Math.min(1,y/h));let P=0;x===0?P=.5/i:x===m&&(P=-.5/i);for(let b=0;b<=i;b++){const S=b/i,A=S*Math.PI*2,L=Math.sin(A),z=Math.cos(A);p.x=-M*z,p.y=_,p.z=M*L,o.push(p.x,p.y,p.z),v.set(-M*z,E,M*L),v.normalize(),l.push(v.x,v.y,v.z),c.push(S+P,R)}if(x>0){const b=(x-1)*g;for(let S=0;S<i;S++){const A=b+S,L=b+S+1,z=x*g+S,G=x*g+S+1;r.push(A,L,z),r.push(L,G,z)}}}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class hn extends bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new I,d=new ge;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const h=n+u/t*i;c.x=e*Math.cos(h),c.y=e*Math.sin(h),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[f]/e+1)/2,d.y=(r[f+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ye extends bt{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const d=[],u=[],f=[],h=[];let m=0;const g=[],v=n/2;let p=0;x(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(h,2));function x(){const _=new I,M=new I;let E=0;const R=(t-e)/n;for(let P=0;P<=a;P++){const b=[],S=P/a,A=S*(t-e)+e;for(let L=0;L<=i;L++){const z=L/i,G=z*l+o,N=Math.sin(G),O=Math.cos(G);M.x=A*N,M.y=-S*n+v,M.z=A*O,u.push(M.x,M.y,M.z),_.set(N,R,O).normalize(),f.push(_.x,_.y,_.z),h.push(z,1-S),b.push(m++)}g.push(b)}for(let P=0;P<i;P++)for(let b=0;b<a;b++){const S=g[b][P],A=g[b+1][P],L=g[b+1][P+1],z=g[b][P+1];(e>0||b!==0)&&(d.push(S,A,z),E+=3),(t>0||b!==a-1)&&(d.push(A,L,z),E+=3)}c.addGroup(p,E,0),p+=E}function y(_){const M=m,E=new ge,R=new I;let P=0;const b=_===!0?e:t,S=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,v*S,0),f.push(0,S,0),h.push(.5,.5),m++;const A=m;for(let L=0;L<=i;L++){const G=L/i*l+o,N=Math.cos(G),O=Math.sin(G);R.x=b*O,R.y=v*S,R.z=b*N,u.push(R.x,R.y,R.z),f.push(0,S,0),E.x=N*.5+.5,E.y=O*.5*S+.5,h.push(E.x,E.y),m++}for(let L=0;L<i;L++){const z=M+L,G=A+L;_===!0?d.push(G,G+1,z):d.push(G+1,G,z),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ys extends Ye{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new ys(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bl extends bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],r=[];o(i),c(n),d(),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(a.slice(),3)),this.setAttribute("uv",new at(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new I,_=new I,M=new I;for(let E=0;E<t.length;E+=3)h(t[E+0],y),h(t[E+1],_),h(t[E+2],M),l(y,_,M,x)}function l(x,y,_,M){const E=M+1,R=[];for(let P=0;P<=E;P++){R[P]=[];const b=x.clone().lerp(_,P/E),S=y.clone().lerp(_,P/E),A=E-P;for(let L=0;L<=A;L++)L===0&&P===E?R[P][L]=b:R[P][L]=b.clone().lerp(S,L/A)}for(let P=0;P<E;P++)for(let b=0;b<2*(E-P)-1;b++){const S=Math.floor(b/2);b%2===0?(f(R[P][S+1]),f(R[P+1][S]),f(R[P][S])):(f(R[P][S+1]),f(R[P+1][S+1]),f(R[P+1][S]))}}function c(x){const y=new I;for(let _=0;_<a.length;_+=3)y.x=a[_+0],y.y=a[_+1],y.z=a[_+2],y.normalize().multiplyScalar(x),a[_+0]=y.x,a[_+1]=y.y,a[_+2]=y.z}function d(){const x=new I;for(let y=0;y<a.length;y+=3){x.x=a[y+0],x.y=a[y+1],x.z=a[y+2];const _=v(x)/2/Math.PI+.5,M=p(x)/Math.PI+.5;r.push(_,1-M)}m(),u()}function u(){for(let x=0;x<r.length;x+=6){const y=r[x+0],_=r[x+2],M=r[x+4],E=Math.max(y,_,M),R=Math.min(y,_,M);E>.9&&R<.1&&(y<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),M<.2&&(r[x+4]+=1))}}function f(x){a.push(x.x,x.y,x.z)}function h(x,y){const _=x*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){const x=new I,y=new I,_=new I,M=new I,E=new ge,R=new ge,P=new ge;for(let b=0,S=0;b<a.length;b+=9,S+=6){x.set(a[b+0],a[b+1],a[b+2]),y.set(a[b+3],a[b+4],a[b+5]),_.set(a[b+6],a[b+7],a[b+8]),E.set(r[S+0],r[S+1]),R.set(r[S+2],r[S+3]),P.set(r[S+4],r[S+5]),M.copy(x).add(y).add(_).divideScalar(3);const A=v(M);g(E,S+0,x,A),g(R,S+2,y,A),g(P,S+4,_,A)}}function g(x,y,_,M){M<0&&x.x===1&&(r[y]=x.x-1),_.x===0&&_.z===0&&(r[y]=M/2/Math.PI+.5)}function v(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.vertices,e.indices,e.radius,e.details)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const d=n[i],f=n[i+1]-d,h=(r-d)/f;return(i+h)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=t||(r.isVector2?new ge:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],a=[],r=[],o=new I,l=new pt;for(let h=0;h<=e;h++){const m=h/e;i[h]=this.getTangentAt(m,new I)}a[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(st(i[h-1].dot(i[h]),-1,1));a[h].applyMatrix4(l.makeRotationAxis(o,m))}r[h].crossVectors(i[h],a[h])}if(t===!0){let h=Math.acos(st(a[0].dot(a[e]),-1,1));h/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(i[m],h*m)),r[m].crossVectors(i[m],a[m])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Sl extends Hn{constructor(e=0,t=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){const n=t,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*d-h*u+this.aX,c=f*u+h*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class uf extends Sl{constructor(e,t,n,i,a,r){super(e,t,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function wl(){let s=0,e=0,t=0,n=0;function i(a,r,o,l){s=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,u){let f=(r-a)/c-(o-a)/(c+d)+(o-r)/d,h=(o-r)/d-(l-r)/(d+u)+(l-o)/u;f*=d,h*=d,i(r,o,f,h)},calc:function(a){const r=a*a,o=r*a;return s+e*a+t*r+n*o}}}const ka=new I,Hr=new wl,Vr=new wl,Gr=new wl;class ff extends Hn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,a=i.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=i[(o-1)%a]:(ka.subVectors(i[0],i[1]).add(i[0]),c=ka);const u=i[o%a],f=i[(o+1)%a];if(this.closed||o+2<a?d=i[(o+2)%a]:(ka.subVectors(i[a-1],i[a-2]).add(i[a-1]),d=ka),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(d),h);g<1e-4&&(g=1),m<1e-4&&(m=g),v<1e-4&&(v=g),Hr.initNonuniformCatmullRom(c.x,u.x,f.x,d.x,m,g,v),Vr.initNonuniformCatmullRom(c.y,u.y,f.y,d.y,m,g,v),Gr.initNonuniformCatmullRom(c.z,u.z,f.z,d.z,m,g,v)}else this.curveType==="catmullrom"&&(Hr.initCatmullRom(c.x,u.x,f.x,d.x,this.tension),Vr.initCatmullRom(c.y,u.y,f.y,d.y,this.tension),Gr.initCatmullRom(c.z,u.z,f.z,d.z,this.tension));return n.set(Hr.calc(l),Vr.calc(l),Gr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function yc(s,e,t,n,i){const a=(n-e)*.5,r=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*s+t}function pf(s,e){const t=1-s;return t*t*e}function mf(s,e){return 2*(1-s)*s*e}function gf(s,e){return s*s*e}function $s(s,e,t,n){return pf(s,e)+mf(s,t)+gf(s,n)}function vf(s,e){const t=1-s;return t*t*t*e}function xf(s,e){const t=1-s;return 3*t*t*s*e}function yf(s,e){return 3*(1-s)*s*s*e}function _f(s,e){return s*s*s*e}function Xs(s,e,t,n,i){return vf(s,e)+xf(s,t)+yf(s,n)+_f(s,i)}class jd extends Hn{constructor(e=new ge,t=new ge,n=new ge,i=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ge){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Xs(e,i.x,a.x,r.x,o.x),Xs(e,i.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mf extends Hn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Xs(e,i.x,a.x,r.x,o.x),Xs(e,i.y,a.y,r.y,o.y),Xs(e,i.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Kd extends Hn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bf extends Hn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zd extends Hn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set($s(e,i.x,a.x,r.x),$s(e,i.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sf extends Hn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set($s(e,i.x,a.x,r.x),$s(e,i.y,a.y,r.y),$s(e,i.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jd extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,i=this.points,a=(i.length-1)*e,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],c=i[r],d=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(yc(o,l.x,c.x,d.x,u.x),yc(o,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ge().fromArray(i))}return this}}var Zo=Object.freeze({__proto__:null,ArcCurve:uf,CatmullRomCurve3:ff,CubicBezierCurve:jd,CubicBezierCurve3:Mf,EllipseCurve:Sl,LineCurve:Kd,LineCurve3:bf,QuadraticBezierCurve:Zd,QuadraticBezierCurve3:Sf,SplineCurve:Jd});class wf extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const r=i[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const r=a[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Zo[i.type]().fromJSON(i))}return this}}class _c extends wf{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Kd(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const a=new Zd(this.currentPoint.clone(),new ge(e,t),new ge(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,r){const o=new jd(this.currentPoint.clone(),new ge(e,t),new ge(n,i),new ge(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Jd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,a,r),this}absarc(e,t,n,i,a,r){return this.absellipse(e,t,n,n,i,a,r),this}ellipse(e,t,n,i,a,r,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,i,a,r,o,l),this}absellipse(e,t,n,i,a,r,o,l){const c=new Sl(e,t,n,i,a,r,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Qd extends _c{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new _c().fromJSON(i))}return this}}function Ef(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let a=eh(s,0,i,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(n&&(a=Pf(s,e,a,t)),s.length>80*t){o=1/0,l=1/0;let d=-1/0,u=-1/0;for(let f=t;f<i;f+=t){const h=s[f],m=s[f+1];h<o&&(o=h),m<l&&(l=m),h>d&&(d=h),m>u&&(u=m)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return Qs(a,r,t,o,l,c,0),r}function eh(s,e,t,n,i){let a;if(i===Hf(s,e,t,n)>0)for(let r=e;r<t;r+=n)a=Mc(r/n|0,s[r],s[r+1],a);else for(let r=t-n;r>=e;r-=n)a=Mc(r/n|0,s[r],s[r+1],a);return a&&_s(a,a.next)&&(ta(a),a=a.next),a}function Ni(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(_s(t,t.next)||Rt(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qs(s,e,t,n,i,a,r){if(!s)return;!r&&a&&Nf(s,n,i,a);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(a?Af(s,n,i,a):Tf(s)){e.push(l.i,s.i,c.i),ta(s),s=c.next,o=c.next;continue}if(s=c,s===o){r?r===1?(s=Cf(Ni(s),e),Qs(s,e,t,n,i,a,2)):r===2&&Rf(s,e,t,n,i,a):Qs(Ni(s),e,t,n,i,a,1);break}}}function Tf(s){const e=s.prev,t=s,n=s.next;if(Rt(e,t,n)>=0)return!1;const i=e.x,a=t.x,r=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(i,a,r),u=Math.min(o,l,c),f=Math.max(i,a,r),h=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=d&&m.x<=f&&m.y>=u&&m.y<=h&&Fs(i,o,a,l,r,c,m.x,m.y)&&Rt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Af(s,e,t,n){const i=s.prev,a=s,r=s.next;if(Rt(i,a,r)>=0)return!1;const o=i.x,l=a.x,c=r.x,d=i.y,u=a.y,f=r.y,h=Math.min(o,l,c),m=Math.min(d,u,f),g=Math.max(o,l,c),v=Math.max(d,u,f),p=Jo(h,m,e,t,n),x=Jo(g,v,e,t,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=p&&_&&_.z<=x;){if(y.x>=h&&y.x<=g&&y.y>=m&&y.y<=v&&y!==i&&y!==r&&Fs(o,d,l,u,c,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=h&&_.x<=g&&_.y>=m&&_.y<=v&&_!==i&&_!==r&&Fs(o,d,l,u,c,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=g&&y.y>=m&&y.y<=v&&y!==i&&y!==r&&Fs(o,d,l,u,c,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=h&&_.x<=g&&_.y>=m&&_.y<=v&&_!==i&&_!==r&&Fs(o,d,l,u,c,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Cf(s,e){let t=s;do{const n=t.prev,i=t.next.next;!_s(n,i)&&nh(n,t,t.next,i)&&ea(n,i)&&ea(i,n)&&(e.push(n.i,t.i,i.i),ta(t),ta(t.next),t=s=i),t=t.next}while(t!==s);return Ni(t)}function Rf(s,e,t,n,i,a){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Of(r,o)){let l=ih(r,o);r=Ni(r,r.next),l=Ni(l,l.next),Qs(r,e,t,n,i,a,0),Qs(l,e,t,n,i,a,0);return}o=o.next}r=r.next}while(r!==s)}function Pf(s,e,t,n){const i=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*n,l=a<r-1?e[a+1]*n:s.length,c=eh(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(zf(c))}i.sort(If);for(let a=0;a<i.length;a++)t=Lf(i[a],t);return t}function If(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Lf(s,e){const t=Df(s,e);if(!t)return e;const n=ih(t,s);return Ni(n,n.next),Ni(t,t.next)}function Df(s,e){let t=e;const n=s.x,i=s.y;let a=-1/0,r;if(_s(s,t))return t;do{if(_s(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let d=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&th(i<c?n:a,i,l,c,i<c?a:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);ea(t,s)&&(u<d||u===d&&(t.x>r.x||t.x===r.x&&kf(r,t)))&&(r=t,d=u)}t=t.next}while(t!==o);return r}function kf(s,e){return Rt(s.prev,s,e.prev)<0&&Rt(e.next,s,s.next)<0}function Nf(s,e,t,n){let i=s;do i.z===0&&(i.z=Jo(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Uf(i)}function Uf(s){let e,t=1;do{let n=s,i;s=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,l--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;n=r}a.nextZ=null,t*=2}while(e>1);return s}function Jo(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function zf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function th(s,e,t,n,i,a,r,o){return(i-r)*(e-o)>=(s-r)*(a-o)&&(s-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(i-r)*(n-o)}function Fs(s,e,t,n,i,a,r,o){return!(s===r&&e===o)&&th(s,e,t,n,i,a,r,o)}function Of(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Ff(s,e)&&(ea(s,e)&&ea(e,s)&&Bf(s,e)&&(Rt(s.prev,s,e.prev)||Rt(s,e.prev,e))||_s(s,e)&&Rt(s.prev,s,s.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function _s(s,e){return s.x===e.x&&s.y===e.y}function nh(s,e,t,n){const i=Ua(Rt(s,e,t)),a=Ua(Rt(s,e,n)),r=Ua(Rt(t,n,s)),o=Ua(Rt(t,n,e));return!!(i!==a&&r!==o||i===0&&Na(s,t,e)||a===0&&Na(s,n,e)||r===0&&Na(t,s,n)||o===0&&Na(t,e,n))}function Na(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ua(s){return s>0?1:s<0?-1:0}function Ff(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&nh(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ea(s,e){return Rt(s.prev,s,s.next)<0?Rt(s,e,s.next)>=0&&Rt(s,s.prev,e)>=0:Rt(s,e,s.prev)<0||Rt(s,s.next,e)<0}function Bf(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&i<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function ih(s,e){const t=Qo(s.i,s.x,s.y),n=Qo(e.i,e.x,e.y),i=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Mc(s,e,t,n){const i=Qo(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ta(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Qo(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hf(s,e,t,n){let i=0;for(let a=e,r=t-n;a<t;a+=n)i+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return i}class Vf{static triangulate(e,t,n=2){return Ef(e,t,n)}}class os{static area(e){const t=e.length;let n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return n*.5}static isClockWise(e){return os.area(e)<0}static triangulateShape(e,t){const n=[],i=[],a=[];bc(e),Sc(n,e);let r=e.length;t.forEach(bc);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,Sc(n,t[l]);const o=Vf.triangulate(n,i);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function bc(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Sc(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class El extends bt{constructor(e=new Qd([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r(c)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(a,2)),this.computeVertexNormals();function r(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Gf;let y,_=!1,M,E,R,P;p&&(y=p.getSpacedPoints(d),_=!0,f=!1,M=p.computeFrenetFrames(d,!1),E=new I,R=new I,P=new I),f||(v=0,h=0,m=0,g=0);const b=o.extractPoints(c);let S=b.shape;const A=b.holes;if(!os.isClockWise(S)){S=S.reverse();for(let le=0,se=A.length;le<se;le++){const ne=A[le];os.isClockWise(ne)&&(A[le]=ne.reverse())}}function z(le){const ne=10000000000000001e-36;let te=le[0];for(let xe=1;xe<=le.length;xe++){const ce=xe%le.length,ve=le[ce],Ke=ve.x-te.x,qe=ve.y-te.y,C=Ke*Ke+qe*qe,w=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(te.x),Math.abs(te.y)),V=ne*w*w;if(C<=V){le.splice(ce,1),xe--;continue}te=ve}}z(S),A.forEach(z);const G=A.length,N=S;for(let le=0;le<G;le++){const se=A[le];S=S.concat(se)}function O(le,se,ne){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(se,ne)}const $=S.length;function W(le,se,ne){let te,xe,ce;const ve=le.x-se.x,Ke=le.y-se.y,qe=ne.x-le.x,C=ne.y-le.y,w=ve*ve+Ke*Ke,V=ve*C-Ke*qe;if(Math.abs(V)>Number.EPSILON){const K=Math.sqrt(w),oe=Math.sqrt(qe*qe+C*C),Q=se.x-Ke/K,Ie=se.y+ve/K,he=ne.x-C/oe,Le=ne.y+qe/oe,Ce=((he-Q)*C-(Le-Ie)*qe)/(ve*C-Ke*qe);te=Q+ve*Ce-le.x,xe=Ie+Ke*Ce-le.y;const ue=te*te+xe*xe;if(ue<=2)return new ge(te,xe);ce=Math.sqrt(ue/2)}else{let K=!1;ve>Number.EPSILON?qe>Number.EPSILON&&(K=!0):ve<-Number.EPSILON?qe<-Number.EPSILON&&(K=!0):Math.sign(Ke)===Math.sign(C)&&(K=!0),K?(te=-Ke,xe=ve,ce=Math.sqrt(w)):(te=ve,xe=Ke,ce=Math.sqrt(w/2))}return new ge(te/ce,xe/ce)}const ae=[];for(let le=0,se=N.length,ne=se-1,te=le+1;le<se;le++,ne++,te++)ne===se&&(ne=0),te===se&&(te=0),ae[le]=W(N[le],N[ne],N[te]);const fe=[];let J,ie=ae.concat();for(let le=0,se=G;le<se;le++){const ne=A[le];J=[];for(let te=0,xe=ne.length,ce=xe-1,ve=te+1;te<xe;te++,ce++,ve++)ce===xe&&(ce=0),ve===xe&&(ve=0),J[te]=W(ne[te],ne[ce],ne[ve]);fe.push(J),ie=ie.concat(J)}let Me;if(v===0)Me=os.triangulateShape(N,A);else{const le=[],se=[];for(let ne=0;ne<v;ne++){const te=ne/v,xe=h*Math.cos(te*Math.PI/2),ce=m*Math.sin(te*Math.PI/2)+g;for(let ve=0,Ke=N.length;ve<Ke;ve++){const qe=O(N[ve],ae[ve],ce);Oe(qe.x,qe.y,-xe),te===0&&le.push(qe)}for(let ve=0,Ke=G;ve<Ke;ve++){const qe=A[ve];J=fe[ve];const C=[];for(let w=0,V=qe.length;w<V;w++){const K=O(qe[w],J[w],ce);Oe(K.x,K.y,-xe),te===0&&C.push(K)}te===0&&se.push(C)}}Me=os.triangulateShape(le,se)}const Ae=Me.length,Pe=m+g;for(let le=0;le<$;le++){const se=f?O(S[le],ie[le],Pe):S[le];_?(R.copy(M.normals[0]).multiplyScalar(se.x),E.copy(M.binormals[0]).multiplyScalar(se.y),P.copy(y[0]).add(R).add(E),Oe(P.x,P.y,P.z)):Oe(se.x,se.y,0)}for(let le=1;le<=d;le++)for(let se=0;se<$;se++){const ne=f?O(S[se],ie[se],Pe):S[se];_?(R.copy(M.normals[le]).multiplyScalar(ne.x),E.copy(M.binormals[le]).multiplyScalar(ne.y),P.copy(y[le]).add(R).add(E),Oe(P.x,P.y,P.z)):Oe(ne.x,ne.y,u/d*le)}for(let le=v-1;le>=0;le--){const se=le/v,ne=h*Math.cos(se*Math.PI/2),te=m*Math.sin(se*Math.PI/2)+g;for(let xe=0,ce=N.length;xe<ce;xe++){const ve=O(N[xe],ae[xe],te);Oe(ve.x,ve.y,u+ne)}for(let xe=0,ce=A.length;xe<ce;xe++){const ve=A[xe];J=fe[xe];for(let Ke=0,qe=ve.length;Ke<qe;Ke++){const C=O(ve[Ke],J[Ke],te);_?Oe(C.x,C.y+y[d-1].y,y[d-1].x+ne):Oe(C.x,C.y,u+ne)}}}Z(),re();function Z(){const le=i.length/3;if(f){let se=0,ne=$*se;for(let te=0;te<Ae;te++){const xe=Me[te];Ne(xe[2]+ne,xe[1]+ne,xe[0]+ne)}se=d+v*2,ne=$*se;for(let te=0;te<Ae;te++){const xe=Me[te];Ne(xe[0]+ne,xe[1]+ne,xe[2]+ne)}}else{for(let se=0;se<Ae;se++){const ne=Me[se];Ne(ne[2],ne[1],ne[0])}for(let se=0;se<Ae;se++){const ne=Me[se];Ne(ne[0]+$*d,ne[1]+$*d,ne[2]+$*d)}}n.addGroup(le,i.length/3-le,0)}function re(){const le=i.length/3;let se=0;Ee(N,se),se+=N.length;for(let ne=0,te=A.length;ne<te;ne++){const xe=A[ne];Ee(xe,se),se+=xe.length}n.addGroup(le,i.length/3-le,1)}function Ee(le,se){let ne=le.length;for(;--ne>=0;){const te=ne;let xe=ne-1;xe<0&&(xe=le.length-1);for(let ce=0,ve=d+v*2;ce<ve;ce++){const Ke=$*ce,qe=$*(ce+1),C=se+te+Ke,w=se+xe+Ke,V=se+xe+qe,K=se+te+qe;nt(C,w,V,K)}}}function Oe(le,se,ne){l.push(le),l.push(se),l.push(ne)}function Ne(le,se,ne){mt(le),mt(se),mt(ne);const te=i.length/3,xe=x.generateTopUV(n,i,te-3,te-2,te-1);D(xe[0]),D(xe[1]),D(xe[2])}function nt(le,se,ne,te){mt(le),mt(se),mt(te),mt(se),mt(ne),mt(te);const xe=i.length/3,ce=x.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);D(ce[0]),D(ce[1]),D(ce[3]),D(ce[1]),D(ce[2]),D(ce[3])}function mt(le){i.push(l[le*3+0]),i.push(l[le*3+1]),i.push(l[le*3+2])}function D(le){a.push(le.x),a.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wf(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,r=e.shapes.length;a<r;a++){const o=t[e.shapes[a]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Zo[i.type]().fromJSON(i)),new El(n,e.options)}}const Gf={generateTopUV:function(s,e,t,n,i){const a=e[t*3],r=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],d=e[i*3+1];return[new ge(a,r),new ge(o,l),new ge(c,d)]},generateSideWallUV:function(s,e,t,n,i,a){const r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],f=e[i*3],h=e[i*3+1],m=e[i*3+2],g=e[a*3],v=e[a*3+1],p=e[a*3+2];return Math.abs(o-d)<Math.abs(r-c)?[new ge(r,1-l),new ge(c,1-u),new ge(f,1-m),new ge(g,1-p)]:[new ge(o,1-l),new ge(d,1-u),new ge(h,1-m),new ge(v,1-p)]}};function Wf(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const a=s[n];t.shapes.push(a.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Tl extends bl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tl(e.radius,e.detail)}}class un extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,u=e/o,f=t/l,h=[],m=[],g=[],v=[];for(let p=0;p<d;p++){const x=p*f-r;for(let y=0;y<c;y++){const _=y*u-a;m.push(_,-x,0),g.push(0,0,1),v.push(y/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const y=x+c*p,_=x+c*(p+1),M=x+1+c*(p+1),E=x+1+c*p;h.push(y,_,E),h.push(_,M,E)}this.setIndex(h),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(g,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.width,e.height,e.widthSegments,e.heightSegments)}}class na extends bt{constructor(e=.5,t=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],d=[];let u=e;const f=(t-e)/i,h=new I,m=new ge;for(let g=0;g<=i;g++){for(let v=0;v<=n;v++){const p=a+v/n*r;h.x=u*Math.cos(p),h.y=u*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,d.push(m.x,m.y)}u+=f}for(let g=0;g<i;g++){const v=g*(n+1);for(let p=0;p<n;p++){const x=p+v,y=x,_=x+n+1,M=x+n+2,E=x+1;o.push(y,_,E),o.push(_,M,E)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class wt extends bt{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],u=new I,f=new I,h=[],m=[],g=[],v=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let _=0;p===0&&r===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const E=M/t;u.x=-e*Math.cos(i+E*a)*Math.sin(r+y*o),u.y=e*Math.cos(r+y*o),u.z=e*Math.sin(i+E*a)*Math.sin(r+y*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),v.push(E+_,1-y),x.push(c++)}d.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const y=d[p][x+1],_=d[p][x],M=d[p+1][x],E=d[p+1][x+1];(p!==0||r>0)&&h.push(y,_,E),(p!==n-1||l<Math.PI)&&h.push(_,M,E)}this.setIndex(h),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(g,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ms extends bt{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],d=new I,u=new I,f=new I;for(let h=0;h<=n;h++)for(let m=0;m<=i;m++){const g=m/i*a,v=h/n*Math.PI*2;u.x=(e+t*Math.cos(v))*Math.cos(g),u.y=(e+t*Math.cos(v))*Math.sin(g),u.z=t*Math.sin(v),o.push(u.x,u.y,u.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=i;m++){const g=(i+1)*h+m-1,v=(i+1)*(h-1)+m-1,p=(i+1)*(h-1)+m,x=(i+1)*h+m;r.push(g,v,x),r.push(v,p,x)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class He extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ld,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Li extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class $f extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xf extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ur extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qf extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wr=new pt,wc=new I,Ec=new I;class Al{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ml,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(wc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),Wr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Yf extends Al{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class jf extends ur{constructor(e,t,n=0,i=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Yf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Tc=new pt,zs=new I,$r=new I;class Kf extends Al{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),zs.setFromMatrixPosition(e.matrixWorld),n.position.copy(zs),$r.copy(n.position),$r.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($r),n.updateMatrixWorld(),i.makeTranslation(-zs.x,-zs.y,-zs.z),Tc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc,n.coordinateSystem,n.reversedDepth)}}class Ac extends ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class sh extends Vd{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zf extends Al{constructor(){super(new sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cc extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Zf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Jf extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Rc(s,e,t,n){const i=Qf(n);switch(t){case Rd:return s*e;case fl:return s*e/i.components*i.byteLength;case pl:return s*e/i.components*i.byteLength;case Id:return s*e*2/i.components*i.byteLength;case ml:return s*e*2/i.components*i.byteLength;case Pd:return s*e*3/i.components*i.byteLength;case Ln:return s*e*4/i.components*i.byteLength;case gl:return s*e*4/i.components*i.byteLength;case Wa:case $a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mo:case So:return Math.max(s,16)*Math.max(e,8)/4;case _o:case bo:return Math.max(s,8)*Math.max(e,8)/2;case wo:case Eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case To:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ho:case Vo:case Go:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Wo:case $o:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Xo:case qo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qf(s){switch(s){case Fn:case Ed:return{byteLength:1,components:1};case Ys:case Td:case oa:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Di:case dl:case Un:return{byteLength:4,components:1};case Ad:case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cl);function ah(){let s=null,e=!1,t=null,n=null;function i(a,r){t(a,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function ep(s){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,d),o.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const d=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,d);else{u.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<u.length;h++){const m=u[f],g=u[h];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let h=0,m=u.length;h<m;h++){const g=u[h];s.bufferSubData(c,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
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
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,qp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Qp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,e0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,F0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,Mm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bm=`#define PHONG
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
}`,Sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wm=`#define STANDARD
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
}`,Em=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Tm=`#define TOON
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
}`,Am=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cm=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Im=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Lm=`uniform float rotation;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:tp,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:ap,alphatest_pars_fragment:rp,aomap_fragment:op,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:dp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:fp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:yp,color_fragment:_p,color_pars_fragment:Mp,color_pars_vertex:bp,color_vertex:Sp,common:wp,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:Tp,displacementmap_pars_vertex:Ap,displacementmap_vertex:Cp,emissivemap_fragment:Rp,emissivemap_pars_fragment:Pp,colorspace_fragment:Ip,colorspace_pars_fragment:Lp,envmap_fragment:Dp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Np,envmap_pars_vertex:Up,envmap_physical_pars_fragment:qp,envmap_vertex:zp,fog_vertex:Op,fog_pars_vertex:Fp,fog_fragment:Bp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:$p,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:jp,lights_phong_fragment:Kp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Jp,lights_physical_pars_fragment:Qp,lights_fragment_begin:e0,lights_fragment_maps:t0,lights_fragment_end:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:r0,map_fragment:o0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:d0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:f0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:v0,normal_fragment_begin:x0,normal_fragment_maps:y0,normal_pars_fragment:_0,normal_pars_vertex:M0,normal_vertex:b0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:T0,iridescence_pars_fragment:A0,opaque_fragment:C0,packing:R0,premultiplied_alpha_fragment:P0,project_vertex:I0,dithering_fragment:L0,dithering_pars_fragment:D0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:z0,shadowmap_vertex:O0,shadowmask_pars_fragment:F0,skinbase_vertex:B0,skinning_pars_vertex:H0,skinning_vertex:V0,skinnormal_vertex:G0,specularmap_fragment:W0,specularmap_pars_fragment:$0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:Y0,transmission_pars_fragment:j0,uv_pars_fragment:K0,uv_pars_vertex:Z0,uv_vertex:J0,worldpos_vertex:Q0,background_vert:em,background_frag:tm,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:am,depth_vert:rm,depth_frag:om,distanceRGBA_vert:lm,distanceRGBA_frag:cm,equirect_vert:dm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:vm,meshmatcap_vert:xm,meshmatcap_frag:ym,meshnormal_vert:_m,meshnormal_frag:Mm,meshphong_vert:bm,meshphong_frag:Sm,meshphysical_vert:wm,meshphysical_frag:Em,meshtoon_vert:Tm,meshtoon_frag:Am,points_vert:Cm,points_frag:Rm,shadow_vert:Pm,shadow_frag:Im,sprite_vert:Lm,sprite_frag:Dm},be={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},kn={basic:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Qt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Qt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Qt([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Qt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Qt([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Qt([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Qt([be.common,be.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Qt([be.lights,be.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};kn.physical={uniforms:Qt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const za={r:0,b:0,g:0},Mi=new Bn,km=new pt;function Nm(s,e,t,n,i,a,r){const o=new Je(0);let l=a===!0?0:1,c,d,u=null,f=0,h=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function g(y){let _=!1;const M=m(y);M===null?p(o,l):M&&M.isColor&&(p(M,1),_=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,_){const M=m(_);M&&(M.isCubeTexture||M.mapping===dr)?(d===void 0&&(d=new U(new Fe(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:xs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Mi.copy(_.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(Mi)),d.material.toneMapped=ft.getTransfer(M.colorSpace)!==xt,(u!==M||f!==M.version||h!==s.toneMapping)&&(d.material.needsUpdate=!0,u=M,f=M.version,h=s.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new U(new un(2,2),new ni({name:"BackgroundMaterial",uniforms:xs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ft.getTransfer(M.colorSpace)!==xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(za,Bd(s)),n.buffers.color.setClear(za.r,za.g,za.b,_,r)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:g,addToRenderList:v,dispose:x}}function Um(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function o(S,A,L,z,G){let N=!1;const O=u(z,L,A);a!==O&&(a=O,c(a.object)),N=h(S,z,L,G),N&&m(S,z,L,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,_(S,A,L,z),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function d(S){return s.deleteVertexArray(S)}function u(S,A,L){const z=L.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let N=G[A.id];N===void 0&&(N={},G[A.id]=N);let O=N[z];return O===void 0&&(O=f(l()),N[z]=O),O}function f(S){const A=[],L=[],z=[];for(let G=0;G<t;G++)A[G]=0,L[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:z,object:S,attributes:{},index:null}}function h(S,A,L,z){const G=a.attributes,N=A.attributes;let O=0;const $=L.getAttributes();for(const W in $)if($[W].location>=0){const fe=G[W];let J=N[W];if(J===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),fe===void 0||fe.attribute!==J||J&&fe.data!==J.data)return!0;O++}return a.attributesNum!==O||a.index!==z}function m(S,A,L,z){const G={},N=A.attributes;let O=0;const $=L.getAttributes();for(const W in $)if($[W].location>=0){let fe=N[W];fe===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor));const J={};J.attribute=fe,fe&&fe.data&&(J.data=fe.data),G[W]=J,O++}a.attributes=G,a.attributesNum=O,a.index=z}function g(){const S=a.newAttributes;for(let A=0,L=S.length;A<L;A++)S[A]=0}function v(S){p(S,0)}function p(S,A){const L=a.newAttributes,z=a.enabledAttributes,G=a.attributeDivisors;L[S]=1,z[S]===0&&(s.enableVertexAttribArray(S),z[S]=1),G[S]!==A&&(s.vertexAttribDivisor(S,A),G[S]=A)}function x(){const S=a.newAttributes,A=a.enabledAttributes;for(let L=0,z=A.length;L<z;L++)A[L]!==S[L]&&(s.disableVertexAttribArray(L),A[L]=0)}function y(S,A,L,z,G,N,O){O===!0?s.vertexAttribIPointer(S,A,L,G,N):s.vertexAttribPointer(S,A,L,z,G,N)}function _(S,A,L,z){g();const G=z.attributes,N=L.getAttributes(),O=A.defaultAttributeValues;for(const $ in N){const W=N[$];if(W.location>=0){let ae=G[$];if(ae===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){const fe=ae.normalized,J=ae.itemSize,ie=e.get(ae);if(ie===void 0)continue;const Me=ie.buffer,Ae=ie.type,Pe=ie.bytesPerElement,Z=Ae===s.INT||Ae===s.UNSIGNED_INT||ae.gpuType===dl;if(ae.isInterleavedBufferAttribute){const re=ae.data,Ee=re.stride,Oe=ae.offset;if(re.isInstancedInterleavedBuffer){for(let Ne=0;Ne<W.locationSize;Ne++)p(W.location+Ne,re.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)v(W.location+Ne);s.bindBuffer(s.ARRAY_BUFFER,Me);for(let Ne=0;Ne<W.locationSize;Ne++)y(W.location+Ne,J/W.locationSize,Ae,fe,Ee*Pe,(Oe+J/W.locationSize*Ne)*Pe,Z)}else{if(ae.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)p(W.location+re,ae.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let re=0;re<W.locationSize;re++)v(W.location+re);s.bindBuffer(s.ARRAY_BUFFER,Me);for(let re=0;re<W.locationSize;re++)y(W.location+re,J/W.locationSize,Ae,fe,J*Pe,J/W.locationSize*re*Pe,Z)}}else if(O!==void 0){const fe=O[$];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(W.location,fe);break;case 3:s.vertexAttrib3fv(W.location,fe);break;case 4:s.vertexAttrib4fv(W.location,fe);break;default:s.vertexAttrib1fv(W.location,fe)}}}}x()}function M(){P();for(const S in n){const A=n[S];for(const L in A){const z=A[L];for(const G in z)d(z[G].object),delete z[G];delete A[L]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const A=n[S.id];for(const L in A){const z=A[L];for(const G in z)d(z[G].object),delete z[G];delete A[L]}delete n[S.id]}function R(S){for(const A in n){const L=n[A];if(L[S.id]===void 0)continue;const z=L[S.id];for(const G in z)d(z[G].object),delete z[G];delete L[S.id]}}function P(){b(),r=!0,a!==i&&(a=i,c(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:v,disableUnusedAttributes:x}}function zm(s,e,t){let n;function i(c){n=c}function a(c,d){s.drawArrays(n,c,d),t.update(d,n,1)}function r(c,d,u){u!==0&&(s.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let h=0;for(let m=0;m<u;m++)h+=d[m];t.update(h,n,1)}function l(c,d,u,f){if(u===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)r(c[m],d[m],f[m]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=d[g]*f[g];t.update(m,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Om(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){return!(R!==Ln&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Fn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Un&&!P)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:E}}function Fm(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new Ei,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const h=u.length!==0||f||n!==0||i;return i=f,n=u.length,h},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,h){const m=u.clippingPlanes,g=u.clipIntersection,v=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||a&&!v)a?d(null):c();else{const x=a?0:n,y=x*4;let _=p.clippingState||null;l.value=_,_=d(m,f,y,h);for(let M=0;M!==y;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,f,h,m){const g=u!==null?u.length:0;let v=null;if(g!==0){if(v=l.value,m!==!0||v===null){const p=h+g*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,_=h;y!==g;++y,_+=4)r.copy(u[y]).applyMatrix4(x,o),r.normal.toArray(v,_),v[_+3]=r.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}}function Bm(s){let e=new WeakMap;function t(r,o){return o===vo?r.mapping=ps:o===xo&&(r.mapping=ms),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===vo||o===xo)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new tf(l.height);return c.fromEquirectangularTexture(s,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const ls=4,Pc=[.125,.215,.35,.446,.526,.582],Ci=20,Xr=new sh,Ic=new Je;let qr=null,Yr=0,jr=0,Kr=!1;const Ti=(1+Math.sqrt(5))/2,is=1/Ti,Lc=[new I(-Ti,is,0),new I(Ti,is,0),new I(-is,0,Ti),new I(is,0,Ti),new I(0,Ti,-is),new I(0,Ti,is),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Hm=new I;class el{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:o=Hm}=a;qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qr,Yr,jr),this._renderer.xr.enabled=Kr,e.scissorTest=!1,Oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:oa,format:Ln,colorSpace:gs,depthBuffer:!1},i=Dc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vm(a)),this._blurMaterial=Gm(a,e,t)}return i}_compileMaterial(e){const t=new U(this._lodPlanes[0],e);this._renderer.compile(t,Xr)}_sceneToCubeUV(e,t,n,i,a){const l=new rn(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Ic),u.toneMapping=hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const g=new Qn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),v=new U(new Fe,g);let p=!1;const x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,p=!0):(g.color.copy(Ic),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[y],a.y,a.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[y],a.z)):(l.up.set(0,c[y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[y]));const M=this._cubeSize;Oa(i,_*M,y>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ps||e.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kc());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new U(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Oa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Xr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Lc[(i-a-1)%Lc.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",a),this._halfBlur(r,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new U(this._lodPlanes[i],c),f=c.uniforms,h=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*Ci-1),g=a/m,v=isFinite(a)?1+Math.floor(d*g):Ci;v>Ci&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ci}`);const p=[];let x=0;for(let R=0;R<Ci;++R){const P=R/g,b=Math.exp(-P*P/2);p.push(b),R===0?x+=b:R<v&&(x+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;const _=this._sizeLods[i],M=3*_*(i>y-ls?i-y+ls:0),E=4*(this._cubeSize-_);Oa(t,M,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Xr)}}function Vm(s){const e=[],t=[],n=[];let i=s;const a=s-ls+1+Pc.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>s-ls?l=Pc[r-s+ls-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,u=1+c,f=[d,d,u,d,u,u,d,d,u,u,d,u],h=6,m=6,g=3,v=2,p=1,x=new Float32Array(g*m*h),y=new Float32Array(v*m*h),_=new Float32Array(p*m*h);for(let E=0;E<h;E++){const R=E%3*2/3-1,P=E>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];x.set(b,g*m*E),y.set(f,v*m*E);const S=[E,E,E,E,E,E];_.set(S,p*m*E)}const M=new bt;M.setAttribute("position",new $t(x,g)),M.setAttribute("uv",new $t(y,v)),M.setAttribute("faceIndex",new $t(_,p)),e.push(M),i>ls&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dc(s,e,t){const n=new ki(s,e,t);return n.texture.mapping=dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Gm(s,e,t){const n=new Float32Array(Ci),i=new I(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function kc(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Nc(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Cl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wm(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===vo||l===xo,d=l===ps||l===ms;if(c||d){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new el(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const h=o.image;return c&&h&&h.height>0||d&&h&&i(h)?(t===null&&(t=new el(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function $m(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Xm(s,e,t,n){const i={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete i[f.id];const h=a.get(f);h&&(e.remove(h),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const h in f)e.update(f[h],s.ARRAY_BUFFER)}function c(u){const f=[],h=u.index,m=u.attributes.position;let g=0;if(h!==null){const x=h.array;g=h.version;for(let y=0,_=x.length;y<_;y+=3){const M=x[y+0],E=x[y+1],R=x[y+2];f.push(M,E,E,R,R,M)}}else if(m!==void 0){const x=m.array;g=m.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const M=y+0,E=y+1,R=y+2;f.push(M,E,E,R,R,M)}}else return;const v=new(kd(f)?Fd:Od)(f,1);v.version=g;const p=a.get(u);p&&e.remove(p),a.set(u,v)}function d(u){const f=a.get(u);if(f){const h=u.index;h!==null&&f.version<h.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function qm(s,e,t){let n;function i(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,h){s.drawElements(n,h,a,f*r),t.update(h,n,1)}function c(f,h,m){m!==0&&(s.drawElementsInstanced(n,h,a,f*r,m),t.update(h,n,m))}function d(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,f,0,m);let v=0;for(let p=0;p<m;p++)v+=h[p];t.update(v,n,1)}function u(f,h,m,g){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)c(f[p]/r,h[p],g[p]);else{v.multiDrawElementsInstancedWEBGL(n,h,0,a,f,0,g,0,m);let p=0;for(let x=0;x<m;x++)p+=h[x]*g[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Ym(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function jm(s,e,t){const n=new WeakMap,i=new yt;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var h=S;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let M=o.attributes.position.count*_,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const R=new Float32Array(M*E*4*u),P=new Nd(R,M,E,u);P.type=Un,P.needsUpdate=!0;const b=_*4;for(let A=0;A<u;A++){const L=p[A],z=x[A],G=y[A],N=M*E*4*A;for(let O=0;O<L.count;O++){const $=O*b;m===!0&&(i.fromBufferAttribute(L,O),R[N+$+0]=i.x,R[N+$+1]=i.y,R[N+$+2]=i.z,R[N+$+3]=0),g===!0&&(i.fromBufferAttribute(z,O),R[N+$+4]=i.x,R[N+$+5]=i.y,R[N+$+6]=i.z,R[N+$+7]=0),v===!0&&(i.fromBufferAttribute(G,O),R[N+$+8]=i.x,R[N+$+9]=i.y,R[N+$+10]=i.z,R[N+$+11]=G.itemSize===4?i.w:1)}}f={count:u,texture:P,size:new ge(M,E)},n.set(o,f),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function Km(s,e,t,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,u=e.get(l,d);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}const rh=new Yt,Uc=new qd(1,1),oh=new Nd,lh=new Fu,ch=new Gd,zc=[],Oc=[],Fc=new Float32Array(16),Bc=new Float32Array(9),Hc=new Float32Array(4);function ws(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=zc[i];if(a===void 0&&(a=new Float32Array(i),zc[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function Ot(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function fr(s,e){let t=Oc[e];t===void 0&&(t=new Int32Array(e),Oc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Zm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Jm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function Qm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function eg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function tg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ot(t,n))return;Hc.set(n),s.uniformMatrix2fv(this.addr,!1,Hc),Ft(t,n)}}function ng(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ot(t,n))return;Bc.set(n),s.uniformMatrix3fv(this.addr,!1,Bc),Ft(t,n)}}function ig(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ot(t,n))return;Fc.set(n),s.uniformMatrix4fv(this.addr,!1,Fc),Ft(t,n)}}function sg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ag(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function rg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function og(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function lg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function cg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function dg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function hg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function ug(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Uc.compareFunction=Dd,a=Uc):a=rh,t.setTexture2D(e||a,i)}function fg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||lh,i)}function pg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ch,i)}function mg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||oh,i)}function gg(s){switch(s){case 5126:return Zm;case 35664:return Jm;case 35665:return Qm;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return ag;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return dg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function vg(s,e){s.uniform1fv(this.addr,e)}function xg(s,e){const t=ws(e,this.size,2);s.uniform2fv(this.addr,t)}function yg(s,e){const t=ws(e,this.size,3);s.uniform3fv(this.addr,t)}function _g(s,e){const t=ws(e,this.size,4);s.uniform4fv(this.addr,t)}function Mg(s,e){const t=ws(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function bg(s,e){const t=ws(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Sg(s,e){const t=ws(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function wg(s,e){s.uniform1iv(this.addr,e)}function Eg(s,e){s.uniform2iv(this.addr,e)}function Tg(s,e){s.uniform3iv(this.addr,e)}function Ag(s,e){s.uniform4iv(this.addr,e)}function Cg(s,e){s.uniform1uiv(this.addr,e)}function Rg(s,e){s.uniform2uiv(this.addr,e)}function Pg(s,e){s.uniform3uiv(this.addr,e)}function Ig(s,e){s.uniform4uiv(this.addr,e)}function Lg(s,e,t){const n=this.cache,i=e.length,a=fr(t,i);Ot(n,a)||(s.uniform1iv(this.addr,a),Ft(n,a));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||rh,a[r])}function Dg(s,e,t){const n=this.cache,i=e.length,a=fr(t,i);Ot(n,a)||(s.uniform1iv(this.addr,a),Ft(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||lh,a[r])}function kg(s,e,t){const n=this.cache,i=e.length,a=fr(t,i);Ot(n,a)||(s.uniform1iv(this.addr,a),Ft(n,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||ch,a[r])}function Ng(s,e,t){const n=this.cache,i=e.length,a=fr(t,i);Ot(n,a)||(s.uniform1iv(this.addr,a),Ft(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||oh,a[r])}function Ug(s){switch(s){case 5126:return vg;case 35664:return xg;case 35665:return yg;case 35666:return _g;case 35674:return Mg;case 35675:return bg;case 35676:return Sg;case 5124:case 35670:return wg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Cg;case 36294:return Rg;case 36295:return Pg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Ng}}class zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gg(t.type)}}class Og{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}}class Fg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const Zr=/(\w+)(\])?(\[|\.)?/g;function Vc(s,e){s.seq.push(e),s.map[e.id]=e}function Bg(s,e,t){const n=s.name,i=n.length;for(Zr.lastIndex=0;;){const a=Zr.exec(n),r=Zr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Vc(t,c===void 0?new zg(o,s,e):new Og(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Fg(o),Vc(t,u)),t=u}}}class Ya{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=e.getActiveUniform(t,i),r=e.getUniformLocation(t,a.name);Bg(a,r,this)}}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Gc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Hg=37297;let Vg=0;function Gg(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Wc=new Qe;function Wg(s){ft._getMatrix(Wc,ft.workingColorSpace,s);const e=`mat3( ${Wc.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(s)){case er:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $c(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Gg(s.getShaderSource(e),o)}else return a}function $g(s,e){const t=Wg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xg(s,e){let t;switch(e){case Qh:t="Linear";break;case eu:t="Reinhard";break;case tu:t="Cineon";break;case Sd:t="ACESFilmic";break;case iu:t="AgX";break;case su:t="Neutral";break;case nu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fa=new I;function qg(){ft.getLuminanceCoefficients(Fa);const s=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function jg(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Bs(s){return s!==""}function Xc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(s){return s.replace(Zg,Qg)}const Jg=new Map;function Qg(s,e){let t=et[e];if(t===void 0){const n=Jg.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tl(t)}const ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(s){return s.replace(ev,tv)}function tv(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function jc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function nv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_d?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Md?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function iv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function av(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bd:e="ENVMAP_BLENDING_MULTIPLY";break;case Zh:e="ENVMAP_BLENDING_MIX";break;case Jh:e="ENVMAP_BLENDING_ADD";break}return e}function rv(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ov(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=nv(t),c=iv(t),d=sv(t),u=av(t),f=rv(t),h=Yg(t),m=jg(a),g=i.createProgram();let v,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Bs).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Bs).join(`
`),p.length>0&&(p+=`
`)):(v=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),p=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?et.tonemapping_pars_fragment:"",t.toneMapping!==hi?Xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,$g("linearToOutputTexel",t.outputColorSpace),qg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),r=tl(r),r=Xc(r,t),r=qc(r,t),o=tl(o),o=Xc(o,t),o=qc(o,t),r=Yc(r),o=Yc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+v+r,_=x+p+o,M=Gc(i,i.VERTEX_SHADER,y),E=Gc(i,i.FRAGMENT_SHADER,_);i.attachShader(g,M),i.attachShader(g,E),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function R(A){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(g)||"",z=i.getShaderInfoLog(M)||"",G=i.getShaderInfoLog(E)||"",N=L.trim(),O=z.trim(),$=G.trim();let W=!0,ae=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,E);else{const fe=$c(i,M,"vertex"),J=$c(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+fe+`
`+J)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||$==="")&&(ae=!1);ae&&(A.diagnostics={runnable:W,programLog:N,vertexShader:{log:O,prefix:v},fragmentShader:{log:$,prefix:p}})}i.deleteShader(M),i.deleteShader(E),P=new Ya(i,g),b=Kg(i,g)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,Hg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}let lv=0;class cv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new dv(e),t.set(e,n)),n}}class dv{constructor(e){this.id=lv++,this.code=e,this.usedTimes=0}}function hv(s,e,t,n,i,a,r){const o=new Ud,l=new cv,c=new Set,d=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let h=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,S,A,L,z){const G=L.fog,N=z.geometry,O=b.isMeshStandardMaterial?L.environment:null,$=(b.isMeshStandardMaterial?t:e).get(b.envMap||O),W=$&&$.mapping===dr?$.image.height:null,ae=m[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const fe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=fe!==void 0?fe.length:0;let ie=0;N.morphAttributes.position!==void 0&&(ie=1),N.morphAttributes.normal!==void 0&&(ie=2),N.morphAttributes.color!==void 0&&(ie=3);let Me,Ae,Pe,Z;if(ae){const it=kn[ae];Me=it.vertexShader,Ae=it.fragmentShader}else Me=b.vertexShader,Ae=b.fragmentShader,l.update(b),Pe=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);const re=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),Oe=z.isInstancedMesh===!0,Ne=z.isBatchedMesh===!0,nt=!!b.map,mt=!!b.matcap,D=!!$,le=!!b.aoMap,se=!!b.lightMap,ne=!!b.bumpMap,te=!!b.normalMap,xe=!!b.displacementMap,ce=!!b.emissiveMap,ve=!!b.metalnessMap,Ke=!!b.roughnessMap,qe=b.anisotropy>0,C=b.clearcoat>0,w=b.dispersion>0,V=b.iridescence>0,K=b.sheen>0,oe=b.transmission>0,Q=qe&&!!b.anisotropyMap,Ie=C&&!!b.clearcoatMap,he=C&&!!b.clearcoatNormalMap,Le=C&&!!b.clearcoatRoughnessMap,Ce=V&&!!b.iridescenceMap,ue=V&&!!b.iridescenceThicknessMap,Se=K&&!!b.sheenColorMap,Ge=K&&!!b.sheenRoughnessMap,Te=!!b.specularMap,ye=!!b.specularColorMap,Ze=!!b.specularIntensityMap,k=oe&&!!b.transmissionMap,pe=oe&&!!b.thicknessMap,B=!!b.gradientMap,ee=!!b.alphaMap,X=b.alphaTest>0,q=!!b.alphaHash,_e=!!b.extensions;let ze=hi;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ze=s.toneMapping);const rt={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:Me,fragmentShader:Ae,defines:b.defines,customVertexShaderID:Pe,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:Ne,batchingColor:Ne&&z._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&z.instanceColor!==null,instancingMorph:Oe&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:gs,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:mt,envMap:D,envMapMode:D&&$.mapping,envMapCubeUVHeight:W,aoMap:le,lightMap:se,bumpMap:ne,normalMap:te,displacementMap:f&&xe,emissiveMap:ce,normalMapObjectSpace:te&&b.normalMapType===lu,normalMapTangentSpace:te&&b.normalMapType===Ld,metalnessMap:ve,roughnessMap:Ke,anisotropy:qe,anisotropyMap:Q,clearcoat:C,clearcoatMap:Ie,clearcoatNormalMap:he,clearcoatRoughnessMap:Le,dispersion:w,iridescence:V,iridescenceMap:Ce,iridescenceThicknessMap:ue,sheen:K,sheenColorMap:Se,sheenRoughnessMap:Ge,specularMap:Te,specularColorMap:ye,specularIntensityMap:Ze,transmission:oe,transmissionMap:k,thicknessMap:pe,gradientMap:B,opaque:b.transparent===!1&&b.blending===cs&&b.alphaToCoverage===!1,alphaMap:ee,alphaTest:X,alphaHash:q,combine:b.combine,mapUv:nt&&g(b.map.channel),aoMapUv:le&&g(b.aoMap.channel),lightMapUv:se&&g(b.lightMap.channel),bumpMapUv:ne&&g(b.bumpMap.channel),normalMapUv:te&&g(b.normalMap.channel),displacementMapUv:xe&&g(b.displacementMap.channel),emissiveMapUv:ce&&g(b.emissiveMap.channel),metalnessMapUv:ve&&g(b.metalnessMap.channel),roughnessMapUv:Ke&&g(b.roughnessMap.channel),anisotropyMapUv:Q&&g(b.anisotropyMap.channel),clearcoatMapUv:Ie&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&g(b.sheenRoughnessMap.channel),specularMapUv:Te&&g(b.specularMap.channel),specularColorMapUv:ye&&g(b.specularColorMap.channel),specularIntensityMapUv:Ze&&g(b.specularIntensityMap.channel),transmissionMapUv:k&&g(b.transmissionMap.channel),thicknessMapUv:pe&&g(b.thicknessMap.channel),alphaMapUv:ee&&g(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(te||qe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!N.attributes.uv&&(nt||ee),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:z.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ie,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&ft.getTransfer(b.map.colorSpace)===xt,decodeVideoTextureEmissive:ce&&b.emissiveMap.isVideoTexture===!0&&ft.getTransfer(b.emissiveMap.colorSpace)===xt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ut,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_e&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&b.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const S=m[b.type];let A;if(S){const L=kn[S];A=Hd.clone(L.uniforms)}else A=b.uniforms;return A}function M(b,S){let A;for(let L=0,z=d.length;L<z;L++){const G=d[L];if(G.cacheKey===S){A=G,++A.usedTimes;break}}return A===void 0&&(A=new ov(s,S,b,a),d.push(A)),A}function E(b){if(--b.usedTimes===0){const S=d.indexOf(b);d[S]=d[d.length-1],d.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:E,releaseShaderCache:R,programs:d,dispose:P}}function uv(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function fv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Kc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zc(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(u,f,h,m,g,v){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:h,groupOrder:m,renderOrder:u.renderOrder,z:g,group:v},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=h,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=v),e++,p}function o(u,f,h,m,g,v){const p=r(u,f,h,m,g,v);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):t.push(p)}function l(u,f,h,m,g,v){const p=r(u,f,h,m,g,v);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||fv),n.length>1&&n.sort(f||Kc),i.length>1&&i.sort(f||Kc)}function d(){for(let u=e,f=s.length;u<f;u++){const h=s[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:d,sort:c}}function pv(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new Zc,s.set(n,[r])):i>=a.length?(r=new Zc,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function mv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Je};break;case"SpotLight":t={position:new I,direction:new I,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function gv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let vv=0;function xv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function yv(s){const e=new mv,t=gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,a=new pt,r=new pt;function o(c){let d=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,m=0,g=0,v=0,p=0,x=0,y=0,_=0,M=0,E=0,R=0;c.sort(xv);for(let b=0,S=c.length;b<S;b++){const A=c[b],L=A.color,z=A.intensity,G=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=L.r*z,u+=L.g*z,f+=L.b*z;else if(A.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(A.sh.coefficients[O],z);R++}else if(A.isDirectionalLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const $=A.shadow,W=t.get(A);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=N,n.directionalShadowMatrix[h]=A.shadow.matrix,x++}n.directional[h]=O,h++}else if(A.isSpotLight){const O=e.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(L).multiplyScalar(z),O.distance=G,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,n.spot[g]=O;const $=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,$.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[g]=$.matrix,A.castShadow){const W=t.get(A);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=N,_++}g++}else if(A.isRectAreaLight){const O=e.get(A);O.color.copy(L).multiplyScalar(z),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),n.rectArea[v]=O,v++}else if(A.isPointLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const $=A.shadow,W=t.get(A);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=A.shadow.matrix,y++}n.point[m]=O,m++}else if(A.isHemisphereLight){const O=e.get(A);O.skyColor.copy(A.color).multiplyScalar(z),O.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[p]=O,p++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==h||P.pointLength!==m||P.spotLength!==g||P.rectAreaLength!==v||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==M||P.numLightProbes!==R)&&(n.directional.length=h,n.spot.length=g,n.rectArea.length=v,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,P.directionalLength=h,P.pointLength=m,P.spotLength=g,P.rectAreaLength=v,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=M,P.numLightProbes=R,n.version=vv++)}function l(c,d){let u=0,f=0,h=0,m=0,g=0;const v=d.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),u++}else if(y.isSpotLight){const _=n.spot[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),h++}else if(y.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),r.identity(),a.copy(y.matrixWorld),a.premultiply(v),r.extractRotation(a),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),f++}else if(y.isHemisphereLight){const _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(v),g++}}}return{setup:o,setupView:l,state:n}}function Jc(s){const e=new yv(s),t=[],n=[];function i(d){c.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function r(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function _v(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new Jc(s),e.set(i,[o])):a>=r.length?(o=new Jc(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Sv(s,e,t){let n=new Ml;const i=new ge,a=new ge,r=new yt,o=new $f({depthPacking:ou}),l=new Xf,c={},d=t.maxTextureSize,u={[ui]:en,[en]:ui,[Ut]:Ut},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Mv,fragmentShader:bv}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new bt;m.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new U(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_d;let p=this.type;this.render=function(E,R,P){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),L=s.state;L.setBlending(di),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const z=p!==qn&&this.type===qn,G=p===qn&&this.type!==qn;for(let N=0,O=E.length;N<O;N++){const $=E[N],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ae=W.getFrameExtents();if(i.multiply(ae),a.copy(W.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/ae.x),i.x=a.x*ae.x,W.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/ae.y),i.y=a.y*ae.y,W.mapSize.y=a.y)),W.map===null||z===!0||G===!0){const J=this.type!==qn?{minFilter:fn,magFilter:fn}:{};W.map!==null&&W.map.dispose(),W.map=new ki(i.x,i.y,J),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const fe=W.getViewportCount();for(let J=0;J<fe;J++){const ie=W.getViewport(J);r.set(a.x*ie.x,a.y*ie.y,a.x*ie.z,a.y*ie.w),L.viewport(r),W.updateMatrices($,J),n=W.getFrustum(),_(R,P,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===qn&&x(W,P),W.needsUpdate=!1}p=this.type,v.needsUpdate=!1,s.setRenderTarget(b,S,A)};function x(E,R){const P=e.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ki(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,P,f,g,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,P,h,g,null)}function y(E,R,P,b){let S=null;const A=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)S=A;else if(S=P.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const L=S.uuid,z=R.uuid;let G=c[L];G===void 0&&(G={},c[L]=G);let N=G[z];N===void 0&&(N=S.clone(),G[z]=N,R.addEventListener("dispose",M)),S=N}if(S.visible=R.visible,S.wireframe=R.wireframe,b===qn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=s.properties.get(S);L.light=P}return S}function _(E,R,P,b,S){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const z=e.update(E),G=E.material;if(Array.isArray(G)){const N=z.groups;for(let O=0,$=N.length;O<$;O++){const W=N[O],ae=G[W.materialIndex];if(ae&&ae.visible){const fe=y(E,ae,b,S);E.onBeforeShadow(s,E,R,P,z,fe,W),s.renderBufferDirect(P,null,z,fe,E,W),E.onAfterShadow(s,E,R,P,z,fe,W)}}}else if(G.visible){const N=y(E,G,b,S);E.onBeforeShadow(s,E,R,P,z,N,null),s.renderBufferDirect(P,null,z,N,E,null),E.onAfterShadow(s,E,R,P,z,N,null)}}const L=E.children;for(let z=0,G=L.length;z<G;z++)_(L[z],R,P,b,S)}function M(E){E.target.removeEventListener("dispose",M);for(const P in c){const b=c[P],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const wv={[co]:ho,[uo]:mo,[fo]:go,[fs]:po,[ho]:co,[mo]:uo,[go]:fo,[po]:fs};function Ev(s,e){function t(){let k=!1;const pe=new yt;let B=null;const ee=new yt(0,0,0,0);return{setMask:function(X){B!==X&&!k&&(s.colorMask(X,X,X,X),B=X)},setLocked:function(X){k=X},setClear:function(X,q,_e,ze,rt){rt===!0&&(X*=ze,q*=ze,_e*=ze),pe.set(X,q,_e,ze),ee.equals(pe)===!1&&(s.clearColor(X,q,_e,ze),ee.copy(pe))},reset:function(){k=!1,B=null,ee.set(-1,0,0,0)}}}function n(){let k=!1,pe=!1,B=null,ee=null,X=null;return{setReversed:function(q){if(pe!==q){const _e=e.get("EXT_clip_control");q?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),pe=q;const ze=X;X=null,this.setClear(ze)}},getReversed:function(){return pe},setTest:function(q){q?re(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(q){B!==q&&!k&&(s.depthMask(q),B=q)},setFunc:function(q){if(pe&&(q=wv[q]),ee!==q){switch(q){case co:s.depthFunc(s.NEVER);break;case ho:s.depthFunc(s.ALWAYS);break;case uo:s.depthFunc(s.LESS);break;case fs:s.depthFunc(s.LEQUAL);break;case fo:s.depthFunc(s.EQUAL);break;case po:s.depthFunc(s.GEQUAL);break;case mo:s.depthFunc(s.GREATER);break;case go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ee=q}},setLocked:function(q){k=q},setClear:function(q){X!==q&&(pe&&(q=1-q),s.clearDepth(q),X=q)},reset:function(){k=!1,B=null,ee=null,X=null,pe=!1}}}function i(){let k=!1,pe=null,B=null,ee=null,X=null,q=null,_e=null,ze=null,rt=null;return{setTest:function(it){k||(it?re(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(it){pe!==it&&!k&&(s.stencilMask(it),pe=it)},setFunc:function(it,Gt,tn){(B!==it||ee!==Gt||X!==tn)&&(s.stencilFunc(it,Gt,tn),B=it,ee=Gt,X=tn)},setOp:function(it,Gt,tn){(q!==it||_e!==Gt||ze!==tn)&&(s.stencilOp(it,Gt,tn),q=it,_e=Gt,ze=tn)},setLocked:function(it){k=it},setClear:function(it){rt!==it&&(s.clearStencil(it),rt=it)},reset:function(){k=!1,pe=null,B=null,ee=null,X=null,q=null,_e=null,ze=null,rt=null}}}const a=new t,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let d={},u={},f=new WeakMap,h=[],m=null,g=!1,v=null,p=null,x=null,y=null,_=null,M=null,E=null,R=new Je(0,0,0),P=0,b=!1,S=null,A=null,L=null,z=null,G=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,$=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=$>=2);let ae=null,fe={};const J=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Me=new yt().fromArray(J),Ae=new yt().fromArray(ie);function Pe(k,pe,B,ee){const X=new Uint8Array(4),q=s.createTexture();s.bindTexture(k,q),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _e=0;_e<B;_e++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,ee,0,s.RGBA,s.UNSIGNED_BYTE,X):s.texImage2D(pe+_e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,X);return q}const Z={};Z[s.TEXTURE_2D]=Pe(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=Pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=Pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=Pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),re(s.DEPTH_TEST),r.setFunc(fs),ne(!1),te(zl),re(s.CULL_FACE),le(di);function re(k){d[k]!==!0&&(s.enable(k),d[k]=!0)}function Ee(k){d[k]!==!1&&(s.disable(k),d[k]=!1)}function Oe(k,pe){return u[k]!==pe?(s.bindFramebuffer(k,pe),u[k]=pe,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pe),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ne(k,pe){let B=h,ee=!1;if(k){B=f.get(pe),B===void 0&&(B=[],f.set(pe,B));const X=k.textures;if(B.length!==X.length||B[0]!==s.COLOR_ATTACHMENT0){for(let q=0,_e=X.length;q<_e;q++)B[q]=s.COLOR_ATTACHMENT0+q;B.length=X.length,ee=!0}}else B[0]!==s.BACK&&(B[0]=s.BACK,ee=!0);ee&&s.drawBuffers(B)}function nt(k){return m!==k?(s.useProgram(k),m=k,!0):!1}const mt={[Ai]:s.FUNC_ADD,[kh]:s.FUNC_SUBTRACT,[Nh]:s.FUNC_REVERSE_SUBTRACT};mt[Uh]=s.MIN,mt[zh]=s.MAX;const D={[Oh]:s.ZERO,[Fh]:s.ONE,[Bh]:s.SRC_COLOR,[oo]:s.SRC_ALPHA,[Xh]:s.SRC_ALPHA_SATURATE,[Wh]:s.DST_COLOR,[Vh]:s.DST_ALPHA,[Hh]:s.ONE_MINUS_SRC_COLOR,[lo]:s.ONE_MINUS_SRC_ALPHA,[$h]:s.ONE_MINUS_DST_COLOR,[Gh]:s.ONE_MINUS_DST_ALPHA,[qh]:s.CONSTANT_COLOR,[Yh]:s.ONE_MINUS_CONSTANT_COLOR,[jh]:s.CONSTANT_ALPHA,[Kh]:s.ONE_MINUS_CONSTANT_ALPHA};function le(k,pe,B,ee,X,q,_e,ze,rt,it){if(k===di){g===!0&&(Ee(s.BLEND),g=!1);return}if(g===!1&&(re(s.BLEND),g=!0),k!==Dh){if(k!==v||it!==b){if((p!==Ai||_!==Ai)&&(s.blendEquation(s.FUNC_ADD),p=Ai,_=Ai),it)switch(k){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFunc(s.ONE,s.ONE);break;case Ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,y=null,M=null,E=null,R.set(0,0,0),P=0,v=k,b=it}return}X=X||pe,q=q||B,_e=_e||ee,(pe!==p||X!==_)&&(s.blendEquationSeparate(mt[pe],mt[X]),p=pe,_=X),(B!==x||ee!==y||q!==M||_e!==E)&&(s.blendFuncSeparate(D[B],D[ee],D[q],D[_e]),x=B,y=ee,M=q,E=_e),(ze.equals(R)===!1||rt!==P)&&(s.blendColor(ze.r,ze.g,ze.b,rt),R.copy(ze),P=rt),v=k,b=!1}function se(k,pe){k.side===Ut?Ee(s.CULL_FACE):re(s.CULL_FACE);let B=k.side===en;pe&&(B=!B),ne(B),k.blending===cs&&k.transparent===!1?le(di):le(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);const ee=k.stencilWrite;o.setTest(ee),ee&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ce(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){S!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),S=k)}function te(k){k!==Ih?(re(s.CULL_FACE),k!==A&&(k===zl?s.cullFace(s.BACK):k===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),A=k}function xe(k){k!==L&&(O&&s.lineWidth(k),L=k)}function ce(k,pe,B){k?(re(s.POLYGON_OFFSET_FILL),(z!==pe||G!==B)&&(s.polygonOffset(pe,B),z=pe,G=B)):Ee(s.POLYGON_OFFSET_FILL)}function ve(k){k?re(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function Ke(k){k===void 0&&(k=s.TEXTURE0+N-1),ae!==k&&(s.activeTexture(k),ae=k)}function qe(k,pe,B){B===void 0&&(ae===null?B=s.TEXTURE0+N-1:B=ae);let ee=fe[B];ee===void 0&&(ee={type:void 0,texture:void 0},fe[B]=ee),(ee.type!==k||ee.texture!==pe)&&(ae!==B&&(s.activeTexture(B),ae=B),s.bindTexture(k,pe||Z[k]),ee.type=k,ee.texture=pe)}function C(){const k=fe[ae];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(k){Me.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Me.copy(k))}function Ge(k){Ae.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Ae.copy(k))}function Te(k,pe){let B=c.get(pe);B===void 0&&(B=new WeakMap,c.set(pe,B));let ee=B.get(k);ee===void 0&&(ee=s.getUniformBlockIndex(pe,k.name),B.set(k,ee))}function ye(k,pe){const ee=c.get(pe).get(k);l.get(pe)!==ee&&(s.uniformBlockBinding(pe,ee,k.__bindingPointIndex),l.set(pe,ee))}function Ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},ae=null,fe={},u={},f=new WeakMap,h=[],m=null,g=!1,v=null,p=null,x=null,y=null,_=null,M=null,E=null,R=new Je(0,0,0),P=0,b=!1,S=null,A=null,L=null,z=null,G=null,Me.set(0,0,s.canvas.width,s.canvas.height),Ae.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:re,disable:Ee,bindFramebuffer:Oe,drawBuffers:Ne,useProgram:nt,setBlending:le,setMaterial:se,setFlipSided:ne,setCullFace:te,setLineWidth:xe,setPolygonOffset:ce,setScissorTest:ve,activeTexture:Ke,bindTexture:qe,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:Ce,texImage3D:ue,updateUBOMapping:Te,uniformBlockBinding:ye,texStorage2D:he,texStorage3D:Le,texSubImage2D:K,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ie,scissor:Se,viewport:Ge,reset:Ze}}function Tv(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,d=new WeakMap;let u;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return h?new OffscreenCanvas(C,w):nr("canvas")}function g(C,w,V){let K=1;const oe=qe(C);if((oe.width>V||oe.height>V)&&(K=V/Math.max(oe.width,oe.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Q=Math.floor(K*oe.width),Ie=Math.floor(K*oe.height);u===void 0&&(u=m(Q,Ie));const he=w?m(Q,Ie):u;return he.width=Q,he.height=Ie,he.getContext("2d").drawImage(C,0,0,Q,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+Ie+")."),he}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function v(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,w,V,K,oe=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=w;if(w===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),w===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),w===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),w===s.RGBA){const Ie=oe?er:ft.getTransfer(K);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=Ie===xt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(C,w){let V;return C?w===null||w===Di||w===js?V=s.DEPTH24_STENCIL8:w===Un?V=s.DEPTH32F_STENCIL8:w===Ys&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===js?V=s.DEPTH_COMPONENT24:w===Un?V=s.DEPTH_COMPONENT32F:w===Ys&&(V=s.DEPTH_COMPONENT16),V}function M(C,w){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==Nn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){const w=C.target;w.removeEventListener("dispose",E),P(w),w.isVideoTexture&&d.delete(w)}function R(C){const w=C.target;w.removeEventListener("dispose",R),S(w)}function P(C){const w=n.get(C);if(w.__webglInit===void 0)return;const V=C.source,K=f.get(V);if(K){const oe=K[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&b(C),Object.keys(K).length===0&&f.delete(V)}n.remove(C)}function b(C){const w=n.get(C);s.deleteTexture(w.__webglTexture);const V=C.source,K=f.get(V);delete K[w.__cacheKey],r.memory.textures--}function S(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let oe=0;oe<w.__webglFramebuffer[K].length;oe++)s.deleteFramebuffer(w.__webglFramebuffer[K][oe]);else s.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)s.deleteFramebuffer(w.__webglFramebuffer[K]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=C.textures;for(let K=0,oe=V.length;K<oe;K++){const Q=n.get(V[K]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(V[K])}n.remove(C)}let A=0;function L(){A=0}function z(){const C=A;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),A+=1,C}function G(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function N(C,w){const V=n.get(C);if(C.isVideoTexture&&ve(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,C,w);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function O(C,w){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Z(V,C,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function $(C,w){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Z(V,C,w);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function W(C,w){const V=n.get(C);if(C.version>0&&V.__version!==C.version){re(V,C,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}const ae={[Qa]:s.REPEAT,[Ri]:s.CLAMP_TO_EDGE,[yo]:s.MIRRORED_REPEAT},fe={[fn]:s.NEAREST,[au]:s.NEAREST_MIPMAP_NEAREST,[la]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[gr]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},J={[cu]:s.NEVER,[mu]:s.ALWAYS,[du]:s.LESS,[Dd]:s.LEQUAL,[hu]:s.EQUAL,[pu]:s.GEQUAL,[uu]:s.GREATER,[fu]:s.NOTEQUAL};function ie(C,w){if(w.type===Un&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Nn||w.magFilter===gr||w.magFilter===la||w.magFilter===Pi||w.minFilter===Nn||w.minFilter===gr||w.minFilter===la||w.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ae[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ae[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ae[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,fe[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,fe[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==la&&w.minFilter!==Pi||w.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Me(C,w){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",E));const K=w.source;let oe=f.get(K);oe===void 0&&(oe={},f.set(K,oe));const Q=G(w);if(Q!==C.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,V=!0),oe[Q].usedTimes++;const Ie=oe[C.__cacheKey];Ie!==void 0&&(oe[C.__cacheKey].usedTimes--,Ie.usedTimes===0&&b(w)),C.__cacheKey=Q,C.__webglTexture=oe[Q].texture}return V}function Ae(C,w,V){return Math.floor(Math.floor(C/V)/w)}function Pe(C,w,V,K){const Q=C.updateRanges;if(Q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,V,K,w.data);else{Q.sort((ue,Se)=>ue.start-Se.start);let Ie=0;for(let ue=1;ue<Q.length;ue++){const Se=Q[Ie],Ge=Q[ue],Te=Se.start+Se.count,ye=Ae(Ge.start,w.width,4),Ze=Ae(Se.start,w.width,4);Ge.start<=Te+1&&ye===Ze&&Ae(Ge.start+Ge.count-1,w.width,4)===ye?Se.count=Math.max(Se.count,Ge.start+Ge.count-Se.start):(++Ie,Q[Ie]=Ge)}Q.length=Ie+1;const he=s.getParameter(s.UNPACK_ROW_LENGTH),Le=s.getParameter(s.UNPACK_SKIP_PIXELS),Ce=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let ue=0,Se=Q.length;ue<Se;ue++){const Ge=Q[ue],Te=Math.floor(Ge.start/4),ye=Math.ceil(Ge.count/4),Ze=Te%w.width,k=Math.floor(Te/w.width),pe=ye,B=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,Ze,k,pe,B,V,K,w.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,he),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function Z(C,w,V){let K=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=s.TEXTURE_3D);const oe=Me(C,w),Q=w.source;t.bindTexture(K,C.__webglTexture,s.TEXTURE0+V);const Ie=n.get(Q);if(Q.version!==Ie.__version||oe===!0){t.activeTexture(s.TEXTURE0+V);const he=ft.getPrimaries(ft.workingColorSpace),Le=w.colorSpace===Jn?null:ft.getPrimaries(w.colorSpace),Ce=w.colorSpace===Jn||he===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ue=g(w.image,!1,i.maxTextureSize);ue=Ke(w,ue);const Se=a.convert(w.format,w.colorSpace),Ge=a.convert(w.type);let Te=y(w.internalFormat,Se,Ge,w.colorSpace,w.isVideoTexture);ie(K,w);let ye;const Ze=w.mipmaps,k=w.isVideoTexture!==!0,pe=Ie.__version===void 0||oe===!0,B=Q.dataReady,ee=M(w,ue);if(w.isDepthTexture)Te=_(w.format===Zs,w.type),pe&&(k?t.texStorage2D(s.TEXTURE_2D,1,Te,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,Te,ue.width,ue.height,0,Se,Ge,null));else if(w.isDataTexture)if(Ze.length>0){k&&pe&&t.texStorage2D(s.TEXTURE_2D,ee,Te,Ze[0].width,Ze[0].height);for(let X=0,q=Ze.length;X<q;X++)ye=Ze[X],k?B&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ye.width,ye.height,Se,Ge,ye.data):t.texImage2D(s.TEXTURE_2D,X,Te,ye.width,ye.height,0,Se,Ge,ye.data);w.generateMipmaps=!1}else k?(pe&&t.texStorage2D(s.TEXTURE_2D,ee,Te,ue.width,ue.height),B&&Pe(w,ue,Se,Ge)):t.texImage2D(s.TEXTURE_2D,0,Te,ue.width,ue.height,0,Se,Ge,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ee,Te,Ze[0].width,Ze[0].height,ue.depth);for(let X=0,q=Ze.length;X<q;X++)if(ye=Ze[X],w.format!==Ln)if(Se!==null)if(k){if(B)if(w.layerUpdates.size>0){const _e=Rc(ye.width,ye.height,w.format,w.type);for(const ze of w.layerUpdates){const rt=ye.data.subarray(ze*_e/ye.data.BYTES_PER_ELEMENT,(ze+1)*_e/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ze,ye.width,ye.height,1,Se,rt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ye.width,ye.height,ue.depth,Se,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Te,ye.width,ye.height,ue.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ye.width,ye.height,ue.depth,Se,Ge,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Te,ye.width,ye.height,ue.depth,0,Se,Ge,ye.data)}else{k&&pe&&t.texStorage2D(s.TEXTURE_2D,ee,Te,Ze[0].width,Ze[0].height);for(let X=0,q=Ze.length;X<q;X++)ye=Ze[X],w.format!==Ln?Se!==null?k?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,ye.width,ye.height,Se,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Te,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?B&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ye.width,ye.height,Se,Ge,ye.data):t.texImage2D(s.TEXTURE_2D,X,Te,ye.width,ye.height,0,Se,Ge,ye.data)}else if(w.isDataArrayTexture)if(k){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ee,Te,ue.width,ue.height,ue.depth),B)if(w.layerUpdates.size>0){const X=Rc(ue.width,ue.height,w.format,w.type);for(const q of w.layerUpdates){const _e=ue.data.subarray(q*X/ue.data.BYTES_PER_ELEMENT,(q+1)*X/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,q,ue.width,ue.height,1,Se,Ge,_e)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Se,Ge,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Te,ue.width,ue.height,ue.depth,0,Se,Ge,ue.data);else if(w.isData3DTexture)k?(pe&&t.texStorage3D(s.TEXTURE_3D,ee,Te,ue.width,ue.height,ue.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Se,Ge,ue.data)):t.texImage3D(s.TEXTURE_3D,0,Te,ue.width,ue.height,ue.depth,0,Se,Ge,ue.data);else if(w.isFramebufferTexture){if(pe)if(k)t.texStorage2D(s.TEXTURE_2D,ee,Te,ue.width,ue.height);else{let X=ue.width,q=ue.height;for(let _e=0;_e<ee;_e++)t.texImage2D(s.TEXTURE_2D,_e,Te,X,q,0,Se,Ge,null),X>>=1,q>>=1}}else if(Ze.length>0){if(k&&pe){const X=qe(Ze[0]);t.texStorage2D(s.TEXTURE_2D,ee,Te,X.width,X.height)}for(let X=0,q=Ze.length;X<q;X++)ye=Ze[X],k?B&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,Se,Ge,ye):t.texImage2D(s.TEXTURE_2D,X,Te,Se,Ge,ye);w.generateMipmaps=!1}else if(k){if(pe){const X=qe(ue);t.texStorage2D(s.TEXTURE_2D,ee,Te,X.width,X.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Ge,ue)}else t.texImage2D(s.TEXTURE_2D,0,Te,Se,Ge,ue);v(w)&&p(K),Ie.__version=Q.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function re(C,w,V){if(w.image.length!==6)return;const K=Me(C,w),oe=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+V);const Q=n.get(oe);if(oe.version!==Q.__version||K===!0){t.activeTexture(s.TEXTURE0+V);const Ie=ft.getPrimaries(ft.workingColorSpace),he=w.colorSpace===Jn?null:ft.getPrimaries(w.colorSpace),Le=w.colorSpace===Jn||Ie===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,ue=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let q=0;q<6;q++)!Ce&&!ue?Se[q]=g(w.image[q],!0,i.maxCubemapSize):Se[q]=ue?w.image[q].image:w.image[q],Se[q]=Ke(w,Se[q]);const Ge=Se[0],Te=a.convert(w.format,w.colorSpace),ye=a.convert(w.type),Ze=y(w.internalFormat,Te,ye,w.colorSpace),k=w.isVideoTexture!==!0,pe=Q.__version===void 0||K===!0,B=oe.dataReady;let ee=M(w,Ge);ie(s.TEXTURE_CUBE_MAP,w);let X;if(Ce){k&&pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Ze,Ge.width,Ge.height);for(let q=0;q<6;q++){X=Se[q].mipmaps;for(let _e=0;_e<X.length;_e++){const ze=X[_e];w.format!==Ln?Te!==null?k?B&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e,0,0,ze.width,ze.height,Te,ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e,Ze,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e,0,0,ze.width,ze.height,Te,ye,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e,Ze,ze.width,ze.height,0,Te,ye,ze.data)}}}else{if(X=w.mipmaps,k&&pe){X.length>0&&ee++;const q=qe(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Ze,q.width,q.height)}for(let q=0;q<6;q++)if(ue){k?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Se[q].width,Se[q].height,Te,ye,Se[q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ze,Se[q].width,Se[q].height,0,Te,ye,Se[q].data);for(let _e=0;_e<X.length;_e++){const rt=X[_e].image[q].image;k?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e+1,0,0,rt.width,rt.height,Te,ye,rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e+1,Ze,rt.width,rt.height,0,Te,ye,rt.data)}}else{k?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Te,ye,Se[q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ze,Te,ye,Se[q]);for(let _e=0;_e<X.length;_e++){const ze=X[_e];k?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e+1,0,0,Te,ye,ze.image[q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e+1,Ze,Te,ye,ze.image[q])}}}v(w)&&p(s.TEXTURE_CUBE_MAP),Q.__version=oe.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ee(C,w,V,K,oe,Q){const Ie=a.convert(V.format,V.colorSpace),he=a.convert(V.type),Le=y(V.internalFormat,Ie,he,V.colorSpace),Ce=n.get(w),ue=n.get(V);if(ue.__renderTarget=w,!Ce.__hasExternalTextures){const Se=Math.max(1,w.width>>Q),Ge=Math.max(1,w.height>>Q);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Le,Se,Ge,w.depth,0,Ie,he,null):t.texImage2D(oe,Q,Le,Se,Ge,0,Ie,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),ce(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,oe,ue.__webglTexture,0,xe(w)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,oe,ue.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Oe(C,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){const K=w.depthTexture,oe=K&&K.isDepthTexture?K.type:null,Q=_(w.stencilBuffer,oe),Ie=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=xe(w);ce(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,Q,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,Q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Q,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,C)}else{const K=w.textures;for(let oe=0;oe<K.length;oe++){const Q=K[oe],Ie=a.convert(Q.format,Q.colorSpace),he=a.convert(Q.type),Le=y(Q.internalFormat,Ie,he,Q.colorSpace),Ce=xe(w);V&&ce(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,Le,w.width,w.height):ce(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce,Le,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Le,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);const oe=K.__webglTexture,Q=xe(w);if(w.depthTexture.format===Ks)ce(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(w.depthTexture.format===Zs)ce(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function nt(C){const w=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",oe)};K.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=K}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const K=C.texture.mipmaps;K&&K.length>0?Ne(w.__webglFramebuffer[0],C):Ne(w.__webglFramebuffer,C)}else if(V){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=s.createRenderbuffer(),Oe(w.__webglDepthbuffer[K],C,!1);else{const oe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,Q)}}else{const K=C.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Oe(w.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,Q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(C,w,V){const K=n.get(C);w!==void 0&&Ee(K.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&nt(C)}function D(C){const w=C.texture,V=n.get(C),K=n.get(w);C.addEventListener("dispose",R);const oe=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Ie=oe.length>1;if(Ie||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=w.version,r.memory.textures++),Q){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let Le=0;Le<w.mipmaps.length;Le++)V.__webglFramebuffer[he][Le]=s.createFramebuffer()}else V.__webglFramebuffer[he]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)V.__webglFramebuffer[he]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let he=0,Le=oe.length;he<Le;he++){const Ce=n.get(oe[he]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),r.memory.textures++)}if(C.samples>0&&ce(C)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<oe.length;he++){const Le=oe[he];V.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[he]);const Ce=a.convert(Le.format,Le.colorSpace),ue=a.convert(Le.type),Se=y(Le.internalFormat,Ce,ue,Le.colorSpace,C.isXRRenderTarget===!0),Ge=xe(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Se,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,V.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Oe(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),ie(s.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let Le=0;Le<w.mipmaps.length;Le++)Ee(V.__webglFramebuffer[he][Le],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le);else Ee(V.__webglFramebuffer[he],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);v(w)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let he=0,Le=oe.length;he<Le;he++){const Ce=oe[he],ue=n.get(Ce);let Se=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,ue.__webglTexture),ie(Se,Ce),Ee(V.__webglFramebuffer,C,Ce,s.COLOR_ATTACHMENT0+he,Se,0),v(Ce)&&p(Se)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),ie(he,w),w.mipmaps&&w.mipmaps.length>0)for(let Le=0;Le<w.mipmaps.length;Le++)Ee(V.__webglFramebuffer[Le],C,w,s.COLOR_ATTACHMENT0,he,Le);else Ee(V.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,he,0);v(w)&&p(he),t.unbindTexture()}C.depthBuffer&&nt(C)}function le(C){const w=C.textures;for(let V=0,K=w.length;V<K;V++){const oe=w[V];if(v(oe)){const Q=x(C),Ie=n.get(oe).__webglTexture;t.bindTexture(Q,Ie),p(Q),t.unbindTexture()}}}const se=[],ne=[];function te(C){if(C.samples>0){if(ce(C)===!1){const w=C.textures,V=C.width,K=C.height;let oe=s.COLOR_BUFFER_BIT;const Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(C),he=w.length>1;if(he)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Le=C.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);const ue=n.get(w[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ue,0)}s.blitFramebuffer(0,0,V,K,0,0,V,K,oe,s.NEAREST),l===!0&&(se.length=0,ne.length=0,se.push(s.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(se.push(Q),ne.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ne)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);const ue=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,ue,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function xe(C){return Math.min(i.maxSamples,C.samples)}function ce(C){const w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ve(C){const w=r.render.frame;d.get(C)!==w&&(d.set(C,w),C.update())}function Ke(C,w){const V=C.colorSpace,K=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==gs&&V!==Jn&&(ft.getTransfer(V)===xt?(K!==Ln||oe!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=mt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ce}function Av(s,e){function t(n,i=Jn){let a;const r=ft.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===hl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ad)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ed)return s.BYTE;if(n===Td)return s.SHORT;if(n===Ys)return s.UNSIGNED_SHORT;if(n===dl)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===oa)return s.HALF_FLOAT;if(n===Rd)return s.ALPHA;if(n===Pd)return s.RGB;if(n===Ln)return s.RGBA;if(n===Ks)return s.DEPTH_COMPONENT;if(n===Zs)return s.DEPTH_STENCIL;if(n===fl)return s.RED;if(n===pl)return s.RED_INTEGER;if(n===Id)return s.RG;if(n===ml)return s.RG_INTEGER;if(n===gl)return s.RGBA_INTEGER;if(n===Wa||n===$a||n===Xa||n===qa)if(r===xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Wa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Wa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===Mo||n===bo||n===So)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===_o)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===Eo||n===To)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===wo||n===Eo)return r===xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===To)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===ko||n===No||n===Uo||n===zo||n===Oo||n===Fo||n===Bo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ao)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ro)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Vo||n===Go)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Ho)return r===xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===$o||n===Xo||n===qo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Wo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`;class Pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Yd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ni({vertexShader:Cv,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iv extends bs{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,u=null,f=null,h=null,m=null;const g=typeof XRWebGLBinding<"u",v=new Pv,p={},x=t.getContextAttributes();let y=null,_=null;const M=[],E=[],R=new ge;let P=null;const b=new rn;b.viewport=new yt;const S=new rn;S.viewport=new yt;const A=[b,S],L=new Jf;let z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=M[Z];return re===void 0&&(re=new zr,M[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=M[Z];return re===void 0&&(re=new zr,M[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=M[Z];return re===void 0&&(re=new zr,M[Z]=re),re.getHandSpace()};function N(Z){const re=E.indexOf(Z.inputSource);if(re===-1)return;const Ee=M[re];Ee!==void 0&&(Ee.update(Z.inputSource,Z.frame,c||r),Ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",$);for(let Z=0;Z<M.length;Z++){const re=E[Z];re!==null&&(E[Z]=null,M[Z].disconnect(re))}z=null,G=null,v.reset();for(const Z in p)delete p[Z];e.setRenderTarget(y),h=null,f=null,u=null,i=null,_=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",O),i.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Oe=null,Ne=null;x.depth&&(Ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=x.stencil?Zs:Ks,Oe=x.stencil?js:Di);const nt={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(nt),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new ki(f.textureWidth,f.textureHeight,{format:Ln,type:Fn,depthTexture:new qd(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new ki(h.framebufferWidth,h.framebufferHeight,{format:Ln,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Z){for(let re=0;re<Z.removed.length;re++){const Ee=Z.removed[re],Oe=E.indexOf(Ee);Oe>=0&&(E[Oe]=null,M[Oe].disconnect(Ee))}for(let re=0;re<Z.added.length;re++){const Ee=Z.added[re];let Oe=E.indexOf(Ee);if(Oe===-1){for(let nt=0;nt<M.length;nt++)if(nt>=E.length){E.push(Ee),Oe=nt;break}else if(E[nt]===null){E[nt]=Ee,Oe=nt;break}if(Oe===-1)break}const Ne=M[Oe];Ne&&Ne.connect(Ee)}}const W=new I,ae=new I;function fe(Z,re,Ee){W.setFromMatrixPosition(re.matrixWorld),ae.setFromMatrixPosition(Ee.matrixWorld);const Oe=W.distanceTo(ae),Ne=re.projectionMatrix.elements,nt=Ee.projectionMatrix.elements,mt=Ne[14]/(Ne[10]-1),D=Ne[14]/(Ne[10]+1),le=(Ne[9]+1)/Ne[5],se=(Ne[9]-1)/Ne[5],ne=(Ne[8]-1)/Ne[0],te=(nt[8]+1)/nt[0],xe=mt*ne,ce=mt*te,ve=Oe/(-ne+te),Ke=ve*-ne;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ke),Z.translateZ(ve),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ne[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const qe=mt+ve,C=D+ve,w=xe-Ke,V=ce+(Oe-Ke),K=le*D/C*qe,oe=se*D/C*qe;Z.projectionMatrix.makePerspective(w,V,K,oe,qe,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function J(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let re=Z.near,Ee=Z.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(Ee=v.depthFar)),L.near=S.near=b.near=re,L.far=S.far=b.far=Ee,(z!==L.near||G!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,G=L.far),L.layers.mask=Z.layers.mask|6,b.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const Oe=Z.parent,Ne=L.cameras;J(L,Oe);for(let nt=0;nt<Ne.length;nt++)J(Ne[nt],Oe);Ne.length===2?fe(L,b,S):L.projectionMatrix.copy(b.projectionMatrix),ie(Z,L,Oe)};function ie(Z,re,Ee){Ee===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(Ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let Me=null;function Ae(Z,re){if(d=re.getViewerPose(c||r),m=re,d!==null){const Ee=d.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let Oe=!1;Ee.length!==L.cameras.length&&(L.cameras.length=0,Oe=!0);for(let D=0;D<Ee.length;D++){const le=Ee[D];let se=null;if(h!==null)se=h.getViewport(le);else{const te=u.getViewSubImage(f,le);se=te.viewport,D===0&&(e.setRenderTargetTextures(_,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(_))}let ne=A[D];ne===void 0&&(ne=new rn,ne.layers.enable(D),ne.viewport=new yt,A[D]=ne),ne.matrix.fromArray(le.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(le.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(se.x,se.y,se.width,se.height),D===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Oe===!0&&L.cameras.push(ne)}const Ne=i.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const D=u.getDepthInformation(Ee[0]);D&&D.isValid&&D.texture&&v.init(D,i.renderState)}if(Ne&&Ne.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Ee.length;D++){const le=Ee[D].camera;if(le){let se=p[le];se||(se=new Yd,p[le]=se);const ne=u.getCameraImage(le);se.sourceTexture=ne}}}}for(let Ee=0;Ee<M.length;Ee++){const Oe=E[Ee],Ne=M[Ee];Oe!==null&&Ne!==void 0&&Ne.update(Oe,re,c||r)}Me&&Me(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),m=null}const Pe=new ah;Pe.setAnimationLoop(Ae),this.setAnimationLoop=function(Z){Me=Z},this.dispose=function(){}}}const bi=new Bn,Lv=new pt;function Dv(s,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,Bd(s)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function i(v,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(v,p):p.isMeshToonMaterial?(a(v,p),u(v,p)):p.isMeshPhongMaterial?(a(v,p),d(v,p)):p.isMeshStandardMaterial?(a(v,p),f(v,p),p.isMeshPhysicalMaterial&&h(v,p,_)):p.isMeshMatcapMaterial?(a(v,p),m(v,p)):p.isMeshDepthMaterial?a(v,p):p.isMeshDistanceMaterial?(a(v,p),g(v,p)):p.isMeshNormalMaterial?a(v,p):p.isLineBasicMaterial?(r(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?l(v,p,x,y):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===en&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===en&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(v.envMap.value=y,bi.copy(_),bi.x*=-1,bi.y*=-1,bi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),v.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(bi)),v.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function r(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,x,y){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*x,v.scale.value=y*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function d(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function h(v,p,x){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function g(v,p){const x=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kv(s,e,t,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=i[x.id];_===void 0&&(m(x),_=d(x),i[x.id]=_,x.addEventListener("dispose",v));const M=y.program;n.updateUBOMapping(x,M);const E=e.render.frame;a[x.id]!==E&&(f(x),a[x.id]=E)}function d(x){const y=u();x.__bindingPointIndex=y;const _=s.createBuffer(),M=x.__size,E=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=i[x.id],_=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,R=_.length;E<R;E++){const P=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,S=P.length;b<S;b++){const A=P[b];if(h(A,E,b,M)===!0){const L=A.__offset,z=Array.isArray(A.value)?A.value:[A.value];let G=0;for(let N=0;N<z.length;N++){const O=z[N],$=g(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,L+G,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,y,_,M){const E=x.value,R=y+"_"+_;if(M[R]===void 0)return typeof E=="number"||typeof E=="boolean"?M[R]=E:M[R]=E.clone(),!0;{const P=M[R];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return M[R]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(x){const y=x.uniforms;let _=0;const M=16;for(let R=0,P=y.length;R<P;R++){const b=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,A=b.length;S<A;S++){const L=b[S],z=Array.isArray(L.value)?L.value:[L.value];for(let G=0,N=z.length;G<N;G++){const O=z[G],$=g(O),W=_%M,ae=W%$.boundary,fe=W+ae;_+=ae,fe!==0&&M-fe<$.storage&&(_+=M-fe),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=$.storage}}}const E=_%M;return E>0&&(_+=M-E),x.__size=_,x.__cache={},this}function g(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function v(x){const y=x.target;y.removeEventListener("dispose",v);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete a[y.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);r=[],i={},a={}}return{bind:l,update:c,dispose:p}}class Nv{constructor(e={}){const{canvas:t=Lu(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let M=!1;this._outputColorSpace=Wt;let E=0,R=0,P=null,b=-1,S=null;const A=new yt,L=new yt;let z=null;const G=new Je(0);let N=0,O=t.width,$=t.height,W=1,ae=null,fe=null;const J=new yt(0,0,O,$),ie=new yt(0,0,O,$);let Me=!1;const Ae=new Ml;let Pe=!1,Z=!1;const re=new pt,Ee=new I,Oe=new yt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function mt(){return P===null?W:1}let D=n;function le(T,F){return t.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cl}`),t.addEventListener("webglcontextlost",B,!1),t.addEventListener("webglcontextrestored",ee,!1),t.addEventListener("webglcontextcreationerror",X,!1),D===null){const F="webgl2";if(D=le(F,T),D===null)throw le(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let se,ne,te,xe,ce,ve,Ke,qe,C,w,V,K,oe,Q,Ie,he,Le,Ce,ue,Se,Ge,Te,ye,Ze;function k(){se=new $m(D),se.init(),Te=new Av(D,se),ne=new Om(D,se,e,Te),te=new Ev(D,se),ne.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),xe=new Ym(D),ce=new uv,ve=new Tv(D,se,te,ce,ne,Te,xe),Ke=new Bm(_),qe=new Wm(_),C=new ep(D),ye=new Um(D,C),w=new Xm(D,C,xe,ye),V=new Km(D,w,C,xe),ue=new jm(D,ne,ve),he=new Fm(ce),K=new hv(_,Ke,qe,se,ne,ye,he),oe=new Dv(_,ce),Q=new pv,Ie=new _v(se),Ce=new Nm(_,Ke,qe,te,V,h,l),Le=new Sv(_,V,ne),Ze=new kv(D,xe,ne,te),Se=new zm(D,se,xe),Ge=new qm(D,se,xe),xe.programs=K.programs,_.capabilities=ne,_.extensions=se,_.properties=ce,_.renderLists=Q,_.shadowMap=Le,_.state=te,_.info=xe}k();const pe=new Iv(_,D);this.xr=pe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(O,$,!1))},this.getSize=function(T){return T.set(O,$)},this.setSize=function(T,F,Y=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,$=F,t.width=Math.floor(T*W),t.height=Math.floor(F*W),Y===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(O*W,$*W).floor()},this.setDrawingBufferSize=function(T,F,Y){O=T,$=F,W=Y,t.width=Math.floor(T*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(J)},this.setViewport=function(T,F,Y,j){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,F,Y,j),te.viewport(A.copy(J).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,F,Y,j){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,F,Y,j),te.scissor(L.copy(ie).multiplyScalar(W).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){te.setScissorTest(Me=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){fe=T},this.getClearColor=function(T){return T.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Y=!0){let j=0;if(T){let H=!1;if(P!==null){const me=P.texture.format;H=me===gl||me===ml||me===pl}if(H){const me=P.texture.type,we=me===Fn||me===Di||me===Ys||me===js||me===hl||me===ul,Ue=Ce.getClearColor(),Re=Ce.getClearAlpha(),Xe=Ue.r,je=Ue.g,Ve=Ue.b;we?(m[0]=Xe,m[1]=je,m[2]=Ve,m[3]=Re,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=Xe,g[1]=je,g[2]=Ve,g[3]=Re,D.clearBufferiv(D.COLOR,0,g))}else j|=D.COLOR_BUFFER_BIT}F&&(j|=D.DEPTH_BUFFER_BIT),Y&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",B,!1),t.removeEventListener("webglcontextrestored",ee,!1),t.removeEventListener("webglcontextcreationerror",X,!1),Ce.dispose(),Q.dispose(),Ie.dispose(),ce.dispose(),Ke.dispose(),qe.dispose(),V.dispose(),ye.dispose(),Ze.dispose(),K.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",tn),pe.removeEventListener("sessionend",pi),Kt.stop()};function B(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ee(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const T=xe.autoReset,F=Le.enabled,Y=Le.autoUpdate,j=Le.needsUpdate,H=Le.type;k(),xe.autoReset=T,Le.enabled=F,Le.autoUpdate=Y,Le.needsUpdate=j,Le.type=H}function X(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function q(T){const F=T.target;F.removeEventListener("dispose",q),_e(F)}function _e(T){ze(T),ce.remove(T)}function ze(T){const F=ce.get(T).programs;F!==void 0&&(F.forEach(function(Y){K.releaseProgram(Y)}),T.isShaderMaterial&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Y,j,H,me){F===null&&(F=Ne);const we=H.isMesh&&H.matrixWorld.determinant()<0,Ue=Eh(T,F,Y,j,H);te.setMaterial(j,we);let Re=Y.index,Xe=1;if(j.wireframe===!0){if(Re=w.getWireframeAttribute(Y),Re===void 0)return;Xe=2}const je=Y.drawRange,Ve=Y.attributes.position;let ot=je.start*Xe,vt=(je.start+je.count)*Xe;me!==null&&(ot=Math.max(ot,me.start*Xe),vt=Math.min(vt,(me.start+me.count)*Xe)),Re!==null?(ot=Math.max(ot,0),vt=Math.min(vt,Re.count)):Ve!=null&&(ot=Math.max(ot,0),vt=Math.min(vt,Ve.count));const Pt=vt-ot;if(Pt<0||Pt===1/0)return;ye.setup(H,j,Ue,Y,Re);let St,Mt=Se;if(Re!==null&&(St=C.get(Re),Mt=Ge,Mt.setIndex(St)),H.isMesh)j.wireframe===!0?(te.setLineWidth(j.wireframeLinewidth*mt()),Mt.setMode(D.LINES)):Mt.setMode(D.TRIANGLES);else if(H.isLine){let We=j.linewidth;We===void 0&&(We=1),te.setLineWidth(We*mt()),H.isLineSegments?Mt.setMode(D.LINES):H.isLineLoop?Mt.setMode(D.LINE_LOOP):Mt.setMode(D.LINE_STRIP)}else H.isPoints?Mt.setMode(D.POINTS):H.isSprite&&Mt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const We=H._multiDrawStarts,At=H._multiDrawCounts,ht=H._multiDrawCount,on=Re?C.get(Re).bytesPerElement:1,Oi=ce.get(j).currentProgram.getUniforms();for(let ln=0;ln<ht;ln++)Oi.setValue(D,"_gl_DrawID",ln),Mt.render(We[ln]/on,At[ln])}else if(H.isInstancedMesh)Mt.renderInstances(ot,Pt,H.count);else if(Y.isInstancedBufferGeometry){const We=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,We);Mt.renderInstances(ot,Pt,At)}else Mt.render(ot,Pt)};function rt(T,F,Y){T.transparent===!0&&T.side===Ut&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,mi(T,F,Y),T.side=ui,T.needsUpdate=!0,mi(T,F,Y),T.side=Ut):mi(T,F,Y)}this.compile=function(T,F,Y=null){Y===null&&(Y=T),p=Ie.get(Y),p.init(F),y.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==Y&&T.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const j=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const me=H.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){const Ue=me[we];rt(Ue,Y,H),j.add(Ue)}else rt(me,Y,H),j.add(me)}),p=y.pop(),j},this.compileAsync=function(T,F,Y=null){const j=this.compile(T,F,Y);return new Promise(H=>{function me(){if(j.forEach(function(we){ce.get(we).currentProgram.isReady()&&j.delete(we)}),j.size===0){H(T);return}setTimeout(me,10)}se.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let it=null;function Gt(T){it&&it(T)}function tn(){Kt.stop()}function pi(){Kt.start()}const Kt=new ah;Kt.setAnimationLoop(Gt),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(T){it=T,pe.setAnimationLoop(T),T===null?Kt.stop():Kt.start()},pe.addEventListener("sessionstart",tn),pe.addEventListener("sessionend",pi),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(F),F=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,P),p=Ie.get(T,y.length),p.init(F),y.push(p),re.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ae.setFromProjectionMatrix(re,zn,F.reversedDepth),Z=this.localClippingEnabled,Pe=he.init(this.clippingPlanes,Z),v=Q.get(T,x.length),v.init(),x.push(v),pe.enabled===!0&&pe.isPresenting===!0){const me=_.xr.getDepthSensingMesh();me!==null&&Nt(me,F,-1/0,_.sortObjects)}Nt(T,F,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(ae,fe),nt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,nt&&Ce.addToRenderList(v,T),this.info.render.frame++,Pe===!0&&he.beginShadows();const Y=p.state.shadowsArray;Le.render(Y,T,F),Pe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=v.opaque,H=v.transmissive;if(p.setupLights(),F.isArrayCamera){const me=F.cameras;if(H.length>0)for(let we=0,Ue=me.length;we<Ue;we++){const Re=me[we];Dt(j,H,T,Re)}nt&&Ce.render(T);for(let we=0,Ue=me.length;we<Ue;we++){const Re=me[we];_t(v,T,Re,Re.viewport)}}else H.length>0&&Dt(j,H,T,F),nt&&Ce.render(T),_t(v,T,F);P!==null&&R===0&&(ve.updateMultisampleRenderTarget(P),ve.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(_,T,F),ye.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Pe===!0&&he.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?v=x[x.length-1]:v=null};function Nt(T,F,Y,j){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ae.intersectsSprite(T)){j&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(re);const we=V.update(T),Ue=T.material;Ue.visible&&v.push(T,we,Ue,Y,Oe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ae.intersectsObject(T))){const we=V.update(T),Ue=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Oe.copy(we.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(re)),Array.isArray(Ue)){const Re=we.groups;for(let Xe=0,je=Re.length;Xe<je;Xe++){const Ve=Re[Xe],ot=Ue[Ve.materialIndex];ot&&ot.visible&&v.push(T,we,ot,Y,Oe.z,Ve)}}else Ue.visible&&v.push(T,we,Ue,Y,Oe.z,null)}}const me=T.children;for(let we=0,Ue=me.length;we<Ue;we++)Nt(me[we],F,Y,j)}function _t(T,F,Y,j){const H=T.opaque,me=T.transmissive,we=T.transparent;p.setupLightsView(Y),Pe===!0&&he.setGlobalState(_.clippingPlanes,Y),j&&te.viewport(A.copy(j)),H.length>0&&Tt(H,F,Y),me.length>0&&Tt(me,F,Y),we.length>0&&Tt(we,F,Y),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Dt(T,F,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ki(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?oa:Fn,minFilter:Pi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const me=p.state.transmissionRenderTarget[j.id],we=j.viewport||A;me.setSize(we.z*_.transmissionResolutionScale,we.w*_.transmissionResolutionScale);const Ue=_.getRenderTarget(),Re=_.getActiveCubeFace(),Xe=_.getActiveMipmapLevel();_.setRenderTarget(me),_.getClearColor(G),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),nt&&Ce.render(Y);const je=_.toneMapping;_.toneMapping=hi;const Ve=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Pe===!0&&he.setGlobalState(_.clippingPlanes,j),Tt(T,Y,j),ve.updateMultisampleRenderTarget(me),ve.updateRenderTargetMipmap(me),se.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let vt=0,Pt=F.length;vt<Pt;vt++){const St=F[vt],Mt=St.object,We=St.geometry,At=St.material,ht=St.group;if(At.side===Ut&&Mt.layers.test(j.layers)){const on=At.side;At.side=en,At.needsUpdate=!0,En(Mt,Y,j,We,At,ht),At.side=on,At.needsUpdate=!0,ot=!0}}ot===!0&&(ve.updateMultisampleRenderTarget(me),ve.updateRenderTargetMipmap(me))}_.setRenderTarget(Ue,Re,Xe),_.setClearColor(G,N),Ve!==void 0&&(j.viewport=Ve),_.toneMapping=je}function Tt(T,F,Y){const j=F.isScene===!0?F.overrideMaterial:null;for(let H=0,me=T.length;H<me;H++){const we=T[H],Ue=we.object,Re=we.geometry,Xe=we.group;let je=we.material;je.allowOverride===!0&&j!==null&&(je=j),Ue.layers.test(Y.layers)&&En(Ue,F,Y,Re,je,Xe)}}function En(T,F,Y,j,H,me){T.onBeforeRender(_,F,Y,j,H,me),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(_,F,Y,j,T,me),H.transparent===!0&&H.side===Ut&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,_.renderBufferDirect(Y,F,j,H,T,me),H.side=ui,H.needsUpdate=!0,_.renderBufferDirect(Y,F,j,H,T,me),H.side=Ut):_.renderBufferDirect(Y,F,j,H,T,me),T.onAfterRender(_,F,Y,j,H,me)}function mi(T,F,Y){F.isScene!==!0&&(F=Ne);const j=ce.get(T),H=p.state.lights,me=p.state.shadowsArray,we=H.state.version,Ue=K.getParameters(T,H.state,me,F,Y),Re=K.getProgramCacheKey(Ue);let Xe=j.programs;j.environment=T.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(T.isMeshStandardMaterial?qe:Ke).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",q),Xe=new Map,j.programs=Xe);let je=Xe.get(Re);if(je!==void 0){if(j.currentProgram===je&&j.lightsStateVersion===we)return Ul(T,Ue),je}else Ue.uniforms=K.getUniforms(T),T.onBeforeCompile(Ue,_),je=K.acquireProgram(Ue,Re),Xe.set(Re,je),j.uniforms=Ue.uniforms;const Ve=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=he.uniform),Ul(T,Ue),j.needsLights=Ah(T),j.lightsStateVersion=we,j.needsLights&&(Ve.ambientLightColor.value=H.state.ambient,Ve.lightProbe.value=H.state.probe,Ve.directionalLights.value=H.state.directional,Ve.directionalLightShadows.value=H.state.directionalShadow,Ve.spotLights.value=H.state.spot,Ve.spotLightShadows.value=H.state.spotShadow,Ve.rectAreaLights.value=H.state.rectArea,Ve.ltc_1.value=H.state.rectAreaLTC1,Ve.ltc_2.value=H.state.rectAreaLTC2,Ve.pointLights.value=H.state.point,Ve.pointLightShadows.value=H.state.pointShadow,Ve.hemisphereLights.value=H.state.hemi,Ve.directionalShadowMap.value=H.state.directionalShadowMap,Ve.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ve.spotShadowMap.value=H.state.spotShadowMap,Ve.spotLightMatrix.value=H.state.spotLightMatrix,Ve.spotLightMap.value=H.state.spotLightMap,Ve.pointShadowMap.value=H.state.pointShadowMap,Ve.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=je,j.uniformsList=null,je}function Nl(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Ya.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Ul(T,F){const Y=ce.get(T);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Eh(T,F,Y,j,H){F.isScene!==!0&&(F=Ne),ve.resetTextureUnits();const me=F.fog,we=j.isMeshStandardMaterial?F.environment:null,Ue=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:gs,Re=(j.isMeshStandardMaterial?qe:Ke).get(j.envMap||we),Xe=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,je=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,vt=!!Y.morphAttributes.color;let Pt=hi;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Pt=_.toneMapping);const St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Mt=St!==void 0?St.length:0,We=ce.get(j),At=p.state.lights;if(Pe===!0&&(Z===!0||T!==S)){const Zt=T===S&&j.id===b;he.setState(j,T,Zt)}let ht=!1;j.version===We.__version?(We.needsLights&&We.lightsStateVersion!==At.state.version||We.outputColorSpace!==Ue||H.isBatchedMesh&&We.batching===!1||!H.isBatchedMesh&&We.batching===!0||H.isBatchedMesh&&We.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&We.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&We.instancing===!1||!H.isInstancedMesh&&We.instancing===!0||H.isSkinnedMesh&&We.skinning===!1||!H.isSkinnedMesh&&We.skinning===!0||H.isInstancedMesh&&We.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&We.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&We.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&We.instancingMorph===!1&&H.morphTexture!==null||We.envMap!==Re||j.fog===!0&&We.fog!==me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==he.numPlanes||We.numIntersection!==he.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==je||We.morphTargets!==Ve||We.morphNormals!==ot||We.morphColors!==vt||We.toneMapping!==Pt||We.morphTargetsCount!==Mt)&&(ht=!0):(ht=!0,We.__version=j.version);let on=We.currentProgram;ht===!0&&(on=mi(j,F,H));let Oi=!1,ln=!1,Ts=!1;const Ct=on.getUniforms(),mn=We.uniforms;if(te.useProgram(on.program)&&(Oi=!0,ln=!0,Ts=!0),j.id!==b&&(b=j.id,ln=!0),Oi||S!==T){te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ct.setValue(D,"projectionMatrix",T.projectionMatrix),Ct.setValue(D,"viewMatrix",T.matrixWorldInverse);const nn=Ct.map.cameraPosition;nn!==void 0&&nn.setValue(D,Ee.setFromMatrixPosition(T.matrixWorld)),ne.logarithmicDepthBuffer&&Ct.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ct.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,ln=!0,Ts=!0)}if(H.isSkinnedMesh){Ct.setOptional(D,H,"bindMatrix"),Ct.setOptional(D,H,"bindMatrixInverse");const Zt=H.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Ct.setValue(D,"boneTexture",Zt.boneTexture,ve))}H.isBatchedMesh&&(Ct.setOptional(D,H,"batchingTexture"),Ct.setValue(D,"batchingTexture",H._matricesTexture,ve),Ct.setOptional(D,H,"batchingIdTexture"),Ct.setValue(D,"batchingIdTexture",H._indirectTexture,ve),Ct.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Ct.setValue(D,"batchingColorTexture",H._colorsTexture,ve));const gn=Y.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ue.update(H,Y,on),(ln||We.receiveShadow!==H.receiveShadow)&&(We.receiveShadow=H.receiveShadow,Ct.setValue(D,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(mn.envMap.value=Re,mn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(mn.envMapIntensity.value=F.environmentIntensity),ln&&(Ct.setValue(D,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&Th(mn,Ts),me&&j.fog===!0&&oe.refreshFogUniforms(mn,me),oe.refreshMaterialUniforms(mn,j,W,$,p.state.transmissionRenderTarget[T.id]),Ya.upload(D,Nl(We),mn,ve)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ya.upload(D,Nl(We),mn,ve),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ct.setValue(D,"center",H.center),Ct.setValue(D,"modelViewMatrix",H.modelViewMatrix),Ct.setValue(D,"normalMatrix",H.normalMatrix),Ct.setValue(D,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Zt=j.uniformsGroups;for(let nn=0,mr=Zt.length;nn<mr;nn++){const gi=Zt[nn];Ze.update(gi,on),Ze.bind(gi,on)}}return on}function Th(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ah(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,F,Y){const j=ce.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ce.get(T.texture).__webglTexture=F,ce.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const Y=ce.get(T);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0};const Ch=D.createFramebuffer();this.setRenderTarget=function(T,F=0,Y=0){P=T,E=F,R=Y;let j=!0,H=null,me=!1,we=!1;if(T){const Re=ce.get(T);if(Re.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(Re.__webglFramebuffer===void 0)ve.setupRenderTarget(T);else if(Re.__hasExternalTextures)ve.rebindTextures(T,ce.get(T.texture).__webglTexture,ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ve=T.depthTexture;if(Re.__boundDepthTexture!==Ve){if(Ve!==null&&ce.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(T)}}const Xe=T.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(we=!0);const je=ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[F])?H=je[F][Y]:H=je[F],me=!0):T.samples>0&&ve.useMultisampledRTT(T)===!1?H=ce.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?H=je[Y]:H=je,A.copy(T.viewport),L.copy(T.scissor),z=T.scissorTest}else A.copy(J).multiplyScalar(W).floor(),L.copy(ie).multiplyScalar(W).floor(),z=Me;if(Y!==0&&(H=Ch),te.bindFramebuffer(D.FRAMEBUFFER,H)&&j&&te.drawBuffers(T,H),te.viewport(A),te.scissor(L),te.setScissorTest(z),me){const Re=ce.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Re.__webglTexture,Y)}else if(we){const Re=F;for(let Xe=0;Xe<T.textures.length;Xe++){const je=ce.get(T.textures[Xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Xe,je.__webglTexture,Y,Re)}}else if(T!==null&&Y!==0){const Re=ce.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(T,F,Y,j,H,me,we,Ue=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re){te.bindFramebuffer(D.FRAMEBUFFER,Re);try{const Xe=T.textures[Ue],je=Xe.format,Ve=Xe.type;if(!ne.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-j&&Y>=0&&Y<=T.height-H&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ue),D.readPixels(F,Y,j,H,Te.convert(je),Te.convert(Ve),me))}finally{const Xe=P!==null?ce.get(P).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(T,F,Y,j,H,me,we,Ue=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re)if(F>=0&&F<=T.width-j&&Y>=0&&Y<=T.height-H){te.bindFramebuffer(D.FRAMEBUFFER,Re);const Xe=T.textures[Ue],je=Xe.format,Ve=Xe.type;if(!ne.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.bufferData(D.PIXEL_PACK_BUFFER,me.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ue),D.readPixels(F,Y,j,H,Te.convert(je),Te.convert(Ve),0);const vt=P!==null?ce.get(P).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,vt);const Pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Du(D,Pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,me),D.deleteBuffer(ot),D.deleteSync(Pt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Y=0){const j=Math.pow(2,-Y),H=Math.floor(T.image.width*j),me=Math.floor(T.image.height*j),we=F!==null?F.x:0,Ue=F!==null?F.y:0;ve.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,we,Ue,H,me),te.unbindTexture()};const Rh=D.createFramebuffer(),Ph=D.createFramebuffer();this.copyTextureToTexture=function(T,F,Y=null,j=null,H=0,me=null){me===null&&(H!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=H,H=0):me=0);let we,Ue,Re,Xe,je,Ve,ot,vt,Pt;const St=T.isCompressedTexture?T.mipmaps[me]:T.image;if(Y!==null)we=Y.max.x-Y.min.x,Ue=Y.max.y-Y.min.y,Re=Y.isBox3?Y.max.z-Y.min.z:1,Xe=Y.min.x,je=Y.min.y,Ve=Y.isBox3?Y.min.z:0;else{const gn=Math.pow(2,-H);we=Math.floor(St.width*gn),Ue=Math.floor(St.height*gn),T.isDataArrayTexture?Re=St.depth:T.isData3DTexture?Re=Math.floor(St.depth*gn):Re=1,Xe=0,je=0,Ve=0}j!==null?(ot=j.x,vt=j.y,Pt=j.z):(ot=0,vt=0,Pt=0);const Mt=Te.convert(F.format),We=Te.convert(F.type);let At;F.isData3DTexture?(ve.setTexture3D(F,0),At=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ve.setTexture2DArray(F,0),At=D.TEXTURE_2D_ARRAY):(ve.setTexture2D(F,0),At=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const ht=D.getParameter(D.UNPACK_ROW_LENGTH),on=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Oi=D.getParameter(D.UNPACK_SKIP_PIXELS),ln=D.getParameter(D.UNPACK_SKIP_ROWS),Ts=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,St.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xe),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ve);const Ct=T.isDataArrayTexture||T.isData3DTexture,mn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const gn=ce.get(T),Zt=ce.get(F),nn=ce.get(gn.__renderTarget),mr=ce.get(Zt.__renderTarget);te.bindFramebuffer(D.READ_FRAMEBUFFER,nn.__webglFramebuffer),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,mr.__webglFramebuffer);for(let gi=0;gi<Re;gi++)Ct&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ce.get(T).__webglTexture,H,Ve+gi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ce.get(F).__webglTexture,me,Pt+gi)),D.blitFramebuffer(Xe,je,we,Ue,ot,vt,we,Ue,D.DEPTH_BUFFER_BIT,D.NEAREST);te.bindFramebuffer(D.READ_FRAMEBUFFER,null),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||ce.has(T)){const gn=ce.get(T),Zt=ce.get(F);te.bindFramebuffer(D.READ_FRAMEBUFFER,Rh),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ph);for(let nn=0;nn<Re;nn++)Ct?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gn.__webglTexture,H,Ve+nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gn.__webglTexture,H),mn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zt.__webglTexture,me,Pt+nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zt.__webglTexture,me),H!==0?D.blitFramebuffer(Xe,je,we,Ue,ot,vt,we,Ue,D.COLOR_BUFFER_BIT,D.NEAREST):mn?D.copyTexSubImage3D(At,me,ot,vt,Pt+nn,Xe,je,we,Ue):D.copyTexSubImage2D(At,me,ot,vt,Xe,je,we,Ue);te.bindFramebuffer(D.READ_FRAMEBUFFER,null),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else mn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(At,me,ot,vt,Pt,we,Ue,Re,Mt,We,St.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(At,me,ot,vt,Pt,we,Ue,Re,Mt,St.data):D.texSubImage3D(At,me,ot,vt,Pt,we,Ue,Re,Mt,We,St):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,me,ot,vt,we,Ue,Mt,We,St.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,me,ot,vt,St.width,St.height,Mt,St.data):D.texSubImage2D(D.TEXTURE_2D,me,ot,vt,we,Ue,Mt,We,St);D.pixelStorei(D.UNPACK_ROW_LENGTH,ht),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,on),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Oi),D.pixelStorei(D.UNPACK_SKIP_ROWS,ln),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ts),me===0&&F.generateMipmaps&&D.generateMipmap(At),te.unbindTexture()},this.initRenderTarget=function(T){ce.get(T).__webglFramebuffer===void 0&&ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ve.setTextureCube(T,0):T.isData3DTexture?ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ve.setTexture2DArray(T,0):ve.setTexture2D(T,0),te.unbindTexture()},this.resetState=function(){E=0,R=0,P=null,te.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}class ia extends U{constructor(){const e=ia.SkyShader,t=new ni({name:e.name,uniforms:Hd.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:en,depthWrite:!1});super(new Fe(1,1,1),t),this.isSky=!0}}ia.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},up:{value:new I(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function us(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new bt;let c=0;for(let d=0;d<s.length;++d){const u=s[d];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(u.morphAttributes[h])}if(e){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,d),c+=h}}if(t){let d=0;const u=[];for(let f=0;f<s.length;++f){const h=s[f].index;for(let m=0;m<h.count;++m)u.push(h.getX(m)+d);d+=s[f].attributes.position.count}l.setIndex(u)}for(const d in a){const u=Qc(a[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<u;++f){const h=[];for(let g=0;g<r[d].length;++g)h.push(r[d][g][f]);const m=Qc(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(m)}}return l}function Qc(s){let e,t,n,i=-1,a=0;for(let c=0;c<s.length;++c){const d=s[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=d.gpuType),i!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*t}const r=new e(a),o=new $t(r,t,n);let l=0;for(let c=0;c<s.length;++c){const d=s[c];if(d.isInterleavedBufferAttribute){const u=l/t;for(let f=0,h=d.count;f<h;f++)for(let m=0;m<t;m++){const g=d.getComponent(f,m);o.setComponent(f+u,m,g)}}else r.set(d.array,l);l+=d.count*t}return i!==void 0&&(o.gpuType=i),o}const De=120,ct=-4,ut=4,Uv=720,dt=.09,sn=5.2,Be=(s,e,t)=>Math.max(e,Math.min(t,s)),Yn=(s,e,t)=>s+(e-s)*t,tt=s=>s[Math.floor(Math.random()*s.length)];function dh(s,e,t){let n=(e-s+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),s+n*t}const Sn=s=>"$"+Math.round(s).toLocaleString("en-US"),ja=s=>{const e=Math.floor((s%24+24)%24),t=Math.floor((s-Math.floor(s))*60),n=e>=12?"PM":"AM";let i=e%12;return i===0&&(i=12),`${i}:${String(t).padStart(2,"0")} ${n}`};function Et(s){return Math.abs(s)===4?14:s===0?11:9.5}function ed(s,e){return s===-2&&e===-2?"station":s===1&&e===-2?"hospital":s===-3&&e===-2?"school":s===-2&&e===0?"park":s===2&&e===0?"mall":s===2&&e===-1?"gas":s===2&&e===1?"fastfood":s===3&&e===0?"hotel":s===2&&e===-3?"apartments":s===-1&&e===1?"construction":s===-3&&e===1?"firestation":s===3&&e===-1?"market":s===3&&e===1?"autoshop":s>=-2&&s<=1&&e>=-2&&e<=1?"downtown":e===2&&s>=-2&&s<=3?"riverpark":e===2?"industrial":e===3?s===-4?"woodland":"industrial":s>=2?e<=-2?"suburban":"commercial":e<=-3?"residential":s<=-3?e<=-1?"residential":"industrial":e>=1?"industrial":"commercial"}const zv={station:"Police Headquarters",hospital:"Memorial Medical Center",school:"Sam Houston High School",park:"Discovery Green Park",mall:"Lone Star Mall",gas:"Lone Star Fuel",fastfood:"Burger Row",hotel:"Hotel Houstonian",apartments:"Bayou Oaks Apartments",construction:"Downtown Construction",firestation:"Fire Station 14",market:"Lone Star Market",autoshop:"Gulf Coast Auto",downtown:"Downtown Houston",residential:"Residential District",suburban:"Suburban Heights",commercial:"Commerce District",industrial:"Ship Channel Industrial",riverpark:"Buffalo Bayou Park",woodland:"Piney Woods",rural:"Harris County Rural"},ei=[{name:"Recruit",minXp:0,salary:980,insignia:"1"},{name:"Probationary Officer",minXp:250,salary:1180,insignia:"2"},{name:"Police Officer",minXp:650,salary:1420,insignia:"3"},{name:"Senior Officer",minXp:1300,salary:1680,insignia:"4"},{name:"Corporal",minXp:2200,salary:1920,insignia:"5"},{name:"Sergeant",minXp:3500,salary:2240,insignia:"6"},{name:"Lieutenant",minXp:5200,salary:2620,insignia:"7"},{name:"Captain",minXp:7400,salary:3050,insignia:"8"},{name:"Division Commander",minXp:10200,salary:3580,insignia:"9"},{name:"Chief of Police",minXp:14e3,salary:4200,insignia:"10"}],sa=[{id:"patrol",name:"Patrol Division",icon:"shield",req:0,desc:"Respond to calls for service across all districts. The backbone of the department.",vehicle:"patrol_sedan",bonus:"Patrol XP +5%"},{id:"traffic",name:"Traffic Division",icon:"cone",req:0,desc:"Enforce traffic laws, work collisions and keep the highways moving.",vehicle:"traffic",bonus:"Citation pay +15%"},{id:"community",name:"Community Policing",icon:"heart",req:0,desc:"Build trust in neighborhoods and resolve quality-of-life calls.",vehicle:"patrol_suv",bonus:"Conduct score +10%"},{id:"cid",name:"Criminal Investigations",icon:"search",req:2,desc:"Follow evidence, interview witnesses and close complex cases.",vehicle:"unmarked",bonus:"Investigation XP +15%"},{id:"k9",name:"K9 Division",icon:"paw",req:3,desc:"Work alongside a trained police dog on searches and patrol.",vehicle:"k9",bonus:"K9 search speed +25%"},{id:"highway",name:"Highway Patrol",icon:"road",req:3,desc:"Own the beltway and interchanges. High-speed enforcement.",vehicle:"highway",bonus:"Highway response XP +10%"},{id:"sro",name:"School Resource Officers",icon:"school",req:2,desc:"Mentor students and keep campuses safe.",vehicle:"patrol_suv",bonus:"Community calls +10% XP"},{id:"marine",name:"Marine Patrol",icon:"wave",req:4,desc:"Patrol the bayous and waterways of Harris County.",vehicle:"pickup",bonus:"River calls +15% XP"},{id:"aviation",name:"Aviation Support",icon:"heli",req:5,desc:"Observe from above and coordinate incidents from the air.",vehicle:"supervisor",bonus:"Air support XP +20%"},{id:"emergency",name:"Emergency Management",icon:"alert",req:5,desc:"Coordinate multi-agency response to major emergencies.",vehicle:"emergency",bonus:"Major call XP +15%"}],Vt={patrol_sedan:{id:"patrol_sedan",name:"Patrol Sedan",short:"Unit 2A-14",cls:"sedan",req:0,agency:"HCP",livery:"patrol",desc:"Marked rapid-response sedan. Balanced handling and a full emergency package.",paint:15922422,paint2:1057599,maxSpeed:50,accel:11.5,brake:26,grip:7.4,steer:2.15,mass:1720,length:4.9,width:1.95,height:1.46,wheelR:.34,fuelUse:1,emergency:!0,pushbar:!0,cage:!0,spotlight:!0,unit:"2A-14",seats:5},patrol_suv:{id:"patrol_suv",name:"Patrol SUV",short:"Unit 2A-22",cls:"suv",req:1,agency:"HCP",livery:"patrol",desc:"Utility police SUV with extra ground clearance and room for equipment.",paint:15922165,paint2:1057599,maxSpeed:45,accel:9.8,brake:24,grip:6.8,steer:1.95,mass:2180,length:4.95,width:2.02,height:1.8,wheelR:.4,fuelUse:1.15,emergency:!0,pushbar:!0,cage:!0,spotlight:!0,unit:"2A-22",seats:5},highway:{id:"highway",name:"Highway Interceptor",short:"Unit 4H-07",cls:"sedan",req:2,agency:"HCT",livery:"highway",desc:"Highway patrol cruiser tuned for pursuit and long beltway shifts.",paint:927560,paint2:15265525,maxSpeed:57,accel:12.6,brake:28,grip:7.8,steer:2.15,mass:1780,length:4.95,width:1.98,height:1.42,wheelR:.34,fuelUse:1.1,emergency:!0,pushbar:!0,cage:!0,spotlight:!0,unit:"4H-07",seats:5},unmarked:{id:"unmarked",name:"Unmarked Sedan",short:"Unit 6C-31",cls:"sedan",req:3,agency:"HCP",livery:"unmarked",desc:"Low-profile detective vehicle with concealed emergency lighting.",paint:3290941,paint2:1711393,maxSpeed:50,accel:11,brake:25,grip:7.2,steer:2.1,mass:1680,length:4.85,width:1.92,height:1.44,wheelR:.34,fuelUse:.95,emergency:!0,pushbar:!1,cage:!1,spotlight:!1,unit:"6C-31",seats:5},pickup:{id:"pickup",name:"Patrol Pickup",short:"Unit 2R-09",cls:"pickup",req:3,agency:"HCP",livery:"pickup",desc:"Rugged four-door pickup for rural sectors and equipment transport.",paint:15856370,paint2:1192015,maxSpeed:43,accel:9.2,brake:22,grip:6.2,steer:1.85,mass:2450,length:5.5,width:2.06,height:1.86,wheelR:.42,fuelUse:1.3,emergency:!0,pushbar:!0,spotlight:!0,unit:"2R-09",seats:5},traffic:{id:"traffic",name:"Traffic Enforcement",short:"Unit 3T-12",cls:"sedan",req:2,agency:"HCT",livery:"traffic",desc:"Traffic enforcement cruiser with high-visibility markings and radar.",paint:16119537,paint2:15119394,maxSpeed:52,accel:11.4,brake:26,grip:7.5,steer:2.15,mass:1740,length:4.9,width:1.95,height:1.45,wheelR:.34,fuelUse:1,emergency:!0,pushbar:!0,cage:!0,spotlight:!0,unit:"3T-12",seats:5},k9:{id:"k9",name:"K9 Patrol SUV",short:"Unit 7K-04",cls:"suv",req:4,agency:"HCP",livery:"k9",desc:"K9-equipped SUV with kennel insert and a rear weather hood for your partner.",paint:1518405,paint2:14266938,maxSpeed:46,accel:9.7,brake:24,grip:6.9,steer:1.95,mass:2240,length:5,width:2.02,height:1.84,wheelR:.4,fuelUse:1.15,emergency:!0,pushbar:!0,cage:!0,spotlight:!0,unit:"7K-04",seats:5},supervisor:{id:"supervisor",name:"Supervisor Unit",short:"Unit 1L-01",cls:"suv",req:5,agency:"HCP",livery:"supervisor",desc:"Sergeant / Lieutenant command vehicle with mobile data terminal.",paint:14278113,paint2:1321799,maxSpeed:46,accel:9.5,brake:24,grip:6.9,steer:1.95,mass:2250,length:4.95,width:2.02,height:1.82,wheelR:.4,fuelUse:1.15,emergency:!0,pushbar:!0,cage:!1,spotlight:!0,unit:"1L-01",seats:5},transport:{id:"transport",name:"Transport Van",short:"Unit 5V-18",cls:"van",req:5,agency:"HCP",livery:"transport",desc:"Secure prisoner transport van with rear holding compartment.",paint:15725043,paint2:993092,maxSpeed:38,accel:7.8,brake:21,grip:6,steer:1.75,mass:2850,length:5.65,width:2.06,height:2.18,wheelR:.38,fuelUse:1.35,emergency:!0,pushbar:!0,cage:!0,spotlight:!0,unit:"5V-18",seats:5},emergency:{id:"emergency",name:"Emergency Response",short:"Unit 1E-03",cls:"suv",req:6,agency:"HCP",livery:"emergency",desc:"Heavy emergency response SUV with command lighting and rescue gear.",paint:1448479,paint2:15250984,maxSpeed:47,accel:10,brake:25,grip:7,steer:1.95,mass:2400,length:5,width:2.05,height:1.92,wheelR:.43,fuelUse:1.25,emergency:!0,pushbar:!0,cage:!0,spotlight:!0,unit:"1E-03",seats:5},ambulance:{id:"ambulance",name:"EMS Ambulance",cls:"van",livery:"ems",paint:15921902,paint2:12787754,maxSpeed:38,accel:8,brake:21,grip:6,steer:1.7,mass:2900,length:5.7,width:2.1,height:2.35,wheelR:.4,emergency:!0,unit:"EMS-12",seats:4},fire:{id:"fire",name:"Fire Engine",cls:"fire",livery:"fire",paint:11869730,paint2:15329765,maxSpeed:34,accel:6.5,brake:20,grip:5.8,steer:1.5,mass:8200,length:7.6,width:2.4,height:2.9,wheelR:.46,emergency:!0,unit:"E-14",seats:4}},Rl=["patrol_sedan","patrol_suv","traffic","highway","unmarked","pickup","k9","supervisor","transport","emergency"],Ov={sedan:{label:"Sedan",handling:"Balanced"},suv:{label:"SUV",handling:"Stable · heavy"},pickup:{label:"Pickup",handling:"Rugged"},van:{label:"Van",handling:"Slow · heavy"}},nl=[{id:"patrol_short",name:"Standard Patrol — Short Sleeve",req:0,shirt:1582652,pants:1186344,accent:14267450,sleeve:"short",desc:"Navy short-sleeve duty shirt with HCP patch."},{id:"patrol_long",name:"Standard Patrol — Long Sleeve",req:0,shirt:1516602,pants:1186344,accent:14267450,sleeve:"long",desc:"Navy long-sleeve duty shirt for evening shifts."},{id:"traffic",name:"Traffic Officer",req:1,shirt:14267450,pants:1253944,accent:15198700,sleeve:"long",vest:!0,desc:"High-visibility traffic yellow with reflective markings."},{id:"winter",name:"Winter Duty Uniform",req:2,shirt:1054759,pants:922655,accent:14267450,sleeve:"long",coat:!0,desc:"Insulated duty jacket with fleece collar."},{id:"rain",name:"Rain Jacket",req:1,shirt:2051390,pants:1055268,accent:14478418,sleeve:"long",rain:!0,desc:"Waterproof high-visibility rain shell."},{id:"detective",name:"Detective Clothing",req:2,shirt:2895928,pants:2435118,accent:10134445,sleeve:"long",plain:!0,tie:!0,desc:"Business suit with badge and shoulder holster."},{id:"supervisor",name:"Supervisor Uniform",req:4,shirt:15659250,pants:1186344,accent:14267450,sleeve:"long",whiteShirt:!0,desc:"White command shirt with gold rank insignia."},{id:"tactical",name:"Tactical Protective Clothing",req:3,shirt:1712674,pants:1317402,accent:9280325,sleeve:"long",vest:!0,tactical:!0,desc:"Protective vest and utility uniform for high-risk calls."},{id:"sro",name:"School Resource Officer",req:2,shirt:1848915,pants:1711911,accent:14726716,sleeve:"short",desc:"Comfortable campus duty uniform with school liaison patch."},{id:"marine",name:"Marine Patrol",req:4,shirt:1854310,pants:1781050,accent:15001576,sleeve:"short",desc:"Quick-dry marine patrol uniform."}],Fv=[{id:"radio",name:"Patrol Radio",cat:"Duty Belt",icon:"radio",auth:"All sworn personnel",cond:96,desc:"Encrypted county radio. Monitor and transmit on multiple channels."},{id:"bodycam",name:"Body-Worn Camera",cat:"Duty Belt",icon:"camera",auth:"All sworn personnel",cond:100,desc:"Records contacts and incidents for later review in the case file."},{id:"flashlight",name:"Patrol Flashlight",cat:"Duty Belt",icon:"flash",auth:"All sworn personnel",cond:92,desc:"High-output handheld light. Toggle in the field with [K]."},{id:"baton",name:"Traffic Baton",cat:"Duty Belt",icon:"baton",auth:"Traffic certified",cond:98,desc:"Illuminated traffic control wand for intersections and scenes."},{id:"vest",name:"Protective Vest",cat:"Apparel",icon:"vest",auth:"All sworn personnel",cond:89,desc:"Ballistic-resistant duty vest worn under the uniform shirt."},{id:"belt",name:"Duty Belt",cat:"Apparel",icon:"belt",auth:"All sworn personnel",cond:94,desc:"Load-bearing belt with pouches for radio, cuffs, light and medical gear."},{id:"cuffs",name:"Handcuffs",cat:"Duty Belt",icon:"cuffs",auth:"All sworn personnel",cond:100,desc:"Standard restraint device. Used during compliant arrests."},{id:"firstaid",name:"First-Aid Kit",cat:"Duty Belt",icon:"medkit",auth:"All sworn personnel",cond:100,desc:"Trauma dressing and basic life support supplies. Restocked at HQ."},{id:"cones",name:"Portable Traffic Cones",cat:"Vehicle",icon:"cone",auth:"All sworn personnel",cond:100,qty:4,desc:"Deployable road safety cones for collisions and construction zones."},{id:"pistol",name:"HCP-9 Service Pistol",cat:"Duty Firearms",icon:"pistol",auth:"Range qualification required",cond:97,fictional:!0,desc:"Fictional 9mm service pistol category. Authorized for duty and range training only."},{id:"longgun",name:"HCP-5 Patrol Long Gun",cat:"Duty Firearms",icon:"rifle",auth:"Senior officer + range qualification",cond:95,fictional:!0,desc:"Fictional patrol long-gun category. Stored securely in vehicle rack; used at the training range."}],aa=[{id:"first_shift",name:"Sworn In",desc:"Complete your first shift.",icon:"badge"},{id:"first_call",name:"First Responder",desc:"Resolve your first call for service.",icon:"radio"},{id:"five_calls",name:"Beat Cop",desc:"Resolve 5 calls for service.",icon:"shield"},{id:"first_stop",name:"Lights & Siren",desc:"Complete a traffic stop.",icon:"lightbar"},{id:"first_citation",name:"Paper Trail",desc:"Issue a traffic citation.",icon:"doc"},{id:"first_arrest",name:"Cuffs On",desc:"Book a suspect at intake.",icon:"cuffs"},{id:"evidence",name:"Chain of Custody",desc:"Collect 5 pieces of evidence.",icon:"evidence"},{id:"case_closed",name:"Case Closed",desc:"Close an investigation case file.",icon:"folder"},{id:"k9",name:"K9 Handler",desc:"Adopt a K9 partner.",icon:"paw"},{id:"range",name:"Range Qualified",desc:"Pass a range qualification course.",icon:"target"},{id:"promotion",name:"Brass",desc:"Earn a promotion.",icon:"star"},{id:"twenty_calls",name:"Harris County Legend",desc:"Resolve 20 calls for service.",icon:"trophy"}],Bv={quality:"high",master:.8,sfx:.8,radio:.75,music:.35,sensitivity:1,invertY:!1,touch:"auto",leftHanded:!1,hudScale:1,showRoute:!0,cameraShake:!0,tutorial:!0,timeMode:"dynamic"};let hh=8;function Hv(s){hh=Math.min(8,s)}function zt(s,{srgb:e=!0,repeat:t=!0}={}){const n=new hr(s);return n.colorSpace=e?Wt:Jn,t&&(n.wrapS=n.wrapT=Qa),n.anisotropy=hh,n.needsUpdate=!0,n}function jt(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e;const i=n.getContext("2d");return t(i,s,e),n}function Es(s){let e=s%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647)/2147483647}function Pl(s,e,t,n,i=5,a=.42,r=-Math.PI/2){s.beginPath();for(let o=0;o<i*2;o++){const l=o%2===0?n:n*a,c=r+o*Math.PI/i,d=e+Math.cos(c)*l,u=t+Math.sin(c)*l;o===0?s.moveTo(d,u):s.lineTo(d,u)}s.closePath()}const rr={glass_blue:{mode:"curtain",base:"#152f45",glass:"#3e6f95",mullion:"#0c1b28",frame:"#233b50",seed:11,lit:.34,metal:.72,rough:.22},glass_teal:{mode:"curtain",base:"#103639",glass:"#3a7c7c",mullion:"#0a2022",frame:"#1c4045",seed:23,lit:.3,metal:.65,rough:.25},glass_dark:{mode:"curtain",base:"#131c2b",glass:"#29436d",mullion:"#090e17",frame:"#1c2738",seed:37,lit:.3,metal:.8,rough:.18},glass_gold:{mode:"curtain",base:"#4a3b28",glass:"#8c7550",mullion:"#2b2218",frame:"#6b583a",seed:51,lit:.36,metal:.75,rough:.2},office_tan:{mode:"punched",base:"#b3a188",glass:"#25394b",frame:"#82735e",seed:5,lit:.38,metal:.15,rough:.7,brick:!0},office_gray:{mode:"punched",base:"#8d949b",glass:"#1e3245",frame:"#646b72",seed:8,lit:.34,metal:.2,rough:.65},brick_red:{mode:"punched",base:"#7d3c31",glass:"#1d2f3c",frame:"#d8d0c2",seed:14,lit:.4,metal:.05,rough:.85,brick:!0,brickLine:"#5d2b23"},brick_brown:{mode:"punched",base:"#6c4a36",glass:"#1d2d38",frame:"#c9c0b2",seed:19,lit:.4,metal:.05,rough:.85,brick:!0,brickLine:"#4f3527"},concrete:{mode:"punched",base:"#aeb0ad",glass:"#243746",frame:"#8a8c8a",seed:29,lit:.36,metal:.08,rough:.8},hotel_cream:{mode:"punched",base:"#d3c5aa",glass:"#233949",frame:"#a1937a",seed:31,lit:.48,metal:.1,rough:.72},hospital_white:{mode:"strip",base:"#e3e6e8",glass:"#2c4a5d",frame:"#b8c0c5",seed:43,lit:.5,metal:.18,rough:.55},school_brick:{mode:"punched",base:"#9a5b45",glass:"#243b49",frame:"#d7cdbc",seed:47,lit:.32,metal:.05,rough:.85,brick:!0,brickLine:"#754333"},warehouse_blue:{mode:"metal",base:"#3f5c72",glass:"#1b2f40",frame:"#2e4557",seed:53,lit:.22,metal:.5,rough:.48},warehouse_tan:{mode:"metal",base:"#a59074",glass:"#1d2e3c",frame:"#7c6b54",seed:59,lit:.22,metal:.45,rough:.5},siding_gray:{mode:"house",base:"#aab0b4",glass:"#213442",frame:"#e7e7e2",seed:61,lit:.5,metal:.02,rough:.88},siding_cream:{mode:"house",base:"#d8c9a8",glass:"#22343f",frame:"#f4efe2",seed:67,lit:.5,metal:.02,rough:.88},siding_blue:{mode:"house",base:"#7c99ad",glass:"#1f3442",frame:"#eef0ef",seed:71,lit:.5,metal:.02,rough:.88},mall:{mode:"strip",base:"#c9c1b4",glass:"#274351",frame:"#9c9384",seed:73,lit:.55,metal:.15,rough:.6},store:{mode:"strip",base:"#b0a795",glass:"#233f50",frame:"#847b6c",seed:79,lit:.6,metal:.1,rough:.68},fire_brick:{mode:"punched",base:"#833c34",glass:"#20313d",frame:"#d9d2c5",seed:83,lit:.4,metal:.05,rough:.85,brick:!0,brickLine:"#612a24"}};function Vv(s){const e=rr[s],t=256,n=4,i=4,a=t/n,r=t/i,o=Es(e.seed*977+13),l=[];for(let h=0;h<n*i;h++)l.push(o()<e.lit);const c=()=>(o()<.72?["#ffd98a","#ffe6ad","#ffc76b"]:["#d7ecff","#b9dcff","#f4f1de"])[Math.floor(o()*3)],d=jt(t,t,h=>{h.fillStyle=e.base,h.fillRect(0,0,t,t);for(let m=0;m<1800;m++)h.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${.025+o()*.035})`,h.fillRect(o()*t,o()*t,1+o()*3,1+o()*2);if(e.brick){h.strokeStyle=e.brickLine||"rgba(0,0,0,.25)",h.lineWidth=1;for(let m=0;m<t;m+=6){h.beginPath(),h.moveTo(0,m),h.lineTo(t,m),h.stroke();for(let g=m/6%2*8;g<t;g+=16)h.beginPath(),h.moveTo(g,m),h.lineTo(g,m+6),h.stroke()}}if(e.mode==="metal")for(let m=0;m<t;m+=8)h.fillStyle=`rgba(255,255,255,${m%16===0?.07:.02})`,h.fillRect(m,0,2,t),h.fillStyle="rgba(0,0,0,.12)",h.fillRect(m+4,0,1,t);if(e.mode==="house"){h.strokeStyle="rgba(0,0,0,.13)",h.lineWidth=1;for(let m=4;m<t;m+=8)h.beginPath(),h.moveTo(0,m),h.lineTo(t,m),h.stroke()}if(e.mode==="curtain"){for(let m=0;m<i;m++)for(let g=0;g<n;g++){const v=g*a,p=m*r,x=h.createLinearGradient(v,p,v+a,p+r);x.addColorStop(0,e.glass),x.addColorStop(.45,xn(e.glass,24)),x.addColorStop(.55,xn(e.glass,-12)),x.addColorStop(1,xn(e.glass,10)),h.fillStyle=x,h.fillRect(v+3,p+3,a-6,r-6),o()<.28&&(h.fillStyle="rgba(230,220,200,.25)",h.fillRect(v+4,p+4,a-8,r*(.2+o()*.5))),h.fillStyle="rgba(255,255,255,.07)",h.beginPath(),h.moveTo(v+6,p+r-6),h.lineTo(v+a*.5,p+4),h.lineTo(v+a*.72,p+4),h.lineTo(v+a*.28,p+r-6),h.fill(),h.fillStyle=e.mullion,h.fillRect(v,p,a,4),h.fillRect(v,p,4,r)}h.fillStyle=e.mullion,h.fillRect(t-3,0,3,t),h.fillRect(0,t-3,t,3);for(let m=0;m<i;m++)h.fillStyle="rgba(0,0,0,.28)",h.fillRect(0,m*r+r-13,t,10),h.fillStyle=e.frame,h.fillRect(0,m*r+r-13,t,2)}else if(e.mode==="strip")for(let m=0;m<i;m++){const g=m*r+r*.28,v=r*.46,p=h.createLinearGradient(0,g,0,g+v);p.addColorStop(0,xn(e.glass,20)),p.addColorStop(1,xn(e.glass,-10)),h.fillStyle=p,h.fillRect(0,g,t,v),h.fillStyle=e.frame;for(let x=0;x<=n*2;x++)h.fillRect(x*a/2-2,g,4,v);h.fillRect(0,g-3,t,4),h.fillRect(0,g+v-1,t,4),m===i-1&&(h.fillStyle="rgba(0,0,0,.18)",h.fillRect(0,g+v+8,t,4))}else if(e.mode==="metal")for(let m=0;m<i;m++){const g=m*r;if(h.fillStyle="rgba(0,0,0,.16)",h.fillRect(0,g,t,3),m>=1)for(let v=0;v<n;v++){const p=v*a+15;h.fillStyle=xn(e.glass,m%2?4:-6),h.fillRect(p,g+15,a-30,22),h.strokeStyle=e.frame,h.lineWidth=3,h.strokeRect(p,g+15,a-30,22),h.fillStyle="rgba(255,255,255,.08)",h.fillRect(p+3,g+18,a-36,4)}}else if(e.mode==="house")for(let m=0;m<i;m++)for(let g=0;g<n;g++){const v=g*a,p=m*r,x=v+a*.26,y=p+r*.24,_=a*.48,M=r*.52;h.fillStyle=e.frame,h.fillRect(x-5,y-5,_+10,M+10);const E=h.createLinearGradient(x,y,x+_,y+M);E.addColorStop(0,xn(e.glass,30)),E.addColorStop(.5,e.glass),E.addColorStop(1,xn(e.glass,12)),h.fillStyle=E,h.fillRect(x,y,_,M),h.fillStyle=e.frame,h.fillRect(x+_/2-2,y,4,M),h.fillRect(x,y+M/2-2,_,4),h.fillStyle=xn(e.base,-28),h.fillRect(x-15,y-3,9,M+6),h.fillRect(x+_+6,y-3,9,M+6),h.fillStyle="rgba(255,255,255,.35)",h.fillRect(x-8,y+M+6,_+16,4)}else if(e.mode==="punched")for(let m=0;m<i;m++)for(let g=0;g<n;g++){const v=g*a,p=m*r,x=v+a*.2,y=p+r*.2,_=a*.6,M=r*.56;h.fillStyle=e.frame,h.fillRect(x-4,y-4,_+8,M+8);const E=h.createLinearGradient(x,y,x+_,y+M);E.addColorStop(0,xn(e.glass,34)),E.addColorStop(.45,e.glass),E.addColorStop(.55,xn(e.glass,-8)),E.addColorStop(1,xn(e.glass,16)),h.fillStyle=E,h.fillRect(x,y,_,M),o()<.3&&(h.fillStyle="rgba(225,215,195,.25)",h.fillRect(x+2,y+2,_-4,M*(.15+o()*.45))),h.fillStyle=e.frame,h.fillRect(x+_/2-1.5,y,3,M),h.fillRect(x,y+M*.45,_,3),h.fillStyle="rgba(255,255,255,.25)",h.fillRect(x-6,y+M+4,_+12,4),h.fillStyle="rgba(0,0,0,.22)",h.fillRect(x-4,y+M+8,_+8,4),m===i-1&&(h.fillStyle="rgba(0,0,0,.18)",h.fillRect(0,p+r-8,t,3))}}),u=jt(t,t,h=>{h.fillStyle="#000",h.fillRect(0,0,t,t);for(let m=0;m<i;m++)for(let g=0;g<n;g++){if(!l[m*n+g])continue;const v=g*a,p=m*r,x=c();if(e.mode==="curtain")h.fillStyle=x,h.globalAlpha=.55+o()*.4,h.fillRect(v+5,p+5,a-10,r-17),h.globalAlpha=1,h.fillStyle="#000",h.fillRect(v,p,4,r),h.fillRect(v+a/2|0,p,3,r);else if(e.mode==="strip")h.fillStyle=x,h.globalAlpha=.7,h.fillRect(g*a+4,p+r*.3,a-8,r*.42),h.globalAlpha=1,h.fillStyle="#000",h.fillRect(g*a+a/2,p+r*.3,4,r*.42);else if(e.mode==="metal")m>=1&&(h.fillStyle=x,h.globalAlpha=.75,h.fillRect(v+16,p+16,a-32,20),h.globalAlpha=1);else if(e.mode==="house"){const y=v+a*.26,_=p+r*.24,M=a*.48,E=r*.52;o()<(m===i-1?.85:.55)&&(h.fillStyle=x,h.globalAlpha=.9,h.fillRect(y,_,M,E),h.globalAlpha=1,h.fillStyle="#000",h.fillRect(y+M/2-2,_,4,E),h.fillRect(y,_+E/2-2,M,4))}else h.fillStyle=x,h.globalAlpha=.86,h.fillRect(v+a*.22,p+r*.22,a*.56,r*.5),h.globalAlpha=1,h.fillStyle="#000",h.fillRect(v+a*.5-1.5,p+r*.22,3,r*.5),h.fillRect(v+a*.22,p+r*.45,a*.56,3)}}),f=jt(t,t,h=>{if(h.fillStyle=e.brick?"#d8d8d8":"#b8b8b8",h.fillRect(0,0,t,t),h.fillStyle=e.mode==="metal"?"#9c9c9c":"#303030",e.mode==="curtain"||e.mode==="strip"){h.fillRect(0,0,t,t),h.fillStyle="#2a2a2a",h.fillRect(0,0,t,t),h.fillStyle="#d0d0d0";for(let m=0;m<i;m++)e.mode==="curtain"?h.fillRect(0,m*r+r-13,t,10):(h.fillRect(0,m*r,t,r*.22),h.fillRect(0,m*r+r*.78,t,r*.22));h.fillStyle="#d8d8d8";for(let m=0;m<=n*2;m++)h.fillRect(m*a/2-2,0,4,t);for(let m=0;m<i;m++)h.fillRect(0,m*r+r-14,t,3)}else if(e.mode==="house")h.fillStyle="#c4c4c4",h.fillRect(0,0,t,t);else if(e.mode!=="metal")for(let m=0;m<i;m++)for(let g=0;g<n;g++)e.mode==="strip"?h.fillRect(g*a,m*r+r*.28,a,r*.46):h.fillRect(g*a+a*.2,m*r+r*.2,a*.6,r*.56)});return{map:zt(d),emissiveMap:zt(u),roughnessMap:zt(f,{srgb:!1}),emissiveIntensity:0}}function xn(s,e){const t=parseInt(s.slice(1),16),n=Math.max(0,Math.min(255,(t>>16)+e)),i=Math.max(0,Math.min(255,(t>>8&255)+e)),a=Math.max(0,Math.min(255,(t&255)+e));return`rgb(${n},${i},${a})`}function Gv(){const s={};for(const e of Object.keys(rr))s[e]=Vv(e);return s}function uh(s,e,t,n=2){const i=new Float32Array(s*e);for(let a=0;a<e;a++)for(let r=0;r<s;r++)i[a*s+r]=t(r,a);return jt(s,e,a=>{const r=a.createImageData(s,e);for(let o=0;o<e;o++)for(let l=0;l<s;l++){const c=i[o*s+(l-1+s)%s],d=i[o*s+(l+1)%s],u=i[(o-1+e)%e*s+l],f=i[(o+1)%e*s+l],h=(c-d)*n,m=(u-f)*n,g=1,v=Math.hypot(h,m,g),p=(o*s+l)*4;r.data[p]=(h/v*.5+.5)*255,r.data[p+1]=(m/v*.5+.5)*255,r.data[p+2]=(g/v*.5+.5)*255,r.data[p+3]=255}a.putImageData(r,0,0)})}function Wv(){const e=Es(919),t=jt(256,256,r=>{r.fillStyle="#3b3e42",r.fillRect(0,0,256,256);for(let o=0;o<14e3;o++){const l=40+e()*70;r.fillStyle=`rgba(${l},${l},${l+4},${.15+e()*.35})`,r.fillRect(e()*256,e()*256,1+e()*2,1+e()*2)}r.strokeStyle="rgba(15,15,18,.45)",r.lineWidth=1;for(let o=0;o<7;o++){let l=e()*256,c=e()*256;r.beginPath(),r.moveTo(l,c);for(let d=0;d<8;d++)l+=(e()-.5)*26,c+=e()*18,r.lineTo(l,c);r.stroke()}r.fillStyle="rgba(20,22,25,.25)",r.fillRect(30,150,70,46),r.fillStyle="rgba(130,130,135,.06)",r.fillRect(120,30,52,70)}),i=jt(64,64,r=>{const o=r.createImageData(64,64);for(let l=0;l<4096;l++){const c=110+e()*80;o.data[l*4]=c,o.data[l*4+1]=c,o.data[l*4+2]=c,o.data[l*4+3]=255}r.putImageData(o,0,0)}).getContext("2d").getImageData(0,0,64,64).data,a=uh(64,64,(r,o)=>i[(o*64+r)*4]/255,2.4);return{map:zt(t),normalMap:zt(a,{srgb:!1}),roughnessMap:zt(jt(64,64,r=>{r.fillStyle="#b0b0b0",r.fillRect(0,0,64,64);for(let o=0;o<400;o++)r.fillStyle=e()<.5?"#888":"#d0d0d0",r.fillRect(e()*64,e()*64,2,2)}),{srgb:!1})}}function $v(){const e=Es(303),t=jt(256,256,n=>{n.fillStyle="#a9a69d",n.fillRect(0,0,256,256);for(let i=0;i<6e3;i++){const a=130+e()*70;n.fillStyle=`rgba(${a},${a-2},${a-8},${.06+e()*.12})`,n.fillRect(e()*256,e()*256,2+e()*4,2+e()*3)}n.strokeStyle="rgba(60,58,52,.45)",n.lineWidth=3,n.beginPath(),n.moveTo(0,0),n.lineTo(256,0),n.moveTo(0,0),n.lineTo(0,256),n.stroke(),n.strokeStyle="rgba(60,58,52,.2)",n.lineWidth=2,n.beginPath(),n.moveTo(128,0),n.lineTo(128,256),n.moveTo(0,128),n.lineTo(256,128),n.stroke();for(let i=0;i<5;i++){n.strokeStyle="rgba(50,48,44,.2)",n.beginPath();let a=e()*256,r=e()*256;n.moveTo(a,r);for(let o=0;o<5;o++)a+=(e()-.5)*30,r+=(e()-.5)*30,n.lineTo(a,r);n.stroke()}});return{map:zt(t)}}function Xv(){const e=Es(555),t=jt(256,256,n=>{n.fillStyle="#405d2d",n.fillRect(0,0,256,256);for(let i=0;i<12e3;i++){const a=["#4f6f34","#385226","#5f7d3b","#6b7b3a","#334b25","#77804a"];n.fillStyle=a[Math.floor(e()*a.length)],n.globalAlpha=.25+e()*.4;const r=e()*256,o=e()*256;n.fillRect(r,o,1.5,2+e()*5)}n.globalAlpha=1});return zt(t)}function qv(){const s=jt(128,128,e=>{e.fillStyle="#3b3734",e.fillRect(0,0,128,128);const t=Es(121);for(let n=0;n<128;n+=12){e.fillStyle="rgba(0,0,0,.35)",e.fillRect(0,n+10,128,2);for(let i=-(n/12%2)*10;i<128;i+=22)e.fillStyle=`rgba(${50+t()*45},${46+t()*35},${42+t()*30},.6)`,e.fillRect(i+1,n+1,19,9),e.fillStyle="rgba(0,0,0,.22)",e.fillRect(i,n,1,12)}});return zt(s)}function Yv(){return zt(uh(128,128,(n,i)=>.5+.22*Math.sin(n/128*Math.PI*4+Math.sin(i/128*Math.PI*2)*2)+.16*Math.sin(i/128*Math.PI*6+n/128*Math.PI*2)+.1*Math.sin((n+i)/128*Math.PI*10),2.2),{srgb:!1})}function Ka(s="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){const t=jt(128,128,n=>{const i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,s),i.addColorStop(.22,"rgba(255,255,255,.65)"),i.addColorStop(.5,"rgba(255,255,255,.2)"),i.addColorStop(1,e),n.fillStyle=i,n.fillRect(0,0,128,128)});return zt(t,{repeat:!1})}function Jr(s=1){const t=Es(s*131+7),n=jt(256,128,i=>{i.clearRect(0,0,256,128);for(let a=0;a<26;a++){const r=35+t()*186,o=42+t()*46,l=18+t()*34,c=i.createRadialGradient(r,o,2,r,o,l);c.addColorStop(0,"rgba(255,255,255,.34)"),c.addColorStop(.55,"rgba(255,255,255,.15)"),c.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=c,i.beginPath(),i.arc(r,o,l,0,Math.PI*2),i.fill()}});return zt(n,{repeat:!1})}function jv(s,e=""){return zt(jt(512,128,t=>{t.clearRect(0,0,512,128);const n=(i,a,r,o)=>{t.fillStyle=o,Pl(t,i,a,r,5,.42),t.fill(),t.strokeStyle="#0e2138",t.lineWidth=2,t.stroke()};if(s==="patrol"||s==="highway"||s==="supervisor"||s==="pickup"||s==="emergency"||s==="transport"){const i=s==="highway"?"#e9eef4":s==="pickup"?"#0f2c4c":s==="emergency"?"#e9b628":s==="supervisor"?"#16365c":"#102b4d",a=s==="emergency"?"#e9b628":"#d9b23a";t.fillStyle=i,t.fillRect(0,86,512,14),t.fillStyle=s==="traffic"?"#102b4d":i,t.fillRect(0,104,512,8),n(64,48,40,a),t.fillStyle=a,t.beginPath(),t.arc(64,48,27,0,Math.PI*2),t.fillStyle="#0f2741",t.beginPath(),t.arc(64,48,24,0,Math.PI*2),t.fill(),t.fillStyle=a,t.font="900 24px Arial Black, Impact, sans-serif",t.textAlign="center",t.fillText("HCP",64,56),t.textAlign="left",t.fillStyle=s==="highway"?"#eef3f8":"#102b4d",s==="highway"&&(t.fillStyle="#f3f6fa"),t.font='800 35px "Arial Narrow", Impact, sans-serif',t.fillText("HARRIS COUNTY",122,42),t.font='700 29px "Arial Narrow", Impact, sans-serif',t.fillText(s==="highway"?"HIGHWAY PATROL":s==="transport"?"TRANSPORT UNIT":s==="supervisor"?"SUPERVISOR":s==="emergency"?"EMERGENCY RESPONSE":"POLICE DEPARTMENT",122,72),t.font="700 17px Arial, sans-serif",t.fillStyle=i,t.fillText(e?`UNIT ${e}  ·  911`:"911",122,112)}else if(s==="traffic"){t.fillStyle="#102b4d",t.fillRect(0,0,512,128),t.fillStyle="#e6b422",t.fillRect(0,0,512,12),t.fillRect(0,116,512,12);for(let i=-128;i<512;i+=46)t.save(),t.translate(i,128),t.rotate(-Math.PI/5),t.fillStyle="rgba(230,180,34,.5)",t.fillRect(0,0,22,220),t.restore();t.fillStyle="#102b4d",t.fillRect(38,26,436,76),t.fillStyle="#f4f5f0",t.font='900 40px "Arial Narrow", Impact, sans-serif',t.textAlign="center",t.fillText("TRAFFIC ENFORCEMENT",256,82)}else s==="k9"?(t.fillStyle="#d9b23a",t.fillRect(0,88,512,14),t.fillRect(0,106,512,6),n(58,48,36,"#e7c454"),t.fillStyle="#f2f4f6",t.font='900 46px "Arial Narrow", Impact, sans-serif',t.fillText("K9 UNIT",108,52),t.font="700 24px Arial, sans-serif",t.fillStyle="#e7c454",t.fillText(`HARRIS COUNTY POLICE  ·  ${e||"7K-04"}`,110,82)):s==="unmarked"?(t.fillStyle="#c7ccd1",t.font="700 16px Arial, sans-serif",t.fillText("HCP FLEET SERVICES",20,100)):s==="ems"?(t.fillStyle="#c3202a",t.fillRect(0,0,512,128),t.fillStyle="#fff",t.fillRect(40,26,76,76),t.fillStyle="#c3202a",t.fillRect(66,38,24,52),t.fillRect(52,52,52,24),t.fillStyle="#fff",t.font='900 46px "Arial Narrow", Impact, sans-serif',t.fillText("MEMORIAL EMS",138,65),t.font="700 22px Arial",t.fillText("PARAMEDIC UNIT  ·  911",140,96)):s==="fire"?(t.fillStyle="#f3f0e8",t.font='900 44px "Arial Narrow", Impact, sans-serif',t.fillText("HOUSTON FIRE",30,62),t.font="700 22px Arial",t.fillText("STATION 14  ·  ENGINE CO.",32,94)):(t.fillStyle="#d9b23a",t.fillRect(0,92,512,10),t.fillStyle="#122c48",t.font='900 40px "Arial Narrow", Impact, sans-serif',t.fillText(e||"HCP",30,66))}),{repeat:!1})}const il={hq:{bg:"#0c1f36",fg:"#f2f4f7",accent:"#d8b13c",line1:"HARRIS COUNTY",line2:"POLICE HEADQUARTERS",star:!0},hospital:{bg:"#eef1f3",fg:"#1a526f",accent:"#c3202a",line1:"MEMORIAL MEDICAL",line2:"EMERGENCY",cross:!0},mall:{bg:"#1c2430",fg:"#f7f3e8",accent:"#e0b342",line1:"LONE STAR MALL",line2:"SHOPPING · DINING · ENTERTAINMENT"},gas:{bg:"#b3222a",fg:"#fff7e8",accent:"#f2c14e",line1:"LONE STAR FUEL",line2:"REGULAR 2.79  ·  PLUS 3.19  ·  DIESEL 3.49"},burger:{bg:"#b3261e",fg:"#fff3d6",accent:"#f4bd3f",line1:"BURGER BARN",line2:"DRIVE THRU OPEN LATE"},market:{bg:"#1c5a48",fg:"#f5f2e8",accent:"#f0c24b",line1:"LONE STAR MARKET",line2:"FRESH · LOCAL · OPEN 24 HRS"},auto:{bg:"#1d2b3a",fg:"#f2f4f6",accent:"#e2a92d",line1:"GULF COAST AUTO",line2:"SALES · SERVICE · TIRES"},fire:{bg:"#a51e24",fg:"#f5efe4",accent:"#f5efe4",line1:"FIRE STATION 14",line2:"HOUSTON FIRE DEPARTMENT"},school:{bg:"#22374e",fg:"#f0e8d5",accent:"#d6a83a",line1:"SAM HOUSTON HIGH SCHOOL",line2:"HOME OF THE LONGHORNS"},hotel:{bg:"#28221b",fg:"#ead9b8",accent:"#c9a45b",line1:"HOTEL HOUSTONIAN",line2:"LUXURY · ROOFTOP · DOWNTOWN"},apartments:{bg:"#3b3127",fg:"#f0e6d6",accent:"#caa66a",line1:"BAYOU OAKS",line2:"APARTMENT HOMES · NOW LEASING"},construction:{bg:"#e4a11c",fg:"#171717",accent:"#171717",line1:"CONSTRUCTION ZONE",line2:"HARRIS COUNTY PUBLIC WORKS"},bank:{bg:"#14243a",fg:"#f2f1ea",accent:"#d8b13c",line1:"LONE STAR NATIONAL BANK",line2:"EST. 1892 · MEMBER FDIC"},coffee:{bg:"#3b2a20",fg:"#f4e7d4",accent:"#d7a45a",line1:"BAYOU COFFEE CO.",line2:"ROASTED IN HOUSTON"},pharmacy:{bg:"#f3f1eb",fg:"#1d5672",accent:"#c3202a",line1:"COMMUNITY PHARMACY",line2:"PRESCRIPTIONS · WELLNESS"},elementary:{bg:"#2e4a67",fg:"#f5edd9",accent:"#e1b143",line1:"OAK FOREST ELEMENTARY",line2:"EST. 1954"}};function Kv(s){const e=il[s];return e?zt(jt(512,160,t=>{t.fillStyle=e.bg,t.fillRect(0,0,512,160),t.strokeStyle=e.accent,t.lineWidth=8,t.strokeRect(9,9,494,142);let n=256;e.star&&(t.fillStyle=e.accent,Pl(t,62,80,38,5,.42),t.fill(),t.fillStyle=e.bg,t.beginPath(),t.arc(62,80,26,0,Math.PI*2),t.fill(),t.fillStyle=e.accent,t.font="900 24px Arial Black, sans-serif",t.textAlign="center",t.fillText("HCP",62,89),n=288),e.cross&&(t.fillStyle=e.accent,t.fillRect(40,46,68,68),t.fillStyle="#fff",t.fillRect(63,58,22,44),t.fillRect(52,69,44,22),t.fillStyle=e.fg,t.beginPath(),t.arc(74,80,0,0,0),n=288),e.cross&&(t.beginPath(),t.arc(74,80,0,0,0)),t.textAlign="center",t.fillStyle=e.fg,t.font='900 48px "Arial Narrow", Impact, sans-serif',t.fillText(e.line1,n,76),t.fillStyle=e.accent,t.font="700 22px Arial, sans-serif",t.fillText(e.line2,n,112)}),{repeat:!1}):null}function Zv(){return zt(jt(256,256,s=>{s.clearRect(0,0,256,256),s.fillStyle="#33373b",s.beginPath(),s.arc(128,128,122,0,Math.PI*2),s.fill(),s.strokeStyle="#f1f1e8",s.lineWidth=10,s.beginPath(),s.arc(128,128,106,0,Math.PI*2),s.stroke(),s.strokeStyle="#e3b83a",s.lineWidth=6,s.beginPath(),s.arc(128,128,96,0,Math.PI*2),s.stroke(),s.fillStyle="#f1f1e8",s.font="900 132px Arial Black, Impact, sans-serif",s.textAlign="center",s.fillText("H",128,172)}),{repeat:!1})}function td(s="texas"){return zt(jt(192,116,e=>{if(s==="texas")e.fillStyle="#f4f4f0",e.fillRect(0,0,192,58),e.fillStyle="#b22234",e.fillRect(0,58,192,58),e.fillStyle="#1b2f5e",e.fillRect(0,0,78,116),e.fillStyle="#fff",Pl(e,39,58,24,5,.42),e.fill();else{for(let t=0;t<13;t++)e.fillStyle=t%2?"#f4f4f0":"#b22234",e.fillRect(0,t*116/13,192,117/13);e.fillStyle="#1b2f5e",e.fillRect(0,0,78,62),e.fillStyle="#fff";for(let t=0;t<5;t++)for(let n=0;n<6;n++)e.beginPath(),e.arc(8+n*12+t%2*6,8+t*11,2.2,0,Math.PI*2),e.fill()}}),{repeat:!1})}const Os=new I;function yn(s,e,t,n,i,a){const r=2*Math.PI*i/4,o=Math.max(a-2*i,0),l=Math.PI/4;Os.copy(e),Os[n]=0,Os.normalize();const c=.5*r/(r+o),d=1-Os.angleTo(s)/l;return Math.sign(Os[t])===1?d*c:o/(r+o)+c+c*(1-d)}class ke extends Fe{constructor(e=1,t=1,n=1,i=2,a=.1){const r=i*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:a},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new I,c=new I,d=new I(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,m=u.length/6,g=new I,v=.5/r;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[p+0]=d.x*Math.sign(l.x)+c.x*a,u[p+1]=d.y*Math.sign(l.y)+c.y*a,u[p+2]=d.z*Math.sign(l.z)+c.z*a,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),h[x+0]=yn(g,c,"z","y",a,n),h[x+1]=1-yn(g,c,"y","z",a,t);break;case 1:g.set(-1,0,0),h[x+0]=1-yn(g,c,"z","y",a,n),h[x+1]=1-yn(g,c,"y","z",a,t);break;case 2:g.set(0,1,0),h[x+0]=1-yn(g,c,"x","z",a,e),h[x+1]=yn(g,c,"z","x",a,n);break;case 3:g.set(0,-1,0),h[x+0]=1-yn(g,c,"x","z",a,e),h[x+1]=1-yn(g,c,"z","x",a,n);break;case 4:g.set(0,0,1),h[x+0]=1-yn(g,c,"x","y",a,e),h[x+1]=1-yn(g,c,"y","x",a,t);break;case 5:g.set(0,0,-1),h[x+0]=yn(g,c,"x","y",a,e),h[x+1]=1-yn(g,c,"y","x",a,t);break}}static fromJSON(e){return new ke(e.width,e.height,e.depth,e.segments,e.radius)}}let Jv=null;const nd=()=>Jv||=Ka(),Qr=new Map;function Qv(s){const e=`${s.livery}|${s.unit||""}`;return Qr.has(e)||Qr.set(e,jv(s.livery,s.unit||"")),Qr.get(e)}const eo=new Map;function Mn(s,e){return eo.has(s)||eo.set(s,e()),eo.get(s)}const id=s=>Mn("paint"+s,()=>new Li({color:s,metalness:.62,roughness:.26,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.15})),_n={trim:()=>Mn("trim",()=>new He({color:1053206,roughness:.55,metalness:.25})),rubber:()=>Mn("rubber",()=>new He({color:1118740,roughness:.92,metalness:0})),rim:()=>Mn("rim",()=>new He({color:12107204,roughness:.28,metalness:.9})),chrome:()=>Mn("chrome",()=>new He({color:14146786,roughness:.16,metalness:1})),glass:()=>Mn("glass",()=>new Li({color:1189174,metalness:.45,roughness:.06,transparent:!0,opacity:.86,envMapIntensity:1.8,clearcoat:1,side:Ut,depthWrite:!1})),interior:()=>Mn("interior",()=>new He({color:1382429,roughness:.9,metalness:.05})),seat:()=>Mn("seat",()=>new He({color:2303789,roughness:.85,metalness:.02})),plate:()=>Mn("plate",()=>new He({color:15198434,roughness:.6,metalness:.2})),screen:()=>Mn("screen",()=>new He({color:795699,emissive:3054550,emissiveIntensity:.9,roughness:.25})),cage:()=>Mn("cage",()=>new He({color:1777702,roughness:.45,metalness:.65}))};function e1(s,e,t,n){const i=-e/2,a=e/2;let r;return s==="sedan"?r={cbf:1.02,cbr:-1.58,rf:.36,rr:-1.02,beltBack:t+.02}:s==="suv"?r={cbf:1.18,cbr:-e/2+.08,rf:.66,rr:-e/2+.27,beltBack:t+.05}:s==="van"?r={cbf:1.34,cbr:-e/2+.05,rf:.98,rr:-e/2+.11,beltBack:t+.06}:s==="pickup"?r={cbf:1.16,cbr:-.62,rf:.62,rr:-.44,beltBack:t-.04}:s==="fire"?r={cbf:1.75,cbr:-e/2+.05,rf:1.35,rr:-e/2+.05,beltBack:t+.04}:r={cbf:1.18,cbr:-e/2+.08,rf:.66,rr:-e/2+.27,beltBack:t+.05},r.rearZ=i,r.frontZ=a,r}function t1(s,e,t,n){const i=e+.02,a=t-.035,r=n/2-.075,o=n/2-.17,l=s.cbf,c=s.cbr,d=s.rf,u=s.rr,f=[[r,i,c],[-r,i,c],[-r,i,l],[r,i,l],[o,a,u],[-o,a,u],[-o,a,d],[o,a,d]],h=[[2,1,5,6],[0,3,7,4],[3,2,6,7],[1,0,4,5]],m=[],g=[];for(const p of h){const[x,y,_,M]=p;for(const E of[x,y,_,x,_,M])m.push(...f[E]),g.push(.1,.1)}const v=new bt;return v.setAttribute("position",new at(m,3)),v.setAttribute("uv",new at(g,2)),v.computeVertexNormals(),v}function Ht(s,e,t,n,i,a=n){const r=new I(...e),o=new I(...t),l=o.clone().sub(r),c=l.length(),d=new U(new Fe(n,c,a),i);return d.position.copy(r).add(o).multiplyScalar(.5),d.quaternion.setFromUnitVectors(new I(0,1,0),l.normalize()),d.castShadow=!0,s.add(d),d}function n1(s,e,t){const n=new $e,i=new U(new Ye(s,s,e,22,1),t.rubber);i.rotation.z=Math.PI/2,i.castShadow=!0,n.add(i);const a=new U(new Ye(s*.63,s*.63,e+.012,18,1),t.rim);a.rotation.z=Math.PI/2,n.add(a);const r=new U(new Ye(s*.22,s*.22,e+.03,12),t.trim);r.rotation.z=Math.PI/2,n.add(r);for(let l=0;l<5;l++){const c=new U(new Fe(e+.022,s*.115,s*1.14),t.rim);c.rotation.x=l*Math.PI/5,n.add(c)}const o=new U(new Ye(s*.5,s*.5,e+.02,18),t.trim);o.rotation.z=Math.PI/2,n.add(o);for(let l=0;l<5;l++){const c=new U(new Fe(e+.032,s*.1,s*1.05),t.rim);c.rotation.x=l*Math.PI/5,n.add(c)}return n}function i1(s){const e=s.index?s.toNonIndexed():s.clone();for(const t of["position","normal","uv"])if(!e.attributes[t]){const n=e.attributes.position.count,i=t==="uv"?2:3;e.setAttribute(t,new at(new Float32Array(n*i),i))}for(const t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e}function sd(s){s.updateMatrixWorld(!0);const e=new Map,t=new pt().copy(s.matrixWorld).invert(),n=new pt;s.traverse(a=>{if(!a.isMesh||Array.isArray(a.material))return;const r=i1(a.geometry);n.multiplyMatrices(t,a.matrixWorld),r.applyMatrix4(n),e.has(a.material)||e.set(a.material,[]),e.get(a.material).push(r)});const i=new $e;for(const[a,r]of e){const o=us(r,!1);if(!o){r.forEach(c=>c.dispose());continue}const l=new U(o,a);l.castShadow=!0,l.receiveShadow=!1,i.add(l),r.forEach(c=>c.dispose())}return i}function jn(s,e={}){const t=!!e.npc,n=s.length,i=s.width,a=s.height,r=s.cls||"sedan",o=s.wheelR||.34,l=e1(r,n,r==="sedan"?a*.63:r==="suv"?a*.59:r==="van"?a*.53:r==="pickup"?a*.59:a*.46),c=r==="sedan"?a*.63:r==="suv"?a*.59:r==="van"?a*.53:r==="pickup"?a*.59:a*.46,d=r==="sedan"?.27:r==="suv"?.33:r==="pickup"?.38:r==="van"?.31:.46,u=a-.04,f=.055,h=new $e;h.name=s.id||"vehicle";const m=new $e;h.add(m);const g=new $e;m.add(g);const v=new $e;m.add(v);const p=id(s.paint),x=id(s.paint2??1714754),y=_n.trim(),_=_n.rubber(),M=_n.rim(),E=_n.chrome(),R=_n.glass(),P=_n.interior(),b=_n.seat(),S=new Qd,A=l.rearZ,L=l.frontZ,z=r==="sedan"?[[A+.05,d],[A,d+.18],[A+.015,c-.1],[A+.15,c+.01],[l.cbr,c+.045],[l.cbf,c+.035],[L-.62,c-.08],[L-.1,c-.19],[L,d+.25],[L-.06,d+.02],[A+.1,d]]:r==="pickup"?[[A+.05,d],[A,d+.2],[A,c-.02],[l.cbr,c+.01],[l.cbf,c+.035],[L-.62,c-.09],[L-.1,c-.2],[L,d+.25],[L-.06,d+.02],[A+.1,d]]:[[A+.05,d],[A,d+.22],[A,c-.05],[A+.12,l.beltBack],[l.cbr,c+.05],[l.cbf,c+.035],[L-(r==="fire"?.7:.6),c-.11],[L-.1,c-.24],[L,d+.28],[L-.06,d+.02],[A+.1,d]];S.moveTo(z[0][0],z[0][1]);for(let B=1;B<z.length;B++)S.lineTo(z[B][0],z[B][1]);S.closePath();const G=new El(S,{depth:i,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:f,bevelThickness:f,curveSegments:6});G.translate(0,0,-i/2),G.rotateY(-Math.PI/2);const N=new U(G,p);N.castShadow=!0,g.add(N);const O=new U(t1(l,c,u,i),R);O.renderOrder=2,v.add(O);const $=i-.34+.06,W=Math.abs(l.rf-l.rr)+.16,ae=(l.rf+l.rr)/2,fe=s.livery==="highway"||s.livery==="traffic"?x:p,J=new U(new ke($,.075,W,2,.035),fe);J.position.set(0,u-.005,ae),J.castShadow=!0,g.add(J);const ie=i/2-.075,Me=i/2-.17,Ae=c+.02,Pe=u-.03;for(const B of[-1,1]){Ht(g,[B*ie,Ae,l.cbf],[B*Me,Pe,l.rf],.075,p,.085),Ht(g,[B*ie,Ae,l.cbr],[B*Me,Pe,l.rr],.085,p,.095);const ee=(l.rf+l.rr)/2+(l.rf-l.rr)*.08;Ht(g,[B*(ie-.004),Ae,ee],[B*(Me-.004),Pe,ee],.065,y,.075),Ht(g,[B*Me,Pe+.01,l.rr],[B*Me,Pe+.01,l.rf],.06,y,.055)}if(r==="suv"||r==="van")for(const B of[-1,1])Ht(g,[B*($/2-.1),u+.055,l.rr+.25],[B*($/2-.1),u+.055,l.rf-.15],.04,y);const Z=n*.31,re=-n*.305;for(const B of[-1,1])for(const ee of[Z,re]){const X=new U(new hn(o+.075,24),y);X.position.set(B*(i/2+f+.006),o+.02,ee),X.rotation.y=B*Math.PI/2,g.add(X);const q=new U(new Ms(o+.065,.032,6,22,Math.PI),p);q.position.set(B*(i/2+f+.025),o+.02,ee),q.rotation.y=B*Math.PI/2,g.add(q)}const Ee=[],Oe=[],Ne={rubber:_,rim:M,trim:y};if(t)for(const B of[-1,1])for(const ee of[Z,re]){const X=new U(new Ye(o,o,.25,14,1),_);X.rotation.z=Math.PI/2,X.position.set(B*(i/2+f-.09),o,ee),g.add(X);const q=new U(new Ye(o*.6,o*.6,.262,10,1),M);q.rotation.z=Math.PI/2,q.position.set(B*(i/2+f-.09),o,ee),g.add(q)}else for(const B of[-1,1])for(const[ee,X]of[[Z,!0],[re,!1]]){const q=n1(o,.25,Ne),_e=new $e;if(_e.position.set(B*(i/2+f-.09),o,ee),_e.add(q),X){const ze=new $e;ze.position.set(B*(i/2+f-.09),o,ee),ze.add(_e),_e.position.set(0,0,0),m.add(ze),Oe.push(ze)}else m.add(_e);Ee.push(q)}const nt=s.livery==="unmarked"?p:x;if(s.livery!=="unmarked"&&(r==="sedan"||r==="suv"||r==="pickup"||r==="van"||r==="fire")){const B=l.cbf+.12,ee=L-.18,X=c+.06,q=c-.205,_e=Math.hypot(ee-B,q-X),ze=new U(new ke(.62,.022,_e,2,.01),nt);if(ze.position.set(0,(X+q)/2+.075,(B+ee)/2),ze.rotation.x=Math.atan2(X-q,ee-B),g.add(ze),r==="sedan"){const rt=Math.abs(A+.16-l.cbr)*.72,it=new U(new ke(.62,.022,rt,2,.01),nt);it.position.set(0,c+.07,(A+.16+l.cbr)/2),g.add(it)}}if(r==="pickup"){const B=new U(new Fe(i-.32,.04,Math.abs(A-l.cbr)-.36),y);B.position.set(0,c+.015,(A+l.cbr)/2-.12),g.add(B)}if(r==="fire"){const B=new U(new ke(i-.2,.75,n*.68,2,.08),p);B.position.set(0,c+.46,-n*.12),B.castShadow=!0,g.add(B);const ee=new U(new ke(i-.14,.14,n*.68,2,.03),x);ee.position.set(0,c+.28,-n*.12),g.add(ee);for(const X of[-1,1])Ht(g,[X*(i/2-.45),a+.02,-n*.36],[X*(i/2-.45),a+.02,n*.05],.06,E);for(let X=0;X<7;X++)Ht(g,[-(i/2-.45),a+.03,-n*.36+X*n*.065],[i/2-.45,a+.03,-n*.36+X*n*.065],.04,E)}const mt=d+(c-d)*.52,D=new U(new ke(.74,.17,.07,2,.03),y);D.position.set(0,mt+.02,L+.03),g.add(D);for(let B=-2;B<=2;B++){const ee=new U(new Fe(.66,.015,.025),E);ee.position.set(0,mt+.02+B*.03,L+.072),g.add(ee)}const le=new U(new Ye(.075,.075,.035,16),E);le.rotation.x=Math.PI/2,le.position.set(0,mt+.02,L+.085),g.add(le);const se=new U(new ke(i*.94,.18,.2,2,.06),y);se.position.set(0,d+.06,L-.01),g.add(se);const ne=new U(new ke(i*.94,.18,.2,2,.06),y);ne.position.set(0,d+.06,A+.01),g.add(ne);for(const B of[-1,1]){const ee=new U(new Ye(.045,.05,.16,10),E);ee.rotation.x=Math.PI/2,ee.position.set(B*.5,d+.02,A-.05),g.add(ee);const X=new U(new ke(.2,.085,.12,2,.035),p);X.position.set(B*(i/2+.115),c+.13,l.cbf-.24),g.add(X);const q=new U(new Fe(.012,.055,.085),R);q.position.set(B*(i/2+.218),c+.13,l.cbf-.24),g.add(q)}const te=new U(new Fe(.36,.13,.025),_n.plate);te.position.set(0,d+.14,L+.095),g.add(te);const xe=new U(new Fe(.36,.13,.025),_n.plate);if(xe.position.set(0,d+.22,A-.095),g.add(xe),s.pushbar&&!t){const B=y;Ht(g,[-.46,d+.22,L+.24],[.46,d+.22,L+.24],.045,B),Ht(g,[-.46,d+.62,L+.24],[.46,d+.62,L+.24],.045,B),Ht(g,[-.38,d+.14,L+.24],[-.38,d+.72,L+.24],.04,B),Ht(g,[.38,d+.14,L+.24],[.38,d+.72,L+.24],.04,B);for(const ee of[-.38,.38])Ht(g,[ee,d+.38,L+.24],[ee,d+.38,L+.06],.035,B);for(const ee of[-.2,.2]){const X=new U(new Ye(.035,.035,.05,10),_);X.rotation.x=Math.PI/2,X.position.set(ee,d+.42,L+.29),g.add(X)}}if(s.spotlight&&!t){Ht(g,[i/2+.04,c+.15,l.cbf-.36],[i/2+.14,c+.32,l.cbf-.36],.035,y);const B=new U(new Ye(.075,.06,.19,12),y);B.rotation.x=Math.PI/2,B.position.set(i/2+.14,c+.38,l.cbf-.3),g.add(B);const ee=new U(new hn(.064,12),Mn("spotlens",()=>new He({color:15199730,roughness:.2,metalness:.6})));ee.position.set(i/2+.14,c+.38,l.cbf-.2),g.add(ee)}if(s.livery!=="unmarked"&&!t){const B=new U(new Ye(.009,.014,.72,6),y);B.position.set(-.42,u+.34,l.rr+.12),g.add(B)}const ce=(B,ee=.2)=>new He({color:1381653,emissive:B,emissiveIntensity:ee,roughness:.25,metalness:.2}),ve=ce(16773327,.25),Ke=ce(16720664,.65),qe=ce(16054015,.02),C=ce(16751391,.02),w=ce(16751391,.02),V=ce(16718372,.06),K=ce(2055167,.06),oe=ce(15922943,.25),Q=i/2-.35,Ie=c-(r==="sedan"?.2:r==="pickup"?.22:r==="van"?.24:.25),he=new $e;v.add(he);for(const B of[-1,1]){const ee=new U(new ke(.4,.11,.075,2,.035),[ve,E,E,E,E,E]);ee.material=ve,ee.position.set(B*Q,Ie,L+.025),ee.rotation.y=B*-.08,he.add(ee);const X=new U(new Fe(.32,.022,.04),ve);X.position.set(B*Q,Ie-.075,L+.045),he.add(X);const q=new U(new ke(.42,.105,.065,2,.03),Ke);q.position.set(B*(i/2-.31),c-.14,A-.02),he.add(q);const _e=new U(new Fe(.16,.055,.055),qe);_e.position.set(B*.2,c-.22,A-.035),he.add(_e);const ze=new U(new Fe(.11,.045,.05),B>0?C:w);ze.position.set(B*(i/2-.13),Ie-.04,L+.03),he.add(ze);const rt=new U(new Fe(.1,.05,.05),B>0?C:w);rt.position.set(B*(i/2-.12),c-.14,A-.025),he.add(rt)}let Le=null,Ce=null;if(s.emergency&&s.livery&&!["ems","fire"].includes(s.livery)){const B=ae+.04,ee=u+.02,X=s.livery==="unmarked",q=new $e;q.position.set(0,ee,B);const _e=new U(new ke(X?i*.56:i*.7,X?.045:.06,.3,2,.028),y);_e.position.y=X?.02:.03,q.add(_e);const ze=.14,rt=.24,it=X?.05:.085,Gt=X?.062:.085;new $e,new $e,new $e,[-.5,-.34,-.18,.18,.34,.5].forEach((Kt,Nt)=>{const _t=Nt<3,Dt=Nt===2||Nt===3?Nt===2?V:K:_t?V:K,Tt=new U(new ke(ze*i/1.95,it,rt,2,.02),Dt);Tt.position.set(Kt*i/1.95,Gt,0),q.add(Tt)});const pi=new U(new ke(.2,it*.9,rt,2,.02),oe);pi.position.set(0,Gt,0),q.add(pi);for(const Kt of[-1,1]){const Nt=new U(new Fe(.12,.035,.05),oe);Nt.position.set(Kt*(i/2-.32),Gt-.01,.15),q.add(Nt)}if(he.add(q),!t){Le={};for(const[Kt,Nt,_t]of[["red",16720435,-.34],["blue",3107839,.34],["white",15922943,0]]){const Dt=new hs({map:nd(),color:Nt,transparent:!0,opacity:0,blending:Zn,depthWrite:!1}),Tt=new Ws(Dt);Tt.position.set(_t*i/1.9,Gt+u+.16+(ae+.04-ae),B),Tt.scale.set(2.2,1.7,1),h.add(Tt),Le[Kt]=Tt}}}if(s.livery==="ems"||s.livery==="fire"){const B=r==="fire"?n*.26:l.cbf-.35,ee=new $e;ee.position.set(0,r==="fire"?a+.03:u+.02,B);for(const q of[-.3,.3]){const _e=new U(new ke(.24,.09,.18,2,.02),q<0?V:K);_e.position.set(q,.05,0),ee.add(_e)}const X=new U(new Fe(.9,.04,.22),y);X.position.y=.01,ee.add(X),he.add(ee)}if(s.livery&&!t){const B=new Qn({map:Qv(s),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!0});for(const ee of[-1,1]){const X=new U(new un(2.45,.6125),B);X.position.set(ee*(i/2+f+.03),(c+d)/2+.05,r==="pickup"?.38:.06),X.rotation.y=ee*Math.PI/2,g.add(X)}}const ue=[];if(!t){for(const B of[-1,1]){const ee=new hs({map:nd(),color:16769709,transparent:!0,opacity:0,blending:Zn,depthWrite:!1}),X=new Ws(ee);X.position.set(B*Q,Ie,L+.1),X.scale.set(1.5,1.1,1),h.add(X),ue.push(X)}Ce=new jf(16770227,0,60,.48,.55,1.35),Ce.position.set(0,c+.3,L-.2),Ce.target.position.set(0,.2,L+22),h.add(Ce),h.add(Ce.target)}let Se=null,Ge=null,Te=null,ye=null,Ze=null,k=null;if(!t){k=new $e,m.add(k);const B=new U(new ke(i-.3,.17,.34,2,.06),P);B.position.set(0,c+.005,l.cbf-.22),k.add(B);const ee=new U(new Fe(i-.42,.02,.2),E);ee.position.set(0,c+.095,l.cbf-.25),k.add(ee),Ze=new He({color:463903,emissive:2788804,emissiveIntensity:1.25,roughness:.2});const X=new U(new Fe(.3,.15,.025),Ze);X.position.set(0,c+.11,l.cbf-.24),X.rotation.x=-.35,k.add(X);for(const _t of[-1,1]){const Dt=new U(new ke(.44,.14,.5,2,.06),b);Dt.position.set(_t*.42,c-.1,.02),k.add(Dt);const Tt=new U(new ke(.42,.62,.14,2,.055),b);Tt.position.set(_t*.42,c+.17,-.25),Tt.rotation.x=-.16,k.add(Tt);const En=new U(new ke(.25,.16,.1,2,.04),b);En.position.set(_t*.42,c+.53,-.3),k.add(En)}const q=new U(new ke(i-.36,.14,.5,2,.06),b);q.position.set(0,c-.1,-.86),k.add(q);const _e=new U(new ke(i-.36,.58,.14,2,.055),b);_e.position.set(0,c+.16,-1.12),_e.rotation.x=-.14,k.add(_e),ye=new $e,ye.position.set(.42,c+.085,l.cbf-.4),ye.rotation.x=-.32;const ze=new U(new Ms(.155,.023,8,22),y);ye.add(ze);const rt=new U(new Ye(.05,.05,.04,10),y);rt.rotation.x=Math.PI/2,ye.add(rt),Ht(ye,[-.15,0,0],[.15,0,0],.032,y,.03),Ht(ye,[0,-.15,0],[0,.04,0],.032,y,.03),k.add(ye);const it=new U(new ke(.24,.2,.95,2,.04),P);it.position.set(0,c-.02,.1),k.add(it);const Gt=new U(new Ye(.022,.03,.16,8),y);if(Gt.position.set(0,c+.13,.24),k.add(Gt),s.cage){for(const _t of[-.35,0,.35])Ht(k,[_t,c-.14,-.58],[_t,u-.14,-.58],.035,_n.cage);Ht(k,[-i/2+.2,c+.24,-.58],[i/2-.2,c+.24,-.58],.035,_n.cage),Ht(k,[-i/2+.2,u-.2,-.58],[i/2-.2,u-.2,-.58],.035,_n.cage)}const tn=c-d-.1,pi=(c+d)/2+.025,Kt=r==="pickup"?.78:l.cbf-.23,Nt=r==="sedan"?1.05:1.12;for(const _t of[-1,1]){const Dt=new $e;Dt.position.set(_t*(i/2+f+.012),pi,Kt),g.add(Dt);const Tt=new U(new ke(.04,tn,Nt,2,.026),p);Tt.position.set(0,0,-Nt/2),Tt.castShadow=!0,Dt.add(Tt);const En=new U(new ke(.03,.035,.17,2,.012),y);En.position.set(_t*.03,.14,-Nt+.2),Dt.add(En);const mi=new U(new Fe(.02,.07,Nt-.08),y);mi.position.set(_t*.03,-tn/2+.09,-Nt/2),Dt.add(mi),_t>0?Se=Dt:Ge=Dt}if(r==="sedan"){const _t=Math.abs(A+.16-(l.cbr-.02))*.94+.1;Te=new $e,Te.position.set(0,c+.075,l.cbr-.02),g.add(Te);const Dt=new U(new ke(i*.84,.04,_t,2,.025),p);if(Dt.position.set(0,0,-_t/2),Dt.castShadow=!0,Te.add(Dt),s.livery!=="unmarked"){const En=new U(new ke(.62,.022,_t*.72,2,.01),x);En.position.set(0,.03,-_t/2),Te.add(En)}const Tt=new U(new ke(i*.8,.035,.13,2,.015),(s.livery==="unmarked",p));Tt.position.set(0,.065,-_t+.12),Te.add(Tt)}else if(r==="pickup"){Te=new $e,Te.position.set(0,c+.01,A+.04),g.add(Te);const _t=new U(new ke(i*.84,.07,.06,2,.025),p);_t.position.set(0,0,0),Te.add(_t)}}if(t){const B=sd(g);m.remove(g),m.add(B);const ee=sd(he);v.remove(he),v.add(ee)}const pe={spec:s,root:h,chassis:m,wheels:Ee,steerWheels:Oe,wheelR:o,doorL:Se,doorR:Ge,trunk:Te,steeringWheel:ye,screenMat:Ze,doorOpen:0,trunkOpen:0,lights:{headMat:ve,brakeMat:Ke,reverseMat:qe,turnLMat:C,turnRMat:w,lbRed:V,lbBlue:K,lbWhite:oe,sprites:Le,headSprites:ue,spot:Ce,on:!1,emergency:!1,sirenMode:0,brake:!1,reverse:!1,turnL:0,turnR:0,flashT:0},damage:0,interior:k};return h.userData.vehicle=pe,h.traverse(B=>{B.isMesh&&B.castShadow===void 0&&(B.castShadow=!0)}),h}function Za(s,e,t={}){const n=s.userData.vehicle;if(!n)return;const i=n.lights,a=t.speed||0,r=t.steer||0;n.wheels.forEach(m=>{m.rotation.x+=a/n.wheelR*e}),n.steerWheels.forEach(m=>{m.rotation.y=Dn.lerp(m.rotation.y,r*.52,Math.min(1,e*10))}),n.steeringWheel&&(n.steeringWheel.rotation.z=-r*1.6);const o=Dn.clamp(-r*Math.min(Math.abs(a)/28,1)*.07,-.08,.08),l=Dn.clamp((t.accelVis||0)*.012,-.035,.035);n.chassis.rotation.z=Dn.lerp(n.chassis.rotation.z,o,Math.min(1,e*5)),n.chassis.rotation.x=Dn.lerp(n.chassis.rotation.x,l,Math.min(1,e*5)),n.chassis.position.y=Dn.lerp(n.chassis.position.y,Math.abs(t.roll||0)*.025,Math.min(1,e*5)),i.brake=!!t.braking,i.reverse=a<-.3,i.headMat.emissiveIntensity=i.on?3.2:.22,i.brakeMat.emissiveIntensity=i.brake?3:i.on?1.2:.62,i.reverseMat.emissiveIntensity=i.reverse?2.4:.02,i.turnL=t.turnL?1:0,i.turnR=t.turnR?1:0;const c=performance.now()*.001%.8<.42?3:.02;i.turnLMat.emissiveIntensity=i.turnL?c:.02,i.turnRMat.emissiveIntensity=i.turnR?c:.02;const d=i.on?1:0;if(i.headSprites.forEach(m=>{m.material.opacity=d*(t.night?.85:.25),m.visible=d>.01}),i.spot&&(i.spot.intensity=i.on&&t.night?170:0),t.emergency){i.flashT+=e;const m=i.flashT,g=t.sirenMode||0;let v=0,p=0,x=0;if(g===0||g===3){const E=m%.62;v=E<.26?1:0,p=E>=.31&&E<.57?1:0}else if(g===1){const E=m%.32;v=E<.13?1:0,p=E>=.16&&E<.29?1:0}else if(g===2){const E=m%1;v=E<.5?1:0,p=E>=.5?1:0,x=m%.18<.05?1:0}else{const E=m%.9;v=E<.12||E>.3&&E<.42?1:0,p=E>.15&&E<.27||E>.45&&E<.57?1:0,x=E<.06?1:0}const y=.1+v*4.2,_=.1+p*4.6,M=.15+x*3;i.lbRed.emissiveIntensity=y,i.lbBlue.emissiveIntensity=_,i.lbWhite.emissiveIntensity=M,i.sprites&&(i.sprites.red.material.opacity=v*.85,i.sprites.blue.material.opacity=p*.9,i.sprites.white.material.opacity=x*.55,i.sprites.red.visible=i.sprites.blue.visible=i.sprites.white.visible=!0)}else i.lbRed.emissiveIntensity=.06,i.lbBlue.emissiveIntensity=.06,i.lbWhite.emissiveIntensity=t.night&&!t.emergency?.1:.25,i.sprites&&(i.sprites.red.material.opacity=0,i.sprites.blue.material.opacity=0,i.sprites.white.material.opacity=0);const u=t.doorOpen?1:0;n.doorOpen=Dn.lerp(n.doorOpen,u,Math.min(1,e*8));const f=n.doorOpen*1.08;n.doorL&&(n.doorL.rotation.y=-f),n.doorR&&(n.doorR.rotation.y=f);const h=t.trunkOpen?1:0;n.trunkOpen=Dn.lerp(n.trunkOpen,h,Math.min(1,e*7)),n.trunk&&(n.trunk.rotation.x=n.trunkOpen*1.05)}function Il(s={}){const e=s.cls||"sedan",t={sedan:{length:4.7,width:1.86,height:1.42,wheelR:.33},suv:{length:4.8,width:1.98,height:1.74,wheelR:.38},pickup:{length:5.35,width:2.02,height:1.82,wheelR:.4},van:{length:5.35,width:2,height:2.08,wheelR:.37}}[e];return{id:s.id||"civilian",cls:e,livery:null,paint:s.paint??12567496,paint2:1777186,...t,maxSpeed:s.maxSpeed||(e==="sedan"?38:e==="suv"?36:33),emergency:!1,seats:5}}function s1(s){s.mats;for(const e of s.blocks)switch(e.district){case"station":a1(s,e);break;case"hospital":r1(s);break;case"school":l1(s);break;case"park":c1(s,e);break;case"mall":d1(s);break;case"gas":h1(s);break;case"fastfood":u1(s);break;case"hotel":f1(s);break;case"apartments":p1(s);break;case"construction":m1(s,e);break;case"firestation":g1(s,e);break;case"market":v1(s,e);break;case"autoshop":x1(s,e);break;case"downtown":y1(s,e);break;case"residential":ad(s,e,!1);break;case"suburban":ad(s,e,!0);break;case"commercial":rd(s,e);break;case"industrial":_1(s,e);break;case"woodland":M1(s,e);break;case"riverpark":b1(s,e);break;default:rd(s,e)}S1(s)}function pn(s,e,t,n,i,a=3.2,r=.064){for(let o=e;o<=t+.01;o+=a)s.addPlane("lineWhite",.1,i-n,o,r,(n+i)/2,{uv:60})}function fh(s,e,t,n,i=4,a=3.1,r=5.2,o=.064){for(let l=0;l<=i;l++)s.addPlane("lineWhite",r,.1,e,o,t+l*a,{uv:60})}function sl(s,e,t,n=.06){s.addBox("containerOrange",.42,.05,.42,e,n+.025,t),s.addCyl("containerOrange",.03,.17,.55,8,e,n+.32,t),s.addCyl("lineWhite",.085,.115,.1,8,e,n+.34,t)}function to(s,e,t,n=0,i=2.6){s.addBox("lineWhite",i,.22,.3,e,.42,t,n),s.addBox("lineWhite",i,.22,.3,e,.86,t,n),s.addBox("containerOrange",i,.18,.34,e,.64,t,n);for(const a of[-1,1])s.addBox("lineWhite",.08,.95,.45,e+Math.cos(n)*a*i*.38,.47,t+Math.sin(n)*a*i*.38,n)}function or(s,e,t,n="texas",i=11){s.addCyl("metalLight",.06,.1,i,8,e,i/2+.06,t);const a=new un(3.2,1.9);a.translate(1.62,0,0),a.rotateY(.3),a.translate(e,i-1.15,t),s.addGeo(n==="texas"?"flagTexas":"flagUS",a)}function a1(s,e){e.cx,e.cz,s.addBuilding({x:-204,z:-180,w:46,d:90,h:15.5,mat:"office_tan",name:"HQ Main"}),s.addBuilding({x:-178.5,z:-178,w:8.5,d:30,h:18.5,mat:"glass_blue",roofDetail:!1}),s.addBox("metalLight",3.6,.4,13,-171.8,5,-178);for(const i of[-183.6,-172.4])s.addCyl("metalLight",.16,.16,4.7,8,-170.3,2.5,i);s.addBox("concreteLight",3.2,.16,10,-170.6,.14,-178);for(const i of[-180.6,-175.4])s.addVPlane("glassDark",2.2,3.1,-174.2,1.75,i,Math.PI/2);s.addSign("hq",13.5,4.2,-174.1,11.3,-178,Math.PI/2),s.addSign("hq",9.5,3,-132.8,5,-146.5,Math.PI/2);for(const i of[-150.5,-142.5])s.addCyl("metalDark",.14,.16,4.8,8,-134.2,2.45,i);s.addPlane("lotConcrete",18,10,-164,.062,-178,{uv:3}),s.addPlane("lotConcrete",32,4,-150,.061,-178,{uv:3}),or(s,-164.5,-192,"texas",12),or(s,-164.5,-164,"us",12);for(const i of[-196,-160])s.addBox("concreteLight",5,.55,2.2,-166,.33,i),s.addBox("grassDark",4.6,.12,1.8,-166,.66,i),s.addTree(-166,i,.55,1);const t=[[-152,-217,Math.PI/2,"suv",15922165],[-164,-217,Math.PI/2,"suv",15922165],[-142,-190,Math.PI,"sedan",1057599],[-140,-152,Math.PI,"sedan",15922165],[-158,-146,0,"sedan",14343648],[-147,-137.5,Math.PI,"suv",1718883],[-170,-208,0,"pickup",15856370]];for(const[i,a,r,o,l]of t)Math.hypot(i- -150,a- -196)<8||s.addParkedVehicle(i,a,r,o,l);pn(s,-168,-136,-200,-192,3.2),pn(s,-166,-134,-158,-150,3.2);const n=ph(11.5);n.translate(-142,.069,-213),s.addGeo("helipad",n),s.addCyl("awningYellow",.2,.2,.02,12,-142,.07,-213);for(const[i,a,r]of[[-170,-132,.8],[-137,-132,.75],[-134,-224,.7],[-172,-225,.85],[-135,-164,.6]])s.addTree(i,a,r,1);for(const i of[-212,-198,-160,-146])s.addBox("grassDark",3.5,.65,1.4,-228,.38,i)}function ph(s){const e=new un(2*s,2*s);return e.rotateX(-Math.PI/2),e}function r1(s,e){s.addBuilding({x:193,z:-196,w:58,d:56,h:38,mat:"hospital_white",name:"Memorial Tower"}),s.addBuilding({x:190,z:-164,w:48,d:15,h:11,mat:"hospital_white",roofDetail:!0}),s.addBuilding({x:154,z:-185,w:15,d:24,h:7.2,mat:"hospital_white",roofDetail:!0}),s.addBox("metalLight",7.2,.4,13,143.2,4.55,-185),s.addBox("awningRed",7,.14,12.6,143.2,4.33,-185);for(const n of[-190.5,-179.5])s.addCyl("metalLight",.16,.16,4.5,8,140.2,2.3,n);s.addSign("hospital",9,2.8,146.4,5.4,-185,-Math.PI/2),s.addSign("hospital",16,5,163.9,26,-196,-Math.PI/2),s.addSign("hospital",8.5,2.7,154.5,4.8,-155.4,Math.PI),s.addPlane("lotConcrete",24,50,148,.062,-185,{uv:3}),s.addPlane("lineYellow",.14,34,149,.07,-185,{uv:30});const t=new o1(12.5);t.translate(214,.07,-149.5),s.addGeo("helipad",t),al(s,"ambulance",143,-212,Math.PI),al(s,"ambulance",151,-212,Math.PI),fh(s,209,204,218,4,3.1,8,.064);for(const[n,i,a,r,o]of[[218,-214,0,"sedan",10134188],[218,-205,0,"suv",7024436],[218,-160,Math.PI,"van",15067112]])s.addParkedVehicle(n,i,a,r,o);for(const[n,i,a]of[[136,-226,.7],[214,-134.5,.8],[224,-152,.7],[136,-142,.7],[226,-224,.8]])s.addTree(n,i,a,1)}function al(s,e,t,n,i){const a=Vt[e],r=jn(a,{npc:!0});r.position.set(t,dt,n),r.rotation.y=i,s.scene.add(r);const o=a.length,l=a.width,c=Math.abs(Math.cos(i))>.5;return s.colliders.push({x0:t-(c?l:o)/2,x1:t+(c?l:o)/2,z0:n-(c?o:l)/2,z1:n+(c?o:l)/2,h:2.4,type:"car"}),s.serviceVehicles=s.serviceVehicles||[],s.serviceVehicles.push(r),r}function o1(s){return ph(s)}function l1(s,e){s.addBuilding({x:-307,z:-208,w:74,d:27,h:8.5,mat:"school_brick",name:"Sam Houston HS"}),s.addBuilding({x:-329,z:-180,w:22,d:24,h:6.8,mat:"school_brick"}),s.addSign("school",13,4.06,-269.9,6,-208,Math.PI/2),s.addSign("school",8,2.5,-307,9.3,-194.4,0),s.addBox("metalLight",10,.3,4,-300,4.2,-192.2);for(const t of[-304.5,-295.5])s.addCyl("metalLight",.13,.13,4.1,8,t,2.1,-190.6);s.addPlane("lotConcrete",3.5,20,-306,.062,-182,{uv:3}),s.addPlane("sidewalk",54,3,-290,.061,-196,{uv:3}),or(s,-274,-176,"us",10),s.addParkedVehicle(-272,-190,0,"van",14725675),s.addParkedVehicle(-262,-190,0,"van",14725675);for(const[t,n,i]of[[-338,-225,.8],[-334,-158,.85],[-280,-222,.75],[-256,-150,.7],[-334,-144,.8],[-302,-146,.68],[-268,-142,.72]])s.addTree(t,n,i,1);for(let t=0;t<5;t++)s.addPlane("lineWhite",.12,24,-310+t*6,.056,-158,{uv:30});s.addPlane("lineWhite",24,.12,-298,.056,-146,{uv:30})}function c1(s,e){const t=e.cx,n=e.cz;s.addPlane("lotConcrete",5,94,t,.062,n,{uv:3}),s.addPlane("lotConcrete",94,5,t,.061,n,{uv:3}),s.addCyl("concreteLight",6.6,6.9,.55,28,t,.31,n+2),s.addCyl("pool",5.8,5.8,.58,28,t,.36,n+2),s.addCyl("concreteLight",.85,1.1,1.7,14,t,1,n+2),s.addCyl("concreteLight",2.2,2.4,.22,18,t,1.9,n+2),s.addSphere("pool",.7,t,2.2,n+2,1,1.4,1,12),s.addCyl("concreteLight",4.6,4.8,.35,10,t-22,.24,n+24);for(let a=0;a<8;a++){const r=a/8*Math.PI*2;s.addCyl("wood",.13,.15,3.2,8,t-22+Math.cos(r)*3.8,1.95,n+24+Math.sin(r)*3.8)}s.addCyl("woodDark",.2,5.2,2,8,t-22,4.45,n+24);for(const[a,r,o]of[[t-9,n-12,.4],[t+10,n+16,-.7],[t-16,n-20,.8],[t+18,n-14,-.3],[t-4,n+26,1.5]]){s.addBox("wood",2.1,.12,.55,a,.64,r,o),s.addBox("wood",2.1,.55,.12,a-Math.sin(o)*.28,.92,r-Math.cos(o)*.28,o);for(const l of[-1,1])s.addBox("metalDark",.1,.52,.45,a+Math.cos(o)*l*.82,.36,r-Math.sin(o)*l*.82,o)}const i=[[-42,-38,1.3],[-36,-20,1],[-46,12,1.2],[-30,36,1.4],[-8,40,1.1],[16,38,1.3],[36,24,1.15],[42,4,1.3],[34,-18,1],[44,-36,1.35],[22,-42,1.2],[6,-36,.95],[-18,-38,1.25],[-44,34,1.1],[10,22,1],[26,-30,1.1]];for(const[a,r,o]of i)s.addTree(t+a,n+r,o,2);for(const[a,r]of[[-8,8],[8,8],[-8,-4],[8,-4]])s.addBox("grassDark",4.5,.28,1.6,t+a,.2,n+r+2)}function d1(s,e){s.addBuilding({x:300,z:43,w:96,d:52,h:10.5,mat:"mall",name:"Lone Star Mall"}),s.addBuilding({x:260,z:40,w:18,d:44,h:14,mat:"office_tan",roofDetail:!0}),s.addBuilding({x:341,z:40,w:16,d:44,h:14,mat:"office_tan",roofDetail:!0}),s.addBox("metalLight",4,.45,9,302,4.9,73);for(const t of[298.5,305.5])s.addCyl("metalLight",.22,.22,4.8,10,t,2.45,77);s.addVPlane("glassDark",16,5,302,2.7,69.15,0),s.addSign("mall",22,6.9,302,8.3,69.4,0),s.addPlane("lotAsphalt",94,26,301,.052,90,{uv:8}),pn(s,248,306,82,102,3.2,.065);for(const[t,n,i,a,r]of[[324,86,0,"sedan",12172480],[334,86,0,"suv",8005680],[346,86,0,"pickup",3033706],[322,98,Math.PI,"van",14276300],[338,98,Math.PI,"sedan",3882823],[350,98,Math.PI,"suv",4869975],[270,99,Math.PI,"sedan",9278361],[252,86,0,"sedan",2303789]])s.addParkedVehicle(t,n,i,a,r);s.addCyl("metalDark",.25,.32,7.5,8,357,3.8,50),s.addSign("mall",7.5,2.4,356.2,7.8,50,Math.PI/2);for(const[t,n,i]of[[249,72,.7],[352,72,.75],[266,105,.6],[310,105,.6],[354,108,.65]])s.addTree(t,n,i,1)}function h1(s,e){s.addBuilding({x:328,z:-82,w:36,d:24,h:5.4,mat:"store",name:"Lone Star Fuel Mart"}),s.addVPlane("glassDark",14,2.6,327,1.6,-69.9,0),s.addVPlane("glassDark",10,2.2,309.95,1.6,-82,-Math.PI/2),s.addSign("gas",12,3.75,328,5.25,-69.8,0),s.addBox("metalLight",25,.5,16,286,5.2,-64),s.addBox("awningRed",25.4,.35,16.4,286,4.9,-64),s.addBox("lineWhite",24.5,.06,15.5,286,5.47,-64);for(const[t,n]of[[275,-70.5],[297,-70.5],[275,-57.5],[297,-57.5]])s.addCyl("metalLight",.22,.22,4.9,10,t,2.5,n);for(const t of[278,294]){s.addBox("concreteLight",3.2,.22,6.2,t,.16,-64);for(const n of[-66.4,-61.6])s.addBox("lineWhite",.95,1.75,.62,t,1.16,n),s.addBox("awningRed",.97,.38,.64,t,1.92,n),s.addBox("glassDark",.14,.38,.66,t,1.36,n)}s.addCyl("metalDark",.3,.36,6.2,8,356,3.1,-38),s.addSign("gas",7.5,2.4,355,7.2,-38,Math.PI/2),pn(s,310,346,-62,-52,3.2,.065),s.addParkedVehicle(334,-56,0,"sedan",14144456),s.addParkedVehicle(320,-56,0,"pickup",3169930),s.addBox("metalDark",3.2,.15,2,348,.18,-96),s.addBox("lineWhite",2.4,.12,1.3,348,.32,-96);for(const[t,n,i]of[[250,-102,.7],[352,-102,.65],[250,-24,.7],[352,-22,.7]])s.addTree(t,n,i,1)}function u1(s,e){s.addBuilding({x:323,z:166,w:31,d:24,h:6.2,mat:"store",name:"Burger Barn"}),s.addBuilding({x:323,z:177,w:20,d:4,h:4.4,mat:"brick_red",roof:!1}),s.addVPlane("glassDark",16,2.6,323,1.65,178.05,0),s.addBox("awningRed",22,.35,3.4,323,4.5,179.6),s.addSign("burger",14,4.4,323,7.7,178.3,0),s.addCyl("metalDark",.3,.38,9.5,8,357,4.75,154),s.addSign("burger",8.5,2.7,356,10.6,154,Math.PI/2),s.addBox("metalDark",.25,1.9,2.4,344,1.15,186),s.addBox("glassDark",.12,1.1,1.8,343.85,1.4,186),s.addBox("concreteLight",2.4,.7,1.2,346,.4,199),pn(s,320,350,196,208,3.2,.065),s.addParkedVehicle(330,200,Math.PI,"sedan",10238767),s.addParkedVehicle(343,200,Math.PI,"suv",2969458);for(const[t,n,i]of[[252,142,.7],[348,142,.7],[252,214,.8],[350,214,.75]])s.addTree(t,n,i,1)}function f1(s,e){s.addBuilding({x:428,z:58,w:54,d:42,h:74,mat:"hotel_cream",name:"Hotel Houstonian"}),s.addBuilding({x:420,z:46,w:36,d:26,h:9,mat:"office_tan",roofDetail:!1}),s.addBox("metalLight",6,.4,14,393,4.6,58),s.addBox("awningBlue",5.6,.2,13.6,393,4.36,58);for(const t of[51.5,64.5])s.addCyl("metalLight",.2,.2,4.5,8,390.5,2.3,t);s.addVPlane("glassDark",12,3.4,400.9,1.95,58,-Math.PI/2),s.addSign("hotel",19,5.9,400.8,12.5,58,-Math.PI/2),s.addSign("hotel",16,5,420,77,37.3,0),s.addSign("hotel",18,5.6,400.8,66,58,-Math.PI/2),s.addPlane("lotAsphalt",26,75,386,.052,58,{uv:8}),s.addPlane("lineYellow",.14,60,384,.064,58,{uv:40}),s.addBox("pool",13,.3,7,455,.2,94),s.addBox("concreteLight",17,.22,11,455,.12,94),fh(s,460,74,86,4,3.2,12,.064);for(const[t,n,i,a,r]of[[466,78,Math.PI/2,"sedan",13619926],[466,88,Math.PI/2,"suv",2369839],[466,98,Math.PI/2,"sedan",7873834],[455,102,Math.PI,"sedan",3035e3]])s.addParkedVehicle(t,n,i,a,r);for(const[t,n,i]of[[370,22,.75],[370,100,.75],[468,22,.8],[470,108,.7],[380,98,.65]])s.addTree(t,n,i,1)}function p1(s,e){s.addBuilding({x:283,z:-326,w:42,d:18,h:15,mat:"hotel_cream",name:"Bayou Oaks A"}),s.addBuilding({x:332,z:-322,w:30,d:18,h:12,mat:"brick_red"}),s.addBuilding({x:328,z:-270,w:38,d:17,h:16,mat:"hotel_cream"}),s.addSign("apartments",11,3.4,330,7.2,-260.9,0),s.addBox("pool",13,.3,6.5,286,.22,-288),s.addBox("concreteLight",17,.2,10.5,286,.13,-288),s.addBox("metalLight",.15,2.3,.15,286,1.5,-288),pn(s,306,344,-288,-276,3.2,.065);for(const[t,n,i,a,r]of[[312,-282,Math.PI,"sedan",14079181],[326,-282,Math.PI,"suv",3558246],[340,-282,Math.PI,"sedan",9121590],[270,-302,0,"sedan",11120050],[274,-310,0,"pickup",4869975],[300,-304,0,"suv",14277334]])s.addParkedVehicle(t,n,i,a,r);for(const[t,n,i]of[[252,-342,.8],[310,-342,.8],[350,-342,.75],[254,-262,.75],[300,-258,.6],[350,-258,.72],[266,-336,.7]])s.addTree(t,n,i,2)}function m1(s,e){const t=e.cx,n=e.cz;for(let i=0;i<4;i++){const a=.14+i*3.4;if(s.addBox("concreteLight",44,.32,34,t+12,a+.16,n+24),i<3)for(const r of[-20,-7,7,20])for(const o of[-14,0,14])s.addCyl("concreteLight",.32,.32,3.4,8,t+12+r,a+1.86,n+24+o)}s.addCollider(t+12,n+24,26,20,0,12,"building"),s.addBox("awningYellow",1.3,34,1.3,t+42,17.1,n+36),s.addBox("metalDark",1.8,1.8,1.8,t+42,.95,n+36),s.addBox("awningYellow",30,1,1.1,t+30,34.2,n+36),s.addBox("metalDark",6,1.6,1.4,t+48,33.5,n+36),s.addBox("metalDark",4.4,2.6,3,t+46,31.8,n+36),s.addBox("metalDark",1.1,1.1,1.1,t+18,33.2,n+36),s.addCyl("metalDark",.04,.04,12,5,t+18,27.2,n+36),s.addSphere("dirtPile",3.4,t-24,.8,n+26,1.6,.75,1.2,10),s.addSphere("dirtPile",2.6,t-28,.6,n+34,1.4,.65,1.1,10);for(const i of[n+16,n+40])s.addCyl("containerOrange",.35,.35,9,8,t-34,.7,i,0,Math.PI/2);s.addBox("siding_cream",9,2.8,3.2,t+40,1.5,n-6),s.addBox("metalLight",10,.18,4,t+40,2.95,n-6);for(let i=0;i<9;i++)to(s,t-40+i*5.4,n+6,.06,2.8);for(let i=0;i<6;i++)to(s,t+20+i*4.6,n+44,0,2.8);s.addBox("awningBlue",1.3,2.3,1.3,t+44,1.2,n+6),s.addBox("awningYellow",2.6,1.2,1.6,t-12,1,n+41),s.addBox("glassDark",1.3,1,1.5,t-12.2,2,n+41),s.addBox("metalDark",.5,.5,2.2,t-10.4,.95,n+41);for(const i of[n+39.6,n+42.4])for(const a of[t-13.2,t-10.8])s.addCyl("metalDark",.55,.55,.4,12,a,.62,i,Math.PI/2);for(let i=0;i<9;i++)sl(s,9.2,122+i*6.2,dt);for(let i=0;i<4;i++)to(s,8.5,132+i*13,Math.PI/2,3);for(const[i,a,r]of[[t-42,n-40,.7],[t+40,n-42,.75]])s.addTree(i,a,r,1);for(let i=0;i<5;i++)sl(s,t-36+i*2.4,n+10+i%2*1.4,.055)}function g1(s,e){const t=e.cx,n=e.cz;s.addBuilding({x:t-26,z:n-6,w:48,d:34,h:9.4,mat:"fire_brick",name:"Fire Station 14"});for(let i=0;i<4;i++){const a=t-44+i*11.6;s.addVPlane("glassDark",7.6,5.4,a,2.85,n+11.15,0),s.addBox("awningRed",8.2,.45,.5,a,5.75,n+11.4)}s.addSign("fire",15,4.7,t-26,7.65,n+11.25,0),s.addBuilding({x:t-51,z:n-24,w:9,d:9,h:19,mat:"fire_brick",roof:"roofFlat",roofDetail:!0}),s.addPlane("lotConcrete",50,22,t-12,.062,n+24,{uv:4}),al(s,"fire",t+2,n+26,Math.PI/2+.12),s.addBox("lineYellow",.16,.02,22,t-12,.07,n+24),s.addCyl("awningRed",.25,.3,.9,10,t-52,.48,n+35),s.addCyl("metalLight",.17,.2,.22,10,t-52,.98,n+35),or(s,t-36,n+40,"us",10);for(const[i,a,r]of[[t+20,n-40,.8],[t+38,n-22,.75],[t+36,n+38,.8],[t-46,n+40,.7]])s.addTree(i,a,r,1);s.addParkedVehicle(t+34,n+32,Math.PI,"suv",11675688)}function v1(s,e){const t=e.cx,n=e.cz;s.addBuilding({x:t+10,z:n-10,w:64,d:42,h:9.6,mat:"store",name:"Lone Star Market"}),s.addVPlane("glassDark",22,3.2,t-22.05,1.95,n-10,-Math.PI/2),s.addBox("awningGreen",3.2,.35,24,t-23.6,4.4,n-10),s.addSign("market",22,6.9,t-22.12,7.8,n-10,-Math.PI/2),s.addBox("metalDark",12,.5,5,t-25,5.4,n+6),s.addSign("market",8,2.5,t-23.8,6.2,n+6,-Math.PI/2),pn(s,t-38,t-28,n+14,n+30,3.2,.065),pn(s,t+4,t+40,n+20,n+30,3.2,.065);for(const[i,a,r,o,l]of[[t-12,n+24,0,"sedan",13619668],[t+2,n+24,0,"suv",3297391],[t+18,n+24,0,"sedan",9120560],[t+34,n+24,0,"pickup",14605266],[t+2,n+42,Math.PI,"van",10133413],[t+18,n+42,Math.PI,"sedan",2830391]])s.addParkedVehicle(i,a,r,o,l);for(const[i,a,r]of[[t-44,n-42,.7],[t+44,n-44,.75],[t-40,n+42,.75],[t+42,n+44,.7]])s.addTree(i,a,r,1)}function x1(s,e){const t=e.cx,n=e.cz;s.addBuilding({x:t+16,z:n-14,w:58,d:38,h:7.5,mat:"warehouse_tan",name:"Gulf Coast Auto"});for(let i=0;i<3;i++)s.addVPlane("glassDark",7.5,4.2,t+2+i*13,2.25,n+5.15,0);for(let i=0;i<3;i++)s.addBox("awningYellow",8.4,.35,.4,t+2+i*13,4.65,n+5.3);s.addSign("auto",20,6.25,t+16,6,n+5.3,0),s.addPlane("lotConcrete",36,42,t-28,.06,n-6,{uv:4}),pn(s,t-44,t-12,n-18,n+10,3.2,.072);for(const[i,a,r,o]of[[t-42,n-12,10169904,"sedan"],[t-29,n-12,2838386,"suv"],[t-16,n-12,14210508,"sedan"],[t-42,n+4,3093562,"pickup"],[t-29,n+4,7438474,"sedan"],[t-16,n+4,14868439,"suv"]])s.addParkedVehicle(i,a,Math.PI,o,r);s.addBox("metalDark",.3,1.2,.3,t-44,.65,n-24),s.addSign("auto",6,1.9,t-44,2.2,n-24,Math.PI/2);for(const[i,a,r]of[[t-46,n+42,.75],[t+42,n-46,.7],[t+44,n+40,.7]])s.addTree(i,a,r,1)}function y1(s,e){const t=e.cx,n=e.cz,i=s.rand,a=Math.hypot(t,n),r=Math.max(0,1-a/300),o=[[0,0,38,34],[-24,18,28,36],[24,-16,30,28]],l=a<170&&i()<.55?1:i()<.65?2:3;let c=0;for(let d=0;d<o.length&&c<l;d++){const[u,f,h,m]=o[d];if(c>0&&i()<.25)continue;const g=t+u+(i()-.5)*6,v=n+f+(i()-.5)*6,p=Math.round(d===0?62+r*130+i()*52:34+r*70+i()*42),x=d===0?["glass_blue","glass_dark","glass_teal","glass_gold"]:["office_tan","office_gray","glass_teal","hotel_cream","glass_blue"];let y=x[Math.floor(i()*x.length)];d===0&&(e.bx+e.bz+8)%4>=0&&(y=["glass_blue","glass_teal","glass_dark","glass_gold","glass_blue"][(e.bx-e.bz+8)%5]),s.addBuilding({x:g,z:v,w:h,d:m,h:p,mat:y,name:"Tower"}),p>105?(s.addBox("f:"+y=="f:glass_gold"?"f:glass_gold":"f:"+y,h*.62,p*.12,m*.62,g,.05+p+p*.06,v),s.addCyl("metalDark",.16,.4,18+p*.12,6,g,.05+p+p*.12+9+p*.06,v),s.addSphere("sigRedEW",.42,g,.05+p+p*.12+18+p*.12+p*.06,v,1,1,1,8)):p>70?(s.addBox("roofUnit",h*.45,2.2,m*.35,g-h*.1,.05+p+1.3,v+m*.12),s.addBox("metalDark",4.2,3.2,4.2,g+h*.18,.05+p+1.8,v-m*.12)):s.addBox("baseTrim",h+1.8,1.6,m+1.8,g,.85,v),c++}if(c>0&&i()<.6){s.addBox("awningBlue",12,.35,3,t-20,4.1,e.z1-2.2);for(const d of[t-25,t-15])s.addCyl("metalLight",.14,.14,4,8,d,2.05,e.z1-2.2);s.addVPlane("glassDark",9,3.1,t-20,1.75,e.z1-4.05,0)}for(const[d,u,f]of[[-44,44,.55],[44,44,.55],[-44,-44,.5]])s.addTree(t+d,n+u,f,1);for(const d of[-44,44])s.addBox("concreteLight",4,.55,2.2,t+d,.33,n+44),s.addBox("grassDark",3.6,.1,1.8,t+d,.66,n+44)}function ad(s,e,t){const n=e.cx,i=e.cz,a=s.rand,r=t?[-29,0,29]:[-25,25],o=t?[[i+24,0],[i-24,Math.PI]]:[[i+22,0],[i-24,Math.PI]],l=t?["brick_red","brick_brown","office_tan","siding_cream","siding_gray","brick_red"]:["siding_cream","siding_gray","siding_blue","brick_red","siding_cream","brick_brown"];let c=Math.abs(e.bx*7+e.bz*13);for(const[d,u]of o)for(const f of r){const h=t?14+a()*2.2:10.5+a()*2.2,m=t?10.5+a()*1.6:8.5+a()*1.4,g=t?6.2+a()*1.7:1.55+Math.floor(a()*2)*1.55+1.6,v=l[c%l.length];c++;const p=n+f+(a()-.5)*2.4,x=.06;s.addBuilding({x:p,z:d,w:h,d:m,h:g,y0:x,mat:v,ry:u,roof:!1,name:"Residence"});const y=c%3===0?"shingleBrown":"shingle";rl(s,p,d,h+1.2,m+1.3,x+g,2.3+a()*1,y),s.addBox("brickRed",.9,2.4,.9,p+h*.28,x+g+2.2,d-(u?-1:1)*m*.18);const _=u===0?1:-1,M=d+_*m/2,E=_>0?e.z1-.2:e.z0+.2,R=Math.abs(E-M);R>1&&s.addPlane("lotConcrete",4.2,R,p+2.4,.066,(M+E)/2,{uv:3});const P=d+_*(m/2+.04);s.addVPlane("siding_cream",3.6,2.3,p+2.4,x+1.2,P,u===0?0:Math.PI),s.addPlane("lineWhite",3.8,.1,p+2.4,.072,P+_*.02,{uv:30}),s.addVPlane("woodDark",1.1,2.2,p-1.8,x+1.15,d+_*(m/2+.045),u===0?0:Math.PI),s.addBox("concreteLight",2.4,.16,1.2,p-1.5,x+.1,P+_*.55),s.addBox("awningRed",2.6,.16,1.5,p-1.5,x+2.6,P+_*.65),a()<.75&&s.addTree(p-h*.38,d-_*(m/2+2.2)+_*3.2,.42+a()*.22,1),t&&a()<.5&&(s.addBox("pool",5.5,.22,3,p-1.5,.16,d-_*(m/2+4.4)),s.addBox("concreteLight",7.2,.14,4.6,p-1.5,.08,d-_*(m/2+4.4)))}s.addTree(n-45,i+45,.95,2),s.addTree(n+45,i-45,.95,2)}function rl(s,e,t,n,i,a,r,o){const l=n/2,c=Math.atan2(r,l),d=Math.hypot(l,r);for(const u of[-1,1])s.addBox(o,d+.35,.16,i,e+u*l/2,a+r/2+.08,t,0,0,-u*c);s.addBox(o,.38,.24,i+.2,e,a+r+.06,t)}function rd(s,e){const t=e.cx,n=e.cz,i=s.rand,a=Math.abs(e.bx*3+e.bz*5)%3;if(a===0){const r=20+Math.floor(i()*5)*5;s.addBuilding({x:t-8,z:n-20,w:48,d:34,h:r,mat:i()<.5?"office_gray":"office_tan",name:"Office"}),s.addBuilding({x:t-8,z:n-1,w:16,d:6,h:4.2,mat:"office_tan",roof:!1}),s.addVPlane("glassDark",13,3,t-8,1.85,n+2.05,0),s.addBox("metalLight",18,.3,5,t-8,4.25,n+4.4);for(const o of[t-16,t-0])s.addCyl("metalLight",.15,.15,4.1,8,o,2.1,n+6.2);pn(s,t-42,t+26,n+22,n+40,3.2,.065),s.addParkedVehicle(t+12,n+28,0,"sedan",10330792),s.addParkedVehicle(t+25,n+28,0,"suv",2899803),s.addParkedVehicle(t-22,n+28,0,"sedan",14210508)}else if(a===1){s.addBuilding({x:t-8,z:n-26,w:76,d:30,h:7.2,mat:"store",name:"Strip Center"});const r=["coffee","pharmacy","bank","market"][Math.floor(i()*4)];s.addSign(r,16,5,t-14,6,n-10.8,0);for(let o=0;o<4;o++)s.addVPlane("glassDark",10,3,t-38+o*18,1.75,n-10.86,0);s.addBox("awningRed",64,.32,2.6,t-8,4.2,n-9.2);for(let o=0;o<5;o++)s.addCyl("metalLight",.12,.12,4.1,8,t-36+o*14,2.1,n-8.2);pn(s,t-42,t+24,n+12,n+38,3.2,.065);for(const[o,l,c,d]of[[t-30,n+20,10432564,"sedan"],[t-15,n+20,3168896,"suv"],[t+2,n+20,14276301,"pickup"],[t+19,n+20,3291716,"sedan"],[t-20,n+33,2580813,"sedan"]])s.addParkedVehicle(o,l,Math.PI,d,c)}else s.addBuilding({x:t-20,z:n-8,w:34,d:46,h:30+Math.floor(i()*4)*5,mat:"glass_teal",name:"Midrise"}),s.addBuilding({x:t+24,z:n-22,w:34,d:30,h:9,mat:"office_tan",name:"Shops"}),s.addSign("coffee",12,3.8,t+24,7.2,n-6.9,0),s.addBox("awningGreen",26,.3,2.4,t+24,4.1,n-5.8),pn(s,t+4,t+44,n+16,n+34,3.2,.065),s.addParkedVehicle(t+14,n+26,0,"suv",4147284),s.addParkedVehicle(t+30,n+26,0,"sedan",13290961)}function _1(s,e){const t=e.cx,n=e.cz,i=s.rand,a=i()<.5?"warehouse_blue":"warehouse_tan",r=i()<.5?"warehouse_tan":"warehouse_blue",o=42,l=33,c=n-20,d=10+i()*2.4,u=10+i()*3;s.addBuilding({x:t-27,z:c,w:o,d:l,h:d,mat:a,name:"Warehouse A"}),s.addBuilding({x:t+27,z:c,w:o,d:l,h:u,mat:r,name:"Warehouse B"});for(const h of[-1,1])for(let m=0;m<4;m++){const g=c-10+m*6.6;s.addBox("concreteLight",2.2,1.15,4.6,t+h*4.6,.62,g),s.addVPlane("metalLight",.15,3,t+h*5.92,2.35,g,h>0?-Math.PI/2:Math.PI/2),s.addVPlane("glassDark",3.5,3,t+h*(5.92+.01),2.55,g,h>0?-Math.PI/2:Math.PI/2)}const f=["containerRed","containerBlue","containerGreen","containerOrange"];for(const[h,m,g,v]of[[-38,16,0,2],[-27,16,0,1],[30,22,.08,2],[40,22,0,1],[-42,34,Math.PI/2,1]])for(let p=0;p<v;p++)s.addBox(f[Math.floor(i()*4)],12.2,2.6,2.5,t+h,1.36+p*2.62,n+m,g);for(const[h,m]of[[14,34],[22,38],[31,34]]){const g=3.4+i()*.8;s.addCyl("tankWhite",g,g,8.5,16,t+h,4.3,n+m),s.addSphere("tankWhite",g,t+h,8.55,n+m,1,.45,1,16),s.addCyl("metalDark",g+.2,g+.2,.35,16,t+h,8.95,n+m),s.addCyl("metalDark",.12,.12,2.4,6,t+h+g-.5,1.2,n+m+g-.4)}s.addBox("concreteLight",28,.55,13,t+22,.32,n+36);for(const[h,m,g]of[[-30,30,.1],[-24,30,.1]])s.addBox("metalLight",10.5,2.8,2.6,t+h,2.15,n+m,g),s.addBox("metalDark",2.8,1.1,2.4,t+h-6.3,1.1,n+m,g);s.addBox("siding_cream",8,3,5,t-26,1.55,n+44),s.addBox("metalLight",9,.2,6,t-26,3.15,n+44),s.addVPlane("glassDark",3.2,1.4,t-26,1.85,n+46.55,0),pn(s,t+34,t+44,n+40,n+50,3.2,.065),s.addParkedVehicle(t+40,n+44,Math.PI,"pickup",6910330);for(let h=0;h<4;h++)sl(s,t-1.8+h*1.3,n-28,.06);s.addTree(t-45,n+46,.6,1),s.addTree(t+45,n+46,.55,1)}function M1(s,e){const t=s.random||s.rand;for(let n=0;n<46;n++){const i=e.x0+4+t()*(e.x1-e.x0-8),a=e.z0+4+t()*(e.z1-e.z0-8);s.addTree(i,a,1+t()*.9,3)}s.addBuilding({x:e.cx+20,z:e.cz-18,w:8,d:6,h:3.2,mat:"siding_gray",name:"Ranger Cabin"})}function b1(s,e){const t=s.rand;s.riverZ(e.cx),s.addPlane("lotConcrete",96,2.2,e.cx,.058,286.5,{uv:4});for(let n=0;n<14;n++){const i=e.x0+4+t()*(e.x1-e.x0-8),r=t()<.5?268+t()*12:336+t()*12;s.addTree(i,r,.9+t()*.8,2)}for(const n of[e.cx-22,e.cx+12,e.cx+34]){s.addBox("wood",2.1,.12,.55,n,.64,344.5),s.addBox("wood",2.1,.55,.12,n,.92,344.78);for(const i of[-1,1])s.addBox("metalDark",.1,.52,.45,n+i*.82,.36,344.5)}}function S1(s){const e=s.rand,t=["field_wheat","field_pasture","field_plowed","field_cotton","field_green","field_orchard"];for(const i of[-1,1])for(let a=0;a<9;a++){const r=-480+a*120+12,o=-480+(a+1)*120-12,l=(r+o)/2;for(let u=0;u<2;u++){const f=i<0?-704+u*104:492+u*104,h=f+96;s.addPlane(t[(a+u*2+(i>0?3:0))%6],96,o-r,(f+h)/2,.044,l,{uv:13});for(let m=r+2;m<o-1;m+=14)s.addBox("woodDark",.16,1.25,.16,h+2,.65,m),s.addBox("wood",.1,.12,14,h+2,.95,m+7)}const c=i<0?-612+a%2*10:612-a%2*10,d=r+(a%2?22:o-r-22);no(s,c,d,a+(i>0?5:0));for(let u=0;u<4;u++)s.addTree(i<0?-708+e()*10:706-e()*10,r+e()*(o-r),1+e()*.7,3)}for(const i of[-1,1])for(let a=0;a<9;a++){const r=-480+a*120+12,o=-480+(a+1)*120-12,l=(r+o)/2;for(let u=0;u<2;u++){const f=i<0?-704+u*104:492+u*104,h=f+96;if((a+u)%3===0){s.addTreeCluster((r+o)/2,(f+h)/2,19,58,42);continue}s.addPlane(t[(a+u*3+(i>0?4:0))%6],o-r,96,l,.044,(f+h)/2,{uv:13});for(let m=r+2;m<o-1;m+=14)s.addBox("woodDark",.16,1.25,.16,m,.65,h+2),s.addBox("wood",14,.12,.1,m+7,.95,h+2)}const c=r+(a%2?22:o-r-22),d=i<0?-612+a%2*8:612-a%2*8;a%3!==2&&no(s,c,d,a+(i>0?9:2))}for(const i of[-1,1])for(const a of[-1,1])s.addPlane(t[(i+1+(a>0?1:0))%6],170,170,i*615,.046,a*615,{uv:20}),s.addTreeCluster(i*610+58,a*615-55,30,80,70),no(s,i*548,a*548,20+i+a*2);const n=[[-620,-400,38,75,85],[-660,-40,34,70,88],[-590,300,28,55,75],[620,-300,32,72,86],[650,160,26,60,80],[630,400,38,75,85],[-320,-620,40,85,70],[260,-630,36,84,70],[-200,620,34,82,66],[330,620,40,88,66]];for(const[i,a,r,o,l]of n)s.addTreeCluster(i,a,r,o,l);for(const[i,a,r]of[[-630,-80,.9],[-560,200,.8],[640,260,.9],[210,-600,.85],[-280,590,.8]])s.addCyl("field_wheat",2*r,2*r,2.4*r,14,i,1.25*r,a,0,Math.PI/2)}function no(s,e,t,n,i){s.addBuilding({x:e-10,z:t-8,w:11,d:9,h:4.4,y0:.05,mat:n%2?"siding_cream":"siding_blue",roof:!1,name:"Farmhouse"}),rl(s,e-10,t-8,11+1.2,9+1.3,.05+4.4,2.4,n%2?"shingleBrown":"shingle"),s.addBox("concreteLight",2,.15,1.6,e-10,.13,t-2.6);const l=e+14,c=t-6,d=16,u=22,f=6.2;s.addBuilding({x:l,z:c,w:d,d:u,h:f,y0:.05,mat:"brick_red",roof:!1,name:"Barn"}),rl(s,l,c,d+1.6,u+1.8,.05+f,4,"shingleBrown"),s.addVPlane("woodDark",5.4,4.4,l,2.35,c+u/2+.05,0),s.addVPlane("lineWhite",4.4,.16,l,2.35,c+u/2+.07,0),s.addVPlane("lineWhite",.16,4,l,2.35,c+u/2+.07,0),s.addCyl("tankWhite",2.3,2.5,9.5,16,l+11,4.8,c-6),s.addSphere("metalLight",2.3,l+11,9.6,c-6,1,.65,1,14),s.addCyl("metalDark",2.4,2.4,.3,16,l+11,9.5,c-6);const h=e-2,m=t+10;s.addCyl("metalDark",.1,.14,9.5,6,h,4.8,m);for(let g=0;g<8;g++){const v=g/8*Math.PI*2;s.addBox("metalLight",.14,.14,2,h+.75,9.6+Math.sin(v)*.75,m+Math.cos(v)*.75,0,v,0)}s.addBox("metalDark",.15,.15,2.2,h+1.8,9.6,m);for(const[g,v]of[[-24,8],[-20,11],[-27,12]])s.addCyl("field_wheat",1.5,1.5,1.9,12,e+g,.98,t+v,0,Math.PI/2);s.addBox("wood",3,.5,.9,e+2,.35,t+14),s.addTree(e-20,t-12,1.15,1),s.addTree(e+24,t+10,1,3),s.addTree(e+2,t-16,.95,2)}const w1=(s,e)=>Math.abs(s)<=2&&Math.abs(e)<=2,It=s=>new Je(s),ss={clear:{label:"Clear",rain:0,cloud:.22,fogFar:1050,fogNear:90,sun:1,wet:0,wind:.35},cloudy:{label:"Cloudy",rain:0,cloud:.86,fogFar:840,fogNear:80,sun:.52,wet:0,wind:.7},rain:{label:"Heavy Rain",rain:.72,cloud:1,fogFar:540,fogNear:55,sun:.3,wet:1,wind:.8},storm:{label:"Thunderstorm",rain:1,cloud:1,fogFar:390,fogNear:45,sun:.18,wet:1.25,wind:1.45},fog:{label:"Fog",rain:0,cloud:.9,fogFar:170,fogNear:12,sun:.32,wet:.4,wind:.18},mist:{label:"Morning Mist",rain:0,cloud:.55,fogFar:380,fogNear:30,sun:.68,wet:.28,wind:.15},wind:{label:"Strong Winds",rain:.08,cloud:.68,fogFar:820,fogNear:75,sun:.72,wet:.15,wind:1.9}};class E1{constructor(e,t){this.scene=e,this.renderer=t,this.batches=new Map,this.mats={},this.colliders=[],this.blocks=[],this.trees=[],this.streetLamps=[],this.parkedCars=[],this.pois=[],this.time=17.9,this.weatherKey="clear",this.weather={...ss.clear},this.weatherTarget={...ss.clear},this.wet=0,this.nightFactor=0,this.lampsOn=0,this.lightningT=0,this.nextLightning=12,this.onThunder=null,this.quality="high",this.signals=null,this.signalState={ns:"green",ew:"red"},this.signalT=0,this._envT=0,this._tmpColor=new Je,this._v=new I,this.rand=rs(20260330);const n=t.capabilities.getMaxAnisotropy();Hv(n)}addGeo(e,t){this.batches.has(e)||this.batches.set(e,[]),this.batches.get(e).push(t)}addBox(e,t,n,i,a,r,o,l=0,c=0,d=0){const u=new Fe(t,n,i);c&&u.rotateX(c),d&&u.rotateZ(d),l&&u.rotateY(l),u.translate(a,r,o),this.addGeo(e,u)}addCyl(e,t,n,i,a,r,o,l,c=0,d=0){const u=new Ye(t,n,i,a);c&&u.rotateX(c),d&&u.rotateZ(d),u.translate(r,o,l),this.addGeo(e,u)}addSphere(e,t,n,i,a,r=1,o=1,l=1,c=12){const d=new wt(t,c,Math.max(6,c-2));d.scale(r,o,l),d.translate(n,i,a),this.addGeo(e,d)}addPlane(e,t,n,i,a,r,o={}){const{uv:l=8,ry:c=0,rx:d=-Math.PI/2,rxOff:u=0}=o,f=new un(t,n),h=f.attributes.uv;for(let m=0;m<h.count;m++)h.setXY(m,h.getX(m)*t/l,h.getY(m)*n/l);d&&f.rotateX(d),u&&f.rotateX(u),c&&f.rotateY(c),f.translate(i,a,r),this.addGeo(e,f)}addVPlane(e,t,n,i,a,r,o=0,l=0){const c=new un(t,n);if(l){const d=c.attributes.uv;for(let u=0;u<d.count;u++)d.setXY(u,d.getX(u)*t/l,d.getY(u)*n/l)}c.rotateY(o),c.translate(i,a,r),this.addGeo(e,c)}addSign(e,t,n,i,a,r,o=0){this.addVPlane("sign:"+e,t,n,i,a,r,o)}addBuilding(e){const{x:t,z:n,w:i,d:a,h:r,mat:o="office_tan",y0:l=.05,ry:c=0,collide:d=!0,roof:u="roofFlat",name:f="",roofDetail:h=!0,base:m=!0}=e,g="f:"+o,v=new Fe(i,r,a),p=v.attributes.position,x=v.attributes.normal,y=v.attributes.uv,_=((t*.013+n*.017)%1+1)%1;for(let M=0;M<p.count;M++){const E=p.getX(M),R=p.getY(M),P=p.getZ(M),b=x.getX(M),S=x.getY(M);x.getZ(M),Math.abs(S)>.5?y.setXY(M,E/6+_,P/6):Math.abs(b)>.5?y.setXY(M,P/12+_*3,(R+r/2)/12):y.setXY(M,E/12+_*5,(R+r/2)/12)}if(c&&v.rotateY(c),v.translate(t,l+r/2,n),this.addGeo(g,v),m&&u!==!1&&this.addBox("baseTrim",(Math.abs(Math.cos(c))>.5?i:a)+.24,.5,(Math.abs(Math.cos(c))>.5?a:i)+.24,t,l+.25,n,c),u&&h){const M=i+.5,E=a+.5;Math.abs(Math.sin(c))>.5?this.addBox(u,E,.22,M,t,l+r+.1,n):this.addBox(u,M,.22,E,t,l+r+.1,n);const R=Math.max(1,Math.floor(i*a/420));for(let P=0;P<R;P++){const b=2+this.rand()*Math.min(4,i*.2),S=2+this.rand()*Math.min(4,a*.2),A=1+this.rand()*1.8,L=t+(this.rand()-.5)*(i*.55),z=n+(this.rand()-.5)*(a*.55);this.addBox("roofUnit",b,A,S,L,l+r+.2+A/2,z)}}return d&&this.addCollider(t,n,i,a,c,r),{x:t,z:n,w:i,d:a,h:r,mat:o}}addCollider(e,t,n,i,a=0,r=10,o="building"){const l=Math.abs(Math.cos(a)),c=Math.abs(Math.sin(a)),d=(n*l+i*c)/2,u=(n*c+i*l)/2;this.colliders.push({x0:e-d,x1:e+d,z0:t-u,z1:t+u,h:r,type:o})}addTree(e,t,n=1,i=0){this.trees.push({x:e,z:t,s:n,kind:i})}addTreeCluster(e,t,n,i,a){for(let r=0;r<n;r++)this.addTree(e+(this.rand()-.5)*i,t+(this.rand()-.5)*a,.85+this.rand()*.8,3)}addParkedVehicle(e,t,n,i,a){const r=jn(Il({cls:i,paint:a}),{npc:!0});r.position.set(e,dt,t),r.rotation.y=n,this.scene.add(r),this.parkedCars.push(r);const o=Math.abs(Math.cos(n))>.5,l=i==="van"||i==="pickup"?5.3:4.75,c=i==="sedan"?1.95:2.05;return this.colliders.push({x0:e-(o?c:l)/2,x1:e+(o?c:l)/2,z0:t-(o?l:c)/2,z1:t+(o?l:c)/2,h:1.6,type:"car"}),r}initMaterials(){this.facadeTex=Gv(),this.facadeMats=[];for(const r of Object.keys(rr)){const o=this.facadeTex[r],l=rr[r],c=new He({map:o.map,roughnessMap:o.roughnessMap,emissiveMap:o.emissiveMap,emissive:16777215,emissiveIntensity:0,roughness:1,metalness:l.metal,envMapIntensity:.9});c.userData.baseColor=It(l.base),this.mats["f:"+r]=c,this.facadeMats.push(c)}const e=Wv();this.asphaltTex=e,this.mats.asphalt=new He({map:e.map,normalMap:e.normalMap,normalScale:new ge(.5,.5),roughnessMap:e.roughnessMap,roughness:.86,metalness:.06,color:16777215,envMapIntensity:.35}),this.mats.lotAsphalt=new He({map:e.map,roughness:.92,metalness:.02,color:12896203,envMapIntensity:.2});const t=$v();this.mats.sidewalk=new He({map:t.map,roughness:.9,metalness:.02,color:13947594,envMapIntensity:.25}),this.mats.lotConcrete=new He({map:t.map,roughness:.93,metalness:.02,color:12566974}),this.mats.baseTrim=new He({color:9342859,roughness:.9,metalness:.02}),this.mats.siding_cream=new He({color:14207400,roughness:.86,metalness:.02}),this.mats.concreteLight=new He({map:t.map,color:14210249,roughness:.9}),this.mats.concreteDark=new He({color:7040883,roughness:.92});const n=Xv();this.mats.grass=new He({map:n,roughness:.96,metalness:0,color:13885370}),this.mats.grassDark=new He({map:n,roughness:.98,color:10334596});const i=qv();this.mats.shingle=new He({map:i,roughness:.9,color:16777215}),this.mats.shingleBrown=new He({map:i,roughness:.9,color:11700842}),this.mats.roofFlat=new He({map:t.map,color:6712176,roughness:.95,metalness:.05}),this.mats.roofUnit=new He({color:10330790,roughness:.6,metalness:.5}),this.mats.dirt=new He({map:zt(io("plowed")),roughness:.98,color:12102816});for(const r of["wheat","pasture","plowed","cotton","green","orchard"])this.mats["field_"+r]=new He({map:zt(io(r==="orchard"?"green":r)),roughness:.97,metalness:0,color:16777215});this.mats.water=new Li({color:2180429,roughness:.08,metalness:.28,transparent:!0,opacity:.93,normalMap:Yv(),normalScale:new ge(.75,.75),envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:.08}),this.waterNormalTex=this.mats.water.normalMap;const a=(r,o=.8,l=.05,c={})=>new He({color:r,roughness:o,metalness:l,...c});Object.assign(this.mats,{metalDark:a(2435632,.45,.7),metalLight:a(12041667,.38,.65),wood:a(8084027,.88,0),woodDark:a(5125925,.9,0),brickRed:a(8207409,.92,.02),tankWhite:a(14211797,.42,.45),containerRed:a(10631727,.72,.2),containerBlue:a(2972548,.72,.2),containerGreen:a(3895632,.72,.2),containerOrange:a(12874021,.72,.2),awningRed:a(10433836,.8,0),awningBlue:a(2182520,.8,0),awningGreen:a(3107404,.8,0),awningYellow:a(14134075,.8,0),glassDark:a(1848135,.12,.5),solar:a(1321802,.25,.65),pool:a(3123656,.08,.25,{transparent:!0,opacity:.85,envMapIntensity:1.5}),lineWhite:a(14079951,.72,0),lineYellow:a(14265658,.72,0),lineBlue:a(4095156,.7,0),dirtPile:a(7626828,.98,0),lampHead:a(4209197,.45,.2,{emissive:16766348,emissiveIntensity:.2}),sigHousing:a(1711393,.5,.35),sigRedNS:a(1705992,.4,.1,{emissive:16722458,emissiveIntensity:3}),sigYellowNS:a(1709064,.4,.1,{emissive:16756768,emissiveIntensity:.05}),sigGreenNS:a(399372,.4,.1,{emissive:1900382,emissiveIntensity:.05}),sigRedEW:a(399372,.4,.1,{emissive:16722458,emissiveIntensity:.05}),sigYellowEW:a(1709064,.4,.1,{emissive:16756768,emissiveIntensity:.05}),sigGreenEW:a(1574920,.4,.1,{emissive:1900382,emissiveIntensity:3}),stopSign:new He({map:od(),roughness:.5,metalness:.15,transparent:!0,alphaTest:.3,side:Ut,emissive:16777215,emissiveMap:od(),emissiveIntensity:.15}),flagTexas:new He({map:td("texas"),roughness:.8,side:Ut}),flagUS:new He({map:td("us"),roughness:.8,side:Ut}),helipad:new Qn({map:Zv(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),route:new Qn({color:4839679,transparent:!0,opacity:.82,depthWrite:!1,side:Ut,blending:Zn})});for(const r of Object.keys(il)){const o=Kv(r);this.mats["sign:"+r]=new He({map:o,emissiveMap:o,emissive:16777215,emissiveIntensity:.3,roughness:.55,metalness:.1}),this.mats["sign:"+r].userData.signGlow=!0}this.mats.ground=new He({map:zt(io("pasture")),roughness:1,metalness:0,color:10266754}),this.puddleMat=new Li({color:2241346,roughness:.04,metalness:.65,transparent:!0,opacity:0,envMapIntensity:2.2,depthWrite:!1})}finalizeBatches(){for(const[e,t]of this.batches){const n=this.mats[e];if(!n){console.warn("Missing material for batch",e);continue}const i=t.map(l=>{const c=l.index?l.toNonIndexed():l;for(const d of Object.keys(c.attributes))["position","normal","uv"].includes(d)||c.deleteAttribute(d);if(!c.attributes.uv){const d=c.attributes.position.count;c.setAttribute("uv",new at(new Float32Array(d*2),2))}return c}),a=us(i,!1);if(i.forEach(l=>l.dispose()),t.length=0,!a){console.warn("Merge failed for",e);continue}a.computeBoundingSphere();const r=new U(a,n),o=["asphalt","lotAsphalt","sidewalk","lotConcrete","grass","grassDark","ground","dirt","lineWhite","lineYellow","lineBlue","helipad"].includes(e)||e.startsWith("sign:")||e.startsWith("field_");r.receiveShadow=!e.startsWith("sign:"),r.castShadow=!o&&!e.startsWith("f:glass")&&T1(e)&&(this.quality==="high"||this.quality==="ultra"),r.frustumCulled=!0,this.scene.add(r),this.batchMeshes=this.batchMeshes||[],this.batchMeshes.push(r)}this.batches.clear()}build(){this.initMaterials(),this.buildSky(),this.buildGroundAndRoads(),this.buildWater(),s1(this),this.buildTrees(),this.buildStreetFurniture(),this.finalizeBatches(),this.buildGlowPoints(),this.buildPuddles(),this.buildWeatherParticles(),this.buildWaypoint(),this.buildFarScenery(),this.setWeather("clear",!0),this.updateSignals(0)}buildSky(){const e=this.scene;e.background=It(8366284),e.fog=new _l(11125982,90,1050),this.sky=new ia,this.sky.scale.setScalar(6e3),this.sky.frustumCulled=!1,e.add(this.sky),this.envSky=new ia,this.envSky.scale.setScalar(1e3);const t=new Wd;t.add(this.envSky),this.pmrem=new el(this.renderer),this.pmrem.compileEquirectangularShader(),this.envScene=t,this.sun=new Cc(16773341,2.4),this.sun.castShadow=!0;const n=this.quality==="low"?512:this.quality==="medium"?1024:2048;this.sun.shadow.mapSize.set(n,n),this.sun.shadow.camera.left=-120,this.sun.shadow.camera.right=120,this.sun.shadow.camera.top=120,this.sun.shadow.camera.bottom=-120,this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=520,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.045,e.add(this.sun),e.add(this.sun.target),this.hemi=new qf(12572927,8089695,.75),e.add(this.hemi),this.moonLight=new Cc(8362966,0),e.add(this.moonLight),this.flashLight=new Ac(13623551,0,600,1),e.add(this.flashLight);const i=[],a=rs(77);for(let c=0;c<900;c++){const d=a()*Math.PI*2,u=Math.asin(a()*.95+.03),f=1700;i.push(Math.cos(d)*Math.cos(u)*f,Math.sin(u)*f,Math.sin(d)*Math.cos(u)*f)}const r=new bt;r.setAttribute("position",new at(i,3)),this.stars=new vc(r,new jo({color:14543103,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.stars.frustumCulled=!1,e.add(this.stars),this.moon=new Ws(new hs({map:Ka("rgba(235,242,255,1)"),color:14674431,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.moon.scale.set(120,120,1),e.add(this.moon),this.clouds=new $e,e.add(this.clouds);const o=[Jr(1),Jr(2),Jr(3)];this.cloudSprites=[];const l=rs(5150);for(let c=0;c<22;c++){const d=new hs({map:o[c%3],transparent:!0,opacity:.5,depthWrite:!1,fog:!1,color:16777215}),u=new Ws(d),f=l()*Math.PI*2,h=420+l()*720;u.position.set(Math.cos(f)*h,210+l()*220,Math.sin(f)*h);const m=340+l()*380;u.scale.set(m,m*.42,1),u.userData.base=m,this.clouds.add(u),this.cloudSprites.push(u)}}buildGroundAndRoads(){this.addPlane("ground",3400,3400,0,-.02,0,{uv:36}),this.addPlane("grass",1700,118,0,.038,306,{uv:18});for(let e=ct;e<=ut;e++){const t=Et(e),n=t*2;this.addPlane("asphalt",1700,n,0,dt,e*De,{uv:9}),this.addRoadMarkings(!0,e,t)}for(let e=ct;e<=ut;e++){const t=Et(e),n=t*2;this.addPlane("asphalt",n,1700,e*De,dt+.004,0,{uv:9}),this.addRoadMarkings(!1,e,t)}for(let e=-4;e<4;e++)for(let t=-4;t<4;t++){const n=e*De+60,i=t*De+60,a=Et(e),r=Et(e+1),o=Et(t),l=Et(t+1),c=n-60+a,d=n+60-r,u=i-60+o,f=i+60-l,h=c+sn,m=d-sn,g=u+sn,v=f-sn,p=ed(e,t);this.addPlane("sidewalk",sn,f-u,c+sn/2,.18,i,{uv:2.2}),this.addPlane("sidewalk",sn,f-u,d-sn/2,.18,i,{uv:2.2}),this.addPlane("sidewalk",d-c-sn*2,sn,n,.18,u+sn/2,{uv:2.2}),this.addPlane("sidewalk",d-c-sn*2,sn,n,.18,f-sn/2,{uv:2.2}),this.addBox("concreteLight",.32,.18,f-u,c+.16,.09,i),this.addBox("concreteLight",.32,.18,f-u,d-.16,.09,i),this.addBox("concreteLight",d-c,.18,.32,n,.09,u+.16),this.addBox("concreteLight",d-c,.18,.32,n,.09,f-.16);let x="lotAsphalt";["residential","suburban","school","park","woodland","station"].includes(p)&&(x=p==="station"||p==="school"?"lotConcrete":"grass"),p==="riverpark"&&(x=null),p==="construction"&&(x="dirt"),x&&this.addPlane(x,m-h,v-g,(h+m)/2,.05,(g+v)/2,{uv:8}),this.blocks.push({bx:e,bz:t,district:p,x0:h,x1:m,z0:g,z1:v,cx:n,cz:i,xL:c,xR:d,zT:u,zB:f})}this.addIntersectionMarkings();for(let e=ct;e<=ut;e++){const t=Et(e)+.75,n=e*De;for(const i of[-1,1]){this.addBox("concreteLight",.55,.95,52,n+i*t,.52,306),this.addBox("metalDark",.12,.55,52,n+i*t,1.25,306),this.addBox("metalLight",.2,.08,52,n+i*t,1.55,306);for(let a=282;a<=330;a+=8)this.addBox("concreteDark",.75,2.2,1.1,n+i*t,-.7,a)}}}addRoadMarkings(e,t,n){const i=Math.abs(t)===4,a=t===0,r=dt+(e?.013:.017),o=i?4.4:a?3.1:0,l=n-1.15;for(let c=ct;c<ut;c++){const d=c*De,u=(c+1)*De,f=d+Math.max(Et(c),9.5)+4.5,h=u-Math.max(Et(c+1),9.5)-4.5;if(h-f<8)continue;const m=e?(f+h)/2:t*De,g=e?t*De:(f+h)/2,v=h-f,p=(x,y,_,M=0,E=0,R=r)=>{e?this.addPlane(x,v,y,m+E,R,g+M,{uv:50}):this.addPlane(x,y,v,m+M,R,g+E,{uv:50})};if(p("lineYellow",.14,0,-.16,0),p("lineYellow",.14,0,.16,0),p("lineWhite",.13,0,-l),p("lineWhite",.13,0,l),o){for(const x of[-o,o])for(let y=0;y<v-3;y+=9)p("lineWhite",.12,0,x,-v/2+y+1.5);i&&p("lineYellow",.1,0,-.38),i&&p("lineYellow",.1,0,.38)}}}addIntersectionMarkings(){for(let e=ct;e<=ut;e++)for(let t=ct;t<=ut;t++){const n=e*De,i=t*De,a=Et(e),r=Et(t);for(const o of[-1,1]){const l=Math.floor((a*2-1.5)/1.25);for(let d=0;d<l;d++){const u=n-a+1.2+d*1.25;for(const f of[-1,1])for(const h of[0,1])this.addPlane("lineWhite",.55,2.6,u,dt+.024,i+f*(r+2+h*3),{uv:40})}const c=Math.floor((r*2-1.5)/1.25);for(let d=0;d<c;d++){const u=i-r+1.2+d*1.25;for(const f of[-1,1])for(const h of[0,1])this.addPlane("lineWhite",2.6,.55,n+f*(a+2+h*3),dt+.024,u,{uv:40})}this.addPlane("lineWhite",a-.7,.42,n-(a+8.6)*o,dt+.024,i+o*1.2,{uv:40}),this.addPlane("lineWhite",.42,r-.7,n+o*1.2,dt+.024,i-(r+8.6)*o,{uv:40})}if(Math.abs(e)<=1&&Math.abs(t)<=1)for(const[o,l]of[[-3.1,10],[3.1,-10]])this.addPlane("lineWhite",.22,2.2,n+o,dt+.025,i+l,{uv:30})}}buildWater(){const i=[],a=[],r=[],o=f=>306+12*Math.sin(f*.011)+5*Math.sin(f*.027+1.3);for(let f=0;f<=120;f++){const h=-900+f/120*1800,m=o(h);if(i.push(h,.072,m-38/2,h,.072,m+38/2),a.push(f*.14,0,f*.14,2.6),f<120){const g=f*2;r.push(g,g+1,g+2,g+1,g+3,g+2)}}const l=new bt;l.setAttribute("position",new at(i,3)),l.setAttribute("uv",new at(a,2)),l.setIndex(r),l.computeVertexNormals();const c=new U(l,this.mats.water);c.receiveShadow=!0,c.renderOrder=1,this.scene.add(c),this.waterMesh=c;const d=new un(1800,48);d.rotateX(-Math.PI/2);const u=new U(d,new He({color:1452075,roughness:.9}));u.position.set(0,.055,306),this.scene.add(u)}riverZ(e){return 306+12*Math.sin(e*.011)+5*Math.sin(e*.027+1.3)}buildTrees(){if(!this.trees.length)return;const e=this.trees.length,t=new Ye(.13,.24,3,6);t.translate(0,1.5,0);const n=new Tl(1,1),i=new He({color:4995369,roughness:.95}),a=new He({color:16777215,roughness:.92,metalness:0,vertexColors:!1}),r=new hc(t,i,e),o=new hc(n,a,e*2),l=new pt,c=new Ss,d=new I,u=new I,f=new Je,h=rs(9911),m=[3496492,4616248,5733691,3099944,6914890,4155187,8096326];for(let v=0;v<e;v++){const p=this.trees[v],x=p.s;d.set(p.x,.05,p.z),c.setFromAxisAngle(new I(0,1,0),h()*6.28),u.set(x*(.85+h()*.25),x*(.9+h()*.28),x*(.85+h()*.25)),l.compose(d,c,u),r.setMatrixAt(v,l);const y=m[Math.floor(h()*m.length)];f.setHex(y).offsetHSL((h()-.5)*.03,(h()-.5)*.08,(h()-.5)*.06),d.set(p.x+(h()-.5)*.6*x,3.55*x,p.z+(h()-.5)*.6*x),u.set(1.95*x,2.15*x,1.95*x),l.compose(d,c,u),o.setMatrixAt(v*2,l),o.setColorAt(v*2,f),f.multiplyScalar(.9+h()*.18),d.set(p.x+(h()-.5)*1.7*x,4.3*x+h()*.6*x,p.z+(h()-.5)*1.7*x),u.set(1.35*x,1.5*x,1.35*x),l.compose(d,c,u),o.setMatrixAt(v*2+1,l),o.setColorAt(v*2+1,f)}const g=this.quality!=="low";r.castShadow=g,o.castShadow=g,o.receiveShadow=!1,o.instanceColor.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,r.frustumCulled=!1,o.frustumCulled=!1,this.scene.add(r),this.scene.add(o),this.treeMeshes=[r,o]}buildStreetFurniture(){const e=[];for(let t=ct;t<=ut;t++)for(let n=ct;n<=ut;n++){const i=t*De,a=n*De,r=Et(t),o=Et(n);if(w1(t,n)){e.push([t,n]);for(const l of[-1,1])for(const c of[-1,1]){const d=i+l*(r+1.6),u=a+c*(o+1.6);this.addCyl("metalDark",.12,.16,6.6,8,d,3.35,u),this.addBox("metalDark",.38,1.18,.34,d-l*.05,6,u-c*.05);const f=l===c,h=Math.atan2(l,c);for(let m=0;m<3;m++){const g=m===0?f?"sigRedNS":"sigRedEW":m===1?f?"sigYellowNS":"sigYellowEW":f?"sigGreenNS":"sigGreenEW",v=new hn(.125,10);v.rotateY(h),v.translate(d-l*.22,6.4-m*.36,u-c*.22),this.addGeo(g,v),this.addBox("sigHousing",.34,.08,.2,d-l*.27,6.57-m*.36,u-c*.27,h)}}}else for(const l of[-1,1])for(const c of[-1,1]){const d=i+l*(r+1.25),u=a+c*(o+1.25);this.addCyl("metalDark",.045,.055,2.7,6,d,1.35,u),this.addVPlane("stopSign",.82,.82,d,2.65,u,c*Math.PI/4+(l>0?0:Math.PI)*0)}}this.signalNodes=e;for(let t=ct;t<=ut;t++){const n=Et(t);for(let i=-1;i<=1;i+=2)for(let a=-560;a<=560;a+=56){let r=a+(t%2?20:0)+i*13;if(Math.abs(r)<1200){const u=r,f=t*De+i*(n+1.15);{this.addCyl("metalDark",.1,.16,8.2,6,u,4.15,f);const h=2.1;this.addBox("metalDark",.11,.11,h,u,8.2,f-i*h/2),this.addBox("lampHead",.55,.13,.32,u,8.12,f-i*h),this.streetLamps.push({x:u,y:8,z:f-i*h,sx:u,sz:f-i*h})}}let o=a+(Math.abs(t)%2?20:0)-i*13;const l=t*De+i*(n+1.15),c=this.riverZ(l);Math.abs(o-c)<30&&(o+=38*Math.sign(o-c||1)),this.addCyl("metalDark",.1,.16,8.2,6,l,4.15,o);const d=2.1;this.addBox("metalDark",d,.11,.11,l-i*d/2,8.2,o),this.addBox("lampHead",.32,.13,.55,l-i*d,8.12,o),this.streetLamps.push({x:l-i*d,y:8,z:o,sx:l-i*d,sz:o})}}}buildGlowPoints(){const e=this.streetLamps.length,t=new Float32Array(e*3),n=new Float32Array(e*3);for(let r=0;r<e;r++){const o=this.streetLamps[r];t[r*3]=o.x,t[r*3+1]=o.y,t[r*3+2]=o.z,n[r*3]=1,n[r*3+1]=.82,n[r*3+2]=.55}const i=new bt;i.setAttribute("position",new $t(t,3)),i.setAttribute("color",new $t(n,3)),this.glowMat=new jo({map:Ka(),size:5,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,blending:Zn,depthWrite:!1,fog:!1}),this.lampGlow=new vc(i,this.glowMat),this.lampGlow.frustumCulled=!1,this.scene.add(this.lampGlow),this.lightPool=[];const a=this.quality==="low"?2:this.quality==="medium"?4:6;for(let r=0;r<a;r++){const o=new Ac(16766880,0,30,1.7);this.scene.add(o),this.lightPool.push(o)}}buildPuddles(){const e=rs(404);this.puddles=new $e,this.scene.add(this.puddles);for(let t=0;t<18;t++){const n=Math.round(e()*16-8)*60+(e()-.5)*50,i=(Math.floor(e()*7)-3)*120+(e()-.5)*8,a=new U(new hn(2.2+e()*3.2,16),this.puddleMat);a.rotation.x=-Math.PI/2,a.scale.set(1.8+e(),1,.8+e()*.6),a.position.set(n,dt+.022,i),this.puddles.add(a)}}buildWeatherParticles(){const t=new Float32Array(6600);for(let i=0;i<1100;i++){const a=(Math.random()-.5)*70,r=Math.random()*32,o=(Math.random()-.5)*70,l=.6+Math.random()*.7;t[i*6]=a,t[i*6+1]=r,t[i*6+2]=o,t[i*6+3]=a,t[i*6+4]=r-l,t[i*6+5]=o}const n=new bt;n.setAttribute("position",new $t(t,3)),this.rain=new hf(n,new Xd({color:12047082,transparent:!0,opacity:0,depthWrite:!1})),this.rain.frustumCulled=!1,this.scene.add(this.rain)}buildWaypoint(){const e=new $e;this.waypoint=e,e.visible=!1,this.scene.add(e),this.wpBeamMat=new Qn({color:16761415,transparent:!0,opacity:.28,depthWrite:!1,blending:Zn,side:Ut});const t=new U(new Ye(.55,.55,34,12,1,!0),this.wpBeamMat);t.position.y=17,e.add(t);const n=new U(new Ye(.12,.12,34,8,1,!0),this.wpBeamMat);n.position.y=17,e.add(n),this.wpRingMat=new Qn({color:16761415,transparent:!0,opacity:.85,side:Ut,depthWrite:!1,blending:Zn});const i=new U(new na(2.6,3.15,40),this.wpRingMat);i.rotation.x=-Math.PI/2,i.position.y=.14,e.add(i);const a=new U(new na(1.2,1.42,32),this.wpRingMat);a.rotation.x=-Math.PI/2,a.position.y=.15,e.add(a);const r=new Ws(new hs({map:Ka(),color:16761415,transparent:!0,opacity:.7,depthWrite:!1,blending:Zn}));r.position.y=3.5,r.scale.set(6,6,1),e.add(r),this.wpSprite=r,this.wpRing=i,this.wpRing2=a,this.routeMesh=new U(new bt,this.mats.route),this.routeMesh.frustumCulled=!1,this.routeMesh.renderOrder=3,this.scene.add(this.routeMesh)}buildFarScenery(){const e=new He({color:6714971,roughness:1,metalness:0}),t=[];for(let a=0;a<34;a++){const r=a/34*Math.PI*2+.2,o=1080+a%3*95,l=70+a*37%90,c=230+a*53%190,d=new ys(c,l,7,1);d.scale(1,1,.6),d.rotateY(r),d.translate(Math.cos(r)*o,l/2-8,Math.sin(r)*o),t.push(d)}const n=us(t.map(a=>a.toNonIndexed()),!1),i=new U(n,e);i.frustumCulled=!1,this.scene.add(i)}setWeather(e,t=!1){ss[e]&&(this.weatherKey=e,this.weatherTarget={...ss[e]},t&&(this.weather={...ss[e]},this.wet=this.weather.wet))}cycleWeather(){const e=Object.keys(ss),t=e.indexOf(this.weatherKey);return e[(t+1)%e.length]}update(e,t,n,i){this.time=t,this.signalT=(this.signalT+e)%24,this.updateSignals(this.signalT);const a=this.weather,r=this.weatherTarget,o=Math.min(1,e*.35);for(const c of["rain","cloud","fogFar","fogNear","sun","wet","wind"])a[c]=Yn(a[c],r[c],o);this.wet=a.wet,this.updateLighting(t,n,e,i),this.waterNormalTex&&(this.waterNormalTex.offset.x+=e*.012*(.5+a.wind),this.waterNormalTex.offset.y+=e*.006);for(const c of this.cloudSprites){c.position.x+=e*(2.2+a.wind*4.5),c.position.x>1250&&(c.position.x=-1250);const d=1-this.nightFactor,u=this._tmpColor.copy(It(16777215)).lerp(It(3884632),Be(a.cloud,0,1)*.85).lerp(It(16756858),Be(1-Math.abs(t-18.2)*1.2,0,1)*.35);c.material.color.copy(u),c.material.opacity=Be(.14+a.cloud*.62,0,.82)*(.35+.65*d+this.nightFactor*.15)}const l=a.rain;if(this.rain.material.opacity=Be(l*.6,0,.7),this.rain.visible=l>.02,this.rain.visible&&n){const c=this.rain.geometry.attributes.position,d=c.array,u=(34+a.wind*9)*e,f=-a.wind*10*e;for(let h=0;h<d.length;h+=6)if(d[h+1]-=u,d[h+4]-=u,d[h]+=f,d[h+3]+=f,d[h+1]<.1){const m=n.x+(Math.random()-.5)*70,g=n.z+(Math.random()-.5)*70,v=26+Math.random()*10;d[h]=m,d[h+1]=v,d[h+2]=g,d[h+3]=m-f*.25,d[h+4]=v-(1.4+Math.random()),d[h+5]=g}else{const m=n.x-d[h],g=n.z-d[h+2];Math.abs(m)>38&&(d[h]-=Math.sign(m)*70,d[h+3]-=Math.sign(m)*70),Math.abs(g)>38&&(d[h+2]-=Math.sign(g)*70,d[h+5]-=Math.sign(g)*70)}c.needsUpdate=!0}if((this.weatherKey==="storm"||a.rain>.85)&&(this.nextLightning-=e,this.nextLightning<=0&&(this.nextLightning=7+Math.random()*13,this.lightningT=.5,this.onThunder&&this.onThunder())),this.lightningT>0?(this.lightningT-=e,i&&(this.flashLight.position.set(i.position.x+(Math.random()-.5)*220,150,i.position.z+(Math.random()-.5)*220),this.flashLight.intensity=Math.max(0,this.lightningT)*(Math.random()>.35?26e3:8e3))):this.flashLight.intensity=0,this.waypoint.visible){const c=performance.now()*.001;this.wpRing.scale.setScalar(1+Math.sin(c*2.4)*.08),this.wpRing2.scale.setScalar(1+Math.sin(c*2.4+1)*.12),this.wpBeamMat.opacity=.2+Math.sin(c*2.4)*.06,this.wpRing.rotation.z=c*.25}}computeSun(e){const t=(e-6)/12*Math.PI,n=Math.sin(t)*1.02;return{dir:new I(Math.cos(t)*.82,n,Math.sin(t)*.55+.22).normalize(),elev:n,theta:t}}updateLighting(e,t,n,i){const{dir:a,elev:r}=this.computeSun(e),o=this.weather,l=this._v.copy(a),c=this.sky.material.uniforms,d=this.envSky.material.uniforms;for(const P of[c,d])P.turbidity.value=2.6+o.cloud*8.5,P.rayleigh.value=1.2+(1-Math.abs(r))*1.4,P.mieCoefficient.value=.004+o.cloud*.008,P.mieDirectionalG.value=.8,P.sunPosition.value.copy(l);const u=Dn.smoothstep(r,-.06,.22),f=Be(1-Math.abs(r-.12)*5.2,0,1),h=1-u;this.nightFactor=1-Dn.smoothstep(r,-.03,.26),this.sky.visible=r>-.12;const m=It(11126752),g=It(15179895),v=It(5920380),p=It(659744),x=this._tmpColor.copy(p).lerp(v,Be(u*1.7,0,1)).lerp(g,Be(f*u*1.35,0,1)).lerp(m,Be(u*(1-f*.9),0,1)),y=o.cloud*.55;x.lerp(It(4871006).lerp(It(2042163),h),y*(.45+.45*u)),this.scene.fog.color.copy(x),this.scene.fog.near=o.fogNear,this.scene.fog.far=o.fogFar*(.42+.58*u),r<=-.12?this.scene.background.copy(p).lerp(It(1252400),o.cloud*.3):this.scene.background.copy(x);const _=Math.max(0,r)*2.9*o.sun*(.72+.28*(1-o.cloud*.4));this.sun.intensity=_,this.sun.color.copy(It(16766632)).lerp(It(16774633),Be(r*3.4,0,1)),this.hemi.intensity=Yn(.24,.72,u)*(1-o.cloud*.18)+(this.lightningT>0?.8:0),this.hemi.color.copy(It(2373212)).lerp(It(11127280),u).lerp(It(15774095),f*u*.4),this.hemi.groundColor.copy(It(1382432)).lerp(It(8942943),u),this.moonLight.intensity=h*.32,this.moonLight.position.copy(l).multiplyScalar(-1).multiplyScalar(200).add(new I(t?.x||0,0,t?.z||0));const M=t?.x??0,E=t?.z??-150;this.sun.position.set(M+l.x*240,Math.max(30,l.y*240),E+l.z*240),this.sun.target.position.set(M,0,E),this.sun.target.updateMatrixWorld(),this.renderer&&(this.renderer.toneMappingExposure=Yn(.62,.82,u)*(1-o.cloud*.08)+this.lightningT*.2);const R=Be(this.nightFactor*1.15+f*.32,0,1.25)*2.1*(this.weatherKey==="storm"?.85:1);for(const P of this.facadeMats)P.emissiveIntensity=R;for(const P of Object.keys(il)){const b=this.mats["sign:"+P];b&&(b.emissiveIntensity=.15+this.nightFactor*1.25)}for(const P of["lampHead"]){const b=this.mats[P];b&&(b.emissiveIntensity=.15+this.nightFactor*3.6)}if(this.lampGlow.material.opacity=this.nightFactor*.48+this.wet*.06,this.lampsOn=this.nightFactor,this.glowMat.size=4.6+this.nightFactor*1.4,this.lightPool&&t)if(this.nightFactor>.25||this.wet>.6){const b=[];for(const S of this.streetLamps){const A=(S.x-M)**2+(S.z-E)**2;A<9025&&b.push([A,S])}b.sort((S,A)=>S[0]-A[0]),this.lightPool.forEach((S,A)=>{const L=b[A]?.[1];L?(S.position.set(L.x,7.2,L.z),S.intensity=(this.nightFactor*320+this.wet*40)*(1-A*.05)):S.intensity=0})}else this.lightPool.forEach(b=>b.intensity=0);this.mats.asphalt.roughness=Yn(.86,.22,Be(this.wet,0,1)),this.mats.asphalt.color.setHex(16777215).lerp(It(9344931),Be(this.wet,0,1)*.65),this.mats.asphalt.envMapIntensity=.35+this.wet*1.25,this.mats.lotAsphalt.roughness=Yn(.92,.35,Be(this.wet,0,1)),this.mats.sidewalk.roughness=Yn(.9,.45,Be(this.wet,0,1))*1,this.mats.sidewalk.color.copy(It(13947594)).lerp(It(10396842),Be(this.wet,0,1)*.55),this.puddleMat.opacity=Be((this.wet-.15)*.62,0,.62),this.puddles.visible=this.puddleMat.opacity>.02,this.stars.material.opacity=Be(this.nightFactor*(1-o.cloud*.75),0,.9),this.stars.visible=this.stars.material.opacity>.02,this.moon.material.opacity=Be(this.nightFactor*(1-o.cloud*.65),0,.9),this.moon.visible=this.moon.material.opacity>.02,this.moon.position.set(-l.x*1500+M,-l.y*1500+260,-l.z*1500+E),this._envT-=n,this._envT<=0&&this.pmrem&&(this._envT=14,this.updateEnvMap()),this.visualParams={day:u,golden:f,night:this.nightFactor,elev:r}}updateEnvMap(){try{const e=this.pmrem.fromScene(this.envScene,.04,.1,3e3);this.scene.environment&&this.scene.environment.dispose(),this.scene.environment=e.texture,this.scene.environmentIntensity=Yn(.35,.85,1-this.nightFactor)}catch{}}updateSignals(e){const t=e%24;let n,i;t<9?(n="green",i="red"):t<11.5?(n="yellow",i="red"):t<12.3?(n="red",i="red"):t<21.3?(n="red",i="green"):t<23.8?(n="red",i="yellow"):(n="red",i="red"),this.signalState={ns:n,ew:i,t};const a=(r,o)=>{r&&(r.emissiveIntensity=o?3.2:.045)};a(this.mats.sigRedNS,n==="red"),a(this.mats.sigYellowNS,n==="yellow"),a(this.mats.sigGreenNS,n==="green"),a(this.mats.sigRedEW,i==="red"),a(this.mats.sigYellowEW,i==="yellow"),a(this.mats.sigGreenEW,i==="green")}setWaypoint(e,t,n=16761415){this.waypoint.visible=!0,this.waypoint.position.set(e,.08,t),this.wpBeamMat.color.setHex(n),this.wpRingMat.color.setHex(n),this.wpSprite.material.color.setHex(n),this.wpTarget={x:e,z:t}}clearWaypoint(){this.waypoint.visible=!1,this.wpTarget=null}setRoute(e,t){if(!e||!t){this.clearRoute();return}const n=Be(Math.round(e.x/De),ct,ut),i=Be(Math.round(e.z/De),ct,ut),a=Be(Math.round(t.x/De),ct,ut),r=Be(Math.round(t.z/De),ct,ut),o=[{x:e.x,z:e.z},{x:n*De,z:i*De}];let l=n,c=i;const d=(n+i+a+r&1)===0,u=()=>{for(;l!==a;)l+=Math.sign(a-l),o.push({x:l*De,z:c*De})},f=()=>{for(;c!==r;)c+=Math.sign(r-c),o.push({x:l*De,z:c*De})};d?(u(),f()):(f(),u()),o.push({x:t.x,z:t.z});const h=[];for(let v=0;v<o.length-1;v++){const p=o[v],x=o[v+1],y=x.x-p.x,_=x.z-p.z,M=Math.hypot(y,_);if(M<.5)continue;const E=y/M,R=_/M,P=Math.atan2(E,R),b=2.8,A=Math.max(1,Math.floor(M/(b+2.2)));for(let L=0;L<A;L++){const z=(L+.5)*(M/A);if(z>M-.8)break;const G=new un(.72,Math.min(b,M/A*.64));G.rotateX(-Math.PI/2),G.rotateY(P),G.translate(p.x+E*z,dt+.04,p.z+R*z),h.push(G)}}const m=this.routeMesh.geometry,g=h.length?us(h,!1):new bt;h.forEach(v=>v.dispose()),this.routeMesh.geometry=g,m&&m.dispose(),this.routeTarget={x:t.x,z:t.z},this.routeOrigin={x:e.x,z:e.z}}clearRoute(){if(this.routeMesh){const e=this.routeMesh.geometry;this.routeMesh.geometry=new bt,e&&e.dispose()}this.routeTarget=null}resolveCircle(e,t=.45){let n=!1,i=0,a=0,r=0;for(const l of this.colliders){if(e.x+t<l.x0||e.x-t>l.x1||e.z+t<l.z0||e.z-t>l.z1)continue;const c=Be(e.x,l.x0,l.x1),d=Be(e.z,l.z0,l.z1);let u=e.x-c,f=e.z-d,h=Math.hypot(u,f);if(h>1e-4){if(h<t){const m=t-h;e.x+=u/h*m,e.z+=f/h*m,i=u/h,a=f/h,r=Math.max(r,m),n=!0}}else{const m=e.x-l.x0,g=l.x1-e.x,v=e.z-l.z0,p=l.z1-e.z,x=Math.min(m,g,v,p);x===m?(e.x=l.x0-t,i=-1):x===g?(e.x=l.x1+t,i=1):x===v?(e.z=l.z0-t,a=-1):(e.z=l.z1+t,a=1),r=Math.max(r,x+t),n=!0}}const o=Uv;return e.x>o&&(e.x=o,i=-1,n=!0),e.x<-o&&(e.x=-o,i=1,n=!0),e.z>o&&(e.z=o,a=-1,n=!0),e.z<-o&&(e.z=-o,a=1,n=!0),{hit:n,nx:i,nz:a,pen:r}}districtAt(e,t){const n=Math.floor(e/De),i=Math.floor(t/De);return n>=-4&&n<=3&&i>=-4&&i<=3?ed(n,i):"rural"}blockAt(e,t){const n=Math.floor(e/De),i=Math.floor(t/De);return this.blocks.find(a=>a.bx===n&&a.bz===i)||null}nearestLamp(e,t,n=95){let i=null,a=n*n;for(const r of this.streetLamps){const o=(r.x-e)**2+(r.z-t)**2;o<a&&(a=o,i=r)}return i}snapToRoad(e,t){const n=Be(Math.round(e/De),ct,ut),i=Be(Math.round(t/De),ct,ut),a=n*De,r=i*De,o=Math.abs(e-a),l=Math.abs(t-r);return o<l?{x:a,z:t}:{x:e,z:r}}}function rs(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function T1(s){return s.startsWith("f:")||["roofFlat","roofUnit","baseTrim","shingle","shingleBrown","wood","metalDark","metalLight","tankWhite","containerRed","containerBlue","containerGreen","containerOrange","awningRed","awningBlue","awningGreen","awningYellow"].includes(s)}function od(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.clearRect(0,0,128,128),e.translate(64,66),e.beginPath();for(let n=0;n<8;n++){const i=Math.PI/8+n*Math.PI/4;n?e.lineTo(Math.cos(i)*58,Math.sin(i)*58):e.moveTo(Math.cos(i)*58,Math.sin(i)*58)}e.closePath(),e.fillStyle="#b01f24",e.fill(),e.lineWidth=5,e.strokeStyle="#f1f0ea",e.stroke(),e.fillStyle="#f5f3ed",e.font="900 38px Arial Black, Impact, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("STOP",0,2);const t=new hr(s);return t.colorSpace=Wt,t.anisotropy=4,t}function io(s){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n={wheat:["#b08a3e","#c9a34c","#967434","#d4b05a"],pasture:["#58743a","#708a45","#49622f","#7d8f4b"],plowed:["#5b4434","#6c513d","#4b382b","#7b6049"],cotton:["#b9b7a8","#d4d0c1","#8e8d7e","#e1ddd0"],green:["#4c6b3a","#5e7f44","#3f5c31","#6c8a50"],orchard:["#4a6836","#5c7c42","#3d582d","#6a8a4c"]}[s]||["#58743a","#708a45","#49622f","#7d8f4b"],i=rs(777+s.length*31);t.fillStyle=n[0],t.fillRect(0,0,256,256);for(let a=0;a<256;a+=4)t.fillStyle=n[Math.floor(i()*n.length)],t.globalAlpha=.35+i()*.3,t.fillRect(0,a,256,1+i()*2),t.globalAlpha=1;for(let a=0;a<2200;a++)t.fillStyle=n[Math.floor(i()*n.length)],t.globalAlpha=.25,t.fillRect(i()*256,i()*256,1,2+i()*4),t.globalAlpha=1;return e}const so=new Map;function lt(s,e=.72,t=.02,n={}){const i=`${s}|${e}|${t}|${n.emissive||""}|${n.emissiveIntensity||""}`;if(so.has(i))return so.get(i);const a=new He({color:s,roughness:e,metalness:t,...n});return so.set(i,a),a}const mh=[15780261,14395773,12156760,9396035,7030063,4992800,15979188,12947304],gh=[1774608,3088663,4861984,7031338,10189384,13217930,4934475,2759444,8010532],vh=[5073802,8014667,5208668,13681838,3291717,10119996,6968452,3959924,12745290,14933714,9121590,4679050,6189642],xh=[2764859,3356477,4866872,1977412,5919559,2964271,6972766,2434603],A1=s=>nl.find(e=>e.id===s)||nl[0];function Si(s,e,t,n=10){const i=new U(new Ii(s,e,5,n),t);return i.castShadow=!0,i.receiveShadow=!1,i}function qs(s={}){const e={skin:tt(mh),hair:tt(gh),hairStyle:tt(["short","short","short","long","bun","fade"]),gender:Math.random()<.5?"m":"f",shirt:tt(vh),pants:tt(xh),shoes:1710620,sleeve:"short",role:"civilian",scale:1,build:1,accessories:{},plain:!0,...s};if(s.uniform){const J=A1(s.uniform);Object.assign(e,{shirt:J.shirt,pants:J.pants,accent:J.accent,sleeve:J.sleeve,plain:!1,role:"officer",uniform:J,accessories:{cap:!0,bodycam:!0,vest:!!J.vest,...s.accessories||{}}}),J.tie&&(e.plain=!1,e.tie=!0),J.coat&&(e.coat=!0),J.whiteShirt&&(e.shirt=15659250)}e.role==="ems"&&(e.shirt=1785195,e.pants=1581098,e.accent=14232370,e.sleeve="short",e.plain=!0),e.role==="fire"&&(e.shirt=10185262,e.pants=9067302,e.accent=14275644,e.sleeve="long",e.plain=!0),e.role==="suspect"&&(e.pants=2764083);const t=new $e;t.name="human";const n=lt(e.skin,.62,0),i=lt(e.hair,.85,0),a=lt(e.shirt,.82,0),r=lt(e.pants,.86,0),o=lt(e.shoes,.55,.05),l=lt(1382429,.6,.15),c=lt(e.accent??14267450,.4,.5),d=lt(1053206,.5,.15),u=lt(15921901,.75,0),f=e.build,h=.42*f*(e.gender==="f"?.9:1),m=.36*f*(e.gender==="f"?.95:1),g=new $e;g.position.y=.94,t.add(g);const v=new U(new ke(m,.22,.24,2,.07),r);v.position.y=.02,v.castShadow=!0,g.add(v);const p=new $e;g.add(p);const x=new U(new ke(h,.56,.25,3,.1),a);x.position.y=.37,x.castShadow=!0,p.add(x);const y=new U(new ke(h+.07,.18,.235,2,.085),a);if(y.position.y=.56,y.castShadow=!0,p.add(y),e.uniform||e.role==="officer"||e.role==="ems"||e.role==="fire"){const J=new U(new ke(m+.1,.085,.29,2,.03),d);J.position.y=.1,p.add(J);const ie=new U(new Fe(.08,.06,.03),lt(12106944,.3,.85));ie.position.set(0,.1,.145),p.add(ie);for(const Me of[-1,1]){const Ae=new U(new ke(.075,.11,.08,2,.02),d);Ae.position.set(Me*(m/2+.035),.09,.03),p.add(Ae)}if(e.role==="officer"){const Me=new U(new Fe(.055,.1,.045),l);Me.position.set(h/2-.06,.52,.14),p.add(Me);const Ae=new U(new Ye(.008,.008,.13,6),l);Ae.position.set(h/2-.06,.63,.14),p.add(Ae);const Pe=new U(new hn(.038,5),lt(14136137,.28,.9));Pe.position.set(-h*.25,.47,.131),Pe.rotation.z=Math.PI,p.add(Pe);const Z=new U(new Fe(.085,.024,.012),lt(14136137,.35,.8));Z.position.set(h*.22,.4,.132),p.add(Z);for(const re of[-1,1]){const Ee=new U(new hn(.042,12),lt(1716053,.8,0));Ee.position.set(re*(h/2+.037),.51,0),Ee.rotation.y=re*Math.PI/2,p.add(Ee)}}if(e.accessories?.bodycam){const Me=new U(new Fe(.05,.065,.035),l);Me.position.set(-h*.02,.47,.14),p.add(Me);const Ae=new U(new hn(.013,10),lt(724498,.1,.7));Ae.position.set(-h*.02,.478,.16),p.add(Ae);const Pe=new U(new hn(.004,6),lt(3211120,.4,0,{emissive:3211120,emissiveIntensity:1.5}));Pe.position.set(-h*.02+.014,.495,.1605),p.add(Pe)}}if(e.accessories?.vest||e.uniform?.vest||e.uniform?.tactical){const J=lt(e.uniform?.tactical?2370598:1449257,.9,0),ie=new U(new ke(h+.035,.43,.28,2,.07),J);ie.position.y=.39,ie.castShadow=!0,p.add(ie);const Me=new U(new Fe(.13,.035,.012),u);if(Me.position.set(0,.52,.146),p.add(Me),e.uniform?.tactical){const Ae=new U(new Fe(.1,.05,.012),c);Ae.position.set(0,.42,.147),p.add(Ae)}}if(e.highvis||e.accessories?.highvis){const J=new U(new ke(h+.02,.5,.27,2,.06),lt(14213706,.65,0,{emissive:5923602,emissiveIntensity:.35}));J.position.y=.38,p.add(J);for(const ie of[.3,.46]){const Me=new U(new Fe(h+.024,.028,.272),lt(14673640,.3,.45));Me.position.y=ie,p.add(Me)}}if(e.tie){const J=new U(new Fe(.045,.28,.02),lt(8201255,.7,0));J.position.set(0,.42,.137),p.add(J);const ie=new U(new Fe(.15,.05,.04),u);ie.position.set(0,.59,.12),p.add(ie);const Me=new U(new Fe(.025,.44,.02),u);Me.position.set(.055,.43,.138),p.add(Me)}if(e.uniform?.rain){const J=new U(new Fe(h+.03,.035,.26),lt(15002987,.3,.3,{emissive:9147422,emissiveIntensity:.5}));J.position.y=.42,p.add(J)}const _=new U(new Ye(.062,.072,.11,10),n);_.position.y=.68,p.add(_);const M=new $e;M.position.y=.82,p.add(M);const E=new U(new wt(.112,18,14),n);E.scale.set(.93,1.12,1),E.castShadow=!0,M.add(E);const R=new U(new wt(.085,14,10),n);R.scale.set(.95,.76,1),R.position.set(0,-.07,.018),M.add(R);const P=new U(new wt(.021,8,6),n);P.scale.set(.8,1.15,1.25),P.position.set(0,-.012,.112),M.add(P);for(const J of[-1,1]){const ie=new U(new wt(.025,8,6),n);ie.scale.set(.45,1,.7),ie.position.set(J*.106,-.01,0),M.add(ie);const Me=new U(new wt(.012,8,6),lt(1709072,.35,0));Me.position.set(J*.039,.014,.101),M.add(Me);const Ae=new U(new Fe(.036,.007,.01),i);Ae.position.set(J*.039,.038,.102),Ae.rotation.z=-J*.1,M.add(Ae)}if(e.hairStyle!=="bald"){const J=new U(new wt(.119,16,10,0,Math.PI*2,0,Math.PI*.58),i);if(J.scale.set(.95,1.1,1.02),J.position.set(0,.012,-.004),J.castShadow=!0,M.add(J),e.hairStyle!=="fade"){const ie=new U(new wt(.1,12,8),i);ie.scale.set(.95,.95,.65),ie.position.set(0,-.025,-.05),M.add(ie)}if(e.hairStyle==="long"||e.gender==="f"){const ie=new U(new ke(.21,.3,.12,2,.055),i);ie.position.set(0,-.12,-.06),ie.castShadow=!0,M.add(ie)}if(e.hairStyle==="bun"){const ie=new U(new wt(.06,10,8),i);ie.position.set(0,.04,-.125),M.add(ie)}}if(e.accessories?.cap&&e.role==="officer"){const J=lt(1188154,.8,0),ie=new U(new Ye(.16,.118,.075,16),J);ie.position.y=.115,ie.castShadow=!0,M.add(ie);const Me=new U(new Ye(.165,.16,.022,16),J);Me.position.y=.158,M.add(Me);const Ae=new U(new ke(.19,.016,.115,2,.025),lt(66e4,.3,.05));Ae.position.set(0,.092,.14),Ae.rotation.x=.12,M.add(Ae);const Pe=new U(new Ye(.122,.122,.028,16),lt(13938239,.35,.6));Pe.position.y=.088,M.add(Pe);const Z=new U(new hn(.024,6),lt(14136137,.28,.9));Z.position.set(0,.128,.152),M.add(Z)}if(e.accessories?.sunglasses){const J=lt(724240,.12,.65);for(const Me of[-1,1]){const Ae=new U(new ke(.052,.032,.014,2,.01),J);Ae.position.set(Me*.042,.018,.107),M.add(Ae)}const ie=new U(new Fe(.036,.008,.01),lt(2237738,.3,.7));ie.position.set(0,.023,.112),M.add(ie)}if(e.hatStyle==="cowboy"){const J=new U(new Ye(.105,.14,.13,12),lt(4009248,.8,0));J.position.y=.14,M.add(J);const ie=new U(new Ye(.23,.23,.018,20),lt(4009248,.8,0));ie.position.y=.085,M.add(ie)}if(e.hatStyle==="beanie"||e.hatStyle==="hardhat"){const J=lt(e.hatStyle==="hardhat"?14921772:3951194,.8,0),ie=new U(new wt(.123,14,8,0,Math.PI*2,0,Math.PI*.55),J);if(ie.position.y=.035,ie.scale.set(.96,1.1,1.02),M.add(ie),e.hatStyle==="hardhat"){const Me=new U(new Ye(.15,.15,.015,16),J);Me.position.y=.045,M.add(Me)}}const b=J=>{const ie=new $e;if(ie.position.set(J*(h/2+.055),.56,0),p.add(ie),e.sleeve==="short"&&!e.coat){const Pe=Si(.068,.15,a);Pe.position.y=-.12,ie.add(Pe);const Z=Si(.055,.12,n);Z.position.y=-.25,ie.add(Z)}else{const Pe=Si(.068,.2,a);Pe.position.y=-.17,ie.add(Pe);const Z=new U(new Ye(.073,.07,.035,10),c);Z.position.y=-.37,ie.add(Z)}const Me=new $e;if(Me.position.y=-.34,ie.add(Me),e.sleeve==="short"&&!e.coat){const Pe=Si(.052,.21,n);Pe.position.y=-.14,Me.add(Pe)}else{const Pe=Si(.055,.2,a);Pe.position.y=-.14,Me.add(Pe);const Z=new U(new Ye(.057,.055,.03,10),c);Z.position.y=-.27,Me.add(Z)}const Ae=new U(new wt(.055,10,8),e.accessories?.gloves?l:n);return Ae.scale.set(.85,1.1,.72),Ae.position.y=-.32,Me.add(Ae),{arm:ie,elbow:Me,hand:Ae}},S=b(-1),A=b(1);A.arm.rotation.z=.07,S.arm.rotation.z=-.07;const L=J=>{const ie=new $e;ie.position.set(J*.115,0,0),g.add(ie);const Me=Si(.088,.27,r);Me.position.y=-.215,ie.add(Me);const Ae=new $e;Ae.position.y=-.44,ie.add(Ae);const Pe=Si(.068,.27,r);Pe.position.y=-.21,Ae.add(Pe);const Z=new U(new ke(.11,.09,.275,2,.035),o);return Z.position.set(0,-.415,.065),Z.castShadow=!0,Ae.add(Z),{leg:ie,knee:Ae}},z=L(1),G=L(-1),N=new $e;for(const J of[-1,1]){const ie=new U(new Ms(.045,.013,6,12),lt(12962252,.25,.9));ie.position.x=J*.055,ie.rotation.x=Math.PI/2,N.add(ie)}const O=new U(new Ye(.009,.009,.06,6),lt(12962252,.25,.9));O.rotation.z=Math.PI/2,N.add(O),N.position.set(0,.08,-.17),N.visible=!1,p.add(N);const $=new $e,W=new U(new ke(.035,.05,.2,2,.012),lt(2369581,.35,.55));W.position.z=.09,$.add(W);const ae=new U(new ke(.036,.12,.055,2,.014),lt(1711393,.7,.1));ae.position.set(0,-.075,-0),ae.rotation.x=-.22,$.add(ae),$.position.set(0,-.36,.05),$.visible=!1,S.elbow.add($),t.scale.setScalar(e.scale),t.traverse(J=>{J.isMesh&&(J.frustumCulled=!0,J.isInstancedMesh||(J.castShadow=J.castShadow!==!1&&e.scale>.75))});const fe={root:t,hips:g,torso:p,head:M,armL:A.arm,armR:S.arm,elbowL:A.elbow,elbowR:S.elbow,legL:z.leg,legR:G.leg,kneeL:z.knee,kneeR:G.knee,cuffs:N,pistol:$,handR:S.hand,handL:A.hand};return t.userData={rig:fe,human:!0,phase:Math.random()*6,mode:"idle",look:e,height:1.8*e.scale},C1(t,"idle"),t}function C1(s,e){s.userData.mode=e;const t=s.userData.rig;t.cuffs.visible=!1,t.pistol.visible=!1}function Pn(s,e,t=0,n){const i=s.userData,a=i.rig,r=n||i.mode||"idle";if(!a)return;i.phase+=e*(r==="run"?11.5:r==="walk"?6.4:1.2)*Math.max(.35,Math.min(t/1.4,2.2));const o=i.phase,l=performance.now()*.001;if(a.torso.rotation.set(0,0,0),a.head.rotation.set(0,0,0),a.hips.position.y=.94,a.hips.rotation.set(0,0,0),a.armL.rotation.set(0,0,.07),a.armR.rotation.set(0,0,-.07),a.elbowL.rotation.set(0,0,0),a.elbowR.rotation.set(0,0,0),a.legL.rotation.set(0,0,0),a.legR.rotation.set(0,0,0),a.kneeL.rotation.set(0,0,0),a.kneeR.rotation.set(0,0,0),a.head.position.y=.82,a.cuffs.visible=!1,a.pistol.visible=!1,r==="walk"||r==="run"){const c=r==="run",d=c?.92:.52,u=c?1:.48,f=c?.95:.55;a.legL.rotation.x=-Math.sin(o)*d,a.legR.rotation.x=Math.sin(o)*d,a.kneeL.rotation.x=Math.max(0,Math.sin(o-.9))*f+.06,a.kneeR.rotation.x=Math.max(0,Math.sin(o-.9+Math.PI))*f+.06,a.armL.rotation.x=Math.sin(o)*u,a.armR.rotation.x=-Math.sin(o)*u,a.elbowL.rotation.x=-.25-Math.max(0,Math.sin(o))*(c?.75:.35),a.elbowR.rotation.x=-.25-Math.max(0,-Math.sin(o))*(c?.75:.35),a.torso.rotation.x=c?-.16:-.045,a.torso.rotation.y=Math.sin(o)*.07,a.hips.position.y=.94+Math.abs(Math.sin(o))*(c?.045:.022)-(c?.02:0),a.head.rotation.x=c?.1:.02}else r==="sit"?(a.hips.position.y=.55,a.legL.rotation.x=-1.45,a.legR.rotation.x=-1.45,a.kneeL.rotation.x=1.35,a.kneeR.rotation.x=1.35,a.torso.rotation.x=.05,a.armL.rotation.x=-.35,a.armR.rotation.x=-.35,a.elbowL.rotation.x=-.85,a.elbowR.rotation.x=-.85,i.look?.phone&&(a.armR.rotation.x=-.95,a.armR.rotation.z=.25,a.elbowR.rotation.x=-1.25,a.head.rotation.x=.35,a.head.rotation.y=.1)):r==="drive"?(a.hips.position.y=.56,a.legL.rotation.x=-1.15,a.legR.rotation.x=-1.15,a.kneeL.rotation.x=1.15,a.kneeR.rotation.x=1.15,a.armL.rotation.x=-1,a.armR.rotation.x=-1,a.elbowL.rotation.x=-.55,a.elbowR.rotation.x=-.55):r==="talk"?(a.armR.rotation.x=-.55+Math.sin(l*3.5)*.18,a.armR.rotation.z=-.35,a.elbowR.rotation.x=-1.15-Math.sin(l*2.2)*.25,a.armL.rotation.x=-.18,a.elbowL.rotation.x=-.55,a.torso.rotation.y=Math.sin(l*1.3)*.09,a.head.rotation.y=Math.sin(l*1.7)*.15,a.head.rotation.x=Math.sin(l*2.3)*.05,a.head.position.y=.82+Math.sin(l*2)*.004):r==="phone"?(a.armR.rotation.x=-1.9,a.armR.rotation.z=.35,a.elbowR.rotation.x=-1.55,a.head.rotation.x=.22,a.head.rotation.y=.12,a.armL.rotation.x=.08,a.elbowL.rotation.x=-.25,a.torso.rotation.x=.03+Math.sin(l*1.1)*.01,a.hips.rotation.z=Math.sin(l*.7)*.015):r==="cuffed"?(a.cuffs.visible=!0,a.armL.rotation.x=.65,a.armL.rotation.z=-.15,a.armR.rotation.x=.65,a.armR.rotation.z=.15,a.elbowL.rotation.x=.95,a.elbowR.rotation.x=.95,a.torso.rotation.x=.13,a.head.rotation.x=-.05,a.legL.rotation.x=Math.sin(l*1.2)*.04,a.hips.position.y=.92):r==="cuffed_sit"?(a.cuffs.visible=!0,a.hips.position.y=.55,a.legL.rotation.x=-1.45,a.legR.rotation.x=-1.45,a.kneeL.rotation.x=1.35,a.kneeR.rotation.x=1.35,a.armL.rotation.x=.55,a.armR.rotation.x=.55,a.elbowL.rotation.x=.95,a.elbowR.rotation.x=.95,a.torso.rotation.x=.1):r==="aim"?(a.pistol.visible=!0,a.armR.rotation.x=-1.5,a.armR.rotation.z=.05,a.elbowR.rotation.x=-.1,a.armL.rotation.x=-1.35,a.armL.rotation.z=-.35,a.elbowL.rotation.x=-.45,a.torso.rotation.y=.12,a.legL.rotation.x=-.12,a.legR.rotation.x=.12):r==="cpr"?(a.hips.position.y=.66,a.torso.rotation.x=-.35,a.legL.rotation.x=-1.15,a.legR.rotation.x=-1.15,a.kneeL.rotation.x=1.9,a.kneeR.rotation.x=1.9,a.armL.rotation.x=-1.35+Math.sin(l*7)*.16,a.armR.rotation.x=-1.35+Math.sin(l*7)*.16,a.elbowL.rotation.x=-.15,a.elbowR.rotation.x=-.15):r==="wave"?(a.armR.rotation.x=-.2,a.armR.rotation.z=-2.3+Math.sin(l*5)*.25,a.elbowR.rotation.x=-.25,a.head.rotation.y=Math.sin(l*1.3)*.1):r==="run_away"?(a.legL.rotation.x=-Math.sin(o*1.3)*1,a.legR.rotation.x=Math.sin(o*1.3)*1,a.kneeL.rotation.x=Math.max(0,Math.sin(o*1.3-.8))*1.1,a.kneeR.rotation.x=Math.max(0,Math.sin(o*1.3-.8+Math.PI))*1.1,a.armL.rotation.x=Math.sin(o*1.3)*1.1,a.armR.rotation.x=-Math.sin(o*1.3)*1.1,a.elbowL.rotation.x=-1,a.elbowR.rotation.x=-1,a.torso.rotation.x=-.22):(a.hips.position.y=.94+Math.sin(l*1.8)*.004,a.torso.rotation.x=Math.sin(l*1.8)*.012,a.armL.rotation.x=Math.sin(l*1.3)*.035,a.armR.rotation.x=-Math.sin(l*1.3)*.035,a.elbowL.rotation.x=-.16,a.elbowR.rotation.x=-.16,a.head.rotation.y=Math.sin(l*.55)*.22,a.head.rotation.x=Math.sin(l*.8)*.03,a.legL.rotation.x=.02,a.legR.rotation.x=-.02);i.look?.phone&&r==="idle"&&(a.armR.rotation.x=-1.05,a.armR.rotation.z=.25,a.elbowR.rotation.x=-1.25,a.head.rotation.x=.42,a.head.rotation.y=Math.sin(l*.5)*.12,a.armL.rotation.x=-.45,a.elbowL.rotation.x=-.9)}function lr(s={}){const e=tt(["casual","casual","casual","business","worker","student","senior","athletic"]),t={skin:tt(mh),hair:tt(gh),hairStyle:tt(["short","short","short","long","bun","fade","bald"]),gender:Math.random()<.5?"m":"f",shirt:tt(vh),pants:tt(xh),sleeve:Math.random()<.65?"short":"long",role:"civilian",build:.94+Math.random()*.16,scale:.93+Math.random()*.13,accessories:{},hatStyle:Math.random()<.16?tt(["cowboy","beanie","hardhat"]):null};return e==="business"&&(t.shirt=tt([15000024,10335692,14141357,15790316]),t.tie=Math.random()<.6,t.sleeve="long",t.pants=tt([2370358,3882823]),t.hairStyle=tt(["short","fade","bun"])),e==="worker"&&(t.shirt=tt([14060078,14275644,3562882]),t.accessories={highvis:Math.random()<.5},t.hatStyle=Math.random()<.5?"hardhat":null,t.sleeve="long",t.pants=tt([3820124,4866872,3095345])),e==="athletic"&&(t.shirt=tt([12728882,3109816,3904856,14737628]),t.pants=tt([2237997,5331302]),t.sleeve="short",t.scale+=.02),e==="senior"&&(t.hair=tt([13224393,14210250,10130828]),t.hairStyle=tt(["short","bald","bun"]),t.scale=.9+Math.random()*.05,t.shirt=tt([10129275,8095639,12035471,7243120]),t.sleeve="long"),{...t,...s}}const cr=[{id:"hq_lot",name:"HCP Headquarters — Patrol Lot",address:"1201 Justice Way",x:-150,z:-196,district:"station",tags:["station","parking"]},{id:"hq_front",name:"HCP Headquarters — Front Plaza",address:"1200 Justice Way",x:-168,z:-180,district:"station",tags:["station","public"]},{id:"hospital",name:"Memorial Medical Center — ER",address:"4400 Fannin Park Dr",x:138,z:-182,district:"hospital",tags:["medical","hospital","parking"]},{id:"school",name:"Sam Houston High School",address:"2100 Heights Blvd",x:-278,z:-166,district:"school",tags:["school","public","parking"]},{id:"park",name:"Discovery Green Park",address:"1500 McKinney Ave",x:-166,z:48,district:"park",tags:["park","public","animal"]},{id:"park2",name:"Buffalo Bayou Trail",address:"Buffalo Bayou Greenway",x:-28,z:286,district:"riverpark",tags:["park","animal","missing","welfare"]},{id:"river2",name:"Bayou Crossing Bridge",address:"Main St at Buffalo Bayou",x:22,z:276,district:"riverpark",tags:["park","animal","missing","welfare","highway"]},{id:"mall",name:"Lone Star Mall — South Lot",address:"5900 Gulf Freeway Plaza",x:292,z:94,district:"mall",tags:["commercial","shopping","parking"]},{id:"mall2",name:"Lone Star Mall — Food Court",address:"5900 Gulf Freeway Plaza",x:264,z:86,district:"mall",tags:["commercial","shopping","parking"]},{id:"gas",name:"Lone Star Fuel & Go",address:"3100 Kirby Dr",x:286,z:-70,district:"gas",tags:["commercial","gas","parking"]},{id:"fastfood",name:"Burger Barn — Drive Thru",address:"3200 Hillcroft Ave",x:286,z:196,district:"fastfood",tags:["commercial","food","parking"]},{id:"hotel",name:"Hotel Houstonian",address:"6100 Main St",x:398,z:60,district:"hotel",tags:["commercial","hotel"]},{id:"apartments",name:"Bayou Oaks Apartments — Leasing",address:"7800 Westheimer Oaks",x:292,z:-278,district:"apartments",tags:["residential","parking","apartments"]},{id:"market",name:"Lone Star Market",address:"6300 Weslayan St",x:404,z:-44,district:"market",tags:["commercial","shopping","parking"]},{id:"autoshop",name:"Gulf Coast Auto Center",address:"6400 Bissonnet St",x:404,z:196,district:"autoshop",tags:["commercial","industrial","parking"]},{id:"firestation",name:"Fire Station 14",address:"2800 Yale St",x:-284,z:172,district:"firestation",tags:["fire","public"]},{id:"construction",name:"Downtown Construction Zone",address:"900 Capitol St",x:22,z:164,district:"construction",tags:["construction","downtown"]},{id:"downtown1",name:"Congress & Main Plaza",address:"1000 Congress Ave",x:88,z:-92,district:"downtown",tags:["downtown","commercial","public"]},{id:"downtown2",name:"Market Square Tower",address:"800 Travis St",x:-67,z:-146,district:"downtown",tags:["downtown","commercial"]},{id:"downtown3",name:"Jones Plaza",address:"600 Louisiana St",x:98,z:140,district:"downtown",tags:["downtown","public","parking"]},{id:"downtown4",name:"Theater District",address:"500 Texas Ave",x:16,z:184,district:"downtown",tags:["downtown","public"]},{id:"downtown5",name:"Main Street Square",address:"900 Main St",x:68,z:-32,district:"downtown",tags:["downtown","public","commercial"]},{id:"downtown6",name:"Heritage Plaza",address:"1100 Walker St",x:-92,z:74,district:"downtown",tags:["downtown","public"]},{id:"downtown7",name:"Commerce Towers",address:"1400 Commerce St",x:172,z:92,district:"downtown",tags:["downtown","commercial"]},{id:"downtown8",name:"Capitol Lofts",address:"700 Capitol St",x:12,z:-88,district:"downtown",tags:["downtown","residential"]},{id:"res1",name:"Oak Forest Drive",address:"4102 Oak Forest Dr",x:-282,z:-292,district:"residential",tags:["residential","neighborhood"]},{id:"res2",name:"Heights Boulevard",address:"2718 Heights Blvd",x:-62,z:-300,district:"residential",tags:["residential","neighborhood"]},{id:"res3",name:"Garden Oaks Lane",address:"1510 Garden Oaks Ln",x:-182,z:-420,district:"residential",tags:["residential","neighborhood"]},{id:"res4",name:"Timbergrove Court",address:"3306 Timbergrove Ct",x:62,z:-420,district:"residential",tags:["residential","neighborhood"]},{id:"sub1",name:"Cinco Ranch Drive",address:"9102 Cinco Park Dr",x:300,z:-402,district:"suburban",tags:["suburban","residential","neighborhood"]},{id:"sub2",name:"Copperfield Place",address:"8400 Copperfield Pl",x:420,z:-282,district:"suburban",tags:["suburban","residential","neighborhood"]},{id:"ind1",name:"Ship Channel Logistics",address:"8200 Clinton Dr",x:62,z:404,district:"industrial",tags:["industrial","parking"]},{id:"ind2",name:"Bayport Warehouse Row",address:"9100 Bayport Blvd",x:-62,z:420,district:"industrial",tags:["industrial","parking"]},{id:"ind3",name:"Manchester Rail Yard",address:"7400 Manchester St",x:297,z:404,district:"industrial",tags:["industrial","parking"]},{id:"ind4",name:"Greenspoint Industrial Park",address:"12100 North Fwy",x:420,z:404,district:"industrial",tags:["industrial","parking"]},{id:"ind5",name:"Katy Rd. Industrial",address:"5600 Katy Rd",x:-302,z:404,district:"industrial",tags:["industrial","parking"]},{id:"ind6",name:"Aldine Westfield Yard",address:"14200 Aldine Westfield",x:-182,z:420,district:"industrial",tags:["industrial","parking"]},{id:"beltway",name:"Beltway 8 — Shoulder",address:"Beltway 8 Southbound",x:462,z:-118,district:"commercial",tags:["highway","roadside"]},{id:"beltway2",name:"Beltway 8 — Northbound",address:"Beltway 8 Northbound",x:-462,z:122,district:"industrial",tags:["highway","roadside"]},{id:"beltway3",name:"Beltway 8 — Westbound",address:"Beltway 8 Westbound",x:120,z:462,district:"industrial",tags:["highway","roadside"]},{id:"farm1",name:"Meyerland Farm Road",address:"16800 County Road 12",x:-566,z:-236,district:"rural",tags:["rural","farm","roadside","animal"]},{id:"farm2",name:"Cypress Creek Farm Road",address:"19200 Cypress Creek Rd",x:126,z:-566,district:"rural",tags:["rural","farm","roadside","animal"]},{id:"farm3",name:"Tomball Country Lane",address:"22400 Tomball Pkwy",x:-566,z:366,district:"rural",tags:["rural","farm","roadside"]},{id:"farm4",name:"Baytown Dairy Road",address:"18100 Baytown Farm Rd",x:566,z:236,district:"rural",tags:["rural","farm","roadside","animal"]},{id:"farm5",name:"Humble Woods Road",address:"20500 Humble Woods Rd",x:366,z:-566,district:"rural",tags:["rural","woodland","roadside"]},{id:"farm6",name:"Pasadena Oil Road",address:"17400 Red Bluff Rd",x:566,z:6,district:"rural",tags:["rural","roadside","industrial"]}],R1=[{id:"suspicious",title:"Suspicious Activity",code:"10-31",priority:3,kind:"interview",desc:"Reporting party observed a person lingering around parked vehicles and checking door handles.",caller:"Concerned resident",tags:["downtown","commercial","parking","residential","suburban"],evidence:"Fresh pry marks on vehicle door",cctv:.65,xp:110,theme:"suspicious"},{id:"noise",title:"Noise Complaint",code:"10-16",priority:3,kind:"disturbance",desc:"Loud music and shouting coming from a nearby property. Caller says it has been going on for two hours.",caller:"Neighbor",tags:["residential","apartments","suburban","park","downtown"],evidence:"",cctv:0,xp:90,theme:"noise",arrest:!1},{id:"accident",title:"Minor Traffic Accident",code:"10-50",priority:2,kind:"accident",desc:"Two-vehicle collision at the intersection. No injuries reported, vehicles are blocking a lane.",caller:"Motorist",tags:["downtown","commercial","highway","suburban","roadside"],evidence:"Debris and paint transfer",cctv:.5,xp:170,theme:"accident"},{id:"disabled",title:"Disabled Vehicle",code:"10-46",priority:3,kind:"vehicle",desc:"Motorist with a flat tire and no spare is stopped on the shoulder. Requesting assistance.",caller:"Stranded motorist",tags:["highway","roadside","rural","commercial","industrial"],evidence:"",cctv:0,xp:95,theme:"disabled"},{id:"shoplifting",title:"Shoplifting in Progress",code:"10-32",priority:2,kind:"shoplift",desc:"Loss prevention is holding a subject who concealed merchandise and attempted to leave the store.",caller:"Store manager",tags:["shopping","commercial","gas"],evidence:"Recovered merchandise with security tags",cctv:.9,xp:180,theme:"shoplift",arrest:!0,arrestChance:.75},{id:"burglary",title:"Residential Burglary Report",code:"10-30",priority:2,kind:"alarm",desc:"Homeowner returned to find a rear window forced open and electronics missing.",caller:"Homeowner",tags:["residential","suburban","apartments"],evidence:"Muddy footprint below rear window",cctv:.55,xp:200,theme:"burglary"},{id:"missing",title:"Missing Person Report",code:"10-57",priority:2,kind:"lost",desc:"Adult family member has not returned home and is not answering their phone. Last seen walking near the park.",caller:"Family member",tags:["residential","suburban","park","downtown","missing"],evidence:"Abandoned phone on park bench",cctv:.35,xp:190,theme:"missing"},{id:"welfare",title:"Welfare Check",code:"10-96",priority:2,kind:"welfare",desc:"Caller has not heard from an elderly relative in three days. Mail is piling up and the door is unanswered.",caller:"Concerned relative",tags:["residential","suburban","apartments","downtown","park"],evidence:"",cctv:0,xp:130,theme:"welfare"},{id:"disturbance",title:"Disturbance Call",code:"10-17",priority:2,kind:"disturbance",desc:"Two people arguing loudly outside a business. Caller says one of them knocked over a sign.",caller:"Passerby",tags:["commercial","downtown","food","gas","park","public"],evidence:"Broken sign stand",cctv:.5,xp:150,theme:"disturbance",arrest:!1},{id:"medical",title:"Medical Assistance",code:"10-52",priority:1,kind:"medical",desc:"Person experiencing chest pain and shortness of breath. Bystander requesting police and EMS response.",caller:"Bystander",tags:["downtown","park","commercial","parking","public","gas"],evidence:"",cctv:0,xp:180,theme:"medical",ems:!0},{id:"domestic",title:"Domestic Disturbance",code:"10-16D",priority:1,kind:"domestic",desc:"Third-party caller reports shouting and sounds of a struggle from an apartment. No weapons seen.",caller:"Neighbor",tags:["residential","apartments","suburban"],evidence:"Overturned chair near doorway",cctv:0,xp:230,theme:"domestic",arrest:!0,arrestChance:.55,ems:!1},{id:"roadrage",title:"Road Rage Incident",code:"10-71",priority:2,kind:"traffic",desc:"Two drivers are out of their vehicles yelling at each other after a near-miss. Traffic is backing up.",caller:"Motorist",tags:["highway","roadside","commercial","downtown"],evidence:"Scratched bumper paint transfer",cctv:.4,xp:175,theme:"roadrage",arrest:!1},{id:"reckless",title:"Reckless Driving",code:"10-71R",priority:2,kind:"traffic",desc:"Vehicle weaving through traffic at high speed and running red lights. Caller followed at a distance.",caller:"Motorist",tags:["highway","roadside","downtown","commercial"],evidence:"",cctv:.45,xp:185,theme:"reckless",arrest:!0,arrestChance:.35},{id:"parking",title:"Parking Complaint",code:"10-25",priority:3,kind:"parking",desc:"Vehicle parked in a fire lane and blocking a business entrance. Owner cannot be located.",caller:"Business owner",tags:["commercial","shopping","downtown","apartments","gas"],evidence:"Fire lane signage photograph",cctv:0,xp:85,theme:"parking"},{id:"carthief",title:"Vehicle Theft Report",code:"10-51",priority:2,kind:"interview",desc:"Owner reports their pickup truck was taken overnight from the parking lot. Broken glass found nearby.",caller:"Vehicle owner",tags:["parking","apartments","commercial","industrial","residential","suburban"],evidence:"Broken tempered glass near parking stall",cctv:.8,xp:210,theme:"carthief"},{id:"commercial_alarm",title:"Commercial Alarm",code:"10-91C",priority:2,kind:"alarm",desc:"Audible burglary alarm at a closed business. Motion sensor tripped at the rear entrance.",caller:"Alarm monitoring center",tags:["commercial","shopping","industrial","gas","market"],evidence:"Pried rear service door",cctv:.85,xp:190,theme:"alarm"},{id:"residential_alarm",title:"Residential Alarm",code:"10-91R",priority:2,kind:"alarm",desc:"Home security alarm activated. Homeowner is out of town and cannot verify the property.",caller:"Alarm monitoring center",tags:["residential","suburban","apartments"],evidence:"Open side gate latch",cctv:.35,xp:155,theme:"alarm"},{id:"public_disturbance",title:"Public Disturbance",code:"10-18",priority:2,kind:"disturbance",desc:"Group of individuals shouting and pushing each other in a public plaza. Crowd is gathering.",caller:"Security officer",tags:["park","downtown","public","shopping","food"],evidence:"",cctv:.65,xp:165,theme:"disturbance",arrest:!1},{id:"lost_child",title:"Lost Child",code:"10-57C",priority:1,kind:"lostchild",desc:"Parent cannot find their 7-year-old child near the playground. Child was wearing a blue jacket.",caller:"Parent",tags:["park","shopping","commercial","public","downtown"],evidence:"Child-sized backpack near fountain",cctv:.6,xp:240,theme:"lostchild"},{id:"animal",title:"Animal-Related Call",code:"10-63",priority:3,kind:"animal",desc:"Loose, frightened dog running near traffic. Caller is concerned the animal will be struck.",caller:"Passerby",tags:["park","residential","suburban","rural","roadside","animal"],evidence:"",cctv:0,xp:105,theme:"animal"},{id:"major_collision",title:"Major Vehicle Collision",code:"10-50M",priority:1,kind:"major",desc:"Multi-vehicle collision with injuries. One lane blocked, fluids leaking. EMS and Fire en route.",caller:"Emergency caller",tags:["highway","roadside","downtown","commercial","roadside"],evidence:"Glass debris and fluid trail",cctv:.6,xp:320,theme:"major",ems:!0,fire:!0},{id:"serious_medical",title:"Serious Medical Emergency",code:"10-52A",priority:1,kind:"medical",desc:"Unresponsive adult, bystander performing CPR. Paramedics requested Code 3.",caller:"Bystander",tags:["park","commercial","parking","downtown","public","gas","industrial"],evidence:"",cctv:0,xp:260,theme:"medical",ems:!0,cpr:!0},{id:"fire_assist",title:"Fire — Police Assistance",code:"10-92",priority:1,kind:"fire",desc:"Structure fire with smoke visible. Fire department responding; officers requested for scene security and evacuation.",caller:"Fire dispatch",tags:["industrial","commercial","residential","downtown","parking"],evidence:"Burnt electrical junction box",cctv:.3,xp:300,theme:"fire",fire:!0,ems:!0},{id:"highway_obstruction",title:"Highway Obstruction",code:"10-41",priority:1,kind:"traffic",desc:"Disabled truck shedding cargo across two lanes of the beltway. Hazardous to traffic.",caller:"Truck driver",tags:["highway","roadside"],evidence:"Loose cargo straps in roadway",cctv:.25,xp:220,theme:"obstruction",arrest:!1},{id:"missing_vulnerable",title:"Missing Vulnerable Person",code:"10-57V",priority:1,kind:"lost",desc:"Adult with dementia wandered away from an assisted living facility two hours ago. Last seen near the bayou.",caller:"Caregiver",tags:["park","missing","residential","suburban","apartments"],evidence:"Facility wristband found on trail",cctv:.55,xp:280,theme:"missing",ems:!0},{id:"dangerous_driving",title:"Dangerous Driving Report",code:"10-71D",priority:1,kind:"traffic",desc:"Vehicle driving on the wrong side of the road and striking cones. Caller reports erratic lane changes.",caller:"Motorist",tags:["highway","roadside","downtown","commercial"],evidence:"Fresh paint scrape on guardrail",cctv:.4,xp:250,theme:"reckless",arrest:!0,arrestChance:.6},{id:"large_disturbance",title:"Large Public Disturbance",code:"10-18L",priority:1,kind:"disturbance",desc:"Crowd of approximately 30 people involved in a fight in the street. Multiple callers reporting.",caller:"Multiple callers",tags:["downtown","park","public","commercial"],evidence:"Discarded event wristbands",cctv:.7,xp:310,theme:"disturbance",arrest:!0,arrestChance:.55,ems:!0},{id:"evacuation",title:"Emergency Evacuation Support",code:"10-99",priority:1,kind:"major",desc:"Gas leak reported near a public venue. Officers requested to assist with evacuation and perimeter control.",caller:"Fire dispatch",tags:["downtown","commercial","public","parking","industrial"],evidence:"Gas odor near utility vault",cctv:0,xp:300,theme:"evacuation",fire:!0,ems:!0},{id:"officer_assist",title:"Officer Assistance Requested",code:"10-99A",priority:1,kind:"officer",desc:"Nearby unit is out with an uncooperative subject and requesting backup on scene.",caller:"Unit 2A-19",tags:["downtown","commercial","residential","highway","industrial","parking"],evidence:"",cctv:.3,xp:270,theme:"backup",arrest:!0,arrestChance:.5},{id:"multi_agency",title:"Multi-Agency Emergency Response",code:"10-99M",priority:1,kind:"major",desc:"Hazmat incident at a warehouse. Fire, EMS and police command elements responding. Establish command and secure scene.",caller:"Emergency operations",tags:["industrial","parking","highway"],evidence:"Unlabeled chemical drum near loading dock",cctv:.45,xp:340,theme:"hazmat",fire:!0,ems:!0}],P1=["James","Maria","Marcus","Aaliyah","Ethan","Sofia","Darnell","Emily","Hector","Grace","Tyrone","Priya","Caleb","Nia","Mateo","Hannah","Omar","Lily","Andre","Keisha","Cody","Jasmine","Derek","Elena","Malik","Ruby","Travis","Imani","Javier","Chloe","Nolan","Tanya","Rafael","Brooke","Xavier","Maya","Colton","Destiny","Victor","Naomi"],I1=["Bennett","Carter","Ramirez","Nguyen","Brooks","Foster","Delgado","Hayes","Hughes","Jenkins","Coleman","Patel","Sanders","Price","Morales","Reed","Bailey","Rivera","Griffin","Howard","Ward","Cooper","Torres","Peterson","Gray","James","Watson","Kelly","Ortiz","Murphy","Long","Washington","Hughes","Alvarez","Simmons","Flores","Bishop","Soto","Mendez","Boyd"],Hs=["Congress Ave","Main St","Travis St","Milam St","Louisiana St","San Jacinto St","Fannin St","Walker St","McKinney St","Lamar St","Dallas St","Clay St","Bell St","Leeland St","Pease St","Jefferson St","Webster St","Humble St"],yh=[["Lone Star","Ranger"],["Gulf","Pilot"],["Bayou","Cruiser"],["Cypress","Titan"],["Brazos","Mustang X"],["Trinity","Vista"],["Sabine","Metro"],["Pecos","Hauler"],["Comal","Sprinter"],["Pedernales","Classic"]],L1=[13619926,2303789,9051940,1850982,7172987,2968120,12165754,15263199,7285644,12082204,3576218,4869975],_h=[{id:"speeding",label:"Speeding — 52 mph in a 35 mph zone",fine:210,points:2},{id:"redlight",label:"Ran a red traffic signal",fine:185,points:2},{id:"stop_sign",label:"Failure to stop at stop sign",fine:140,points:1},{id:"lane_change",label:"Unsafe lane change",fine:125,points:1},{id:"registration",label:"Expired registration",fine:115,points:0},{id:"equipment",label:"Defective vehicle equipment",fine:95,points:0},{id:"reckless",label:"Reckless driving",fine:320,points:4},{id:"distracted",label:"Distracted driving — handheld device",fine:150,points:1},{id:"improper_turn",label:"Improper turn",fine:120,points:1},{id:"parking",label:"Illegal parking in fire lane",fine:75,points:0}],D1=[{id:"speeding",label:"Speeding"},{id:"redlight",label:"Ran red light"},{id:"parking",label:"Illegal parking"},{id:"lane_change",label:"Unsafe lane change"},{id:"stop_sign",label:"Failure to stop"},{id:"registration",label:"Expired registration"},{id:"equipment",label:"Equipment violation"},{id:"reckless",label:"Reckless driving"},{id:"distracted",label:"Distracted driving"},{id:"improper_turn",label:"Improper turn"}],Ll="hcp_patrol_save_v1",Kn=840,Ja=1200;function ol(){return{version:1,name:"Officer J. Carter",xp:0,money:500,division:"patrol",vehicleId:"patrol_sedan",uniform:"patrol_short",accessories:{cap:!0,bodycam:!0},k9:{adopted:!1,name:"Rex",breed:"shepherd",bond:40,mood:80,energy:80},achievements:[],stats:{calls:0,stops:0,citations:0,arrests:0,evidence:0,shifts:0,casesClosed:0,promotions:0,distance:0,xpTotal:0,rangePassed:0},settings:{...Bv},shift:{number:1,active:!1,clock:Kn,elapsed:0,earned:0,xpEarned:0,callsDone:0,stopsDone:0,citations:0,arrests:0},records:{calls:[],citations:[],arrests:[],bookings:[],evidence:[],stops:[]},cases:[],history:[],session:null,counters:{call:0,case:0,evidence:0,citation:0,arrest:0}}}function k1(s,e){if(!e||typeof e!="object")return s;const t={...s};for(const n of["name","xp","money","division","vehicleId","uniform"])e[n]!==void 0&&typeof e[n]==typeof s[n]&&(t[n]=e[n]);for(const n of["accessories","k9","stats","settings","shift","records","cases","counters"])e[n]&&typeof e[n]=="object"&&(Array.isArray(s[n])?t[n]=Array.isArray(e[n])?e[n]:s[n]:t[n]={...s[n],...e[n]});t.history=Array.isArray(e.history)?e.history:[],t.session=e.session&&typeof e.session=="object"&&!Array.isArray(e.session)?e.session:null,t.achievements=Array.isArray(e.achievements)?e.achievements.filter(n=>aa.some(i=>i.id===n)):[],Array.isArray(t.records.calls)||(t.records.calls=[]),Array.isArray(t.records.citations)||(t.records.citations=[]),Array.isArray(t.records.arrests)||(t.records.arrests=[]),Array.isArray(t.records.bookings)||(t.records.bookings=[]),Array.isArray(t.records.evidence)||(t.records.evidence=[]),Array.isArray(t.records.stops)||(t.records.stops=[]),Array.isArray(t.cases)||(t.cases=[]),sa.some(n=>n.id===t.division)||(t.division="patrol"),(!Vt[t.vehicleId]||!Rl.includes(t.vehicleId))&&(t.vehicleId="patrol_sedan"),nl.some(n=>n.id===t.uniform)||(t.uniform="patrol_short"),t.xp=Math.max(0,Number(t.xp)||0),t.money=Math.max(0,Number(t.money)||0),t.shift.clock=Math.min(Ja,Math.max(Kn,Number(t.shift.clock)||Kn));for(const n of Object.keys(t.counters))t.counters[n]=Math.max(0,Math.floor(Number(t.counters[n])||0));return t}function N1(){try{const s=localStorage.getItem(Ll);if(s)return k1(ol(),JSON.parse(s))}catch{}return ol()}function ld(s){try{return localStorage.setItem(Ll,JSON.stringify(s)),!0}catch{return!1}}function U1(){try{localStorage.removeItem(Ll)}catch{}return ol()}function bn(s){let e=0;for(let r=0;r<ei.length;r++)s>=ei[r].minXp&&(e=r);const t=ei[e],n=ei[e+1]||null,i=n?n.minXp-t.minXp:1,a=s-t.minXp;return{index:e,rank:t,next:n,into:n?a:i,span:i,progress:n?Math.max(0,Math.min(1,a/i)):1,isMax:!n}}function z1(s,e){const t=Math.max(0,Math.round(e||0)),n=bn(s.xp).index;s.xp+=t,s.stats.xpTotal=(s.stats.xpTotal||0)+t,s.shift?.active&&(s.shift.xpEarned=(s.shift.xpEarned||0)+t);const i=bn(s.xp).index,a=[];for(let r=n+1;r<=i;r++)a.push(ei[r]);return a.length&&(s.stats.promotions=(s.stats.promotions||0)+a.length),{gain:t,before:n,after:i,promoted:a}}function O1(s,e){const t=Math.round(e||0);return s.money=Math.max(0,(s.money||0)+t),s.shift?.active&&t>0&&(s.shift.earned=(s.shift.earned||0)+t),t}function F1(s,e){return!aa.some(t=>t.id===e)||s.achievements.includes(e)?null:(s.achievements.push(e),aa.find(t=>t.id===e))}function B1(s){const e=s.stats,t=[],n=(i,a)=>{if(a){const r=F1(s,i);r&&t.push(r)}};return n("first_shift",e.shifts>=1),n("first_call",e.calls>=1),n("five_calls",e.calls>=5),n("twenty_calls",e.calls>=20),n("first_stop",e.stops>=1),n("first_citation",e.citations>=1),n("first_arrest",e.arrests>=1),n("evidence",e.evidence>=5),n("case_closed",e.casesClosed>=1),n("k9",!!s.k9.adopted),n("range",e.rangePassed>=1),n("promotion",e.promotions>=1),t}const pr=(s,e=3)=>String(s).padStart(e,"0");function Mh(){const s="ABCDEFGHJKLMNPRSTUVWXYZ",e=s[Math.floor(Math.random()*s.length)],t=s[Math.floor(Math.random()*s.length)],n=s[Math.floor(Math.random()*s.length)];return`TX ${e}${t}${n} ${1e3+Math.floor(Math.random()*8999)}`}function ra(s={}){const e=tt(P1),t=tt(I1),n=1958+Math.floor(Math.random()*47),i=1+Math.floor(Math.random()*12),a=1+Math.floor(Math.random()*28),r=tt(Hs),o=100+Math.floor(Math.random()*8900);return{first:e,last:t,name:`${e} ${t}`,dob:`${String(i).padStart(2,"0")}/${String(a).padStart(2,"0")}/${n}`,license:`TX-${String(1e7+Math.floor(Math.random()*89999999))}`,address:`${o} ${r}, Houston, TX`,phone:`(713) 555-${pr(Math.floor(Math.random()*1e4),4)}`,height:`${5+Math.floor(Math.random()*2)}'${Math.floor(Math.random()*12)}"`,eyes:tt(["Brown","Green","Blue","Hazel"]),...s}}function H1(s={}){const[e,t]=tt(yh),n=tt(["Silver","Black","White","Red","Blue","Gray","Maroon","Green","Tan","Orange"]);return{plate:Mh(),make:e,model:`${e} ${t}`,color:n,year:2012+Math.floor(Math.random()*14),...s}}function V1(s){return{13619926:"Silver",2303789:"Black",9051940:"Maroon",1850982:"Blue",7172987:"Gray",2968120:"Green",12165754:"Tan",15263199:"White",7285644:"Purple",12082204:"Orange",3576218:"Teal",4869975:"Charcoal"}[s]||"Silver"}function Dl(s,e){return s.counters[e]=(s.counters[e]||0)+1,s.counters[e]}function G1(s){return`HCP-${s.shift?.number||1}-${pr(Dl(s,"call"),4)}`}function cd(s){return`CASE-${new Date().getFullYear()}-${pr(Dl(s,"case"),4)}`}function W1(s){return`EV-${pr(Dl(s,"evidence"),5)}`}function bh(s){const e=new Date;return e.setDate(e.getDate()+Math.max(0,(s.shift?.number||1)-1)),e.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}const ll={xp:120};function $1(s,e,t="",n=null){const i=s.steps?.filter(c=>c.done).length||0,a=n?bh(n):new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),r=s.evidence?.length?` Evidence collected: ${s.evidence.map(c=>c.label).join("; ")}.`:" No physical evidence was recovered.",o=s.arrested?" The suspect was detained, advised of Miranda, and transported to Harris County Police Headquarters intake for booking.":"",l=e==="unfounded"?" The complaint was determined to be unfounded after investigation.":e==="advised"?" Involved parties were advised of their options and the call was cleared.":e==="citation"?" A citation was issued at the scene.":" The incident was investigated and resolved.";return`On ${a} at approximately ${s.timeLabel||"14:00"}, I responded to ${s.address} in reference to a ${s.title} (${s.code}). Dispatch reported: ${s.desc} Upon arrival I secured the scene and completed ${i} investigative step${i===1?"":"s"}.${r}${o}${l}${t?" "+t.trim():""}

Reporting Officer: ${s.officer||"Officer J. Carter"} — #${s.badge||"4417"}`}function dd(s){return sa.find(e=>e.id===s)||sa[0]}function X1(s,e){const t=e.division,n=s.kind;return t==="patrol"?1.05:t==="cid"&&["interview","alarm","lost"].includes(n)?1.15:t==="community"&&["welfare","disturbance","animal","lostchild"].includes(n)?1.1:t==="k9"&&["alarm","lost","lostchild","animal"].includes(n)?1.15:t==="highway"&&["traffic","major","vehicle"].includes(n)&&s.poi.tags.includes("highway")||t==="sro"&&s.poi.tags.includes("school")?1.1:t==="marine"&&s.poi.district==="riverpark"?1.15:t==="aviation"&&["major","fire"].includes(n)?1.2:t==="emergency"&&s.priority===1?1.15:1}const Ba=[[1,0],[-1,0],[0,1],[0,-1]],ao=(s,e)=>s>=ct&&s<=ut&&e>=ct&&e<=ut,q1=(s,e)=>Math.abs(s)<=2&&Math.abs(e)<=2,Y1=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s};class j1{constructor(e,t){this.world=e,this.scene=t,this.cars=[],this.peds=[],this.spawnCars(12)}spawnCars(e,t={}){let n=0,i=0;const a=Math.max(e*14,60);for(;n<e&&i++<a;){const r=Math.random(),o=r<.44?"sedan":r<.68?"suv":r<.84?"pickup":"van",l=tt(L1),c=Il({cls:o,paint:l}),d=jn(c,{npc:!0}),u=V1(l),f=H1({plate:Mh(),color:u,cls:o}),[h,m]=tt(yh);f.make=h,f.model=`${h} ${m}`;let g,v,p,x,y,_=0;do g=Math.floor(Math.random()*(ut-ct+1))+ct,v=Math.floor(Math.random()*(ut-ct+1))+ct,p=tt(Ba),x=Be(g+p[0],ct,ut),y=Be(v+p[1],ct,ut);while(x===g&&y===v&&_++<8);if(x===g&&y===v){d.removeFromParent();continue}const M=.15+Math.random()*.65,E=g*De+(x-g)*De*M,R=v*De+(y-v)*De*M,P=[-p[1],p[0]],b={root:d,spec:c,record:f,driver:ra(),colorName:u,x:E+P[0]*3.1,z:R+P[1]*3.1,yaw:Math.atan2(p[0],p[1]),speed:0,cruise:9.2+Math.random()*4.8,cur:{i:g,j:v},next:{i:x,j:y},pulledOver:!1,pullDone:!1,pull:null,lastYaw:0,stuckT:0,plannedNext:null,turn:0,extra:!!t.extra};if(Math.hypot(b.x+150,b.z+196)<16){d.removeFromParent();continue}d.position.set(b.x,dt,b.z),d.rotation.y=b.yaw,this.scene.add(d),this.cars.push(b),n++}return n}spawnPeds(e){const t=new Set(["downtown","commercial","park","station","hospital","mall","residential"]),n=this.world.blocks.filter(i=>t.has(i.district));if(n.length)for(let i=0;i<e;i++){const a=tt(n),r=Math.random()<.22,o={};r&&Math.random()<.5&&(o.phone=!0);const l=lr(o),c=qs(l);c.userData.look.phone=!!o.phone;const d=2.6,u=a.x0-d,f=a.x1+d,h=a.z0-d,m=a.z1+d,g=f-u,v=m-h,p=2*(g+v),x={root:c,look:l,rx0:u,rx1:f,rz0:h,rz1:m,w:g,d:v,perim:p,t:Math.random()*p,speed:1.15+Math.random()*.55,dir:Math.random()<.5?1:-1,pauseT:0,yaw:0};this.placePed(x,0,!0),c.position.y=.19,this.scene.add(c),this.peds.push(x)}}pedPerimeterPoint(e,t){const n=(t%e.perim+e.perim)%e.perim;return n<e.w?{x:e.rx0+n,z:e.rz0}:n<e.w+e.d?{x:e.rx1,z:e.rz0+(n-e.w)}:n<2*e.w+e.d?{x:e.rx1-(n-e.w-e.d),z:e.rz1}:{x:e.rx0,z:e.rz1-(n-2*e.w-e.d)}}placePed(e,t,n=!1){const i=this.pedPerimeterPoint(e,e.t),a=this.pedPerimeterPoint(e,e.t+.6*e.dir);if(n){const r=a.x-i.x,o=a.z-i.z;e.yaw=Math.atan2(r,o)}else{const r=a.x-i.x,o=a.z-i.z;r*r+o*o>1e-4&&(e.yaw=Math.atan2(r,o))}e.root.position.x=i.x,e.root.position.z=i.z,e.root.rotation.y=e.yaw}findStopCandidate(e,t,n,i=32){let a=null,r=1/0;const o=Math.sin(n),l=Math.cos(n);for(const c of this.cars){if(c.pulledOver)continue;const d=c.x-e,u=c.z-t,f=Math.hypot(d,u);if(f>i||f<4)continue;const h=(d*o+u*l)/f;if(h<-.15&&f>13)continue;const m=f-h*8;m<r&&(r=m,a=c)}return a}startPullOver(e,t,n){if(!e||e.pulledOver)return!1;const i=Math.sin(e.yaw),a=Math.cos(e.yaw);let r,o;if(Math.abs(i)>=Math.abs(a)){const c=Be(Math.round(e.z/De),ct,ut),d=Et(c),u=i>=0?1:-1;r=e.x+Math.sign(i||1)*6.5,o=c*De+u*(d-2.5)}else{const c=Be(Math.round(e.x/De),ct,ut),d=Et(c),u=a>=0?-1:1;r=c*De+u*(d-2.5),o=e.z+Math.sign(a||1)*6.5}const l={x:r,z:o};return this.world.resolveCircle(l,1.2),e.pulledOver=!0,e.pullDone=!1,e.pull={x0:e.x,z0:e.z,y0:e.yaw,tx:l.x,tz:l.z,t:0,dur:2.3,axisYaw:e.yaw},!0}releaseCar(e){if(!e)return;e.pulledOver=!1,e.pullDone=!1,e.pull=null,e.speed=0,e.plannedNext=null,e.turn=0;const t=Be(Math.round(e.x/De),ct,ut),n=Be(Math.round(e.z/De),ct,ut);e.cur={i:t,j:n};const i=tt(Ba);let a=t+i[0],r=n+i[1];ao(a,r)||(a=t-i[0],r=n-i[1]),e.next={i:a,j:r},e.x=Be(e.x,-700,700),e.z=Be(e.z,-700,700)}makeStopRecord(e){const t=[...D1].sort(()=>Math.random()-.5).slice(0,Math.random()<.45?2:1),n={registration:Math.random()<.26?"Expired — 4 months":"Valid",insurance:Math.random()<.16?"Lapsed — no active policy":"Valid",license:Math.random()<.1?"Suspended":"Valid",warrants:Math.random()<.17?tt(["Failure to Appear — Harris County","Outstanding traffic warrant","Probation violation warrant"]):null};return{vehicle:{...e.record,color:e.colorName},driver:e.driver||(e.driver=ra()),violations:t,flags:n,docs:!1,queried:!1,miranda:!1,resolved:!1,outcome:null,notes:[],time:Date.now(),location:this.roadLabel(e.x,e.z)}}roadLabel(e,t){const n=Be(Math.round(e/De),ct,ut),i=Be(Math.round(t/De),ct,ut),a=Math.abs(e-n*De),r=Math.abs(t-i*De);return`${a<r?Hs[Math.abs(n*5+i*3+7)%Hs.length]:Hs[Math.abs(i*7+n*2+3)%Hs.length]} near ${Math.abs(Math.round(e/10)*10)} block, Houston, TX`}update(e,t,n={}){const i=!!n.night,a=!!n.wet,r=t.pos,o=t.inVehicle;t.speed,Math.sin(t.yaw||0),Math.cos(t.yaw||0);for(const l of this.cars){const c=l.root.userData.vehicle;if(l.pulledOver){const N=l.pull;if(N&&!l.pullDone){N.t=Math.min(1,N.t+e/N.dur);const O=N.t*N.t*(3-2*N.t);l.x=N.x0+(N.tx-N.x0)*O,l.z=N.z0+(N.tz-N.z0)*O,l.yaw=dh(N.y0,N.axisYaw,O),l.speed=0,N.t>=1&&(l.pullDone=!0),Za(l.root,e,{speed:2,steer:.2*Math.sin(O*Math.PI),braking:N.t>.2,night:i||a,emergency:!1,doorOpen:!1,trunkOpen:!1})}else l.speed=0,Za(l.root,e,{speed:0,steer:0,braking:!1,night:i||a,emergency:!1});l.root.position.set(l.x,dt,l.z),l.root.rotation.y=l.yaw;continue}const d=l.next.i-l.cur.i,u=l.next.j-l.cur.j,f=-u,h=d,m=3.1,g=l.next.i*De+f*m,v=l.next.j*De+h*m,p=g-l.x,x=v-l.z,y=Math.hypot(p,x),_=y>.01?Math.atan2(p,x):l.yaw;let M=l.cruise;const E=Math.abs(u)>Math.abs(d),R=l.next.i*De,P=l.next.j*De,b=Math.hypot(R-l.x,P-l.z);if(q1(l.next.i,l.next.j)&&b<22){const N=this.world.signalState,O=E?N.ns:N.ew;(O==="red"||O==="yellow"&&b>9)&&(M=0)}if(b<28&&!l.plannedNext){const N={i:l.next.i-d,j:l.next.j-u},O=Ba.map(([$,W])=>({i:l.next.i+$,j:l.next.j+W})).filter($=>ao($.i,$.j)&&!($.i===N.i&&$.j===N.j));if(O.length){const $=O.find(ie=>ie.i===l.next.i+d&&ie.j===l.next.j+u),W=Math.random();l.plannedNext=$&&W<.58?$:tt(O);const ae=l.plannedNext.i-l.next.i,fe=l.plannedNext.j-l.next.j,J=d*fe-u*ae;l.turn=J>.5?1:J<-.5?-1:0}else l.plannedNext={...N}}const S=!!n.emergency;{const N=r.x-l.x,O=r.z-l.z,$=Math.hypot(N,O),W=Math.sin(l.yaw),ae=Math.cos(l.yaw),fe=N*W+O*ae;(S&&$<20||fe>0&&fe<(o?13:7)&&Math.abs(N*ae-O*W)<2.4&&$<15)&&(M=0)}if(this.ambient){const N=Math.sin(l.yaw),O=Math.cos(l.yaw);for(const $ of this.ambient.buses){const W=$.x-l.x,ae=$.z-l.z,fe=W*N+ae*O,J=Math.abs(W*O-ae*N);fe>0&&fe<14&&J<3&&(M=Math.min(M,Math.max(0,(fe-9)*1.6)))}}for(const N of this.cars){if(N===l||N.pulledOver)continue;const O=N.x-l.x,$=N.z-l.z;if(Math.abs(O)>12||Math.abs($)>12)continue;const W=Math.hypot(O,$);if(W>10)continue;const ae=Math.sin(l.yaw),fe=Math.cos(l.yaw),J=O*ae+$*fe,ie=Math.abs(O*fe-$*ae);J>0&&ie<2.2&&W<9&&(M=Math.min(M,Math.max(0,(W-5)*2)))}const A=Y1(_-l.yaw);l.yaw+=Be(A,-1,1)*Math.min(1,e*(2.6+l.speed*.12));const L=M>l.speed?3.6:7.5;if(l.speed+=Be(M-l.speed,-L*e,L*e),l.x+=Math.sin(l.yaw)*l.speed*e,l.z+=Math.cos(l.yaw)*l.speed*e,y<2.6){l.cur={...l.next};const N={i:l.cur.i-d,j:l.cur.j-u};let O=l.plannedNext;if(!O||O.i===N.i&&O.j===N.j){const $=Ba.map(([W,ae])=>({i:l.cur.i+W,j:l.cur.j+ae})).filter(W=>ao(W.i,W.j)&&!(W.i===N.i&&W.j===N.j));if(!$.length)O={...N};else{const W=$.find(fe=>fe.i===l.cur.i+d&&fe.j===l.cur.j+u),ae=Math.random();O=W&&ae<.58?W:tt($)}}l.next=O,l.plannedNext=null}l.root.position.set(l.x,dt,l.z),l.root.rotation.y=l.yaw;const z=Be(A*.6,-.5,.5),G=b<24&&l.turn!==0&&l.speed>.5;Za(l.root,e,{speed:l.speed,steer:z,braking:M<l.speed-.6,night:i||a,emergency:!1,doorOpen:!1,trunkOpen:!1,turnL:G&&l.turn<0,turnR:G&&l.turn>0}),c&&(c.lights.on=i||a)}for(const l of this.peds){let c=l.speed;l.pauseT>0?(l.pauseT-=e,c=0):Math.random()<e*.025&&(l.pauseT=1.5+Math.random()*2.5);const d=r.x-l.root.position.x,u=r.z-l.root.position.z;Math.hypot(d,u)<1.1&&!o&&(c=0),l.t+=c*l.dir*e,this.placePed(l,e),l.root.position.y=.19;const h=c>.1?"walk":"idle";Pn(l.root,e,c,h)}this.ambient&&this.ambient.update(e,t,n)}dispose(){for(const e of this.cars)e.root.removeFromParent();for(const e of this.peds)e.root.removeFromParent();this.cars.length=0,this.peds.length=0}}function as(s){s&&(s.removeFromParent(),s.traverse?.(e=>{e.isMesh&&e.geometry&&!e.geometry.userData?.shared&&e.geometry.dispose?.()}))}const K1=(s,e)=>Math.abs(s)<=2&&Math.abs(e)<=2,Z1=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},ci=6,Ha=2.35,hd=58,J1=82,Q1=195;function Sh(s,e){const t=s.index?s.toNonIndexed():s,n=new Je(e??8421504),i=t.attributes.position.count,a=new Float32Array(i*3);for(let r=0;r<i;r++)a[r*3]=n.r,a[r*3+1]=n.g,a[r*3+2]=n.b;return t.setAttribute("color",new $t(a,3)),t}function ex(s){const e=[],t=(l,c,d,u,f)=>{const h=Sh(l,c);h.translate(d,u,f),e.push(h)},n=s.pants??2764083,i=s.shirt??8947848,a=s.skin??12159845,r=s.hair??2825492;t(new Ye(.075,.06,.86,5,1,!1),n,-.095,.43,0),t(new Ye(.075,.06,.86,5,1,!1),n,.095,.43,0),t(new Ye(.205,.16,.66,6,1,!1),i,0,1.18,0),t(new Ye(.055,.05,.6,5,1,!1),i,-.265,1.16,0),t(new Ye(.055,.05,.6,5,1,!1),i,.265,1.16,0),t(new wt(.115,7,5),a,0,1.63,0),t(new wt(.123,7,4,0,Math.PI*2,0,Math.PI*.55),r,0,1.655,0);const o=us(e,!1);return e.forEach(l=>l.dispose()),o.computeBoundingSphere(),o}function tx(s){const e=s.paint??12567496,t=s.length||4.7,n=s.width||1.9,i=s.height||1.45,a=[],r=(l,c,d,u,f)=>{const h=Sh(l,c);h.translate(d,u,f),a.push(h)};r(new Fe(n*.96,.58,t*.97),e,0,.38+.29,0),r(new Fe(n*.82,i*.4,t*.48),1516077,0,.38+.58+i*.2,-t*.04),r(new Fe(n*.78,.08,t*.44),e,0,.38+.58+i*.4,-t*.04),r(new Fe(n*1.01,.44,.62),724240,0,.28,t*.31),r(new Fe(n*1.01,.44,.62),724240,0,.28,-t*.31),r(new Fe(n*.84,.16,.06),16773576,0,.64,t*.495),r(new Fe(n*.84,.14,.06),9377045,0,.64,-t*.495);const o=us(a,!1);return a.forEach(l=>l.dispose()),o.computeBoundingSphere(),o}function nx(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Va=[{id:"A",name:"10 DOWNTOWN",corners:[[-2,-3],[1,-3],[1,0],[-2,0]],stops:9,color:"#1e5aa8"},{id:"B",name:"20 MEDICAL / MALL",corners:[[0,-2],[3,-2],[3,1],[0,1]],stops:9,color:"#0f7b6c"},{id:"C",name:"30 WEST END",corners:[[-3,-2],[-1,-2],[-1,1],[-3,1]],stops:7,color:"#a85a12"},{id:"D",name:"40 BAYOU",corners:[[-1,0],[2,0],[2,2],[-1,2]],stops:7,color:"#7b2d8b"}];function ix(s,e){const t=document.createElement("canvas");t.width=512,t.height=128;const n=t.getContext("2d");n.fillStyle="#0b0f14",n.fillRect(0,0,512,128),n.fillStyle=e,n.fillRect(0,0,128,128),n.fillStyle="#fff",n.font="900 76px Arial Black, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s.split(" ")[0],64,68),n.fillStyle="#ffb638",n.font="700 52px Arial, sans-serif",n.textAlign="left",n.fillText(s.split(" ").slice(1).join(" "),148,68);const i=new hr(t);return i.colorSpace=Wt,i}function sx(s){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#f2f4f6",t.fillRect(0,0,256,256),t.fillStyle=s,t.fillRect(0,0,256,76),t.fillStyle="#fff",t.font="900 48px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("BUS",128,40),t.fillStyle="#0d1a2b",t.font="700 36px Arial, sans-serif",t.fillText("STOP",128,120),t.font="600 25px Arial, sans-serif",t.fillText("METRO",128,178),t.fillText("ROUTE",128,212);const n=new hr(e);return n.colorSpace=Wt,n}class ax{constructor(e,t,n){this.world=e,this.scene=t,this.traffic=n,this.rng=nx(410773),this.buses=[],this.stops=[],this.peds=[],this.commuters=[],this.walkers=[],this.props=[],this.manifest={},this.time=0,this._tmp=new I,this._buildMaterials(),this._buildBusNetwork(),this._buildStreetProps(),this._buildPlazaProps(),this._buildPedSignals(),this._buildBikes(),this._buildBuses(),this._buildPedestrians(),this._addExtraTraffic(),this._buildCarLods(),this.world.finalizeBatches(),this.manifest={busStops:this.stops.length,buses:this.buses.length,extraCars:this.extraCars,pedestrians:this.peds.length,streetProps:this.streetProps,plazaProps:this.plazaProps,pedSignals:this.pedSignals,bikesScooters:this.bikesScooters},this.total=Object.values(this.manifest).reduce((i,a)=>i+a,0),this.manifest.total=this.total}_r(e=1,t){return t===void 0?this.rng()*e:e+this.rng()*(t-e)}_pick(e){return e[Math.floor(this.rng()*e.length)%e.length]}_buildMaterials(){const e=this.world.mats;if(e.busWhite||(e.busWhite=new He({color:15330800,roughness:.45,metalness:.25})),e.busBand||(e.busBand=new He({color:1395334,roughness:.5,metalness:.2})),e.busGlass||(e.busGlass=new He({color:1320504,roughness:.12,metalness:.55,emissive:661542,emissiveIntensity:.35})),e.busTire||(e.busTire=new He({color:1316378,roughness:.95})),e.busDoor||(e.busDoor=new He({color:1911612,roughness:.25,metalness:.4})),e.busHead||(e.busHead=new He({color:16774358,emissive:16771504,emissiveIntensity:2.2,roughness:.3})),e.busTail||(e.busTail=new He({color:7999764,emissive:16720408,emissiveIntensity:1.6,roughness:.4})),!e.busSign){const t=sx("#1e5aa8");e.busSign=new He({map:t,roughness:.55,metalness:.1,side:Ut,emissive:16777215,emissiveMap:t,emissiveIntensity:.25})}e.kioskGlow||(e.kioskGlow=new He({color:1389647,emissive:4172287,emissiveIntensity:.9,roughness:.25})),this.lodMat=new He({vertexColors:!0,roughness:.82,metalness:.04}),this.carLodMat=new He({vertexColors:!0,roughness:.55,metalness:.18})}_buildBusNetwork(){let e=0;for(const t of Va){const n=t.corners.map(([m,g])=>({x:m*De,z:g*De,i:m,j:g})),i=[];let a=0;for(let m=0;m<n.length;m++){const g=n[m],v=n[(m+1)%n.length],p=v.x-g.x,x=v.z-g.z,y=Math.hypot(p,x),_={x:p/y,z:x/y},M={x:-_.z,z:_.x},E=Math.abs(p)>Math.abs(x)?g.j:g.i;i.push({a:g,b:v,dx:p,dz:x,len:y,d:_,r:M,lineIdx:E,horizontal:Math.abs(p)>Math.abs(x),start:a}),a+=y}const r=[];i.forEach((m,g)=>{const v=Math.max(1,Math.round(m.len/De)),p=m.len/v;for(let x=0;x<v;x++)r.push({segIndex:g,along:(x+.5)*p})});const o=r.filter(m=>{const g=i[m.segIndex],v=Et(g.lineIdx),p=g.a.x+g.d.x*m.along,x=g.a.z+g.d.z*m.along,y=p+g.r.x*(v+3.25),_=x+g.r.z*(v+3.25),M=y+g.r.x*1.9,E=_+g.r.z*1.9;return!this._collides(y,_,.35)&&!this._collides(M,E,.35)}),l=o.length>=t.stops?o:r,c=l.length,d=[];for(let m=0;m<t.stops&&m<c;m++){const g=Math.floor((m+.5)*c/t.stops);d.includes(g)||d.push(g)}for(let m=0;d.length<t.stops&&m<c;m++)d.includes(m)||d.push(m);d.sort((m,g)=>m-g);const u=i.map(()=>[]);for(const m of d)u[l[m].segIndex].push(l[m]);const f=[],h=[];for(let m=0;m<i.length;m++){const g=i[m],v=Et(g.lineIdx),p=v-1.85,x=i[(m+i.length-1)%i.length],y={x:g.a.x+x.r.x*ci,z:g.a.z+x.r.z*ci},_={x:g.a.x+g.r.x*ci,z:g.a.z+g.r.z*ci};h.push({x:(y.x+_.x)*.5+(y.x+_.x-2*g.a.x)*.25,z:(y.z+_.z)*.5+(y.z+_.z-2*g.a.z)*.25,corner:!0});let M=0;const E=u[m].sort((P,b)=>P.along-b.along);for(const P of E){const b=P.along,S=g.a.x+g.d.x*b,A=g.a.z+g.d.z*b,L={x:S+g.r.x*p,z:A+g.r.z*p},z={x:S+g.r.x*(v+3.25),z:A+g.r.z*(v+3.25)},G={x:S+g.r.x*(v-.55),z:A+g.r.z*(v-.55)},N={id:e++,routeId:t.id,routeName:t.name,color:t.color,indexInLoop:f.length,x:z.x,z:z.z,roadX:G.x,roadZ:G.z,laneX:L.x,laneZ:L.z,facing:Math.atan2(-g.r.x,-g.r.z),roadDir:{x:g.d.x,z:g.d.z},right:{x:g.r.x,z:g.r.z},waiting:[],benchOccupied:0,dwellPulse:0};if(f.push(N),this.stops.push(N),b-M>7){const O=b-7;h.push({x:g.a.x+g.d.x*O+g.r.x*ci,z:g.a.z+g.d.z*O+g.r.z*ci})}h.push({x:L.x,z:L.z,stop:N,stopRef:N.id}),M=b+7}const R={x:g.b.x+g.r.x*ci,z:g.b.z+g.r.z*ci};h.push({x:R.x,z:R.z,corner:!0})}this._buildBusStopGeometry(t,f),t.stopsList=f,t.waypoints=h}for(const t of Va)this.stops.filter(i=>i.routeId===t.id).forEach((i,a)=>{i.loop=t,i.loopIndex=a})}_buildBusStopGeometry(e,t){const n=this.world;for(const i of t){i.facing;const a=i.right.x,r=i.right.z,o=i.roadDir.x,l=i.roadDir.z,c=i.x,d=i.z,u=c+a*1.05,f=d+r*1.05,h=Math.atan2(r,a);n.addBox("awningBlue",2,.14,4.4,u,2.72,f,h),n.addBox("metalLight",2.15,.07,4.55,u,2.8,f,h);for(const M of[-1.85,1.85])for(const E of[-.82,.82]){const R=u+o*M+a*E,P=f+l*M+r*E;n.addBox("metalDark",.11,2.62,.11,R,1.45,P,h)}n.addBox("glassDark",.08,1.9,4,u+a*.78,1.55,f+r*.78,h),n.addBox("metalLight",.14,2.05,.95,u+a*.82-o*1.2,1.5,f+r*.82-l*1.2,h);const m=c+a*1.25,g=d+r*1.25;n.addBox("wood",.62,.1,2.3,m,.62,g,h),n.addBox("wood",.1,.62,2.3,m+a*.3,.95,g+r*.3,h);for(const M of[-.95,.95])n.addBox("metalDark",.5,.44,.1,m+o*M,.4,g+l*M,h);const v=u+o*1.5+a*.45,p=f+l*1.5+r*.45;n.addCyl("metalDark",.26,.22,.9,8,v,.62,p),n.addCyl("metalLight",.29,.29,.06,8,v,1.1,p);const x=c+a*.55+o*2.6,y=d+r*.55+l*2.6;n.addCyl("metalDark",.045,.05,2.75,6,x,1.54,y);const _=Math.atan2(-a,-r)+Math.PI;n.addVPlane("busSign",.68,.68,x,2.95,y,_),n.addBox("lineYellow",.16,.02,7.5,c-a*2.75,dt+.028,d-r*2.75,h)}}_collides(e,t,n=.4){for(const i of this.world.colliders)if(e>i.x0-n&&e<i.x1+n&&t>i.z0-n&&t<i.z1+n)return!0;return!1}_edgePoint(e,t,n){const{x0:i,x1:a,z0:r,z1:o,xL:l,xR:c,zT:d,zB:u}=e;return t===0?{x:l+4.4+(c-l-8.8)*n,z:d+4.35,nx:0,nz:1}:t===1?{x:c-4.35,z:d+4.4+(u-d-8.8)*n,nx:-1,nz:0}:t===2?{x:c-4.4-(c-l-8.8)*n,z:u-4.35,nx:0,nz:-1}:{x:l+4.35,z:u-4.4-(u-d-8.8)*n,nx:1,nz:0}}_safePropSpot(e,t,n=.65){if(this._collides(e,t,n))return!1;for(const i of this.stops)if(Math.hypot(e-i.x,t-i.z)<5.5)return!1;for(const i of this.props)if(Math.hypot(e-i.x,t-i.z)<1.6)return!1;return!0}_buildStreetProps(){this.world;const e=this.world.blocks.filter(a=>!["riverpark","woodland"].includes(a.district)),t={bench:18,trash:22,hydrant:14,mailbox:8,newsbox:10,planter:18,bollard:14,utility:10,bikerack:6},n=Object.keys(t).flatMap(a=>Array(t[a]).fill(a));let i=0;for(const a of n){let r=!1;for(let o=0;o<220&&!r;o++){const l=this._pick(e),c=Math.floor(this._r(4)),d=this._edgePoint(l,c,this._r(.08,.92));if(!this._safePropSpot(d.x,d.z,.55))continue;const u=Math.atan2(d.nx,d.nz);this._addProp(a,d.x,d.z,u)&&(this.props.push({type:a,x:d.x,z:d.z}),i++,r=!0)}}this.streetProps=i}_addProp(e,t,n,i){const a=this.world,r=Math.cos(i),o=Math.sin(i);switch(e){case"bench":{a.addBox("wood",1.9,.1,.55,t,.66,n,i),a.addBox("wood",1.9,.55,.1,t-o*.27,.96,n-r*.27,i);for(const l of[-.78,.78])a.addBox("metalDark",.1,.5,.5,t+r*l,.4,n-o*l,i);return!0}case"trash":return a.addCyl("metalDark",.27,.23,.88,8,t,.63,n),a.addCyl("metalLight",.3,.3,.06,8,t,1.09,n),!0;case"hydrant":return a.addCyl("awningRed",.14,.17,.58,8,t,.47,n),a.addCyl("awningRed",.2,.2,.08,8,t,.8,n),a.addCyl("metalLight",.06,.06,.5,6,t,.56,n,0,Math.PI/2),a.addCyl("awningRed",.19,.2,.07,8,t,.2,n),!0;case"mailbox":return a.addBox("metalDark",.08,.5,.08,t,.43,n,i),a.addBox("containerBlue",.58,.42,.52,t,.87,n,i),a.addBox("metalLight",.6,.06,.54,t,1.1,n,i),!0;case"newsbox":return a.addBox("metalDark",.5,.38,.42,t,.37,n,i),a.addBox("containerRed",.5,.5,.44,t,.82,n,i),a.addBox("glassDark",.4,.26,.03,t+o*.225,.9,n+r*.225,i),a.addBox("lineWhite",.28,.09,.03,t+o*.235,.72,n+r*.235,i),!0;case"planter":{a.addBox("concreteLight",1.55,.46,.72,t,.42,n,i),a.addBox("grassDark",1.38,.16,.56,t,.68,n,i);for(let l=-1;l<=1;l++)a.addSphere("grassDark",.27,t+r*l*.43,.92,n-o*l*.43,1,.75,1,7);return!0}case"bollard":{for(let l=-1;l<=1;l++){const c=t+r*l*.9,d=n-o*l*.9;a.addCyl("metalDark",.1,.12,.95,8,c,.66,d),a.addCyl("lineWhite",.108,.112,.1,8,c,1.02,d)}return!0}case"utility":return a.addBox("metalLight",.85,1.15,.55,t,.75,n,i),a.addBox("metalDark",.95,.08,.62,t,1.36,n,i),a.addBox("lineYellow",.5,.18,.02,t+o*.29,.96,n+r*.29,i),!0;case"bikerack":{for(const l of[-.6,.6])a.addCyl("metalLight",.045,.045,1.1,6,t+r*l,.6,n-o*l),a.addCyl("metalDark",.07,.07,.08,8,t+r*l,.14,n-o*l);return a.addBox("metalLight",1.3,.07,.07,t,1.12,n,i),!0}}return!1}_buildPlazaProps(){const e=this.world,t=[],n=this.world.blocks.filter(d=>d.district==="park"||d.district==="mall"||d.district==="riverpark"||d.district==="market"||d.district==="downtown");let i=0,a=0;for(;a<8&&i++<600;){const d=this._pick(n),u=this._r(d.xL+8,d.xR-8),f=this._r(d.zT+8,d.zB-8);if(!(this._collides(u,f,1.6)||this.stops.some(h=>Math.hypot(u-h.x,f-h.z)<6))){e.addCyl("metalDark",.06,.06,.72,6,u,.54,f),e.addCyl("lineWhite",.58,.58,.06,12,u,.93,f),e.addCyl("metalDark",.035,.035,2.45,6,u+.48,1.4,f+.25),e.addCyl("awningRed",1.45,.2,.36,10,u+.48,2.58,f+.25);for(const h of[.9,Math.PI+.9]){const m=u+Math.cos(h)*.85,g=f+Math.sin(h)*.85;e.addBox("metalDark",.4,.05,.4,m,.66,g,-h),e.addBox("metalDark",.05,.55,.4,m+Math.cos(h)*.2,.95,g+Math.sin(h)*.2,-h);for(const v of[-.16,.16])e.addBox("metalDark",.04,.42,.04,m+Math.sin(h)*v,.4,g-Math.cos(h)*v,-h)}t.push({type:"cafe",x:u,z:f}),a++}}let r=0;for(i=0;r<4&&i++<500;){const d=this._pick(n),u=this._r(d.xL+10,d.xR-10),f=this._r(d.zT+10,d.zB-10);if(!(this._collides(u,f,2)||this.stops.some(h=>Math.hypot(u-h.x,f-h.z)<6)||t.some(h=>Math.hypot(u-h.x,f-h.z)<5))){e.addBox("metalLight",1.8,1,.95,u,.82,f),e.addBox("awningYellow",2.15,.1,1.35,u,2.12,f);for(const[h,m]of[[-.85,-.55],[.85,-.55],[-.85,.55],[.85,.55]])e.addCyl("metalDark",.035,.035,1.3,6,u+h,1.4,f+m);e.addBox("awningRed",1.95,.42,.08,u,1.42,f+.5);for(const h of[-.8,.8])e.addCyl("busTire",.3,.3,.14,10,u+h,.32,f+.45,0,0,Math.PI/2);t.push({type:"cart",x:u,z:f}),r++}}let o=0;for(i=0;o<4&&i++<500;){const d=this._pick(n),u=this._r(d.xL+10,d.xR-10),f=this._r(d.zT+10,d.zB-10);this._collides(u,f,1.5)||this.stops.some(h=>Math.hypot(u-h.x,f-h.z)<6)||t.some(h=>Math.hypot(u-h.x,f-h.z)<4)||(e.addBox("metalDark",.95,2.2,.3,u,1.3,f),e.addBox("kioskGlow",.78,1.1,.04,u,1.62,f+.17),e.addBox("metalLight",1.15,.12,.5,u,2.42,f),t.push({type:"kiosk",x:u,z:f}),o++)}const l=[[-2,0],[2,0],[3,1],[-3,1]];let c=0;for(const[d,u]of l){const f=this.world.blocks.find(h=>h.bx===d&&h.bz===u);if(f)for(let h=0;h<20;h++){const m=this._r(f.xL+7,f.xR-7),g=this._r(f.zT+7,f.zB-7);if(this._collides(m,g,3.2)||this.stops.some(p=>Math.hypot(m-p.x,g-p.z)<7)||t.some(p=>Math.hypot(m-p.x,g-p.z)<6))continue;const v=this._r(Math.PI*2);e.addParkedVehicle(m,g,v,"van",[15262418,14135370,12868154,3897962][c%4]),t.push({type:"foodtruck",x:m,z:g}),c++;break}}this.plazaProps=t.length,this._plazaSpots=t}_buildPedSignals(){const e=this.world;let t=0;const n=[];for(let i=-2;i<=1;i++)for(let a=-2;a<=1;a++)n.push([i,a]);for(const[i,a]of n){if(t>=24)break;const r=i*De,o=a*De,l=Et(i),c=Et(a),d=2.15,u=[[r-l-d-2.2,o-c-d-2.2,.25],[r+l+d+2.2,o-c-d-2.2,Math.PI-.25],[r-l-d-2.2,o+c+d+2.2,-.25],[r+l+d+2.2,o+c+d+2.2,Math.PI+.25]];for(let f=0;f<2&&t<24;f++){const[h,m,g]=u[(f*3+(i+a&1))%4];this._collides(h,m,.4)||(e.addCyl("metalDark",.07,.085,3.3,6,h,1.85,m),e.addBox("sigHousing",.42,.62,.34,h,3.15,m,g),e.addBox("sigRedEW",.26,.24,.04,h+Math.sin(g)*.19,3.3,m+Math.cos(g)*.19,g),e.addBox("lineWhite",.18,.12,.04,h+Math.sin(g)*.19,2.98,m+Math.cos(g)*.19,g),e.addBox("awningYellow",.16,.22,.12,h+Math.sin(g)*.1,1.25,m+Math.cos(g)*.1,g),t++)}}this.pedSignals=t}_buildBikes(){const e=this.world;let t=0,n=0;const i=this.world.blocks.filter(a=>!["riverpark","woodland"].includes(a.district));for(;t<30&&n++<1500;){const a=this._pick(i),r=Math.floor(this._r(4)),o=this._edgePoint(a,r,this._r(.05,.95));if(!this._safePropSpot(o.x,o.z,.5))continue;const l=t>=18,c=this._r(Math.PI*2);l?(e.addBox("metalDark",.16,.06,1.1,o.x,.32,o.z,c),e.addCyl("metalDark",.075,.075,.12,8,o.x+Math.sin(c)*.42,.24,o.z+Math.cos(c)*.42,0,Math.PI/2),e.addCyl("metalDark",.075,.075,.12,8,o.x-Math.sin(c)*.42,.24,o.z-Math.cos(c)*.42,0,Math.PI/2),e.addCyl("metalLight",.03,.03,1,6,o.x+Math.sin(c)*.45,.78,o.z+Math.cos(c)*.45,0,0,0),e.addCyl("metalDark",.025,.025,.42,6,o.x+Math.sin(c)*.45,1.28,o.z+Math.cos(c)*.45,0,0,Math.PI/2)):(e.addCyl("metalDark",.32,.32,.055,12,o.x+Math.sin(c)*.55,.48,o.z+Math.cos(c)*.55,0,0,Math.PI/2),e.addCyl("metalDark",.32,.32,.055,12,o.x-Math.sin(c)*.55,.48,o.z-Math.cos(c)*.55,0,0,Math.PI/2),e.addBox("containerBlue",.03,.05,.95,o.x,.76,o.z,c),e.addBox("metalLight",.04,.55,.04,o.x+Math.sin(c)*.45,.88,o.z+Math.cos(c)*.45,c),e.addBox("metalDark",.42,.04,.04,o.x+Math.sin(c)*.45,1.15,o.z+Math.cos(c)*.45,c),e.addBox("metalDark",.04,.42,.04,o.x-Math.sin(c)*.16,.7,o.z-Math.cos(c)*.16,c),e.addBox("woodDark",.16,.05,.25,o.x-Math.sin(c)*.18,.94,o.z-Math.cos(c)*.18,c)),this.props.push({type:l?"scooter":"bike",x:o.x,z:o.z}),t++}this.bikesScooters=t}_buildBuses(){const e={body:new ke(2.5,2.55,9.6,3,.18),roof:new ke(2.3,.35,8.9,2,.12),bandL:new Fe(.04,.86,8.8),bandR:new Fe(.04,.86,8.8),windshield:new Fe(2.16,1.25,.06),rearGlass:new Fe(1.9,.9,.05),sideWinL:new Fe(.05,.72,7.6),sideWinR:new Fe(.05,.72,7.6),door:new ke(.08,2.05,1.05,2,.03),wheel:new Ye(.5,.5,.34,14),head:new Fe(.44,.22,.06),tail:new Fe(.5,.25,.06),ac:new Fe(1.7,.24,2.2)};e.wheel.rotateZ(Math.PI/2);const t=this.world.mats;for(let n=0;n<Va.length;n++){const i=Va[n],a=new $e;a.name="city-bus-"+i.id;const r=(v,p,x,y,_)=>{const M=new U(v,p);return M.position.set(x,y,_),M.castShadow=!0,M.receiveShadow=!1,a.add(M),M};r(e.body,t.busWhite,0,1.92,0),r(e.roof,t.busWhite,0,3.28,0),r(e.bandL,t.busBand,-1.265,2.35,0),r(e.bandR,t.busBand,1.265,2.35,0),r(e.sideWinL,t.busGlass,-1.272,2.88,-.4),r(e.sideWinR,t.busGlass,1.272,2.88,-.4),r(e.windshield,t.busGlass,0,2.55,4.79),r(e.rearGlass,t.busGlass,0,2.7,-4.79),r(e.ac,t.busWhite,0,3.56,-.6);for(const v of[-1.12,1.12])for(const p of[-3.05,3.15])r(e.wheel,t.busTire,v,.52,p);for(const v of[-.78,.78])r(e.head,t.busHead,v,1.25,4.82),r(e.tail,t.busTail,v,1.45,-4.82);const o=[];for(const v of[3.05,-1.55]){const p=r(e.door,t.busDoor,-1.29,1.72,v+.27),x=r(e.door,t.busDoor,-1.29,1.72,v-.27);o.push({z:v,leafF:p,leafB:x,baseF:v+.27,baseB:v-.27})}const l=ix(i.name,i.color),c=new Qn({map:l}),d=new U(new un(2,.48),c);d.position.set(0,3.22,4.83),a.add(d);const u=new U(new un(2.2,.5),c);u.position.set(-1.28,3.03,2.8),u.rotation.y=-Math.PI/2,a.add(u),this.scene.add(a);const f=i.waypoints,h=f[0],m=f[1],g={root:a,loop:i,waypoints:f,wp:0,x:h.x,z:h.z,yaw:Math.atan2(m.x-h.x,m.z-h.z),speed:0,cruise:9.6,dwell:0,doors:o,doorOpen:0,passengers:[],served:new Set,stopPulse:0,capacity:12,stuckT:0,lastX:h.x,lastZ:h.z,routeId:i.id,boardQueueT:0};a.position.set(g.x,dt,g.z),a.rotation.y=g.yaw,this.buses.push(g)}}_blockCorners(e){const t=e.bx*De+Et(e.bx)+Ha,n=(e.bx+1)*De-Et(e.bx+1)-Ha,i=e.bz*De+Et(e.bz)+Ha,a=(e.bz+1)*De-Et(e.bz+1)-Ha;return[{x:t,z:i},{x:n,z:i},{x:n,z:a},{x:t,z:a}]}_buildPedestrians(){const e=new Set(["downtown","commercial","park","station","hospital","mall","residential","suburban","market","hotel","apartments","fastfood","gas"]),t=this.world.blocks.filter(l=>e.has(l.district));this._blocks=t;const n=this.stops.slice().sort((l,c)=>l.id*37%31-c.id*37%31),i=n.slice(0,28);for(const l of i){const c=this._makePed(t,{state:"commuter_wait",stop:l});l.waiting.push(c),this.commuters.push(c)}let a=8;for(const l of n.slice(28)){if(a<=0)break;const c=this._makePed(t,{state:"commuter_wait",stop:l});l.waiting.push(c),this.commuters.push(c),a--}const r=72-this.peds.length,o=t.slice().sort((l,c)=>(l.bx*13+l.bz*7)%19-(c.bx*13+c.bz*7)%19);for(let l=0;l<r;l++){const c=o[l%o.length];this._makePed(c,{state:"walk",corner:l%4,dir:l%2===0?1:-1,kind:l<4?"jogger":l<8?"phone":"walker"})}}_makePed(e,t={}){const n=t.stop?this.world.blockAt(t.stop.x,t.stop.z)||this.world.blocks[20]:e,i={},a=t.kind||(t.stop?this.rng()<.45?"phone":"commuter":"walker");a==="phone"&&(i.phone=!0);const r=lr(i);a==="jogger"&&(r.shirt=tt([12728882,3109816,3904856]),r.sleeve="short"),r.phone=!!i.phone;const o=qs(r);o.userData.look.phone=!!i.phone;const l=ra(),c=this._blockCorners(n),d=a==="jogger"?2.7+this.rng()*.5:1.15+this.rng()*.5,u={root:o,look:r,name:l.name,kind:a,state:t.state||"walk",block:n,corners:c,corner:t.corner??0,dir:t.dir??1,x:0,z:0,yaw:0,speed:d,tx:0,tz:0,waitT:0,crossAxis:null,crossNode:null,targetCorner:0,targetBlock:null,pauseT:0,reactT:0,walkPhase:0,stop:t.stop||null,targetStop:null,bus:null,alightStop:null,seat:!1,mode:"walk",homeOffset:{x:(this.rng()-.5)*1.6,z:(this.rng()-.5)*1.6}};if(u.state==="commuter_wait"){const h=u.stop;u.x=h.x+u.homeOffset.x*.55,u.z=h.z+u.homeOffset.z*.55,u.yaw=h.facing+(this.rng()-.5)*.8,u.seat=this.rng()<.22,u.seat&&(u.x=h.x-h.right.x*.9+(this.rng()-.5)*.6,u.z=h.z-h.right.z*.9+(this.rng()-.5)*.6)}else{const h=c[u.corner];u.x=h.x,u.z=h.z}ox(u,this),u.state==="walk"&&u._pickNextEdge();const f=new U(ex(r),this.lodMat);return f.scale.setScalar(r.scale||1),f.position.set(u.x,u.seat?.02:.19,u.z),f.rotation.y=u.yaw,f.visible=!1,f.castShadow=!1,f.receiveShadow=!1,this.scene.add(f),u.lod=f,o.position.set(u.x,u.seat?.08:.19,u.z),o.rotation.y=u.yaw,this.scene.add(o),this.peds.push(u),u.state==="walk"&&this.walkers.push(u),u}_addExtraTraffic(){const e=this.traffic.cars.length;this.traffic.spawnCars(38,{extra:!0}),this.extraCars=this.traffic.cars.length-e}_buildCarLods(){for(const e of this.traffic.cars){const t=new U(tx(e.spec),this.carLodMat);t.position.set(e.x,dt,e.z),t.rotation.y=e.yaw,t.visible=!1,t.castShadow=!1,t.receiveShadow=!1,this.scene.add(t),e.lod=t}}_syncCarLods(e){for(const t of this.traffic.cars){const n=t.lod;if(!n)continue;const i=Math.hypot(t.x-e.x,t.z-e.z),a=t.pulledOver||i<J1;t.root.visible=a,n.visible=!a,a||(n.position.set(t.x,dt,t.z),n.rotation.y=t.yaw)}}update(e,t,n={}){if(!(e>0))return;this.time+=e;const i=!!n.night,a=!!n.wet,r=!!n.emergency,o=t?.pos||{x:-150,z:-196},l=t&&!t.inVehicle;this._updateBuses(e,i,a),this._updateCommuters(e,o),this._updateWalkers(e,o,l,r),this._updateBusDoors(e),this._syncCarLods(o)}_updateBuses(e,t,n){for(const i of this.buses){const a=i.waypoints;let r=a[i.wp],o=r.x-i.x,l=r.z-i.z,c=Math.hypot(o,l);if(c>80){const f=a[(i.wp+a.length-1)%a.length];i.x=f.x,i.z=f.z,i.speed=0,o=r.x-i.x,l=r.z-i.z,c=Math.hypot(o,l)}const d=Math.atan2(o,l),u=Z1(d-i.yaw);if(i.yaw+=Be(u,-1,1)*Math.min(1,e*2.3),i.dwell>0)i.dwell-=e,i.speed=0,i.stopPulse=1,this._serviceBusStop(i,r),i.dwell<=0&&(r.stop&&i.served.add(r.stop.id),this._advanceBusWaypoint(i));else{i.stopPulse=Math.max(0,i.stopPulse-e*1.5);const f=a[i.wp];let h=i.cruise;f.corner&&(h=Math.min(h,5.4));const m=this._nextStopAhead(i);if(m&&!i.served.has(m.stopRef)){const p=m.dist;p<26&&(h=Math.min(h,Math.max(0,Math.sqrt(Math.max(0,2*2.4*(p-.4))))))}Math.abs(u)>.35&&(h=Math.min(h,4.6));const g=h>i.speed?2.5:4.6;i.speed+=Be(h-i.speed,-g*e,g*e),i.x+=Math.sin(i.yaw)*i.speed*e,i.z+=Math.cos(i.yaw)*i.speed*e;const v=f.stopRef!==void 0?.9:f.corner?3:2.4;if(c<v)if(f.stopRef!==void 0){const p=this.stops[f.stopRef];p&&!i.served.has(p.id)?(i.speed=0,i.dwell=5.4,i.stopPulse=1,i.x=f.x,i.z=f.z,i.yaw=Math.atan2(p.roadDir.x,p.roadDir.z),p.dwellPulse=1,this._beginBusStop(i,p)):this._advanceBusWaypoint(i)}else this._advanceBusWaypoint(i);Math.hypot(i.x-i.lastX,i.z-i.lastZ)>.02?(i.lastX=i.x,i.lastZ=i.z,i.stuckT=0):(i.stuckT+=e)>5&&(i.stuckT=0,this._advanceBusWaypoint(i,!0))}i.root.position.set(i.x,dt,i.z),i.root.rotation.y=i.yaw}}_advanceBusWaypoint(e,t=!1){if(e.waypoints[e.wp],e.wp=(e.wp+1)%e.waypoints.length,e.wp===0&&e.served.clear(),e._boardStarted=null,e._servedThisDwell=null,t){const n=e.waypoints[e.wp];e.x=n.x,e.z=n.z,e.speed=0,e.yaw=Math.atan2(e.waypoints[(e.wp+1)%e.waypoints.length].x-n.x,e.waypoints[(e.wp+1)%e.waypoints.length].z-n.z)}}_nextStopAhead(e){for(let t=0;t<=8;t++){const n=(e.wp+t)%e.waypoints.length;if(t>0&&n===0)break;const i=e.waypoints[n];if(i.stopRef!==void 0&&!e.served.has(i.stopRef)){let a=Math.hypot(i.x-e.x,i.z-e.z);return{stopRef:i.stopRef,dist:a,wp:n}}}return null}_beginBusStop(e,t){if(e._servedThisDwell===t.id)return;e._servedThisDwell=t.id;let n=0;for(let i=e.passengers.length-1;i>=0&&n<3;i--){const a=e.passengers[i];a.alightStop===t.id&&(e.passengers.splice(i,1),a.bus=null,a.state="alighting",a.x=t.roadX-t.roadDir.x*.4,a.z=t.roadZ-t.roadDir.z*.4,a.root.position.set(a.x,.2,a.z),a.root.visible=!0,a.mode="walk",a.targetStop=t,a.homeOffset={x:(this.rng()-.5)*1.5,z:(this.rng()-.5)*1.5},n++)}}_serviceBusStop(e,t){if(t.stopRef===void 0)return;const n=this.stops[t.stopRef];if(n&&(!e._boardStarted||e._boardStarted!==n.id)){e._boardStarted=n.id;let i=0;for(const a of n.waiting.slice()){if(i>=3)break;if(a.state!=="commuter_wait"||a.bus)continue;a.state="boarding",a.bus=e,a.seat=!1,a.targetStop=n,a.tx=n.roadX,a.tz=n.roadZ;const r=n.loop.stopsList,o=2+Math.floor(this.rng()*Math.min(4,r.length-2));a.alightStop=r[(n.loopIndex+o)%r.length].id,i++}}}_updateBusDoors(e){for(const t of this.buses){const n=t.dwell>0?1:0;t.doorOpen+=Be(n-t.doorOpen,-e*2.8,e*2.8);const i=t.doorOpen*t.doorOpen*(3-2*t.doorOpen);for(const a of t.doors)a.leafF.position.z=a.baseF+i*.46,a.leafB.position.z=a.baseB-i*.46}}_updateCommuters(e,t){for(const n of this.peds){if(!["commuter_wait","boarding","alighting","riding"].includes(n.state))continue;const i=n.root,a=n.lod;if(n.state==="riding"){i.visible=!1,a&&(a.visible=!1);continue}const o=(t?Math.hypot(n.x-t.x,n.z-t.z):0)<=hd,l=(c=.19)=>{i.visible=o,a&&(a.visible=!o,o||(a.position.set(n.x,c,n.z),a.rotation.y=n.yaw))};if(n.state==="commuter_wait"){if(i.position.set(n.x,n.seat?.08:.19,n.z),i.rotation.y=n.yaw+Math.sin(this.time*.5+n.homeOffset.x*10)*.25,l(n.seat?.02:.19),o){let c="idle";n.seat?c="sit":n.look.phone&&(c="phone"),Pn(i,e,0,c)}continue}if(n.state==="boarding"){const c=n.targetStop,d=c.roadX,u=c.roadZ,f=d-n.x,h=u-n.z,m=Math.hypot(f,h);if(m<.65){n.state="riding",i.visible=!1,a&&(a.visible=!1);const v=c.waiting.indexOf(n);v>=0&&c.waiting.splice(v,1);const p=n.bus;if(p&&!p.passengers.includes(n)&&(p.passengers.push(n),p.passengers.length>p.capacity)){const x=p.passengers.shift();x.bus=null,x.state="alighting",x.targetStop=c,x.x=c.roadX,x.z=c.roadZ,x.root.visible=!0}continue}const g=2.6;n.x+=f/m*g*e,n.z+=h/m*g*e,n.yaw=Math.atan2(f,h),i.position.set(n.x,.19,n.z),i.rotation.y=n.yaw,l(),o&&Pn(i,e,g,"walk")}else if(n.state==="alighting"){const c=n.targetStop,d=c.x+n.homeOffset.x,u=c.z+n.homeOffset.z,f=d-n.x,h=u-n.z,m=Math.hypot(f,h);if(m<.5){n.state="commuter_wait",n.x=d,n.z=u,n.seat=!1,n.yaw=c.facing+(this.rng()-.5)*.6,c.waiting.includes(n)||c.waiting.push(n),i.position.set(n.x,.19,n.z),i.rotation.y=n.yaw,l();continue}const g=2.2;n.x+=f/m*g*e,n.z+=h/m*g*e,n.yaw=Math.atan2(f,h),i.position.set(n.x,.19,n.z),i.rotation.y=n.yaw,l(),o&&Pn(i,e,g,"walk")}}}_updateWalkers(e,t,n,i){const a=(o,l)=>Math.hypot(o-t.x,l-t.z),r=this.world.signalState;for(const o of this.walkers){const l=a(o.x,o.z);if(l>Q1){o.root.visible=!1,o.lod&&(o.lod.visible=!1);continue}const c=l<=hd,d=()=>{o.root.visible=c,o.lod&&(o.lod.visible=!c,c||(o.lod.position.set(o.x,.19,o.z),o.lod.rotation.y=o.yaw))};if(d(),o.reactT>0){o.reactT-=e;const h=t.x-o.x,m=t.z-o.z;l<8&&Ga(o,h,m),o.root.position.set(o.x,.19,o.z),o.root.rotation.y=o.yaw,d(),c&&Pn(o.root,e,0,o.kind==="phone"?"phone":o.reactMode||"idle");continue}if(n&&l<3.2&&o.state==="walk"){o.reactT=1.2+this.rng()*1.4,o.reactMode=this.rng()<.5?"talk":"idle";const h=t.x-o.x,m=t.z-o.z;Ga(o,h,m),d();continue}if(i&&l<18){o.reactT=1.6,o.reactMode="idle";const h=t.x-o.x,m=t.z-o.z;Ga(o,h,m),d();continue}if(o.state==="waiting_cross"){o.waitT-=e;let h=o.waitT<=0;if(h&&o.crossNode){const m=o.crossAxis==="ns"?r.ns:r.ew;K1(o.crossNode.i,o.crossNode.j)&&m!=="red"&&(h=!1)}if(h){const m=Math.hypot(o.tx-o.x,o.tz-o.z);if(m>.1){const g=(o.tx-o.x)/m,v=(o.tz-o.z)/m;for(const p of this.traffic.cars){const x=p.x-o.x,y=p.z-o.z,_=x*g+y*v,M=Math.abs(x*v-y*g);if(_>-2&&_<m+4&&M<4.5&&(p.speed||0)>1){h=!1;break}}}}if(!h){o.root.position.set(o.x,.19,o.z),Ga(o,o.tx-o.x,o.tz-o.z),d(),c&&Pn(o.root,e,0,o.kind==="phone"?"phone":"idle");continue}o.state="crossing"}let u=!0,f=o.speed;if(o.state==="crossing"&&(f=o.speed*1.25),o.pauseT>0?(o.pauseT-=e,u=!1,f=0):o.state==="walk"&&this.rng()<e*.02&&(o.pauseT=1.2+this.rng()*2.2),u){const h=o.tx-o.x,m=o.tz-o.z,g=Math.hypot(h,m);g>.001&&(o.yaw=Math.atan2(h,m));const v=f*e;v>=g?(o.x=o.tx,o.z=o.tz,o.state==="crossing"?(o.block=o.targetBlock,o.corners=this._blockCorners(o.block),o.corner=o.targetCorner,o.state="walk",o.crossAxis=null,o.crossNode=null,o._pickNextEdge()):(o.corner=o._nextCorner,o._atCorner())):(o.x+=h/g*v,o.z+=m/g*v,o._distTravelled=(o._distTravelled||0)+v)}if(o.root.position.set(o.x,.19,o.z),o.root.rotation.y=o.yaw,d(),c){const h=o.state==="crossing"?"walk":f>.1?o.kind==="jogger"?"run":"walk":o.kind==="phone"?"phone":"idle";Pn(o.root,e,f,h)}}}findNearbyPed(e,t=3.4){let n=null,i=t;for(const a of this.peds){if(["riding","boarding"].includes(a.state))continue;const r=Math.hypot(a.x-e.x,a.z-e.z);r<i&&(i=r,n=a)}return n}talkTo(e){if(!e)return"";e.reactT=2.8,e.reactMode="talk";const t=[`"Good afternoon, officer. It's been quiet around here today."`,'"I saw a patrol car circling earlier — everything alright?"',`"The bus should be along any minute. It's usually on time."`,'"Traffic on the beltway was backed up this morning. Drive safe out there."','"Thank you for keeping an eye on the neighborhood, officer."',`"I'm just heading to the store and then catching Route 10 home."`,`"There was a fender bender near the intersection yesterday, but it's cleared now."`,'"Appreciate you all. Stay safe."'];return`${e.name}: ${this._pick(t)}`}dispose(){for(const e of this.buses)e.root.removeFromParent();for(const e of this.peds)e.root.removeFromParent(),e.lod&&(e.lod.removeFromParent(),e.lod.geometry?.dispose());for(const e of this.traffic.cars)e.lod&&(e.lod.removeFromParent(),e.lod.geometry?.dispose(),delete e.lod);this.buses.length=0,this.peds.length=0}}function Ga(s,e,t){Math.abs(e)+Math.abs(t)<1e-4||(s.yaw=Math.atan2(e,t))}const rx={_pickNextEdge(){this.corners[this.corner];const s=this.corners[(this.corner+this.dir+4)%4];this._nextCorner=(this.corner+this.dir+4)%4,this.tx=s.x,this.tz=s.z},_atCorner(){const s=this.block,e=this.corner,t=this._rng,n=[],i=s.bx,a=s.bz,r={0:[{ni:i-1,nj:a,tc:1,axis:"ns",node:[i,a],dir:[-1,0]},{ni:i,nj:a-1,tc:3,axis:"ew",node:[i,a],dir:[0,-1]}],1:[{ni:i+1,nj:a,tc:0,axis:"ns",node:[i+1,a],dir:[1,0]},{ni:i,nj:a-1,tc:2,axis:"ew",node:[i+1,a],dir:[0,-1]}],2:[{ni:i+1,nj:a,tc:3,axis:"ns",node:[i+1,a+1],dir:[1,0]},{ni:i,nj:a+1,tc:0,axis:"ew",node:[i+1,a+1],dir:[0,1]}],3:[{ni:i-1,nj:a,tc:2,axis:"ns",node:[i,a+1],dir:[-1,0]},{ni:i,nj:a+1,tc:1,axis:"ew",node:[i,a+1],dir:[0,1]}]};for(const l of r[e]){if(l.ni<ct||l.ni>ut||l.nj<ct||l.nj>ut)continue;const c=this._world.blocks.find(u=>u.bx===l.ni&&u.bz===l.nj);if(!c)continue;const d=this._blockCorners(c);n.push({...l,block:c,target:d[l.tc]})}let o=null;if(n.length&&t()<.34&&(o=n[Math.floor(t()*n.length)]),o){this.state="waiting_cross",this.targetBlock=o.block,this.targetCorner=o.tc,this.tx=o.target.x,this.tz=o.target.z,this.crossAxis=o.axis,this.crossNode={i:o.node[0],j:o.node[1]},this.waitT=.4+t()*1.2;return}this._pickNextEdge()}};function ox(s,e){Object.assign(s,rx),s._rng=()=>e.rng(),s._world=e.world,s._blockCorners=t=>e._blockCorners(t)}class lx{constructor(){this.ctx=null,this.ready=!1,this.vol={master:.8,sfx:.8,radio:.75,music:.35},this.st={engine:0,speed:0,siren:!1,sirenMode:0,rain:0,wind:0,horn:!1},this._time=0}init(){if(this.ctx||typeof window>"u")return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e}catch{return}const t=this.ctx;this.master=t.createGain(),this.master.connect(t.destination),this.sfx=t.createGain(),this.sfx.connect(this.master),this.radio=t.createGain(),this.radio.connect(this.master),this.music=t.createGain(),this.music.connect(this.master),this.applyVolumes();const n=t.sampleRate*2;this.noiseBuf=t.createBuffer(1,n,t.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let h=0;h<n;h++)i[h]=Math.random()*2-1;this.engGain=t.createGain(),this.engGain.gain.value=0,this.engFilter=t.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=420,this.engFilter.Q.value=1.4,this.engOsc1=t.createOscillator(),this.engOsc1.type="sawtooth",this.engOsc1.frequency.value=55,this.engOsc2=t.createOscillator(),this.engOsc2.type="triangle",this.engOsc2.frequency.value=27.5;const a=t.createGain();a.gain.value=.7,this.engOsc1.connect(this.engFilter),this.engOsc2.connect(a),a.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.sfx),this.engOsc1.start(),this.engOsc2.start(),this.sirenGain=t.createGain(),this.sirenGain.gain.value=0,this.sirenFilter=t.createBiquadFilter(),this.sirenFilter.type="lowpass",this.sirenFilter.frequency.value=2600,this.sirenOsc=t.createOscillator(),this.sirenOsc.type="sawtooth",this.sirenOsc.frequency.value=700,this.sirenOsc2=t.createOscillator(),this.sirenOsc2.type="square",this.sirenOsc2.frequency.value=350;const r=t.createGain();r.gain.value=.25,this.sirenOsc.connect(this.sirenFilter),this.sirenOsc2.connect(r),r.connect(this.sirenFilter),this.sirenFilter.connect(this.sirenGain),this.sirenGain.connect(this.sfx),this.sirenOsc.start(),this.sirenOsc2.start();const o=t.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0,this.rainFilter=t.createBiquadFilter(),this.rainFilter.type="highpass",this.rainFilter.frequency.value=900,this.rainGain=t.createGain(),this.rainGain.gain.value=0,o.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.sfx),o.start();const l=t.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0,this.windFilter=t.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=380,this.windGain=t.createGain(),this.windGain.gain.value=0,l.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.sfx),l.start(),this.musicGain=t.createGain(),this.musicGain.gain.value=.06,this.musicFilter=t.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=620,this.musicFilter.Q.value=.6;const c=[55,110,164.81,220,329.63],d=[.5,.32,.22,.14,.07];c.forEach((h,m)=>{const g=t.createOscillator();g.type=m<2?"sawtooth":"triangle",g.frequency.value=h,g.detune.value=(m%2?1:-1)*(4+m*2);const v=t.createGain();v.gain.value=d[m],g.connect(v),v.connect(this.musicFilter),g.start()});const u=t.createOscillator();u.frequency.value=.06;const f=t.createGain();f.gain.value=.018,u.connect(f),f.connect(this.musicGain.gain),u.start(),this.musicFilter.connect(this.musicGain),this.musicGain.connect(this.music),this.ready=!0}unlock(){this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setVolumes(e){e&&(this.vol={master:e.master??.8,sfx:e.sfx??.8,radio:e.radio??.75,music:e.music??.35},this.applyVolumes())}applyVolumes(){if(!this.ctx)return;const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master,e,.05),this.sfx.gain.setTargetAtTime(this.vol.sfx,e,.05),this.radio.gain.setTargetAtTime(this.vol.radio,e,.05),this.music.gain.setTargetAtTime(this.vol.music,e,.05)}setMusicLevel(e){this.ready&&this.music.gain.setTargetAtTime(this.vol.music*e,this.ctx.currentTime,.4)}tone(e,t,{type:n="sine",gain:i=.15,dest:a=null,when:r=0,slideTo:o=null,attack:l=.008}={}){if(!this.ready)return;const c=this.ctx,d=c.currentTime+r,u=c.createOscillator();u.type=n,u.frequency.setValueAtTime(e,d),o&&u.frequency.exponentialRampToValueAtTime(Math.max(20,o),d+t);const f=c.createGain();f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),d+l),f.gain.exponentialRampToValueAtTime(1e-4,d+t),u.connect(f),f.connect(a||this.sfx),u.start(d),u.stop(d+t+.03)}noise(e,{gain:t=.2,dest:n=null,when:i=0,type:a="lowpass",freq:r=800,q:o=.8,slideTo:l=null}={}){if(!this.ready)return;const c=this.ctx,d=c.currentTime+i,u=c.createBufferSource();u.buffer=this.noiseBuf,u.loop=!0;const f=c.createBiquadFilter();f.type=a,f.frequency.setValueAtTime(r,d),f.Q.value=o,l&&f.frequency.exponentialRampToValueAtTime(Math.max(30,l),d+e);const h=c.createGain();h.gain.setValueAtTime(1e-4,d),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),d+.012),h.gain.exponentialRampToValueAtTime(1e-4,d+e),u.connect(f),f.connect(h),h.connect(n||this.sfx),u.start(d,Math.random()),u.stop(d+e+.03)}play(e){if(!(!this.ready&&(this.init(),!this.ready)))switch(e){case"click":this.tone(680,.05,{type:"triangle",gain:.09});break;case"confirm":this.tone(660,.07,{type:"triangle",gain:.11}),this.tone(990,.1,{type:"triangle",gain:.1,when:.07});break;case"open":this.tone(520,.06,{type:"sine",gain:.1}),this.tone(780,.08,{type:"sine",gain:.09,when:.05});break;case"close":this.tone(600,.06,{type:"sine",gain:.09}),this.tone(400,.08,{type:"sine",gain:.08,when:.05});break;case"error":this.tone(180,.16,{type:"square",gain:.07}),this.tone(140,.2,{type:"square",gain:.06,when:.09});break;case"radio":this.noise(.07,{gain:.08,type:"bandpass",freq:1800,q:1.2,dest:this.radio}),this.tone(1180,.06,{type:"square",gain:.045,dest:this.radio,when:.05}),this.tone(1180,.06,{type:"square",gain:.045,dest:this.radio,when:.14});break;case"dispatch":this.tone(980,.09,{type:"square",gain:.045,dest:this.radio}),this.tone(1320,.12,{type:"square",gain:.045,dest:this.radio,when:.13}),this.noise(.14,{gain:.05,type:"bandpass",freq:2e3,dest:this.radio,when:.28});break;case"success":[523.25,659.25,783.99,1046.5].forEach((t,n)=>this.tone(t,.16,{type:"triangle",gain:.09,when:n*.07}));break;case"cash":this.tone(1318,.08,{type:"triangle",gain:.09}),this.tone(1760,.16,{type:"triangle",gain:.08,when:.07});break;case"evidence":this.noise(.05,{gain:.16,type:"highpass",freq:1400}),this.noise(.08,{gain:.1,type:"bandpass",freq:900,when:.06});break;case"horn":this.tone(415,.42,{type:"square",gain:.07}),this.tone(523,.42,{type:"square",gain:.06});break;case"crash":this.noise(.36,{gain:.34,type:"lowpass",freq:900,slideTo:160}),this.tone(72,.32,{type:"sine",gain:.25,slideTo:38});break;case"thunder":this.noise(1.6,{gain:.24,type:"lowpass",freq:220,slideTo:60}),this.tone(46,1.3,{type:"sine",gain:.16,when:.1});break;case"step":this.noise(.04,{gain:.025,type:"lowpass",freq:500});break;case"promotion":[392,523.25,659.25,783.99,1046.5].forEach((t,n)=>this.tone(t,.24,{type:"triangle",gain:.1,when:n*.11}));break;case"siren":this.tone(700,.12,{type:"square",gain:.05,slideTo:1400});break}}update(e,t){if(!this.ready)return;Object.assign(this.st,t);const n=this.ctx,i=n.currentTime,a=this.st.engine||0,r=Math.abs(this.st.speed||0),o=this.st.inVehicle?.04+a*.06+Math.min(1,r/26)*.04:0;this.engGain.gain.setTargetAtTime(o,i,.08);const l=48+r*2.6+Math.max(0,a)*16+(this.st.throttleBack?8:0);this.engOsc1.frequency.setTargetAtTime(l,i,.06),this.engOsc2.frequency.setTargetAtTime(l*.5,i,.06),this.engFilter.frequency.setTargetAtTime(320+r*26+a*180,i,.1);const c=this.st.siren?1:0;if(this.sirenGain.gain.setTargetAtTime(c*.075,i,.05),c){this._time+=e;const d=this._time,u=this.st.sirenMode||0;let f=700;u===0?f=620+(Math.sin(d*2.4)*.5+.5)*880:u===1?f=880+(Math.sin(d*11)*.5+.5)*720:u===2?f=d%.8<.4?700:1350:f=1040+Math.sin(d*5.5)*180,this.sirenOsc.frequency.setTargetAtTime(f,i,.015),this.sirenOsc2.frequency.setTargetAtTime(f*.5,i,.015)}this.rainGain.gain.setTargetAtTime((this.st.rain||0)*.16,i,.4),this.windGain.gain.setTargetAtTime(.012+(this.st.wind||0)*.025,i,.5)}}const de=(s="")=>String(s).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ro=(s,e)=>Math.max(0,Math.min(100,s/e*100)),ud=(s="")=>s.split(/\s+/).filter(Boolean).slice(0,2).map(e=>e[0]).join("").toUpperCase()||"??",cx={arrest:"ARREST",evidence:"EVIDENCE",ems:"EMS",done:"REPORT",info:"FIELD"},dx={arrest:"red",evidence:"blue",ems:"green",done:"gold",info:""},hx={arrest:"Detain Suspect",evidence:"Collect Evidence",ems:"Confirm EMS",done:"Complete Final Step",info:"Complete Step"},ux={station:"#274c7c",hospital:"#5b2b34",school:"#4a3d1d",park:"#1d4a33",riverpark:"#1d4a45",mall:"#3a3357",gas:"#3a3a2a",fastfood:"#4a3324",hotel:"#3c3350",apartments:"#2f3b50",construction:"#4a3b24",firestation:"#572b27",market:"#3a3357",autoshop:"#2f3f45",downtown:"#1e3452",residential:"#233448",suburban:"#253c4a",commercial:"#28394f",industrial:"#30363f",woodland:"#1d3b2b",rural:"#1d3b2b"},fx={"Police Headquarters":"HQ","Memorial Medical Center":"Medical Ctr","Sam Houston High School":"High School","Discovery Green Park":"Park","Lone Star Mall":"Mall","Lone Star Fuel":"Fuel","Downtown Houston":"Downtown","Residential District":"Residential","Suburban Heights":"Suburban","Commerce District":"Commerce","Ship Channel Industrial":"Ship Channel","Buffalo Bayou Park":"Bayou Park","Piney Woods":"Woods","Harris County Rural":"Rural"};class px{constructor(e){this.game=e,this.modalStack=[],this.joy={x:0,y:0,active:!1,pointerId:null},this.look={pointerId:null,lastX:0,lastY:0},this.toasts=[],this.radioMessages=[],this._lastHud={},this._range=null,this._rangeTimers=[],this._bound=!1,this.$=t=>document.getElementById(t)}init(){if(this._bound)return;this._bound=!0;const e=this.$;e("menuStart")?.addEventListener("click",()=>this.game.startOrResumeShift());const t=()=>this.openModal("career"),n=()=>this.openModal("garage"),i=()=>this.openModal("settings");e("menuCareer")?.addEventListener("click",t),e("menuCareerTop")?.addEventListener("click",t),e("menuGarage")?.addEventListener("click",n),e("menuSettings")?.addEventListener("click",i),e("menuSettingsTop")?.addEventListener("click",i),e("btnPause")?.addEventListener("click",()=>this.game.pauseGame()),e("btnPrimary")?.addEventListener("click",()=>this.game.usePrimary()),e("btnSiren")?.addEventListener("click",()=>this.game.cycleSiren()),e("btnLights")?.addEventListener("click",()=>this.game.toggleLights()),e("btnTStop")?.addEventListener("click",()=>this.game.trafficStopAction()),e("btnHorn")?.addEventListener("click",()=>this.game.horn()),e("btnCad")?.addEventListener("click",()=>this.game.openCAD()),e("hudCallCard")?.addEventListener("click",l=>{const c=l.target.closest("[data-act]");if(!c)return;const d=c.dataset.act,u=this.game.currentCall||this.game.nearestOpenCall();u&&(d==="respond"?this.game.respondToCall(u):d==="work"?this.game.openCallPanel(u):d==="mdt"&&this.game.openCAD())}),e("hudCustody")?.addEventListener("click",()=>this.game.openBooking()),e("modalPanel")?.addEventListener("click",l=>{const c=l.target.closest("[data-act]");!c||c.disabled||(l.preventDefault(),l.stopPropagation(),this.handleAction(c.dataset.act,c.dataset,c,l))}),e("modalBackdrop")?.addEventListener("click",()=>this.closeModal());const a=e("joyZone");if(a){const l=d=>{if(!this.joy.active||d.pointerId!==this.joy.pointerId)return;const u=a.getBoundingClientRect(),f=u.left+u.width/2,h=u.top+u.height/2;let m=d.clientX-f,g=d.clientY-h;const v=u.width*.34,p=Math.hypot(m,g);p>v&&(m=m/p*v,g=g/p*v),this.joy.x=m/v,this.joy.y=g/v;const x=this.$("joyKnob");x&&(x.style.transform=`translate(${m}px, ${g}px)`)},c=d=>{if(d.pointerId!==this.joy.pointerId)return;this.joy.active=!1,this.joy.pointerId=null,this.joy.x=0,this.joy.y=0,a.classList.remove("active");const u=this.$("joyKnob");u&&(u.style.transform="translate(0px, 0px)")};a.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),this.joy.active=!0,this.joy.pointerId=d.pointerId,a.classList.add("active");try{a.setPointerCapture(d.pointerId)}catch{}l(d)}),a.addEventListener("pointermove",d=>{d.preventDefault(),l(d)}),a.addEventListener("pointerup",c),a.addEventListener("pointercancel",c),a.addEventListener("lostpointercapture",c)}const r=e("touchPad");if(r){r.addEventListener("contextmenu",c=>c.preventDefault()),r.addEventListener("pointerdown",c=>c.stopPropagation()),r.addEventListener("pointerdown",c=>{const d=c.target.closest(".tbtn");d&&d.classList.add("pressed")});const l=()=>r.querySelectorAll(".pressed").forEach(c=>c.classList.remove("pressed"));r.addEventListener("pointerup",l),r.addEventListener("pointercancel",l),r.addEventListener("pointerleave",l)}const o=this.$("game");if(o){o.addEventListener("contextmenu",c=>c.preventDefault()),o.addEventListener("pointerdown",c=>{if(!(this.game.mode!=="play"||this.hasModal())&&!(c.button!==void 0&&c.button!==0)){this.look.pointerId=c.pointerId,this.look.lastX=c.clientX,this.look.lastY=c.clientY;try{o.setPointerCapture(c.pointerId)}catch{}}}),o.addEventListener("pointermove",c=>{if(this.look.pointerId!==c.pointerId)return;const d=c.clientX-this.look.lastX,u=c.clientY-this.look.lastY;this.look.lastX=c.clientX,this.look.lastY=c.clientY,this.game.onLookDelta(d,u)});const l=c=>{this.look.pointerId===c.pointerId&&(this.look.pointerId=null)};o.addEventListener("pointerup",l),o.addEventListener("pointercancel",l),o.addEventListener("lostpointercapture",l),o.addEventListener("wheel",c=>{c.preventDefault(),this.game.onWheelDelta(c.deltaY)},{passive:!1})}window.addEventListener("resize",()=>this.game.onResize()),this.applyTouchMode()}setLoading(e,t){const n=this.$("loadingFill"),i=this.$("loadingText");n&&(n.style.width=`${Math.round(Be(e,0,1)*100)}%`),i&&t&&(i.textContent=t)}hideLoading(){const e=this.$("loading");e&&(e.classList.add("fade-out"),setTimeout(()=>e.classList.add("hidden"),520))}showMenu(){const e=this.$("menu");e&&e.classList.remove("hidden"),this.$("hud")?.classList.add("hidden"),this.refreshMenu()}hideMenu(){this.$("menu")?.classList.add("hidden")}refreshMenu(){const e=this.game,t=e.profile,n=bn(t.xp),i=!!t.shift.active,a=this.$("menuStartLabel");a&&(a.textContent=i?"RESUME SHIFT":t.stats.shifts>0?"START NEXT SHIFT":"START SHIFT");const r=this.$("menuProfile");if(r){const o=dd(t.division),l=Vt[t.vehicleId];r.innerHTML=`
        <span class="mp-chip gold">★ <b>${de(n.rank.name)}</b></span>
        <span class="mp-chip">Shift <b>${t.shift.number}</b>${i?" • In Progress":""}</span>
        <span class="mp-chip">${de(o.name)}</span>
        <span class="mp-chip">Unit <b>${de(l?.unit||"2A-14")}</b></span>
        <span class="mp-chip">${Sn(t.money)}</span>
        <span class="mp-chip">${t.stats.calls} Calls • ${t.stats.stops} Stops</span>
        ${e.ambient?.manifest?`<span class="mp-chip">City Life <b>${e.ambient.manifest.total}</b> live details</span>`:""}`}}showHud(){this.$("hud")?.classList.remove("hidden"),this.$("menu")?.classList.add("hidden")}setHudVisible(e){this.$("hud")?.classList.toggle("hidden",!e)}useTouch(){return!!this.touchMode}applyTouchMode(){const e=this.game.profile.settings.touch||"auto";let t;e==="on"?t=!0:e==="off"?t=!1:t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0,this.touchMode=t;const n=this.$("hud");n&&n.classList.toggle("touch-mode",t),this.$("joyZone")?.classList.toggle("hidden",!t),this.$("touchPad")?.classList.toggle("hidden",!t),this.$("joyZone")?.classList.toggle("lefty",!!this.game.profile.settings.leftHanded),document.documentElement.style.setProperty("--hud-scale",this.game.profile.settings.hudScale||1),this.game.player&&this.game.onTouchModeChanged?.(t)}toast(e,t="info",n=3200){const i=this.$("toastStack");if(!i)return;const a=document.createElement("div");for(a.className=`toast ${t}`,a.textContent=e,i.appendChild(a);i.children.length>4;)i.firstChild.remove();setTimeout(()=>{a.classList.add("out"),setTimeout(()=>a.remove(),320)},n)}radio(e){this.radioMessages.unshift({text:e,t:Date.now()}),this.radioMessages.length>4&&this.radioMessages.pop();const t=this.$("radioTicker"),n=this.$("radioTickerText");t&&n&&(t.classList.remove("hidden"),n.textContent=e)}setPrompt(e){const t=this.$("prompt");if(!t)return;if(!e){t.classList.add("hidden");return}const n=e.key+"|"+e.text+"|"+(this.touchMode?"t":"d");this._lastHud.promptSig!==n&&(this._lastHud.promptSig=n,t.innerHTML=this.touchMode?`<span>${de(e.text)}</span>`:`<b>${de(e.key||"E")}</b><span>${de(e.text)}</span>`,t.classList.remove("hidden"))}hasModal(){return this.modalStack.length>0}topModal(){return this.modalStack[this.modalStack.length-1]||null}openModal(e,t={},n={}){n.replace&&this.modalStack.length?this.modalStack[this.modalStack.length-1]={kind:e,data:t}:this.modalStack.push({kind:e,data:t}),this.renderModal(),this.game.onModalChange?.()}closeModal(){this.modalStack.length&&(this.modalStack.pop(),this.renderModal(),this.game.onModalChange?.())}clearModals(){this.modalStack.length=0,this.renderModal(),this.game.onModalChange?.()}updateModal(){if(!this.modalStack.length)return;const e=this.$("modalPanel")?.querySelector(".m-body"),t=e?e.scrollTop:0;this.renderModal(t)}cleanupTransient(){for(const e of this._rangeTimers)clearTimeout(e),clearInterval(e);this._rangeTimers=[],this._range=null}renderModal(e=0){this.cleanupTransient();const t=this.$("modalRoot"),n=this.$("modalPanel");if(!t||!n)return;if(!this.modalStack.length){t.classList.add("hidden"),n.innerHTML="",n.className="modal-panel";return}const i=this.topModal(),a=this.renderModalContent(i.kind,i.data);n.className=`modal-panel ${a.panelClass||""}`,n.innerHTML=a.html,t.classList.remove("hidden"),a.after&&a.after(n);const r=n.querySelector(".m-body");r&&e&&(r.scrollTop=e)}hideModalForGameplay(){this.clearModals()}renderModalContent(e,t){switch(e){case"pause":return this.renderPause();case"mdt":return this.renderMDT();case"call":return this.renderCall(t);case"stop":return this.renderStop();case"booking":return this.renderBooking();case"career":return this.renderCareer();case"garage":return this.renderGarage();case"settings":return this.renderSettings();case"summary":return this.renderSummary(t);case"tutorial":return this.renderTutorial();case"range":return this.renderRange();case"confirm":return this.renderConfirm(t);default:return{html:this.head("","ERROR","Unknown panel")+'<div class="m-body"><p class="muted">Panel unavailable.</p></div>'}}}head(e,t,n,i="",a=!0){return`<div class="m-head">
      <div class="m-head-icon">${e||"★"}</div>
      <div class="m-title-wrap">
        <div class="m-kicker">${de(t)}</div>
        <div class="m-title">${de(n)}</div>
        ${i?`<div class="m-sub">${de(i)}</div>`:""}
      </div>
      ${a?'<button class="m-close" data-act="modal-close" aria-label="Close">✕</button>':""}
    </div>`}renderPause(){const e=this.game,t=e.profile,n=bn(t.xp);return{panelClass:"narrow",html:`
        ${this.head("≡","COMMAND MENU","Paused",`Shift ${t.shift.number} • ${ja(e.clockMin()/60)} • ${n.rank.name}`)}
        <div class="m-body">
          <div class="pause-grid">
            <button class="pause-btn full" data-act="pause-resume"><span class="pb-ico">▶</span><span>Resume Patrol<small>Back to the streets</small></span></button>
            <button class="pause-btn" data-act="pause-mdt"><span class="pb-ico">▤</span><span>CAD / MDT<small>Active calls & records</small></span></button>
            <button class="pause-btn" data-act="pause-career"><span class="pb-ico">★</span><span>Career<small>Rank, stats & division</small></span></button>
            <button class="pause-btn" data-act="pause-garage"><span class="pb-ico">▰</span><span>Garage<small>Choose your patrol unit</small></span></button>
            <button class="pause-btn" data-act="pause-settings"><span class="pb-ico">⚙</span><span>Settings<small>Audio, controls & quality</small></span></button>
            <button class="pause-btn" data-act="pause-tutorial"><span class="pb-ico">?</span><span>How to Play<small>Controls & field guide</small></span></button>
            <button class="pause-btn" data-act="pause-endshift"><span class="pb-ico">⏻</span><span>End Shift<small>Finish & collect salary</small></span></button>
            <button class="pause-btn full" data-act="pause-mainmenu"><span class="pb-ico">⌂</span><span>Save & Return to Main Menu<small>Progress is saved automatically</small></span></button>
          </div>
        </div>`}}renderMDT(){const e=this.game,t=e.profile,n=e.calls.slice().sort((d,u)=>d.priority-u.priority),i=e.unitStatus(),a=i.code==="on_scene"?"on":i.code==="enroute"||i.code==="transporting"?"busy":"",r=n.length?n.map(d=>{const u=e.distanceToCall(d),f=e.currentCall&&e.currentCall.id===d.id,h=d.state==="on_scene";return`<div class="cad-call p${d.priority} ${f?"current":""}">
        <div class="row">
          <span class="pill ${d.priority===1?"red":d.priority===2?"orange":"blue"}">P${d.priority}</span>
          <span class="pill">${de(d.code)}</span>
          <span class="pill">${de(d.number)}</span>
          ${f?'<span class="pill gold">CURRENT</span>':""}
          <span class="grow"></span>
          <span class="tiny muted">${d.state==="on_scene"?"ON SCENE":`~${Math.round(u)} m`}</span>
        </div>
        <div class="cad-call-title">${de(d.title)}</div>
        <div class="cad-call-desc">${de(d.desc)}</div>
        <div class="tiny muted">${de(d.address)} • Caller: ${de(d.caller)} • ${de(d.timeLabel)}</div>
        <div class="row">
          <button class="btn btn-sm ${f?"btn-ghost":"btn-primary"}" data-act="cad-respond" data-id="${d.id}">${f?"UPDATE ROUTE":"RESPOND"}</button>
          ${h?`<button class="btn btn-sm btn-blue" data-act="cad-work" data-id="${d.id}">WORK SCENE</button>`:""}
        </div>
      </div>`}).join(""):'<div class="cad-empty">No active calls in queue.<br>Request an assignment or continue patrol.</div>',o=(t.records.calls||[]).slice(0,5),l=(t.records.citations||[]).slice(0,4),c=[...o.map(d=>`<div class="rec-item"><span class="pill ${d.priority===1?"red":"gold"}">${de(d.code||"CALL")}</span><b>${de(d.title)}</b><span class="rec-meta">${de(d.disposition||"Resolved")} • ${de(d.date||"")}</span></div>`),...l.map(d=>`<div class="rec-item"><span class="pill blue">CITE</span><b>${de(d.label)}</b><span class="rec-meta">${Sn(d.fine||0)} • ${de(d.date||"")}</span></div>`)].join("");return{panelClass:"wide",html:`
        ${this.head("▤","MOBILE DATA TERMINAL","Computer-Aided Dispatch",`Unit ${Vt[t.vehicleId]?.unit||"2A-14"} • ${t.name}`)}
        <div class="m-body">
          <div class="mdt-status ${a}"><span class="st-dot"></span><b>${de(i.label)}</b><span class="grow"></span><span class="muted tiny">Shift ${t.shift.number} • ${ja(this.game.clockMin()/60)}</span></div>
          <div class="m-section">
            <div class="sec-title"><span>Active Calls <b>(${n.length})</b></span>
              <button class="btn btn-sm btn-blue" data-act="cad-request" ${n.length>=4?"disabled":""}>+ REQUEST ASSIGNMENT</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">${r}</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Recent Records</span></div>
            ${c?`<div class="rec-list">${c}</div>`:'<div class="cad-empty">No reports filed yet this career.</div>'}
          </div>
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>`}}renderCall(e){const t=this.game;t.profile;const n=t.findCall(e?.id)||t.currentCall;if(!n)return{panelClass:"",html:this.head("!","CAD","Call Unavailable")+'<div class="m-body"><div class="cad-empty">This call is no longer active.</div></div><div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>'};const i=t.distanceToCall(n),a=n.state==="on_scene",r=n.steps.map((u,f)=>{const h=!!u.done,m=f===n.stepIndex&&!h;f>n.stepIndex;const g=h?"done":m?"next":"locked";let v="";return u.kind==="arrest"?v="Take the suspect into custody and apply handcuffs. The suspect must then be transported to HCP HQ Intake for booking.":u.kind==="evidence"?v=n.evidenceLabel?`Photograph, document and secure potential evidence: ${n.evidenceLabel}.`:"Photograph and document the scene for the report.":u.kind==="ems"?v="Confirm EMS is on scene, assist with patient care and transfer patient custody.":u.kind==="done"?v="Complete this final field action, then choose a disposition to clear the call and file the report.":v="Complete this field action and document the details in the incident log.",`<div class="step ${g}">
        <div class="step-num">${h?"✓":f+1}</div>
        <div class="step-main">
          <div class="row" style="gap:6px;align-items:center;">
            <div class="step-label grow">${de(u.label)}</div>
            <span class="pill ${dx[u.kind]||""} step-tag">${cx[u.kind]||"FIELD"}</span>
          </div>
          <div class="step-desc">${de(v)}</div>
          ${h&&u.log?`<div class="step-log">✓ ${de(u.log)}</div>`:""}
          ${m&&a?`<button class="btn btn-sm ${u.kind==="arrest"?"btn-danger":"btn-primary"} step-btn" data-act="call-step">${de(hx[u.kind]||"Complete Step")}</button>`:""}
        </div>
      </div>`}).join(""),o=n.evidence.length?`<div class="m-section"><div class="sec-title"><span>Evidence Logged <b>(${n.evidence.length})</b></span></div>
      <div class="evidence-list">${n.evidence.map(u=>`<div class="evidence-item"><span>◆</span><span><b>${de(u.number)}</b> — ${de(u.label)}</span></div>`).join("")}</div></div>`:"",l=n.stepIndex>=n.steps.length,c=n.arrested&&t.custody&&t.custody.callId===n.id;let d="";return a?l?d=`<div class="m-section ${c?"red":"green"}">
        <div class="sec-title"><span>Disposition <b>— Clear the call</b></span></div>
        ${c?`<div class="arrest-banner" style="margin-bottom:9px;"><span>⛓</span><span><b>${de(t.custody.person.name)}</b> is in custody. You can clear this call now, then transport and book the suspect at HCP HQ Intake (front plaza or patrol lot).</span></div>`:""}
        <div class="resolve-grid">
          <button class="btn btn-success" data-act="call-resolve" data-disp="resolved">CLEAR — RESOLVED</button>
          <button class="btn btn-blue" data-act="call-resolve" data-disp="advised">ADVISED & CLEARED</button>
          <button class="btn btn-ghost" data-act="call-resolve" data-disp="unfounded">UNFOUNDED</button>
          <button class="btn btn-ghost" data-act="call-resolve" data-disp="citation">CITATION ISSUED</button>
        </div>
      </div>`:d='<div class="m-section"><div class="arrest-banner"><span>📍</span><span>Complete each field action in order. The next available action is highlighted above.</span></div></div>':d=`<div class="m-section"><div class="arrest-banner"><span>🚔</span><span>${n.state==="enroute"?"You are en route. Arrive on scene to begin working the call.":"Respond to the call to stage the scene and unlock field actions."}</span></div>
        <div class="row" style="margin-top:8px;"><button class="btn btn-primary btn-block" data-act="cad-respond" data-id="${n.id}">RESPOND — ${Math.round(i)} m AWAY</button></div></div>`,{panelClass:"",html:`
        ${this.head("☎",`CAD CALL ${n.number} • ${n.code}`,n.title,`${n.address} • ${n.timeLabel}`)}
        <div class="m-body">
          <div class="m-section">
            <div class="row" style="margin-bottom:7px;">
              <span class="pill ${n.priority===1?"red":n.priority===2?"orange":"blue"}">PRIORITY ${n.priority}</span>
              <span class="pill ${a?"gold":""}">${a?"ON SCENE":n.state==="enroute"?"EN ROUTE":"PENDING"}</span>
              ${n.cctv>0?`<span class="pill blue">CCTV ${Math.round(n.cctv*100)}%</span>`:""}
              ${n.ems?'<span class="pill green">EMS</span>':""}
              ${n.fire?'<span class="pill red">FIRE</span>':""}
              ${n.caseId?`<span class="pill">${de(n.caseId)}</span>`:""}
            </div>
            <div class="call-summary">${de(n.desc)}</div>
            <div class="call-meta-grid" style="margin-top:9px;">
              <div class="kv"><small>Caller</small><b>${de(n.caller)}</b></div>
              <div class="kv"><small>Distance</small><b>${Math.round(i)} m</b></div>
              <div class="kv gold"><small>Value</small><b>${Math.round(n.xp*t.divisionBonusFor(n))} XP • ${Sn(t.callPayFor(n))}</b></div>
            </div>
          </div>
          ${o}
          <div class="m-section">
            <div class="sec-title"><span>Field Actions <b>(${n.steps.filter(u=>u.done).length}/${n.steps.length})</b></span>${a?"":'<span class="pill">LOCKED UNTIL ON SCENE</span>'}</div>
            <div class="steps">${r}</div>
          </div>
          ${d}
        </div>
        <div class="m-foot">
          <button class="btn btn-ghost" data-act="modal-close">RETURN TO PATROL</button>
        </div>`}}renderStop(){const e=this.game,t=e.currentStop;if(!t)return{panelClass:"",html:this.head("▣","TRAFFIC STOP","No Active Stop")+'<div class="m-body"><div class="cad-empty">No vehicle is currently pulled over.</div></div><div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>'};const n=t.record,i=n.vehicle,a=n.driver,r=`${i.year} ${i.make||""} ${i.model||""}`.trim(),o=[["Registration",n.queried?n.flags.registration:"Not queried"],["Insurance",n.queried?n.flags.insurance:"Not queried"],["License status",n.queried?n.flags.license:"Not queried"],["Warrants",n.queried?n.flags.warrants||"None found":"Not queried"]].map(([d,u])=>{const f=n.queried&&u!=="Valid"&&u!=="None found"&&u!=="Not queried";return`<div class="flag-row"><span>${d}</span><b class="${f?"red":n.queried?"green":"muted"}">${de(u)}</b></div>`}).join(""),l=n.notes.length?`<div class="stop-log">${n.notes.map(d=>`<div class="stop-log-item">${de(d)}</div>`).join("")}</div>`:"",c=n.queried||n.docs?`<div class="m-section">
        <div class="sec-title"><span>Enforcement — Issue Citation</span><span class="tiny muted">Fine paid to county</span></div>
        <div class="cite-list">${_h.map(d=>`<button class="cite-btn" data-act="stop-cite" data-id="${d.id}"><b>${de(d.label)}</b><small>${Sn(d.fine)} • ${d.points} pt${d.points===1?"":"s"}</small></button>`).join("")}</div>
      </div>`:`<div class="m-section"><div class="arrest-banner"><span>📋</span><span>Request the driver's documents or run the plates to unlock citations and enforcement options.</span></div></div>`;return(n.violations||[]).map(d=>d.label).join(", "),{panelClass:"",html:`
        ${this.head("▣","TRAFFIC STOP",r||"Vehicle Stop",`${i.plate} • ${n.location}`)}
        <div class="m-body">
          <div class="m-section accent">
            <div class="stop-driver">
              <div class="stop-avatar">${de(ud(a.name))}</div>
              <div class="grow">
                <div class="stop-driver-name">${de(a.name)}</div>
                <div class="stop-driver-sub">${n.docs?`DOB ${de(a.dob)} • Lic ${de(a.license)}`:"Driver license not yet requested"}</div>
                ${n.docs?`<div class="stop-driver-sub">${de(a.address)}</div>`:""}
              </div>
              ${n.docs?'<span class="pill green">DOCS RECEIVED</span>':'<button class="btn btn-sm btn-primary" data-act="stop-docs">REQUEST DOCS</button>'}
            </div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Vehicle & Observed Violations</span><span class="pill blue">${de(i.color)}</span></div>
            <div class="call-meta-grid" style="margin-bottom:8px;">
              <div class="kv"><small>Plate</small><b class="mono">${de(i.plate)}</b></div>
              <div class="kv"><small>Make / Model</small><b>${de(i.make||"")} ${de(i.model||"")}</b></div>
              <div class="kv"><small>Year / Color</small><b>${de(String(i.year||""))} ${de(i.color||"")}</b></div>
            </div>
            <div class="violation-chips">${(n.violations||[]).map(d=>`<span class="violation-chip">${de(d.label)}</span>`).join("")||'<span class="tiny muted">No violations recorded</span>'}</div>
            <div class="row" style="margin-top:8px;">
              <button class="btn btn-sm btn-blue" data-act="stop-query" ${n.queried?"disabled":""}>${n.queried?"QUERY COMPLETE":"RUN PLATES & WARRANT CHECK"}</button>
              <button class="btn btn-sm btn-ghost" data-act="stop-backup">REQUEST BACKUP</button>
            </div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Records Check</span>${n.queried?'<span class="pill gold">NCIC / TLETS</span>':""}</div>
            ${o}
          </div>
          ${l}
          ${c}
          <div class="m-section red">
            <div class="sec-title"><span>Resolution</span>${n.queried&&n.flags.warrants?'<span class="pill red">ACTIVE WARRANT</span>':""}</div>
            <div class="row">
              <button class="btn btn-sm btn-danger grow" data-act="stop-arrest">ARREST DRIVER</button>
              <button class="btn btn-sm btn-ghost grow" data-act="stop-release">RELEASE DRIVER</button>
            </div>
            <div class="tiny muted" style="margin-top:6px;">Arresting places the driver in your custody for transport to HCP HQ Intake. Releasing returns the vehicle to traffic.</div>
          </div>
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">STEP AWAY</button></div>`}}renderBooking(){const e=this.game,t=e.custody;if(!t)return{panelClass:"narrow",html:`${this.head("⛓","HCP INTAKE","Booking","Harris County Police Headquarters")}
          <div class="m-body"><div class="cad-empty">No suspect is currently in custody.<br>Make an arrest during a call or traffic stop to bring them here.</div></div>
          <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>`};const n=e.nearHQ(),i=e.distanceToHQ(),a=t.charges?.length?t.charges:["Pending review"],r=t.vehicle;return{panelClass:"",html:`
        ${this.head("⛓","HCP INTAKE & BOOKING",`Book ${t.person.name}`,n?"You are at HCP Headquarters — ready to process.":`Drive to HCP HQ Intake (${Math.round(i)} m away) to complete booking.`)}
        <div class="m-body">
          <div class="m-section red">
            <div class="arrest-person">
              <div class="arrest-avatar">${de(ud(t.person.name))}</div>
              <div class="grow">
                <div class="stop-driver-name">${de(t.person.name)}</div>
                <div class="stop-driver-sub">DOB ${de(t.person.dob)} • ${de(t.person.height||`5'9"`)} • ${de(t.person.eyes||"Brown")} eyes</div>
                <div class="stop-driver-sub">${de(t.person.address||"")}</div>
              </div>
              <span class="pill red">IN CUSTODY</span>
            </div>
          </div>
          <div class="call-meta-grid">
            <div class="kv"><small>Source</small><b>${t.source==="stop"?"Traffic Stop":"CAD Call"}</b></div>
            <div class="kv"><small>Reference</small><b>${de(t.ref||"—")}</b></div>
            <div class="kv"><small>Case File</small><b>${de(t.caseId||"Pending")}</b></div>
            <div class="kv"><small>Arresting Officer</small><b>${de(e.profile.name.replace(/^Officer\s+/i,""))} #4417</b></div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Charges</span></div>
            <ul class="charge-list">${a.map(o=>`<li>${de(o)}</li>`).join("")}</ul>
          </div>
          ${r?`<div class="m-section">
            <div class="sec-title"><span>Vehicle / Property</span></div>
            <div class="call-meta-grid">
              <div class="kv"><small>Vehicle</small><b>${de(`${r.year||""} ${r.make||""} ${r.model||""}`.trim())}</b></div>
              <div class="kv"><small>Plate</small><b class="mono">${de(r.plate||"—")}</b></div>
              <div class="kv"><small>Color</small><b>${de(r.color||"—")}</b></div>
            </div>
          </div>`:""}
          <div class="m-section ${n?"green":""}">
            <div class="arrest-banner">
              <span>${n?"✅":"🧭"}</span>
              <span>${n?"Intake is ready. Confirm booking to process fingerprints, photographs and charges. The suspect will be transferred to county custody.":`Intake intake is located at HCP Headquarters (1201 Justice Way). You are <b>${Math.round(i)} m</b> away — drive to the front plaza or patrol lot and open the panel again.`}</span>
            </div>
          </div>
        </div>
        <div class="m-foot">
          <button class="btn btn-ghost" data-act="modal-close">NOT YET</button>
          <button class="btn btn-primary" data-act="book-confirm" ${n?"":"disabled"}>CONFIRM BOOKING${n?"":` — ${Math.round(i)} m TO HQ`}</button>
        </div>`}}renderCareer(){const e=this.game,t=e.profile,n=bn(t.xp),i=t.stats,a=n.index,r=t.k9,o=sa.map(g=>{const v=a>=g.req,p=t.division===g.id;return`<div class="div-card ${p?"current":""} ${v?"":"locked"}">
        <div class="row between"><h4>${de(g.name)}</h4>${p?'<span class="pill gold">CURRENT</span>':""}</div>
        <p>${de(g.desc)}</p>
        <div class="row between" style="margin-top:2px;"><span class="tiny gold">${de(g.bonus)}</span>
          ${p?"":v?`<button class="btn btn-sm btn-outline-blue" data-act="career-division" data-id="${g.id}">ASSIGN</button>`:`<span class="pill">REQ ${de(ei[g.req]?.name||"—")}</span>`}
        </div>
      </div>`}).join(""),l=aa.map(g=>{const v=t.achievements.includes(g.id);return`<div class="ach ${v?"on":""}"><div class="ach-ico">${v?"★":"☆"}</div><div><b>${de(g.name)}</b><small>${de(g.desc)}</small></div></div>`}).join(""),c=t.cases.slice().sort((g,v)=>(v.id||0)-(g.id||0)).slice(0,8),d=c.length?`<div class="case-list">${c.map(g=>`<div class="case-item"><div><b>${de(g.number)} — ${de(g.title)}</b><small>${de(g.opened||"")}${g.closed?` • Closed ${de(g.closed)}`:""} • ${g.evidence?.length||0} evidence item(s)</small></div><span class="pill ${g.status==="closed"?"green":"gold"}">${g.status==="closed"?"CLOSED":"OPEN"}</span></div>`).join("")}</div>`:'<div class="cad-empty">No investigation cases opened yet.</div>',u=(t.history||[]).slice(0,6),f=u.length?`<div class="rec-list">${u.map(g=>`<div class="rec-item"><span class="pill ${g.type==="shift"?"gold":g.type==="arrest"?"red":"blue"}">${de((g.type||"LOG").toUpperCase())}</span><b>${de(g.text)}</b><span class="rec-meta">${de(g.date||"")}</span></div>`).join("")}</div>`:"",h=r.adopted?`<div class="k9-box">
        <div class="row between"><div><b style="font-size:15px;">${de(r.name)}</b> <span class="muted small">• ${de(r.breed==="malinois"?"Belgian Malinois":r.breed==="lab"?"Labrador Retriever":"German Shepherd")}</span><div class="tiny muted">Bond ${r.bond}% • Mood ${r.mood}% • Energy ${r.energy}%</div></div><span class="pill gold">K9 PARTNER</span></div>
        <div class="tiny muted">Your K9 partner follows you on foot and assists with searches on scene.</div>
      </div>`:`<div class="k9-box">
        <div class="small muted">Adopt a trained K9 partner to accompany you on patrol and accelerate searches. One-time adoption fee: <b class="gold">$350</b>.</div>
        <div class="row">
          <input class="inline-input grow" id="k9Name" maxlength="14" placeholder="Partner name" value="Rex" />
          <select class="inline-select" id="k9Breed">
            <option value="shepherd">German Shepherd</option>
            <option value="malinois">Belgian Malinois</option>
            <option value="lab">Labrador Retriever</option>
          </select>
          <button class="btn btn-sm btn-primary" data-act="career-k9" ${t.money<350?"disabled":""}>${t.money<350?"NEED $350":"ADOPT K9"}</button>
        </div>
      </div>`,m=Fv.map(g=>`<div class="equip-card"><b>${de(g.name)}</b><small>${de(g.cat)} • ${de(g.auth)}${g.qty?` • Qty ${g.qty}`:""}</small><span class="pill ${g.fictional?"red":"blue"}">${g.fictional?"FICTIONAL TRAINING ITEM":`COND ${g.cond}%`}</span></div>`).join("");return{panelClass:"wide",html:`
        ${this.head("★","PERSONNEL FILE","Career & Records",`${t.name} • Badge #4417 • ${dd(t.division).name}`)}
        <div class="m-body">
          <div class="m-section accent">
            <div class="rank-card">
              <div class="rank-insignia">${de(n.rank.insignia)}<small>HCP</small></div>
              <div class="grow">
                <div class="rank-name">${de(n.rank.name)}</div>
                <div class="rank-sub">${n.next?`${Math.max(0,n.next.minXp-t.xp)} XP to ${de(n.next.name)}`:"Highest rank achieved — Chief of Police"} • Salary ${Sn(n.rank.salary)} / shift</div>
                <div class="progress"><i style="width:${Math.round(n.progress*100)}%"></i></div>
                <div class="row between tiny muted" style="margin-top:4px;"><span>${t.xp} XP total</span><span>${Math.round(n.progress*100)}%</span></div>
              </div>
            </div>
          </div>
          <div class="stat-grid">
            <div class="stat-card"><b>${i.calls}</b><small>Calls Cleared</small></div>
            <div class="stat-card"><b>${i.stops}</b><small>Traffic Stops</small></div>
            <div class="stat-card"><b>${i.citations}</b><small>Citations</small></div>
            <div class="stat-card"><b>${i.arrests}</b><small>Bookings</small></div>
            <div class="stat-card"><b>${i.evidence}</b><small>Evidence</small></div>
            <div class="stat-card"><b>${i.casesClosed}</b><small>Cases Closed</small></div>
            <div class="stat-card"><b>${i.shifts}</b><small>Shifts Worked</small></div>
            <div class="stat-card"><b>${(i.distance/1609.34).toFixed(1)}</b><small>Miles Driven</small></div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>K9 Unit</span><span class="tiny muted">K9 Division bonus: search speed +25%</span></div>
            ${h}
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Firearms & Training</span><span class="pill ${i.rangePassed>0?"green":""}">${i.rangePassed>0?`QUALIFIED ×${i.rangePassed}`:"NOT QUALIFIED"}</span></div>
            <div class="row between">
              <div class="small muted grow">Complete the HCP range qualification course on the fictional training range. Hit 4 of 5 targets to qualify and earn <b class="gold">${ll.xp} XP</b>.</div>
              <button class="btn btn-sm btn-primary" data-act="career-range">${i.rangePassed>0?"REQUALIFY":"START RANGE COURSE"}</button>
            </div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Divisions</span><span class="tiny muted">Assignments unlocked by rank</span></div>
            <div class="div-grid">${o}</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Achievements <b>(${t.achievements.length}/${aa.length})</b></span></div>
            <div class="ach-grid">${l}</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Investigation Cases</span></div>
            ${d}
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Duty Equipment</span></div>
            <div class="equip-grid">${m}</div>
          </div>
          ${f?`<div class="m-section"><div class="sec-title"><span>Recent Activity</span></div>${f}</div>`:""}
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>`}}renderGarage(){const e=this.game,t=e.profile,n=bn(t.xp).index,i=Rl.map(a=>{const r=Vt[a],o=n<r.req,l=t.vehicleId===a,c=Ov[r.cls]||{label:r.cls,handling:""};return`<div class="veh-card ${l?"selected":""} ${o?"locked":""}">
        <div class="row between"><div><div class="veh-name">${de(r.name)}</div><div class="veh-unit">${de(r.short)} • ${de(r.agency)}</div></div>${l?'<span class="pill gold">ACTIVE</span>':""}</div>
        <div class="veh-desc">${de(r.desc)}</div>
        <div class="veh-stat"><span>SPEED</span><div class="bar"><i style="width:${ro(r.maxSpeed,60)}%"></i></div></div>
        <div class="veh-stat"><span>ACCEL</span><div class="bar"><i style="width:${ro(r.accel,13)}%"></i></div></div>
        <div class="veh-stat"><span>GRIP</span><div class="bar"><i style="width:${ro(r.grip,8)}%"></i></div></div>
        <div class="row between" style="margin-top:4px;">
          <span class="tiny muted">${de(c.label)} • ${de(c.handling)}</span>
          ${l?'<span class="pill gold">SELECTED</span>':o?`<span class="pill">REQ ${de(ei[r.req]?.name||"—")}</span>`:`<button class="btn btn-sm btn-primary" data-act="garage-select" data-id="${a}">SELECT</button>`}
        </div>
      </div>`}).join("");return{panelClass:"wide",html:`
        ${this.head("▰","HCP MOTOR POOL","Garage",`Select your patrol unit • ${bn(t.xp).rank.name}`)}
        <div class="m-body">
          <div class="veh-grid">${i}</div>
          <div class="m-section"><div class="tiny muted">Vehicles unlock as you are promoted. Walk to your current unit to enter it. Swapping units while seated requires you to exit the vehicle first.</div></div>
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>`}}renderSettings(){const e=this.game.profile.settings,t=(r,o,l,c,d,u,f,h)=>`
      <div class="set-row"><div class="set-label"><b>${o}</b><small>${l}</small></div>
        <div class="set-control"><input type="range" min="${c}" max="${d}" step="${u}" value="${f}" data-set="${r}" /><span class="set-val" id="setVal-${r}">${h(f)}</span></div></div>`,n=(r,o,l)=>`
      <div class="set-row"><div class="set-label"><b>${o}</b><small>${l}</small></div>
        <button class="toggle ${e[r]?"on":""}" data-act="toggle" data-key="${r}" aria-label="${o}"></button></div>`,i=(r,o,l,c)=>`
      <div class="set-row"><div class="set-label"><b>${o}</b><small>${l}</small></div>
        <div class="set-control"><div class="seg">${c.map(d=>`<button class="${e[r]===d.v?"on":""}" data-act="seg" data-key="${r}" data-val="${d.v}">${d.t}</button>`).join("")}</div></div></div>`,a=r=>`${Math.round(r*100)}%`;return{panelClass:"",html:`
        ${this.head("⚙","SYSTEM","Settings","Settings save automatically to your profile")}
        <div class="m-body">
          <div class="m-section">
            <div class="sec-title"><span>Audio</span></div>
            ${t("master","Master Volume","Overall game loudness",0,1,.05,e.master,a)}
            ${t("sfx","Sound Effects","Engine, siren, horn and world effects",0,1,.05,e.sfx,a)}
            ${t("radio","Police Radio","Dispatch tones and radio traffic",0,1,.05,e.radio,a)}
            ${t("music","Music Pad","Background ambient score",0,1,.05,e.music,a)}
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Controls</span></div>
            ${t("sensitivity","Look Sensitivity","Camera rotation speed for mouse and touch",.4,2,.1,e.sensitivity,r=>r.toFixed(1)+"×")}
            ${n("invertY","Invert Camera Y","Pull down to look up")}
            ${n("cameraShake","Camera Shake","Impact and siren rumble effects")}
            ${i("touch","Touch Controls","Auto shows touch controls on phones and tablets",[{v:"auto",t:"AUTO"},{v:"on",t:"ON"},{v:"off",t:"OFF"}])}
            ${n("leftHanded","Left-Handed Touch Layout","Mirror the joystick and action pad")}
            ${t("hudScale","HUD Scale","Size of the on-screen interface",.85,1.15,.05,e.hudScale,r=>Math.round(r*100)+"%")}
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Gameplay & Display</span></div>
            ${n("showRoute","Show Navigation Route","Draw a route line to your active call")}
            ${n("tutorial","Show Tutorial on New Career","Display the field guide at the start of your first shift")}
            ${i("quality","Graphics Quality","Higher settings render sharper shadows and lighting (reload to fully apply)",[{v:"low",t:"LOW"},{v:"medium",t:"MED"},{v:"high",t:"HIGH"}])}
          </div>
          <div class="m-section red">
            <div class="sec-title"><span>Save Data</span></div>
            <div class="row between">
              <div class="small muted grow">Progress is saved automatically on this device. Reset to start a brand new career.</div>
              <button class="btn btn-sm btn-outline-danger" data-act="settings-reset">RESET CAREER</button>
            </div>
          </div>
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">DONE</button></div>`,after:r=>{r.querySelectorAll("input[data-set]").forEach(o=>{const l=o.dataset.set;o.addEventListener("input",()=>{const c=parseFloat(o.value);this.game.setSetting(l,c);const d=r.querySelector(`#setVal-${l}`);if(d){const u=["master","sfx","radio","music","hudScale"].includes(l);d.textContent=u?`${Math.round(c*100)}%`:l==="sensitivity"?c.toFixed(1)+"×":String(c)}})})}}}renderSummary(e){const t=this.game.profile,n=e.stats||{};return{panelClass:"",html:`
        ${this.head("★","SHIFT COMPLETE",e.title||"Tour of Duty Ended",`Shift ${e.shiftNumber} • ${e.date}`,!1)}
        <div class="m-body">
          <div class="summary-hero">
            <div class="sh-kicker">${de(e.subtitle||"HARRIS COUNTY POLICE • PATROL DIVISION")}</div>
            <div class="sh-title">SHIFT ${e.shiftNumber} COMPLETE</div>
            <div class="sh-sub">${de(t.name)} • ${de(bn(t.xp).rank.name)}</div>
          </div>
          <div class="pay-box">
            <div><small>Shift Salary Paid</small><b>${Sn(e.salary||0)}</b></div>
            <div style="text-align:right;"><small>XP Earned This Shift</small><b class="gold">+${e.xpEarned||0} XP</b></div>
          </div>
          <div class="stat-grid">
            <div class="stat-card"><b>${n.calls||0}</b><small>Calls Cleared</small></div>
            <div class="stat-card"><b>${n.stops||0}</b><small>Traffic Stops</small></div>
            <div class="stat-card"><b>${n.citations||0}</b><small>Citations</small></div>
            <div class="stat-card"><b>${n.arrests||0}</b><small>Bookings</small></div>
            <div class="stat-card"><b>${n.evidence||0}</b><small>Evidence</small></div>
            <div class="stat-card"><b>${n.distance||0}</b><small>Miles Driven</small></div>
          </div>
          ${e.unbooked?'<div class="m-section red"><div class="arrest-banner"><span>⛓</span><span>A suspect was still in custody when your shift ended. They were transferred to county intake by the oncoming shift.</span></div></div>':""}
          ${e.unresolved?`<div class="m-section"><div class="arrest-banner"><span>📻</span><span>${e.unresolved} open call${e.unresolved===1?" was":"s were"} handed over to the next shift.</span></div></div>`:""}
          <div class="m-section accent"><div class="small muted">Salary is deposited to your account. Next shift begins at <b class="gold">2:00 PM</b> — ${de(this.game.rankUpText||"keep building your career.")}</div></div>
        </div>
        <div class="m-foot">
          <button class="btn btn-ghost" data-act="summary-menu">MAIN MENU</button>
          <button class="btn btn-primary" data-act="summary-next">START NEXT SHIFT →</button>
        </div>`}}renderTutorial(){return{panelClass:"",html:`
        ${this.head("?","FIELD GUIDE","How to Play","Harris County Police Simulator — patrol basics")}
        <div class="m-body">
          <div class="m-section accent">
            <div class="sec-title"><span>Your Shift</span></div>
            <div class="small muted" style="line-height:1.5;">You work a 2:00 PM – 8:00 PM patrol shift. Calls arrive on CAD, your unit is parked at HCP Headquarters, and you may end your shift any time from the pause menu to collect your salary and bank your XP.</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Controls</span></div>
            <div class="tut-grid">
              <div class="tut-item"><span class="tut-key">WASD</span><span><b>Drive / Move</b>Drive with W/S, steer with A/D. On foot move relative to the camera.</span></div>
              <div class="tut-item"><span class="tut-key">DRAG</span><span><b>Look Around</b>Drag on the game view to orbit the camera. Scroll to zoom.</span></div>
              <div class="tut-item"><span class="tut-key">F / E</span><span><b>Enter & Interact</b>Get in or out of your unit and interact with scenes, drivers and intake.</span></div>
              <div class="tut-item"><span class="tut-key">T</span><span><b>Traffic Stop</b>In your vehicle, pull over the nearest traffic car ahead of you.</span></div>
              <div class="tut-item"><span class="tut-key">Q / G</span><span><b>Lights & Siren</b>Toggle emergency lights and cycle siren tones. H uses the horn.</span></div>
              <div class="tut-item"><span class="tut-key">C / Esc</span><span><b>CAD & Pause</b>Open the mobile data terminal or pause the game.</span></div>
            </div>
            <div class="tiny muted" style="margin-top:8px;">On phones and tablets, use the left joystick to move and drag the right side of the screen to look. Action buttons mirror the keyboard shortcuts.</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Working a CAD Call</span></div>
            <div class="small muted" style="line-height:1.5;">1. Tap <b class="gold">RESPOND</b> on the call card or MDT to set a waypoint and route.<br>2. Drive (or run) to the gold marker to stage the scene.<br>3. Tap <b class="gold">WORK SCENE</b> to complete field actions in order — collect evidence, confirm EMS and detain suspects when required.<br>4. Choose a disposition to clear the call. Reports and evidence are filed automatically.</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Traffic Stops & Booking</span></div>
            <div class="small muted" style="line-height:1.5;">Press <b class="gold">STOP</b> while in your unit to pull over a nearby car. Exit and approach the driver (or tap the prompt) to open the stop panel. Request documents, run plates and warrants, then cite, arrest or release. After any arrest, drive the suspect to HCP Headquarters front plaza or patrol lot and tap <b class="gold">BOOK</b> to complete intake and close the case.</div>
          </div>
        </div>
        <div class="m-foot"><button class="btn btn-primary" data-act="modal-close">GOT IT</button></div>`}}renderRange(){const e=this._range;return e&&`${e.hits}${e.shot}`,{panelClass:"",html:`
      ${this.head("◎","HCP TRAINING RANGE","Firearms Qualification","Fictional training simulator — hit at least 4 of 5 targets")}
      <div class="m-body">
        <div class="range-hud"><span>TARGETS HIT <b id="rangeHits">${e?e.hits:0}</b> / 5</span><span>SHOT <b id="rangeShot">${e?Math.min(e.shot,5):0}</b> / 5</span><span>RESULT <b id="rangeStatus">${e&&e.done?e.passed?"QUALIFIED":"FAILED":"LIVE"}</b></span></div>
        <div class="range-stage" id="rangeStage"></div>
        <div class="range-result" id="rangeResult">${e&&e.done?e.passed?"★ Qualified — excellent shooting. Reward: 120 XP":"Not qualified. Hit at least 4 targets to pass.":"Tap the red targets before they disappear."}</div>
        <div class="m-section"><div class="tiny muted">This is a fictional, non-graphic training exercise. Passing awards <b class="gold">${ll.xp} XP</b> and counts toward your Range Qualification record.</div></div>
      </div>
      <div class="m-foot">
        <button class="btn btn-ghost" data-act="modal-close">CLOSE</button>
        <button class="btn btn-primary" data-act="range-retry" id="rangeRetry">${e&&e.done?"TRY AGAIN":"RESTART"}</button>
      </div>`,after:()=>this.initRangeGame()}}initRangeGame(){const e=this.$("rangeStage");if(!e)return;(!this._range||this._range.done)&&(this._range={hits:0,shot:0,done:!1,passed:!1});const t=this._range,n=()=>{const r=this.$("rangeHits"),o=this.$("rangeShot"),l=this.$("rangeResult"),c=this.$("rangeStatus"),d=this.$("rangeRetry");r&&(r.textContent=t.hits),o&&(o.textContent=Math.min(t.shot,5)),t.done&&(c&&(c.textContent=t.passed?"QUALIFIED":"FAILED"),l&&(l.textContent=t.passed?"★ Qualified — excellent shooting. Reward: 120 XP":"Not qualified. Hit at least 4 targets to pass."),d&&(d.textContent="TRY AGAIN"))};if(n(),t.done)return;const i=()=>{if(!this._range||this._range.done)return;const r=this._range;if(r.shot>=5){this.finishRange();return}r.shot++;const o=14+Math.random()*72,l=18+Math.random()*62,c=document.createElement("button");c.className="range-target",c.style.left=o+"%",c.style.top=l+"%",c.setAttribute("aria-label","Target");let d=!1;const u=h=>{if(!d)if(d=!0,h&&r.hits++,c.remove(),n(),r.shot>=5)this.finishRange();else{const m=setTimeout(i,220);this._rangeTimers.push(m)}};c.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),c.dataset.hit||(c.dataset.hit="1",u(!0))}),e.innerHTML="",e.appendChild(c);const f=setTimeout(()=>u(!1),1650);this._rangeTimers.push(f)},a=setTimeout(i,380);this._rangeTimers.push(a)}finishRange(){const e=this._range;if(!e||e.done)return;e.done=!0,e.passed=e.hits>=4,this.game.grantRangeResult(e.passed,e.hits);const t=this.$("rangeHits"),n=this.$("rangeShot"),i=this.$("rangeResult"),a=this.$("rangeStatus"),r=this.$("rangeRetry"),o=this.$("rangeStage");o&&(o.innerHTML=""),t&&(t.textContent=e.hits),n&&(n.textContent=5),a&&(a.textContent=e.passed?"QUALIFIED":"FAILED"),i&&(i.textContent=e.passed?"★ Qualified — excellent shooting. Reward: 120 XP":"Not qualified. Hit at least 4 targets to pass."),r&&(r.textContent="TRY AGAIN")}renderConfirm(e){return{panelClass:"narrow",html:`
        ${this.head("!",e.kicker||"CONFIRM",e.title||"Are you sure?",e.sub||"",!0)}
        <div class="m-body"><div class="confirm-box"><div class="cb-ico">!</div><p>${de(e.text||"")}</p></div></div>
        <div class="m-foot">
          <button class="btn btn-ghost" data-act="modal-close">CANCEL</button>
          <button class="btn ${e.danger?"btn-danger":"btn-primary"}" data-act="confirm-yes">${de(e.confirmLabel||"CONFIRM")}</button>
        </div>`}}handleAction(e,t,n,i){const a=this.game;switch(e){case"modal-close":this.closeModal();break;case"pause-resume":this.closeModal();break;case"pause-mdt":this.openModal("mdt");break;case"pause-career":this.openModal("career");break;case"pause-garage":this.openModal("garage");break;case"pause-settings":this.openModal("settings");break;case"pause-tutorial":this.openModal("tutorial");break;case"pause-endshift":a.confirmEndShift();break;case"pause-mainmenu":a.goMainMenu(),this.clearModals();break;case"cad-request":a.requestAssignment(),this.updateModal();break;case"cad-respond":{const r=a.findCall(parseInt(t.id,10));r&&(a.respondToCall(r),this.clearModals());break}case"cad-work":{const r=a.findCall(parseInt(t.id,10));r&&(r.state==="on_scene"?a.openCallPanel(r):(a.respondToCall(r),this.clearModals()));break}case"call-step":a.completeStep(),this.updateModal();break;case"call-resolve":{a.resolveCall(t.disp)&&this.clearModals();break}case"stop-docs":a.stopRequestDocs(),this.updateModal();break;case"stop-query":a.stopQuery(),this.updateModal();break;case"stop-backup":a.stopRequestBackup(),this.updateModal();break;case"stop-cite":a.stopCite(t.id),this.updateModal();break;case"stop-arrest":{a.stopArrest()&&this.clearModals();break}case"stop-release":{a.stopRelease()&&this.clearModals();break}case"book-confirm":{a.confirmBooking()&&this.clearModals();break}case"career-division":a.switchDivision(t.id),this.updateModal();break;case"career-k9":{const r=this.$("k9Name")?.value?.trim()||"Rex",o=this.$("k9Breed")?.value||"shepherd";a.adoptK9(r,o),this.updateModal();break}case"career-range":this.openModal("range");break;case"garage-select":a.selectVehicle(t.id),this.updateModal();break;case"toggle":{const r=t.key,o=!a.profile.settings[r];a.setSetting(r,o),n.classList.toggle("on",o);break}case"seg":{const r=t.key,o=t.val;a.setSetting(r,o),n.parentElement?.querySelectorAll("button").forEach(l=>l.classList.toggle("on",l===n));break}case"settings-reset":{this.openModal("confirm",{kicker:"RESET CAREER",title:"Reset all progress?",text:"This permanently deletes your officer profile, rank, records, vehicles and achievements on this device. This cannot be undone.",confirmLabel:"ERASE & START OVER",danger:!0,onConfirm:()=>a.resetSave()});break}case"summary-next":a.startNextShift();break;case"summary-menu":a.goMainMenu(),this.clearModals();break;case"range-retry":{this._range&&(this._range.done=!0),this._range=null,this.updateModal();break}case"confirm-yes":{const o=this.topModal()?.data?.onConfirm;this.closeModal(),o&&o();break}}}updateHud(e){const t=this.game,n=t.profile,i=this.$,a=bn(n.xp),r={rank:a.rank.name,xp:n.xp,money:Math.round(n.money),unit:Vt[n.vehicleId]?.unit,name:n.name,clock:Math.floor(t.clockMin()),shift:n.shift.number,district:t.currentDistrict()},o=Object.values(r).join("|");this._lastHud.key!==o&&(this._lastHud.key=o,i("hudRank")&&(i("hudRank").textContent=a.rank.name),i("hudName")&&(i("hudName").textContent=n.name.replace(/^Officer\s+/i,"")),i("hudXpFill")&&(i("hudXpFill").style.width=`${Math.round(a.progress*100)}%`),i("hudXpText")&&(i("hudXpText").textContent=a.next?`${Math.round(a.into)} / ${Math.round(a.span)} XP`:"MAX RANK"),i("hudMoney")&&(i("hudMoney").textContent=Math.round(n.money).toLocaleString("en-US")),i("hudUnit")&&(i("hudUnit").textContent=`UNIT ${Vt[n.vehicleId]?.unit||"2A-14"}`),i("hudClock")&&(i("hudClock").textContent=ja(t.clockMin()/60)),i("hudDate")&&(i("hudDate").textContent=`SHIFT ${n.shift.number}`),i("hudDistrict")&&(i("hudDistrict").textContent=r.district),i("minimapDistrict")&&(i("minimapDistrict").textContent=fx[r.district]||r.district));const l=t.currentCall||t.nearestOpenCall(),c=i("hudCallCard");if(c)if(!l)c.classList.contains("hidden")||(c.classList.add("hidden"),this._lastHud.callSig="");else{const y=t.distanceToCall(l),_=l.state==="on_scene"?"ON SCENE":l.state==="enroute"?"EN ROUTE":`PENDING • ${Math.round(y)} m`,M=[l.id,l.state,Math.round(y/5),l.priority].join("|");this._lastHud.callSig!==M&&(this._lastHud.callSig=M,c.className=`call-card p${l.priority}`,c.innerHTML=`
            <div class="cc-top"><span class="cc-prio p${l.priority}">P${l.priority}</span><span>${de(l.code)}</span><span>${de(l.number)}</span><span class="cc-status">${de(_)}</span></div>
            <div class="cc-title">${de(l.title)}</div>
            <div class="cc-addr">${de(l.address)}</div>
            <div class="cc-actions">
              ${l.state==="on_scene"?'<button class="btn btn-primary" data-act="work">WORK SCENE</button><button class="btn btn-ghost" data-act="mdt">MDT</button>':`<button class="btn btn-primary" data-act="respond">${l.state==="enroute"?`EN ROUTE • ${Math.round(y)} m`:"RESPOND"}</button><button class="btn btn-ghost" data-act="mdt">MDT</button>`}
            </div>`)}const d=i("hudCustody");if(d)if(!t.custody)d.classList.add("hidden");else{const _=t.nearHQ()?`IN CUSTODY: ${t.custody.person.name} — TAP TO BOOK AT INTAKE`:`IN CUSTODY: ${t.custody.person.name} — ${Math.round(t.distanceToHQ())} m TO HQ INTAKE`;this._lastHud.custodySig!==_&&(this._lastHud.custodySig=_,d.innerHTML=`<span class="cc-red-dot"></span><span>${de(_)}</span>`,d.classList.remove("hidden"))}const u=t.context;this.setPrompt(u);const f=i("btnPrimaryText");if(f){const y=u?.short||(t.player?.inVehicle?"EXIT":"ACTION");this._lastHud.primary!==y&&(this._lastHud.primary=y,f.textContent=y)}const h=i("btnPrimary");h&&h.classList.toggle("active",!!u&&u.type!=="exit");const m=i("speedo");if(m){const y=!!t.player?.inVehicle;if(m.classList.toggle("hidden",!y),y){const _=Math.round(Math.abs(t.player.vehicle.speed)*2.237);this._lastHud.mph!==_&&(this._lastHud.mph=_,i("speedValue")&&(i("speedValue").textContent=_));const M=t.player.vehicle.speed<-.4?"R":_<1&&!t.player.vehicle.throttle?"P":"D",E=i("speedGear");E&&E.textContent!==M&&(E.textContent=M);const R=i("indLights"),P=i("indSiren");R?.classList.toggle("on",!!t.player.vehicle.lightsOn),P?.classList.toggle("on",!!t.player.vehicle.sirenOn)}}const g=!!t.player?.inVehicle,v=i("btnLights"),p=i("btnSiren"),x=i("btnTStop");v?.classList.toggle("active",g&&!!t.player.vehicle.lightsOn),p?.classList.toggle("siren-on",g&&!!t.player.vehicle.sirenOn),p?.classList.toggle("active",g&&!!t.player.vehicle.sirenOn),x&&x.classList.toggle("active",!!t.currentStop),this.drawMinimap()}drawMinimap(){const e=this.$("minimap");if(!e)return;const t=e.getContext("2d"),n=this.game,i=n.world,a=n.player;if(!i||!a)return;const r=e.width,o=e.height,l=r/2,c=o/2,d=185,u=(r/2-10)/d,f=a.pos.x,h=a.pos.z,m=M=>l+(M-f)*u,g=M=>c+(M-h)*u;t.clearRect(0,0,r,o),t.fillStyle="#081426",t.fillRect(0,0,r,o),t.strokeStyle="rgba(46, 102, 138, 0.75)",t.lineWidth=20*u,t.lineCap="round",t.lineJoin="round",t.beginPath();let v=!0;for(let M=f-d-40;M<=f+d+40;M+=40){const E=i.riverZ(M),R=m(M),P=g(E);v?(t.moveTo(R,P),v=!1):t.lineTo(R,P)}t.stroke();for(const M of i.blocks){const E=m(M.x0),R=g(M.z0),P=m(M.x1),b=g(M.z1);P<-20||b<-20||E>r+20||R>o+20||(t.fillStyle=ux[M.district]||"#22364f",t.fillRect(E,R,P-E,b-R),t.strokeStyle="rgba(120, 160, 210, 0.12)",t.lineWidth=1,t.strokeRect(E,R,P-E,b-R))}t.strokeStyle="#1d314c",t.lineWidth=17*u,t.lineCap="butt";for(let M=ct;M<=ut;M++){const E=M*De;Math.abs(E-f)<d+20&&(t.beginPath(),t.moveTo(m(E),0),t.lineTo(m(E),o),t.stroke()),Math.abs(E-h)<d+20&&(t.beginPath(),t.moveTo(0,g(E)),t.lineTo(r,g(E)),t.stroke())}for(const M of[-6*De,(ut+2)*De])Math.abs(M-f)<d+20&&(t.beginPath(),t.moveTo(m(M),0),t.lineTo(m(M),o),t.stroke()),Math.abs(M-h)<d+20&&(t.beginPath(),t.moveTo(0,g(M)),t.lineTo(r,g(M)),t.stroke());t.strokeStyle="rgba(229, 181, 63, 0.35)",t.lineWidth=1.4,t.setLineDash([5,6]);for(let M=ct;M<=ut;M++){const E=M*De;Math.abs(E-f)<d+20&&(t.beginPath(),t.moveTo(m(E),0),t.lineTo(m(E),o),t.stroke()),Math.abs(E-h)<d+20&&(t.beginPath(),t.moveTo(0,g(E)),t.lineTo(r,g(E)),t.stroke())}t.setLineDash([]);const p=cr[0],x=m(p.x),y=g(p.z);if(x>-10&&x<r+10&&y>-10&&y<o+10&&(t.fillStyle="#e5b53f",t.strokeStyle="#081426",t.lineWidth=2,t.beginPath(),t.rect(x-5,y-5,10,10),t.fill(),t.stroke(),t.fillStyle="#e5b53f",t.font="bold 13px Barlow, sans-serif",t.textAlign="center",t.fillText("HQ",x,y-9)),n.currentStop?.car){const M=m(n.currentStop.car.x),E=g(n.currentStop.car.z),R=M-l,P=E-c,b=Math.hypot(R,P),S=r/2-12,A=b>S?l+R/b*S:M,L=b>S?c+P/b*S:E;t.fillStyle="#46b4ff",t.beginPath(),t.arc(A,L,5,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(70, 180, 255, 0.5)",t.lineWidth=2,t.beginPath(),t.arc(A,L,9+Math.sin(performance.now()*.006)*2,0,Math.PI*2),t.stroke()}for(const M of n.calls){if(M.state==="cleared")continue;const E=m(M.x),R=g(M.z);let P=E-l,b=R-c;const S=Math.hypot(P,b),A=r/2-14;let L=E,z=R,G=!1;S>A&&(L=l+P/S*A,z=c+b/S*A,G=!0);const N=1+Math.sin(performance.now()*.007)*.18,O=M.priority===1?"#ef4c52":M.priority===2?"#ff9f43":"#5c9dff";t.save(),t.translate(L,z),t.scale(N,N),t.rotate(Math.PI/4),t.fillStyle=O,t.strokeStyle="#fff",t.lineWidth=2,t.fillRect(-6,-6,12,12),t.strokeRect(-6,-6,12,12),t.restore(),G&&(t.strokeStyle=O,t.lineWidth=2,t.beginPath(),t.arc(L,z,11,0,Math.PI*2),t.stroke())}const _=a.inVehicle?a.vehicle.yaw:a.yaw;t.save(),t.translate(l,c),t.rotate(Math.atan2(Math.sin(_),-Math.cos(_))),t.fillStyle="#ffd166",t.strokeStyle="#0a1424",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,-11),t.lineTo(7.5,8),t.lineTo(0,4),t.lineTo(-7.5,8),t.closePath(),t.fill(),t.stroke(),t.restore(),t.strokeStyle="rgba(157, 176, 202, 0.18)",t.lineWidth=1,t.beginPath(),t.arc(l,c,r/2-1,0,Math.PI*2),t.stroke()}}const an=(s,e=.75,t=.02)=>new He({color:s,roughness:e,metalness:t}),fd={shepherd:{name:"German Shepherd",fur:9067830,fur2:2168851,label:"K9"},malinois:{name:"Belgian Malinois",fur:12157510,fur2:2759956,label:"K9"},lab:{name:"Labrador Retriever",fur:14136442,fur2:12096091,label:"K9"}};function mx(s="shepherd",e="Rex"){const t=fd[s]||fd.shepherd,n=new $e;n.name="k9";const i=new $e;n.add(i);const a=an(t.fur,.9),r=an(t.fur2,.9);an(1118740,.45,.15);const o=an(592395,.3,.1),l=an(14201148,.6,.1),c=an(13132656,.6),d=new U(new Ii(.16,.46,5,12),a);d.rotation.x=Math.PI/2,d.position.set(0,.52,-.02),d.castShadow=!0,i.add(d);const u=new U(new wt(.185,12,10),a);u.position.set(0,.53,.24),u.scale.set(1,1.05,1.1),u.castShadow=!0,i.add(u);const f=new U(new wt(.165,12,10),a);f.position.set(0,.5,-.3),i.add(f);const h=new U(new ke(.29,.13,.42,2,.06),r);h.position.set(0,.65,-.04),i.add(h);const m=new U(new ke(.34,.26,.26,2,.06),l);m.position.set(0,.55,.1),i.add(m);const g=new U(new Fe(.2,.07,.015),an(1780291,.7,0));g.position.set(0,.61,.235),i.add(g);const v=new U(new Ye(.115,.14,.27,10),a);v.position.set(0,.72,.32),v.rotation.x=.55,v.castShadow=!0,i.add(v);const p=new $e;p.position.set(0,.86,.42),i.add(p);const x=new U(new wt(.135,12,10),a);x.scale.set(.95,.92,1.08),x.castShadow=!0,p.add(x);const y=new U(new ke(.13,.1,.21,2,.045),a);y.position.set(0,-.035,.145),p.add(y);const _=new U(new ke(.13,.055,.21,2,.025),r);_.position.set(0,-.002,.14),p.add(_);const M=new U(new wt(.038,8,6),o);M.position.set(0,-.015,.255),M.scale.set(1.1,.85,.8),p.add(M);const E=new U(new ke(.05,.015,.09,2,.015),c);E.position.set(0,-.085,.19),E.visible=!1,p.add(E);for(const z of[-1,1]){const G=new U(new ys(.055,.15,6),r);G.position.set(z*.085,.155,-.015),G.rotation.z=-z*.2,G.castShadow=!0,p.add(G);const N=new U(new ys(.03,.09,6),a);N.position.set(z*.083,.15,.012),N.rotation.z=-z*.2,p.add(N);const O=new U(new wt(.018,8,6),o);O.position.set(z*.062,.035,.112),p.add(O);const $=new U(new wt(.022,6,5),r);$.position.set(z*.06,.06,.105),$.scale.set(1.2,.5,.6),p.add($)}const R=[];for(const[z,G,N]of[[1,.26,1],[-1,.26,1],[1,-.29,0],[-1,-.29,0]]){const O=new $e;O.position.set(z*.125,.48,G),i.add(O);const $=new U(new Ii(.052,.22,4,8),a);$.position.y=-.15,$.castShadow=!0,O.add($);const W=new $e;W.position.y=-.3,O.add(W);const ae=new U(new Ii(.042,.19,4,8),a);ae.position.y=-.13,W.add(ae);const fe=new U(new ke(.1,.065,.17,2,.025),r);fe.position.set(0,-.245,.035),W.add(fe),R.push({leg:O,knee:W,front:N})}const P=new $e;P.position.set(0,.6,-.42),i.add(P);const b=new U(new Ii(.04,.28,4,8),a);b.position.y=-.14,b.rotation.x=.35,P.add(b);const S=new U(new wt(.05,8,6),r);S.position.set(0,-.29,.1),P.add(S);const A=new U(new Ms(.035,.01,6,12),an(13225426,.25,.9));A.position.set(0,.68,.24),A.rotation.x=Math.PI/2,i.add(A);const L={breed:t,name:e,phase:Math.random()*6,mood:80,energy:80,hunger:80,bond:40,mode:"idle"};return n.userData.dog={state:L,body:i,headG:p,tail:P,legs:R,tongue:E},n.scale.setScalar(.92),n}function gx(s,e,t=0,n){const i=s.userData.dog,a=i.state,r=n;a.phase+=e*(n==="search"?13:n==="run"?11:7)*Math.max(.4,t/1.4);const o=a.phase,l=performance.now()*.001;if(r==="sit")i.body.position.y=-.1,i.body.rotation.x=-.22,i.legs[0].leg.rotation.x=-.05,i.legs[1].leg.rotation.x=-.05,i.legs[2].leg.rotation.x=1.15,i.legs[3].leg.rotation.x=1.15,i.legs[0].knee.rotation.x=0,i.legs[1].knee.rotation.x=0,i.legs[2].knee.rotation.x=1.65,i.legs[3].knee.rotation.x=1.65,i.tail.rotation.z=Math.sin(l*5)*.25,i.headG.rotation.x=.05;else{const c=t>.25||r==="run"||r==="search"||r==="follow";i.body.position.y=c?Math.abs(Math.sin(o*2))*.025:Math.sin(l*2)*.006,i.body.rotation.x=r==="search"?.08:0,i.legs.forEach((d,u)=>{const f=o+(d.front?0:Math.PI)+(u%2?Math.PI:0);d.leg.rotation.x=c?Math.sin(f)*(r==="search"?.85:.6):d.front?0:.05,d.knee.rotation.x=c?Math.max(0,Math.sin(f-.7))*.7:d.front?0:.12}),i.tail.rotation.z=Math.sin(l*(c?9:5))*.45,i.tail.rotation.x=r==="search"?-.4:-.1,i.headG.rotation.x=r==="search"?-.1+Math.sin(o)*.18:Math.sin(l*1.5)*.05,i.headG.rotation.y=r==="search"?Math.sin(o*.5)*.45:Math.sin(l*.7)*.15}i.tongue.visible=r==="run"||r==="search"||r==="follow"}function vx(s={}){const e=new $e;e.name="helicopter";const t=new $e;e.add(t);const n=new Li({color:s.paint??15856629,metalness:.55,roughness:.28,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.2}),i=new Li({color:s.paint2??1256265,metalness:.55,roughness:.3,clearcoat:.8}),a=an(14266685,.35,.65),r=an(1316635,.55,.3),o=new Li({color:1585220,metalness:.4,roughness:.05,transparent:!0,opacity:.72,envMapIntensity:2,clearcoat:1,side:Ut});an(1052947,.9,0);const l=new U(new wt(1.35,24,16),n);l.scale.set(1,1.05,1.55),l.position.set(0,1.85,.35),l.castShadow=!0,t.add(l);const c=new U(new wt(1.18,20,12),i);c.scale.set(.86,.7,1.58),c.position.set(0,1.38,.38),t.add(c);const d=new U(new wt(1.18,22,14,0,Math.PI*2,0,Math.PI*.62),o);d.scale.set(.97,1,1.38),d.position.set(0,1.95,.74),d.rotation.x=.38,d.renderOrder=2,t.add(d);for(const z of[-1,1]){const G=new U(new ke(.05,.6,.9,2,.1),o);G.position.set(z*1.3,2.05,-.12),t.add(G);const N=new U(new ke(.04,.5,.62,2,.08),o);N.position.set(z*1.26,2.02,.74),t.add(N)}const u=new U(new ke(1.2,.62,2.3,2,.25),n);u.position.set(0,2.94,.05),u.castShadow=!0,t.add(u);const f=new U(new ke(.75,.3,1.3,2,.12),i);f.position.set(0,3.3,-.1),t.add(f);const h=new U(new Fe(2.03,.14,2.6),a);h.position.set(0,1.72,.15),t.add(h);const m=new U(new Ye(.19,.42,4.4,14),n);m.rotation.x=Math.PI/2,m.position.set(0,2.03,-3.2),m.castShadow=!0,t.add(m);const g=new U(new Ye(.2,.34,2.1,14,1,!0),i);g.rotation.x=Math.PI/2,g.position.set(0,2.03,-3.7),t.add(g);const v=new U(new ke(.12,1.5,.9,2,.06),i);v.position.set(0,2.65,-5.14),v.rotation.x=-.3,t.add(v);const p=new U(new ke(1.7,.07,.5,2,.04),n);p.position.set(0,2.1,-4.75),t.add(p);for(const z of[-1,1]){const G=new U(new Ye(.06,.06,3,10),r);G.rotation.x=Math.PI/2,G.position.set(z*.95,.36,.3),t.add(G);const N=new U(new Ye(.065,.02,.4,8),r);N.rotation.x=Math.PI/2.6,N.position.set(z*.95,.48,1.9),t.add(N);for(const O of[-.6,.9]){const $=new U(new Ye(.045,.045,1.1,8),r);$.position.set(z*.72,.92,O),$.rotation.z=z*.38,t.add($)}}const x=new U(new Ye(.13,.17,.42,12),r);x.position.set(0,3.62,-.1),t.add(x);const y=new $e;y.position.set(0,3.86,-.1),t.add(y);const _=new U(new Ye(.25,.25,.14,12),r);y.add(_);for(let z=0;z<4;z++){const G=new U(new ke(.3,.045,5.9,2,.04),r);G.position.set(0,0,3);const N=new $e;N.rotation.y=z*Math.PI/2;const O=new $e;O.add(G),G.rotation.y=Math.PI/2,G.position.set(3,0,0),O.add(G),N.add(O),y.add(N)}const M=new U(new na(1,5.95,36),new Qn({color:13620957,transparent:!0,opacity:0,side:Ut,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.y=3.88,t.add(M);const E=new $e;E.position.set(.22,2.62,-5.15),t.add(E);for(let z=0;z<2;z++){const G=new U(new ke(.035,1.25,.12,2,.025),r);G.rotation.x=z*Math.PI/2,E.add(G)}const R=new U(new hn(.28,5),a);R.position.set(1.335,1.95,.18),R.rotation.y=Math.PI/2,R.rotation.z=Math.PI,t.add(R);const P=new U(new Ye(.15,.11,.26,12),r);P.rotation.x=Math.PI/2,P.position.set(.85,.75,1.55),t.add(P);const b=new U(new hn(.125,12),new He({color:16774616,emissive:16773312,emissiveIntensity:2.2}));b.position.set(.85,.75,1.69),t.add(b);const S=new U(new Ye(.012,.02,.9,6),r);S.position.set(0,1.7,-.9),t.add(S);for(const z of[-.52,.52]){const G=new U(new ke(.42,.75,.4,2,.08),an(1844012,.85,0));G.position.set(z,1.82,.85),t.add(G)}const A=new U(new ke(1.5,.25,.35,2,.08),r);A.position.set(0,1.78,1.72),t.add(A);const L={rotor:y,tailRotor:E,disc:M,body:t,rotorSpeed:0,lightOn:!1};return e.userData.heli=L,e}function xx(s,e,t=0,n=!1){const i=s.userData.heli,a=n?1:Math.max(0,t)*.55;i.rotorSpeed+=(a-i.rotorSpeed)*Math.min(1,e*(n?2.5:1));const r=i.rotorSpeed;i.rotor.rotation.y+=e*r*34,i.tailRotor.rotation.x+=e*r*46,i.disc.material.opacity=r*.13,i.disc.rotation.z+=e*r*2}function pd(){const s=new $e,e=an(15755805,.7,0),t=an(15856365,.45,.05),n=new U(new ke(.46,.06,.46,2,.03),e);n.position.y=.03,n.castShadow=!0,s.add(n);const i=new U(new ys(.17,.62,16),e);i.position.y=.36,i.castShadow=!0,s.add(i);const a=new U(new Ye(.104,.13,.12,16,1,!0),t);return a.position.y=.37,s.add(a),s}const kl=s=>R1.filter(e=>e.priority===s),yx=kl(1),_x=kl(2),Mx=kl(3),md={interview:["Arrive and secure the scene","Locate and interview the reporting party","Check the area for evidence","Interview the involved subject","Advise disposition and clear the call"],disturbance:["Arrive and separate the parties","Interview the reporting party","Interview the involved subject","Document scene findings","Mediate and advise disposition"],accident:["Arrive and secure the scene with cones","Check on involved parties","Exchange driver information","Document damage and evidence","Clear the roadway"],vehicle:["Check on the stranded motorist","Secure the shoulder with cones","Arrange roadside assistance"],shoplift:["Speak with loss prevention","Recover the merchandise","Interview the detained subject","Review camera evidence"],alarm:["Check the perimeter","Search the interior","Document scene findings","Secure the property"],lost:["Gather a description from the reporting party","Broadcast the description and check the area","Search nearby with K9 and assisting units","Document outcome"],welfare:["Attempt contact at the residence","Check with neighbors and property management","Verify welfare and document disposition"],medical:["Secure the scene and don PPE","Assess and assist the patient","Turn patient care over to EMS"],fire:["Establish a perimeter","Assist with evacuation","Coordinate with Fire command","Document scene findings"],traffic:["Arrive and secure the scene with cones","Identify involved drivers","Document damage and evidence","Clear the scene"],parking:["Inspect the vehicle","Check registration and ownership","Tag or tow the vehicle"],animal:["Locate the animal","Contain the animal","Coordinate with animal control"],major:["Establish command and a perimeter","Coordinate with Fire and EMS on scene","Secure the scene and interview witnesses","Document evidence and photographs"],officer:["Locate the requesting unit","Assist with subject control","Document scene findings"],lostchild:["Gather a description from the parent","Check the playground and surrounding area","Review camera evidence","Locate the child and reunite with parent"]};function bx(s,e){const t=s.toLowerCase();return t.includes("detain")?"The subject was advised of Miranda rights and placed in handcuffs. Suspect is now in custody — transport to HCP HQ Intake for booking.":t.includes("arrive")&&(t.includes("secure")||t.includes("perimeter"))?"Arrived on scene and secured the immediate area. No active threats observed.":t.includes("establish")?"Established command and set a perimeter. Scene is contained.":t.includes("separate")?"Separated the involved parties and de-escalated the confrontation.":t.includes("cone")||t.includes("roadway")||t.includes("shoulder")?"Deployed traffic cones and established a safe work zone for responders and motorists.":t.includes("exchange")||t.includes("driver")||t.includes("information")?"Identified the involved drivers and exchanged license, registration and insurance information.":t.includes("evidence")||t.includes("photo")||t.includes("camera")||t.includes("process")?"Photographed and documented the scene. Potential evidence was identified, logged and secured.":t.includes("ems")||t.includes("ems")||/patient|assist the|turn care|check on involved/.test(t)?"Assisted EMS with patient assessment and turned over care. Patient is stable.":t.includes("perimeter")?"Checked the perimeter of the property. No signs of forced entry were observed.":t.includes("search")?"Conducted a systematic search of the property. Nothing further was located.":t.includes("interview")||t.includes("speak")||t.includes("statement")||t.includes("gather")?"Conducted the interview and documented the statement in the incident log.":t.includes("coordinate")?"Coordinated with Fire and EMS command. Resources were assigned and the scene is under control.":t.includes("mediate")||t.includes("advise")||t.includes("clear")?"Advised the parties of their options and cleared the call without further incident.":t.includes("tow")||t.includes("tag")?"Vehicle was tagged and the registered owner was notified.":t.includes("animal")?"The animal was safely contained and turned over to Harris County Animal Control.":t.includes("child")?"The child was located, evaluated and reunited with the parent.":t.includes("broadcast")||t.includes("description")?"Description was broadcast to surrounding units and the area was canvassed.":`Completed field action: ${s}. Details documented in the incident log.`}const wh=/evidence|photo|camera|process|check the area|document scene|document damage|review/;function Sx(s,e,t,n){const i=s.toLowerCase();return i.startsWith("detain the suspect")||i.includes("take the suspect into custody")?"arrest":t===n-1?"done":wh.test(i)?e.evidence?"evidence":"info":/ems|patient|turn care/.test(i)&&e.ems?"ems":"info"}function wx(s,e=Math.random){const t=(md[s.kind]||md.interview).slice(),n=[],i=!!s.arrest&&e()<(s.arrestChance??.5);for(const r of t)n.push(r);if(i){const r=Math.max(1,n.length-1);n.splice(r,0,"Detain the suspect and apply handcuffs")}return s.evidence&&(n.slice(0,-1).some(o=>wh.test(o.toLowerCase()))||n.splice(Math.max(1,n.length-1),0,"Photograph and document the potential evidence")),{steps:n.map((r,o)=>({label:r,kind:Sx(r,s,o,n.length),done:!1,log:bx(r)})),shouldArrest:i}}new Map(cr.map(s=>[s.id,s]));function Ex(s,e){const t=e.reduce((i,a)=>i+a,0);if(t<=0)return s[0];let n=Math.random()*t;for(let i=0;i<s.length;i++)if(n-=e[i],n<=0)return s[i];return s[s.length-1]}function Tx(s=840,e=Math.random){const n=.16+(s/60%24>=18?.06:0),i=.46,a=e(),r=a<n?yx:a<n+i?_x:Mx;return tt(r)}function Ax(s,e=[]){const t=cr.filter(r=>r.tags.some(o=>s.tags.includes(o))),n=t.filter(r=>!e.includes(r.id)),i=n.length?n:t;if(!i.length)return tt(cr);const a=i.map(r=>1+r.tags.filter(o=>s.tags.includes(o)).length);return Ex(i,a)}function Cx(s,e,t=[]){const n=Tx(e),i=Ax(n,t),{steps:a,shouldArrest:r}=wx(n),o=(s.counters.call||0)+1,l=G1(s),c=s.name.replace(/^Officer\s+/i,"");return{id:o,number:l,templateId:n.id,code:n.code,title:n.title,priority:n.priority,kind:n.kind,desc:n.desc,caller:n.caller,xp:n.xp,theme:n.theme,evidenceLabel:n.evidence||"",cctv:n.cctv||0,ems:!!n.ems,fire:!!n.fire,poi:i,address:`${i.address} — ${i.name}`,x:i.x,z:i.z,anchor:{x:i.x,z:i.z},state:"pending",steps:a,stepIndex:0,evidence:[],caseId:null,willArrest:r,arrested:!1,booked:!1,hasSubject:!!n.arrest||r||["disturbance","traffic","shoplift","domestic"].includes(n.kind),receivedAt:performance.now(),expiresAt:performance.now()+12e4,timeLabel:ja(e/60),officer:c,badge:"4417",logs:[]}}function Rx(s){const e=s.kind,t=[],n=(r,o,l,c,d)=>t.push({role:r,dx:l,dz:c,mode:d,...o});e==="medical"||s.ems&&["major","fire"].includes(e)?(n("victim",{lying:!0},.4,-.2,"idle"),n("bystander",{uniform:null,cpr:!0},.4,.9,"cpr"),n("ems",{uniform:null,role:"ems"},2.6,.4,"talk"),s.ems&&n("ems",{uniform:null,role:"ems"},3.4,1.3,"idle")):(n("rp",{role:"rp"},2.4,1.8,"talk"),n("witness",{role:"witness"},-2.8,.8,"idle"),s.hasSubject&&n("suspect",{role:"suspect"},-.6,2.6,"talk"),["accident","major","traffic"].includes(e)&&n("victim",{role:"victim"},1.4,-2,"talk"),s.fire&&n("fire",{uniform:null,role:"fire"},3.8,-1.8,"talk"));const i=["accident","major","traffic","fire","vehicle","obstruction","parking"].includes(s.theme),a=["accident","major"].includes(s.theme)?2:0;return{actors:t,cones:i,cars:a,cpr:e==="medical"||!!s.cpr}}const gd=["Wail","Yelp","Hi-Lo","Priority"],vd={resolved:"Resolved",advised:"Advised & Cleared",unfounded:"Unfounded",citation:"Citation Issued"},xd=["clear","clear","cloudy","rain","mist","fog","storm","wind"],Px=[{x:-150,z:-196},{x:-168,z:-180}],Ix=26,Lx=.75,wi=()=>new Promise(s=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>s()):setTimeout(s,16)}),Rn=()=>new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),Dx=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s};class kx{constructor(){this.mode="loading",this.profile=N1(),this.audio=new lx,this.ui=new px(this),this.scene=null,this.camera=null,this.renderer=null,this.world=null,this.traffic=null,this.player=null,this.carRoot=null,this.k9=null,this.heli=null,this.calls=[],this.currentCall=null,this.currentStop=null,this.custody=null,this.context=null,this.keys=new Set,this.camYaw=Math.PI/2,this.camPitch=.24,this.camZoom=1,this.lastLookAt=-9999,this.camPos=new I,this.rankUpText="",this.dispatchTimer=12,this.saveTimer=0,this.hudTimer=0,this.stepSoundT=0,this.crashCooldown=0,this.hornCooldown=0,this._last=0,this._menuT=0,this._caseSeq=0,this._tutorialShown=!1,this._stopCaseSeq=0,this._sceneCache=new Map,this._lastTime=performance.now()}async init(){this.ui.init(),this.ui.setLoading(.06,"Initializing radio systems…"),await wi();const e=document.getElementById("game");this.renderer=new Nv({canvas:e,antialias:this.profile.settings.quality!=="low",powerPreference:"high-performance"}),this.applyQuality(),this.renderer.outputColorSpace=Wt,this.renderer.toneMapping=Sd,this.renderer.toneMappingExposure=.8,this.renderer.shadowMap.enabled=this.profile.settings.quality!=="low",this.renderer.shadowMap.type=Md,this.scene=new Wd,this.camera=new rn(58,window.innerWidth/window.innerHeight,.1,2600),this.camera.position.set(-150,24,-140),this.ui.setLoading(.16,"Surveying Harris County…"),await wi(),this.world=new E1(this.scene,this.renderer),this.world.quality=this.profile.settings.quality||"high",this.world.onThunder=()=>{this.audio.play("thunder")},this.ui.setLoading(.3,"Building streets and districts…"),await wi(),this.world.build(),this.ui.setLoading(.62,"Opening the roads…"),await wi(),this.audio.setVolumes(this.profile.settings),this.ui.applyTouchMode(),this.traffic=new j1(this.world,this.scene),this.ui.setLoading(.74,"Deploying units and city life…"),await wi(),this.ambient=new ax(this.world,this.scene,this.traffic),this.traffic.ambient=this.ambient,console.info("[Ambient] city life manifest",this.ambient.manifest),this.ui.setLoading(.82,"Deploying units and pedestrians…"),await wi(),this.initPlayer(),this.initAmbientHeli(),this.syncK9(),this.restoreSession(),this.bindEvents(),this.ui.setLoading(.94,"Going in service…"),await wi(),this.camYaw=Math.PI/2,this.camPos.copy(this.camera.position),this.mode="menu",this.world.setWeather("clear",!0),this.ui.setLoading(1,"Ready"),setTimeout(()=>this.ui.hideLoading(),180),this.ui.showMenu(),this.ui.refreshMenu(),this._last=performance.now(),requestAnimationFrame(t=>this.loop(t))}applyQuality(){const e=this.profile.settings.quality||"high",t=window.devicePixelRatio||1,n=e==="low"?1:e==="medium"?Math.min(t,1.5):Math.min(t,2);this.renderer.setPixelRatio(n),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}initPlayer(){const e=qs({uniform:this.profile.uniform,accessories:this.profile.accessories||{}});this.scene.add(e),this.player={pos:new I(-150,.19,-198.3),yaw:Math.PI/2,inVehicle:!1,speed:0,human:e,vehicle:null},this.carRoot=jn(Vt[this.profile.vehicleId]||Vt.patrol_sedan,{npc:!1}),this.scene.add(this.carRoot),this.player.vehicle={pos:new I(-150,dt,-196),yaw:Math.PI/2,speed:0,throttle:0,steer:0,braking:!1,accelVis:0,lightsOn:!1,sirenOn:!1,sirenMode:0,spec:Vt[this.profile.vehicleId]||Vt.patrol_sedan,root:this.carRoot,doorOpen:!1,roll:0},this.placeCarAt(this.player.vehicle.pos.x,this.player.vehicle.pos.z,this.player.vehicle.yaw),this.placeHumanAt(this.player.pos.x,this.player.pos.z,this.player.yaw)}placeCarAt(e,t,n){const i=this.player.vehicle;i&&(i.pos.set(e,dt,t),i.yaw=n,i.root.position.copy(i.pos),i.root.rotation.y=n)}placeHumanAt(e,t,n){const i=this.player;i.pos.set(e,.19,t),i.yaw=n,i.human.position.copy(i.pos),i.human.rotation.set(0,n,0)}rebuildVehicle(){const e=this.player.vehicle,t=e?e.pos.x:-150,n=e?e.pos.z:-196,i=e?e.yaw:Math.PI/2;this.carRoot&&as(this.carRoot);const a=Vt[this.profile.vehicleId]||Vt.patrol_sedan,r=jn(a,{npc:!1});this.scene.add(r),this.carRoot=r,this.player.vehicle={pos:new I(t,dt,n),yaw:i,speed:0,throttle:0,steer:0,braking:!1,accelVis:0,lightsOn:!1,sirenOn:!1,sirenMode:0,spec:a,root:r,doorOpen:!1,roll:0},r.position.set(t,dt,n),r.rotation.y=i}initAmbientHeli(){this.heli=vx({paint:15856629,paint2:1323098}),this.heli.position.set(150,95,60),this.scene.add(this.heli)}syncK9(){const e=this.profile.k9;e?.adopted?(this.k9||(this.k9=mx(e.breed||"shepherd",e.name||"Rex"),this.scene.add(this.k9),this.k9.position.set(this.player.pos.x+1.2,.16,this.player.pos.z+.8)),this.k9.visible=!this.player.inVehicle):this.k9&&(as(this.k9),this.k9=null)}bindEvents(){window.addEventListener("keydown",e=>{const t=e.target&&e.target.tagName||"";if(!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")){if(e.code==="Escape"){if(this.ui.hasModal()){const n=this.ui.topModal();if(n&&(n.kind==="summary"||n.kind==="range"))return;this.ui.closeModal()}else this.mode==="play"&&this.pauseGame();return}if(!(this.mode!=="play"||this.ui.hasModal())&&(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&(e.preventDefault(),this.keys.add(e.code)),!e.repeat))switch(e.code){case"KeyF":this.toggleEnterVehicle();break;case"KeyE":this.usePrimary();break;case"KeyQ":this.toggleLights();break;case"KeyG":this.cycleSiren();break;case"KeyT":this.trafficStopAction();break;case"KeyH":this.horn();break;case"KeyC":this.openCAD();break}}}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear()}),document.addEventListener("pointerdown",()=>{this.audio.unlock()},{capture:!0,passive:!0}),document.addEventListener("click",e=>{const t=e.target&&e.target.closest?e.target.closest("button"):null;t&&!t.disabled&&(this.audio.unlock(),this.audio.play("click"))},!0),window.addEventListener("resize",()=>this.onResize()),window.addEventListener("beforeunload",()=>this.saveState()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.saveState()})}onResize(){!this.renderer||!this.camera||(this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.camera.aspect=window.innerWidth/Math.max(1,window.innerHeight),this.camera.updateProjectionMatrix())}onLookDelta(e,t){if(this.mode!=="play")return;const n=this.profile.settings.sensitivity||1;this.camYaw=Dx(this.camYaw-e*.0045*n);const i=this.profile.settings.invertY?-1:1;this.camPitch=Be(this.camPitch+i*t*.0034*n,-.12,.9),this.lastLookAt=performance.now()}onWheelDelta(e){this.mode==="play"&&(this.camZoom=Be(this.camZoom+e*8e-4,.62,1.55))}onModalChange(){this.keys.clear(),!this.ui.hasModal()&&this.mode==="play"&&this.audio.unlock()}onTouchModeChanged(){}saveState(){this.profile&&(this.player&&this.profile.shift?.active?this.profile.session=this.captureSession():this.mode==="menu"&&!this.profile.shift?.active&&(this.profile.session=null),ld(this.profile))}captureSession(){const e=this.player,t=e.vehicle,n=i=>Math.round(i*100)/100;return{x:n(e.pos.x),z:n(e.pos.z),yaw:n(e.yaw),inVehicle:!!e.inVehicle,vehicle:t?{x:n(t.pos.x),z:n(t.pos.z),yaw:n(t.yaw),lightsOn:!!t.lightsOn,sirenOn:!!t.sirenOn,sirenMode:t.sirenMode||0}:null,camYaw:n(this.camYaw),camPitch:n(this.camPitch),camZoom:n(this.camZoom),custody:this.custody?JSON.parse(JSON.stringify(this.custody)):null,currentCallId:this.currentCall?.id??null,calls:this.calls.filter(i=>i.state!=="cleared").map(i=>({id:i.id,number:i.number,templateId:i.templateId,code:i.code,title:i.title,priority:i.priority,kind:i.kind,desc:i.desc,caller:i.caller,xp:i.xp,theme:i.theme,evidenceLabel:i.evidenceLabel,cctv:i.cctv,ems:!!i.ems,fire:!!i.fire,poi:i.poi,address:i.address,x:i.x,z:i.z,anchor:i.anchor,state:i.state,stepIndex:i.stepIndex,steps:(i.steps||[]).map(a=>({label:a.label,kind:a.kind,done:!!a.done,log:a.log,completedAt:a.completedAt||null})),evidence:(i.evidence||[]).map(a=>({...a})),caseId:i.caseId||null,willArrest:!!i.willArrest,arrested:!!i.arrested,booked:!!i.booked,hasSubject:!!i.hasSubject,timeLabel:i.timeLabel,officer:i.officer,badge:i.badge,logs:(i.logs||[]).slice(-20)}))}}restoreSession(){const e=this.profile?.session;if(!(!e||!this.profile.shift?.active||!this.player))try{const t=this.player,n=t.vehicle,i=(a,r=0)=>typeof a=="number"&&Number.isFinite(a)?a:r;e.vehicle&&typeof e.vehicle.x=="number"&&(this.placeCarAt(i(e.vehicle.x,-150),i(e.vehicle.z,-196),i(e.vehicle.yaw,Math.PI/2)),n.lightsOn=!!e.vehicle.lightsOn,n.sirenOn=!!e.vehicle.sirenOn,n.sirenMode=i(e.vehicle.sirenMode,0)),typeof e.x=="number"&&this.placeHumanAt(i(e.x,-150),i(e.z,-198.3),i(e.yaw,Math.PI/2)),e.inVehicle&&e.vehicle&&(t.inVehicle=!0,t.human.visible=!1,t.pos.set(n.pos.x,dt,n.pos.z),t.yaw=n.yaw,this.k9&&(this.k9.visible=!1)),this.camYaw=i(e.camYaw,Math.PI/2),this.camPitch=Be(i(e.camPitch,.24),-.12,.9),this.camZoom=Be(i(e.camZoom,1),.62,1.55),this.camPos.set(t.pos.x-Math.sin(this.camYaw)*4,3.2,t.pos.z-Math.cos(this.camYaw)*4),this.custody=e.custody&&e.custody.person?e.custody:null,this.clearAllCalls();for(const a of Array.isArray(e.calls)?e.calls:[]){if(!a||typeof a.x!="number"||typeof a.z!="number"||!Array.isArray(a.steps)||!a.steps.length)continue;const r={...a,scene:null,stepIndex:Math.min(a.steps.length,Math.max(0,i(a.stepIndex,0))),evidence:Array.isArray(a.evidence)?a.evidence:[],logs:Array.isArray(a.logs)?a.logs:[]};r.state==="on_scene"?(this.stageCallScene(r),r.arrested&&r.scene?.suspect&&(r.scene.suspect.mode="cuffed",r.scene.suspect.root.userData.mode="cuffed")):r.state!=="enroute"&&(r.state="pending"),this.calls.push(r)}if(this.currentCall=this.calls.find(a=>a.id===e.currentCallId)||null,this.currentCall){const a=this.currentCall.priority===1?15682642:16761415;this.world.setWaypoint(this.currentCall.x,this.currentCall.z,a),this.currentCall.state==="enroute"&&this.profile.settings.showRoute&&this.world.setRoute(this.player.pos,{x:this.currentCall.x,z:this.currentCall.z})}this.currentStop&&this.endCurrentStop(!1)}catch(t){console.warn("Could not restore patrol session",t),this.profile.session=null,this.calls=[],this.currentCall=null,this.custody=null}}clockMin(){return this.profile?.shift?.active&&this.profile.shift.clock||Kn}currentDistrict(){const e=this.player?.pos||{x:-150,z:-196},t=this.world?.districtAt(e.x,e.z);return zv[t]||"Harris County"}giveXp(e){const t=z1(this.profile,e);if(t.promoted.length){const n=t.promoted[t.promoted.length-1];this.rankUpText=`Promoted to ${n.name}!`,this.ui.toast(`PROMOTED — ${n.name}`,"gold",5200),this.ui.radio(`Command: Congratulations, you are promoted to ${n.name}.`),this.audio.play("promotion")}return t}giveMoney(e,t=!1){const n=O1(this.profile,e);return n>0&&t&&this.audio.play("cash"),n}awardStats(){const e=B1(this.profile);for(const t of e)this.ui.toast(`Achievement unlocked — ${t.name}`,"gold",4200),this.audio.play("confirm");return e.length&&this.saveState(),e}startOrResumeShift(){if(this.mode==="play")return;if(this.mode==="summary"){this.startNextShift();return}this.audio.unlock(),this.profile.shift.active?this.resumeShift():this.beginNewShift()}beginNewShift(){const e=this.profile,t=e.shift;t.active=!0,t.clock=Kn,t.elapsed=0,t.earned=0,t.xpEarned=0,t.callsDone=0,t.stopsDone=0,t.citations=0,t.arrests=0,t.evidence=0,t.distance=0,this.resetRuntimeForShift(),this.setupShiftWeather(),this.placePlayerAtHQ(),this.enterPlayMode(!0),this.ui.toast(`Shift ${t.number} started — 2:00 PM to 8:00 PM`,"gold",3600),this.ui.radio("Dispatch: All units, shift is in service. Units clear for calls."),e.settings.tutorial&&e.stats.shifts===0&&!this._tutorialShown&&(this._tutorialShown=!0,this.ui.openModal("tutorial")),this.saveState()}resumeShift(){this.player&&(this.setupShiftWeather(),this.enterPlayMode(!1),this.ui.toast(`Shift ${this.profile.shift.number} resumed — welcome back`,"info",3e3),this.dispatchTimer=Math.min(this.dispatchTimer,8))}resetRuntimeForShift(){this.clearAllCalls(),this.endCurrentStop(!1),this.custody=null,this.currentCall=null,this.currentStop=null,this.dispatchTimer=11,this.world.clearRoute(),this.world.clearWaypoint()}setupShiftWeather(){const e=xd[(Math.max(1,this.profile.shift.number)-1)%xd.length]||"clear";this.world.setWeather(e,!0)}placePlayerAtHQ(){const e=this.player,t=e.vehicle;e.inVehicle=!1,e.human.visible=!0,e.speed=0,t&&(t.lightsOn=!1,t.sirenOn=!1,t.sirenMode=0,t.speed=0,t.throttle=0,t.steer=0,this.placeCarAt(-150,-196,Math.PI/2)),this.placeHumanAt(-150,-198.3,Math.PI/2),this.camYaw=Math.PI/2,this.camPitch=.24,this.camZoom=1,this.camPos&&this.camPos.set(-157,3.2,-198.3),this.k9&&(this.k9.visible=e.k9?.adopted,this.k9.position.set(-148.6,.16,-197.4))}enterPlayMode(e){this.mode="play",this.ui.clearModals(),this.ui.showHud(),this.ui.hideMenu(),this.audio.unlock(),this.audio.play("confirm"),this.dispatchTimer=e?11:Math.min(this.dispatchTimer||8,8),this._last=performance.now(),this.world&&this.world.weatherKey}pauseGame(){this.mode==="play"&&this.ui.openModal("pause")}goMainMenu(){this.profile&&(this.world?.clearRoute(),this.world?.clearWaypoint(),this.saveState(),this.mode="menu",this.keys.clear(),this.ui.showMenu())}confirmEndShift(){if(!this.profile.shift.active){this.ui.toast("No active shift.","info");return}const e=this.profile.shift;this.ui.openModal("confirm",{kicker:"END SHIFT",title:`End Shift ${e.number}?`,sub:`${Math.round(Ja-(e.clock||Kn))} game minutes remaining`,text:"End your patrol now, file your reports and collect your salary. Any open calls will be handed to the next shift.",confirmLabel:"END SHIFT & COLLECT SALARY",onConfirm:()=>this.endShift(!1)})}endShift(e=!1){const t=this.profile,n=t.shift;if(!n.active)return;const a=bn(t.xp).rank?.salary||980,r=n.number,o=Rn(),l={calls:n.callsDone||0,stops:n.stopsDone||0,citations:n.citations||0,arrests:n.arrests||0,evidence:n.evidence||0,distance:+((n.distance||0)/1609.34).toFixed(1)},c=n.xpEarned||0,d=!!this.custody,u=this.calls.filter(h=>h.state!=="cleared").length;t.money=(t.money||0)+a,t.stats.shifts=(t.stats.shifts||0)+1,t.history=t.history||[],t.history.unshift({type:"shift",text:`Shift ${r} complete — ${Sn(a)} salary • ${l.calls} call${l.calls===1?"":"s"} cleared`,date:o}),d&&t.history.unshift({type:"arrest",text:`Custody transfer — ${this.custody.person.name} handed to oncoming shift`,date:o}),this.clearAllCalls(),this.endCurrentStop(!1),this.custody=null,this.currentCall=null,this.currentStop=null,t.session=null,this.world.clearRoute(),this.world.clearWaypoint(),this.player&&(this.player.inVehicle=!1,this.player.human.visible=!0,this.player.speed=0,this.player.vehicle&&(this.player.vehicle.speed=0,this.player.vehicle.sirenOn=!1,this.player.vehicle.lightsOn=!1));const f=r+1;t.shift={number:f,active:!1,clock:Kn,elapsed:0,earned:0,xpEarned:0,callsDone:0,stopsDone:0,citations:0,arrests:0,evidence:0,distance:0},this.awardStats(),this.saveState(),this.mode="summary",this.ui.setHudVisible(!1),this.ui.clearModals(),this.ui.openModal("summary",{title:e?"End of Shift — Tour Complete":"Tour of Duty Ended",shiftNumber:r,date:bh({shift:{number:r}}),subtitle:"HARRIS COUNTY POLICE • PATROL DIVISION",salary:a,xpEarned:c,stats:l,unbooked:d,unresolved:u}),this.audio.play("success")}startNextShift(){this.ui.clearModals(),this.mode="menu",this.beginNewShift()}resetSave(){this.clearAllCalls(),this.endCurrentStop(!1),this.custody=null,this.currentCall=null,this.currentStop=null,this.k9&&(as(this.k9),this.k9=null),this.profile=U1(),ld(this.profile),this.audio.setVolumes(this.profile.settings),this.rankUpText="",this._tutorialShown=!1,this.world&&(this.world.clearRoute(),this.world.clearWaypoint()),this.player&&(this.player.inVehicle=!1,this.player.human.visible=!0,this.player.speed=0,this.carRoot&&as(this.carRoot),this.carRoot=jn(Vt[this.profile.vehicleId],{npc:!1}),this.scene.add(this.carRoot),this.player.vehicle={pos:new I(-150,dt,-196),yaw:Math.PI/2,speed:0,throttle:0,steer:0,braking:!1,accelVis:0,lightsOn:!1,sirenOn:!1,sirenMode:0,spec:Vt[this.profile.vehicleId],root:this.carRoot,doorOpen:!1,roll:0},this.placeCarAt(-150,-196,Math.PI/2),this.placeHumanAt(-150,-198.3,Math.PI/2),this.camYaw=Math.PI/2,this.camPitch=.24,this.camZoom=1),this.mode="menu",this.keys.clear(),this.ui.clearModals(),this.ui.applyTouchMode(),this.ui.showMenu(),this.ui.refreshMenu(),this.ui.toast("Career reset — new officer profile created","info",3200)}toggleLights(){if(this.mode!=="play")return;if(!this.player?.inVehicle){this.ui.toast("Emergency lights are controlled from your patrol unit.","info",2200);return}const e=this.player.vehicle;e.lightsOn=!e.lightsOn,e.lightsOn||(e.sirenOn=!1),this.ui.toast(e.lightsOn?"Emergency lights ON":"Emergency lights OFF",(e.lightsOn,"info"),1600),this.audio.play("click")}cycleSiren(){if(this.mode!=="play")return;if(!this.player?.inVehicle){this.ui.toast("Siren is controlled from your patrol unit.","info",2200);return}const e=this.player.vehicle;e.sirenOn?e.sirenMode>=gd.length-1?(e.sirenOn=!1,this.ui.toast("Siren OFF","info",1500),this.audio.play("click")):(e.sirenMode++,this.ui.toast(`Siren — ${gd[e.sirenMode]}`,"info",1600),this.audio.play("siren")):(e.sirenOn=!0,e.sirenMode=0,e.lightsOn=!0,this.ui.toast("Siren ON — Wail","info",1600),this.audio.play("siren"))}horn(){if(this.mode!=="play"||!this.player?.inVehicle)return;const e=performance.now();e-this.hornCooldown<550||(this.hornCooldown=e,this.audio.play("horn"))}toggleEnterVehicle(){this.mode!=="play"||this.ui.hasModal()||(this.player.inVehicle?this.exitVehicle():this.tryEnterVehicle())}tryEnterVehicle(){const e=this.player,t=e.vehicle;return t?Math.hypot(e.pos.x-t.pos.x,e.pos.z-t.pos.z)>5.2?(this.ui.toast("Walk to your patrol unit to enter it.","info",1800),!1):(e.inVehicle=!0,e.human.visible=!1,e.pos.set(t.pos.x,dt,t.pos.z),e.yaw=t.yaw,this.camYaw=t.yaw,this.k9&&(this.k9.visible=!1),this.audio.play("confirm"),this.ui.toast(`${t.spec.name||"Patrol unit"} — lights Q, siren G, stop T`,"info",2400),!0):!1}exitVehicle(){const e=this.player,t=e.vehicle;if(!e.inVehicle)return;if(Math.abs(t.speed)>6){this.ui.toast("Slow down before exiting the vehicle.","info",2e3);return}const n=Math.cos(t.yaw),i=-Math.sin(t.yaw),a={x:t.pos.x+n*2.2,z:t.pos.z+i*2.2};this.world.resolveCircle(a,.5),e.inVehicle=!1,t.speed=0,t.throttle=0,t.braking=!1,t.doorOpen=!0,setTimeout(()=>{e.vehicle&&(e.vehicle.doorOpen=!1)},900),this.placeHumanAt(a.x,a.z,t.yaw),this.camYaw=t.yaw,this.k9&&(this.k9.visible=!0,this.k9.position.set(a.x+1,.16,a.z+.8)),this.audio.play("click")}usePrimary(){if(!(this.mode!=="play"||this.ui.hasModal())){if(this.context&&typeof this.context.act=="function"){this.context.act();return}if(this.player.inVehicle){this.exitVehicle();return}}}updateContext(){if(this.mode!=="play"||this.ui.hasModal()){this.context=null;return}const e=this.player,t=e.pos;let n=null;const i=a=>{(!n||a.priority>n.priority||a.priority===n.priority&&a.dist<n.dist)&&(n=a)};if(this.custody&&this.nearHQ()&&i({key:"E",short:"BOOK",type:"book",priority:10,dist:0,text:`Book ${this.custody.person.name} at HCP HQ Intake`,act:()=>this.openBooking()}),e.inVehicle){if(this.currentStop){const a=Math.hypot(t.x-this.currentStop.car.x,t.z-this.currentStop.car.z);a<16&&i({key:"E",short:"STOP",type:"stop",priority:8,dist:a,text:"Pull over — exit and approach the driver (F)",act:()=>{this.exitVehicle()}})}}else{if(this.currentStop?.car){const a=Math.hypot(t.x-this.currentStop.car.x,t.z-this.currentStop.car.z);a<13&&i({key:"E",short:"TALK",type:"stop",priority:8,dist:a,text:`Talk to driver — ${this.currentStop.record.driver.name}`,act:()=>this.openStopPanel()})}for(const a of this.calls){if(a.state!=="on_scene")continue;const r=Math.hypot(t.x-a.x,t.z-a.z);r<16&&i({key:"E",short:"WORK",type:"call",priority:7,dist:r,text:`Work scene — ${a.title}`,act:()=>this.openCallPanel(a)})}if(this.player.vehicle){const a=Math.hypot(t.x-e.vehicle.pos.x,t.z-e.vehicle.pos.z);a<5&&i({key:"E",short:"ENTER",type:"enter",priority:3,dist:a,text:`Enter ${e.vehicle.spec.name||"patrol unit"} (F)`,act:()=>this.tryEnterVehicle()})}if(this.ambient){const a=this.ambient.findNearbyPed(t,2.8);if(a){const r=Math.hypot(t.x-a.x,t.z-a.z);i({key:"E",short:"TALK",type:"ped",priority:2,dist:r,text:`Talk to ${a.name}`,act:()=>{const o=this.ambient.talkTo(a);this.ui.toast(o,"info",4600),this.audio.play("radio")}})}}}this.context=n}findCall(e){return this.calls.find(t=>t.id===e)||null}nearestOpenCall(){let e=null,t=1/0;const n=this.player?.pos||{x:-150,z:-196};for(const i of this.calls){if(i.state==="cleared")continue;const r=Math.hypot(i.x-n.x,i.z-n.z)+(i.priority-1)*140;r<t&&(t=r,e=i)}return e}distanceToCall(e){const t=this.player?.pos||{x:-150,z:-196};return Math.hypot(e.x-t.x,e.z-t.z)}divisionBonusFor(e){try{return X1(e,this.profile)}catch{return 1}}callPayFor(e){const t=e.priority===1?95:e.priority===2?60:35,n=this.profile.division==="traffic"&&["traffic","accident","major"].includes(e.kind)?1.15:1;return Math.round((t+e.xp*.12)*n)}createNewCall(){if(this.calls.filter(n=>n.state!=="cleared").length>=4)return null;const e=Cx(this.profile,this.clockMin(),this.calls.map(n=>n.poi.id));e.id=e.id,this.calls.push(e),this.ui.radio(`ALL UNITS: ${e.code} — ${e.title} at ${e.poi.name}. Priority ${e.priority}.`),this.audio.play("dispatch");const t=e.priority===1?"danger":e.priority===2?"warn":"info";return this.ui.toast(`New CAD call — ${e.code} ${e.title}`,t,3600),e}requestAssignment(){if(this.mode!=="play"||!this.profile.shift.active)return;if(this.calls.length>=4){this.ui.toast("CAD queue is full — clear an active call first.","warn"),this.audio.play("error");return}const e=this.createNewCall();e&&this.ui.toast(`Assignment received — ${e.number}`,"info",2400),this.saveState()}openCAD(){this.mode!=="play"||this.ui.hasModal()||(this.ui.openModal("mdt"),this.audio.play("open"))}respondToCall(e){!e||e.state==="cleared"||(this.currentCall&&this.currentCall!==e&&this.currentCall.state==="enroute"&&(this.currentCall.state="pending"),this.currentCall=e,e.state!=="on_scene"&&(e.state="enroute"),e.state==="on_scene"?(this.world.setWaypoint(e.x,e.z,16761415),this.world.clearRoute()):(this.world.setWaypoint(e.x,e.z,e.priority===1?15682642:16761415),this.profile.settings.showRoute?this.world.setRoute(this.player.pos,{x:e.x,z:e.z}):this.world.clearRoute()),this.ui.toast(`En route — ${e.number} ${e.title} (${Math.round(this.distanceToCall(e))} m)`,"info",2600),this.ui.radio(`Unit responding to ${e.code} at ${e.poi.name}.`),this.audio.play("radio"))}openCallPanel(e){this.mode==="play"&&e&&(this.currentCall=e,e.state==="on_scene"?(e.scene||this.stageCallScene(e),this.ui.openModal("call",{id:e.id}),this.audio.play("open")):this.respondToCall(e))}arriveOnCall(e){!e||e.state==="on_scene"||e.state==="cleared"||(e.state="on_scene",e.arrivedAt=Date.now(),this.currentCall=e,this.stageCallScene(e),this.world.clearRoute(),this.world.setWaypoint(e.x,e.z,16761415),this.ui.toast(`On scene — ${e.title}`,"gold",3e3),this.ui.radio(`Unit on scene at ${e.poi.name}.`),this.audio.play("radio"),this.openCallPanel(e))}stageCallScene(e){if(!e||e.scene)return;const t=Rx(e),n={x:e.x,z:e.z},i=[],a=[],r={objects:i,actors:a,anchor:n,suspect:null},o=.17,l=f=>(this.scene.add(f),i.push(f),f),c=(f,h,m=.55)=>{const g={x:n.x+f,z:n.z+h};return this.world.resolveCircle(g,m),g},d=(f,h)=>Math.atan2(n.x-f,n.z-h);for(const f of t.actors){const m={...lr(),role:f.role==="suspect"?"suspect":f.role==="ems"?"ems":f.role==="fire"?"fire":"civilian"},g=qs(m),v=c(f.dx,f.dz,.55);g.position.set(v.x,f.lying?.34:o,v.z),g.rotation.y=d(v.x,v.z),f.lying&&(g.rotation.x=-Math.PI/2),l(g);const p={root:g,mode:f.mode||"idle",role:f.role,lying:!!f.lying,baseX:v.x,baseZ:v.z};a.push(p),f.role==="suspect"&&(p.person=ra(),r.suspect=p)}const u=[];t.cars&&(u.push({dx:-4.2,dz:4,yaw:.7,cls:"sedan"}),u.push({dx:4.4,dz:-4.6,yaw:-.5,cls:"suv"})),(["disabled","parking","obstruction"].includes(e.theme)||e.theme==="reckless"&&!t.cars)&&u.push({dx:2.4,dz:-3.6,yaw:.25,cls:e.theme==="parking"?"pickup":"sedan"});for(const f of u){const h=Il({cls:f.cls,paint:tt([13619926,2303789,9051940,1850982,7172987,15263199])}),m=jn(h,{npc:!0}),g=c(f.dx,f.dz,2);m.position.set(g.x,dt,g.z),m.rotation.y=f.yaw,l(m)}if(e.ems){const f=jn(Vt.ambulance,{npc:!0}),h=c(6.4,3.6,2);f.position.set(h.x,dt,h.z),f.rotation.y=d(h.x,h.z),l(f)}if(e.fire){const f=jn(Vt.fire,{npc:!0}),h=c(-7.2,-4.4,2.4);f.position.set(h.x,dt,h.z),f.rotation.y=d(h.x,h.z),l(f)}if(t.cones)for(let h=0;h<10;h++){const m=h/10*Math.PI*2+.3,g=7.4+h%2*1.6,v=c(Math.cos(m)*g,Math.sin(m)*g,.35),p=pd();p.position.set(v.x,.07,v.z),l(p)}if(e.evidenceLabel){const f=pd(),h=c(2.1,.6,.35);f.position.set(h.x,.08,h.z),f.scale.setScalar(.55),l(f)}e.scene=r,this._sceneCache.set(e.id,r)}unstageCallScene(e){if(e?.scene){for(const t of e.scene.objects)as(t);e.scene=null,this._sceneCache.delete(e.id)}}clearAllCalls(){for(const e of this.calls)this.unstageCallScene(e),e.state="cleared";this.calls.length=0,this.currentCall=null,this.world?.clearRoute(),this.world?.clearWaypoint()}completeStep(){if(this.mode!=="play")return;const e=this.currentCall;if(!e||e.state!=="on_scene")return;const t=e.steps[e.stepIndex];if(!(!t||t.done)){if(t.kind==="arrest"&&this.custody){this.ui.toast("You are already transporting a suspect — book them at HQ first.","warn",3e3),this.audio.play("error");return}t.done=!0,t.completedAt=Date.now(),e.logs.push({t:Date.now(),label:t.label,text:t.log}),e.stepIndex++,t.kind==="evidence"?this.collectCallEvidence(e,t):t.kind==="arrest"?this.arrestSuspectFromCall(e):t.kind==="ems"?(this.ui.toast("EMS on scene — patient care transferred.","info",2400),this.audio.play("confirm")):this.audio.play("click"),e.stepIndex>=e.steps.length&&this.ui.toast("Field actions complete — choose a disposition to clear the call.","gold",3200),this.awardStats(),this.saveState()}}ensureCallCase(e){const t=this.profile;let n=e.caseId?t.cases.find(i=>i.number===e.caseId):null;return n||(e.caseId=cd(t),this._caseSeq++,n={id:Date.now()+this._caseSeq,number:e.caseId,title:e.title,status:"open",opened:Rn(),closed:null,callNumber:e.number,poi:e.poi?.name||"",evidence:[],disposition:null},t.cases.unshift(n),n)}collectCallEvidence(e,t){const n=this.profile;if(e.evidence.length>0){this.audio.play("evidence");return}const i=this.ensureCallCase(e),a=W1(n),r=e.evidenceLabel||"Scene photograph and documentation",o={number:a,label:r,time:Date.now(),date:Rn(),call:e.number,caseNumber:i.number};e.evidence.push(o),i.evidence.push({number:a,label:r,date:o.date}),n.records.evidence.unshift(o),n.stats.evidence=(n.stats.evidence||0)+1,n.shift.evidence=(n.shift.evidence||0)+1,this.giveXp(20),this.ui.toast(`Evidence logged — ${a}: ${r}`,"info",3200),this.ui.radio(`Evidence ${a} logged to ${i.number}.`),this.audio.play("evidence"),this.awardStats()}arrestSuspectFromCall(e){this.profile;const t=this.ensureCallCase(e),n=e.scene?.suspect?.person||ra(),i=this.chargeForCall(e);this.custody={person:n,charges:[i],source:"call",ref:e.number,callId:e.id,caseId:t.number,vehicle:null,createdAt:Date.now()},e.arrested=!0,e.scene?.suspect&&(e.scene.suspect.mode="cuffed",e.scene.suspect.root.userData.mode="cuffed"),this.giveXp(25),this.ui.toast(`${n.name} detained — transport to HCP HQ Intake for booking.`,"gold",3800),this.ui.radio("Unit: One in custody, transporting to HCP HQ Intake."),this.audio.play("confirm")}chargeForCall(e){const t={shoplift:"Theft by shoplifting — Class B misdemeanor",domestic:"Assault (family violence) — Class A misdemeanor",reckless:"Reckless driving — Class B misdemeanor",accident:"Duty upon striking attended vehicle",alarm:"Burglary of a building",carthief:"Unauthorized use of a motor vehicle",suspicious:"Criminal trespass / suspicious activity",disturbance:"Disorderly conduct — Class C misdemeanor",noise:"Disorderly conduct — unreasonable noise",wasted:"Public intoxication",traffic:"Reckless driving",public_disturbance:"Disorderly conduct — riot",lostchild:"Endangering a child",officer:"Interference with public duties",major:"Failure to stop and render aid"};return t[e.theme]||t[e.kind]||`${e.title} — Class A misdemeanor`}resolveCall(e){if(this.mode!=="play")return!1;const t=this.currentCall;if(!t||t.state!=="on_scene")return!1;if(t.stepIndex<t.steps.length)return this.ui.toast("Complete all field actions before clearing the call.","warn"),this.audio.play("error"),!1;if(!vd[e])return!1;const n=this.profile,i=vd[e],a=Rn(),r=Math.max(10,Math.round(t.xp*this.divisionBonusFor(t))),o=this.callPayFor(t),l=this.giveXp(r);this.giveMoney(o,!0),n.stats.calls=(n.stats.calls||0)+1,n.shift.callsDone=(n.shift.callsDone||0)+1,e==="citation"&&(n.stats.citations=(n.stats.citations||0)+1,n.shift.citations=(n.shift.citations||0)+1,n.records.citations.unshift({label:`${t.title} — citation issued at scene`,fine:150,points:1,date:a,driver:t.scene?.suspect?.person?.name||"Involved party",plate:"—",location:t.poi?.name||t.address}));const c=t.caseId?n.cases.find(f=>f.number===t.caseId):null;if(c){const f=c.status==="closed";c.status="closed",c.closed=c.closed||a,f?String(c.disposition||"").startsWith("Arrest")||(c.disposition=i):(c.disposition=i,n.stats.casesClosed=(n.stats.casesClosed||0)+1)}const d=$1({...t,steps:t.steps,evidence:t.evidence,arrested:t.arrested},e,"",n),u={id:t.id,number:t.number,code:t.code,title:t.title,priority:t.priority,disposition:i,date:a,xp:r,pay:o,address:t.address,evidence:t.evidence.map(f=>f.number),arrest:!!t.arrested,caseId:t.caseId||null,narrative:d,subject:t.scene?.suspect?.person?.name||null};return n.records.calls.unshift(u),n.history=n.history||[],n.history.unshift({type:"call",text:`${t.number} ${t.title} — ${i} (+${r} XP, ${Sn(o)})`,date:a}),this.ui.toast(`Call ${t.number} cleared — ${i} • +${r} XP • ${Sn(o)}`,"success",3600),this.ui.radio(`Dispatch: ${t.number} cleared, ${i.toLowerCase()}.`),this.audio.play("success"),this.unstageCallScene(t),t.state="cleared",this.calls=this.calls.filter(f=>f!==t),this.currentCall=null,this.world.clearRoute(),this.world.clearWaypoint(),l.promoted.length&&this.saveState(),this.awardStats(),this.saveState(),!0}trafficStopAction(){if(this.mode!=="play"||this.ui.hasModal())return;if(this.currentStop){const r=this.currentStop.car,o=Math.hypot(this.player.pos.x-r.x,this.player.pos.z-r.z);!this.player.inVehicle&&o<14?this.openStopPanel():this.player.inVehicle?this.ui.toast("Exit your unit and approach the driver to continue the stop.","info",2600):this.ui.toast(`Return to the stopped vehicle (${Math.round(o)} m away).`,"info",2400);return}if(!this.player.inVehicle){this.ui.toast("Get in your patrol vehicle to initiate a traffic stop.","info",2400);return}const e=this.player.vehicle,t=this.traffic.findStopCandidate(e.pos.x,e.pos.z,e.yaw,42);if(!t){this.ui.toast("No traffic nearby — pull in behind a vehicle to stop it.","warn",2600);return}if(!this.traffic.startPullOver(t,e.pos,e.yaw)){this.ui.toast("That vehicle is already stopped.","info");return}const i=this.traffic.makeStopRecord(t),a=`ST-${String(this._stopCaseSeq=(this._stopCaseSeq||0)+1).padStart(4,"0")}`;return this.currentStop={id:a,car:t,record:i,startedAt:Date.now(),stage:"pulling",driverNpc:null,cited:[]},e.lightsOn=!0,this.world.setWaypoint(t.x,t.z,4633855),this.world.clearRoute(),this.ui.toast(`Traffic stop — ${i.vehicle.plate} (${i.violations.map(r=>r.label).join(", ")})`,"info",3600),this.ui.radio(`Unit: Traffic stop, ${i.location}.`),this.audio.play("siren"),this.currentStop}openStopPanel(){if(!this.currentStop){this.ui.toast("No active traffic stop.","info");return}if(this.player.inVehicle){this.ui.toast("Exit your unit to contact the driver.","info",2200);return}this.ui.openModal("stop"),this.audio.play("open")}stopRequestDocs(){const e=this.currentStop;if(!e)return;const t=e.record;t.docs||(t.docs=!0,t.notes.unshift(`Received Texas driver license from ${t.driver.name}; address on file: ${t.driver.address}.`),this.ui.toast("Driver documents received","info",2e3),this.audio.play("click"))}stopQuery(){const e=this.currentStop;if(!e)return;const t=e.record;if(t.queried)return;t.queried=!0;const n=t.flags;t.notes.unshift(`NCIC / TLETS query — Reg: ${n.registration}; Insurance: ${n.insurance}; License: ${n.license}; Warrants: ${n.warrants||"None found"}.`),n.warrants?(this.ui.toast(`ACTIVE WARRANT — ${n.warrants}`,"danger",3800),this.ui.radio(`Records: ${t.vehicle.plate} returns an active warrant. Use caution.`),this.audio.play("radio")):(this.ui.toast("Records check complete — no warrants.","info",2400),this.audio.play("confirm")),this.saveState()}stopRequestBackup(){const e=this.currentStop;e&&(e.record.notes.unshift("Backup unit advised and en route (ETA 2 minutes)."),this.ui.toast("Backup requested — Unit 2A-19 en route","info",2600),this.ui.radio("Unit 2A-19: En route as backup to your traffic stop."),this.audio.play("radio"))}stopCite(e){const t=this.currentStop;if(!t)return null;const n=t.record;if(!n.docs&&!n.queried)return this.ui.toast("Request documents or run the plates before citing.","warn",2400),this.audio.play("error"),null;const i=_h.find(o=>o.id===e);if(!i)return null;if(t.cited.includes(e))return this.ui.toast("That citation has already been issued for this stop.","info",2200),null;t.cited.push(e);const a=this.profile;a.stats.citations=(a.stats.citations||0)+1,a.shift.citations=(a.shift.citations||0)+1;const r=Rn();return a.records.citations.unshift({label:i.label,fine:i.fine,points:i.points,date:r,driver:n.driver.name,plate:n.vehicle.plate,location:n.location,stopId:t.id}),a.history=a.history||[],a.history.unshift({type:"citation",text:`${i.label} — ${n.driver.name} (${Sn(i.fine)})`,date:r}),n.notes.unshift(`Citation issued to ${n.driver.name}: ${i.label} — ${Sn(i.fine)} fine, ${i.points} point(s).`),this.giveXp(25),this.ui.toast(`Citation issued — ${i.label} (${Sn(i.fine)})`,"success",3e3),this.audio.play("click"),this.awardStats(),this.saveState(),i}endCurrentStop(e=!0,t=null){const n=this.currentStop;n&&(n.car&&this.traffic.releaseCar(n.car),n.driverNpc&&(as(n.driverNpc),n.driverNpc=null),e&&(n.record.resolved=!0,n.record.outcome=t||"released"),this.currentStop=null,this.world&&this.world.clearWaypoint())}finishStopRecord(e){const t=this.currentStop;if(!t)return;const n=this.profile,i=t.record;i.resolved=!0,i.outcome=e;const a=Rn();t._counted||(t._counted=!0,n.stats.stops=(n.stats.stops||0)+1,n.shift.stopsDone=(n.shift.stopsDone||0)+1),n.history=n.history||[],n.history.unshift({type:"stop",text:`Traffic stop ${t.id} — ${i.vehicle.plate} (${i.driver.name}) — ${e}${t.cited.length?`, ${t.cited.length} citation(s)`:""}`,date:a}),n.records.bookings,n.records.stops=n.records.stops||[],n.records.stops.unshift({id:t.id,date:a,plate:i.vehicle.plate,driver:i.driver.name,outcome:e,citations:t.cited.slice(),violations:i.violations.map(r=>r.label),location:i.location}),n.records.stops.length>80&&(n.records.stops.length=80)}stopArrest(){if(this.mode!=="play")return!1;const e=this.currentStop;if(!e)return!1;if(this.custody)return this.ui.toast("You are already transporting a suspect — book them at HQ first.","warn",2800),this.audio.play("error"),!1;const t=e.record;this.profile;const n=t.violations.map(i=>`${i.label} — traffic offense`);return t.flags.warrants&&n.unshift(`Warrant — ${t.flags.warrants} (${t.driver.name})`),t.flags.license==="Suspended"&&n.push("Driving while license suspended"),n.length||n.push("Traffic offense"),this.ensureStopCase(e),this.finishStopRecord("arrested"),this.giveXp(70),this.custody={person:t.driver,charges:n,source:"stop",ref:e.id,callId:null,caseId:e.caseId,vehicle:{...t.vehicle},createdAt:Date.now()},this.ui.toast(`${t.driver.name} arrested — transport to HCP HQ Intake for booking.`,"gold",3800),this.ui.radio("Unit: One under arrest from traffic stop, transporting to intake."),this.audio.play("confirm"),this.endCurrentStop(!0,"arrested"),this.awardStats(),this.saveState(),!0}ensureStopCase(e){const t=this.profile;e.caseId&&t.cases.some(n=>n.number===e.caseId)||(e.caseId=cd(t),this._caseSeq++,t.cases.unshift({id:Date.now()+this._caseSeq,number:e.caseId,title:`Arrest — ${e.record.driver.name}`,status:"open",opened:Rn(),closed:null,callNumber:e.id,poi:e.record.location,evidence:[],disposition:null}))}stopRelease(){if(this.mode!=="play")return!1;const e=this.currentStop;return e?(this.finishStopRecord("released"),this.giveXp(35),this.ui.toast(`Driver released — stop ${e.id} complete`,"info",2800),this.ui.radio(`Unit: Traffic stop ${e.id} cleared.`),this.audio.play("click"),this.endCurrentStop(!0,"released"),this.awardStats(),this.saveState(),!0):!1}distanceToHQ(){const e=this.player?.pos||{x:-150,z:-196};let t=1/0;for(const n of Px)t=Math.min(t,Math.hypot(e.x-n.x,e.z-n.z));return t}nearHQ(){return this.distanceToHQ()<=Ix}openBooking(){this.mode!=="play"||this.ui.hasModal()||(this.ui.openModal("booking"),this.audio.play("open"))}confirmBooking(){if(this.mode!=="play")return!1;const e=this.custody;if(!e)return!1;if(!this.nearHQ())return this.ui.toast(`Drive to HCP HQ Intake — ${Math.round(this.distanceToHQ())} m away.`,"warn",2600),this.audio.play("error"),!1;const t=this.profile,n=Rn(),i=e.caseId||(e.callId?this.calls.find(o=>o.id===e.callId)?.caseId:null)||null;t.stats.arrests=(t.stats.arrests||0)+1,t.shift.arrests=(t.shift.arrests||0)+1;const a={id:`BK-${String((t.records.bookings?.length||0)+1).padStart(4,"0")}`,date:n,name:e.person.name,dob:e.person.dob,charges:e.charges.slice(),source:e.source,ref:e.ref,caseId:i,vehicle:e.vehicle||null,officer:t.name};if(t.records.bookings.unshift(a),t.records.arrests.unshift({...a,arrestDate:n}),i){const o=t.cases.find(l=>l.number===i);if(o){const l=o.status==="closed";o.status="closed",o.closed=o.closed||n,o.disposition="Arrest — booked at HCP Intake",l||(t.stats.casesClosed=(t.stats.casesClosed||0)+1)}}if(e.callId){const o=this.calls.find(l=>l.id===e.callId);o&&(o.booked=!0)}t.history=t.history||[],t.history.unshift({type:"arrest",text:`Booked ${e.person.name} — ${e.charges[0]||"charges filed"} (${e.ref})`,date:n});const r=120+Math.max(0,e.charges.length-1)*15;return this.giveXp(r),this.ui.toast(`${e.person.name} booked at HCP Intake — +${r} XP`,"success",3800),this.ui.radio(`Intake: ${e.person.name} processed and transferred to county custody.`),this.audio.play("success"),this.custody=null,this.awardStats(),this.saveState(),!0}selectVehicle(e){const t=Vt[e];if(!t||!Rl.includes(e))return;if(this.player?.inVehicle){this.ui.toast("Exit your current unit before swapping vehicles.","warn",2600),this.audio.play("error");return}if(bn(this.profile.xp).index<t.req){this.ui.toast(`Requires rank: ${ei[t.req]?.name||"—"}`,"warn",2600),this.audio.play("error");return}this.profile.vehicleId!==e&&(this.profile.vehicleId=e,this.rebuildVehicle(),this.ui.toast(`${t.name} assigned — Unit ${t.unit||t.short}`,"success",2600),this.audio.play("confirm"),this.saveState())}switchDivision(e){const t=sa.find(i=>i.id===e);if(!t)return;if(bn(this.profile.xp).index<t.req){this.ui.toast(`Requires rank: ${ei[t.req]?.name||"—"}`,"warn",2600),this.audio.play("error");return}this.profile.division!==e&&(this.profile.division=e,this.profile.history=this.profile.history||[],this.profile.history.unshift({type:"career",text:`Assigned to ${t.name} — ${t.bonus}`,date:Rn()}),this.ui.toast(`Assigned to ${t.name}`,"success",2600),this.audio.play("confirm"),this.saveState())}adoptK9(e,t){const n=this.profile;if(!n.k9.adopted){if(n.money<350){this.ui.toast("Not enough funds — K9 adoption costs $350.","warn",2600),this.audio.play("error");return}n.money-=350,n.k9={adopted:!0,name:(e||"Rex").slice(0,14),breed:t||"shepherd",bond:40,mood:80,energy:80},n.history=n.history||[],n.history.unshift({type:"career",text:`Adopted K9 partner ${n.k9.name}`,date:Rn()}),this.syncK9(),this.ui.toast(`K9 ${n.k9.name} joined your patrol`,"success",3200),this.audio.play("success"),this.awardStats(),this.saveState()}}grantRangeResult(e,t){const n=this.profile;e?(n.stats.rangePassed=(n.stats.rangePassed||0)+1,this.giveXp(ll?.xp),n.history=n.history||[],n.history.unshift({type:"training",text:`Range qualification passed (${t}/5 targets)`,date:Rn()}),this.ui.toast("Range qualified — +120 XP","success",3200),this.audio.play("success")):(this.ui.toast(`Range qualification failed (${t}/5) — 4 hits required`,"warn",3e3),this.audio.play("error")),this.awardStats(),this.saveState()}setSetting(e,t){const n=this.profile.settings;n[e]=t,this.audio.setVolumes(n),["touch","leftHanded","hudScale"].includes(e)&&this.ui.applyTouchMode(),e==="showRoute"&&!t&&this.world?.clearRoute(),e==="showRoute"&&t&&this.currentCall&&this.currentCall.state==="enroute"&&this.world?.setRoute(this.player.pos,{x:this.currentCall.x,z:this.currentCall.z}),this.saveState()}loop(e){requestAnimationFrame(a=>this.loop(a));const t=Be((e-this._last)/1e3,0,.05);if(this._last=e,!this.world||!this.player)return;const n=this.mode==="play"&&this.ui.hasModal(),i=this.mode==="play"&&this.profile.shift.active&&!n;this.mode==="play"?(i?(this.updateShift(t),this.updatePlayer(t),this.updateCalls(t),this.updateTrafficStop(t),this.updateK9(t),this.updateHeli(t),this.updateContext(),this.updateDispatch(t),this.saveTimer+=t,this.saveTimer>8&&(this.saveTimer=0,this.saveState())):this.context=null,this.updateWorld(t,i),this.updatePlayerCamera(t,i),this.audio.update(t,i?{inVehicle:this.player.inVehicle,engine:this.player.inVehicle?Math.max(0,this.player.vehicle.throttle):0,speed:this.player.inVehicle?Math.abs(this.player.vehicle.speed):0,siren:this.player.inVehicle&&this.player.vehicle.sirenOn,sirenMode:this.player.inVehicle?this.player.vehicle.sirenMode:0,rain:this.world.weather.rain,wind:this.world.weather.wind,throttleBack:!1}:{inVehicle:!1,engine:0,speed:0,siren:!1,sirenMode:0,rain:this.world.weather.rain,wind:this.world.weather.wind}),this.hudTimer+=t,this.hudTimer>=.08&&(this.hudTimer=0,n?this.ui.updateHud(0):this.ui.updateHud(t))):(this._menuT+=t,this.world.update(t,17.55,{x:-150,z:-180},this.camera),this.traffic.update(t,{pos:{x:-150,z:-196},inVehicle:!0,yaw:0,speed:0},{night:this.world.nightFactor>.3,wet:this.world.wet>.5}),this.updateMenuCamera(t),this.updateK9(t),this.updateHeli(t),this.audio.update(t,{inVehicle:!1,engine:0,speed:0,siren:!1,sirenMode:0,rain:this.world.weather.rain,wind:this.world.weather.wind})),this.renderer.render(this.scene,this.camera)}updateShift(e){const t=this.profile.shift;t.clock=(t.clock||Kn)+e*Lx,t.elapsed=(t.elapsed||0)+e,t.clock>=Ja&&(t.clock=Ja,this.endShift(!0))}updateDispatch(e){!this.profile.shift.active||this.mode!=="play"||(this.dispatchTimer-=e,this.dispatchTimer<=0&&(this.calls.filter(n=>n.state!=="cleared").length<4&&this.createNewCall(),this.dispatchTimer=34+Math.random()*22,this.ui.refreshMenu()))}updatePlayer(e){this.player.inVehicle?this.updateVehicle(e):this.updateOnFoot(e)}inputAxes(){const e=this.keys,t=this.ui.joy||{x:0,y:0};let n=0,i=0;return(e.has("KeyW")||e.has("ArrowUp"))&&(n+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(n-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(i+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(i-=1),Math.abs(t.x)>.12&&(i+=t.x),Math.abs(t.y)>.12&&(n+=-t.y),{fwd:Be(n,-1,1),strafe:Be(i,-1,1),brake:e.has("Space")}}updateOnFoot(e){const t=this.player,n=t.human,{fwd:i,strafe:a}=this.inputAxes(),r=Math.hypot(i,a);let o=0;if(r>.06){const l=r>1?1/r:1,c=Math.sin(this.camYaw),d=Math.cos(this.camYaw),u=-Math.cos(this.camYaw),f=Math.sin(this.camYaw),h=c*i*l+u*a*l,m=d*i*l+f*a*l,g=Math.hypot(h,m)||1,v=5.4,p=t.pos.x+h/g*v*e,x=t.pos.z+m/g*v*e,y={x:p,z:x};this.world.resolveCircle(y,.45),this.pushOutOfCars(y,.45),t.pos.x=y.x,t.pos.z=y.z,t.pos.y=.19,t.yaw=Math.atan2(h,m),o=v,n.position.set(t.pos.x,.19,t.pos.z),n.rotation.set(0,t.yaw,0),this.stepSoundT+=e,this.stepSoundT>.34&&(this.stepSoundT=0,this.audio.play("step")),Pn(n,e,o,"walk")}else Pn(n,e,0,"idle");t.speed=o,t.human.visible=!0}pushOutOfCars(e,t){if(this.player?.vehicle){const n=this.player.vehicle,i=e.x-n.pos.x,a=e.z-n.pos.z,r=Math.hypot(i,a),o=1.55+t;r<o&&r>.001&&(e.x=n.pos.x+i/r*o,e.z=n.pos.z+a/r*o)}if(this.traffic)for(const n of this.traffic.cars){const i=e.x-n.x,a=e.z-n.z,r=Math.hypot(i,a),o=1.5+t;r<o&&r>.001&&(e.x=n.x+i/r*o,e.z=n.z+a/r*o)}}updateVehicle(e){const t=this.player,n=t.vehicle,i=n.spec,{fwd:a,brake:r}=this.inputAxes(),o=this.keys,l=this.ui.joy||{x:0};let c=0;(o.has("KeyA")||o.has("ArrowLeft"))&&(c+=1),(o.has("KeyD")||o.has("ArrowRight"))&&(c-=1),Math.abs(l.x)>.12&&(c-=l.x),c=Be(c,-1,1),n.throttle=a>.1?1:0,n.braking=!1;const d=i.maxSpeed*.44704*1.06;let u=0;if(a>.1)if(n.speed<-.3)n.speed+=i.brake*e,n.braking=!0;else{const b=n.speed;n.speed+=i.accel*e*a,u=n.speed-b}else if(a<-.1)if(n.speed>.4)n.speed-=i.brake*e,n.braking=!0;else{const b=n.speed;n.speed+=i.accel*.55*e*a,u=n.speed-b}else{const b=(1.4+Math.abs(n.speed)*.22)*e;Math.abs(n.speed)<=b?n.speed=0:n.speed-=Math.sign(n.speed)*b}if(r){const b=i.brake*e;n.braking=!0,Math.abs(n.speed)<=b?n.speed=0:n.speed-=Math.sign(n.speed)*b}n.speed=Be(n.speed,-9.5,d),n.accelVis=u;const f=Math.abs(n.speed),h=Be(f/5.5,0,1),m=1-Be(f/d,0,1)*.42,g=i.steer*.82*m;f>.05&&(n.yaw+=c*g*h*Math.sign(n.speed)*e),n.steer=Yn(n.steer||0,c,Math.min(1,e*9));const v=c*Be(f/d,0,1)*.045;n.roll=Yn(n.roll||0,v,Math.min(1,e*4));const p=Math.sin(n.yaw)*n.speed*e,x=Math.cos(n.yaw)*n.speed*e,y={x:n.pos.x+p,z:n.pos.z+x},_=this.world.resolveCircle(y,1.45);let M=_.hit;if(M){const b=Math.abs(n.speed);n.speed*=Math.max(0,1-Math.min(.85,.25+_.pen*.35)),b>6&&this.crashCooldown<=0&&(this.audio.play("crash"),this.crashCooldown=.7)}for(const b of this.traffic.cars){if(b===this.currentStop?.car)continue;const S=y.x-b.x,A=y.z-b.z,L=Math.hypot(S,A),z=3.2;L<z&&L>.001&&(y.x=b.x+S/L*z,y.z=b.z+A/L*z,M=!0,Math.abs(n.speed)>4?(n.speed*=.55,this.crashCooldown<=0&&(this.audio.play("crash"),this.crashCooldown=.7)):n.speed=0)}this.crashCooldown=Math.max(0,this.crashCooldown-e),n.pos.set(y.x,dt,y.z),t.pos.set(y.x,dt,y.z),t.yaw=n.yaw,t.speed=Math.abs(n.speed);const E=Math.hypot(p,x);E>0&&(this.profile.stats.distance=(this.profile.stats.distance||0)+E,this.profile.shift.distance=(this.profile.shift.distance||0)+E);const R=this.world.nightFactor>.32;n.root.position.copy(n.pos),n.root.rotation.y=n.yaw,Za(n.root,e,{speed:n.speed,steer:n.steer,braking:n.braking,accelVis:n.accelVis,roll:n.roll,night:R||this.world.wet>.55,emergency:n.lightsOn,sirenMode:n.sirenMode,doorOpen:!!n.doorOpen,trunkOpen:!1,turnL:!1,turnR:!1});const P=n.root.userData.vehicle;P&&(P.lights.on=n.lightsOn||R||this.world.wet>.6),t.human.visible=!1}updateTrafficStop(e){const t=this.currentStop;if(!t)return;const n=t.car;if(this.currentCall||this.world.setWaypoint(n.x,n.z,4633855),!t.driverNpc){const i=qs({...lr(),role:"civilian"});this.scene.add(i),t.driverNpc=i,i.visible=!1}if(n.pullDone){t.driverNpc.visible||(t.driverNpc.visible=!0);const i=Math.cos(n.yaw),a=-Math.sin(n.yaw),r={x:n.x+i*2.3+Math.sin(n.yaw)*.4,z:n.z+a*2.3+Math.cos(n.yaw)*.4};this.world.resolveCircle(r,.4),t.driverNpc.position.set(r.x,.2,r.z),t.driverNpc.rotation.y=Math.atan2(n.x-r.x,n.z-r.z),Pn(t.driverNpc,e,0,t.driverNpc.userData.mode&&t.driverNpc.userData.mode!=="idle"?t.driverNpc.userData.mode:"talk")}}updateCalls(e){for(const t of this.calls){if(t.state==="on_scene"||t.state==="cleared")continue;if(this.distanceToCall(t)<17){this.arriveOnCall(t);break}t.state==="enroute"&&this.profile.settings.showRoute&&this.currentCall}for(const t of this.calls){const n=t.scene;if(n)for(const i of n.actors)Pn(i.root,e,0,i.mode||"idle")}}updateK9(e){if(!this.k9||!this.profile.k9.adopted){this.k9&&(this.k9.visible=!1);return}const t=this.player;if(t.inVehicle){this.k9.visible=!1;return}this.k9.visible=!0;const n=t.pos.x-this.k9.position.x,i=t.pos.z-this.k9.position.z,a=Math.hypot(n,i);let r=0;if(a>32)this.k9.position.set(t.pos.x+1.2,.16,t.pos.z+1);else if(a>2.6){r=Math.min(6.4,a*2.2);const o=this.k9.position.x+n/a*r*e,l=this.k9.position.z+i/a*r*e,c={x:o,z:l};this.world.resolveCircle(c,.35),this.k9.position.set(c.x,.16,c.z),this.k9.rotation.y=Math.atan2(n,i)}gx(this.k9,e,r,r>.3?"follow":"sit")}updateHeli(e){if(!this.heli)return;const t=performance.now()*4e-5,n=40,i=-20,a=250,r=n+Math.cos(t)*a,o=i+Math.sin(t)*a,l=n+Math.cos(t+.02)*a,c=i+Math.sin(t+.02)*a;this.heli.position.set(r,86+Math.sin(t*3.1)*6,o),this.heli.rotation.y=Math.atan2(l-r,c-o),xx(this.heli,e,.45,!0)}updateWorld(e,t){const n=this.clockMin()/60,i=this.player?.pos||{x:-150,z:-196};this.world.update(t?e:Math.min(e,.02),n,i,this.camera),this.traffic.update(t?e:0,{pos:i,inVehicle:this.player.inVehicle,yaw:this.player.inVehicle?this.player.vehicle.yaw:this.player.yaw,speed:this.player.inVehicle?Math.abs(this.player.vehicle.speed):0},{night:this.world.nightFactor>.35,wet:this.world.wet>.5,emergency:!!(this.player.inVehicle&&this.player.vehicle.sirenOn&&t)})}updateMenuCamera(e){const t=this._menuT*.045+.9,n=-140,i=-182,a=46,r=26+Math.sin(this._menuT*.11)*3;this.camera.position.set(n+Math.cos(t)*a,r,i+Math.sin(t)*a),this.camera.lookAt(-162,5,-184)}updatePlayerCamera(e,t){const n=this.player,i=n.inVehicle;i&&performance.now()-this.lastLookAt>1300&&(this.camYaw=dh(this.camYaw,n.vehicle.yaw,Math.min(1,e*(t?2.4:.4))));const a=n.pos.x,r=n.pos.z,o=n.pos.y+(i?1.42:1.48),c=(i?6.9+Math.min(2.4,Math.abs(n.vehicle.speed)*.045):4.5)*this.camZoom,d=Math.cos(this.camPitch)*c,u=Math.sin(this.camPitch)*c+.55,f=new I(a-Math.sin(this.camYaw)*d,Math.max(.7,o+u),r-Math.cos(this.camYaw)*d),h={x:f.x,z:f.z};this.world.resolveCircle(h,.5),f.x=h.x,f.z=h.z;const m=1-Math.exp(-e*11);if(this.camPos.lerp(f,t?m:Math.min(1,m*3||.12)),this.camera.position.copy(this.camPos),this.profile.settings.cameraShake&&i&&n.vehicle.lightsOn){const x=performance.now()*.02;this.camera.position.x+=Math.sin(x*1.7)*.018,this.camera.position.y+=Math.sin(x*2.3)*.012}const g=i?2.2:.6,v=a+Math.sin(this.camYaw)*g,p=r+Math.cos(this.camYaw)*g;this.camera.lookAt(v,o,p)}unitStatus(){return this.custody?{code:"transporting",label:`Transporting ${this.custody.person.name} — proceed to HQ Intake`}:this.currentCall&&this.currentCall.state==="on_scene"?{code:"on_scene",label:`On Scene — ${this.currentCall.number} ${this.currentCall.title}`}:this.currentCall&&this.currentCall.state==="enroute"?{code:"enroute",label:`En Route — ${this.currentCall.number} ${this.currentCall.title}`}:this.currentStop?{code:"busy",label:`Traffic Stop — ${this.currentStop.record.vehicle.plate}`}:{code:"available",label:"Available — Patrol"}}}const yd=async()=>{const s=new kx;window.game=s;try{await s.init()}catch(e){console.error("Failed to start Harris County Police Simulator",e);const t=document.getElementById("loadingText");t&&(t.textContent="Unable to start the 3D engine on this device.")}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",yd,{once:!0}):yd();
