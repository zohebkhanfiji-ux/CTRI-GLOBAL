'use client';
import { useEffect, useRef, useState } from 'react';

// Original procedural concept imagery. No network, external texture, or service access.
const vertex = `
attribute vec2 position;
void main(){gl_Position=vec4(position,0.0,1.0);}
`;
const fragment = `
precision highp float;
uniform vec2 resolution;
uniform float stage;
uniform float clock;
uniform vec2 pointer;
float hash(vec3 p){p=fract(p*0.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.0,a=0.52;for(int i=0;i<5;i++){s+=a*noise3(p);p=p*2.07+vec3(17.1,9.2,3.7);a*=0.49;}return s;}
vec2 hitSphere(vec3 ro,vec3 rd,float r){float b=dot(ro,rd);float c=dot(ro,ro)-r*r;float h=b*b-c;if(h<0.0)return vec2(-1.0);h=sqrt(h);return vec2(-b-h,-b+h);}
vec3 rotateY(vec3 p,float a){float s=sin(a),c=cos(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
void main(){
 vec2 uv=(2.0*gl_FragCoord.xy-resolution)/resolution.y;
 float t=clock*0.065;
 vec3 ro=vec3(0.0,0.06,3.05+0.3*stage);
 vec3 rd=normalize(vec3(uv.x+pointer.x*0.045,uv.y+pointer.y*0.035, -2.1));
 vec3 sun=normalize(vec3(-0.65,0.46,0.62));
 vec3 light=stage>3.5?vec3(1.0,0.62,0.22):vec3(0.40,0.70,1.0);
 vec3 sky=vec3(0.003,0.009,0.024)+vec3(0.025,0.038,0.080)*pow(max(0.0,1.0-abs(uv.y+uv.x*0.17)),4.0);
 float neb=fbm(rd*6.0+vec3(stage*4.0,1.0,5.0));
 sky+=vec3(0.06,0.10,0.18)*pow(neb,4.0)*(1.0-smoothstep(0.0,0.5,abs(uv.y+0.18*uv.x)));
 vec3 sc=rd*470.0;float star=hash(floor(sc));float speck=pow(max(0.0,1.0-length(fract(sc)-0.5)*2.0),10.0);
 sky+=vec3(0.75,0.86,1.0)*step(0.985,star)*speck*1.8;
 float glare=pow(max(dot(rd,normalize(vec3(-1.0,0.35,-2.1))),0.0),95.0);
 sky+=vec3(0.20,0.13,0.07)*glare;
 vec3 col=sky;
 float radius=stage>3.5?0.91:1.0;
 vec2 h=hitSphere(ro,rd,radius);
 vec2 atmosphere=hitSphere(ro,rd,radius+0.085);
 if(atmosphere.y>0.0){float chord=max(0.0,atmosphere.y-max(atmosphere.x,0.0));float rim=1.0-exp(-chord*1.1);col+=light*rim*0.23;}
 if(h.x>0.0){
  vec3 n=normalize(ro+rd*h.x);
  vec3 p=rotateY(n,stage*0.83+t);
  float continent=fbm(p*3.5+vec3(3.0,1.5,2.0));
  float land=smoothstep(0.47,0.52,continent);
  float relief=fbm(p*28.0);
  vec3 ocean=mix(vec3(0.015,0.075,0.16),vec3(0.025,0.23,0.39),relief);
  vec3 terrain=mix(vec3(0.05,0.16,0.09),vec3(0.43,0.31,0.15),smoothstep(0.38,0.68,relief));
  float polar=smoothstep(0.79,0.98,abs(p.y)+0.06*relief);
  vec3 base=mix(mix(ocean,terrain,land),vec3(0.70,0.82,0.88),polar);
  float cloud=smoothstep(0.51,0.72,fbm(rotateY(p,t*0.2)*9.5+vec3(6,4,2)));
  float day=max(dot(n,sun),0.0);
  float spec=pow(max(dot(reflect(-sun,n),-rd),0.0),55.0)*(1.0-land);
  if(stage>2.5&&stage<3.5){base=mix(vec3(0.11,0.055,0.037),vec3(0.62,0.33,0.14),relief);cloud*=0.22;}
  if(stage>3.5){float gran=fbm(p*21.0+vec3(t));base=mix(vec3(0.92,0.25,0.035),vec3(1.0,0.88,0.46),gran);day=0.85;cloud=0.0;}
  col=base*(0.09+day*1.14)+vec3(0.60,0.75,0.90)*spec*0.45;
  if(stage<2.5){
   col=mix(col,vec3(0.78,0.86,0.95)*(0.10+day*0.9),cloud*0.82);
   float city=step(0.79,noise3(p*112.0))*land*(1.0-cloud)*(1.0-smoothstep(0.0,0.28,day));
   col+=vec3(1.0,0.51,0.15)*city*(stage>0.5?0.55:0.13);
  }
  float fres=pow(1.0-max(0.0,dot(n,-rd)),3.0);
  col+=light*fres*(0.11+day*0.34);
 }
 float vignette=1.0-0.24*smoothstep(0.65,1.6,length(uv));
 col=pow(max(col*vignette,vec3(0.0)),vec3(0.83));
 gl_FragColor=vec4(col,1.0);
}
`;
export default function CinematicScene({ stage=0, playing=false, className='' }) {
 const ref=useRef(null), engine=useRef(null), current=useRef({stage,playing});
 const [ready,setReady]=useState(false);
 useEffect(()=>{current.current={stage,playing};engine.current?.draw();},[stage,playing]);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  let gl,program,buffer,vs,fs,frame=0,observer,resize,visible=false,disposed=false,elapsed=0,last=0;
  let ptr=[0,0];
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}
  function release(){stop();if(gl){if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);}gl=null;program=null;engine.current=null;}
  function compile(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw new Error('shader compilation failed');}return s;}
  function init(){
   if(disposed||gl)return;
   try{
    gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false,powerPreference:'low-power'});
    if(!gl)return;
    vs=compile(gl.VERTEX_SHADER,vertex);fs=compile(gl.FRAGMENT_SHADER,fragment);
    program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('shader link failed');
    gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const position=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
    const loc=Object.fromEntries(['resolution','stage','clock','pointer'].map(k=>[k,gl.getUniformLocation(program,k)]));
    function render(now){
     if(disposed||!gl||!visible||document.hidden)return;
     const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
     const ratio=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(750000/(rect.width*rect.height)));
     const w=Math.max(1,Math.round(rect.width*ratio)),h=Math.max(1,Math.round(rect.height*ratio));
     if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
     const motion=current.current.playing&&!media.matches&&!document.documentElement.classList.contains('motion-paused');
     if(motion&&last)elapsed+=Math.min(0.05,(now-last)/1000);
     last=motion?now:0;
     gl.viewport(0,0,w,h);gl.uniform2f(loc.resolution,w,h);gl.uniform1f(loc.stage,current.current.stage);gl.uniform1f(loc.clock,elapsed);gl.uniform2f(loc.pointer,ptr[0],ptr[1]);gl.drawArrays(gl.TRIANGLES,0,3);
     setReady(true);
     if(motion)frame=requestAnimationFrame(tick);
    }
    function tick(now){frame=0;render(now);}
    engine.current={draw(){stop();render(performance.now());}};
    engine.current.draw();
   }catch{release();setReady(false);}
  }
  function refresh(){engine.current?.draw();}
  function move(e){if(media.matches||!current.current.playing)return;const r=canvas.getBoundingClientRect();ptr=[(e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1];if(!frame)refresh();}
  function leave(){ptr=[0,0];refresh();}
  function lost(e){e.preventDefault();release();setReady(false);}
  function restored(){if(visible)init();}
  function visibility(){if(document.hidden)stop();else if(visible){init();refresh();}}
  canvas.addEventListener('webglcontextlost',lost);canvas.addEventListener('webglcontextrestored',restored);
  canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerleave',leave);
  document.addEventListener('visibilitychange',visibility);
  media.addEventListener?.('change',refresh);
  const motionObserver=new MutationObserver(refresh);motionObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);if(visible){init();refresh();}else stop();},{threshold:0.05});observer.observe(canvas);}else{visible=true;init();}
  if('ResizeObserver' in window){resize=new ResizeObserver(refresh);resize.observe(canvas);}else window.addEventListener('resize',refresh);
  return()=>{disposed=true;observer?.disconnect();resize?.disconnect();motionObserver.disconnect();window.removeEventListener('resize',refresh);media.removeEventListener?.('change',refresh);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('webglcontextrestored',restored);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerleave',leave);release();};
 },[]);
 return <canvas ref={ref} className={'crc-cinematic-canvas '+className} data-render-state={ready?'webgl':'fallback'} aria-hidden="true" />;
}
