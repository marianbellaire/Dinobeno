import {
  GROUND_Y,
  HUNTER_APPROACH_SPEED,
  HUNTER_BOOST_RECOVERY_SPEED,
  HUNTER_HEIGHT,
  HUNTER_HIT_STEP,
  HUNTER_RECOVERY_SPEED,
  HUNTER_RETREAT_SPEED,
  HUNTER_WIDTH,
  INITIAL_HUNTER_GAP,
  JAW_FULL_OPEN_GAP,
  JAW_OPEN_START_GAP,
  MAX_HUNTER_SCALE,
  METEOR_GROWTH,
  MIN_HUNTER_GAP,
} from "./constants";
import type { DinoConfig } from "./types";

export interface HunterState {
  /** Abstand zum Spieler in logischen px. */
  gap: number;
  /** Abstand, auf den `gap` zugleitet: sinkt bei Fehlern, erholt sich mit der Zeit. */
  targetGap: number;
  /** Größenfaktor – wächst mit jedem verschlungenen Meteoriten, pro Level zurückgesetzt. */
  scale: number;
  /** true nach einem Biss bzw. während der Level-Feier: fällt bis zum Startabstand zurück. */
  retreating: boolean;
  /** Maul-Öffnung 0 (zu) … 1 (weit aufgerissen), geglättet über die Zeit. */
  jawOpen: number;
  /** > 0 direkt nach einem Biss/Schluck: Maul schnappt zu. */
  snapTimer: number;
  /** 1 direkt nach einem verschlungenen Meteoriten, klingt ab (Glühen im Bauch). */
  bellyGlow: number;
}

export function createHunterState(): HunterState {
  return {
    gap: INITIAL_HUNTER_GAP,
    targetGap: INITIAL_HUNTER_GAP,
    scale: 1,
    retreating: false,
    jawOpen: 0,
    snapTimer: 0,
    bellyGlow: 0,
  };
}

/**
 * Abstand, korrigiert um die Größe: Der Jäger wächst nach vorn (Füße bleiben, wo sie
 * sind), sein Maul ist bei gleichem `gap` also näher am Spieler.
 */
export function getEffectiveGap(state: HunterState): number {
  return state.gap - HUNTER_WIDTH * (state.scale - 1);
}

/** Position des Mauls in Weltkoordinaten (Ziel für Meteoriten, siehe meteors.ts). */
export function getHunterMouth(hunterX: number, state: HunterState): { x: number; y: number } {
  return {
    x: hunterX + HUNTER_WIDTH * 0.95 * state.scale,
    y: GROUND_Y - HUNTER_HEIGHT * 0.88 * state.scale,
  };
}

export interface HunterUpdateOptions {
  /** ⚡-Boost aktiv: Der Jäger fällt deutlich schneller zurück. */
  boosting: boolean;
  /** Ein Meteorit ist kurz vor dem Maul – Maul schon mal aufreißen. */
  mealIncoming: boolean;
}

/**
 * Der Jäger hält Abstand und kommt nur durch Fehler näher (siehe `closeIn`). `gap`
 * gleitet dabei weich auf `targetGap` zu. Läuft der Spieler fehlerfrei weiter, wächst
 * `targetGap` langsam wieder bis zum Ruheabstand – bei flinkeren Dinos etwas schneller.
 */
export function updateHunter(
  state: HunterState,
  playerDino: DinoConfig,
  hunterDino: DinoConfig,
  dt: number,
  options: HunterUpdateOptions,
): HunterState {
  let { gap, retreating } = state;

  const recoverySpeed = options.boosting
    ? HUNTER_BOOST_RECOVERY_SPEED
    : HUNTER_RECOVERY_SPEED * (playerDino.speed / hunterDino.speed);
  const targetGap = Math.min(INITIAL_HUNTER_GAP, state.targetGap + recoverySpeed * dt);

  if (retreating) {
    gap = Math.min(INITIAL_HUNTER_GAP, gap + HUNTER_RETREAT_SPEED * dt);
    if (gap >= INITIAL_HUNTER_GAP) retreating = false;
  } else {
    const step = HUNTER_APPROACH_SPEED * dt;
    gap += Math.min(step, Math.max(-step, targetGap - gap));
  }

  const snapTimer = Math.max(0, state.snapTimer - dt);
  const effectiveGap = gap - HUNTER_WIDTH * (state.scale - 1);
  const nearPlayer = (JAW_OPEN_START_GAP - effectiveGap) / (JAW_OPEN_START_GAP - JAW_FULL_OPEN_GAP);
  const jawTarget =
    snapTimer > 0 || retreating ? 0 : Math.max(Math.min(Math.max(nearPlayer, 0), 1), options.mealIncoming ? 1 : 0);
  // Langsam und bedrohlich aufreißen, blitzschnell zuschnappen.
  const jawOpen =
    jawTarget > state.jawOpen
      ? Math.min(jawTarget, state.jawOpen + 4 * dt)
      : Math.max(jawTarget, state.jawOpen - 20 * dt);

  return {
    ...state,
    gap,
    targetGap,
    retreating,
    jawOpen,
    snapTimer,
    bellyGlow: Math.max(0, state.bellyGlow - dt * 1.5),
  };
}

export function hasHunterCaughtUp(state: HunterState): boolean {
  return !state.retreating && getEffectiveGap(state) <= MIN_HUNTER_GAP;
}

/** Spieler hat ein Hindernis getroffen: Der Jäger rückt ein Stück näher. */
export function closeIn(state: HunterState): HunterState {
  return { ...state, targetGap: state.targetGap - HUNTER_HIT_STEP };
}

/** Nach einem Biss: Maul schnappt zu, dann fällt der Jäger zurück (Größe bleibt). */
export function biteAndRetreat(state: HunterState): HunterState {
  return { ...state, targetGap: INITIAL_HUNTER_GAP, retreating: true, snapTimer: 0.3 };
}

/** Level geschafft: Jäger fällt zurück, ohne zu beißen. */
export function retreat(state: HunterState): HunterState {
  return { ...state, targetGap: INITIAL_HUNTER_GAP, retreating: true };
}

/** Meteorit verschlungen: zuschnappen, wachsen (gedeckelt), Bauch glüht. */
export function eatMeteor(state: HunterState): HunterState {
  return {
    ...state,
    scale: Math.min(MAX_HUNTER_SCALE, state.scale + METEOR_GROWTH),
    snapTimer: 0.2,
    bellyGlow: 1,
  };
}
