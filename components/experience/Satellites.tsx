'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { SafeHtml } from '@/components/three/SafeHtml';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { scrollDirector, CHAPTER_STARTS } from './ScrollDirector';
import { getInterpolatedStage } from './stage';

// Rescaled orbit radii (§C4) so outermost orbit stays strictly inside 0.46*W of root centre
export const RESCALED_ORBIT_RADII = [1.40, 1.55, 1.70, 1.82];

// Satellite orbital parameters (distinct speeds, directions, base angles & lively idle drift)
export const SATELLITE_ORBIT_CONFIGS = [
  { baseAngle: 0.35, speed: 3.8, dir: 1, idleDrift: 0.22 },    // 0: Customer Experience
  { baseAngle: 2.10, speed: 3.2, dir: -1, idleDrift: -0.18 },  // 1: Core ERP & Platform
  { baseAngle: 3.85, speed: 4.5, dir: 1, idleDrift: 0.25 },    // 2: People & Workforce
  { baseAngle: 5.30, speed: 3.6, dir: -1, idleDrift: -0.19 },  // 3: Data, AI & Supply Chain
];

// Store current world positions of satellites for camera focus and QA bridge
export const satelliteWorldPositions: THREE.Vector3[] = [
  new THREE.Vector3(),
  new THREE.Vector3(),
  new THREE.Vector3(),
  new THREE.Vector3(),
];

export let activeFocusedSatelliteIndex: number = -1;

// Procedural decal texture for each family glyph
function createFamilyGlyphTexture(idx: number): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#0a1622';
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (idx === 0) {
    // CX: Sparkle diamond
    ctx.beginPath();
    ctx.moveTo(64, 28);
    ctx.lineTo(84, 64);
    ctx.lineTo(64, 100);
    ctx.lineTo(44, 64);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(64, 64, 8, 0, Math.PI * 2);
    ctx.fill();
  } else if (idx === 1) {
    // Core ERP: Layers / prism
    ctx.beginPath();
    ctx.moveTo(34, 44);
    ctx.lineTo(64, 30);
    ctx.lineTo(94, 44);
    ctx.lineTo(64, 58);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(34, 68);
    ctx.lineTo(64, 82);
    ctx.lineTo(94, 68);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(34, 88);
    ctx.lineTo(64, 102);
    ctx.lineTo(94, 88);
    ctx.stroke();
  } else if (idx === 2) {
    // Cloud: Cloud arcs
    ctx.beginPath();
    ctx.arc(52, 68, 18, Math.PI * 0.7, Math.PI * 1.85);
    ctx.arc(76, 56, 22, Math.PI * 1.05, Math.PI * 2.15);
    ctx.arc(88, 74, 14, Math.PI * 1.6, Math.PI * 0.4);
    ctx.closePath();
    ctx.stroke();
  } else {
    // Integration: Connected network nodes
    ctx.beginPath();
    ctx.moveTo(40, 44);
    ctx.lineTo(88, 44);
    ctx.lineTo(64, 90);
    ctx.closePath();
    ctx.stroke();

    [
      [40, 44],
      [88, 44],
      [64, 90],
    ].forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural halo glow sprite texture (capped <= 2x radius)
function createHaloTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
  grad.addColorStop(0.3, 'rgba(100, 220, 210, 0.4)');
  grad.addColorStop(0.7, 'rgba(34, 169, 162, 0.1)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Satellites() {
  const satelliteMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ringMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const haloMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { camera } = useThree();
  const easedScrollRef = useRef(0);

  const isDebugFront = typeof window !== 'undefined' && window.location.search.includes('debug=planetfront');

  // C5: Crisp orbital ribbon width
  const ribbonWidth = 0.013;

  // Ring geometries
  const ringGeometries = useMemo(() => {
    return CAPABILITY_FAMILIES.map((_fam, idx) => {
      const r = RESCALED_ORBIT_RADII[idx];
      const inner = r - ribbonWidth / 2;
      const outer = r + ribbonWidth / 2;
      return new THREE.RingGeometry(inner, outer, 128);
    });
  }, [ribbonWidth]);

  // C5: Shader-driven ring materials with traveling light pulse, gaps, near-plane guard, and text-zone fade
  const ringMaterials = useMemo(() => {
    return CAPABILITY_FAMILIES.map((fam) => {
      const color = new THREE.Color(fam.color);
      return new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: color },
          uTime: { value: 0 },
          uTextZone: { value: new THREE.Vector2(0.52, 0.94) },
          uResolution: { value: new THREE.Vector2(1920, 1080) },
          uOpacity: { value: 0.35 },
        },
        vertexShader: `
          varying vec3 vWorldPos;
          varying float vAngle;
          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vWorldPos = worldPos.xyz;
            vAngle = atan(position.y, position.x);
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          uniform float uTime;
          uniform vec2 uTextZone;
          uniform vec2 uResolution;
          uniform float uOpacity;
          varying vec3 vWorldPos;
          varying float vAngle;

          void main() {
            if (vWorldPos.z > 6.0) {
              discard;
            }
            float camDist = 7.0 - vWorldPos.z;
            float nearFade = smoothstep(1.0, 1.4, camDist);

            float loopTime = mod(uTime, 14.0) / 14.0;
            float pulseCenter = loopTime * 6.2831853;
            float angleDiff = abs(mod(vAngle - pulseCenter + 3.1415926, 6.2831853) - 3.1415926);
            float pulse = smoothstep(0.75398, 0.0, angleDiff);

            float gapPattern = sin(vAngle * 32.0);
            if (gapPattern < -0.92) {
              discard;
            }

            vec2 screenUV = gl_FragCoord.xy / uResolution;
            float inTextZone = step(uTextZone.x, screenUV.x) * step(screenUV.x, uTextZone.y);
            float textZoneFade = mix(1.0, 0.12, inTextZone);

            float alpha = uOpacity * nearFade * textZoneFade * (1.0 + pulse * 2.2);
            vec3 finalColor = uColor + vec3(pulse * 0.65);

            gl_FragColor = vec4(finalColor, alpha);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
    });
  }, []);

  // Family glyph decals
  const glyphTextures = useMemo(() => {
    return CAPABILITY_FAMILIES.map((_, idx) => createFamilyGlyphTexture(idx));
  }, []);

  const haloTexture = useMemo(() => createHaloTexture(), []);

  // C4: Dense MeshPhysicalMaterial (transmission 0, metalness .6, roughness .25, clearcoat 1)
  const satelliteMaterials = useMemo(() => {
    return CAPABILITY_FAMILIES.map((fam, idx) => {
      return new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(fam.color),
        emissive: new THREE.Color(fam.color),
        emissiveIntensity: 1.15,
        metalness: 0.6,
        roughness: 0.25,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transmission: 0,
        map: glyphTextures[idx],
        transparent: true,
        opacity: 1.0,
        depthTest: true,
        depthWrite: true,
      });
    });
  }, [glyphTextures]);

  // C4: Prominent orbiting satellite spheres & soft radial halos
  const sphereGeometry = useMemo(() => new THREE.SphereGeometry(0.082, 32, 32), []);

  // Halo geometry
  const haloGeometry = useMemo(() => new THREE.PlaneGeometry(0.34, 0.34), []);
  const haloMaterial = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      map: haloTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.52,
    });
  }, [haloTexture]);

  // Listen for idle attract flash & satellite highlight events
  useEffect(() => {
    const handleFlash = () => {
      satelliteMaterials.forEach((m) => {
        m.emissiveIntensity = 2.0;
      });
      haloMaterial.opacity = 0.8;
      setTimeout(() => {
        satelliteMaterials.forEach((m) => {
          m.emissiveIntensity = 0.8;
        });
        haloMaterial.opacity = 0.35;
      }, 600);
    };

    const handleHighlight = (e: Event) => {
      const custom = e as CustomEvent<{ index: number }>;
      if (typeof custom.detail?.index === 'number') {
        setHoveredIdx(custom.detail.index);
      }
    };

    const handleClearHighlight = () => {
      setHoveredIdx(null);
    };

    window.addEventListener('inkit-satellite-flash', handleFlash);
    window.addEventListener('inkit-satellite-highlight', handleHighlight);
    window.addEventListener('inkit-satellite-clear', handleClearHighlight);

    return () => {
      window.removeEventListener('inkit-satellite-flash', handleFlash);
      window.removeEventListener('inkit-satellite-highlight', handleHighlight);
      window.removeEventListener('inkit-satellite-clear', handleClearHighlight);
    };
  }, [satelliteMaterials, haloMaterial]);

  // Cleanup
  useEffect(() => {
    return () => {
      ringGeometries.forEach((g) => g.dispose());
      ringMaterials.forEach((m) => m.dispose());
      glyphTextures.forEach((t) => t?.dispose());
      haloTexture?.dispose();
      satelliteMaterials.forEach((m) => m.dispose());
      sphereGeometry.dispose();
      haloGeometry.dispose();
      haloMaterial.dispose();
    };
  }, [ringGeometries, ringMaterials, glyphTextures, haloTexture, satelliteMaterials, sphereGeometry, haloGeometry, haloMaterial]);

  useFrame((state, delta) => {
    if (isDebugFront) return;

    const elapsed = state.clock.getElapsedTime();
    const { currentScroll, satellitesNudged, footerProgress } = scrollDirector.state;
    const isMobile = window.innerWidth < 768;
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);

    // Eased scroll progress with frame-rate independent dampening
    const clampedDelta = Math.max(0.001, Math.min(0.05, delta));
    easedScrollRef.current = THREE.MathUtils.damp(easedScrollRef.current, currentScroll, 6.0, clampedDelta);
    const easedScroll = easedScrollRef.current;

    // Update ring uniforms
    ringMaterials.forEach((mat) => {
      mat.uniforms.uTime.value = elapsed;
      mat.uniforms.uTextZone.value.set(stage.textZone[0], stage.textZone[1]);
      mat.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    });

    // Detect Chapter 3 sub-beat
    let focusedBeat = -1;
    const ch3Start = CHAPTER_STARTS[2] ?? 0.205;
    const ch3End = CHAPTER_STARTS[3] ?? 0.467;
    if (currentScroll >= ch3Start && currentScroll < ch3End) {
      const beatProgress = (currentScroll - ch3Start) / Math.max(0.001, ch3End - ch3Start);
      focusedBeat = Math.min(3, Math.max(0, Math.floor(beatProgress * 4)));
    }
    activeFocusedSatelliteIndex = focusedBeat;

    // Chapter 9 radial convergence: orbitRadius *= lerp(1, 0.35, progress)
    let radialMultiplier = 1.0;
    const ch9Start = CHAPTER_STARTS[8] ?? 0.918;
    if (currentScroll >= ch9Start || stage.convergeSatellites) {
      const c9Progress = Math.min(1, Math.max(0, (currentScroll - ch9Start) / Math.max(0.001, 1.0 - ch9Start)));
      radialMultiplier = THREE.MathUtils.lerp(1, 0.35, c9Progress);
    }

    // Ch9 Anticipation Nudge: CTA hover nudges satellites 10% closer
    if (satellitesNudged) {
      radialMultiplier *= 0.90;
    }

    CAPABILITY_FAMILIES.forEach((fam, idx) => {
      const mesh = satelliteMeshRefs.current[idx];
      const ringMesh = ringMeshRefs.current[idx];
      const haloMesh = haloMeshRefs.current[idx];
      const mat = satelliteMaterials[idx];
      const ringMat = ringMaterials[idx];

      if (!mesh) return;

      const incRad = (fam.orbitInclinationDeg * Math.PI) / 180;
      const baseR = RESCALED_ORBIT_RADII[idx];
      const r = baseR * radialMultiplier;

      // Orbit angles along static ellipses (base + easedScroll * speed * direction + idle drift)
      const orbCfg = SATELLITE_ORBIT_CONFIGS[idx] || { baseAngle: idx * 1.5, speed: 3.5, dir: 1, idleDrift: 0.1 };
      const scrollRevolution = easedScroll * Math.PI * 2 * orbCfg.speed * orbCfg.dir;
      const angle = orbCfg.baseAngle + scrollRevolution + (elapsed * orbCfg.idleDrift);

      const planeX = r * Math.cos(angle);
      const planeZ = r * Math.sin(angle);

      const posX = planeX;
      const posY = -planeZ * Math.sin(incRad);
      const posZ = planeZ * Math.cos(incRad);

      mesh.position.set(posX, posY, posZ);
      mesh.rotation.y += clampedDelta * (0.85 * orbCfg.dir);
      mesh.rotation.x = Math.sin(elapsed * 0.65 + idx * 1.4) * 0.25;
      mesh.getWorldPosition(satelliteWorldPositions[idx]);

      // C4: Camera plane guard (never closer than 0.8*D to camera plane -> z_world <= 1.4)
      if (satelliteWorldPositions[idx].z > 1.4) {
        mesh.position.z = Math.min(mesh.position.z, 1.4);
      }

      if (ringMesh) {
        ringMesh.position.set(0, 0, 0);
        ringMesh.scale.setScalar(radialMultiplier);
      }

      if (haloMesh) {
        haloMesh.position.copy(mesh.position);
        haloMesh.quaternion.copy(camera.quaternion); // Billboard halo
      }

      // Check if satellite's screen-space X lies in the stage text zone
      const screenPos = satelliteWorldPositions[idx].clone().project(camera);
      const screenX = screenPos.x * 0.5 + 0.5;
      const inTextZone = screenX >= stage.textZone[0] && screenX <= stage.textZone[1];

      // Scaling and opacity based on focus beat or hover
      const isFocused = focusedBeat === idx;
      const isHovered = hoveredIdx === idx;
      const targetScale = isFocused ? 1.35 : isHovered ? 1.25 : 1.0;
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.1));

      // Emissive & satellite opacity (§C4 & §C5: fade to <= 15% in text zone)
      const targetOpacity = inTextZone ? 0.15 : 1.0;
      const targetEmissive = inTextZone ? 0.15 : (isFocused ? 1.9 : isHovered ? 1.6 : 1.15);

      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.1);
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetEmissive, 0.1);

      if (haloMesh) {
        const targetHaloOpacity = inTextZone ? 0.0 : (isFocused ? 0.85 : isHovered ? 0.75 : 0.52);
        haloMaterial.opacity = THREE.MathUtils.lerp(haloMaterial.opacity, targetHaloOpacity, 0.1);
      }

      // Ring opacity: 100% when focused, 90% when hovered, 35% when other is focused, else 55%
      let targetRingOpacity = 0.55;
      if (isHovered) {
        targetRingOpacity = 0.92;
      } else if (focusedBeat !== -1) {
        targetRingOpacity = isFocused ? 1.0 : 0.35;
      }
      ringMat.uniforms.uOpacity.value = THREE.MathUtils.lerp(ringMat.uniforms.uOpacity.value, targetRingOpacity, 0.1);
    });
  });

  const handleClick = (idx: number) => {
    const target = 0.28 + (idx + 0.5) * ((0.58 - 0.28) / 4);
    scrollDirector.scrollToPosition(target);
  };

  if (isDebugFront) return null;

  return (
    <group>
      {CAPABILITY_FAMILIES.map((fam, idx) => {
        const incRad = (fam.orbitInclinationDeg * Math.PI) / 180;

        return (
          <React.Fragment key={fam.id}>
            {/* Keplerian inclined orbit ring (§C5) */}
            <mesh
              ref={(el) => {
                ringMeshRefs.current[idx] = el;
              }}
              geometry={ringGeometries[idx]}
              material={ringMaterials[idx]}
              rotation={[Math.PI / 2 + incRad, 0, 0]}
              position={[0, 0, 0]}
              renderOrder={5}
            />

            {/* Satellite body (§C4) */}
            <mesh
              ref={(el) => {
                satelliteMeshRefs.current[idx] = el;
              }}
              geometry={sphereGeometry}
              material={satelliteMaterials[idx]}
              renderOrder={10}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredIdx(idx);
                scrollDirector.setCursor('EXPLORE', true);
              }}
              onPointerOut={() => {
                setHoveredIdx(null);
                scrollDirector.setCursor('', false);
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleClick(idx);
              }}
            />

            {/* Halo glow sprite (§C4: capped <= 2x radius) */}
            <mesh
              ref={(el) => {
                haloMeshRefs.current[idx] = el;
              }}
              geometry={haloGeometry}
              material={haloMaterial}
            />

            {/* Billboarded DOM tooltip (§E7: family name + service count) */}
            {hoveredIdx === idx && (
              <SafeHtml
                center
                distanceFactor={6}
                position={[
                  satelliteWorldPositions[idx].x,
                  satelliteWorldPositions[idx].y + 0.2,
                  satelliteWorldPositions[idx].z,
                ]}
                pointerEvents="none"
              >
                <div
                  className="px-3 py-1.5 rounded-full text-[12px] font-sans font-medium tracking-wide shadow-xl border animate-in fade-in zoom-in-95 duration-200 whitespace-nowrap"
                  style={{
                    backgroundColor: 'rgba(5, 11, 23, 0.92)',
                    borderColor: fam.color,
                    color: '#F4F7FA',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <span className="font-semibold text-white">{fam.name}</span>
                  <span className="text-slate-300 ml-1.5">· {fam.services.length} services</span>
                </div>
              </SafeHtml>
            )}
          </React.Fragment>
        );
      })}
    </group>
  );
}

// Focusable DOM Proxies positioned from satelliteScreenPos (§E7)
export function SatelliteDomProxies({ onSelect }: { onSelect?: (familyId: string) => void } = {}) {
  const proxyRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let animId: number;
    const updatePositions = () => {
      const imprint = (window as unknown as {
        __imprint?: { satelliteScreenPos?: (i: number) => { x: number; y: number } };
      }).__imprint;

      if (imprint?.satelliteScreenPos) {
        CAPABILITY_FAMILIES.forEach((_, idx) => {
          const btn = proxyRefs.current[idx];
          if (!btn) return;
          const pos = imprint.satelliteScreenPos!(idx);
          btn.style.transform = `translate3d(${pos.x - 24}px, ${pos.y - 24}px, 0)`;
        });
      }
      animId = requestAnimationFrame(updatePositions);
    };

    animId = requestAnimationFrame(updatePositions);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleClick = (idx: number) => {
    if (onSelect) {
      onSelect(CAPABILITY_FAMILIES[idx].id);
      return;
    }
    const target = 0.28 + (idx + 0.5) * ((0.58 - 0.28) / 4);
    scrollDirector.scrollToPosition(target);
  };

  const handleFocus = (idx: number) => {
    window.dispatchEvent(new CustomEvent('inkit-satellite-highlight', { detail: { index: idx } }));
  };

  const handleBlur = () => {
    window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
  };

  return (
    <div className="satellite-dom-proxies fixed inset-0 pointer-events-none z-20" role="group" aria-label="3D Capability Satellites">
      {CAPABILITY_FAMILIES.map((fam, idx) => (
        <button
          key={fam.id}
          ref={(el) => {
            proxyRefs.current[idx] = el;
          }}
          onClick={() => handleClick(idx)}
          onFocus={() => handleFocus(idx)}
          onBlur={handleBlur}
          data-satellite-proxy="true"
          className="satellite-proxy-btn pointer-events-auto fixed top-0 left-0 w-12 h-12 rounded-full bg-transparent hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-[#22A9A2] focus-visible:bg-[#22A9A2]/20 transition-all cursor-pointer will-change-transform z-20"
          aria-label={`Satellite ${idx + 1}: ${fam.name} (${fam.services.length} services)`}
        >
          <span className="sr-only">{fam.name}</span>
        </button>
      ))}
    </div>
  );
}
