var defineProperty = Object.defineProperty;
var defineEnumerableProperty = (target, key, value) =>
  key in target
    ? defineProperty(target, key, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: value,
      })
    : (target[key] = value);
var defineField = (target, key, value) =>
  defineEnumerableProperty(target, typeof key != "symbol" ? key + "" : key, value);
(function () {
  const linkRelations = document.createElement("link").relList;
  if (linkRelations && linkRelations.supports && linkRelations.supports("modulepreload")) return;
  for (const preloadElement of document.querySelectorAll('link[rel="modulepreload"]'))
    preloadLink(preloadElement);
  new MutationObserver((mutationRecords) => {
    for (const mutationRecord of mutationRecords)
      if (mutationRecord.type === "childList")
        for (const addedNode of mutationRecord.addedNodes)
          addedNode.tagName === "LINK" &&
            addedNode.rel === "modulepreload" &&
            preloadLink(addedNode);
  }).observe(document, {
    childList: !0,
    subtree: !0,
  });
  function preloadFetchOptions(linkElement) {
    const fetchOptions = {};
    return (
      linkElement.integrity && (fetchOptions.integrity = linkElement.integrity),
      linkElement.referrerPolicy && (fetchOptions.referrerPolicy = linkElement.referrerPolicy),
      linkElement.crossOrigin === "use-credentials"
        ? (fetchOptions.credentials = "include")
        : linkElement.crossOrigin === "anonymous"
          ? (fetchOptions.credentials = "omit")
          : (fetchOptions.credentials = "same-origin"),
      fetchOptions
    );
  }
  function preloadLink(linkElement) {
    if (linkElement.ep) return;
    linkElement.ep = !0;
    const requestOptions = preloadFetchOptions(linkElement);
    fetch(linkElement.href, requestOptions);
  }
})();
const DEFAULT_GLASS = {
    blur: 3.5,
    refraction: 40,
    ripple: 0.007,
    tint: 0,
    edge: 0.55,
    radius: 24,
    width: 720,
  },
  TWEAKS_OPEN_STORAGE_KEY = "ascii-animals:tweaks-open";
function readStoredSettings(storageKey) {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? "{}");
  } catch {
    return {};
  }
}
function settingsDiff(settings, defaults) {
  const diff = {};
  for (const settingKey of Object.keys(defaults))
    settings[settingKey] !== defaults[settingKey] && (diff[settingKey] = settings[settingKey]);
  return diff;
}
function applyGlassSettings(glass) {
  var displacementMap, turbulence;
  const composer = document.querySelector(".composer");
  (composer.style.setProperty("--blur", `${glass.blur}px`),
    (composer.style.borderRadius = `${glass.radius}px`),
    (composer.style.width = `min(${glass.width}px, calc(100vw - 32px))`),
    document.documentElement.style.setProperty("--tint", String(glass.tint)),
    document.documentElement.style.setProperty("--edge", String(glass.edge)),
    (displacementMap = document.querySelector("#liquid-glass feDisplacementMap")) == null ||
      displacementMap.setAttribute("scale", String(glass.refraction)),
    (turbulence = document.querySelector("#liquid-glass feTurbulence")) == null ||
      turbulence.setAttribute("baseFrequency", `${glass.ripple} ${glass.ripple * 1.5}`));
}
const decimalPlacesForStep = (step) => (step >= 1 ? 0 : Math.min(3, Math.ceil(-Math.log10(step))));
function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  return (
    className && (element.className = className),
    text && (element.textContent = text),
    element
  );
}
function createTweaksPanel(
  engine,
  defaults,
  buildControls,
  { storageKey = "tweaks", onChange: onChange } = {},
) {
  const tuning = engine.tuning,
    storedSettings = readStoredSettings(storageKey),
    glass = {
      ...DEFAULT_GLASS,
      ...storedSettings.glass,
    };
  for (const [storedKey, storedValue] of Object.entries(storedSettings.tuning ?? {}))
    storedKey in defaults && engine.set(storedKey, storedValue);
  applyGlassSettings(glass);
  const persistSettings = () => {
      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify({
            tuning: settingsDiff(tuning, defaults),
            glass: settingsDiff(glass, DEFAULT_GLASS),
          }),
        );
      } catch {}
      onChange == null || onChange();
    },
    controlFactory = {
      knob: (settingKey, controlLabel, minimum, maximum, increment, controlHint) => ({
        kind: "range",
        label: controlLabel,
        min: minimum,
        max: maximum,
        step: increment,
        hint: controlHint,
        def: defaults[settingKey],
        get: () => tuning[settingKey],
        set: (nextValue) => engine.set(settingKey, nextValue),
      }),
      toggle: (settingKey, controlLabel, controlHint) => ({
        kind: "toggle",
        label: controlLabel,
        hint: controlHint,
        def: defaults[settingKey],
        get: () => tuning[settingKey],
        set: (nextChecked) => engine.set(settingKey, nextChecked),
      }),
    },
    glassControl = (glassKey, controlLabel, minimum, maximum, increment, controlHint) => ({
      kind: "range",
      label: controlLabel,
      min: minimum,
      max: maximum,
      step: increment,
      hint: controlHint,
      def: DEFAULT_GLASS[glassKey],
      get: () => glass[glassKey],
      set: (nextValue) => {
        ((glass[glassKey] = nextValue), applyGlassSettings(glass));
      },
    }),
    groups = [
      ...buildControls(controlFactory),
      [
        "Chat glass",
        [
          glassControl(
            "blur",
            "Blur (px)",
            0,
            30,
            0.5,
            "How frosted the chat box is: how much it blurs what's behind it.",
          ),
          glassControl(
            "refraction",
            "Refraction",
            0,
            150,
            1,
            "How strongly the glass bends what's behind it, like liquid glass (Chrome and Edge only).",
          ),
          glassControl(
            "ripple",
            "Ripple",
            0.001,
            0.04,
            0.001,
            "Size of the refraction ripples: higher is finer and busier, lower is broad and smooth.",
          ),
          glassControl("tint", "Tint", 0, 3, 0.05, "How milky the glass is. 0 is perfectly clear."),
          glassControl(
            "edge",
            "Edge",
            0,
            2,
            0.05,
            "How strong the glass borders and their bright rims are, on the chat box, the animal bar at the top and this panel. 0 hides them.",
          ),
          glassControl(
            "radius",
            "Corner radius",
            0,
            48,
            1,
            "How rounded the chat box's corners are.",
          ),
          glassControl("width", "Width", 320, 960, 10, "How wide the chat box is."),
        ],
      ],
    ],
    panel = createElement("aside", "tweaks glass");
  panel.setAttribute("aria-label", "Tweaks");
  const header = createElement("header", "tweaks-head"),
    heading = createElement("h2", "", "Tweaks"),
    copyButton = createElement("button", "tweaks-action", "Copy"),
    resetButton = createElement("button", "tweaks-action", "Reset"),
    closeButton = createElement("button", "tweaks-close");
  (closeButton.setAttribute("aria-label", "Close tweaks"),
    (closeButton.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'),
    header.append(heading, copyButton, resetButton, closeButton));
  const body = createElement("div", "tweaks-body");
  panel.append(header, body);
  const openButton = createElement("button", "tweaks-open glass");
  openButton.innerHTML =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg><span>Tweaks</span>';
  const refreshCallbacks = [],
    refreshControls = () => refreshCallbacks.forEach((refreshCallback) => refreshCallback()),
    tooltip = createElement("div", "tweaks-tip");
  (tooltip.setAttribute("role", "tooltip"), (tooltip.hidden = !0));
  const showTooltip = (anchorElement, hintText) => {
      if (!hintText) return;
      ((tooltip.innerHTML = ""),
        tooltip.append(
          createElement("span", "", hintText),
          createElement("small", "", "Double-click the name to reset it."),
        ),
        (tooltip.hidden = !1));
      const anchorBounds = anchorElement.getBoundingClientRect(),
        panelBounds = panel.getBoundingClientRect();
      ((tooltip.style.right = `${window.innerWidth - panelBounds.left + 10}px`),
        (tooltip.style.top = `${Math.max(8, Math.min(window.innerHeight - tooltip.offsetHeight - 8, anchorBounds.top + anchorBounds.height / 2 - tooltip.offsetHeight / 2))}px`));
    },
    hideTooltip = () => (tooltip.hidden = !0);
  for (const [groupTitle, groupControls] of groups) {
    const groupSection = createElement("section", "tweaks-group");
    groupSection.append(createElement("h3", "", groupTitle));
    for (const controlDefinition of groupControls) {
      const controlRow = createElement("label", `tweaks-row ${controlDefinition.kind}`),
        labelElement = createElement("span", "tweaks-label", controlDefinition.label);
      if (
        (controlRow.addEventListener("pointerenter", () =>
          showTooltip(controlRow, controlDefinition.hint),
        ),
        controlRow.addEventListener("pointerleave", hideTooltip),
        controlRow.addEventListener("focusin", () =>
          showTooltip(controlRow, controlDefinition.hint),
        ),
        controlRow.addEventListener("focusout", hideTooltip),
        controlDefinition.kind === "toggle")
      ) {
        const checkbox = createElement("input");
        ((checkbox.type = "checkbox"),
          checkbox.addEventListener("change", () => {
            (controlDefinition.set(checkbox.checked), refreshControls(), persistSettings());
          }),
          refreshCallbacks.push(() => (checkbox.checked = controlDefinition.get())),
          labelElement.addEventListener("dblclick", (doubleClickEvent) => {
            (doubleClickEvent.preventDefault(),
              controlDefinition.set(controlDefinition.def),
              refreshControls(),
              persistSettings());
          }),
          controlRow.append(labelElement, checkbox));
      } else {
        const valueOutput = createElement("output", "tweaks-value"),
          rangeInput = createElement("input");
        ((rangeInput.type = "range"),
          (rangeInput.min = String(controlDefinition.min)),
          (rangeInput.max = String(controlDefinition.max)),
          (rangeInput.step = String(controlDefinition.step)));
        const refreshRange = () => {
          var disabledPredicate;
          const currentValue = controlDefinition.get();
          ((rangeInput.value = String(currentValue)),
            (valueOutput.textContent = currentValue.toFixed(
              decimalPlacesForStep(controlDefinition.step),
            )),
            rangeInput.style.setProperty(
              "--fill",
              `${((currentValue - controlDefinition.min) / (controlDefinition.max - controlDefinition.min)) * 100}%`,
            ));
          const isDisabled =
            ((disabledPredicate = controlDefinition.disabled) == null
              ? void 0
              : disabledPredicate.call(controlDefinition)) ?? !1;
          ((rangeInput.disabled = isDisabled), controlRow.classList.toggle("off", isDisabled));
        };
        (rangeInput.addEventListener("input", () => {
          (controlDefinition.set(Number(rangeInput.value)), refreshRange(), persistSettings());
        }),
          labelElement.addEventListener("dblclick", (doubleClickEvent) => {
            (doubleClickEvent.preventDefault(),
              controlDefinition.set(controlDefinition.def),
              refreshRange(),
              persistSettings());
          }),
          refreshCallbacks.push(refreshRange),
          controlRow.append(labelElement, valueOutput, rangeInput));
      }
      groupSection.append(controlRow);
    }
    body.append(groupSection);
  }
  (refreshControls(),
    copyButton.addEventListener("click", async () => {
      const settingsJson = JSON.stringify(
        {
          tuning: settingsDiff(tuning, defaults),
          glass: settingsDiff(glass, DEFAULT_GLASS),
        },
        null,
        2,
      );
      try {
        (await navigator.clipboard.writeText(settingsJson), (copyButton.textContent = "Copied"));
      } catch {
        (console.log(settingsJson), (copyButton.textContent = "In console"));
      }
      setTimeout(() => (copyButton.textContent = "Copy"), 1400);
    }));
  let resetConfirmationTimer = 0;
  const cancelResetConfirmation = () => {
    (clearTimeout(resetConfirmationTimer),
      (resetConfirmationTimer = 0),
      (resetButton.textContent = "Reset"),
      resetButton.classList.remove("confirm"));
  };
  resetButton.addEventListener("click", () => {
    if (!resetConfirmationTimer) {
      ((resetButton.textContent = "Reset all?"),
        resetButton.classList.add("confirm"),
        (resetConfirmationTimer = window.setTimeout(cancelResetConfirmation, 3e3)));
      return;
    }
    cancelResetConfirmation();
    for (const defaultKey of Object.keys(defaults)) engine.set(defaultKey, defaults[defaultKey]);
    (Object.assign(glass, DEFAULT_GLASS), applyGlassSettings(glass), refreshControls());
    try {
      localStorage.removeItem(storageKey);
    } catch {}
    onChange == null || onChange();
  });
  const setPanelOpen = (isOpen) => {
    ((panel.hidden = !isOpen), (openButton.hidden = isOpen));
    try {
      localStorage.setItem(TWEAKS_OPEN_STORAGE_KEY, isOpen ? "1" : "0");
    } catch {}
  };
  (closeButton.addEventListener("click", () => {
    (hideTooltip(), setPanelOpen(!1));
  }),
    openButton.addEventListener("click", () => setPanelOpen(!0)),
    document.body.append(panel, openButton, tooltip));
  let wasOpen = !1;
  try {
    wasOpen = localStorage.getItem(TWEAKS_OPEN_STORAGE_KEY) === "1";
  } catch {}
  return (
    setPanelOpen(wasOpen),
    {
      sync() {
        (refreshControls(), persistSettings());
      },
      destroy() {
        (panel.remove(), openButton.remove(), tooltip.remove());
      },
    }
  );
}
const TAU = Math.PI * 2,
  clamp = (value, min, max) => (value < min ? min : value > max ? max : value),
  randomRange = (min, max) => min + Math.random() * (max - min),
  fract = (value) => value - Math.floor(value),
  lerp = (start, end, amount) => start + (end - start) * amount;
function smoothstep(edge0, edge1, value) {
  const amount = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return amount * amount * (3 - 2 * amount);
}
function angleDelta(from, to) {
  let delta = (to - from) % TAU;
  return (delta > Math.PI && (delta -= TAU), delta < -Math.PI && (delta += TAU), delta);
}
function hashNoise(inputA, inputB, inputC) {
  let mixedBits =
    Math.imul(inputA | 0, 374761393) ^
    Math.imul(inputB | 0, 668265263) ^
    Math.imul(inputC | 0, 1442695041);
  return (
    (mixedBits = Math.imul(mixedBits ^ (mixedBits >>> 13), 1274126177)),
    (mixedBits ^= mixedBits >>> 16),
    (mixedBits >>> 0) / 4294967296
  );
}
const DEFAULT_TUNING = {
    density: 1,
    corner: !1,
    direction: 49,
    speed: 1,
    sway: 0.04,
    spread: 0.06,
    size: 1,
    farthest: 0.45,
    farBias: 1.6,
    grip: 2,
    separation: 300,
    hueShift: 0,
    shimmer: 0.3,
    sparkle: 0.12,
    fog: 0.75,
    trail: 1,
    trailFade: 1.3,
    grid: 1.05,
    detail: 1.3,
  },
  SHARED_CONTROLS = {
    movement: [
      {
        key: "density",
        label: "Density",
        min: 0.1,
        max: 4,
        step: 0.05,
        hint: "How many are on screen.",
      },
      {
        key: "corner",
        label: "Corner to corner",
        toggle: !0,
        hint: "Cross from the bottom-left corner to the top-right, whatever the window's shape. Turn off to set Direction yourself.",
      },
      {
        key: "direction",
        label: "Direction (°)",
        min: 0,
        max: 360,
        step: 1,
        disabledWhen: "corner",
        hint: "Which way they travel, in degrees: 0 is right, 90 is up. Only used when Corner to corner is off.",
      },
      {
        key: "speed",
        label: "Speed",
        min: 0.1,
        max: 3,
        step: 0.05,
        hint: "How fast they travel.",
      },
      {
        key: "sway",
        label: "Sway",
        min: 0,
        max: 0.6,
        step: 0.01,
        hint: "How much the whole group slowly drifts left and right off course. 0 is a dead-straight line.",
      },
      {
        key: "spread",
        label: "Spread",
        min: 0,
        max: 0.8,
        step: 0.01,
        hint: "How far each one's own path can stray from the group's. 0 means everyone keeps exactly the same line.",
      },
      {
        key: "size",
        label: "Size",
        min: 0.3,
        max: 2.5,
        step: 0.05,
        hint: "How big they are.",
      },
      {
        key: "farthest",
        label: "Farthest depth",
        min: 0.1,
        max: 1,
        step: 0.01,
        hint: "How small and faint the farthest ones get. 1 makes them all equally close.",
      },
      {
        key: "farBias",
        label: "Far bias",
        min: 0.3,
        max: 3,
        step: 0.05,
        hint: "How many sit far away versus close. Higher puts more of them in the distance.",
      },
      {
        key: "grip",
        label: "Hold course",
        min: 0.2,
        max: 5,
        step: 0.05,
        hint: "How hard they steer back onto course after drifting. Higher is stricter.",
      },
      {
        key: "separation",
        label: "Separation",
        min: 0,
        max: 1e3,
        step: 10,
        hint: "How strongly neighbours keep their distance from each other.",
      },
    ],
    look: [
      {
        key: "hueShift",
        label: "Hue shift (°)",
        min: -180,
        max: 180,
        step: 1,
        hint: "Turns the animal's colour around the colour wheel, in degrees. Find one you like and tell me the number to make it permanent.",
      },
      {
        key: "shimmer",
        label: "Shimmer",
        min: 0,
        max: 1,
        step: 0.01,
        hint: "How much iridescent surfaces roll brighter and darker as the animal turns.",
      },
      {
        key: "sparkle",
        label: "Sparkle",
        min: 0,
        max: 0.5,
        step: 0.01,
        hint: "How often cells flash white, like light catching scales or wings.",
      },
      {
        key: "fog",
        label: "Distance fade",
        min: 0,
        max: 1,
        step: 0.01,
        hint: "How much far-away ones fade into the background.",
      },
      {
        key: "trail",
        label: "Trail",
        min: 0,
        max: 4,
        step: 0.05,
        hint: "How much they leave behind: scales, ripples, footprints or glow.",
      },
      {
        key: "trailFade",
        label: "Trail fade",
        min: 0.05,
        max: 6,
        step: 0.05,
        hint: "How quickly that trail fades. Lower lingers longer.",
      },
      {
        key: "grid",
        label: "Grid",
        min: 0,
        max: 4,
        step: 0.05,
        hint: "How visible the background grid lines are.",
      },
      {
        key: "detail",
        label: "ASCII detail",
        min: 0.5,
        max: 2,
        step: 0.05,
        hint: "ASCII resolution. Higher means smaller characters and finer animals.",
      },
    ],
  },
  STARTLE_RADIUS = 240,
  POPULATION_REFERENCE_SIZE = 160;
class FlockSimulation {
  constructor(animal, tuning, count) {
    defineField(this, "width", 0);
    defineField(this, "height", 0);
    defineField(this, "time", 0);
    defineField(this, "creatures", []);
    defineField(this, "events", []);
    defineField(this, "base", 120);
    defineField(this, "acc", {
      x: 0,
      y: 0,
    });
    defineField(this, "nextId", 1);
    ((this.animal = animal), (this.tuning = tuning), (this.count = count));
  }
  resize(width, height) {
    const firstResize = this.width === 0;
    ((this.width = width),
      (this.height = height),
      (this.base = clamp(Math.min(width, height) * 0.2, 80, 190) * this.animal.scale),
      firstResize && this.populate(!0));
  }
  get course() {
    const courseTuning = this.tuning;
    return courseTuning.corner
      ? Math.atan2(-this.height, this.width)
      : (-courseTuning.direction * Math.PI) / 180;
  }
  get heading() {
    const elapsedTime = this.time;
    return (
      this.course +
      this.tuning.sway * (Math.sin(elapsedTime * 0.13) + 0.5 * Math.sin(elapsedTime * 0.31 + 1.7))
    );
  }
  get target() {
    const { width: viewportWidth, height: viewportHeight, animal: animalDefinition } = this,
      relativeAreaScale = (this.base / animalDefinition.scale / POPULATION_REFERENCE_SIZE) ** 2;
    return (
      this.count ??
      clamp(
        Math.round(
          ((viewportWidth * viewportHeight) / (animalDefinition.area * relativeAreaScale)) *
            this.tuning.density,
        ),
        1,
        animalDefinition.max ?? 200,
      )
    );
  }
  depthOf(depthRoll) {
    const depthTuning = this.tuning;
    return (
      depthTuning.farthest + (1 - depthTuning.farthest) * Math.pow(depthRoll, depthTuning.farBias)
    );
  }
  cruise(creature) {
    return this.animal.speed * (0.55 + 0.45 * creature.depth) * this.tuning.speed;
  }
  startle(pointerX, pointerY) {
    if (this.animal.tap) {
      this.animal.tap(pointerX, pointerY, this);
      return;
    }
    this.events.push({
      x: pointerX,
      y: pointerY,
      radius: 6,
      amount: 1.4,
    });
    for (const startledCreature of this.creatures) {
      const offsetX = startledCreature.x - pointerX,
        offsetY = startledCreature.y - pointerY,
        distanceFromPointer = Math.hypot(offsetX, offsetY) || 1;
      if (distanceFromPointer > STARTLE_RADIUS) continue;
      const startleStrength = 1 - distanceFromPointer / STARTLE_RADIUS;
      if (this.animal.startle)
        this.animal.startle(
          startledCreature,
          offsetX / distanceFromPointer,
          offsetY / distanceFromPointer,
          startleStrength,
          this,
        );
      else {
        const velocityImpulse = startleStrength * 420 * startledCreature.depth;
        ((startledCreature.vx += (offsetX / distanceFromPointer) * velocityImpulse),
          (startledCreature.vy += (offsetY / distanceFromPointer) * velocityImpulse),
          (startledCreature.startledUntil = this.time + randomRange(0.6, 1.2)));
      }
    }
  }
  step(deltaTime) {
    var preparedAnimal, prepareCallback;
    ((this.time += deltaTime), this.populate(!1));
    for (const depthCreature of this.creatures)
      ((depthCreature.depth = this.depthOf(depthCreature.roll)),
        (depthCreature.span = this.base * depthCreature.depth * this.tuning.size));
    (prepareCallback = (preparedAnimal = this.animal).prepare) == null ||
      prepareCallback.call(preparedAnimal, this, deltaTime);
    for (const updatedCreature of this.creatures)
      this.animal.update(updatedCreature, this, deltaTime);
  }
  populate(initialPopulation) {
    var enterAnimal, enterCallback;
    const targetCount = this.target;
    for (; this.creatures.length > targetCount;) {
      const [removedCreature] = this.creatures.splice(
        Math.floor(Math.random() * this.creatures.length),
        1,
      );
      removedCreature.gone = !0;
    }
    for (; this.creatures.length < targetCount;) {
      const spawnedCreature = this.spawn();
      ((initialPopulation || Math.random() < 0.5) &&
        ((spawnedCreature.x = randomRange(0, this.width)),
        (spawnedCreature.y = randomRange(0, this.height)),
        (enterCallback = (enterAnimal = this.animal).enter) == null ||
          enterCallback.call(enterAnimal, spawnedCreature, this)),
        this.insert(spawnedCreature));
    }
  }
  insert(insertedCreature) {
    const insertionIndex = this.creatures.findIndex(
      (existingCreature) => existingCreature.roll > insertedCreature.roll,
    );
    this.creatures.splice(
      insertionIndex < 0 ? this.creatures.length : insertionIndex,
      0,
      insertedCreature,
    );
  }
  spawn() {
    const creatureBase = {
      id: this.nextId++,
      roll: Math.random(),
      depth: 1,
      span: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      heading: 0,
      bias: 0,
      startledUntil: 0,
      gone: !1,
    };
    ((creatureBase.depth = this.depthOf(creatureBase.roll)),
      (creatureBase.span = this.base * creatureBase.depth * this.tuning.size));
    const createdCreature = this.animal.create(creatureBase, this);
    return (this.reenter(createdCreature), createdCreature);
  }
  reenter(enteringCreature) {
    var entryAnimal, entryCallback;
    const { width: viewportWidth, height: viewportHeight, course: courseAngle } = this,
      entryPadding = enteringCreature.span * 0.6,
      courseCosine = Math.cos(courseAngle),
      courseSine = Math.sin(courseAngle),
      verticalEdgeWeight = viewportHeight * Math.abs(courseCosine),
      horizontalEdgeWeight = viewportWidth * Math.abs(courseSine);
    Math.random() * (verticalEdgeWeight + horizontalEdgeWeight) < verticalEdgeWeight
      ? ((enteringCreature.x = courseCosine >= 0 ? -entryPadding : viewportWidth + entryPadding),
        (enteringCreature.y = randomRange(0, viewportHeight)))
      : ((enteringCreature.x = randomRange(0, viewportWidth)),
        (enteringCreature.y = courseSine <= 0 ? viewportHeight + entryPadding : -entryPadding));
    const cruiseSpeed = this.cruise(enteringCreature);
    ((enteringCreature.heading = courseAngle),
      (enteringCreature.vx = courseCosine * cruiseSpeed),
      (enteringCreature.vy = courseSine * cruiseSpeed),
      (enteringCreature.bias = randomRange(-1, 1)),
      (entryCallback = (entryAnimal = this.animal).enter) == null ||
        entryCallback.call(entryAnimal, enteringCreature, this));
  }
  passed(testedCreature, boundaryMargin = testedCreature.span) {
    const { width: viewportWidth, height: viewportHeight, course: courseAngle } = this,
      courseCosine = Math.cos(courseAngle),
      courseSine = Math.sin(courseAngle),
      crossedExitEdge =
        (courseCosine > 0.05 && testedCreature.x > viewportWidth + boundaryMargin) ||
        (courseCosine < -0.05 && testedCreature.x < -boundaryMargin) ||
        (courseSine < -0.05 && testedCreature.y < -boundaryMargin) ||
        (courseSine > 0.05 && testedCreature.y > viewportHeight + boundaryMargin),
      outsideExtendedBounds =
        testedCreature.x < -3 * boundaryMargin ||
        testedCreature.x > viewportWidth + 3 * boundaryMargin ||
        testedCreature.y < -3 * boundaryMargin ||
        testedCreature.y > viewportHeight + 3 * boundaryMargin;
    return crossedExitEdge || outsideExtendedBounds;
  }
  begin() {
    return ((this.acc.x = 0), (this.acc.y = 0), this.acc);
  }
  steer(steeredCreature, targetHeading, targetSpeed, steeringGrip) {
    ((this.acc.x += (Math.cos(targetHeading) * targetSpeed - steeredCreature.vx) * steeringGrip),
      (this.acc.y += (Math.sin(targetHeading) * targetSpeed - steeredCreature.vy) * steeringGrip));
  }
  separate(
    separatedCreature,
    separationStrength = this.tuning.separation,
    spanRadiusFactor = 0.42,
  ) {
    if (!(separationStrength <= 0))
      for (const neighborCreature of this.creatures) {
        if (
          neighborCreature === separatedCreature ||
          Math.abs(neighborCreature.depth - separatedCreature.depth) > 0.18
        )
          continue;
        const neighborOffsetX = separatedCreature.x - neighborCreature.x,
          neighborOffsetY = separatedCreature.y - neighborCreature.y,
          neighborDistance = Math.hypot(neighborOffsetX, neighborOffsetY),
          separationRadius = (separatedCreature.span + neighborCreature.span) * spanRadiusFactor;
        if (neighborDistance < separationRadius && neighborDistance > 0.001) {
          const repulsionMagnitude = (1 - neighborDistance / separationRadius) * separationStrength;
          ((this.acc.x += (neighborOffsetX / neighborDistance) * repulsionMagnitude),
            (this.acc.y += (neighborOffsetY / neighborDistance) * repulsionMagnitude));
        }
      }
  }
  move(movingCreature, deltaTime, speedLimit) {
    ((movingCreature.vx += this.acc.x * deltaTime), (movingCreature.vy += this.acc.y * deltaTime));
    let currentSpeed = Math.hypot(movingCreature.vx, movingCreature.vy);
    const effectiveSpeedLimit = speedLimit + (this.time < movingCreature.startledUntil ? 300 : 0);
    return (
      currentSpeed > effectiveSpeedLimit &&
        ((movingCreature.vx *= effectiveSpeedLimit / currentSpeed),
        (movingCreature.vy *= effectiveSpeedLimit / currentSpeed),
        (currentSpeed = effectiveSpeedLimit)),
      (movingCreature.x += movingCreature.vx * deltaTime),
      (movingCreature.y += movingCreature.vy * deltaTime),
      currentSpeed
    );
  }
  face(
    turningCreature,
    deltaTime,
    turnRate = 7,
    targetHeading = Math.atan2(turningCreature.vy, turningCreature.vx),
  ) {
    const maximumTurn = turnRate * deltaTime;
    turningCreature.heading += clamp(
      angleDelta(turningCreature.heading, targetHeading),
      -maximumTurn,
      maximumTurn,
    );
  }
}
const INK_KIND_BASE = 0,
  INK_KIND_BRIGHT_GLYPH = 1,
  INK_KIND_DARK_GLYPH = 2,
  INK_KIND_SHIMMER = 3,
  INK_KIND_FADED_FILL = 4,
  INK_KIND_GLYPH_ONLY = 5,
  INK_KIND_CONTRAST_GLYPH = 6,
  INK_KIND_GLOW = 7;
function setInk(ink, red, green, blue, kind = INK_KIND_BASE, glyphs = null) {
  return (
    (ink.r = red),
    (ink.g = green),
    (ink.b = blue),
    (ink.kind = kind),
    (ink.glyphs = glyphs),
    !0
  );
}
const butterflyPrimaryWingProfile = {
    from: -0.3,
    to: 1,
    reach: 0.56,
    peak: 0.55,
    round: 0.5,
    scallop: 0,
  },
  butterflySecondaryWingProfile = {
    from: -1.45,
    to: 0.15,
    reach: 0.44,
    peak: 0.48,
    round: 0.42,
    scallop: 0.04,
  },
  butterflyPrimaryWingForwardOffset = 0.06,
  butterflySecondaryWingForwardOffset = -0.02,
  butterflyBodyColor = [30, 30, 42],
  butterflyBaseFlapFrequency = 2.6,
  butterflyGlideEventRate = 0.35,
  butterflyFlutterNoiseScale = 1.3;
function butterflyWingRadius(
  wingProfile,
  polarAngle,
  angularFraction = (polarAngle - wingProfile.from) / (wingProfile.to - wingProfile.from),
) {
  if (angularFraction <= 0 || angularFraction >= 1) return 0;
  const peakMappedFraction =
      angularFraction < wingProfile.peak
        ? (angularFraction / wingProfile.peak) * 0.5
        : 0.5 + ((angularFraction - wingProfile.peak) / (1 - wingProfile.peak)) * 0.5,
    unscallopedRadius =
      wingProfile.reach * Math.pow(Math.sin(Math.PI * peakMappedFraction), wingProfile.round);
  return wingProfile.scallop
    ? unscallopedRadius *
        (1 - wingProfile.scallop * (0.5 + 0.5 * Math.cos(angularFraction * Math.PI * 14)))
    : unscallopedRadius;
}
function butterflyBodyHalfWidth(bodyForward) {
  return bodyForward > 0.17 || bodyForward < -0.32
    ? 0
    : bodyForward > 0.11
      ? Math.sqrt(Math.max(0, 0.03 * 0.03 - (bodyForward - 0.14) ** 2))
      : bodyForward > -0.04
        ? 0.034
        : 0.03 * (1 - 0.6 * ((-0.04 - bodyForward) / 0.28));
}
const butterflyWingSample = {
  t: 0,
  r: 0,
};
function sampleButterflyWing(wingProfile, wingForward, wingLateral) {
  const polarAngle = Math.atan2(wingForward, wingLateral),
    angularFraction = (polarAngle - wingProfile.from) / (wingProfile.to - wingProfile.from),
    boundaryRadius = butterflyWingRadius(wingProfile, polarAngle, angularFraction),
    sampleRadius = Math.hypot(wingForward, wingLateral);
  return sampleRadius > boundaryRadius
    ? !1
    : ((butterflyWingSample.t = angularFraction),
      (butterflyWingSample.r = sampleRadius / boundaryRadius),
      !0);
}
const BUTTERFLY_DEFAULTS = {
    ...DEFAULT_TUNING,
    density: 1.05,
    speed: 1.05,
    sway: 0,
    spread: 0,
    size: 1.25,
    farthest: 0.18,
    farBias: 1.7,
    grip: 5,
    separation: 700,
    trail: 1.55,
    trailFade: 0.15,
    flutter: 0,
    glide: 2.75,
    flapRate: 1,
  },
  butterfly = {
    key: "butterflies",
    label: "Butterfly",
    swatch: [50, 135, 255],
    defaults: BUTTERFLY_DEFAULTS,
    controls: [
      [
        "Flight",
        [
          {
            key: "flutter",
            label: "Flutter",
            min: 0,
            max: 3,
            step: 0.05,
            hint: "How much their path zigzags.",
          },
          {
            key: "glide",
            label: "Glide",
            min: 0,
            max: 4,
            step: 0.05,
            hint: "How often they stop flapping and glide with wings held flat.",
          },
          {
            key: "flapRate",
            label: "Flap rate",
            min: 0.2,
            max: 3,
            step: 0.05,
            hint: "How fast their wings beat.",
          },
        ],
      ],
    ],
    area: 48e3,
    scale: 1,
    speed: 90,
    trail: {
      light: [70, 118, 226],
      dark: [96, 156, 255],
    },
    create: (baseCreature) => ({
      ...baseCreature,
      phase: randomRange(0, TAU),
      open: 1,
      glide: 0,
      glideUntil: 0,
      flutterX: 0,
      flutterY: 0,
    }),
    enter(creature) {
      ((creature.flutterX = 0), (creature.flutterY = 0));
    },
    update(creature, simulation, deltaTime) {
      const tuning = simulation.tuning,
        now = simulation.time,
        cruiseSpeed = simulation.cruise(creature),
        motionAccumulator = simulation.begin();
      simulation.steer(
        creature,
        simulation.heading + creature.bias * tuning.spread,
        cruiseSpeed,
        tuning.grip,
      );
      const flutterNoiseAmplitude =
        Math.sqrt(deltaTime) *
        520 *
        butterflyFlutterNoiseScale *
        tuning.flutter *
        (1 - 0.8 * creature.glide) *
        (0.5 + 0.5 * creature.depth);
      ((creature.flutterX +=
        -creature.flutterX * 3 * deltaTime + (Math.random() * 2 - 1) * flutterNoiseAmplitude),
        (creature.flutterY +=
          -creature.flutterY * 3 * deltaTime + (Math.random() * 2 - 1) * flutterNoiseAmplitude),
        (motionAccumulator.x += creature.flutterX),
        (motionAccumulator.y += creature.flutterY));
      const downstrokeStrength = Math.max(0, -Math.sin(creature.phase)) * (1 - creature.glide);
      ((motionAccumulator.x += Math.cos(creature.heading) * downstrokeStrength * cruiseSpeed * 1.4),
        (motionAccumulator.y +=
          Math.sin(creature.heading) * downstrokeStrength * cruiseSpeed * 1.4),
        simulation.separate(creature));
      const movementSpeed = simulation.move(creature, deltaTime, cruiseSpeed * 2.2);
      (simulation.passed(creature) && simulation.reenter(creature),
        movementSpeed > 12 && simulation.face(creature, deltaTime),
        creature.glide < 0.5 &&
          now > creature.glideUntil &&
          movementSpeed > cruiseSpeed * 0.5 &&
          Math.random() < butterflyGlideEventRate * tuning.glide * deltaTime &&
          (creature.glideUntil = now + randomRange(0.5, 1.4)),
        (creature.glide +=
          ((now < creature.glideUntil ? 1 : 0) - creature.glide) * Math.min(1, deltaTime * 6)));
      const relativeSpeed = clamp(movementSpeed / (cruiseSpeed * 2), 0, 1);
      creature.phase +=
        deltaTime *
        TAU *
        butterflyBaseFlapFrequency *
        tuning.flapRate *
        (0.8 + 0.6 * relativeSpeed) *
        (1 - 0.9 * creature.glide);
      const flapOpening = Math.pow(0.5 + 0.5 * Math.cos(creature.phase), 0.8);
      creature.open = 0.1 + 0.9 * (flapOpening * (1 - creature.glide) + 0.96 * creature.glide);
    },
    startle(creature, awayDirectionX, awayDirectionY, startleStrength, simulation) {
      const impulseMagnitude = startleStrength * 420 * creature.depth;
      ((creature.vx += awayDirectionX * impulseMagnitude),
        (creature.vy += awayDirectionY * impulseMagnitude),
        (creature.startledUntil = simulation.time + randomRange(0.6, 1.2)),
        (creature.glideUntil = 0));
    },
    draw(creature, drawing) {
      const bodySpan = creature.span,
        wingOpening = Math.max(0.08, creature.open),
        ink = drawing.ink,
        bodyTransform = {
          x: creature.x,
          y: creature.y,
          heading: creature.heading + 0.06 * Math.sin(creature.phase),
          span: bodySpan,
          depth: creature.depth,
          id: creature.id,
        },
        minimumBodyHalfWidthPixels = drawing.cw * 0.4;
      drawing.shape(
        bodyTransform,
        0.75,
        (sampleForward, sampleLateral) => {
          const absoluteLateral = Math.abs(sampleLateral),
            bodyHalfWidth = butterflyBodyHalfWidth(sampleForward);
          if (
            bodyHalfWidth > 0 &&
            absoluteLateral * bodySpan <=
              Math.max(bodyHalfWidth * bodySpan, minimumBodyHalfWidthPixels)
          )
            return (setInk(ink, ...butterflyBodyColor, INK_KIND_CONTRAST_GLYPH), !0);
          const unfoldedLateral = absoluteLateral / wingOpening;
          let wingProfileIndex;
          if (
            sampleButterflyWing(
              butterflyPrimaryWingProfile,
              sampleForward - butterflyPrimaryWingForwardOffset,
              unfoldedLateral,
            )
          )
            wingProfileIndex = 0;
          else if (
            sampleButterflyWing(
              butterflySecondaryWingProfile,
              sampleForward - butterflySecondaryWingForwardOffset,
              unfoldedLateral,
            )
          )
            wingProfileIndex = 1;
          else return !1;
          const { t: wingAngularFraction, r: wingRadialFraction } = butterflyWingSample;
          return (
            wingRadialFraction > 0.86
              ? wingProfileIndex === 0 &&
                wingRadialFraction < 0.95 &&
                Math.abs(fract(wingAngularFraction * 5) - 0.5) < 0.14
                ? setInk(ink, 236, 240, 255, INK_KIND_DARK_GLYPH)
                : setInk(ink, 22, 28, 62, INK_KIND_BRIGHT_GLYPH)
              : wingRadialFraction < 0.08
                ? setInk(ink, 26, 44, 110, INK_KIND_BRIGHT_GLYPH)
                : wingProfileIndex === 0 && wingAngularFraction > 0.9
                  ? setInk(ink, 30, 50, 120, INK_KIND_BRIGHT_GLYPH)
                  : setInk(
                      ink,
                      50 + 70 * wingRadialFraction,
                      135 + 60 * wingRadialFraction,
                      255,
                      INK_KIND_SHIMMER,
                    ),
            !0
          );
        },
        {
          light: 0.6 + 0.4 * creature.open,
          tilt: creature.open * 3,
        },
      );
      const antennaSway = 0.012 * Math.sin(drawing.t * 3 + creature.id);
      for (const antennaSide of [-1, 1])
        drawing.lineBody(
          bodyTransform,
          0.16,
          0.012 * antennaSide,
          0.37 + antennaSway,
          (0.12 + antennaSway) * antennaSide,
          drawing.contrast,
          bodySpan > 120 ? "o" : void 0,
        );
      const downstrokeStrength = Math.max(0, -Math.sin(creature.phase)) * (1 - creature.glide),
        primaryWingPeakAngle =
          butterflyPrimaryWingProfile.from +
          (butterflyPrimaryWingProfile.to - butterflyPrimaryWingProfile.from) *
            butterflyPrimaryWingProfile.peak,
        emissionForward =
          butterflyPrimaryWingForwardOffset +
          Math.sin(primaryWingPeakAngle) * butterflyPrimaryWingProfile.reach * 0.95,
        emissionLateral =
          Math.cos(primaryWingPeakAngle) * butterflyPrimaryWingProfile.reach * 0.95 * creature.open,
        emissionWorldPoint = {
          x: 0,
          y: 0,
        };
      for (const emissionSide of [-1, 1])
        (drawing.toWorld(
          bodyTransform,
          emissionForward,
          emissionLateral * emissionSide,
          emissionWorldPoint,
        ),
          drawing.shed(
            emissionWorldPoint.x,
            emissionWorldPoint.y,
            (0.02 + 0.1 * downstrokeStrength) * creature.depth,
          ));
    },
  },
  segmentSample = {
    t: 0,
  };
function distanceToSegment(x, y, startX, startY, endX, endY) {
  const dx = endX - startX,
    dy = endY - startY,
    amount = clamp(((x - startX) * dx + (y - startY) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return (
    (segmentSample.t = amount),
    Math.hypot(x - startX - dx * amount, y - startY - dy * amount)
  );
}
function insideEllipse(x, y, centerX, centerY, radiusX, radiusY) {
  const normalizedX = (x - centerX) / radiusX,
    normalizedY = (y - centerY) / radiusY;
  return normalizedX * normalizedX + normalizedY * normalizedY <= 1;
}
function insideCellSpot(pointX, pointY, cellSize, baseSpotRadius, spotSeed) {
  const cellCoordinateX = pointX / cellSize,
    cellCoordinateY = pointY / cellSize,
    cellColumn = Math.floor(cellCoordinateX),
    cellRow = Math.floor(cellCoordinateY),
    spotCenterFractionX = 0.25 + 0.5 * hashNoise(cellColumn, cellRow, spotSeed),
    spotCenterFractionY = 0.25 + 0.5 * hashNoise(cellColumn, cellRow, spotSeed + 11),
    spotRadiusFraction =
      (baseSpotRadius / cellSize) * (0.6 + 0.6 * hashNoise(cellColumn, cellRow, spotSeed + 23));
  return (
    (cellCoordinateX - cellColumn - spotCenterFractionX) ** 2 +
      (cellCoordinateY - cellRow - spotCenterFractionY) ** 2 <
    spotRadiusFraction * spotRadiusFraction
  );
}
const crabEyeFillColor = [14, 10, 10],
  crabEyeGlyphColor = [255, 252, 246],
  CRAB_DEFAULTS = {
    ...DEFAULT_TUNING,
    detail: 1.7,
    fog: 0.12,
    density: 1.8,
    sway: 0,
    spread: 0,
    farthest: 0.25,
    farBias: 0.7,
    grip: 3,
    separation: 400,
    trail: 1.2,
    trailFade: 0.35,
    shimmer: 0.1,
    sparkle: 0.03,
    burst: 1,
    rest: 1,
    legSpeed: 1,
    scare: 0.55,
  },
  crabShellColor = [204, 82, 52],
  crabShellHighlightColor = [232, 132, 92],
  crabShellMarkColor = [140, 46, 32],
  crabClawColor = [214, 92, 56],
  crabClawTipColor = [60, 30, 30],
  crabLegColor = [186, 72, 44],
  crabLegForwardOffsets = [0.07, -0.01, -0.08, -0.14],
  crab = {
    key: "crabs",
    label: "Crab",
    swatch: [204, 82, 52],
    defaults: CRAB_DEFAULTS,
    controls: [
      [
        "Scuttling",
        [
          {
            key: "burst",
            label: "Burst length",
            min: 0.2,
            max: 4,
            step: 0.05,
            hint: "How long each scuttle lasts.",
          },
          {
            key: "rest",
            label: "Pause length",
            min: 0,
            max: 4,
            step: 0.05,
            hint: "How long they pause between scuttles. 0 means they never stop.",
          },
          {
            key: "legSpeed",
            label: "Leg speed",
            min: 0.2,
            max: 3,
            step: 0.05,
            hint: "How fast the legs step.",
          },
          {
            key: "scare",
            label: "Scare",
            min: 0,
            max: 3,
            step: 0.05,
            hint: "How fast and far crabs bolt away when you tap near them.",
          },
        ],
      ],
    ],
    area: 7e4,
    scale: 0.8,
    speed: 95,
    trail: {
      light: [176, 146, 104],
      dark: [206, 178, 136],
    },
    create: (baseCreature) => ({
      ...baseCreature,
      running: !0,
      until: 0,
      facing: Math.random() < 0.5 ? 1 : -1,
      gait: randomRange(0, TAU),
      alarm: 0,
      fleeDir: 0,
      fleeSpeed: 0,
      fleeFrom: 0,
    }),
    enter(creature, simulation) {
      ((creature.running = !0),
        (creature.until = simulation.time + randomRange(0.3, 1.2)),
        (creature.heading = simulation.course - (creature.facing * Math.PI) / 2));
    },
    update(creature, simulation, deltaTime) {
      const tuning = simulation.tuning,
        now = simulation.time;
      now >= creature.until &&
        ((creature.running = !creature.running || tuning.rest <= 0),
        (creature.until =
          now +
          (creature.running
            ? randomRange(0.5, 1.6) * tuning.burst
            : randomRange(0.3, 1.4) * tuning.rest)));
      const cruiseSpeed = simulation.cruise(creature),
        courseHeading = simulation.heading + creature.bias * tuning.spread,
        isFleeing = now < creature.startledUntil,
        fleeProgress = isFleeing
          ? (now - creature.fleeFrom) / (creature.startledUntil - creature.fleeFrom)
          : 1,
        travelHeading = isFleeing ? creature.fleeDir : courseHeading;
      (simulation.begin(),
        isFleeing
          ? simulation.steer(
              creature,
              creature.fleeDir,
              Math.max(cruiseSpeed, creature.fleeSpeed * (1 - fleeProgress * fleeProgress)),
              8,
            )
          : simulation.steer(
              creature,
              courseHeading,
              creature.running ? cruiseSpeed : 0,
              tuning.grip * 2,
            ),
        simulation.separate(creature));
      const movementSpeed = simulation.move(
        creature,
        deltaTime,
        isFleeing ? Math.max(cruiseSpeed * 2, creature.fleeSpeed) : cruiseSpeed * 2,
      );
      simulation.passed(creature) && simulation.reenter(creature);
      const targetFacingSign =
          isFleeing &&
          Math.abs(angleDelta(creature.heading + (creature.facing * Math.PI) / 2, travelHeading)) >
            Math.PI / 2
            ? -creature.facing
            : creature.facing,
        targetBodyHeading = travelHeading - (targetFacingSign * Math.PI) / 2,
        maximumHeadingStep = (isFleeing ? 10 : 3) * deltaTime;
      ((creature.heading += Math.max(
        -maximumHeadingStep,
        Math.min(maximumHeadingStep, angleDelta(creature.heading, targetBodyHeading)),
      )),
        (creature.gait +=
          (deltaTime * movementSpeed * tuning.legSpeed) / Math.max(4, creature.span * 0.09)),
        (creature.alarm = Math.max(0, creature.alarm - deltaTime * 0.7)));
    },
    startle(creature, awayDirectionX, awayDirectionY, startleStrength, simulation) {
      const tuning = simulation.tuning;
      tuning.scare <= 0 ||
        ((creature.fleeDir = Math.atan2(awayDirectionY, awayDirectionX) + randomRange(-0.35, 0.35)),
        (creature.fleeSpeed =
          simulation.cruise(creature) * (2.5 + 3 * startleStrength) * tuning.scare),
        (creature.fleeFrom = simulation.time),
        (creature.startledUntil =
          simulation.time + (1 + 1.5 * startleStrength) * Math.sqrt(tuning.scare)),
        (creature.vx = Math.cos(creature.fleeDir) * creature.fleeSpeed),
        (creature.vy = Math.sin(creature.fleeDir) * creature.fleeSpeed),
        (creature.running = !0),
        (creature.until = creature.startledUntil + randomRange(0.3, 1)),
        (creature.alarm = 1));
    },
    draw(creature, drawing) {
      const bodySpan = creature.span,
        ink = drawing.ink,
        bodyTransform = {
          x: creature.x,
          y: creature.y,
          heading: creature.heading,
          span: bodySpan,
          depth: creature.depth,
          id: creature.id,
        },
        worldPoint = {
          x: 0,
          y: 0,
        };
      for (const legSide of [-1, 1])
        crabLegForwardOffsets.forEach((legRootForward, legIndex) => {
          const legPhase = creature.gait + legIndex * Math.PI * 0.5 + (legSide > 0 ? Math.PI : 0),
            legLift = Math.max(0, Math.sin(legPhase)),
            footForwardSwing = 0.04 * Math.cos(legPhase),
            legForwardSpread = (legIndex - 1.5) * 0.06,
            legJointForward = legRootForward + legForwardSpread * 0.6,
            legJointLateral = (0.36 - 0.03 * legLift) * legSide,
            footForward = legRootForward + legForwardSpread * 1.4 + footForwardSwing,
            footLateral = (0.52 + 0.03 * Math.cos(legPhase) - 0.06 * legLift) * legSide;
          (drawing.lineBody(
            bodyTransform,
            legRootForward,
            0.22 * legSide,
            legJointForward,
            legJointLateral,
            crabLegColor,
          ),
            drawing.lineBody(
              bodyTransform,
              legJointForward,
              legJointLateral,
              footForward,
              footLateral,
              crabLegColor,
            ),
            legLift < 0.05 &&
              Math.cos(legPhase) > 0.9 &&
              (drawing.toWorld(bodyTransform, footForward, footLateral, worldPoint),
              drawing.shed(worldPoint.x, worldPoint.y, 0.12 * creature.depth)));
        });
      const alarmLevel = creature.alarm;
      drawing.shape(bodyTransform, 0.62, (sampleForward, sampleLateral) => {
        const absoluteLateral = Math.abs(sampleLateral),
          normalizedShellForward = Math.abs(sampleForward / 0.17),
          normalizedShellLateral = absoluteLateral / 0.27,
          shellEdgeNotch =
            sampleForward > 0.06
              ? 0.06 * (0.5 + 0.5 * Math.cos(normalizedShellLateral * Math.PI * 7))
              : 0;
        if (
          Math.pow(normalizedShellForward, 2.2) + Math.pow(normalizedShellLateral, 2.4) <=
          1 - shellEdgeNotch
        )
          return insideCellSpot(sampleForward, sampleLateral, 0.05, 0.012, creature.id)
            ? setInk(ink, ...crabShellMarkColor, INK_KIND_BRIGHT_GLYPH)
            : Math.abs(absoluteLateral - 0.08) < 0.01 &&
                sampleForward > -0.08 &&
                sampleForward < 0.05
              ? setInk(ink, ...crabShellMarkColor, INK_KIND_BRIGHT_GLYPH, "|")
              : insideEllipse(sampleForward, absoluteLateral, 0.01, 0, 0.1, 0.13)
                ? setInk(ink, ...crabShellHighlightColor)
                : setInk(ink, ...crabShellColor);
        const clawArmEndForward = 0.26 + 0.07 * alarmLevel,
          clawArmEndLateral = 0.25 + 0.05 * alarmLevel;
        if (
          distanceToSegment(
            sampleForward,
            absoluteLateral,
            0.12,
            0.17,
            clawArmEndForward,
            clawArmEndLateral,
          ) < 0.034
        )
          return setInk(ink, ...crabClawColor, INK_KIND_BASE);
        const clawCenterForward = 0.34 + 0.08 * alarmLevel,
          clawCenterLateral = 0.19 + 0.04 * alarmLevel,
          clawScale = 1 + 0.15 * alarmLevel,
          clawRotation = 0.55,
          clawLocalForward =
            ((sampleForward - clawCenterForward) * Math.cos(clawRotation) -
              (absoluteLateral - clawCenterLateral) * Math.sin(clawRotation)) /
            clawScale,
          clawLocalLateral =
            ((sampleForward - clawCenterForward) * Math.sin(clawRotation) +
              (absoluteLateral - clawCenterLateral) * Math.cos(clawRotation)) /
            clawScale;
        if ((clawLocalForward / 0.09) ** 2 + (clawLocalLateral / 0.055) ** 2 <= 1) {
          const clawOpeningSlope = 0.15 + 0.55 * alarmLevel;
          return clawLocalForward > 0.02 &&
            Math.abs(clawLocalLateral) < clawOpeningSlope * (clawLocalForward - 0.02)
            ? !1
            : clawLocalForward > 0.06
              ? setInk(ink, ...crabClawTipColor, INK_KIND_BRIGHT_GLYPH)
              : setInk(ink, ...crabClawColor, INK_KIND_BASE);
        }
        return !1;
      });
      const eyeLateralOffset = Math.min(0.14, Math.max(0.06, (drawing.cw * 0.55) / bodySpan));
      for (const eyeSide of [-1, 1])
        (drawing.toWorld(bodyTransform, 0.2, eyeLateralOffset * eyeSide, worldPoint),
          drawing.spot(
            worldPoint.x,
            worldPoint.y,
            "●",
            crabEyeGlyphColor,
            crabEyeFillColor,
            creature.depth,
          ));
    },
  },
  CRANE_DEFAULTS = {
    ...DEFAULT_TUNING,
    detail: 1.7,
    density: 0.8,
    speed: 1.5,
    sway: 0,
    spread: 0,
    farthest: 0.35,
    farBias: 1.3,
    grip: 3,
    separation: 150,
    trail: 0,
    shimmer: 0.1,
    sparkle: 0.04,
    wingbeat: 1,
    glide: 1,
    foldFlap: !1,
  },
  craneWingRootLateral = 0.045,
  craneWingJointLateral = 0.25,
  craneWingTipLateral = 0.5,
  craneFeatherColor = [236, 238, 242],
  craneDarkFeatherColor = [32, 32, 38],
  craneNeckShadeColor = [78, 78, 92],
  craneCrownFillColor = [226, 36, 36],
  craneEyeFillColor = [14, 12, 16],
  craneEyeGlyphColor = [255, 252, 246],
  craneBeakColor = [196, 196, 150],
  craneRearLineColor = [60, 60, 66],
  craneWorldPoint = {
    x: 0,
    y: 0,
  },
  craneWingSample = {
    s: 0,
    q: 0,
  };
function sampleCraneWing(unfoldedForward, unfoldedLateral) {
  if (unfoldedLateral < craneWingRootLateral || unfoldedLateral > craneWingTipLateral) return !1;
  const spanFraction =
      (unfoldedLateral - craneWingRootLateral) / (craneWingTipLateral - craneWingRootLateral),
    leadingBoundaryForward = 0.12 + 0.03 * spanFraction - 0.09 * spanFraction * spanFraction;
  let rippledTrailingForward = (-0.075 + 0.03 * spanFraction) * 1.2;
  spanFraction < 0.78 &&
    (rippledTrailingForward += 0.012 * (0.5 + 0.5 * Math.cos(spanFraction * TAU * 9)));
  const trailingBoundaryForward =
    spanFraction > 0.72
      ? lerp(
          rippledTrailingForward,
          leadingBoundaryForward - 0.015,
          Math.pow((spanFraction - 0.72) / 0.28, 1.4),
        )
      : rippledTrailingForward;
  if (unfoldedForward > leadingBoundaryForward || unfoldedForward < trailingBoundaryForward)
    return !1;
  const chordFraction =
    (unfoldedForward - trailingBoundaryForward) /
    (leadingBoundaryForward - trailingBoundaryForward);
  return spanFraction > 0.78 && chordFraction < 0.92 && fract(chordFraction * 6) < 0.24
    ? !1
    : ((craneWingSample.s = spanFraction), (craneWingSample.q = chordFraction), !0);
}
const craneWingPose = {
    arm: 1,
    hand: 1,
    sweep: 0,
    lift: 0,
  },
  craneDownstrokeFraction = 0.6,
  craneUpperFlapAngle = 0.85,
  craneLowerFlapAngle = -0.6;
function setCraneUniformWingPose(creature) {
  const flapOpening = Math.pow(0.5 + 0.5 * Math.cos(creature.phase), 0.8),
    uniformWingProjection = Math.max(
      0.12,
      0.25 + 0.75 * (flapOpening * (1 - creature.glide) + creature.glide),
    );
  ((craneWingPose.arm = uniformWingProjection),
    (craneWingPose.hand = uniformWingProjection),
    (craneWingPose.sweep = 0),
    (craneWingPose.lift = 0));
}
function setCraneFoldingWingPose(creature) {
  const cycleFraction = fract(creature.phase / TAU),
    easeFlapStroke = (strokeFraction) => 0.5 - 0.5 * Math.cos(Math.PI * strokeFraction);
  let armFlapAngle, wingSweepAngle, handFoldAngle;
  if (cycleFraction < craneDownstrokeFraction) {
    const downstrokeProgress = cycleFraction / craneDownstrokeFraction;
    ((armFlapAngle = lerp(
      craneUpperFlapAngle,
      craneLowerFlapAngle,
      easeFlapStroke(downstrokeProgress),
    )),
      (wingSweepAngle = -0.12 * Math.sin(Math.PI * downstrokeProgress)),
      (handFoldAngle = 0),
      (craneWingPose.lift = Math.sin(Math.PI * downstrokeProgress)));
  } else {
    const upstrokeProgress =
      (cycleFraction - craneDownstrokeFraction) / (1 - craneDownstrokeFraction);
    ((armFlapAngle = lerp(
      craneLowerFlapAngle,
      craneUpperFlapAngle,
      easeFlapStroke(upstrokeProgress),
    )),
      (wingSweepAngle = 1.05 * Math.sin(Math.PI * upstrokeProgress)),
      (handFoldAngle = 0.45 * Math.sin(Math.PI * upstrokeProgress)),
      (craneWingPose.lift = 0));
  }
  const glideBlend = creature.glide;
  ((armFlapAngle = lerp(armFlapAngle, 0.1, glideBlend)),
    (craneWingPose.sweep = lerp(wingSweepAngle, 0, glideBlend)),
    (craneWingPose.arm = Math.cos(armFlapAngle)),
    (craneWingPose.hand = Math.max(
      0.2,
      Math.cos(armFlapAngle + Math.sign(armFlapAngle || 1) * handFoldAngle * (1 - glideBlend)),
    )),
    (craneWingPose.lift *= 1 - glideBlend));
}
const craneUnfoldedPoint = {
  u: 0,
  v: 0,
};
function unfoldCraneWingPoint(projectedForward, projectedLateral) {
  const projectedJointLateral =
      craneWingRootLateral + (craneWingJointLateral - craneWingRootLateral) * craneWingPose.arm,
    jointPivotForward = 0.03,
    jointRelativeForward = projectedForward - jointPivotForward,
    jointRelativeLateral = projectedLateral - projectedJointLateral,
    sweepCosine = Math.cos(craneWingPose.sweep),
    sweepSine = Math.sin(craneWingPose.sweep),
    unsweptLateralOffset = -jointRelativeForward * sweepSine + jointRelativeLateral * sweepCosine;
  return (
    projectedLateral <= projectedJointLateral || unsweptLateralOffset < 0
      ? ((craneUnfoldedPoint.u = projectedForward),
        (craneUnfoldedPoint.v =
          craneWingRootLateral + (projectedLateral - craneWingRootLateral) / craneWingPose.arm))
      : ((craneUnfoldedPoint.u =
          jointPivotForward +
          jointRelativeForward * sweepCosine +
          jointRelativeLateral * sweepSine),
        (craneUnfoldedPoint.v = craneWingJointLateral + unsweptLateralOffset / craneWingPose.hand)),
    craneUnfoldedPoint
  );
}
const crane = {
    key: "cranes",
    label: "Crane",
    swatch: [214, 220, 238],
    defaults: CRANE_DEFAULTS,
    controls: [
      [
        "Flight",
        [
          {
            key: "wingbeat",
            label: "Wingbeat",
            min: 0.3,
            max: 2.5,
            step: 0.05,
            hint: "How fast they flap.",
          },
          {
            key: "glide",
            label: "Glide",
            min: 0,
            max: 4,
            step: 0.05,
            hint: "How often they stop flapping and glide.",
          },
          {
            key: "foldFlap",
            label: "Folding flap",
            toggle: !0,
            hint: "Off: the wings open and close evenly from the body. On: a slow downstroke and a quick upstroke that folds the wings back at the wrist.",
          },
        ],
      ],
    ],
    area: 55e3,
    scale: 1.45,
    speed: 85,
    trail: {
      light: [150, 152, 170],
      dark: [200, 204, 226],
    },
    create: (baseCreature) => ({
      ...baseCreature,
      phase: randomRange(0, TAU),
      pace: 0.8 + 0.4 * hashNoise(baseCreature.id, 5, 9),
      glide: 0,
      glideUntil: 0,
    }),
    update(creature, simulation, deltaTime) {
      const tuning = simulation.tuning,
        now = simulation.time,
        cruiseSpeed = simulation.cruise(creature),
        courseHeading = simulation.heading + creature.bias * tuning.spread;
      (simulation.begin(),
        simulation.steer(creature, courseHeading, cruiseSpeed, tuning.grip),
        simulation.separate(creature, tuning.separation, 0.45),
        simulation.move(creature, deltaTime, cruiseSpeed * 1.6),
        simulation.passed(creature) && simulation.reenter(creature),
        simulation.face(creature, deltaTime, 2, courseHeading),
        creature.glide < 0.5 &&
          now > creature.glideUntil &&
          Math.random() < 0.25 * tuning.glide * deltaTime &&
          (creature.glideUntil = now + randomRange(1, 2.5)),
        (creature.glide +=
          ((now < creature.glideUntil ? 1 : 0) - creature.glide) * Math.min(1, deltaTime * 3)),
        (creature.phase +=
          deltaTime * TAU * 1.25 * tuning.wingbeat * creature.pace * (1 - 0.92 * creature.glide)));
    },
    draw(creature, drawing, simulation) {
      simulation.tuning.foldFlap
        ? setCraneFoldingWingPose(creature)
        : setCraneUniformWingPose(creature);
      const drawSpan = creature.span * (1 + 0.025 * craneWingPose.lift),
        ink = drawing.ink,
        bodyTransform = {
          x: creature.x,
          y: creature.y,
          heading: creature.heading,
          span: drawSpan,
          depth: creature.depth,
          id: creature.id,
        },
        neckHalfWidth = Math.max(0.018, (drawing.cw * 0.45) / drawSpan),
        headRadius = Math.max(0.032, (drawing.cw * 0.6) / drawSpan);
      for (const rearLineSide of [-1, 1])
        drawing.lineBody(
          bodyTransform,
          -0.2,
          0.014 * rearLineSide,
          -0.62,
          0.022 * rearLineSide,
          craneRearLineColor,
        );
      if (
        (drawing.lineBody(bodyTransform, 0.47, 0, 0.6, 0, craneBeakColor),
        drawing.shape(
          bodyTransform,
          0.66,
          (sampleForward, sampleLateral) => {
            const absoluteLateral = Math.abs(sampleLateral);
            if (Math.hypot(sampleForward - 0.44, absoluteLateral) < headRadius)
              return setInk(ink, ...craneDarkFeatherColor, INK_KIND_BRIGHT_GLYPH);
            if (sampleForward > 0.12 && sampleForward < 0.43 && absoluteLateral < neckHalfWidth)
              return sampleForward > 0.28
                ? setInk(ink, ...craneNeckShadeColor, INK_KIND_BRIGHT_GLYPH)
                : setInk(ink, ...craneFeatherColor);
            if (
              insideEllipse(
                sampleForward,
                absoluteLateral,
                -0.19,
                0,
                0.08,
                0.045 + 0.4 * Math.max(0, -0.12 - sampleForward) ** 1.2,
              )
            )
              return setInk(ink, ...craneFeatherColor);
            if (insideEllipse(sampleForward, absoluteLateral, 0, 0, 0.16, 0.055))
              return setInk(ink, ...craneFeatherColor);
            if (absoluteLateral <= craneWingRootLateral) return !1;
            const { u: unfoldedForward, v: unfoldedLateral } = unfoldCraneWingPoint(
              sampleForward,
              absoluteLateral,
            );
            if (!sampleCraneWing(unfoldedForward, unfoldedLateral)) return !1;
            if (craneWingSample.q < 0.42 && craneWingSample.s < 0.7)
              return setInk(ink, ...craneDarkFeatherColor, INK_KIND_BRIGHT_GLYPH);
            const wingBrightness = 0.9 + 0.1 * craneWingSample.q;
            return setInk(
              ink,
              craneFeatherColor[0] * wingBrightness,
              craneFeatherColor[1] * wingBrightness,
              craneFeatherColor[2] * wingBrightness,
              INK_KIND_BASE,
            );
          },
          {
            light: 0.82 + 0.18 * craneWingPose.arm,
          },
        ),
        drawing.toWorld(bodyTransform, 0.445, 0, craneWorldPoint),
        drawing.spot(
          craneWorldPoint.x,
          craneWorldPoint.y,
          "@",
          [255, 214, 200],
          craneCrownFillColor,
          creature.depth,
        ),
        0.064 * drawSpan >= drawing.cw * 1.2)
      ) {
        const eyeLateralOffset = Math.max(0.032, drawing.cw / drawSpan);
        for (const eyeSide of [-1, 1])
          (drawing.toWorld(bodyTransform, 0.44, eyeLateralOffset * eyeSide, craneWorldPoint),
            drawing.spot(
              craneWorldPoint.x,
              craneWorldPoint.y,
              "●",
              craneEyeGlyphColor,
              craneEyeFillColor,
              creature.depth,
            ));
      }
    },
  },
  TRAIL_LEVELS = 6,
  THEME_PALETTES = {
    light: {
      background: [246, 243, 236],
      grid: [30, 34, 60, 0.07],
      trailAlpha: 0.7,
      ink: [42, 42, 59],
    },
    dark: {
      background: [6, 7, 12],
      grid: [255, 255, 255, 0.055],
      trailAlpha: 0.85,
      ink: [150, 160, 200],
    },
  },
  BASE_GLYPHS = ".:;+=*%#",
  BRIGHT_GLYPHS = "#%@",
  DARK_GLYPHS = "o*",
  CONTRAST_GLYPHS = "8#@",
  GLYPH_ONLY_RAMP = ".:+*",
  DENSE_EDGE_GLYPHS = ":;",
  SPARSE_EDGE_GLYPHS = ".',`",
  SPARKLE_COLORS = [
    [255, 255, 255],
    [228, 246, 255],
    [200, 244, 255],
  ],
  CELL_EMPTY = 0,
  CELL_SOLID = 1,
  CELL_GLYPH = 2,
  CELL_SUBSAMPLE_OFFSETS = [0.25, 0.3, 0.75, 0.3, 0.25, 0.72, 0.75, 0.72];
function hueRotationMatrix(degrees) {
  const cosine = Math.cos((degrees * Math.PI) / 180),
    sine = Math.sin((degrees * Math.PI) / 180);
  return [
    0.213 + cosine * 0.787 - sine * 0.213,
    0.715 - cosine * 0.715 - sine * 0.715,
    0.072 - cosine * 0.072 + sine * 0.928,
    0.213 - cosine * 0.213 + sine * 0.143,
    0.715 + cosine * 0.285 + sine * 0.14,
    0.072 - cosine * 0.072 - sine * 0.283,
    0.213 - cosine * 0.213 - sine * 0.787,
    0.715 - cosine * 0.715 + sine * 0.715,
    0.072 + cosine * 0.928 + sine * 0.072,
  ];
}
function drawGrid(
  context,
  width,
  height,
  cellWidth,
  cellHeight,
  pixelRatio,
  strokeStyle = "rgba(30,34,60,0.07)",
) {
  (context.setTransform(1, 0, 0, 1, 0, 0),
    (context.strokeStyle = strokeStyle),
    (context.lineWidth = 1),
    context.beginPath());
  for (let columnIndex = 0; columnIndex <= Math.ceil(width / cellWidth); columnIndex++) {
    const pixelX = Math.round(columnIndex * cellWidth * pixelRatio) + 0.5;
    (context.moveTo(pixelX, 0), context.lineTo(pixelX, height * pixelRatio));
  }
  for (let rowIndex = 0; rowIndex <= Math.ceil(height / cellHeight); rowIndex++) {
    const pixelY = Math.round(rowIndex * cellHeight * pixelRatio) + 0.5;
    (context.moveTo(0, pixelY), context.lineTo(width * pixelRatio, pixelY));
  }
  context.stroke();
}
const rgbCss = (red, green, blue) =>
    `rgb(${clamp(Math.round(red), 0, 255)},${clamp(Math.round(green), 0, 255)},${clamp(Math.round(blue), 0, 255)})`,
  packRgb = (red, green, blue) =>
    (clamp(Math.round(red), 0, 255) << 16) |
    (clamp(Math.round(green), 0, 255) << 8) |
    clamp(Math.round(blue), 0, 255);
function lineGlyph(angle) {
  let normalizedAngle = angle % Math.PI;
  return (
    normalizedAngle < 0 && (normalizedAngle += Math.PI),
    normalizedAngle < Math.PI / 8 || normalizedAngle >= (7 * Math.PI) / 8
      ? "-"
      : normalizedAngle < (3 * Math.PI) / 8
        ? "\\"
        : normalizedAngle < (5 * Math.PI) / 8
          ? "|"
          : "/"
  );
}
class DrawingPen {
  constructor(renderer) {
    defineField(this, "ink", {
      r: 0,
      g: 0,
      b: 0,
      kind: 0,
      glyphs: null,
      au: 0,
      av: 0,
    });
    defineField(this, "t", 0);
    defineField(this, "theme", "light");
    defineField(this, "a", {
      x: 0,
      y: 0,
    });
    defineField(this, "b", {
      x: 0,
      y: 0,
    });
    this.r = renderer;
  }
  get cw() {
    return this.r.cw;
  }
  get ch() {
    return this.r.ch;
  }
  get cols() {
    return this.r.cols;
  }
  get rows() {
    return this.r.rows;
  }
  get contrast() {
    return this.r.palette.ink;
  }
  toWorld(bodyTransform, localForward, localLateral, outputPoint) {
    const headingCosine = Math.cos(bodyTransform.heading),
      headingSine = Math.sin(bodyTransform.heading);
    return (
      (outputPoint.x =
        bodyTransform.x +
        (localForward * headingCosine - localLateral * headingSine) * bodyTransform.span),
      (outputPoint.y =
        bodyTransform.y +
        (localForward * headingSine + localLateral * headingCosine) * bodyTransform.span),
      outputPoint
    );
  }
  fogFor(depth) {
    return (1 - depth) * this.r.tuning.fog;
  }
  shape(bodyTransform, radiusFactor, sampleBody, drawOptions = {}) {
    this.r.shape(bodyTransform, radiusFactor, sampleBody, drawOptions);
  }
  line(startX, startY, endX, endY, lineColor, depth, endGlyph, lineFog = this.fogFor(depth)) {
    this.r.line(startX, startY, endX, endY, lineColor, lineFog, endGlyph);
  }
  lineBody(bodyTransform, startForward, startLateral, endForward, endLateral, lineColor, endGlyph) {
    const worldStart = this.toWorld(bodyTransform, startForward, startLateral, this.a),
      worldEnd = this.toWorld(bodyTransform, endForward, endLateral, this.b);
    this.r.line(
      worldStart.x,
      worldStart.y,
      worldEnd.x,
      worldEnd.y,
      lineColor,
      this.fogFor(bodyTransform.depth),
      endGlyph,
    );
  }
  dot(worldX, worldY, glyph, glyphColor, depth, dotFog = this.fogFor(depth)) {
    this.r.dot(worldX, worldY, glyph, glyphColor, dotFog);
  }
  spot(worldX, worldY, glyph, glyphColor, fillColor, depth) {
    this.r.spot(worldX, worldY, glyph, glyphColor, fillColor, this.fogFor(depth));
  }
  shed(worldX, worldY, energyAmount) {
    this.r.shed(worldX, worldY, energyAmount);
  }
  cellIndex(worldX, worldY) {
    return this.r.cellIndex(worldX, worldY);
  }
}
class AsciiRenderer {
  constructor(canvas, tuning) {
    this.frameProcessor = null;
    defineField(this, "cw", 12);
    defineField(this, "ch", 18);
    defineField(this, "cols", 0);
    defineField(this, "rows", 0);
    defineField(this, "palette", THEME_PALETTES.light);
    defineField(this, "pen", new DrawingPen(this));
    defineField(this, "ctx");
    defineField(this, "bg");
    defineField(this, "dpr", 1);
    defineField(this, "width", 0);
    defineField(this, "height", 0);
    defineField(this, "fontFamily", "ui-monospace, Menlo, monospace");
    defineField(this, "theme", "light");
    defineField(this, "animal", null);
    defineField(this, "energy", new Float32Array(0));
    defineField(this, "energyTmp", new Float32Array(0));
    defineField(this, "trailStyles", []);
    defineField(this, "hue", hueRotationMatrix(0));
    defineField(this, "hueOn", !1);
    defineField(this, "cellFlag", new Uint8Array(0));
    defineField(this, "cellFill", new Uint32Array(0));
    defineField(this, "cellColor", new Uint32Array(0));
    defineField(this, "cellGlyph", new Uint16Array(0));
    ((this.canvas = canvas), (this.tuning = tuning));
    const context = canvas.getContext("2d", {
      alpha: !1,
    });
    if (!context) throw new Error("2D canvas unavailable");
    ((this.ctx = context), (this.bg = document.createElement("canvas")), this.setTheme("light"));
  }
  setFontFamily(fontFamily) {
    fontFamily && (this.fontFamily = fontFamily);
  }
  setTheme(themeName) {
    ((this.theme = themeName),
      (this.pen.theme = themeName),
      (this.palette = THEME_PALETTES[themeName]),
      this.restyle());
  }
  setAnimal(animalDefinition, animalTuning) {
    ((this.animal = animalDefinition),
      (this.tuning = animalTuning),
      this.energy.fill(0),
      this.restyle());
  }
  restyle() {
    var styledAnimal;
    const themePalette = this.palette,
      trailColor =
        ((styledAnimal = this.animal) == null ? void 0 : styledAnimal.trail[this.theme]) ??
        themePalette.ink;
    ((this.hue = hueRotationMatrix(this.tuning.hueShift)),
      (this.hueOn = this.tuning.hueShift % 360 !== 0));
    const [trailRed, trailGreen, trailBlue] = this.turn(
      trailColor[0],
      trailColor[1],
      trailColor[2],
    );
    this.trailStyles = [];
    for (let trailLevel = 0; trailLevel < TRAIL_LEVELS; trailLevel++)
      this.trailStyles.push(
        `rgba(${trailRed},${trailGreen},${trailBlue},${((themePalette.trailAlpha * (trailLevel + 1)) / TRAIL_LEVELS).toFixed(3)})`,
      );
    this.paintBackground();
  }
  turn(red, green, blue) {
    if (!this.hueOn) return [red, green, blue];
    const rotationMatrix = this.hue;
    return [
      rotationMatrix[0] * red + rotationMatrix[1] * green + rotationMatrix[2] * blue,
      rotationMatrix[3] * red + rotationMatrix[4] * green + rotationMatrix[5] * blue,
      rotationMatrix[6] * red + rotationMatrix[7] * green + rotationMatrix[8] * blue,
    ];
  }
  fade(red, green, blue, fogAmount) {
    const [backgroundRed, backgroundGreen, backgroundBlue] = this.palette.background;
    return packRgb(
      red + (backgroundRed - red) * fogAmount,
      green + (backgroundGreen - green) * fogAmount,
      blue + (backgroundBlue - blue) * fogAmount,
    );
  }
  resize(viewportWidth, viewportHeight, pixelRatio) {
    const previousColumns = this.cols,
      previousRows = this.rows;
    ((this.width = viewportWidth),
      (this.height = viewportHeight),
      (this.dpr = pixelRatio),
      (this.cw = clamp(Math.round(viewportWidth / 124 / this.tuning.detail), 5, 24)),
      (this.ch = Math.round(this.cw * 1.45)),
      (this.cols = Math.ceil(viewportWidth / this.cw)),
      (this.rows = Math.ceil(viewportHeight / this.ch)),
      (this.canvas.width = Math.round(viewportWidth * pixelRatio)),
      (this.canvas.height = Math.round(viewportHeight * pixelRatio)),
      (this.bg.width = this.canvas.width),
      (this.bg.height = this.canvas.height));
    const cellCount = this.cols * this.rows;
    ((this.cols !== previousColumns || this.rows !== previousRows) &&
      ((this.energy = new Float32Array(cellCount)),
      (this.energyTmp = new Float32Array(cellCount)),
      (this.cellFlag = new Uint8Array(cellCount)),
      (this.cellFill = new Uint32Array(cellCount)),
      (this.cellColor = new Uint32Array(cellCount)),
      (this.cellGlyph = new Uint16Array(cellCount))),
      this.paintBackground());
  }
  paintBackground() {
    const backgroundContext = this.bg.getContext("2d");
    if (!backgroundContext) return;
    const {
      width: viewportWidth,
      height: viewportHeight,
      dpr: pixelRatio,
      cw: cellWidth,
      ch: cellHeight,
    } = this;
    (backgroundContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0),
      (backgroundContext.fillStyle = rgbCss(...this.palette.background)),
      backgroundContext.fillRect(0, 0, viewportWidth, viewportHeight));
    const [gridRed, gridGreen, gridBlue, gridAlpha] = this.palette.grid;
    drawGrid(
      backgroundContext,
      viewportWidth,
      viewportHeight,
      cellWidth,
      cellHeight,
      pixelRatio,
      `rgba(${gridRed},${gridGreen},${gridBlue},${(gridAlpha * this.tuning.grid).toFixed(3)})`,
    );
  }
  render(flock, deltaTime) {
    const { ctx: context, dpr: pixelRatio, cols: columnCount, ch: cellHeight } = this;
    if (columnCount === 0) return;
    this.pen.t = flock.time;
    for (const trailEvent of flock.events)
      this.stamp(trailEvent.x, trailEvent.y, trailEvent.radius, trailEvent.amount);
    ((flock.events.length = 0), this.diffuse(deltaTime), this.cellFlag.fill(CELL_EMPTY));
    const animalDefinition = flock.animal;
    if (animalDefinition.drawAll) animalDefinition.drawAll(flock, this.pen);
    else if (animalDefinition.draw)
      for (const drawnCreature of flock.creatures)
        animalDefinition.draw(drawnCreature, this.pen, flock);
    (context.setTransform(1, 0, 0, 1, 0, 0),
      context.drawImage(this.bg, 0, 0),
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0),
      this.drawTrail(flock.time),
      (context.font = `600 ${Math.round(cellHeight * 0.74)}px ${this.fontFamily}`),
      (context.textAlign = "center"),
      (context.textBaseline = "middle"),
      this.drawCells());
    this.frameProcessor?.();
  }
  cellIndex(worldX, worldY) {
    const columnIndex = Math.floor(worldX / this.cw),
      rowIndex = Math.floor(worldY / this.ch);
    return columnIndex < 0 || rowIndex < 0 || columnIndex >= this.cols || rowIndex >= this.rows
      ? -1
      : rowIndex * this.cols + columnIndex;
  }
  shed(worldX, worldY, energyAmount) {
    const targetCell = this.cellIndex(worldX, worldY);
    targetCell >= 0 &&
      (this.energy[targetCell] = Math.min(
        1.6,
        this.energy[targetCell] + energyAmount * this.tuning.trail,
      ));
  }
  stamp(worldX, worldY, radiusCells, energyAmount) {
    const trailEnergy = this.energy,
      centerColumn = Math.floor(worldX / this.cw),
      centerRow = Math.floor(worldY / this.ch);
    for (let stampRow = centerRow - radiusCells; stampRow <= centerRow + radiusCells; stampRow++)
      for (
        let stampColumn = centerColumn - radiusCells;
        stampColumn <= centerColumn + radiusCells;
        stampColumn++
      ) {
        if (stampColumn < 0 || stampRow < 0 || stampColumn >= this.cols || stampRow >= this.rows)
          continue;
        const stampDistance = Math.hypot(stampColumn - centerColumn, (stampRow - centerRow) * 1.4);
        if (stampDistance > radiusCells + 0.5) continue;
        const stampCell = stampRow * this.cols + stampColumn;
        trailEnergy[stampCell] = Math.min(
          1.6,
          trailEnergy[stampCell] + energyAmount * (1 - stampDistance / (radiusCells + 1)),
        );
      }
  }
  diffuse(deltaTime) {
    const {
        cols: columnCount,
        rows: rowCount,
        energy: sourceEnergy,
        energyTmp: targetEnergy,
      } = this,
      decayFactor = Math.exp(-deltaTime * this.tuning.trailFade);
    for (let diffusionRow = 0; diffusionRow < rowCount; diffusionRow++)
      for (let diffusionColumn = 0; diffusionColumn < columnCount; diffusionColumn++) {
        const diffusionCell = diffusionRow * columnCount + diffusionColumn,
          leftEnergy =
            diffusionColumn > 0 ? sourceEnergy[diffusionCell - 1] : sourceEnergy[diffusionCell],
          rightEnergy =
            diffusionColumn < columnCount - 1
              ? sourceEnergy[diffusionCell + 1]
              : sourceEnergy[diffusionCell],
          upperEnergy =
            diffusionRow > 0
              ? sourceEnergy[diffusionCell - columnCount]
              : sourceEnergy[diffusionCell],
          lowerEnergy =
            diffusionRow < rowCount - 1
              ? sourceEnergy[diffusionCell + columnCount]
              : sourceEnergy[diffusionCell];
        targetEnergy[diffusionCell] =
          (sourceEnergy[diffusionCell] * 4 + leftEnergy + rightEnergy + upperEnergy + lowerEnergy) *
          0.125 *
          decayFactor;
      }
    ((this.energy = targetEnergy), (this.energyTmp = sourceEnergy));
  }
  drawTrail(renderTime) {
    const {
        ctx: context,
        cols: columnCount,
        cw: cellWidth,
        ch: cellHeight,
        energy: trailEnergy,
        cellFlag: cellFlags,
      } = this,
      baseMarkSize = Math.max(2, Math.round(cellWidth * 0.19));
    for (let trailLevel = 0; trailLevel < TRAIL_LEVELS; trailLevel++) {
      context.fillStyle = this.trailStyles[trailLevel];
      for (let trailCell = 0; trailCell < trailEnergy.length; trailCell++) {
        const cellEnergy = trailEnergy[trailCell];
        if (cellEnergy < 0.12 || cellFlags[trailCell] === CELL_SOLID) continue;
        const markColumn = trailCell % columnCount,
          markRow = (trailCell / columnCount) | 0,
          twinkleFactor =
            0.75 + 0.25 * Math.sin(renderTime * 5 + hashNoise(markColumn, markRow, 3) * 40);
        if (
          clamp(
            Math.floor(cellEnergy * twinkleFactor * 4 * TRAIL_LEVELS) - 1,
            0,
            TRAIL_LEVELS - 1,
          ) !== trailLevel
        )
          continue;
        const markSize = cellEnergy > 0.6 ? baseMarkSize + 1 : baseMarkSize;
        context.fillRect(
          Math.round(markColumn * cellWidth + cellWidth * 0.5 - markSize / 2),
          Math.round(markRow * cellHeight + cellHeight * 0.6 - markSize / 2),
          markSize,
          markSize,
        );
      }
    }
  }
  probe(sampleBody, bodyTransform, headingCosine, headingSine, worldX, worldY) {
    const sampleInk = this.pen.ink,
      relativeX = worldX - bodyTransform.x,
      relativeY = worldY - bodyTransform.y,
      localForward = (relativeX * headingCosine + relativeY * headingSine) / bodyTransform.span,
      localLateral = (relativeY * headingCosine - relativeX * headingSine) / bodyTransform.span;
    return (
      (sampleInk.glyphs = null),
      (sampleInk.au = localForward),
      (sampleInk.av = localLateral),
      sampleBody(localForward, localLateral, worldX, worldY)
    );
  }
  shape(
    bodyTransform,
    radiusFactor,
    sampleBody,
    {
      light: surfaceLight = 1,
      tilt: surfaceTilt = 0,
      fog: depthFog = (1 - bodyTransform.depth) * this.tuning.fog,
    },
  ) {
    const {
        cellFlag: cellFlags,
        cellFill: fillColors,
        cellColor: glyphColors,
        cellGlyph: glyphCodes,
        cw: cellWidth,
        ch: cellHeight,
        cols: columnCount,
        rows: rowCount,
      } = this,
      sampleInk = this.pen.ink,
      renderTime = this.pen.t,
      { shimmer: shimmerAmount, sparkle: sparkleAmount } = this.tuning,
      bodySpan = bodyTransform.span,
      headingCosine = Math.cos(bodyTransform.heading),
      headingSine = Math.sin(bodyTransform.heading),
      worldRadius = radiusFactor * bodySpan,
      firstColumn = Math.max(0, Math.floor((bodyTransform.x - worldRadius) / cellWidth)),
      lastColumn = Math.min(
        columnCount - 1,
        Math.floor((bodyTransform.x + worldRadius) / cellWidth),
      ),
      firstRow = Math.max(0, Math.floor((bodyTransform.y - worldRadius) / cellHeight)),
      lastRow = Math.min(rowCount - 1, Math.floor((bodyTransform.y + worldRadius) / cellHeight));
    for (let sampleRow = firstRow; sampleRow <= lastRow; sampleRow++)
      for (let sampleColumn = firstColumn; sampleColumn <= lastColumn; sampleColumn++) {
        const cellOriginX = sampleColumn * cellWidth,
          cellOriginY = sampleRow * cellHeight,
          centerHit = this.probe(
            sampleBody,
            bodyTransform,
            headingCosine,
            headingSine,
            cellOriginX + cellWidth / 2,
            cellOriginY + cellHeight / 2,
          );
        let acceptedSamples = centerHit ? 1 : 0,
          sampleRed = sampleInk.r,
          sampleGreen = sampleInk.g,
          sampleBlue = sampleInk.b;
        const inkKind = sampleInk.kind,
          customGlyphs = sampleInk.glyphs,
          inkForward = sampleInk.au,
          inkLateral = sampleInk.av;
        for (
          let subsampleOffset = 0;
          subsampleOffset < CELL_SUBSAMPLE_OFFSETS.length;
          subsampleOffset += 2
        )
          this.probe(
            sampleBody,
            bodyTransform,
            headingCosine,
            headingSine,
            cellOriginX + CELL_SUBSAMPLE_OFFSETS[subsampleOffset] * cellWidth,
            cellOriginY + CELL_SUBSAMPLE_OFFSETS[subsampleOffset + 1] * cellHeight,
          ) &&
            (acceptedSamples === 0 &&
              ((sampleRed = sampleInk.r), (sampleGreen = sampleInk.g), (sampleBlue = sampleInk.b)),
            acceptedSamples++);
        if (acceptedSamples === 0) continue;
        const coverage = acceptedSamples / 5,
          outputCell = sampleRow * columnCount + sampleColumn,
          isSolidSample = centerHit && coverage >= 0.6;
        if (!isSolidSample && cellFlags[outputCell] === CELL_SOLID) continue;
        [sampleRed, sampleGreen, sampleBlue] = this.turn(sampleRed, sampleGreen, sampleBlue);
        let brightnessFactor =
          surfaceLight *
          (1 + (hashNoise(sampleColumn, sampleRow, Math.floor(renderTime * 6)) - 0.5) * 0.06);
        (isSolidSample &&
          inkKind === INK_KIND_SHIMMER &&
          (brightnessFactor *=
            1 -
            0.4 * shimmerAmount +
            shimmerAmount *
              Math.sin(
                renderTime * 2.2 +
                  inkForward * 9 +
                  inkLateral * 6 +
                  surfaceTilt +
                  bodyTransform.heading * 2,
              )),
          (sampleRed *= brightnessFactor),
          (sampleGreen *= brightnessFactor),
          (sampleBlue *= brightnessFactor));
        const stableCellHash =
          (hashNoise(
            Math.round((inkForward * bodySpan) / (cellWidth * 0.9)),
            Math.round((inkLateral * bodySpan) / (cellWidth * 0.9)),
            bodyTransform.id,
          ) *
            4294967295) >>>
          0;
        if (!isSolidSample) {
          const edgeGlyphSet = coverage >= 0.5 ? DENSE_EDGE_GLYPHS : SPARSE_EDGE_GLYPHS;
          ((cellFlags[outputCell] = CELL_GLYPH),
            (glyphColors[outputCell] = this.fade(
              sampleRed,
              sampleGreen,
              sampleBlue,
              Math.min(1, depthFog + 0.55 - 0.45 * coverage),
            )),
            (glyphCodes[outputCell] = edgeGlyphSet.charCodeAt(
              (stableCellHash >>> 8) % edgeGlyphSet.length,
            )));
          continue;
        }
        if (inkKind === INK_KIND_GLYPH_ONLY) {
          if (cellFlags[outputCell] === CELL_SOLID) continue;
          const sampleLuminance = (0.3 * sampleRed + 0.59 * sampleGreen + 0.11 * sampleBlue) / 255,
            glyphOnlySet = customGlyphs ?? GLYPH_ONLY_RAMP;
          ((cellFlags[outputCell] = CELL_GLYPH),
            (glyphColors[outputCell] = this.fade(sampleRed, sampleGreen, sampleBlue, depthFog)),
            (glyphCodes[outputCell] = glyphOnlySet.charCodeAt(
              customGlyphs
                ? (stableCellHash >>> 8) % glyphOnlySet.length
                : clamp(
                    Math.floor(sampleLuminance * glyphOnlySet.length),
                    0,
                    glyphOnlySet.length - 1,
                  ),
            )));
          continue;
        }
        cellFlags[outputCell] = CELL_SOLID;
        const sparkleHash = hashNoise(
          stableCellHash,
          Math.floor(renderTime * 2.4 + (stableCellHash % 997) / 97),
          7,
        );
        let glyphSet, glyphRed, glyphGreen, glyphBlue;
        if (inkKind === INK_KIND_FADED_FILL) {
          ((fillColors[outputCell] = this.fade(
            sampleRed,
            sampleGreen,
            sampleBlue,
            Math.min(1, 0.62 + depthFog * 0.38),
          )),
            (glyphSet = customGlyphs ?? BASE_GLYPHS),
            (glyphColors[outputCell] = this.fade(sampleRed, sampleGreen, sampleBlue, depthFog)),
            (glyphCodes[outputCell] = glyphSet.charCodeAt(
              (stableCellHash >>> 8) % glyphSet.length,
            )),
            sparkleHash < sparkleAmount &&
              (glyphColors[outputCell] = packRgb(
                ...SPARKLE_COLORS[stableCellHash % SPARKLE_COLORS.length],
              )));
          continue;
        }
        if (inkKind === INK_KIND_GLOW) {
          ((fillColors[outputCell] = this.fade(
            sampleRed * 0.58,
            sampleGreen * 0.58,
            sampleBlue * 0.58,
            depthFog,
          )),
            (glyphSet = customGlyphs ?? ".:*"),
            (glyphColors[outputCell] =
              sparkleHash < sparkleAmount
                ? packRgb(...SPARKLE_COLORS[stableCellHash % SPARKLE_COLORS.length])
                : this.fade(
                    Math.min(255, sampleRed * 1.05 + 50),
                    Math.min(255, sampleGreen * 1.05 + 50),
                    Math.min(255, sampleBlue * 1.05 + 50),
                    depthFog,
                  )),
            (glyphCodes[outputCell] = glyphSet.charCodeAt(
              (stableCellHash >>> 8) % glyphSet.length,
            )));
          continue;
        }
        const packedFill = this.fade(sampleRed, sampleGreen, sampleBlue, depthFog);
        fillColors[outputCell] = packedFill;
        const fillRed = packedFill >>> 16,
          fillGreen = (packedFill >>> 8) & 255,
          fillBlue = packedFill & 255;
        inkKind === INK_KIND_CONTRAST_GLYPH
          ? ((glyphSet = customGlyphs ?? CONTRAST_GLYPHS),
            ([glyphRed, glyphGreen, glyphBlue] = [
              fillRed * 1.6 + 44,
              fillGreen * 1.6 + 40,
              fillBlue * 1.6 + 36,
            ]))
          : inkKind === INK_KIND_BRIGHT_GLYPH
            ? ((glyphSet = customGlyphs ?? BRIGHT_GLYPHS),
              ([glyphRed, glyphGreen, glyphBlue] = [
                fillRed * 1.7 + 34,
                fillGreen * 1.7 + 30,
                fillBlue * 1.7 + 30,
              ]))
            : inkKind === INK_KIND_DARK_GLYPH
              ? ((glyphSet = customGlyphs ?? DARK_GLYPHS),
                ([glyphRed, glyphGreen, glyphBlue] = [
                  fillRed * 0.4,
                  fillGreen * 0.4,
                  fillBlue * 0.4,
                ]))
              : ((glyphSet = customGlyphs ?? BASE_GLYPHS),
                ([glyphRed, glyphGreen, glyphBlue] = [
                  fillRed * 0.42,
                  fillGreen * 0.42,
                  fillBlue * 0.42,
                ]));
        let selectedGlyphCode;
        if (customGlyphs || (inkKind !== INK_KIND_BASE && inkKind !== INK_KIND_SHIMMER))
          selectedGlyphCode = glyphSet.charCodeAt((stableCellHash >>> 8) % glyphSet.length);
        else {
          const fillLuminance = (0.3 * fillRed + 0.59 * fillGreen + 0.11 * fillBlue) / 255,
            glyphIndexJitter = ((stableCellHash >>> 4) % 3) - 1;
          selectedGlyphCode = glyphSet.charCodeAt(
            clamp(
              Math.floor((1 - fillLuminance) * (glyphSet.length - 0.01)) + glyphIndexJitter,
              0,
              glyphSet.length - 1,
            ),
          );
        }
        glyphCodes[outputCell] = selectedGlyphCode;
        const sparkleProbability =
          inkKind === INK_KIND_SHIMMER
            ? sparkleAmount
            : inkKind === INK_KIND_BASE
              ? sparkleAmount / 3
              : 0;
        glyphColors[outputCell] =
          sparkleHash < sparkleProbability
            ? packRgb(...SPARKLE_COLORS[stableCellHash % SPARKLE_COLORS.length])
            : packRgb(glyphRed, glyphGreen, glyphBlue);
      }
  }
  line(startX, startY, endX, endY, lineColor, lineFog, endGlyph) {
    const {
        cellFlag: cellFlags,
        cellColor: glyphColors,
        cellGlyph: glyphCodes,
        cw: cellWidth,
      } = this,
      [turnedRed, turnedGreen, turnedBlue] = this.turn(lineColor[0], lineColor[1], lineColor[2]),
      packedColor = this.fade(turnedRed, turnedGreen, turnedBlue, lineFog),
      directionGlyphCode = lineGlyph(Math.atan2(endY - startY, endX - startX)).charCodeAt(0),
      stepCount = Math.max(
        1,
        Math.ceil(Math.hypot(endX - startX, endY - startY) / (cellWidth * 0.5)),
      );
    let lastDrawnCell = -1;
    for (let lineStep = 1; lineStep <= stepCount; lineStep++) {
      const lineCell = this.cellIndex(
        startX + ((endX - startX) * lineStep) / stepCount,
        startY + ((endY - startY) * lineStep) / stepCount,
      );
      lineCell < 0 ||
        cellFlags[lineCell] === CELL_SOLID ||
        ((cellFlags[lineCell] = CELL_GLYPH),
        (glyphColors[lineCell] = packedColor),
        (glyphCodes[lineCell] = directionGlyphCode),
        (lastDrawnCell = lineCell));
    }
    endGlyph && lastDrawnCell >= 0 && (glyphCodes[lastDrawnCell] = endGlyph.charCodeAt(0));
  }
  dot(worldX, worldY, glyph, glyphColor, dotFog) {
    const dotCell = this.cellIndex(worldX, worldY);
    if (dotCell < 0 || this.cellFlag[dotCell] === CELL_SOLID) return;
    const [turnedRed, turnedGreen, turnedBlue] = this.turn(
      glyphColor[0],
      glyphColor[1],
      glyphColor[2],
    );
    ((this.cellFlag[dotCell] = CELL_GLYPH),
      (this.cellColor[dotCell] = this.fade(turnedRed, turnedGreen, turnedBlue, dotFog)),
      (this.cellGlyph[dotCell] = glyph.charCodeAt(0)));
  }
  spot(worldX, worldY, glyph, glyphColor, fillColor, spotFog) {
    const spotCell = this.cellIndex(worldX, worldY);
    if (spotCell < 0) return;
    const [glyphRed, glyphGreen, glyphBlue] = this.turn(
        glyphColor[0],
        glyphColor[1],
        glyphColor[2],
      ),
      [fillRed, fillGreen, fillBlue] = this.turn(fillColor[0], fillColor[1], fillColor[2]);
    ((this.cellFlag[spotCell] = CELL_SOLID),
      (this.cellFill[spotCell] = this.fade(fillRed, fillGreen, fillBlue, spotFog)),
      (this.cellColor[spotCell] = this.fade(glyphRed, glyphGreen, glyphBlue, spotFog)),
      (this.cellGlyph[spotCell] = glyph.charCodeAt(0)));
  }
  drawCells() {
    const {
        ctx: context,
        cols: columnCount,
        rows: rowCount,
        cw: cellWidth,
        ch: cellHeight,
        cellFlag: cellFlags,
        cellFill: fillColors,
        cellColor: glyphColors,
        cellGlyph: glyphCodes,
      } = this,
      cellCount = columnCount * rowCount;
    for (let drawCell = 0; drawCell < cellCount; drawCell++) {
      const cellFlag = cellFlags[drawCell];
      if (!cellFlag) continue;
      const cellOriginX = (drawCell % columnCount) * cellWidth,
        cellOriginY = ((drawCell / columnCount) | 0) * cellHeight;
      if (cellFlag === CELL_SOLID) {
        const packedFill = fillColors[drawCell];
        ((context.fillStyle = rgbCss(
          packedFill >>> 16,
          (packedFill >>> 8) & 255,
          packedFill & 255,
        )),
          context.fillRect(cellOriginX + 1, cellOriginY + 1, cellWidth - 1, cellHeight - 1));
      }
      const packedGlyph = glyphColors[drawCell];
      ((context.fillStyle = rgbCss(
        packedGlyph >>> 16,
        (packedGlyph >>> 8) & 255,
        packedGlyph & 255,
      )),
        context.fillText(
          String.fromCharCode(glyphCodes[drawCell]),
          cellOriginX + cellWidth / 2,
          cellOriginY + cellHeight / 2 + 1,
        ));
    }
  }
}
const DRAGONFLY_DEFAULTS = {
    ...DEFAULT_TUNING,
    fog: 0.26,
    density: 2.1,
    sway: 0,
    spread: 0,
    farthest: 0.32,
    farBias: 3,
    grip: 5,
    separation: 720,
    trail: 0.6,
    trailFade: 1.2,
    sparkle: 0.18,
    hover: 1.3,
    cruising: 0.5,
    dart: 1.5,
    wingbeat: 1,
  },
  DRAGONFLY_WING_A_GEOMETRY = {
    u: 0.11,
    v: 0.02,
    angle: 0.08,
    length: 0.5,
    width: 0.062,
    broad: 0,
  },
  DRAGONFLY_WING_B_GEOMETRY = {
    u: 0.06,
    v: 0.02,
    angle: -0.05,
    length: 0.48,
    width: 0.07,
    broad: 0.5,
  },
  dragonflyWingSampleScratch = {
    s: 0,
    x: 0,
  };
function sampleDragonflyWing(wingGeometry, wingSampleX, wingSampleY) {
  const wingDeltaX = wingSampleX - wingGeometry.u,
    wingDeltaY = wingSampleY - wingGeometry.v,
    wingAngleSin = Math.sin(wingGeometry.angle),
    wingAngleCos = Math.cos(wingGeometry.angle),
    wingLengthFraction =
      (wingDeltaX * wingAngleSin + wingDeltaY * wingAngleCos) / wingGeometry.length;
  if (wingLengthFraction < 0 || wingLengthFraction > 1) return !1;
  const wingCrossDistance = wingDeltaX * wingAngleCos - wingDeltaY * wingAngleSin,
    wingHalfWidth =
      wingGeometry.width *
      Math.pow(Math.sin(Math.PI * (0.1 + 0.9 * wingLengthFraction)), 0.45) *
      (1 + wingGeometry.broad * (1 - wingLengthFraction) * (1 - wingLengthFraction));
  return Math.abs(wingCrossDistance) > wingHalfWidth
    ? !1
    : ((dragonflyWingSampleScratch.s = wingLengthFraction),
      (dragonflyWingSampleScratch.x = wingCrossDistance / wingHalfWidth),
      !0);
}
const DRAGONFLY_BODY_GREEN = [50, 220, 120],
  DRAGONFLY_EYE_BACKGROUND = [240, 240, 232],
  DRAGONFLY_EYE_FOREGROUND = [10, 10, 12],
  dragonflyEyeWorldScratch = {
    x: 0,
    y: 0,
  },
  DRAGONFLY_OVAL_LIGHT = [96, 232, 130],
  DRAGONFLY_OVAL_DARK = [28, 70, 44],
  DRAGONFLY_FORWARD_LINE_COLOR = [40, 60, 44],
  DRAGONFLY_ABDOMEN_DARK = [24, 72, 46],
  DRAGONFLY_ABDOMEN_HIGHLIGHT = [200, 255, 220],
  DRAGONFLY_ABDOMEN_TIP_COLOR = [18, 40, 28],
  DRAGONFLY_WING_POSITIVE_EDGE_COLOR = [236, 168, 70],
  DRAGONFLY_WING_PALE_COLOR = [226, 236, 214],
  DRAGONFLY_WING_ROOT_COLOR = [90, 220, 140],
  DRAGONFLY_WING_DISTAL_MARK_COLOR = [176, 70, 40],
  DRAGONFLY_WING_SPARKLE_COLOR = [255, 255, 255],
  dragonfly = {
    key: "dragonflies",
    label: "Dragonfly",
    swatch: DRAGONFLY_BODY_GREEN,
    defaults: DRAGONFLY_DEFAULTS,
    hide: ["shimmer"],
    controls: [
      [
        "Flight",
        [
          {
            key: "hover",
            label: "Hover time",
            min: 0.1,
            max: 4,
            step: 0.05,
            hint: "How long they hang in place, on average. Each hover varies a lot: mostly brief, now and then a long one.",
          },
          {
            key: "cruising",
            label: "Cruising",
            min: 0,
            max: 1,
            step: 0.01,
            hint: "How often they fly on along the course for a few seconds instead of stopping to hover. Higher means fewer hovers.",
          },
          {
            key: "dart",
            label: "Dart speed",
            min: 0.2,
            max: 3,
            step: 0.05,
            hint: "How fast each dart is.",
          },
          {
            key: "wingbeat",
            label: "Wingbeat",
            min: 0.2,
            max: 2,
            step: 0.05,
            hint: "How fast the wings flicker.",
          },
        ],
      ],
    ],
    area: 15e4,
    scale: 2.1,
    speed: 70,
    trail: {
      light: [40, 160, 100],
      dark: [140, 255, 190],
    },
    create: (dragonflyBaseState) => ({
      ...dragonflyBaseState,
      phase: randomRange(0, TAU),
      mode: "hover",
      until: 0,
      aim: 0,
    }),
    enter(dragonflyState, flightContext) {
      ((dragonflyState.mode = "hover"),
        (dragonflyState.until = flightContext.time + randomRange(0, 0.6)),
        (dragonflyState.aim = flightContext.course));
    },
    update(dragonflyState, flightContext, flightDeltaSeconds) {
      const flightTuning = flightContext.tuning,
        flightTime = flightContext.time,
        flightCruiseSpeed = flightContext.cruise(dragonflyState);
      if (flightTime >= dragonflyState.until) {
        const previousFlightMode = dragonflyState.mode,
          nextFlightMode =
            previousFlightMode === "hover"
              ? "dart"
              : previousFlightMode === "dart"
                ? Math.random() < flightTuning.cruising
                  ? "cruise"
                  : "hover"
                : Math.random() < 0.35
                  ? "dart"
                  : "hover";
        ((dragonflyState.mode = nextFlightMode),
          nextFlightMode === "dart"
            ? ((dragonflyState.until = flightTime + randomRange(0.15, 0.45)),
              previousFlightMode === "cruise" &&
                (dragonflyState.aim =
                  dragonflyState.heading + randomRange(-0.4, 0.4) * (flightTuning.spread + 0.2)))
            : nextFlightMode === "cruise"
              ? ((dragonflyState.until = flightTime + randomRange(1.2, 4.5)),
                (dragonflyState.aim =
                  flightContext.heading +
                  dragonflyState.bias * flightTuning.spread +
                  randomRange(-0.5, 0.5) * flightTuning.spread))
              : ((dragonflyState.until =
                  flightTime +
                  Math.min(3, Math.max(0.15, -Math.log(1 - Math.random()) * 0.7)) *
                    flightTuning.hover),
                (dragonflyState.aim =
                  flightContext.heading +
                  dragonflyState.bias * flightTuning.spread * 0.5 +
                  randomRange(-1, 1) * flightTuning.spread * 1.6)));
      }
      const flightAccelerationScratch = flightContext.begin();
      (dragonflyState.mode === "dart"
        ? flightContext.steer(
            dragonflyState,
            dragonflyState.aim,
            flightCruiseSpeed * 4 * flightTuning.dart,
            10,
          )
        : dragonflyState.mode === "cruise"
          ? ((dragonflyState.aim += randomRange(-1, 1) * flightDeltaSeconds * 1.2),
            (dragonflyState.aim +=
              (flightContext.heading +
                dragonflyState.bias * flightTuning.spread -
                dragonflyState.aim) *
              Math.min(1, flightDeltaSeconds * 0.8)),
            flightContext.steer(dragonflyState, dragonflyState.aim, flightCruiseSpeed * 1.8, 3))
          : (flightContext.steer(
              dragonflyState,
              flightContext.heading,
              flightCruiseSpeed * 0.25,
              4 * flightTuning.grip,
            ),
            (flightAccelerationScratch.x += Math.cos(flightTime * 3 + dragonflyState.id) * 40),
            (flightAccelerationScratch.y +=
              Math.sin(flightTime * 4.3 + dragonflyState.id * 2) * 40)),
        flightContext.separate(dragonflyState),
        flightContext.move(
          dragonflyState,
          flightDeltaSeconds,
          flightCruiseSpeed * 4.5 * flightTuning.dart,
        ),
        flightContext.passed(dragonflyState) && flightContext.reenter(dragonflyState),
        dragonflyState.mode === "cruise"
          ? flightContext.face(dragonflyState, flightDeltaSeconds, 4)
          : flightContext.face(
              dragonflyState,
              flightDeltaSeconds,
              dragonflyState.mode === "dart" ? 14 : 2.5,
              dragonflyState.aim,
            ),
        (dragonflyState.phase += flightDeltaSeconds * TAU * 7 * flightTuning.wingbeat));
    },
    startle(dragonflyState, e, s, startleStrength, flightContext) {
      ((dragonflyState.mode = "dart"),
        (dragonflyState.aim =
          flightContext.heading + dragonflyState.bias * flightContext.tuning.spread),
        (dragonflyState.until = flightContext.time + 0.25 + 0.3 * startleStrength),
        (dragonflyState.startledUntil = dragonflyState.until));
    },
    draw: (dragonflyState, dragonflyDrawContext) =>
      drawDragonfly(dragonflyState, dragonflyDrawContext),
  };
function drawDragonfly(dragonflyState, dragonflyDrawContext) {
  const dragonflySpan = dragonflyState.span,
    dragonflyBodyFrame = {
      x: dragonflyState.x,
      y: dragonflyState.y,
      heading: dragonflyState.heading,
      span: dragonflySpan,
      depth: dragonflyState.depth,
      id: dragonflyState.id,
    },
    dragonflyInkScratch = dragonflyDrawContext.ink,
    wingAProjectionScale = 0.86 + 0.14 * Math.cos(dragonflyState.phase),
    wingBProjectionScale = 0.86 + 0.14 * Math.cos(dragonflyState.phase + 1.7),
    abdomenMinHalfWidthPixels = dragonflyDrawContext.cw * 0.38,
    wingSparkleLengthFraction = fract(dragonflyState.phase / TAU),
    wingSparkleTimeBucket = Math.floor(dragonflyDrawContext.t * 24);
  for (const forwardLineSide of [-1, 1])
    (dragonflyDrawContext.lineBody(
      dragonflyBodyFrame,
      0.14,
      0.03 * forwardLineSide,
      0.2,
      0.07 * forwardLineSide,
      DRAGONFLY_FORWARD_LINE_COLOR,
    ),
      dragonflyDrawContext.lineBody(
        dragonflyBodyFrame,
        0.1,
        0.03 * forwardLineSide,
        0.12,
        0.08 * forwardLineSide,
        DRAGONFLY_FORWARD_LINE_COLOR,
      ));
  if (
    (dragonflyDrawContext.shape(
      dragonflyBodyFrame,
      0.74,
      (dragonflyBodyX, dragonflyBodyY) => {
        const dragonflyAbsBodyY = Math.abs(dragonflyBodyY),
          ovalNormalizedX = (dragonflyBodyX - 0.12) / 0.07,
          ovalNormalizedY = dragonflyAbsBodyY / 0.046;
        if (ovalNormalizedX * ovalNormalizedX + ovalNormalizedY * ovalNormalizedY <= 1)
          return setInk(
            dragonflyInkScratch,
            ...(fract((dragonflyBodyX + dragonflyAbsBodyY) * 22) < 0.5
              ? DRAGONFLY_OVAL_LIGHT
              : DRAGONFLY_OVAL_DARK),
            INK_KIND_GLOW,
            "#8",
          );
        if (dragonflyBodyX < 0.06 && dragonflyBodyX > -0.74) {
          const abdomenHalfWidth = Math.max(
            0.017 - 0.006 * ((0.06 - dragonflyBodyX) / 0.8),
            abdomenMinHalfWidthPixels / dragonflySpan,
          );
          if (dragonflyAbsBodyY <= abdomenHalfWidth) {
            if (dragonflyBodyX < -0.66)
              return setInk(
                dragonflyInkScratch,
                ...DRAGONFLY_ABDOMEN_TIP_COLOR,
                INK_KIND_BRIGHT_GLYPH,
              );
            const abdomenBandFraction = fract(dragonflyBodyX * 20);
            return abdomenBandFraction < 0.1
              ? setInk(dragonflyInkScratch, ...DRAGONFLY_ABDOMEN_HIGHLIGHT, INK_KIND_GLOW, "-")
              : abdomenBandFraction < 0.45
                ? setInk(dragonflyInkScratch, ...DRAGONFLY_BODY_GREEN, INK_KIND_GLOW, "=")
                : setInk(dragonflyInkScratch, ...DRAGONFLY_ABDOMEN_DARK, INK_KIND_GLOW, ":=");
          }
        }
        for (const [sampledWingGeometry, sampledWingProjectionScale] of [
          [DRAGONFLY_WING_A_GEOMETRY, wingAProjectionScale],
          [DRAGONFLY_WING_B_GEOMETRY, wingBProjectionScale],
        ]) {
          if (
            !sampleDragonflyWing(
              sampledWingGeometry,
              dragonflyBodyX,
              dragonflyAbsBodyY / sampledWingProjectionScale,
            )
          )
            continue;
          const sampledWingSide = dragonflyBodyY >= 0 ? 1 : -1,
            wingLengthGlyph = lineGlyph(
              dragonflyState.heading +
                Math.atan2(
                  sampledWingSide * Math.cos(sampledWingGeometry.angle),
                  Math.sin(sampledWingGeometry.angle),
                ),
            ),
            wingCrossGlyph = lineGlyph(
              dragonflyState.heading +
                Math.atan2(
                  -sampledWingSide * Math.sin(sampledWingGeometry.angle),
                  Math.cos(sampledWingGeometry.angle),
                ),
            ),
            { s: sampledWingLengthFraction, x: sampledWingNormalizedCross } =
              dragonflyWingSampleScratch;
          if (
            sampledWingLengthFraction > 0.82 &&
            sampledWingLengthFraction < 0.9 &&
            sampledWingNormalizedCross > 0.35
          )
            return setInk(
              dragonflyInkScratch,
              ...DRAGONFLY_WING_DISTAL_MARK_COLOR,
              INK_KIND_GLOW,
              "#",
            );
          if (sampledWingNormalizedCross > 0.72)
            return setInk(
              dragonflyInkScratch,
              ...DRAGONFLY_WING_POSITIVE_EDGE_COLOR,
              INK_KIND_GLYPH_ONLY,
              wingLengthGlyph,
            );
          if (
            Math.abs(sampledWingLengthFraction - wingSparkleLengthFraction) < 0.05 &&
            hashNoise(
              Math.round(dragonflyBodyX * 60),
              Math.round(dragonflyBodyY * 60),
              wingSparkleTimeBucket,
            ) > 0.45
          )
            return setInk(
              dragonflyInkScratch,
              ...DRAGONFLY_WING_SPARKLE_COLOR,
              INK_KIND_GLYPH_ONLY,
              "*+",
            );
          const isLongitudinalWingLine =
              Math.abs(sampledWingNormalizedCross + 0.15) < 0.09 ||
              Math.abs(sampledWingNormalizedCross - 0.35) < 0.07 ||
              sampledWingNormalizedCross < -0.85 ||
              sampledWingLengthFraction > 0.97,
            isTransverseWingBand = fract(sampledWingLengthFraction * 9) < 0.09;
          return isLongitudinalWingLine
            ? setInk(
                dragonflyInkScratch,
                ...DRAGONFLY_WING_PALE_COLOR,
                INK_KIND_GLYPH_ONLY,
                isTransverseWingBand ? "+" : wingLengthGlyph,
              )
            : isTransverseWingBand
              ? setInk(
                  dragonflyInkScratch,
                  ...DRAGONFLY_WING_PALE_COLOR,
                  INK_KIND_GLYPH_ONLY,
                  wingCrossGlyph,
                )
              : sampledWingLengthFraction < 0.18
                ? setInk(
                    dragonflyInkScratch,
                    ...DRAGONFLY_WING_ROOT_COLOR,
                    INK_KIND_FADED_FILL,
                    ".",
                  )
                : hashNoise(
                    Math.round(dragonflyBodyX * 50),
                    Math.round(dragonflyBodyY * 50),
                    dragonflyState.id,
                  ) > 0.6 &&
                  setInk(
                    dragonflyInkScratch,
                    ...DRAGONFLY_WING_PALE_COLOR,
                    INK_KIND_GLYPH_ONLY,
                    ".",
                  );
        }
        return !1;
      },
      {
        light: 0.92 + 0.08 * wingAProjectionScale,
      },
    ),
    0.068 * dragonflySpan >= dragonflyDrawContext.cw)
  )
    for (const dragonflyEyeSide of [-1, 1])
      (dragonflyDrawContext.toWorld(
        dragonflyBodyFrame,
        0.2,
        0.034 * dragonflyEyeSide,
        dragonflyEyeWorldScratch,
      ),
        dragonflyDrawContext.spot(
          dragonflyEyeWorldScratch.x,
          dragonflyEyeWorldScratch.y,
          "●",
          DRAGONFLY_EYE_FOREGROUND,
          DRAGONFLY_EYE_BACKGROUND,
          dragonflyState.depth,
        ));
  dragonflyState.mode === "dart" &&
    dragonflyDrawContext.shed(dragonflyState.x, dragonflyState.y, 0.06 * dragonflyState.depth);
}
const FROG_DEFAULTS = {
    ...DEFAULT_TUNING,
    fog: 0,
    size: 1.2,
    density: 1.3,
    sway: 0,
    spread: 0,
    farthest: 0.35,
    farBias: 1.4,
    separation: 450,
    trail: 3.45,
    trailFade: 0.4,
    shimmer: 0.15,
    sparkle: 0.05,
    hop: 1,
    leap: 0.45,
    height: 1,
  },
  FROG_BODY_COLOR = [104, 184, 76],
  FROG_LIMB_BASE_COLOR = [92, 164, 66],
  FROG_BODY_SPOT_CORE_COLOR = [30, 70, 30],
  FROG_BODY_SPOT_RING_COLOR = [190, 222, 130],
  FROG_BODY_SIDE_STRIPE_COLOR = [206, 226, 150],
  FROG_LIMB_BAND_COLOR = [36, 80, 32],
  FROG_OPEN_EYE_BACKGROUND = [240, 240, 228],
  FROG_OPEN_EYE_FOREGROUND = [16, 16, 12],
  FROG_CLOSED_EYE_FOREGROUND = [20, 30, 16],
  FROG_TERMINAL_LIMB_COLOR = [120, 190, 90],
  FROG_REAR_LIMB_REST_POINTS = [
    [-0.16, 0.11],
    [0, 0.22],
    [-0.19, 0.25],
    [-0.04, 0.31],
  ],
  FROG_REAR_LIMB_EXTENDED_POINTS = [
    [-0.17, 0.09],
    [-0.38, 0.15],
    [-0.56, 0.13],
    [-0.68, 0.15],
  ],
  FROG_REAR_LIMB_RADII = [0.056, 0.04, 0.026],
  FROG_FRONT_LIMB_REST_POINTS = [
    [0.06, 0.1],
    [0.09, 0.19],
    [0.18, 0.2],
  ],
  FROG_FRONT_LIMB_EARLY_LEAP_POINTS = [
    [0.06, 0.1],
    [0.02, 0.16],
    [-0.06, 0.15],
  ],
  FROG_FRONT_LIMB_LATE_LEAP_POINTS = [
    [0.08, 0.11],
    [0.16, 0.19],
    [0.27, 0.19],
  ],
  FROG_FRONT_LIMB_RADII = [0.028, 0.022],
  FROG_EYE_LOCAL_POINT = [0.18, 0.1],
  interpolateFrogLimbPoints = (sourceLimbPoints, targetLimbPoints, limbPoseFraction) =>
    sourceLimbPoints.map(([sourceLimbX, sourceLimbY], limbPointIndex) => [
      lerp(sourceLimbX, targetLimbPoints[limbPointIndex][0], limbPoseFraction),
      lerp(sourceLimbY, targetLimbPoints[limbPointIndex][1], limbPoseFraction),
    ]);
function frogBodyHalfWidthAt(frogProfileX, frontBodyWidthScale) {
  const rearEllipseHalfWidth =
    0.155 * Math.sqrt(Math.max(0, 1 - ((frogProfileX + 0.1) / 0.18) ** 2));
  let frontEllipseHalfWidth =
    0.15 * frontBodyWidthScale * Math.sqrt(Math.max(0, 1 - ((frogProfileX - 0.12) / 0.18) ** 2));
  return (
    frogProfileX > 0.18 && (frontEllipseHalfWidth *= 1 - 0.5 * ((frogProfileX - 0.18) / 0.12) ** 2),
    Math.max(rearEllipseHalfWidth, frontEllipseHalfWidth)
  );
}
function insideTaperedPolyline(limbPolylinePoints, limbSegmentRadii, limbProbeX, limbProbeY) {
  for (
    let limbSegmentIndex = 0;
    limbSegmentIndex < limbPolylinePoints.length - 1;
    limbSegmentIndex++
  ) {
    const [limbSegmentStartX, limbSegmentStartY] = limbPolylinePoints[limbSegmentIndex],
      [limbSegmentEndX, limbSegmentEndY] = limbPolylinePoints[limbSegmentIndex + 1];
    if (
      distanceToSegment(
        limbProbeX,
        limbProbeY,
        limbSegmentStartX,
        limbSegmentStartY,
        limbSegmentEndX,
        limbSegmentEndY,
      ) <=
      limbSegmentRadii[limbSegmentIndex] * (1 - 0.25 * segmentSample.t)
    )
      return (
        (segmentSample.t = (limbSegmentIndex + segmentSample.t) / (limbPolylinePoints.length - 1)),
        !0
      );
  }
  return !1;
}
const frogEyeWorldScratch = {
    x: 0,
    y: 0,
  },
  FROG_COURSE_TURN_LIMIT = 0.35,
  FROG_LANDING_DISTANCE_FACTORS = [1, 0.8, 1.2, 0.65, 1.35],
  frog = {
    key: "frogs",
    label: "Frog",
    swatch: [104, 184, 76],
    defaults: FROG_DEFAULTS,
    hide: ["grip"],
    controls: [
      [
        "Leaping",
        [
          {
            key: "hop",
            label: "How often",
            min: 0.2,
            max: 4,
            step: 0.05,
            hint: "How often they leap.",
          },
          {
            key: "leap",
            label: "Leap length",
            min: 0.3,
            max: 2.5,
            step: 0.05,
            hint: "How far each leap goes.",
          },
          {
            key: "height",
            label: "Leap height",
            min: 0,
            max: 2.5,
            step: 0.05,
            hint: "How high each leap arcs: they draw bigger at the top and the shadow slides further away.",
          },
        ],
      ],
    ],
    area: 75e3,
    scale: 0.95,
    speed: 80,
    trail: {
      light: [80, 150, 170],
      dark: [110, 200, 220],
    },
    create: (frogBaseState) => ({
      ...frogBaseState,
      leaping: !1,
      until: 0,
      aim: 0,
      s: 0,
      dur: 0.5,
      fromX: 0,
      fromY: 0,
      toX: 0,
      toY: 0,
    }),
    enter(frogState, leapContext) {
      ((frogState.leaping = !1),
        (frogState.s = 0),
        (frogState.vx = 0),
        (frogState.vy = 0),
        (frogState.aim = leapContext.heading + frogState.bias * leapContext.tuning.spread),
        (frogState.heading = frogState.aim),
        (frogState.until = leapContext.time + randomRange(0, 1.5)));
    },
    update(frogState, leapContext, leapDeltaSeconds) {
      const leapTuning = leapContext.tuning,
        leapTime = leapContext.time;
      if (!frogState.leaping) {
        ((frogState.vx = 0),
          (frogState.vy = 0),
          leapContext.face(frogState, leapDeltaSeconds, 2.5, frogState.aim),
          leapTime >= frogState.until && beginFrogLeap(frogState, leapContext, frogState.aim, 1));
        return;
      }
      if (((frogState.s += leapDeltaSeconds / frogState.dur), frogState.s >= 1)) {
        ((frogState.leaping = !1),
          (frogState.x = frogState.toX),
          (frogState.y = frogState.toY),
          (frogState.vx = 0),
          (frogState.vy = 0),
          (frogState.until =
            leapTime + randomRange(0.5, 2.2) / (leapTuning.hop * leapTuning.speed)),
          (frogState.aim =
            leapContext.heading + (frogState.bias + randomRange(-0.7, 0.7)) * leapTuning.spread),
          leapContext.events.push({
            x: frogState.x,
            y: frogState.y,
            radius: 2,
            amount: 0.7 * frogState.depth * leapTuning.trail,
          }),
          leapContext.passed(frogState) && leapContext.reenter(frogState));
        return;
      }
      ((frogState.x = lerp(frogState.fromX, frogState.toX, frogState.s)),
        (frogState.y = lerp(frogState.fromY, frogState.toY, frogState.s)));
    },
    startle(frogState, startleAwayX, startleAwayY, startleStrength, leapContext) {
      frogState.leaping ||
        (beginFrogLeap(
          frogState,
          leapContext,
          Math.atan2(startleAwayY, startleAwayX),
          1 + startleStrength,
          !1,
        ),
        (frogState.startledUntil = leapContext.time + frogState.dur));
    },
    draw: (frogState, frogDrawContext, frogSimulationContext) =>
      drawFrog(frogState, frogDrawContext, frogSimulationContext),
  };
function beginFrogLeap(
  frogState,
  leapContext,
  leapHeading,
  leapDistanceMultiplier,
  useCourseAndSeparation = !0,
) {
  const leapTuning = leapContext.tuning;
  useCourseAndSeparation &&
    (leapHeading =
      leapContext.heading +
      clamp(
        angleDelta(leapContext.heading, leapHeading),
        -FROG_COURSE_TURN_LIMIT,
        FROG_COURSE_TURN_LIMIT,
      ));
  const leapDirectionX = Math.cos(leapHeading),
    leapDirectionY = Math.sin(leapHeading),
    initialLeapDistance =
      frogState.span *
      randomRange(2.4, 3.6) *
      leapTuning.leap *
      leapTuning.speed *
      leapDistanceMultiplier;
  let selectedLeapDistance = initialLeapDistance;
  if (useCourseAndSeparation && leapTuning.separation > 0) {
    let bestLandingClearance = -1;
    for (const landingDistanceFactor of FROG_LANDING_DISTANCE_FACTORS) {
      const candidateLandingX =
          frogState.x + leapDirectionX * initialLeapDistance * landingDistanceFactor,
        candidateLandingY =
          frogState.y + leapDirectionY * initialLeapDistance * landingDistanceFactor;
      let candidateLandingClearance = 1 / 0;
      for (const landingNeighborState of leapContext.creatures) {
        if (
          landingNeighborState === frogState ||
          Math.abs(landingNeighborState.depth - frogState.depth) > 0.2
        )
          continue;
        const neighborLandingX = landingNeighborState.leaping
            ? landingNeighborState.toX
            : landingNeighborState.x,
          neighborLandingY = landingNeighborState.leaping
            ? landingNeighborState.toY
            : landingNeighborState.y;
        candidateLandingClearance = Math.min(
          candidateLandingClearance,
          Math.hypot(candidateLandingX - neighborLandingX, candidateLandingY - neighborLandingY) /
            (frogState.span + landingNeighborState.span),
        );
      }
      if (
        (candidateLandingClearance > bestLandingClearance &&
          ((bestLandingClearance = candidateLandingClearance),
          (selectedLeapDistance = initialLeapDistance * landingDistanceFactor)),
        candidateLandingClearance >= 0.6 * (leapTuning.separation / 300))
      )
        break;
    }
  }
  ((frogState.leaping = !0),
    (frogState.s = 0),
    (frogState.dur =
      randomRange(0.42, 0.55) *
      Math.sqrt(leapTuning.leap) *
      (leapDistanceMultiplier > 1 ? 0.8 : 1)),
    (frogState.heading = leapHeading),
    (frogState.fromX = frogState.x),
    (frogState.fromY = frogState.y),
    (frogState.toX = frogState.x + leapDirectionX * selectedLeapDistance),
    (frogState.toY = frogState.y + leapDirectionY * selectedLeapDistance),
    (frogState.vx = (frogState.toX - frogState.fromX) / frogState.dur),
    (frogState.vy = (frogState.toY - frogState.fromY) / frogState.dur));
}
function drawFrog(frogState, frogDrawContext, frogSimulationContext) {
  const frogDrawTuning = frogSimulationContext.tuning,
    drawLeapFraction = frogState.leaping ? frogState.s : 0,
    visualLeapHeight = 4 * drawLeapFraction * (1 - drawLeapFraction) * frogDrawTuning.height,
    frogDrawSpan = frogState.span * (1 + 0.35 * visualLeapHeight),
    frogBodyFrame = {
      x: frogState.x,
      y: frogState.y,
      heading: frogState.heading,
      span: frogDrawSpan,
      depth: frogState.depth,
      id: frogState.id,
    },
    frogInkScratch = frogDrawContext.ink,
    rearLimbExtensionFraction = frogState.leaping
      ? smoothstep(0, 0.16, drawLeapFraction) * (1 - smoothstep(0.72, 1, drawLeapFraction))
      : 0,
    rearLimbPosePoints = interpolateFrogLimbPoints(
      FROG_REAR_LIMB_REST_POINTS,
      FROG_REAR_LIMB_EXTENDED_POINTS,
      rearLimbExtensionFraction,
    ),
    frontLimbPosePoints = frogState.leaping
      ? drawLeapFraction < 0.6
        ? interpolateFrogLimbPoints(
            FROG_FRONT_LIMB_REST_POINTS,
            FROG_FRONT_LIMB_EARLY_LEAP_POINTS,
            smoothstep(0, 0.2, drawLeapFraction),
          )
        : interpolateFrogLimbPoints(
            FROG_FRONT_LIMB_EARLY_LEAP_POINTS,
            FROG_FRONT_LIMB_LATE_LEAP_POINTS,
            smoothstep(0.6, 0.95, drawLeapFraction),
          )
      : FROG_FRONT_LIMB_REST_POINTS,
    restBreathingWidthScale = frogState.leaping
      ? 1
      : 1 + 0.045 * Math.sin(frogDrawContext.t * 6 + frogState.id),
    isFrogEyeClosed =
      !frogState.leaping && fract(frogDrawContext.t * 0.21 + frogState.id * 0.37) < 0.035;
  for (const frogToeSide of [-1, 1]) {
    const drawFrogToeFan = (toePreviousPoint, toeRootPoint, toeCount, toeLength, toeFanAngle) => {
      const toeBaseHeading = Math.atan2(
        toeRootPoint[1] - toePreviousPoint[1],
        toeRootPoint[0] - toePreviousPoint[0],
      );
      for (let toeIndex = 0; toeIndex < toeCount; toeIndex++) {
        const toeHeading = toeBaseHeading + (toeIndex / (toeCount - 1) - 0.5) * toeFanAngle;
        frogDrawContext.lineBody(
          frogBodyFrame,
          toeRootPoint[0],
          toeRootPoint[1] * frogToeSide,
          toeRootPoint[0] + Math.cos(toeHeading) * toeLength,
          (toeRootPoint[1] + Math.sin(toeHeading) * toeLength) * frogToeSide,
          FROG_TERMINAL_LIMB_COLOR,
        );
      }
    };
    (drawFrogToeFan(rearLimbPosePoints[2], rearLimbPosePoints[3], 4, 0.075, 1.2),
      drawFrogToeFan(frontLimbPosePoints[1], frontLimbPosePoints[2], 3, 0.045, 1.1));
  }
  frogDrawContext.shape(
    frogBodyFrame,
    0.9,
    (frogBodyX, frogBodyY) => {
      const frogAbsBodyY = Math.abs(frogBodyY),
        sampledFrogBodyHalfWidth = frogBodyHalfWidthAt(frogBodyX, restBreathingWidthScale);
      if (frogAbsBodyY <= sampledFrogBodyHalfWidth && frogBodyX > -0.29 && frogBodyX < 0.3) {
        if (Math.abs(frogAbsBodyY - 0.11) < 0.012 && frogBodyX > -0.22 && frogBodyX < 0.14)
          return setInk(frogInkScratch, ...FROG_BODY_SIDE_STRIPE_COLOR, INK_KIND_GLOW);
        if (frogBodyX < 0.1) {
          if (insideCellSpot(frogBodyX, frogBodyY, 0.085, 0.024, frogState.id))
            return setInk(frogInkScratch, ...FROG_BODY_SPOT_CORE_COLOR, INK_KIND_BRIGHT_GLYPH);
          if (insideCellSpot(frogBodyX, frogBodyY, 0.085, 0.036, frogState.id))
            return setInk(frogInkScratch, ...FROG_BODY_SPOT_RING_COLOR, INK_KIND_GLOW);
        }
        const frogBodyColorScale =
          0.9 + 0.2 * (1 - frogAbsBodyY / Math.max(sampledFrogBodyHalfWidth, 0.001));
        return setInk(
          frogInkScratch,
          FROG_BODY_COLOR[0] * frogBodyColorScale,
          FROG_BODY_COLOR[1] * frogBodyColorScale,
          FROG_BODY_COLOR[2] * frogBodyColorScale,
          INK_KIND_GLOW,
        );
      }
      const [rearLimbTipX, rearLimbTipY] = rearLimbPosePoints[3],
        [rearLimbPreviousX, rearLimbPreviousY] = rearLimbPosePoints[2],
        rearLimbTerminalHeading = Math.atan2(
          rearLimbTipY - rearLimbPreviousY,
          rearLimbTipX - rearLimbPreviousX,
        ),
        rearTipRelativeAngle =
          Math.atan2(frogAbsBodyY - rearLimbTipY, frogBodyX - rearLimbTipX) -
          rearLimbTerminalHeading;
      return Math.hypot(frogBodyX - rearLimbTipX, frogAbsBodyY - rearLimbTipY) < 0.06 &&
        Math.abs(Math.atan2(Math.sin(rearTipRelativeAngle), Math.cos(rearTipRelativeAngle))) < 0.5
        ? setInk(frogInkScratch, ...FROG_TERMINAL_LIMB_COLOR, INK_KIND_FADED_FILL, ".")
        : insideTaperedPolyline(
              rearLimbPosePoints,
              FROG_REAR_LIMB_RADII,
              frogBodyX,
              frogAbsBodyY,
            ) ||
            insideTaperedPolyline(
              frontLimbPosePoints,
              FROG_FRONT_LIMB_RADII,
              frogBodyX,
              frogAbsBodyY,
            )
          ? fract(segmentSample.t * 4.5) < 0.3
            ? setInk(frogInkScratch, ...FROG_LIMB_BAND_COLOR, INK_KIND_BRIGHT_GLYPH)
            : setInk(frogInkScratch, ...FROG_LIMB_BASE_COLOR, INK_KIND_GLOW)
          : !1;
    },
    {
      light: 1 + 0.15 * visualLeapHeight,
    },
  );
  for (const frogEyeSide of [-1, 1])
    (frogDrawContext.toWorld(
      frogBodyFrame,
      FROG_EYE_LOCAL_POINT[0],
      FROG_EYE_LOCAL_POINT[1] * frogEyeSide,
      frogEyeWorldScratch,
    ),
      isFrogEyeClosed
        ? frogDrawContext.spot(
            frogEyeWorldScratch.x,
            frogEyeWorldScratch.y,
            "-",
            FROG_CLOSED_EYE_FOREGROUND,
            FROG_BODY_COLOR,
            frogState.depth,
          )
        : frogDrawContext.spot(
            frogEyeWorldScratch.x,
            frogEyeWorldScratch.y,
            "●",
            FROG_OPEN_EYE_FOREGROUND,
            FROG_OPEN_EYE_BACKGROUND,
            frogState.depth,
          ));
}
const JELLYFISH_DEFAULTS = {
    ...DEFAULT_TUNING,
    speed: 1.05,
    sway: 0.04,
    spread: 0.08,
    farthest: 0.3,
    farBias: 1.4,
    grip: 1.4,
    trail: 0.8,
    trailFade: 0.6,
    sparkle: 0.1,
    pulseRate: 1,
    pulsePower: 1,
    pulseGlow: 1,
    tentacles: 1,
  },
  jellyfishBellLightRgb = [255, 168, 230],
  jellyfishBellBaseRgb = [232, 56, 182],
  jellyfishAccentRgb = [255, 200, 240],
  jellyfishRimRgb = [255, 214, 244],
  jellyfishSpeckleRgb = [255, 240, 250],
  jellyfishArmFrillRgb = [255, 214, 240],
  jellyfishArmCoreRgb = [204, 56, 172],
  jellyfishTentacleRgb = [232, 100, 204],
  jellyfishParticleRgb = [255, 170, 226],
  JELLYFISH_PARTICLE_AREA = 6e3,
  jellyfishWorldScratchA = {
    x: 0,
    y: 0,
  },
  jellyfishWorldScratchB = {
    x: 0,
    y: 0,
  },
  mixJellyfishRgb = (startRgb, endRgb, blendFraction) => [
    startRgb[0] + (endRgb[0] - startRgb[0]) * blendFraction,
    startRgb[1] + (endRgb[1] - startRgb[1]) * blendFraction,
    startRgb[2] + (endRgb[2] - startRgb[2]) * blendFraction,
  ],
  jellyfish = {
    key: "jellyfish",
    label: "Jellyfish",
    swatch: [232, 56, 182],
    defaults: JELLYFISH_DEFAULTS,
    hide: ["shimmer"],
    controls: [
      [
        "Swimming",
        [
          {
            key: "pulseRate",
            label: "Pulse rate",
            min: 0.2,
            max: 3,
            step: 0.05,
            hint: "How often the bell pulses.",
          },
          {
            key: "pulsePower",
            label: "Pulse power",
            min: 0.2,
            max: 3,
            step: 0.05,
            hint: "How far each pulse pushes it forward.",
          },
          {
            key: "pulseGlow",
            label: "Pulse glow",
            min: 0,
            max: 3,
            step: 0.05,
            hint: "How much the bell lights up on each pulse. 0 turns it off.",
          },
          {
            key: "tentacles",
            label: "Arm length",
            min: 0,
            max: 2.5,
            step: 0.05,
            hint: "Length of the frilly arms and the thin tentacles.",
          },
        ],
      ],
    ],
    area: 95e3,
    scale: 1.6,
    speed: 55,
    trail: {
      light: [200, 80, 170],
      dark: [255, 130, 214],
    },
    create: (jellyfishSeed) => ({
      ...jellyfishSeed,
      phase: randomRange(0, TAU),
      squeeze: 0,
      turn: 0,
    }),
    update(jellyfishState, jellyfishFlock, deltaSeconds) {
      const jellyfishTuning = jellyfishFlock.tuning;
      jellyfishState.phase +=
        deltaSeconds * TAU * 0.6 * jellyfishTuning.pulseRate * (0.9 + 0.2 * jellyfishState.roll);
      const pulseCycle = fract(jellyfishState.phase / TAU);
      jellyfishState.squeeze =
        pulseCycle < 0.22 ? smoothstep(0, 0.22, pulseCycle) : 1 - smoothstep(0.22, 1, pulseCycle);
      const targetHeading = jellyfishFlock.heading + jellyfishState.bias * jellyfishTuning.spread,
        previousHeading = jellyfishState.heading;
      ((jellyfishState.heading += clamp(
        angleDelta(jellyfishState.heading, targetHeading),
        -0.6 * jellyfishTuning.grip * deltaSeconds,
        0.6 * jellyfishTuning.grip * deltaSeconds,
      )),
        (jellyfishState.turn +=
          (angleDelta(previousHeading, jellyfishState.heading) / deltaSeconds -
            jellyfishState.turn) *
          Math.min(1, deltaSeconds * 3)));
      const cruiseSpeed = jellyfishFlock.cruise(jellyfishState),
        acceleration = jellyfishFlock.begin(),
        pulseThrust = pulseCycle < 0.22 ? 6.2 * cruiseSpeed * jellyfishTuning.pulsePower : 0;
      ((acceleration.x += Math.cos(jellyfishState.heading) * pulseThrust - jellyfishState.vx * 1.4),
        (acceleration.y +=
          Math.sin(jellyfishState.heading) * pulseThrust - jellyfishState.vy * 1.4),
        jellyfishFlock.separate(jellyfishState, jellyfishTuning.separation, 0.5),
        jellyfishFlock.move(jellyfishState, deltaSeconds, cruiseSpeed * 3),
        jellyfishFlock.passed(jellyfishState, jellyfishState.span * 1.4) &&
          jellyfishFlock.reenter(jellyfishState));
    },
    startle(jellyfishState, e, s, startleStrength, jellyfishFlock) {
      jellyfishState.phase = Math.floor(jellyfishState.phase / TAU) * TAU + TAU;
      const startleImpulse = 260 * startleStrength * jellyfishState.depth;
      ((jellyfishState.vx += Math.cos(jellyfishState.heading) * startleImpulse),
        (jellyfishState.vy += Math.sin(jellyfishState.heading) * startleImpulse),
        (jellyfishState.startledUntil = jellyfishFlock.time + 0.8));
    },
    drawAll(jellyfishFlock, jellyfishRenderer) {
      drawJellyfishParticles(jellyfishFlock, jellyfishRenderer);
      for (const jellyfishState of jellyfishFlock.creatures)
        drawJellyfish(jellyfishState, jellyfishRenderer, jellyfishFlock);
    },
  };
function jellyfishPulse(jellyfishState) {
  const pulseCycle = fract(jellyfishState.phase / TAU);
  return pulseCycle < 0.16 ? smoothstep(0, 0.16, pulseCycle) : Math.exp(-(pulseCycle - 0.16) * 4.5);
}
function drawJellyfish(jellyfishState, jellyfishRenderer, jellyfishFlock) {
  const jellyfishTuning = jellyfishFlock.tuning,
    jellyfishSpan = jellyfishState.span,
    squeeze = jellyfishState.squeeze,
    renderTime = jellyfishRenderer.t,
    jellyfishFrame = {
      x: jellyfishState.x,
      y: jellyfishState.y,
      heading: jellyfishState.heading,
      span: jellyfishSpan,
      depth: jellyfishState.depth,
      id: jellyfishState.id,
    },
    armLengthScale = jellyfishTuning.tentacles,
    depthFog = jellyfishRenderer.fogFor(jellyfishState.depth),
    bellForwardRadius = 0.32 * (1 + 0.14 * squeeze),
    bellLateralRadius = 0.3 * (1 - 0.2 * squeeze),
    bellOriginForward = -0.04,
    turnBend = clamp(-jellyfishState.turn * 0.5, -0.5, 0.5),
    pulseGlow = jellyfishPulse(jellyfishState) * jellyfishTuning.pulseGlow;
  for (let tentacleIndex = 0; tentacleIndex < 8; tentacleIndex++) {
    const tentacleBaseLateral = (tentacleIndex / 7 - 0.5) * 2 * bellLateralRadius * 0.6;
    let previousForward = bellOriginForward - 0.02,
      previousLateral = tentacleBaseLateral;
    const tentacleSegmentCount = 14,
      tentacleLength =
        1.5 * armLengthScale * (0.75 + 0.35 * hashNoise(jellyfishState.id, tentacleIndex, 4));
    for (
      let tentacleSegmentIndex = 1;
      tentacleSegmentIndex <= tentacleSegmentCount;
      tentacleSegmentIndex++
    ) {
      const tentacleFraction = tentacleSegmentIndex / tentacleSegmentCount,
        tentacleForward =
          bellOriginForward - 0.02 - tentacleFraction * tentacleLength * (1 - 0.12 * squeeze),
        tentacleLateral =
          tentacleBaseLateral * (1 - 0.3 * tentacleFraction) +
          0.04 *
            Math.sin(jellyfishState.phase - tentacleFraction * 3.5 + tentacleIndex * 1.3) *
            tentacleFraction +
          turnBend * tentacleFraction * tentacleFraction * 0.4;
      (jellyfishRenderer.toWorld(
        jellyfishFrame,
        previousForward,
        previousLateral,
        jellyfishWorldScratchA,
      ),
        jellyfishRenderer.toWorld(
          jellyfishFrame,
          tentacleForward,
          tentacleLateral,
          jellyfishWorldScratchB,
        ),
        jellyfishRenderer.line(
          jellyfishWorldScratchA.x,
          jellyfishWorldScratchA.y,
          jellyfishWorldScratchB.x,
          jellyfishWorldScratchB.y,
          jellyfishTentacleRgb,
          jellyfishState.depth,
          void 0,
          Math.min(0.95, depthFog + 0.45 + 0.35 * tentacleFraction),
        ),
        (previousForward = tentacleForward),
        (previousLateral = tentacleLateral));
    }
  }
  for (let frilledArmIndex = 0; frilledArmIndex < 4; frilledArmIndex++) {
    const armBaseLateral = (frilledArmIndex / 3 - 0.5) * 0.11,
      armSegmentCount = 26,
      frilledArmLength =
        1.05 * armLengthScale * (0.8 + 0.3 * hashNoise(jellyfishState.id, frilledArmIndex, 7));
    for (let armSegmentIndex = 1; armSegmentIndex <= armSegmentCount; armSegmentIndex++) {
      const armFraction = armSegmentIndex / armSegmentCount,
        armForward = bellOriginForward - armFraction * frilledArmLength,
        armLateral =
          armBaseLateral * (1 - 0.4 * armFraction) +
          0.05 *
            Math.sin(jellyfishState.phase * 0.9 - armFraction * 4.5 + frilledArmIndex * 1.7) *
            armFraction +
          turnBend * armFraction * 0.25,
        frillOffset =
          0.055 *
          (1 - 0.5 * armFraction) *
          Math.cos(armFraction * 9 + frilledArmIndex * 1.3 + renderTime * 0.6),
        armFog = Math.min(0.95, depthFog + 0.3 * armFraction);
      (jellyfishRenderer.toWorld(jellyfishFrame, armForward, armLateral, jellyfishWorldScratchA),
        jellyfishRenderer.dot(
          jellyfishWorldScratchA.x,
          jellyfishWorldScratchA.y,
          armSegmentIndex % 3 ? ":" : "|",
          jellyfishArmCoreRgb,
          jellyfishState.depth,
          Math.min(0.95, armFog + 0.15),
        ));
      for (const frillSide of [-1, 1])
        (jellyfishRenderer.toWorld(
          jellyfishFrame,
          armForward,
          armLateral + frillOffset * frillSide,
          jellyfishWorldScratchA,
        ),
          jellyfishRenderer.dot(
            jellyfishWorldScratchA.x,
            jellyfishWorldScratchA.y,
            "{}~§"[(armSegmentIndex + frilledArmIndex + (frillSide > 0 ? 1 : 0)) % 4],
            jellyfishArmFrillRgb,
            jellyfishState.depth,
            armFog,
          ));
    }
    (jellyfishRenderer.toWorld(
      jellyfishFrame,
      bellOriginForward - frilledArmLength,
      armBaseLateral,
      jellyfishWorldScratchA,
    ),
      jellyfishRenderer.shed(
        jellyfishWorldScratchA.x,
        jellyfishWorldScratchA.y,
        0.015 * jellyfishState.depth,
      ));
  }
  const jellyfishInk = jellyfishRenderer.ink,
    glowScale = 1.3 * (1 + 0.18 * pulseGlow);
  (jellyfishRenderer.shape(
    jellyfishFrame,
    0.32 * glowScale + 0.1,
    (glowForward, glowLateral) =>
      Math.hypot(
        (glowForward - bellOriginForward) / (bellForwardRadius * glowScale),
        glowLateral / (bellLateralRadius * glowScale),
      ) < 1 &&
      glowForward > bellOriginForward - 0.08 &&
      setInk(jellyfishInk, ...jellyfishAccentRgb, INK_KIND_GLYPH_ONLY, "."),
    {
      fog: clamp(depthFog + 0.55 - 0.3 * pulseGlow, 0, 0.95),
    },
  ),
    jellyfishRenderer.shape(
      jellyfishFrame,
      0.42,
      (bellForward, bellLateral) => {
        const normalizedForward = (bellForward - bellOriginForward) / bellForwardRadius,
          normalizedLateral = bellLateral / bellLateralRadius,
          normalizedRadiusSquared =
            normalizedForward * normalizedForward + normalizedLateral * normalizedLateral,
          rimForward = bellOriginForward - 0.04 * normalizedLateral * normalizedLateral;
        if (normalizedRadiusSquared > 1 || bellForward < rimForward) {
          if (
            Math.abs(normalizedLateral) > 1 ||
            bellForward > rimForward ||
            bellForward < rimForward - 0.04
          )
            return !1;
          const rimScallopWidth = 0.04 * Math.sin(fract((normalizedLateral + 1) * 5.5) * Math.PI);
          return (
            bellForward > rimForward - rimScallopWidth &&
            setInk(jellyfishInk, ...jellyfishRimRgb, INK_KIND_GLOW, "o")
          );
        }
        const normalizedRadius = Math.sqrt(normalizedRadiusSquared);
        if (normalizedRadius > 0.88)
          return setInk(jellyfishInk, ...jellyfishAccentRgb, INK_KIND_GLOW, ":;");
        const polarAngle = Math.atan2(normalizedLateral, normalizedForward);
        if (normalizedForward > 0.3) {
          const speckleColumn = Math.round(normalizedForward * 11),
            speckleRow = Math.round(normalizedLateral * 13);
          if (
            Math.hypot(
              normalizedForward * 11 - speckleColumn,
              normalizedLateral * 13 - speckleRow,
            ) < 0.32 &&
            hashNoise(speckleColumn, speckleRow, jellyfishState.id) > 0.45
          )
            return setInk(jellyfishInk, ...jellyfishSpeckleRgb, INK_KIND_GLOW, ".'");
        }
        if (normalizedRadius > 0.35 && fract((polarAngle / Math.PI) * 6) < 0.1)
          return setInk(jellyfishInk, ...jellyfishAccentRgb, INK_KIND_GLOW, "|");
        const bellShade =
            0.75 +
            0.25 * Math.max(clamp(normalizedForward, 0, 1), normalizedRadius * normalizedRadius),
          bellRgb = mixJellyfishRgb(
            jellyfishBellBaseRgb,
            jellyfishBellLightRgb,
            clamp(normalizedForward, 0, 1) * 0.8,
          );
        return setInk(
          jellyfishInk,
          bellRgb[0] * bellShade,
          bellRgb[1] * bellShade,
          bellRgb[2] * bellShade,
          INK_KIND_GLOW,
          " .",
        );
      },
      {
        light: (0.92 + 0.18 * squeeze) * (1 + 0.6 * pulseGlow),
      },
    ));
}
function drawJellyfishParticles(jellyfishFlock, jellyfishRenderer) {
  if (jellyfishRenderer.r.frameProcessor) return;
  const { width: viewportWidth, height: viewportHeight } = jellyfishFlock,
    particleCount = Math.round((viewportWidth * viewportHeight) / JELLYFISH_PARTICLE_AREA),
    renderTime = jellyfishRenderer.t;
  for (let particleIndex = 0; particleIndex < particleCount; particleIndex++) {
    const particleRiseSpeed = 3 + 9 * hashNoise(particleIndex, 3, 1),
      particleX =
        hashNoise(particleIndex, 1, 1) * viewportWidth +
        Math.sin(renderTime * 0.25 + particleIndex) * 6,
      particleY =
        (((hashNoise(particleIndex, 2, 1) * viewportHeight - renderTime * particleRiseSpeed) %
          viewportHeight) +
          viewportHeight) %
        viewportHeight,
      particleBrightness =
        0.5 +
        0.5 * Math.sin(renderTime * (0.8 + 1.6 * hashNoise(particleIndex, 4, 1)) + particleIndex),
      isStarParticle = hashNoise(particleIndex, 5, 1) > 0.92;
    jellyfishRenderer.dot(
      particleX,
      particleY,
      isStarParticle ? "*" : ".",
      jellyfishParticleRgb,
      1,
      Math.min(0.95, 0.35 + 0.5 * (1 - particleBrightness) + (isStarParticle ? 0 : 0.15)),
    );
  }
}
const KOI_NODE_COUNT = 14,
  KOI_DEFAULTS = {
    ...DEFAULT_TUNING,
    fog: 0.64,
    density: 1.6,
    speed: 1.6,
    spread: 0,
    sway: 0,
    farthest: 0.33,
    farBias: 1.3,
    grip: 2.65,
    separation: 780,
    trail: 4,
    trailFade: 0.4,
    shimmer: 0.35,
    sparkle: 0.08,
    meander: 0.4,
    foodRange: 200,
    tailBeat: 1,
  },
  koiBodyWhiteRgb = [244, 240, 230],
  koiRedPatchRgb = [222, 66, 40],
  koiBlackPatchRgb = [34, 34, 40],
  koiGoldRgb = [238, 182, 64],
  koiBrownRgb = [236, 124, 44],
  koiFinRgb = [236, 226, 214],
  KOI_VARIETIES = ["kohaku", "sanke", "showa", "ogon", "chagoi"];
function koiHalfWidthAt(bodyFraction) {
  return bodyFraction < 0.12
    ? 0.1 * Math.pow(Math.sin(((bodyFraction / 0.12) * Math.PI) / 2), 0.6)
    : bodyFraction < 0.35
      ? 0.1 + 0.016 * Math.sin(((bodyFraction - 0.12) / 0.23) * (Math.PI / 2))
      : bodyFraction < 0.82
        ? 0.116 - 0.088 * smoothstep(0.35, 0.82, bodyFraction)
        : 0.028 + ((bodyFraction - 0.82) / 0.18) * 0.1;
}
function koiPatchNoise(bodyFraction, signedLateral, patternSeed) {
  return (
    Math.sin(bodyFraction * 11 + patternSeed) * Math.cos(signedLateral * 22 + patternSeed * 1.3) +
    0.6 * Math.sin(bodyFraction * 23 + signedLateral * 15 + patternSeed * 2.1) +
    0.35 * Math.sin(bodyFraction * 5 - patternSeed * 0.7)
  );
}
const KOI_FOOD_LIFETIME = 14,
  koiFoodRgb = [232, 178, 104],
  koiEyeDarkRgb = [14, 12, 16],
  koiEyeLightRgb = [255, 252, 246],
  koiFoodByFlock = new WeakMap(),
  getKoiFood = (koiFlock) => {
    let foodItems = koiFoodByFlock.get(koiFlock);
    return (foodItems || koiFoodByFlock.set(koiFlock, (foodItems = [])), foodItems);
  };
let koiFoodProximity = 0;
function nearestKoiFood(koiState, koiFlock, detectionRange) {
  let nearestFood = null,
    nearestDistance = detectionRange;
  for (const foodCandidate of getKoiFood(koiFlock)) {
    const candidateDistance = Math.hypot(
      foodCandidate.x - koiState.x,
      foodCandidate.y - koiState.y,
    );
    candidateDistance < nearestDistance &&
      ((nearestDistance = candidateDistance), (nearestFood = foodCandidate));
  }
  return ((koiFoodProximity = nearestFood ? 1 - nearestDistance / detectionRange : 0), nearestFood);
}
const koi = {
  key: "koi",
  label: "Koi",
  swatch: [244, 196, 44],
  defaults: KOI_DEFAULTS,
  controls: [
    [
      "Swimming",
      [
        {
          key: "meander",
          label: "Meander",
          min: 0,
          max: 3,
          step: 0.05,
          hint: "How much they weave in lazy S-curves.",
        },
        {
          key: "tailBeat",
          label: "Tail beat",
          min: 0.2,
          max: 3,
          step: 0.05,
          hint: "How fast and wide the tail swishes.",
        },
      ],
    ],
    [
      "Feeding",
      [
        {
          key: "foodRange",
          label: "Food range",
          min: 0,
          max: 500,
          step: 10,
          hint: "How close a koi has to be to notice food you drop. The closer it is, the harder it turns and the faster it swims over.",
        },
      ],
    ],
  ],
  area: 75e3,
  scale: 1.15,
  speed: 50,
  trail: {
    light: [90, 140, 190],
    dark: [110, 170, 220],
  },
  create: (koiSeed) => ({
    ...koiSeed,
    nodes: new Float32Array(KOI_NODE_COUNT * 2),
    phase: randomRange(0, TAU),
    variety: Math.floor(hashNoise(koiSeed.id, 7, 3) * KOI_VARIETIES.length),
  }),
  enter(koiState) {
    const nodeSpacing = koiState.span / (KOI_NODE_COUNT - 1);
    for (let nodeIndex = 0; nodeIndex < KOI_NODE_COUNT; nodeIndex++)
      ((koiState.nodes[nodeIndex * 2] =
        koiState.x - Math.cos(koiState.heading) * nodeSpacing * nodeIndex),
        (koiState.nodes[nodeIndex * 2 + 1] =
          koiState.y - Math.sin(koiState.heading) * nodeSpacing * nodeIndex));
  },
  prepare(koiFlock, deltaSeconds) {
    const foodItems = getKoiFood(koiFlock);
    for (const foodItem of foodItems)
      ((foodItem.vx *= Math.exp(-deltaSeconds * 0.8)),
        (foodItem.vy *= Math.exp(-deltaSeconds * 0.8)),
        (foodItem.x += foodItem.vx * deltaSeconds),
        (foodItem.y += foodItem.vy * deltaSeconds));
    const simulationTime = koiFlock.time;
    for (let expiredFoodIndex = foodItems.length - 1; expiredFoodIndex >= 0; expiredFoodIndex--)
      simulationTime - foodItems[expiredFoodIndex].born > KOI_FOOD_LIFETIME &&
        foodItems.splice(expiredFoodIndex, 1);
  },
  tap(tapX, tapY, koiFlock) {
    const foodItems = getKoiFood(koiFlock),
      foodDropCount = 7 + Math.floor(Math.random() * 5);
    for (let foodDropIndex = 0; foodDropIndex < foodDropCount; foodDropIndex++) {
      const dropAngle = randomRange(0, TAU),
        dropRadius = 70 * Math.sqrt(Math.random()),
        foodItem = {
          x: tapX + Math.cos(dropAngle) * dropRadius,
          y: tapY + Math.sin(dropAngle) * dropRadius,
          vx: Math.cos(dropAngle) * randomRange(4, 14),
          vy: Math.sin(dropAngle) * randomRange(4, 14),
          born: koiFlock.time,
        };
      (foodItems.push(foodItem),
        koiFlock.events.push({
          x: foodItem.x,
          y: foodItem.y,
          radius: 1,
          amount: 0.5,
        }));
    }
    foodItems.length > 60 && foodItems.splice(0, foodItems.length - 60);
  },
  update(koiState, koiFlock, deltaSeconds) {
    const koiTuning = koiFlock.tuning,
      simulationTime = koiFlock.time,
      targetFood = nearestKoiFood(koiState, koiFlock, koiTuning.foodRange),
      feedingIntensity = targetFood ? 0.25 + 0.75 * koiFoodProximity : 0;
    let desiredHeading = targetFood
      ? Math.atan2(targetFood.y - koiState.y, targetFood.x - koiState.x)
      : koiFlock.heading +
        koiState.bias * koiTuning.spread +
        koiTuning.meander * 0.6 * Math.sin(simulationTime * 0.35 + koiState.id * 1.7);
    const separationAcceleration = koiFlock.begin();
    if (
      (koiFlock.separate(koiState, koiTuning.separation, 0.5),
      separationAcceleration.x || separationAcceleration.y)
    ) {
      const separationCruiseSpeed = koiFlock.cruise(koiState);
      desiredHeading = Math.atan2(
        Math.sin(desiredHeading) * separationCruiseSpeed + separationAcceleration.y * 0.3,
        Math.cos(desiredHeading) * separationCruiseSpeed + separationAcceleration.x * 0.3,
      );
    }
    const maxHeadingStep = lerp(0.9 * koiTuning.grip, 2.6, feedingIntensity) * deltaSeconds;
    koiState.heading += clamp(
      angleDelta(koiState.heading, desiredHeading),
      -maxHeadingStep,
      maxHeadingStep,
    );
    const swimSpeed =
      koiFlock.cruise(koiState) *
      lerp(0.85 + 0.25 * Math.sin(simulationTime * 0.5 + koiState.id), 1.8, feedingIntensity);
    ((koiState.vx = Math.cos(koiState.heading) * swimSpeed),
      (koiState.vy = Math.sin(koiState.heading) * swimSpeed),
      (koiState.x += koiState.vx * deltaSeconds),
      (koiState.y += koiState.vy * deltaSeconds),
      (koiState.phase += deltaSeconds * (2 + swimSpeed / 25) * koiTuning.tailBeat));
    const chainNodes = koiState.nodes,
      nodeSpacing = koiState.span / (KOI_NODE_COUNT - 1);
    ((chainNodes[0] = koiState.x), (chainNodes[1] = koiState.y));
    let previousChainHeading = koiState.heading + Math.PI;
    for (let chainNodeIndex = 1; chainNodeIndex < KOI_NODE_COUNT; chainNodeIndex++) {
      let chainHeading = Math.atan2(
        chainNodes[chainNodeIndex * 2 + 1] - chainNodes[chainNodeIndex * 2 - 1],
        chainNodes[chainNodeIndex * 2] - chainNodes[chainNodeIndex * 2 - 2],
      );
      ((chainHeading =
        previousChainHeading + clamp(angleDelta(previousChainHeading, chainHeading), -0.22, 0.22)),
        (chainNodes[chainNodeIndex * 2] =
          chainNodes[chainNodeIndex * 2 - 2] + Math.cos(chainHeading) * nodeSpacing),
        (chainNodes[chainNodeIndex * 2 + 1] =
          chainNodes[chainNodeIndex * 2 - 1] + Math.sin(chainHeading) * nodeSpacing),
        (previousChainHeading = chainHeading));
    }
    if (
      targetFood &&
      Math.hypot(targetFood.x - koiState.x, targetFood.y - koiState.y) < koiState.span * 0.1 + 6
    ) {
      const foodItems = getKoiFood(koiFlock);
      (foodItems.splice(foodItems.indexOf(targetFood), 1),
        koiFlock.events.push({
          x: targetFood.x,
          y: targetFood.y,
          radius: 1,
          amount: 0.7,
        }));
    }
    koiFlock.passed(koiState, koiState.span * 1.3) && koiFlock.reenter(koiState);
  },
  drawAll(koiFlock, koiRenderer) {
    drawKoiFood(koiFlock, koiRenderer);
    for (const koiState of koiFlock.creatures) drawKoi(koiState, koiRenderer, koiFlock);
  },
};
function drawKoiFood(koiFlock, koiRenderer) {
  const simulationTime = koiFlock.time;
  for (const foodItem of getKoiFood(koiFlock)) {
    const foodAgeFraction = (simulationTime - foodItem.born) / KOI_FOOD_LIFETIME;
    koiRenderer.dot(
      foodItem.x,
      foodItem.y,
      foodAgeFraction < 0.7 ? "o" : ".",
      koiFoodRgb,
      1,
      Math.min(0.9, Math.max(0, foodAgeFraction - 0.5) * 1.6),
    );
  }
}
function drawKoi(koiState, koiRenderer, koiFlock) {
  const koiTuning = koiFlock.tuning,
    koiSpan = koiState.span,
    chainNodes = koiState.nodes,
    koiInk = koiRenderer.ink,
    varietyName = KOI_VARIETIES[koiState.variety],
    patternSeed = koiState.id * 1.37,
    bodyWhiteRgb = koiRenderer.theme === "light" ? [222, 217, 206] : koiBodyWhiteRgb,
    finRgb = koiRenderer.theme === "light" ? [206, 196, 182] : koiFinRgb,
    wavedNodes = new Float32Array(KOI_NODE_COUNT * 2),
    arcLengths = new Float32Array(KOI_NODE_COUNT);
  for (let renderNodeIndex = 0; renderNodeIndex < KOI_NODE_COUNT; renderNodeIndex++) {
    const nodeFraction = renderNodeIndex / (KOI_NODE_COUNT - 1),
      previousNodeIndex = Math.max(0, renderNodeIndex - 1),
      nextNodeIndex = Math.min(KOI_NODE_COUNT - 1, renderNodeIndex + 1);
    let tangentX = chainNodes[previousNodeIndex * 2] - chainNodes[nextNodeIndex * 2],
      tangentY = chainNodes[previousNodeIndex * 2 + 1] - chainNodes[nextNodeIndex * 2 + 1];
    const tangentLength = Math.hypot(tangentX, tangentY) || 1;
    ((tangentX /= tangentLength), (tangentY /= tangentLength));
    const waveOffset =
      koiSpan *
      0.06 *
      Math.pow(nodeFraction, 1.6) *
      Math.sin(koiState.phase - nodeFraction * 4.5) *
      Math.min(1.5, koiTuning.tailBeat);
    ((wavedNodes[renderNodeIndex * 2] = chainNodes[renderNodeIndex * 2] - tangentY * waveOffset),
      (wavedNodes[renderNodeIndex * 2 + 1] =
        chainNodes[renderNodeIndex * 2 + 1] + tangentX * waveOffset),
      renderNodeIndex > 0 &&
        (arcLengths[renderNodeIndex] =
          arcLengths[renderNodeIndex - 1] +
          Math.hypot(
            wavedNodes[renderNodeIndex * 2] - wavedNodes[renderNodeIndex * 2 - 2],
            wavedNodes[renderNodeIndex * 2 + 1] - wavedNodes[renderNodeIndex * 2 - 1],
          )));
  }
  const totalArcLength = arcLengths[KOI_NODE_COUNT - 1] || 1,
    middleNodeIndex = (KOI_NODE_COUNT / 2) | 0,
    koiShapeFrame = {
      x: wavedNodes[middleNodeIndex * 2],
      y: wavedNodes[middleNodeIndex * 2 + 1],
      heading: koiState.heading,
      span: koiSpan,
      depth: koiState.depth,
      id: koiState.id,
    },
    finPulse = 0.8 + 0.2 * Math.sin(koiState.phase * 0.7);
  koiRenderer.shape(koiShapeFrame, 0.72, (y, f, sampleWorldX, sampleWorldY) => {
    let nearestDistanceSquared = 1 / 0,
      bodyFraction = 0,
      signedLateral = 0,
      tailOverrun = 0;
    for (let segmentIndex = 0; segmentIndex < KOI_NODE_COUNT - 1; segmentIndex++) {
      const segmentStartX = wavedNodes[segmentIndex * 2],
        segmentStartY = wavedNodes[segmentIndex * 2 + 1],
        segmentDeltaX = wavedNodes[segmentIndex * 2 + 2] - segmentStartX,
        segmentDeltaY = wavedNodes[segmentIndex * 2 + 3] - segmentStartY,
        segmentLengthSquared = segmentDeltaX * segmentDeltaX + segmentDeltaY * segmentDeltaY || 1,
        rawProjection =
          ((sampleWorldX - segmentStartX) * segmentDeltaX +
            (sampleWorldY - segmentStartY) * segmentDeltaY) /
          segmentLengthSquared,
        clampedProjection = clamp(rawProjection, 0, 1),
        segmentLength = Math.sqrt(segmentLengthSquared);
      if (segmentIndex === KOI_NODE_COUNT - 2 && rawProjection > 1) {
        const tailLineDistance =
          Math.abs(
            segmentDeltaX * (sampleWorldY - segmentStartY) -
              segmentDeltaY * (sampleWorldX - segmentStartX),
          ) / segmentLength;
        tailLineDistance * tailLineDistance < nearestDistanceSquared &&
          ((nearestDistanceSquared = tailLineDistance * tailLineDistance),
          (bodyFraction = 1),
          (tailOverrun = ((rawProjection - 1) * segmentLength) / koiSpan),
          (signedLateral =
            (tailLineDistance / koiSpan) *
            (segmentDeltaX * (sampleWorldY - segmentStartY) -
              segmentDeltaY * (sampleWorldX - segmentStartX) >=
            0
              ? 1
              : -1)));
        continue;
      }
      const distanceSquared =
        (sampleWorldX - segmentStartX - segmentDeltaX * clampedProjection) ** 2 +
        (sampleWorldY - segmentStartY - segmentDeltaY * clampedProjection) ** 2;
      distanceSquared < nearestDistanceSquared &&
        ((nearestDistanceSquared = distanceSquared),
        (bodyFraction =
          (arcLengths[segmentIndex] + clampedProjection * segmentLength) / totalArcLength),
        (signedLateral =
          (Math.sqrt(distanceSquared) / koiSpan) *
          (segmentDeltaX * (sampleWorldY - segmentStartY) -
            segmentDeltaY * (sampleWorldX - segmentStartX) >=
          0
            ? 1
            : -1)),
        (tailOverrun = 0));
    }
    const absoluteLateral = Math.abs(signedLateral),
      bodyHalfWidth = koiHalfWidthAt(bodyFraction);
    if (((koiInk.au = bodyFraction), (koiInk.av = signedLateral), tailOverrun > 0)) return !1;
    const firstFinBand =
        bodyFraction > 0.17 &&
        bodyFraction < 0.34 &&
        absoluteLateral <
          bodyHalfWidth + 0.1 * finPulse * Math.sin(((bodyFraction - 0.17) / 0.17) * Math.PI),
      secondFinBand =
        bodyFraction > 0.48 &&
        bodyFraction < 0.6 &&
        absoluteLateral < bodyHalfWidth + 0.05 * Math.sin(((bodyFraction - 0.48) / 0.12) * Math.PI);
    if (absoluteLateral > bodyHalfWidth)
      return (
        (firstFinBand || secondFinBand) && setInk(koiInk, ...finRgb, INK_KIND_FADED_FILL, "-=")
      );
    if (bodyFraction > 0.82)
      return bodyFraction > 0.93 && absoluteLateral < ((bodyFraction - 0.93) / 0.07) * 0.06
        ? !1
        : setInk(koiInk, ...finRgb, INK_KIND_FADED_FILL, bodyFraction > 0.9 ? "/\\" : "=");
    const isRedPatch = koiPatchNoise(bodyFraction, signedLateral, patternSeed) > 0.25,
      relativeLateral = absoluteLateral / bodyHalfWidth;
    switch (varietyName) {
      case "kohaku":
        return isRedPatch && bodyFraction < 0.8
          ? setInk(koiInk, ...koiRedPatchRgb)
          : setInk(koiInk, ...bodyWhiteRgb);
      case "sanke":
        return hashNoise(
          Math.round(bodyFraction * 30),
          Math.round(signedLateral * 60),
          koiState.id,
        ) > 0.9 && bodyFraction > 0.15
          ? setInk(koiInk, ...koiBlackPatchRgb, INK_KIND_BRIGHT_GLYPH)
          : isRedPatch && bodyFraction < 0.8
            ? setInk(koiInk, ...koiRedPatchRgb)
            : setInk(koiInk, ...bodyWhiteRgb);
      case "showa":
        return koiPatchNoise(bodyFraction, signedLateral, patternSeed + 4) > 0.55
          ? setInk(koiInk, ...bodyWhiteRgb)
          : isRedPatch
            ? setInk(koiInk, ...koiRedPatchRgb)
            : setInk(koiInk, ...koiBlackPatchRgb, INK_KIND_BRIGHT_GLYPH, "%#");
      case "ogon":
        return setInk(koiInk, ...koiGoldRgb, INK_KIND_SHIMMER);
      default:
        return setInk(
          koiInk,
          koiBrownRgb[0] * (1 - 0.15 * relativeLateral),
          koiBrownRgb[1] * (1 - 0.15 * relativeLateral),
          koiBrownRgb[2],
          INK_KIND_SHIMMER,
        );
    }
  });
  const eyeOffset = koiHalfWidthAt(0.09) * 0.55 * koiSpan;
  if (2 * eyeOffset >= koiRenderer.cw) {
    const eyeArcPosition = 0.09 * totalArcLength;
    let eyeSegmentIndex = 0;
    for (
      ;
      eyeSegmentIndex < KOI_NODE_COUNT - 2 && arcLengths[eyeSegmentIndex + 1] < eyeArcPosition;
    )
      eyeSegmentIndex++;
    const eyeSegmentLength = arcLengths[eyeSegmentIndex + 1] - arcLengths[eyeSegmentIndex] || 1,
      eyeSegmentFraction = (eyeArcPosition - arcLengths[eyeSegmentIndex]) / eyeSegmentLength,
      eyeTangentX =
        (wavedNodes[eyeSegmentIndex * 2 + 2] - wavedNodes[eyeSegmentIndex * 2]) / eyeSegmentLength,
      eyeTangentY =
        (wavedNodes[eyeSegmentIndex * 2 + 3] - wavedNodes[eyeSegmentIndex * 2 + 1]) /
        eyeSegmentLength,
      eyeCenterX =
        wavedNodes[eyeSegmentIndex * 2] + eyeTangentX * eyeSegmentFraction * eyeSegmentLength,
      eyeCenterY =
        wavedNodes[eyeSegmentIndex * 2 + 1] + eyeTangentY * eyeSegmentFraction * eyeSegmentLength;
    for (const eyeSide of [-1, 1])
      koiRenderer.spot(
        eyeCenterX - eyeTangentY * eyeOffset * eyeSide,
        eyeCenterY + eyeTangentX * eyeOffset * eyeSide,
        "●",
        koiEyeLightRgb,
        koiEyeDarkRgb,
        koiState.depth,
      );
  }
  koiRenderer.shed(
    wavedNodes[(KOI_NODE_COUNT - 2) * 2],
    wavedNodes[(KOI_NODE_COUNT - 2) * 2 + 1],
    0.02 * koiState.depth,
  );
}
const ANIMALS = {
    butterflies: butterfly,
    koi: koi,
    jellyfish: jellyfish,
    dragonflies: dragonfly,
    frogs: frog,
    cranes: crane,
    crabs: crab,
  },
  ANIMAL_KEYS = Object.keys(ANIMALS),
  FIXED_TIMESTEP = 1 / 60,
  resolveAnimal = (animal) => (typeof animal == "string" ? ANIMALS[animal] : animal),
  MAX_STEPS_PER_FRAME = 4;
class AsciiAnimalsAnimation {
  constructor(
    canvas,
    { animal = "butterflies", count: count, theme = "light", tuning: tuning } = {},
  ) {
    defineField(this, "tuning");
    defineField(this, "animal");
    defineField(this, "flock");
    defineField(this, "renderer");
    defineField(this, "count");
    defineField(this, "raf", 0);
    defineField(this, "last", 0);
    defineField(this, "acc", 0);
    defineField(this, "visible", !0);
    defineField(this, "reducedMotion");
    defineField(this, "resizeObserver");
    defineField(this, "intersectionObserver");
    defineField(this, "disposed", !1);
    defineField(this, "frame", (frameTimestamp) => {
      const frameDeltaSeconds = Math.min(0.1, (frameTimestamp - this.last) / 1e3);
      ((this.last = frameTimestamp), (this.acc += frameDeltaSeconds));
      let simulationSteps = 0;
      for (; this.acc >= FIXED_TIMESTEP && simulationSteps < MAX_STEPS_PER_FRAME;)
        (this.flock.step(FIXED_TIMESTEP), (this.acc -= FIXED_TIMESTEP), simulationSteps++);
      (simulationSteps === MAX_STEPS_PER_FRAME && (this.acc = 0),
        this.renderer.render(this.flock, frameDeltaSeconds),
        (this.raf = requestAnimationFrame(this.frame)));
    });
    defineField(this, "onMotionPreference", () => {
      this.reducedMotion.matches
        ? (cancelAnimationFrame(this.raf), this.drawStill())
        : this.schedule();
    });
    defineField(this, "onPointerDown", (pointerEvent) => {
      if (this.reducedMotion.matches || pointerEvent.target !== this.canvas) return;
      const canvasBounds = this.canvas.getBoundingClientRect();
      this.flock.startle(
        pointerEvent.clientX - canvasBounds.left,
        pointerEvent.clientY - canvasBounds.top,
      );
    });
    var fonts;
    ((this.canvas = canvas),
      (this.count = count),
      (this.animal = resolveAnimal(animal)),
      (this.tuning = {
        ...this.animal.defaults,
        ...tuning,
      }),
      (this.flock = new FlockSimulation(this.animal, this.tuning, count)),
      (this.renderer = new AsciiRenderer(canvas, this.tuning)),
      this.renderer.setFontFamily(getComputedStyle(canvas).fontFamily),
      this.renderer.setAnimal(this.animal, this.tuning),
      this.renderer.setTheme(theme),
      (this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")),
      (this.resizeObserver = new ResizeObserver(() => this.resize())),
      this.resizeObserver.observe(canvas),
      (this.intersectionObserver = new IntersectionObserver(([intersectionEntry]) => {
        ((this.visible = intersectionEntry.isIntersecting), this.schedule());
      })),
      this.intersectionObserver.observe(canvas),
      this.reducedMotion.addEventListener("change", this.onMotionPreference),
      window.addEventListener("pointerdown", this.onPointerDown, {
        passive: !0,
      }),
      this.resize(),
      (fonts = document.fonts) == null ||
        fonts.load(`600 16px ${getComputedStyle(canvas).fontFamily}`).then(() => {
          !this.disposed && this.reducedMotion.matches && this.drawStill();
        }),
      this.schedule());
  }
  destroy() {
    this.themeController?.destroy();
    ((this.disposed = !0),
      cancelAnimationFrame(this.raf),
      this.resizeObserver.disconnect(),
      this.intersectionObserver.disconnect(),
      this.reducedMotion.removeEventListener("change", this.onMotionPreference),
      window.removeEventListener("pointerdown", this.onPointerDown));
  }
  setAnimal(animal, tuningOverrides) {
    ((this.animal = resolveAnimal(animal)),
      (this.tuning = {
        ...this.animal.defaults,
        ...tuningOverrides,
      }),
      (this.flock = new FlockSimulation(this.animal, this.tuning, this.count)),
      this.renderer.setAnimal(this.animal, this.tuning),
      this.resize());
  }
  set(settingKey, nextValue) {
    ((this.tuning[settingKey] = nextValue),
      settingKey === "detail"
        ? this.resize()
        : (settingKey === "hueShift" || settingKey === "grid") && this.renderer.restyle(),
      this.reducedMotion.matches && this.drawStill());
  }
  setTheme(themeName) {
    (this.renderer.setTheme(themeName), this.reducedMotion.matches && this.drawStill());
  }
  resize() {
    const canvasBounds = this.canvas.getBoundingClientRect();
    if (canvasBounds.width < 1 || canvasBounds.height < 1) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    (this.renderer.resize(canvasBounds.width, canvasBounds.height, pixelRatio),
      this.flock.resize(canvasBounds.width, canvasBounds.height),
      this.reducedMotion.matches && this.drawStill());
  }
  schedule() {
    (cancelAnimationFrame(this.raf),
      !(this.disposed || !this.visible || this.reducedMotion.matches) &&
        ((this.last = performance.now()), (this.raf = requestAnimationFrame(this.frame))));
  }
  drawStill() {
    if (this.flock.time < 4)
      for (let warmupStep = 0; warmupStep < 240; warmupStep++) this.flock.step(FIXED_TIMESTEP);
    this.renderer.render(this.flock, FIXED_TIMESTEP);
  }
}
const preferences = new URLSearchParams(location.search);
const animalKey = preferences.get("animal");
const animation = new AsciiAnimalsAnimation(document.querySelector("canvas"), {
  animal: Object.hasOwn(ANIMALS, animalKey) ? animalKey : "butterflies",
  theme: "dark",
});

async function applyStyle(id) {
  if (!id || id === "pocketstudio") return;
  const reportFailure = () => parent.postMessage({ type: "pocket-style-unavailable" }, location.origin);
  try {
    const [{ DevaultThemeRenderer }, { i: presets }] = await Promise.all([
      import("./pocket-assets/devault-renderer.js"), import("./pocket-assets/devault/engine.js")
    ]);
    const preset = presets.find(candidate => candidate.id === id);
    if (!preset) return;
    const renderer = new DevaultThemeRenderer(animation, { onError: reportFailure });
    await renderer.setPreset(preset);
  } catch { reportFailure(); }
}
applyStyle(preferences.get("style"));
