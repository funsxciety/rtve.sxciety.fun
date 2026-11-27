import { a as StateStore, i as presets, r as defaultState, t as AsciiEngine } from './devault/engine.js';

const FRAME_MS = 1000 / 30;
const SUPERSEDED = Symbol('superseded Devault frame');
const CELL_SOLID = 1;

// Reuse Pocket's sampled animal geometry, not its already-rasterized letters.
// The full-size source keeps the original rectangular cell/world proportions.
class PocketAnimalSource {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.context = this.canvas.getContext('2d', { alpha: false });
    this.grid = document.createElement('canvas');
    this.gridContext = this.grid.getContext('2d', { alpha: false });
    if (!this.context || !this.gridContext) throw new Error('2D animal source unavailable.');
    this.pixels = null;
  }

  paint(renderer) {
    const { cols, rows, cw, ch, dpr, cellFlag, cellFill, cellColor } = renderer;
    if (this.grid.width !== cols || this.grid.height !== rows || !this.pixels) {
      this.grid.width = cols;
      this.grid.height = rows;
      this.pixels = this.gridContext.createImageData(cols, rows);
    }
    const data = this.pixels.data;
    const background = renderer.theme === 'light' ? 255 : 0;
    for (let cell = 0, pixel = 0; cell < cellFlag.length; cell++, pixel += 4) {
      if (cellFlag[cell]) {
        const color = cellFlag[cell] === CELL_SOLID ? cellFill[cell] : cellColor[cell];
        data[pixel] = color >>> 16;
        data[pixel + 1] = color >>> 8 & 255;
        data[pixel + 2] = color & 255;
      } else {
        data[pixel] = data[pixel + 1] = data[pixel + 2] = background;
      }
      data[pixel + 3] = 255;
    }
    this.gridContext.putImageData(this.pixels, 0, 0);
    if (this.canvas.width !== renderer.canvas.width) this.canvas.width = renderer.canvas.width;
    if (this.canvas.height !== renderer.canvas.height) this.canvas.height = renderer.canvas.height;
    this.context.imageSmoothingEnabled = false;
    this.context.drawImage(this.grid, 0, 0, cols * cw * dpr, rows * ch * dpr);
    return this.canvas;
  }
}

export class DevaultThemeRenderer {
  constructor(animation, { onError } = {}) {
    this.animation = animation;
    this.onError = onError;
    this.nativeTheme = animation.renderer.theme;
    this.engineStarted = false;
    this.engine = null;
    this.source = null;
    this.preset = null;
    this.pending = null;
    this.generation = 0;
    this.appliedGeneration = -1;
    this.disposed = false;
    this.fatalError = null;
    this.dirty = false;
    this.running = false;
    this.task = null;
    this.timer = 0;
    this.lastStart = -Infinity;
    this.fontsReady = null;
    this.fontsLoaded = false;
    this.outputSize = { w: 0, h: 0 };
    this.worker = null;
    this.disposeTask = null;

    this.canvas = document.createElement('canvas');
    this.canvas.id = 'theme-output';
    this.canvas.className = 'theme-output';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.pointerEvents = 'none';
    this.hide();
    animation.canvas.after(this.canvas);

    this.processFrame = () => this.requestFrame();
    this.onTimer = () => {
      this.timer = 0;
      this.startFrame();
    };
    this.onMotionChange = () => {
      if (!this.preset) return;
      this.hide();
      this.requestFrame();
    };
    this.onContextLost = (event) => {
      event.preventDefault();
      this.fail(new Error('The Devault WebGL context was lost. Switch back to Pocketstudio.'));
    };
    this.onWorkerError = (event) => {
      const error = new Error(event.message || 'The Devault edge worker failed.');
      this.stopWorker(error);
      this.fail(error);
    };
    this.onWorkerMessageError = () => {
      const error = new Error('The Devault edge worker returned an unreadable message.');
      this.stopWorker(error);
      this.fail(error);
    };
    // drawFrame can await edges. Never let a cancelled selection or an old
    // motion/resize state write to the visible WebGL canvas after that await.
    this.frameRenderer = {
      draw: (frame, effects) => {
        if (!this.isCurrentFrame()) throw SUPERSEDED;
        const renderer = this.engine.renderer;
        if (renderer.gl.isContextLost()) throw new Error('The Devault WebGL context was lost.');
        // Devault rounds glyph cells for standalone exports. Keep the live
        // viewport exact instead of stretching a differently sized lattice.
        frame.cellW = this.outputSize.w / frame.cols;
        frame.cellH = this.outputSize.h / frame.rows;
        renderer.draw(frame, effects);
        if (renderer.gl.isContextLost()) throw new Error('The Devault WebGL context was lost.');
      },
    };
  }

  async setPreset(presetOrNull) {
    if (this.disposed) return false;
    const preset = presetOrNull === null
      ? null
      : presets.find((candidate) => candidate.id === presetOrNull?.id);
    if (presetOrNull !== null && !preset) throw new TypeError('Unknown Devault preset.');

    this.generation++;
    this.settlePending(false);
    this.detach();
    this.hide();
    this.preset = preset;
    this.dirty = false;
    if (!preset) {
      // Cancel actual outstanding worker promises, not just the visible request.
      this.stopWorker(SUPERSEDED);
      this.animation.renderer.setTheme(this.nativeTheme);
      this.animation.renderer.render(this.animation.flock, 0);
      return true;
    }
    if (this.fatalError) {
      this.preset = null;
      throw this.fatalError;
    }

    this.animation.renderer.frameProcessor = this.processFrame;
    this.animation.reducedMotion.addEventListener('change', this.onMotionChange);
    const result = new Promise((resolve, reject) => {
      this.pending = { resolve, reject };
    });
    // Light-background presets expect a light source scene. Use Pocket's own
    // light palette, rather than changing Devault's inversion/cutoff semantics.
    const background = preset.patch.bgMode;
    const customRgb = background === 'custom' ? Number.parseInt(preset.patch.bgColor.slice(1), 16) : 0;
    const lightSource = background === 'paper' || background === 'custom' &&
      (0.299 * (customRgb >> 16 & 255) + 0.587 * (customRgb >> 8 & 255) +
        0.114 * (customRgb & 255)) / 255 > 0.55;
    this.animation.renderer.setTheme(lightSource ? 'light' : this.nativeTheme);
    this.animation.renderer.render(this.animation.flock, 0);
    return result;
  }

  hide() {
    this.canvas.hidden = true;
    this.canvas.style.display = 'none';
    delete this.canvas.dataset.preset;
  }

  detach() {
    if (this.animation.renderer.frameProcessor === this.processFrame)
      this.animation.renderer.frameProcessor = null;
    this.animation.reducedMotion.removeEventListener('change', this.onMotionChange);
    clearTimeout(this.timer);
    this.timer = 0;
  }

  settlePending(result, error) {
    const pending = this.pending;
    this.pending = null;
    if (!pending) return;
    if (error) pending.reject(error);
    else pending.resolve(result);
  }

  ensureEngine() {
    if (this.engine) return;
    this.canvas.addEventListener('webglcontextlost', this.onContextLost);
    const store = new StateStore(defaultState);
    // No subscriptions, ResizeObserver, invalidate(), tick(), or engine RAF.
    this.engineStarted = true;
    this.engine = new AsciiEngine(store, this.canvas, this.animation.canvas, false, 0, false, true);
    const client = this.engine.edgeClient;
    const ensureWorker = client.ensure.bind(client);
    client.ensure = () => {
      const worker = ensureWorker();
      if (worker !== this.worker) {
        this.worker = worker;
        worker.addEventListener('error', this.onWorkerError);
        worker.addEventListener('messageerror', this.onWorkerMessageError);
      }
      return worker;
    };
    // The upstream client only resolves requests. Keep its real pending map and
    // message handler, but give each request a rejection path for failure/disposal.
    client.compute = (pixels, width, height, cols, rows, smooth) => {
      const id = client.nextId++;
      return new Promise((resolve, reject) => {
        resolve.reject = reject;
        client.pending.set(id, resolve);
        try {
          client.ensure().postMessage(
            { id, buf: pixels.buffer, w: width, h: height, cols, rows, smooth },
            [pixels.buffer],
          );
        } catch (error) {
          client.pending.delete(id);
          reject(error);
        }
      });
    };
  }

  stopWorker(reason) {
    const client = this.engine?.edgeClient;
    const worker = this.worker || client?.worker;
    if (worker) {
      worker.removeEventListener('error', this.onWorkerError);
      worker.removeEventListener('messageerror', this.onWorkerMessageError);
      worker.onmessage = null;
      worker.terminate();
    }
    this.worker = null;
    if (client) {
      client.worker = null;
      for (const resolve of client.pending.values()) resolve.reject(reason);
      client.pending.clear();
    }
  }

  requestFrame() {
    if (this.disposed || !this.preset || this.fatalError) return;
    this.dirty = true;
    if (!this.running && !this.timer) this.startFrame();
  }

  startFrame() {
    if (this.disposed || !this.preset || !this.dirty || this.running) return;
    const source = this.animation.canvas;
    if (!source.width || !source.height) return;
    const delay = FRAME_MS - (performance.now() - this.lastStart);
    if (delay > 0) {
      // One trailing update for a real source change; never an animation loop.
      this.timer = setTimeout(this.onTimer, delay);
      return;
    }
    this.task = this.renderFrame();
  }

  isCurrentFrame() {
    const source = this.animation.canvas;
    return !this.disposed && this.preset !== null &&
      this.drawingGeneration === this.generation &&
      this.drawingReducedMotion === this.animation.reducedMotion.matches &&
      this.drawingWidth === source.width && this.drawingHeight === source.height;
  }

  async renderFrame() {
    this.running = true;
    this.dirty = false;
    this.lastStart = performance.now();
    this.drawingGeneration = this.generation;
    this.drawingReducedMotion = this.animation.reducedMotion.matches;
    const preset = this.preset;
    const source = this.animation.canvas;
    this.drawingWidth = source.width;
    this.drawingHeight = source.height;
    try {
      if (!this.fontsLoaded) {
        this.fontsReady ??= Promise.all([
          document.fonts.load('400 16px "Geist Mono Variable"', 'Aa0█▓▒░─'),
          document.fonts.load('600 16px "Geist Mono Variable"', 'Aa0█▓▒░─'),
        ]);
        await this.fontsReady;
        this.fontsLoaded = true;
        if (!this.isCurrentFrame()) return;
      }
      this.ensureEngine();
      const engine = this.engine;
      if (this.appliedGeneration !== this.generation) {
        // Reset defaults as well as applying the exact patch: custom ramps and
        // custom backgrounds must not leak from the previous selection.
        engine.store.set({ ...defaultState, ...preset.patch });
        this.appliedGeneration = this.generation;
      }
      // Snapshot only animal cells: no grid, trails or native ASCII glyphs.
      // A new source id invalidates Film/Particle/underlay textures and edges.
      this.source ??= new PocketAnimalSource();
      engine.source.loadCanvas(this.source.paint(this.animation.renderer), 'Pocketstudio animal cells');
      engine.edgeCache = null;
      engine.latestEdges = null;
      const outputScale = Math.min(1, 4096 / Math.max(source.width, source.height));
      this.outputSize.w = Math.max(1, Math.round(source.width * outputScale));
      this.outputSize.h = Math.max(1, Math.round(source.height * outputScale));
      const time = !this.drawingReducedMotion && engine.store.get().animate ? engine.now() : 0;
      const metrics = await engine.drawFrame(this.frameRenderer, this.outputSize, time, 'await');
      if (!this.isCurrentFrame()) return;
      if (!metrics) throw new Error('Devault did not render a frame from the Pocketstudio canvas.');
      metrics.width = this.canvas.width;
      metrics.height = this.canvas.height;
      metrics.cellW = this.canvas.width / metrics.cols;
      metrics.cellH = this.canvas.height / metrics.rows;
      engine.metrics = metrics;
      this.canvas.dataset.preset = preset.id;
      this.canvas.hidden = false;
      this.canvas.style.display = 'block';
      this.settlePending(true);
    } catch (error) {
      if (error !== SUPERSEDED && !this.disposed) this.fail(error);
    } finally {
      this.running = false;
      if (this.fatalError) this.releaseEngine();
      if (!this.disposed && this.preset && this.dirty) this.startFrame();
    }
  }

  fail(reason) {
    if (this.disposed || this.fatalError) return;
    const error = reason instanceof Error ? reason : new Error(String(reason));
    const selecting = this.pending !== null;
    this.fatalError = error;
    this.generation++;
    this.preset = null;
    this.dirty = false;
    this.detach();
    this.hide();
    this.stopWorker(error);
    this.settlePending(false, error);
    if (!this.running) this.releaseEngine();
    // Selection errors belong to their returned promise. onError reports only
    // a previously confirmed theme that subsequently stopped rendering.
    if (!selecting) this.onError?.(error);
  }

  releaseEngine() {
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost);
    const engine = this.engine;
    this.engine = null;
    if (engine) {
      engine.source.reset();
      engine.edgeCache = null;
      engine.latestEdges = null;
      engine.renderer.dispose();
    } else if (this.engineStarted) {
      // Shader compilation may throw before the engine constructor returns.
      this.canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
    }
    this.engineStarted = false;
    this.source = null;
  }

  dispose() {
    if (this.disposeTask) return this.disposeTask;
    this.disposed = true;
    this.generation++;
    this.preset = null;
    this.dirty = false;
    this.detach();
    this.hide();
    this.settlePending(false);
    this.stopWorker(SUPERSEDED);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost);
    this.canvas.remove();
    const task = this.task;
    this.disposeTask = (async () => {
      await task;
      this.releaseEngine();
    })();
    return this.disposeTask;
  }
}
