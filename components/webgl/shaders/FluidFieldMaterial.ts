import * as THREE from 'three';

const vertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

const fragmentShader = /* glsl */ `
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform vec2 uVelocity;
uniform float uScrollProgress;
uniform float uSection; // 0=hero, 1=about, 2=services, 3=process, 4=industries, 5=cases, 6=cta, etc.
uniform float uReducedMotion;

varying vec2 vUv;

// Simplex noise implementation
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
        + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// Curl noise vector
vec2 curlNoise(vec2 p, float time) {
  const float e = 0.01;
  float n1 = snoise(vec2(p.x, p.y + e) + time);
  float n2 = snoise(vec2(p.x, p.y - e) + time);
  float n3 = snoise(vec2(p.x + e, p.y) + time);
  float n4 = snoise(vec2(p.x - e, p.y) + time);
  return vec2((n1 - n2) / (2.0 * e), -(n3 - n4) / (2.0 * e));
}

void main() {
  if (uReducedMotion > 0.5) {
    // Static calm architectural tint
    gl_FragColor = vec4(0.988, 0.984, 0.976, 1.0);
    return;
  }

  vec2 st = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / uResolution.y;
  vec2 uvAspect = vec2(st.x * aspect, st.y);

  // Mouse influence
  vec2 mouseAspect = vec2((uMouse.x * 0.5 + 0.5) * aspect, uMouse.y * 0.5 + 0.5);
  float mouseDist = distance(uvAspect, mouseAspect);
  float mouseForce = smoothstep(0.45, 0.0, mouseDist);

  // Velocity ripple
  float velMag = clamp(length(uVelocity) * 2.0, 0.0, 1.0);
  vec2 velOffset = uVelocity * 0.15;

  // Fluid curl flow field
  float slowTime = uTime * 0.12;
  vec2 flow = curlNoise(uvAspect * 1.8 + mouseForce * 0.2, slowTime);
  vec2 flow2 = curlNoise(uvAspect * 3.2 - flow * 0.4, slowTime * 1.4);

  // Multiscale fractal noise
  float n = snoise(uvAspect * 2.0 + flow * 0.35 + velOffset);
  float nDetail = snoise(uvAspect * 5.0 - flow2 * 0.25);
  float combined = n * 0.7 + nDetail * 0.3;

  // Section-driven color transitions
  // Palette:
  // Ink Teal: #00a397 (0.0, 0.639, 0.592)
  // Clean Core Amber: #d97706 (0.851, 0.467, 0.024)
  // BTP Sapphire: #1976d2 (0.098, 0.463, 0.824)
  // Deep Ink Forest: #41704c (0.255, 0.439, 0.298)
  // Base Canvas: #fcfbf9 (0.988, 0.984, 0.976)

  vec3 baseColor = vec3(0.988, 0.984, 0.976);
  vec3 teal = vec3(0.0, 0.639, 0.592);
  vec3 sapphire = vec3(0.098, 0.463, 0.824);
  vec3 amber = vec3(0.851, 0.467, 0.024);
  vec3 forest = vec3(0.255, 0.439, 0.298);

  // Interpolate accent color based on section
  vec3 accentColor = teal;
  if (uSection >= 0.8 && uSection < 1.8) {
    // About section: sapphire blend
    accentColor = mix(teal, sapphire, clamp(uSection - 0.8, 0.0, 1.0));
  } else if (uSection >= 1.8 && uSection < 2.8) {
    // Services section: pure teal to clean core amber
    accentColor = mix(sapphire, teal, clamp(uSection - 1.8, 0.0, 1.0));
  } else if (uSection >= 2.8 && uSection < 3.8) {
    // Process section: forest compliance green to teal
    accentColor = mix(teal, forest, clamp(uSection - 2.8, 0.0, 1.0));
  } else if (uSection >= 3.8 && uSection < 4.8) {
    // Industries section: sapphire & teal organic waves
    accentColor = mix(forest, sapphire, clamp(uSection - 3.8, 0.0, 1.0));
  } else if (uSection >= 4.8 && uSection < 6.0) {
    // Case studies: clean core amber & teal
    accentColor = mix(sapphire, amber, clamp(uSection - 4.8, 0.0, 1.0));
  } else if (uSection >= 6.0) {
    // Resolution CTA: unified golden-teal convergence
    accentColor = mix(teal, amber, 0.35);
  }

  // Fluid ink filament density
  float inkMask = smoothstep(-0.25, 0.65, combined + mouseForce * 0.4 + velMag * 0.15);
  float inkRings = abs(sin(combined * 6.28318 + uTime * 0.2));
  float filament = smoothstep(0.85, 0.98, inkRings) * 0.35;

  // Blend final subtle ethereal color (restrained enterprise aesthetic)
  vec3 finalColor = mix(baseColor, accentColor, inkMask * 0.055 + filament * 0.04);

  // Subtle directional top-left architectural light (315° light direction)
  float light = 1.0 - (st.x * 0.04 + (1.0 - st.y) * 0.03);
  finalColor *= light;

  // Add subtle cursor glow halo
  finalColor += accentColor * mouseForce * 0.04;

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

export class FluidFieldMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(1920, 1080) },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uVelocity: { value: new THREE.Vector2(0, 0) },
        uScrollProgress: { value: 0 },
        uSection: { value: 0 },
        uReducedMotion: { value: 0 },
      },
      depthWrite: false,
      depthTest: false,
    });
  }
}

