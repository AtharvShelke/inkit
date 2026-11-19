/**
 * Hero Section Tuning Configuration — Iteration 3 (Fingerprint Orbit v4.3)
 * Single source of truth for visual, 3D, motion, and interaction constants.
 * Fully controls Layout Zones, Content Protection, Physically Believable Materials,
 * Lighting Rig, Ribbon Light Paths, Saturated Satellites, and Screen-Space Masks.
 */

export const HERO_CONFIG = {
  // 1. Layout Zones & Screen-Space Content Protection
  layoutZones: {
    sceneZoneMaxX: 0.56,          // Left 0-56% of viewport (3D Scene Safe Zone)
    contentZoneMinX: 0.44,        // Right 44-100% of viewport (Editorial Content Safe Zone)
    maskFadeStart: 0.52,          // Horizontal screen-space fade starts at 52% X
    maskFadeEnd: 0.62,            // Horizontal screen-space fade reaches resting opacity at 62% X
    contentZoneOpacity: 0.08,     // 8% resting opacity for 3D elements behind text
    scrimOpacity: 0.25,           // 25% ultra-soft radial scrim opacity behind headline
  },

  // 2. Color System: Deep Ink-Navy Space Base + Luminous Emerald/Mint Core + Saturated Satellites
  colors: {
    // Cinematic Palette (Apple/Awwwards Spatial Depth Benchmark)
    cinematic: {
      midnightNavy: '#050B17',
      deepBlue: '#091426',
      darkTeal: '#063C43',
      atmosphericCyan: '#28C6C0',
      softTeal: '#42D9CC',
      restrainedIndigo: '#28204B',
      neutralHighlight: '#DCE8F0',
    },

    // Deep Ink-Navy Void (#030712 to #050B1A)
    spaceVoid: '#050B17',
    spaceDeep: '#091426',
    spaceMid: '#063C43',
    spaceVignette: '#030710',
    spaceBlack: '#050B17',
    spaceBase: '#050B17',

    // Multi-Layer Volumetric Atmosphere
    nebulaTeal: 'rgba(6, 60, 67, 0.26)',
    nebulaViolet: 'rgba(40, 32, 75, 0.16)',
    nebulaIndigo: 'rgba(40, 32, 75, 0.14)',
    nebulaAmber: 'rgba(255, 181, 71, 0.04)',

    // Planet Luminous Emerald Palette (True Emerald, NOT Pale Olive/Sage)
    planet: {
      baseEmerald: '#0FB5A0',      // Luminous saturated emerald base color
      litStart: '#0FB5A0',         // Saturated emerald
      litEnd: '#6EFFF0',           // Radiant mint highlight
      fresnelRim: '#B8FFF0',        // Bright mint-white fresnel edge
      darkSide: '#01120F',          // Near-black teal shadow side
      grooveAO: '#010E0C',          // Deep ambient occlusion in grooves
      counterLightAmber: '#FFB547', // Warm complementary kicker (echoes SAP Gold)
      haloStart: 'rgba(110, 255, 240, 0.38)',
      haloMid: 'rgba(15, 181, 160, 0.20)',
      haloEnd: 'rgba(3, 7, 18, 0)',
    },

    // 4 Saturated & Refined Satellite Hue Families
    satellites: {
      sap: {
        id: 'sap',
        name: 'SAP S/4HANA',
        shortName: 'Clean Core ERP',
        base: '#2F7BFF',           // Electric Blue
        emissive: '#1A5BD8',
        glow: '#68A2FF',
        sheen: '#C5DBFF',
        lightSpill: '#2F7BFF',
        ringColor: '#2F7BFF',
      },
      cloud: {
        id: 'cloud',
        name: 'SAP BTP Cloud',
        shortName: 'Cloud Extensibility',
        base: '#5ED8FF',           // Cyan-Ice
        emissive: '#25B4E6',
        glow: '#9EE9FF',
        sheen: '#E0F8FF',
        lightSpill: '#5ED8FF',
        ringColor: '#5ED8FF',
      },
      analytics: {
        id: 'analytics',
        name: 'Analytics Cloud',
        shortName: 'Predictive Intelligence',
        base: '#9B6BFF',           // Violet-Magenta (Never Gray!)
        emissive: '#763EF2',
        glow: '#C4A6FF',
        sheen: '#EBE2FF',
        lightSpill: '#9B6BFF',
        ringColor: '#9B6BFF',
      },
      core: {
        id: 'core',
        name: 'Clean Core & Joule AI',
        shortName: 'Process Architecture',
        base: '#FFB547',           // Warm Amber-Bronze
        emissive: '#E08C16',
        glow: '#FFD28A',
        sheen: '#FFF0D4',
        lightSpill: '#FFB547',
        ringColor: '#FFB547',
      },
    },

    // Typography & UI Tokens
    textOffWhite: '#F4F7F6',
    textMuted: '#94A3B8',           // ~65% luminance for subline
    textHairline: 'rgba(255, 255, 255, 0.10)',
    textHairlineHover: 'rgba(255, 255, 255, 0.22)',
    emeraldAccent: '#22A9A2',       // Vibrant text & CTA accent ("deserve better.")
    scrimColor: 'rgba(3, 7, 18, 0.42)', // Soft dark scrim for WCAG AA protection
  },

  // 3. Planet Geometry & High-End Ceramic-Glass MeshPhysicalMaterial
  planet: {
    scaleMultiplier: 1.18,          // Scaled down ~17% from 1.42 for breathing room
    meshWidth: 4.8,
    domeArch: 0.72,
    crestHeight: 0.36,              // Enhanced relief
    subdivision: {
      curveSegments: 24,            // Smooth continuous curves with 60% faster geometry computation
      bevelSegments: 3,             // Rounded bevels without CPU latency
      bevelSize: 0.12,
      bevelThickness: 0.14,
    },
    material: {
      baseColor: '#0A8F7D',         // Luminous deep emerald
      metalness: 0.40,              // 0.35 - 0.50 range
      roughness: 0.30,              // 0.28 - 0.38 range
      clearcoat: 1.0,               // Thick ceramic-glass clearcoat
      clearcoatRoughness: 0.12,
      iridescence: 0.25,            // Subtle iridescence with teal-to-cyan shift
      iridescenceIOR: 1.3,
      reflectivity: 0.90,
      sheen: 0.75,                  // Subtle mint sheen
      sheenColor: '#B8FFF0',
      specularIntensity: 1.35,
      specularColor: '#E6FFF9',
      emissiveIntensityIdle: 0.08,  // Deep shadow side falls to near-black
      emissiveIntensityPulse: 0.25, // Faint teal pulse (0 -> 0.25 -> 0) every ~6s
    },
    // Cinematic 4-Point Studio Lighting Rig
    lighting: {
      keyLight: {
        position: [-8.5, 6.0, 7.5] as [number, number, number],
        intensity: 2.2,
        color: '#BFFFF2',           // Cool key light from upper-left
      },
      fillLight: {
        position: [-4.0, -5.5, 3.5] as [number, number, number],
        intensity: 0.6,
        color: '#0B6B66',           // Deep teal fill from below-left
      },
      rimLight: {
        position: [-9.0, 2.5, -4.5] as [number, number, number],
        intensity: 3.0,
        color: '#B8FFF0',           // Strong mint-white rim/back light
      },
      counterLightAmber: {
        position: [6.5, -3.2, -2.5] as [number, number, number],
        intensity: 0.9,
        color: '#FFB547',           // Warm amber kicker grazing lower-right
      },
      ambient: {
        intensity: 0.08,            // Low ambient ensures dark side terminator
        color: '#020B0A',
      },
      envMapIntensity: 0.8,
    },
    halo: {
      radius: 3.6,
      opacity: 0.35,
      color: '#5CF2D0',
    },
    breathing: {
      tiltAmplitudeDeg: 2.8,
      scalePulsePercent: 0.8,
      cyclePeriodSec: 7.5,
    },
    parallax: {
      tiltFactorX: 0.08,
      tiltFactorY: 0.10,
      damping: 3.5,
      springDampingFactor: 0.08,
    },
  },

  // 4. Orbit Rings: Slender Ribbon Light Paths with Dynamic Comet-Tail Gradient
  orbits: [
    {
      id: 'inner',
      serviceSlug: 'sap-s-4-hana',
      name: 'SAP S/4HANA',
      category: 'Clean Core ERP',
      semiMajorA: 4.8,
      semiMinorB: 2.5,
      inclinationRad: 1.082,        // ~62 deg from view axis
      rotationRad: -0.28,
      speed: 0.062,
      initialPhase: 0.0,            // 0 deg: Fully visible at front
      color: '#2F7BFF',             // Electric Blue
      ribbonWidth: 0.040,           // Slender light path (~1.4px)
    },
    {
      id: 'middle',
      serviceSlug: 'sap-btp-service',
      name: 'SAP BTP Cloud',
      category: 'Cloud Extensibility',
      semiMajorA: 6.8,
      semiMinorB: 3.3,
      inclinationRad: 1.291,        // ~74 deg from view axis
      rotationRad: 0.32,
      speed: 0.046,
      initialPhase: 1.571,          // 90 deg: Spread around planet
      color: '#5ED8FF',             // Cyan-Ice
      ribbonWidth: 0.042,           // Slender light path (~1.5px)
    },
    {
      id: 'outer',
      serviceSlug: 'sap-analytics-cloud',
      name: 'Analytics Cloud',
      category: 'Predictive Intelligence',
      semiMajorA: 8.8,              // Bleeds off-canvas past left/top/bottom edges
      semiMinorB: 4.0,
      inclinationRad: 1.448,        // ~83 deg from view axis
      rotationRad: -0.38,
      speed: 0.034,
      initialPhase: 3.491,          // 200 deg: Back arc dimmed in content zone
      color: '#9B6BFF',             // Violet-Magenta
      ribbonWidth: 0.038,           // Slender light path (~1.3px)
    },
  ],

  // 5. Satellites: Normalized Dimensions & Physical Glow
  satellites: {
    baseRadius: 0.28,               // Normalized equal size for all 4
    maxPerspectiveVariation: 0.25,  // Variation clamped to <= 25%
    emissiveCoreIntensity: 0.60,
    pointLightSpill: {
      distance: 3.0,
      intensity: 1.2,
      decay: 2.0,
    },
    initialPhases: {
      sap: 5.35,                    // ~306 deg (front-right inside SCENE_ZONE at 41% X, fully visible & clear of text)
      cloud: 3.65,                  // ~209 deg (front-left at ~12% X, visible framing outer left)
      analytics: 4.60,              // ~263 deg (front-bottom at ~23% X, visible)
      core: 1.45,                   // ~83 deg (back arc behind planet, dimmed)
    },
  },

  // 6. Motion Timings & Global Easing Curves
  motion: {
    easingEntrance: 'cubic-bezier(0.22, 1, 0.36, 1)',
    easingState: 'cubic-bezier(0.65, 0, 0.35, 1)',
    gsapEntrance: 'power3.out',
    gsapSmooth: 'power2.inOut',
    magneticPull: 6,
    durations: {
      deliberate: 0.65,
      scene: 0.85,
      grand: 1.15,
    },

    intro: {
      starfieldWakeStart: 0.0,
      nebulaFadeStart: 0.15,
      planetEmergeStart: 0.40,
      orbitsDrawStart: 0.80,
      headlineRevealStart: 1.15,
      sublineCtasStart: 1.65,
      statsCountStart: 2.10,
      totalDuration: 2.60,
    },

    cycles: {
      ridgePulseSec: 6.0,           // 6s emissive wave along ridges
      nebulaBreathingSec: 10.0,
      starfieldDriftSpeed: 0.0020,
      foregroundDustDriftSpeed: 0.0035,
      satelliteHoverEaseDuration: 0.35,
    },

    scrollHandoff: {
      scaleDownTo: 0.84,
      driftY: -70,
      dimOpacityTo: 0.20,
      scrubFactor: 0.8,
    },
  },

  // 7. Starfield & Circular Bokeh Particles (Multi-Tier Spatial Particles)
  starfield: {
    layerCounts: [70, 50, 40],
    layerSpeedMult: [1.3, 0.7, 0.3],
    particleSizes: [0.032, 0.022, 0.014],
    particleColors: ['#5CF2D0', '#C5DBFF', '#94A3B8'],
    foregroundDustCount: 22,        // 22 foreground bokeh motes near camera
    foregroundDustSize: 0.32,
    foregroundDustColor: '#B8FFF0',
    deepStarCount: 480,             // 480 deep cosmic field stars across full width
    atmosphericMoteCount: 180,      // 180 midground floating atmospheric motes
  },

  // 8. Celestial Galactic Horizon & Night Space Depth Layer
  galacticHorizon: {
    enabled: true,
    rayOpacity: 0.85,
    dustOpacity: 0.65,
    tiltDeg: 0,
    yPercent: 50,
    zDepth: -9.0,
    discWidth: 38,
    discHeight: 4.8,
    stardustCount: 95,
  },

  // 9. Camera & Scene Composition (Planet center at ~32% of viewport width)
  composition: {
    cameraFov: 44,
    cameraDistance: 16.5,
    cameraDistanceNearIntro: 13.5,
    lowAnglePitchRad: -0.030,
    maxOrbitYawDeg: 5.5,
    maxOrbitPitchDeg: 4.0,
    desktopCenterOffsetPercent: 28, // ~26-28% from left (moved left for optimal breathing room)
    desktopGroupX: -5.6,            // Positioned towards left at 28% of viewport width, 50% height
    desktopGroupY: 0.10,
    tabletGroupX: 0.0,
    tabletGroupY: 2.2,
    mobileGroupX: 0.0,
    mobileGroupY: 3.0,
  },

  // 10. Cinematic Atmospheric & Volumetric Lighting Architecture
  atmospheric: {
    fogDensity: 0.024,
    fogColor: '#050B17',
    volumetricNebula: {
      enabled: true,
      deepZ: -13.5,
      midZ: -8.5,
      deepIntensity: 0.55,
      midIntensity: 0.40,
      colorDeepTeal: '#063C43',
      colorCyan: '#28C6C0',
      colorIndigo: '#28204B',
      colorAmber: '#FFB547',
    },
    volumetricHorizon: {
      coreColor: '#42D9CC',
      midColor: '#28C6C0',
      edgeColor: '#063C43',
      sheetWidth: 52.0,
      sheetDepth: 26.0,
      sheetHeight: 3.4,
      intensity: 0.85,
    },
    lightShafts: {
      count: 7,
      intensity: 0.22,
      colorCore: '#42D9CC',
      colorEdge: '#063C43',
      rotationZ: -0.38,
    },
    structures: {
      zDepth: -14.5,
      colorTeal: '#063C43',
      colorIndigo: '#28204B',
      opacity: 0.075,
    },
    lighting: {
      indigoRim: {
        position: [6.5, 6.0, -5.5] as [number, number, number],
        intensity: 0.90,
        color: '#28204B',
      },
      localPointLight: {
        position: [-4.6, 0.0, 1.4] as [number, number, number],
        intensity: 1.4,
        distance: 7.5,
        color: '#42D9CC',
      },
    },
  },

  // 11. Responsive Thresholds & Layout Dimensions
  layout: {
    maxContentWidthPx: 1280,
    columns: 12,
    breakpointDesktop: 1280,
    breakpointTablet: 1024,
    breakpointMobile: 768,
  },
} as const;

export type HeroConfig = typeof HERO_CONFIG;
