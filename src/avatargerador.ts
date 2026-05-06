import { proxy, subscribe } from 'valtio';
import config from './renderer-config.json';
import { changeEffect } from './helpers.js';

type Proxy = {
  display: (() => HTMLDivElement | null) | null;
  figure: string | null;
  effect: number | null;
  direction: number | null;
  dance: number | null;
  text: string;
  compiled: any[];
};
export const state = proxy<Proxy>({
  text: (localStorage.getItem("code-text-0") ?? ""),
  display: null,
  figure:
    'hd-9835-27.lg-270-1408.cp-10046-4006-1408.ch-210-4007', // from habblet
  effect: 0,
  direction: 2,
  dance: 0,
  compiled: [],
});
subscribe(state, () => {
  localStorage.setItem("code-text-0", state.text);
  avatarNeedsRebuild = true;
});

let NitroRenderer = null;
export let avatarManager: any = null;
let currentAvatarImage = null;

let animationFrame = null;
let lastFrameTime = 0;

let canvasEl = null;
let ctx = null;

let avatarNeedsRebuild = true;

// =========================
// EFFECT MANAGER REAL (fix)
// =========================
export function getEffectManager() {
  return avatarManager?._effectAssetDownloadManager || null;
}

// =========================
// BUILD AVATAR
// =========================
function buildAvatar() {
  const figure = state.figure;
  const fx = state.effect ?? 0;
  const dir = state.direction ?? 4;
  const dance = state.dance ?? 0;

  const listener = {
    resetFigure: () => (avatarNeedsRebuild = true),
    resetEffect: () => (avatarNeedsRebuild = true),
    dispose: () => {},
    disposed: false,
  };

  currentAvatarImage?.dispose();

  currentAvatarImage = avatarManager.createAvatarImage(
    figure,
    NitroRenderer.k?.LARGE || 2,
    null,
    listener,
    listener,
  );

  currentAvatarImage.setDirection(NitroRenderer.B?.FULL || 'full', dir);

  currentAvatarImage.initActionAppends();

  if (fx > 0) currentAvatarImage.appendAction('fx', fx);
  if (dance > 0) currentAvatarImage.appendAction('dance', dance);

  currentAvatarImage.endActionAppends();

  avatarNeedsRebuild = false;
}

// =========================
// LOOP
// =========================
function startAnimationLoop() {
  function loop(time) {
    animationFrame = requestAnimationFrame(loop);

    if (time - lastFrameTime < 1000 / 15) return;
    lastFrameTime = time;

    const fx = state.effect;
    const fxManager = getEffectManager();

    // =========================
    // PRELOAD FX CORRETO
    // =========================
    if (fx > 0 && fxManager) {
      if (!fxManager.isAvatarEffectReady?.(fx)) {
        fxManager.downloadAvatarEffect?.(fx);
        return;
      }
    }

    // =========================
    // REBUILD
    // =========================
    if (!currentAvatarImage || avatarNeedsRebuild) {
      buildAvatar();
    }

    if (!currentAvatarImage || !ctx) return;

    currentAvatarImage.updateAnimationByFrames(1);
    currentAvatarImage.advanceTime?.(40);

    try {
      const texture = currentAvatarImage.getImage(
        NitroRenderer.B?.FULL || 'full',
        false,
        1,
        true,
      );

      if (texture) {
        const tempCanvas = NitroRenderer.i.generateCanvas(texture);

        if (tempCanvas) {
          ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
          ctx.drawImage(
            tempCanvas,
            (canvasEl.width - tempCanvas.width) / 2,
            (canvasEl.height - tempCanvas.height) / 2,
          );
        }
      }
    } catch (e) {
      console.warn('Erro no frame:', e);
    }
  }

  animationFrame = requestAnimationFrame(loop);
}

// =========================
// INIT
// =========================
export async function init() {
  try {
    const module = await import('./nitro-renderer-493a6bde.js');
    NitroRenderer = module;
    window.NitroRenderer = module;

    console.log('Carregando Nitro...');

    config['avatar.actions.url'] = '/assets/AvatarActions.json';
    config['avatar.figuredata.url'] = '/assets/FigureData.json';
    config['avatar.figuremap.url'] = '/assets/FigureMap.json';
    config['avatar.effectmap.url'] = '/assets/EffectMap.json';
    config['asset.url'] = '/assets';

    NitroRenderer.a.parseConfiguration(config);

    NitroRenderer.N.bootstrap();

    await waitForAvatarManager();

    avatarManager = NitroRenderer.N.instance.avatar;
    avatarManager.init?.();

    setupCanvas();

    console.log('Sistema Ativo');

    avatarNeedsRebuild = true;

    startAnimationLoop();

    const interval = setInterval(() => {
      if (!avatarManager) return;
      const effectAssetDownloadManager = getEffectManager();
      if (!effectAssetDownloadManager?._effectMap) return;
      if (!avatarManager.structure) return;

      changeEffect(state.text);
      clearInterval(interval);
    }, 100);
  } catch (err) {
    console.error(err);
  }
}

// =========================
// WAIT AVATAR
// =========================
function waitForAvatarManager() {
  return new Promise((resolve) => {
    const check = () => {
      const inst = NitroRenderer?.N?.instance;
      if (inst?.avatar) return resolve();
      setTimeout(check, 100);
    };
    check();
  });
}

// =========================
// CANVAS
// =========================
function setupCanvas() {
  canvasEl = document.createElement('canvas');
  canvasEl.width = 320;
  canvasEl.height = 450;
  ctx = canvasEl.getContext('2d');

  const el = state.display?.();
  if (el) {
    el.innerHTML = '';
    el.appendChild(canvasEl);
  }
}
