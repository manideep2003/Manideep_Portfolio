import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../lib/gsap';

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const VERT = /* glsl */ `
uniform float uTime; uniform vec3 uMouse; uniform float uPx; uniform float uPulse;
attribute float aRand;
varying float vMix; varying float vAlpha;
${NOISE}
mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s, 0.,1.,0., s,0.,c);}
void main(){
  vec3 dir = normalize(position);
  float n = snoise(dir*1.5 + vec3(0.0,uTime*0.18,uTime*0.12));
  float n2 = snoise(dir*4.0 - uTime*0.25);
  // voice-like ripple bands travelling along the sphere
  float wave = sin(dir.y*9.0 - uTime*1.6) * 0.5 + 0.5;
  float r = 1.9 + n*0.42 + n2*0.07 + wave*0.09*(0.4+uPulse);
  vec3 p = dir * r;
  p = rotY(uTime*0.09) * p;
  // pointer repel
  vec3 toM = p - uMouse;
  float d = length(toM);
  float push = smoothstep(1.7, 0.0, d);
  p += normalize(toM + 0.0001) * push * (0.55 + uPulse*0.4);
  vec4 mv = modelViewMatrix * vec4(p,1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (2.3 + aRand*3.0 + push*2.0) * uPx * (7.0 / -mv.z);
  vMix = clamp(dir.y*0.5 + 0.5 + n*0.5, 0.0, 1.0);
  vAlpha = 0.55 + aRand*0.7;
}`;

const FRAG = /* glsl */ `
varying float vMix; varying float vAlpha;
uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
void main(){
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if(d>0.5) discard;
  float a = smoothstep(0.5,0.0,d);
  vec3 col = mix(uB, uA, smoothstep(0.0,0.55,vMix));
  col = mix(col, uC, smoothstep(0.6,1.0,vMix));
  gl_FragColor = vec4(col, a*a*vAlpha);
}`;

export default function HeroScene() {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    const reduced = prefersReducedMotion();
    const isSmall = () => window.innerWidth < 800;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 8;

    // --- voice orb -------------------------------------------------
    const COUNT = isSmall() ? 6000 : 12000;
    const pos = new Float32Array(COUNT * 3);
    const rand = new Float32Array(COUNT);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      pos.set([Math.cos(th) * rad, y, Math.sin(th) * rad], i * 3);
      rand[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(99, 99, 99) },
      uPx: { value: renderer.getPixelRatio() },
      uPulse: { value: 0 },
      uA: { value: new THREE.Color('#c8ff5a') },
      uB: { value: new THREE.Color('#8b5cf6') },
      uC: { value: new THREE.Color('#ff7849') },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const orb = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(orb);
    scene.add(group);

    // --- distant dust ---------------------------------------------
    const DUST = isSmall() ? 400 : 1200;
    const dp = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i++) {
      dp.set([(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 18, -Math.random() * 14 - 2], i * 3);
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    const dust = new THREE.Points(
      dg,
      new THREE.PointsMaterial({ size: 0.035, color: '#9a98b0', transparent: true, opacity: 0.55, depthWrite: false })
    );
    scene.add(dust);

    // --- sizing ----------------------------------------------------
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const small = isSmall();
      group.position.set(small ? 0 : 2.6, small ? 1.4 : 0, 0);
      group.scale.setScalar(small ? 0.72 : 1);
    };
    resize();
    window.addEventListener('resize', resize);

    // --- pointer ---------------------------------------------------
    const target = new THREE.Vector2();
    const smooth = new THREE.Vector2();
    let lastMove = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      target.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
      lastMove = performance.now();
    };
    window.addEventListener('pointermove', onMove);

    // --- loop ------------------------------------------------------
    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { threshold: 0 });
    io.observe(el);

    const clock = new THREE.Clock();
    const world = new THREE.Vector3();
    let raf;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible && !reduced) return;
      const t = reduced ? 3 : clock.getElapsedTime();
      smooth.lerp(target, 0.06);
      uniforms.uTime.value = t;

      // mouse -> world point in front of the orb (camera plane projection)
      world.set(smooth.x, smooth.y, 0.5).unproject(camera);
      const dir = world.sub(camera.position).normalize();
      const dist = (1.4 - camera.position.z) / dir.z;
      world.copy(camera.position).addScaledVector(dir, dist).sub(group.position);
      uniforms.uMouse.value.copy(world).divideScalar(group.scale.x);
      uniforms.uPulse.value += ((performance.now() - lastMove < 140 ? 1 : 0) - uniforms.uPulse.value) * 0.08;

      group.rotation.x = smooth.y * 0.18;
      group.rotation.y = smooth.x * 0.25;
      dust.rotation.y = t * 0.01 + smooth.x * 0.05;
      dust.position.x = -smooth.x * 0.4;
      dust.position.y = -smooth.y * 0.3;
      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      geo.dispose();
      dg.dispose();
      mat.dispose();
      dust.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="hero-scene" ref={mount} aria-hidden="true" />;
}
