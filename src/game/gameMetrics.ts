export type GameMetricName =
  | 'session_started'
  | 'retry_started'
  | 'wave_started'
  | 'wave_completed'
  | 'phase_entered'
  | 'tower_built'
  | 'tower_upgraded'
  | 'game_ended';

export interface GameMetricContext {
  attemptId: string;
  phase: 1 | 2;
  wave: number;
}

export interface GameMetric {
  name: GameMetricName;
  timestamp: number;
  attemptId: string;
  phase: 1 | 2;
  wave: number;
  properties: Record<string, string | number | boolean>;
}

const storageKey = 'last-line-game-metrics-v1';
const maximumEvents = 5000;
const metrikaCounterId = import.meta.env.VITE_YANDEX_METRIKA_ID;

interface YandexMetrica {
  (...args: unknown[]): void;
  a?: unknown[][];
  l?: number;
}

declare global {
  interface Window {
    ym?: YandexMetrica;
  }
}

export function initYandexMetrika(): void {
  if (!metrikaCounterId) return;
  if (!/^\d+$/.test(metrikaCounterId)) {
    console.error('VITE_YANDEX_METRIKA_ID must be a numeric Yandex Metrica counter ID.');
    return;
  }

  const counterId = Number(metrikaCounterId);
  if (!window.ym) {
    const ym = ((...args: unknown[]) => {
      ym.a = ym.a ?? [];
      ym.a.push(args);
    }) as YandexMetrica;
    ym.l = Date.now();
    window.ym = ym;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://mc.yandex.ru/metrika/tag.js';
    script.onerror = () => console.error('Failed to load the Yandex Metrica script.');
    document.head.appendChild(script);
  }

  window.ym(counterId, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: false,
  });
}

export function createAttemptId(): string {
  if ('randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function recordGameMetric(
  name: GameMetricName,
  context: GameMetricContext,
  properties: Record<string, string | number | boolean> = {},
): void {
  const event: GameMetric = {
    name,
    timestamp: Date.now(),
    attemptId: context.attemptId,
    phase: context.phase,
    wave: context.wave,
    properties,
  };

  try {
    const events = readGameMetrics();
    events.push(event);
    window.localStorage.setItem(storageKey, JSON.stringify(events.slice(-maximumEvents)));
  } catch {
    // Metrics must never interrupt gameplay when local storage is unavailable.
  }

  if (metrikaCounterId && /^\d+$/.test(metrikaCounterId) && window.ym) {
    window.ym(Number(metrikaCounterId), 'reachGoal', name, {
      attempt_id: event.attemptId,
      phase: event.phase,
      wave: event.wave,
      ...event.properties,
    });
  }
}

export function readGameMetrics(): GameMetric[] {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed as GameMetric[] : [];
  } catch {
    return [];
  }
}

export function clearGameMetrics(): void {
  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    // Metrics must never interrupt gameplay when local storage is unavailable.
  }
}

export function gameMetricsSummary(): Record<GameMetricName, number> {
  const summary: Record<GameMetricName, number> = {
    session_started: 0,
    retry_started: 0,
    wave_started: 0,
    wave_completed: 0,
    phase_entered: 0,
    tower_built: 0,
    tower_upgraded: 0,
    game_ended: 0,
  };

  readGameMetrics().forEach((event) => {
    summary[event.name] += 1;
  });
  return summary;
}

declare global {
  interface Window {
    lastLineMetrics: {
      events: () => GameMetric[];
      summary: () => Record<GameMetricName, number>;
      clear: () => void;
    };
  }
}

window.lastLineMetrics = {
  events: readGameMetrics,
  summary: gameMetricsSummary,
  clear: clearGameMetrics,
};
