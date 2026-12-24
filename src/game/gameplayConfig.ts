export type EnemyKind = 'scout' | 'raider' | 'brute' | 'boss' | 'flyer';
export type TowerKind = 'cannon' | 'rapid' | 'cryo' | 'homing';
export type WeaponKind = 'pulse' | 'rail' | 'scatter';

export interface Point {
  x: number;
  y: number;
}

export interface EnemySpec {
  hp: number;
  speed: number;
  bounty: number;
  radius: number;
  color: number;
}

export interface TowerSpec {
  name: string;
  shortLabel: string;
  cost: number;
  color: number;
  projectileColor: number;
  damage: number;
  fireInterval: number;
  range: number;
  upgradeDescription: string;
}

export interface WeaponSpec {
  damage: number;
  speed: number;
  cooldown: number;
  color: number;
  lifetime?: number;
  pierce?: number;
  pelletCount?: number;
  spreadAngle?: number;
}

export const GAMEPLAY_CONFIG = {
  scene: {
    width: 960,
    height: 640,
    deltaLimitSeconds: 0.05,
  },
  player: {
    maxHealth: 100,
    start: { x: 820, y: 400 },
    standOffset: { x: -78, y: -54 },
    speed: 230,
    walk: { stride: 26, lift: 2 },
    bounds: { left: 20, right: 22, top: 94, bottom: 36 },
    radius: 15,
    barrelOffset: 15,
    barrelLength: 22,
    barrelThickness: 6,
    targetRange: 310,
    touchMoveThreshold: 14,
    collisionRange: 28,
    damage: 12,
    bossDamage: 22,
    damageCooldown: 0.75,
    invulnerabilityDuration: 0.25,
  },
  base: {
    x: 914,
    y: 470,
    maxHealth: 100,
    breachDamage: 10,
    bruteBreachDamage: 18,
    bossBreachDamage: 30,
  },
  economy: {
    startingCoins: 50,
    bossKillBonus: 40,
    upgradeBaseCostMultiplier: 0.65,
    upgradeCostPerLevel: 20,
    sellRefundRatio: 0.7,
  },
  shop: {
    panelHeight: 58,
    heroSkin: { id: 'cape', price: 45, name: 'Плащ героя', texture: 'hero-cape' },
    charm: { id: 'damage', price: 30, name: 'Боевой амулет', damageMultiplier: 1.5 },
  },
  pulse: {
    radius: 128,
    cooldown: 8,
    damage: 42,
    effectDurationMs: 220,
  },
  phaseTwo: {
    startsAfterWave: 2,
    announcementSeconds: 3,
    enemySpeedMultiplier: 1.3,
    spawnIntervalMultiplier: 0.75,
  },
  wave: {
    initialEnemyCount: 7,
    enemiesPerWave: 3,
    maxEnemies: 28,
    bossEvery: 10,
    bruteStartWave: 4,
    bruteEvery: 5,
    raiderStartWave: 2,
    raiderEvery: 3,
    flyingStartWave: 3,
    flyingEvery: 4,
    flyingSpawnX: 0,
    flyingSpawnPadding: 28,
    flyingArrivalRadius: 36,
    initialSpawnDelay: 0.3,
    baseSpawnInterval: 0.82,
    spawnIntervalReductionPerWave: 0.04,
    minimumSpawnInterval: 0.28,
    interWaveDelay: 3,
    healthScalePerWave: 0.18,
    speedScalePerWave: 0.04,
    bossBaseHealth: 460,
    bossHealthPerWave: 28,
  },
  enemy: {
    scout: { hp: 42, speed: 58, bounty: 4, radius: 11, color: 0xe5c36d },
    raider: { hp: 30, speed: 102, bounty: 5, radius: 10, color: 0xe89562 },
    brute: { hp: 120, speed: 36, bounty: 9, radius: 16, color: 0xc97067 },
    boss: { hp: 520, speed: 30, bounty: 28, radius: 23, color: 0xc17193 },
    flyer: { hp: 56, speed: 80, bounty: 6, radius: 11, color: 0x7eb6d8 },
    collisionRadius: 12,
    bossExtraCollisionRadius: 20,
    regularExtraCollisionRadius: 10,
    stepDistance: 12,
    flyerFlapDistance: 16,
    walkFrames: 4,
    crowdHalfWidth: 30,
    hillRadius: 16,
    bossHillRadius: 24,
  } satisfies Record<EnemyKind, EnemySpec> & {
    collisionRadius: number;
    bossExtraCollisionRadius: number;
    regularExtraCollisionRadius: number;
    stepDistance: number;
    flyerFlapDistance: number;
    walkFrames: number;
    crowdHalfWidth: number;
    hillRadius: number;
    bossHillRadius: number;
  },
  projectile: {
    playerRadius: 5,
    towerRadius: 4,
    defaultLifetime: 1.3,
    defaultPierce: 0,
    defaultSplashRadius: 0,
    defaultSlowFactor: 1,
    defaultSlowDuration: 0,
    splashDamageMultiplier: 0.55,
  },
  weapon: {
    pulse: {
      damage: 25, speed: 500, cooldown: 0.34, color: 0xffd078,
    },
    rail: {
      damage: 62, speed: 920, cooldown: 0.78, color: 0x9ce8ff, pierce: 2, lifetime: 1.05,
    },
    scatter: {
      damage: 11, speed: 465, cooldown: 0.72, color: 0xffa778,
      pelletCount: 5, spreadAngle: 0.12, lifetime: 0.55,
    },
  } satisfies Record<WeaponKind, WeaponSpec>,
  tower: {
    cannon: {
      name: 'Пушка', shortLabel: 'ПУШКА', cost: 35, color: 0xc77b54, projectileColor: 0xffbd75,
      damage: 31, fireInterval: 1.08, range: 158, upgradeDescription: 'урон +12, радиус взрыва +12',
    },
    rapid: {
      name: 'Скорострел', shortLabel: 'РАПИД', cost: 50, color: 0x4ea88d, projectileColor: 0x8ef5c8,
      damage: 13, fireInterval: 0.34, range: 138, upgradeDescription: 'скорострельность +18%, дальность +10',
    },
    cryo: {
      name: 'Крио-башня', shortLabel: 'КРИО', cost: 60, color: 0x598fc2, projectileColor: 0x8bdcff,
      damage: 10, fireInterval: 0.88, range: 162, upgradeDescription: 'замедление сильнее и дольше',
    },
    homing: {
      name: 'Самонаводка', shortLabel: 'НАВОДКА', cost: 65, color: 0xc4a24a, projectileColor: 0xf3e27a,
      damage: 16, fireInterval: 0.74, range: 180, upgradeDescription: 'урон +4, быстрее доворот',
    },
    rapidProjectileSpeed: 560,
    projectileSpeed: 390,
    initialCooldown: 0.2,
    baseRadius: 18,
    baseRadiusPerLevel: 1,
    coreRadius: 7,
    coreRadiusPerLevel: 1,
    maximumLevelDarken: 18,
    rapidRangePerLevel: 12,
    otherRangePerLevel: 20,
    rapidDamagePerLevel: 5,
    otherDamagePerLevel: 4,
    cannonDamagePerLevel: 12,
    rapidFireIntervalMultiplier: 0.82,
    minimumRapidFireInterval: 0.2,
    otherFireIntervalReductionPerLevel: 0.1,
    minimumOtherFireInterval: 0.48,
    cannonSplashBaseRadius: 34,
    cannonSplashRadiusPerLevel: 9,
    cryoBaseSlowFactor: 0.64,
    cryoSlowFactorPerLevel: 0.12,
    cryoMinimumSlowFactor: 0.34,
    cryoBaseSlowDuration: 1.3,
    cryoSlowDurationPerLevel: 0.45,
    homingTurnRate: 2.8,
    homingTurnRatePerLevel: 0.55,
    homingProjectileLifetime: 2.2,
    muzzleFlashMs: 80,
    upgradeMaximumLevel: 3,
  } satisfies Record<TowerKind, TowerSpec> & Record<string, number | string | TowerSpec>,
  routeGen: {
    turnCount: 4,
    hudPadding: 56,
    corridorHalfWidth: 34,
    slotRadius: 22,
    slotCount: 8,
    slotOffset: 64,
    slotMargin: 36,
    baseInset: 46,
    baseLabelOffset: 42,
    startX: -16,
    endPastBase: 36,
    minLeg: 96,
  },
  hud: {
    topHeight: 56,
    bottomReserve: 20,
    livesBar: { x: 370, y: 35, width: 166, height: 8 },
    slotMenu: { width: 168, rowHeight: 36, pad: 8 },
    towerCard: { width: 176, height: 96 },
    waveButton: { x: 812, y: 582, width: 210, height: 48 },
  },
  ui: {
    unselectedButtonAlpha: 0.82,
  },
  tutorial: {
    bobPixels: 8,
    bobSeconds: 0.7,
    clickEverySeconds: 1,
    squashX: 1.15,
    squashY: 0.72,
    flashMs: 160,
    handLift: 36,
  },
} as const;
