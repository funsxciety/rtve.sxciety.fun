var defaultCellAspect = 0.5;
function resolveCellAspect(styleKind, rampAspect = defaultCellAspect) {
  return styleKind === `dots` ||
    styleKind === `blocks` ||
    styleKind === `dither` ||
    styleKind === `lego`
    ? 1
    : styleKind === `tiles`
      ? 0.6896551724137931
      : styleKind === `ramp`
        ? rampAspect
        : defaultCellAspect;
}
var edgeDirectionGlyphs = [`-`, `/`, `|`, `\\`],
  styleDefinitions = [
    {
      id: `classic`,
      label: `Classic`,
      kind: `ramp`,
      ramp: `@%#*+=-:. `,
      edgeGlyphs: !0,
    },
    {
      id: `detailed`,
      label: `Detailed`,
      kind: `ramp`,
      ramp: `$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,"^\`'. `,
      edgeGlyphs: !0,
    },
    {
      id: `blocks`,
      label: `Shade blocks`,
      kind: `blocks`,
      ramp: `█▓▒░ `,
      edgeGlyphs: !1,
    },
    {
      id: `tiles`,
      label: `Letter tiles`,
      kind: `tiles`,
      ramp: `@#8XS%t;:`,
      edgeGlyphs: !1,
    },
    {
      id: `minimal`,
      label: `Sparse`,
      kind: `ramp`,
      ramp: `#+:. `,
      edgeGlyphs: !0,
    },
    {
      id: `binary`,
      label: `Binary`,
      kind: `ramp`,
      ramp: `10 `,
      edgeGlyphs: !1,
    },
    {
      id: `braille`,
      label: `Braille`,
      kind: `braille`,
      ramp: ``,
      edgeGlyphs: !1,
    },
    {
      id: `dots`,
      label: `Round dots`,
      kind: `dots`,
      ramp: ``,
      edgeGlyphs: !1,
    },
    {
      id: `dither`,
      label: `Dither`,
      kind: `dither`,
      ramp: ``,
      edgeGlyphs: !1,
    },
    {
      id: `lego`,
      label: `Bricks`,
      kind: `lego`,
      ramp: ``,
      edgeGlyphs: !1,
    },
    {
      id: `particle`,
      label: `Particle`,
      kind: `particle`,
      ramp: ``,
      edgeGlyphs: !1,
    },
    {
      id: `film`,
      label: `Film`,
      kind: `film`,
      ramp: ``,
      edgeGlyphs: !1,
    },
    {
      id: `custom`,
      label: `Custom`,
      kind: `ramp`,
      ramp: ``,
      edgeGlyphs: !0,
    },
  ];
function resolveStyle(styleId, customRamp) {
  let styleDefinition =
    styleDefinitions.find((candidateStyle) => candidateStyle.id === styleId) ?? styleDefinitions[0];
  if (styleDefinition.id === `custom`) {
    let customGlyphs = Array.from(customRamp).reverse();
    return (
      customGlyphs.length < 2 && (customGlyphs = Array.from(styleDefinitions[0].ramp)),
      {
        id: styleDefinition.id,
        kind: `ramp`,
        ramp: customGlyphs,
        edgeGlyphs: !0,
        key: `custom:${customGlyphs.join(``)}`,
      }
    );
  }
  return {
    id: styleDefinition.id,
    kind: styleDefinition.kind,
    ramp:
      styleDefinition.kind === `ramp` ||
      styleDefinition.kind === `blocks` ||
      styleDefinition.kind === `tiles`
        ? Array.from(styleDefinition.ramp)
        : [],
    edgeGlyphs: styleDefinition.edgeGlyphs,
    key: styleDefinition.id,
  };
}
var dotTextGlyphs = [`●`, `•`, `∙`, `·`, ` `],
  paletteDefinitions = [
    {
      id: `devault`,
      label: `Devault`,
      stops: [`#4A40AD`, `#8A81F2`, `#D0BCF7`, `#F4F1FD`],
    },
    {
      id: `phosphor`,
      label: `Console`,
      stops: [`#0F7A35`, `#2BD95B`, `#9DFFB8`, `#E2FFEB`],
    },
    {
      id: `amber`,
      label: `Amber`,
      stops: [`#8A4300`, `#FF9F1A`, `#FFD27A`, `#FFF1D2`],
    },
    {
      id: `ice`,
      label: `Glacier`,
      stops: [`#1E4FD8`, `#38B6FF`, `#A8E6FF`, `#F0FBFF`],
    },
    {
      id: `sunset`,
      label: `Dusk`,
      stops: [`#5B1A8F`, `#E0457B`, `#FFB347`, `#FFF3C4`],
    },
    {
      id: `cyber`,
      label: `Electric`,
      stops: [`#7B2CFF`, `#FF2A6D`, `#05D9E8`, `#D1F7FF`],
    },
    {
      id: `mono`,
      label: `Mono`,
      stops: [`#5A5A66`, `#9A9AA8`, `#D6D6DE`, `#FFFFFF`],
    },
  ];
function parseHexRgb(hexColorAt2048) {
  let hexMatchAt2055 = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hexColorAt2048.trim());
  if (!hexMatchAt2055) return [255, 255, 255];
  let hexDigits = hexMatchAt2055[1];
  hexDigits.length === 3 &&
    (hexDigits =
      hexDigits[0] + hexDigits[0] + hexDigits[1] + hexDigits[1] + hexDigits[2] + hexDigits[2]);
  let packedRgbAt2194 = parseInt(hexDigits, 16);
  return [(packedRgbAt2194 >> 16) & 255, (packedRgbAt2194 >> 8) & 255, packedRgbAt2194 & 255];
}
var paletteLutCache = new Map();
function getPaletteLut(paletteIdAt2269) {
  let cachedLut = paletteLutCache.get(paletteIdAt2269);
  if (cachedLut) return cachedLut;
  let rgbStops = (
      paletteDefinitions.find((candidatePalette) => candidatePalette.id === paletteIdAt2269) ??
      paletteDefinitions[0]
    ).stops.map(parseHexRgb),
    paletteLutAt2348 = new Uint8Array(768);
  for (let lutIndexAt2378 = 0; lutIndexAt2378 < 256; lutIndexAt2378++) {
    let stopPosition = (lutIndexAt2378 / 255) * (rgbStops.length - 1),
      stopIndexAt2418 = Math.min(rgbStops.length - 2, Math.floor(stopPosition)),
      stopFraction = stopPosition - stopIndexAt2418;
    for (let channelIndexAt2469 = 0; channelIndexAt2469 < 3; channelIndexAt2469++)
      paletteLutAt2348[lutIndexAt2378 * 3 + channelIndexAt2469] = Math.round(
        rgbStops[stopIndexAt2418][channelIndexAt2469] +
          (rgbStops[stopIndexAt2418 + 1][channelIndexAt2469] -
            rgbStops[stopIndexAt2418][channelIndexAt2469]) *
            stopFraction,
      );
  }
  return (paletteLutCache.set(paletteIdAt2269, paletteLutAt2348), paletteLutAt2348);
}
var tileAccentColors = [
    [224, 137, 44],
    [224, 58, 50],
    [180, 74, 224],
    [51, 200, 204],
    [60, 181, 74],
    [49, 80, 232],
    [217, 193, 74],
  ],
  brickPaletteRgb = new Uint8Array(
    `#F2F3F2.#A0A5A9.#6C6E68.#1B2A34.#C91A09.#720E0F.#FE8A18.#F2CD37.#E4CD9E.#958A73.#582A12.#AE7A59.#CC8E69.#F6D7B3.#BBE90B.#4B9F4A.#237841.#184632.#A0BCAC.#008F9B.#36AEBF.#9FC3E9.#5A93DB.#0055BF.#0A3463.#AC78BA.#CDA4DE.#81007B.#923978.#E4ADC8.#C870A0.#FF698F.#3F3691`
      .split(`.`)
      .flatMap((hexColorAt2950) => parseHexRgb(hexColorAt2950)),
  ),
  brickColorIndexLut = null;
function nearestBrickColorIndex(redAt2978, greenAt2980, blueAt2982) {
  if (!brickColorIndexLut) {
    let colorIndexLut = new Uint8Array(32768),
      paletteSize = brickPaletteRgb.length / 3;
    for (
      let quantizedColorIndex = 0;
      quantizedColorIndex < colorIndexLut.length;
      quantizedColorIndex++
    ) {
      let redCenter = ((quantizedColorIndex >> 10) & 31) * 8 + 4,
        greenCenter = ((quantizedColorIndex >> 5) & 31) * 8 + 4,
        blueCenter = (quantizedColorIndex & 31) * 8 + 4,
        nearestIndex = 0,
        nearestDistance = 1 / 0;
      for (let paletteIndex = 0; paletteIndex < paletteSize; paletteIndex++) {
        let redDelta = redCenter - brickPaletteRgb[paletteIndex * 3],
          greenDelta = greenCenter - brickPaletteRgb[paletteIndex * 3 + 1],
          blueDelta = blueCenter - brickPaletteRgb[paletteIndex * 3 + 2],
          meanRed = (redCenter + brickPaletteRgb[paletteIndex * 3]) / 2,
          weightedDistance =
            (2 + meanRed / 256) * redDelta * redDelta +
            4 * greenDelta * greenDelta +
            (2 + (255 - meanRed) / 256) * blueDelta * blueDelta;
        weightedDistance < nearestDistance &&
          ((nearestDistance = weightedDistance), (nearestIndex = paletteIndex));
      }
      colorIndexLut[quantizedColorIndex] = nearestIndex;
    }
    brickColorIndexLut = colorIndexLut;
  }
  return brickColorIndexLut[
    ((redAt2978 >> 3) << 10) | ((greenAt2980 >> 3) << 5) | (blueAt2982 >> 3)
  ];
}
var emptyGlyphIndex = 65535;
function computeRowCount(
  sourceWidthAt3321,
  sourceHeightAt3323,
  columnsAt3325,
  cellAspectAt3327 = defaultCellAspect,
) {
  return Math.max(
    1,
    Math.round((sourceHeightAt3323 / sourceWidthAt3321) * columnsAt3325 * cellAspectAt3327),
  );
}
var brailleThresholdOrder = [
    [0, 4],
    [6, 2],
    [1, 5],
    [7, 3],
  ],
  brailleBitMasks = [
    [1, 8],
    [2, 16],
    [4, 32],
    [64, 128],
  ];
function createBayerMatrix(matrixSizeAt3448) {
  if (matrixSizeAt3448 === 1) return [[0]];
  let halfSize = matrixSizeAt3448 / 2,
    smallerMatrix = createBayerMatrix(halfSize),
    quadrantOffsets = [
      [0, 2],
      [3, 1],
    ],
    matrixRows = [];
  for (let rowIndexAt3518 = 0; rowIndexAt3518 < matrixSizeAt3448; rowIndexAt3518++) {
    let matrixRow = [];
    for (let columnIndexAt3548 = 0; columnIndexAt3548 < matrixSizeAt3448; columnIndexAt3548++)
      matrixRow.push(
        4 * smallerMatrix[rowIndexAt3518 % halfSize][columnIndexAt3548 % halfSize] +
          quadrantOffsets[+(rowIndexAt3518 >= halfSize)][+(columnIndexAt3548 >= halfSize)],
      );
    matrixRows.push(matrixRow);
  }
  return matrixRows;
}
var bayer4 = createBayerMatrix(4),
  bayer8 = createBayerMatrix(8),
  seededNoise = (seed) => {
    let sineValue = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return sineValue - Math.floor(sineValue);
  },
  CellAnalyzer = class {
    stages = [];
    finalCanvas = document.createElement(`canvas`);
    finalCtx = this.finalCanvas.getContext(`2d`, {
      willReadFrequently: !0,
    });
    buf = new ArrayBuffer(0);
    glyphs = new Uint16Array();
    luma = new Float32Array();
    stage(stageIndexAt3915, stageWidth, stageHeight) {
      let stageCanvas = this.stages[stageIndexAt3915];
      ((stageCanvas ||= this.stages[stageIndexAt3915] = document.createElement(`canvas`)),
        (stageCanvas.width !== stageWidth || stageCanvas.height !== stageHeight) &&
          ((stageCanvas.width = stageWidth), (stageCanvas.height = stageHeight)));
      let stageContextAt4051 = stageCanvas.getContext(`2d`);
      return (
        (stageContextAt4051.imageSmoothingEnabled = !0),
        (stageContextAt4051.imageSmoothingQuality = `high`),
        stageContextAt4051
      );
    }
    sample(sourceImageAt4146, sourceWidthAt4148, sourceHeightAt4150, targetWidth, targetHeight) {
      let currentImage = sourceImageAt4146,
        currentWidth = sourceWidthAt4148,
        currentHeight = sourceHeightAt4150,
        stageIndexAt4173 = 0;
      for (; currentWidth > targetWidth * 2 && currentHeight > targetHeight * 2;) {
        let nextWidth = Math.max(targetWidth, Math.ceil(currentWidth / 2)),
          nextHeight = Math.max(targetHeight, Math.ceil(currentHeight / 2)),
          stageContextAt4259 = this.stage(stageIndexAt4173++, nextWidth, nextHeight);
        (stageContextAt4259.clearRect(0, 0, nextWidth, nextHeight),
          stageContextAt4259.drawImage(currentImage, 0, 0, nextWidth, nextHeight),
          (currentImage = stageContextAt4259.canvas),
          (currentWidth = nextWidth),
          (currentHeight = nextHeight));
      }
      let finalCanvas = this.finalCanvas;
      return (
        (finalCanvas.width !== targetWidth || finalCanvas.height !== targetHeight) &&
          ((finalCanvas.width = targetWidth), (finalCanvas.height = targetHeight)),
        (this.finalCtx.imageSmoothingEnabled = !0),
        (this.finalCtx.imageSmoothingQuality = `high`),
        this.finalCtx.clearRect(0, 0, targetWidth, targetHeight),
        this.finalCtx.drawImage(currentImage, 0, 0, targetWidth, targetHeight),
        this.finalCtx.getImageData(0, 0, targetWidth, targetHeight)
      );
    }
    edgeInput(
      sourceImageAt4621,
      sourceWidthAt4623,
      sourceHeightAt4625,
      columnsAt4627,
      rowsAt4629,
      cellAspectAt4631,
    ) {
      let inverseAspect = 1 / cellAspectAt4631,
        sampleScale = Math.max(
          1,
          Math.min(3, Math.floor(Math.sqrt(5e5 / (columnsAt4627 * rowsAt4629 * inverseAspect)))),
        ),
        sampleWidthAt4705 = columnsAt4627 * sampleScale,
        sampleHeightAt4711 = rowsAt4629 * Math.max(1, Math.round(sampleScale * inverseAspect)),
        sampledImage = this.sample(
          sourceImageAt4621,
          sourceWidthAt4623,
          sourceHeightAt4625,
          sampleWidthAt4705,
          sampleHeightAt4711,
        );
      return {
        pixels: new Uint8ClampedArray(sampledImage.data),
        w: sampleWidthAt4705,
        h: sampleHeightAt4711,
      };
    }
    run(sourceImageAt4825, sourceWidthAt4827, sourceHeightAt4829, optionsAt4831) {
      let { cols: columnsAt4843, style: styleAt4851 } = optionsAt4831,
        rowsAt4856 = computeRowCount(
          sourceWidthAt4827,
          sourceHeightAt4829,
          columnsAt4843,
          optionsAt4831.aspect,
        ),
        cellCount = columnsAt4843 * rowsAt4856,
        isBraille = styleAt4851.kind === `braille`,
        isBrick = styleAt4851.kind === `lego`,
        isTile = styleAt4851.kind === `tiles`,
        colonIndex = Math.max(0, styleAt4851.ramp.indexOf(`:`)),
        semicolonIndex = Math.max(0, styleAt4851.ramp.indexOf(`;`)),
        horizontalSamples = isBraille ? 2 : 1,
        verticalSamples = isBraille ? 4 : 1,
        sampleWidthAt5025 = columnsAt4843 * horizontalSamples,
        sampleHeightAt5031 = rowsAt4856 * verticalSamples,
        rgbaPixels = this.sample(
          sourceImageAt4825,
          sourceWidthAt4827,
          sourceHeightAt4829,
          sampleWidthAt5025,
          sampleHeightAt5031,
        ).data,
        bufferBytes = cellCount * 12 * (isBrick || isTile ? 3 : 1);
      (this.buf.byteLength < bufferBytes && (this.buf = new ArrayBuffer(bufferBytes)),
        this.glyphs.length < cellCount && (this.glyphs = new Uint16Array(cellCount)),
        this.luma.length < sampleWidthAt5025 * sampleHeightAt5031 &&
          (this.luma = new Float32Array(sampleWidthAt5025 * sampleHeightAt5031)));
      let instanceWords = new Uint16Array(this.buf),
        instanceBytes = new Uint8Array(this.buf),
        glyphIndicesAt5308 = this.glyphs,
        luminance = this.luma;
      glyphIndicesAt5308.fill(emptyGlyphIndex, 0, cellCount);
      let histogram = new Uint32Array(256),
        sampleCount = sampleWidthAt5025 * sampleHeightAt5031;
      for (let pixelIndex = 0; pixelIndex < sampleCount; pixelIndex++) {
        let rgbaOffsetAt5406 = pixelIndex * 4,
          pixelLuminance =
            (0.299 * rgbaPixels[rgbaOffsetAt5406] +
              0.587 * rgbaPixels[rgbaOffsetAt5406 + 1] +
              0.114 * rgbaPixels[rgbaOffsetAt5406 + 2]) /
            255;
        ((luminance[pixelIndex] = pixelLuminance),
          histogram[Math.min(255, (pixelLuminance * 255) | 0)]++);
      }
      let blackLevel = 0,
        whiteLevel = 1;
      if (optionsAt4831.autoLevels) {
        let percentileLuminance = (percentile) => {
          let cumulativeCount = 0,
            targetCount = percentile * sampleCount;
          for (let histogramIndex = 0; histogramIndex < 256; histogramIndex++)
            if (((cumulativeCount += histogram[histogramIndex]), cumulativeCount >= targetCount))
              return histogramIndex / 255;
          return 1;
        };
        if (
          ((blackLevel = percentileLuminance(0.01)),
          (whiteLevel = percentileLuminance(0.99)),
          whiteLevel - blackLevel < 0.08)
        ) {
          let levelMidpoint = (whiteLevel + blackLevel) / 2;
          ((blackLevel = Math.max(0, levelMidpoint - 0.04)),
            (whiteLevel = Math.min(1, levelMidpoint + 0.04)));
        }
      }
      let levelScale = 1 / Math.max(1e-4, whiteLevel - blackLevel),
        contrastFactor = 2 ** (optionsAt4831.contrast / 50),
        brightnessOffset = optionsAt4831.brightness / 200,
        inverseGamma = 1 / Math.max(0.05, optionsAt4831.gamma),
        adjustLuminance = (inputLuminance) => {
          let adjustedValue = (inputLuminance - blackLevel) * levelScale;
          return (
            (adjustedValue = adjustedValue < 0 ? 0 : adjustedValue > 1 ? 1 : adjustedValue),
            (adjustedValue = (adjustedValue - 0.5) * contrastFactor + 0.5 + brightnessOffset),
            (adjustedValue = adjustedValue < 0 ? 0 : adjustedValue > 1 ? 1 : adjustedValue),
            inverseGamma === 1 ? adjustedValue : adjustedValue ** +inverseGamma
          );
        },
        cutoff = optionsAt4831.cutoff / 100,
        edgeGain = optionsAt4831.edgeStrength / 50,
        edgesAt5908 = optionsAt4831.edges,
        ramp = styleAt4851.ramp,
        rampLength = ramp.length,
        timeAt5938 = optionsAt4831.time,
        shimmer = optionsAt4831.shimmer / 100,
        saturationFactor = 1 + optionsAt4831.boost / 100,
        [monoRed, monoGreen, monoBlue] = optionsAt4831.mono,
        paletteLutAt5995 = optionsAt4831.lut,
        isDots = styleAt4851.kind === `dots`,
        isDither = styleAt4851.kind === `dither`,
        glyphFade = optionsAt4831.overlay ? optionsAt4831.glyphFade / 100 : 0,
        scatter = optionsAt4831.scatter / 100,
        ditherMatrix = optionsAt4831.ditherPattern === `bayer8` ? bayer8 : bayer4,
        useEdgeGlyphs = styleAt4851.edgeGlyphs && rampLength > 0,
        instanceCount = 0,
        appendInstance = (
          cellX,
          cellY,
          glyphIndexAt6155,
          redAt6157,
          greenAt6159,
          blueAt6161,
          alpha,
        ) => {
          let wordOffsetAt6172 = instanceCount * 6,
            byteOffsetAt6178 = instanceCount * 12;
          ((instanceWords[wordOffsetAt6172] = cellX),
            (instanceWords[wordOffsetAt6172 + 1] = cellY),
            (instanceWords[wordOffsetAt6172 + 2] = glyphIndexAt6155),
            (instanceWords[wordOffsetAt6172 + 3] = 0),
            (instanceBytes[byteOffsetAt6178 + 8] = redAt6157),
            (instanceBytes[byteOffsetAt6178 + 9] = greenAt6159),
            (instanceBytes[byteOffsetAt6178 + 10] = blueAt6161),
            (instanceBytes[byteOffsetAt6178 + 11] = alpha),
            instanceCount++);
        },
        drawTileGaps = isTile && !optionsAt4831.overlay && optionsAt4831.tileGap > 0,
        gapColor = optionsAt4831.lightBg ? [20, 24, 40, 14] : [255, 255, 255, 14];
      gapColor[3] = Math.round(gapColor[3] * Math.min(1, optionsAt4831.tileGap / 30));
      for (let rowIndexAt6390 = 0; rowIndexAt6390 < rowsAt4856; rowIndexAt6390++)
        for (let columnIndexAt6410 = 0; columnIndexAt6410 < columnsAt4843; columnIndexAt6410++) {
          let cellIndex = rowIndexAt6390 * columnsAt4843 + columnIndexAt6410;
          drawTileGaps &&
            appendInstance(
              columnIndexAt6410,
              rowIndexAt6390,
              1,
              gapColor[0],
              gapColor[1],
              gapColor[2],
              gapColor[3],
            );
          let cellLuminance = 0,
            sourceRed = 0,
            sourceGreen = 0,
            sourceBlue = 0,
            brailleBitsAt6488 = 0,
            edgeStrength = edgesAt5908
              ? Math.min(1, edgesAt5908.strength[cellIndex] * edgeGain)
              : 0;
          if (isBraille) {
            let luminanceSum = 0;
            for (let dotRowAt6549 = 0; dotRowAt6549 < 4; dotRowAt6549++)
              for (let dotColumnAt6569 = 0; dotColumnAt6569 < 2; dotColumnAt6569++) {
                let sampleIndexAt6586 =
                    (rowIndexAt6390 * 4 + dotRowAt6549) * sampleWidthAt5025 +
                    (columnIndexAt6410 * 2 + dotColumnAt6569),
                  rgbaOffsetAt6606 = sampleIndexAt6586 * 4;
                ((sourceRed += rgbaPixels[rgbaOffsetAt6606]),
                  (sourceGreen += rgbaPixels[rgbaOffsetAt6606 + 1]),
                  (sourceBlue += rgbaPixels[rgbaOffsetAt6606 + 2]));
                let adjustedLuminanceAt6644 = adjustLuminance(luminance[sampleIndexAt6586]);
                (optionsAt4831.invert && (adjustedLuminanceAt6644 = 1 - adjustedLuminanceAt6644),
                  shimmer > 0 &&
                    (adjustedLuminanceAt6644 +=
                      shimmer *
                      0.3 *
                      Math.sin(timeAt5938 * 2.2 + seededNoise(sampleIndexAt6586) * 6.283)),
                  scatter > 0 &&
                    (adjustedLuminanceAt6644 *=
                      1 + (seededNoise(sampleIndexAt6586 * 1.7 + 3.1) - 0.5) * scatter * 1.8),
                  edgeStrength > 0.05 &&
                    (adjustedLuminanceAt6644 = Math.max(
                      adjustedLuminanceAt6644,
                      edgeStrength * 0.9,
                    )),
                  (luminanceSum += adjustedLuminanceAt6644));
                let dotThreshold = (brailleThresholdOrder[dotRowAt6549][dotColumnAt6569] + 0.5) / 8;
                adjustedLuminanceAt6644 > dotThreshold &&
                  adjustedLuminanceAt6644 >= cutoff &&
                  (brailleBitsAt6488 |= brailleBitMasks[dotRowAt6549][dotColumnAt6569]);
              }
            if (
              ((cellLuminance = luminanceSum / 8),
              (sourceRed /= 8),
              (sourceGreen /= 8),
              (sourceBlue /= 8),
              brailleBitsAt6488 === 0)
            )
              continue;
          } else {
            let rgbaOffsetAt6877 = (rowIndexAt6390 * sampleWidthAt5025 + columnIndexAt6410) * 4;
            ((sourceRed = rgbaPixels[rgbaOffsetAt6877]),
              (sourceGreen = rgbaPixels[rgbaOffsetAt6877 + 1]),
              (sourceBlue = rgbaPixels[rgbaOffsetAt6877 + 2]));
            let adjustedLuminanceAt6918 = adjustLuminance(
              luminance[rowIndexAt6390 * sampleWidthAt5025 + columnIndexAt6410],
            );
            (optionsAt4831.invert && (adjustedLuminanceAt6918 = 1 - adjustedLuminanceAt6918),
              shimmer > 0 &&
                (adjustedLuminanceAt6918 +=
                  shimmer *
                  (0.22 * Math.sin(timeAt5938 * 2.2 + seededNoise(cellIndex) * 6.283) +
                    0.14 *
                      Math.sin(
                        timeAt5938 * 1.3 + columnIndexAt6410 * 0.17 + rowIndexAt6390 * 0.11,
                      ))),
              scatter > 0 &&
                (adjustedLuminanceAt6918 *=
                  1 + (seededNoise(cellIndex * 1.7 + 3.1) - 0.5) * scatter * 1.8),
              (cellLuminance =
                adjustedLuminanceAt6918 < 0
                  ? 0
                  : adjustedLuminanceAt6918 > 1
                    ? 1
                    : adjustedLuminanceAt6918));
          }
          if (isBrick) {
            let brickRed, brickGreen, brickBlue;
            if (optionsAt4831.colorMode === `source`) {
              let adjustedRedAt7126 =
                  (sourceRed / 255 - 0.5) * contrastFactor + 0.5 + brightnessOffset,
                adjustedGreenAt7146 =
                  (sourceGreen / 255 - 0.5) * contrastFactor + 0.5 + brightnessOffset,
                adjustedBlueAt7166 =
                  (sourceBlue / 255 - 0.5) * contrastFactor + 0.5 + brightnessOffset,
                sourceLuminanceAt7186 =
                  0.299 * adjustedRedAt7126 +
                  0.587 * adjustedGreenAt7146 +
                  0.114 * adjustedBlueAt7166;
              ((adjustedRedAt7126 =
                sourceLuminanceAt7186 +
                (adjustedRedAt7126 - sourceLuminanceAt7186) * saturationFactor),
                (adjustedGreenAt7146 =
                  sourceLuminanceAt7186 +
                  (adjustedGreenAt7146 - sourceLuminanceAt7186) * saturationFactor),
                (adjustedBlueAt7166 =
                  sourceLuminanceAt7186 +
                  (adjustedBlueAt7166 - sourceLuminanceAt7186) * saturationFactor));
              let brickColorIndex = nearestBrickColorIndex(
                Math.max(0, Math.min(255, Math.round(adjustedRedAt7126 * 255))),
                Math.max(0, Math.min(255, Math.round(adjustedGreenAt7146 * 255))),
                Math.max(0, Math.min(255, Math.round(adjustedBlueAt7166 * 255))),
              );
              ((brickRed = brickPaletteRgb[brickColorIndex * 3]),
                (brickGreen = brickPaletteRgb[brickColorIndex * 3 + 1]),
                (brickBlue = brickPaletteRgb[brickColorIndex * 3 + 2]));
            } else if (optionsAt4831.colorMode === `palette`) {
              let paletteOffsetAt7454 = Math.min(255, Math.round(cellLuminance * 255)) * 3;
              ((brickRed = paletteLutAt5995[paletteOffsetAt7454]),
                (brickGreen = paletteLutAt5995[paletteOffsetAt7454 + 1]),
                (brickBlue = paletteLutAt5995[paletteOffsetAt7454 + 2]));
            } else {
              let monoScale = 0.25 + 0.75 * cellLuminance;
              ((brickRed = monoRed * monoScale),
                (brickGreen = monoGreen * monoScale),
                (brickBlue = monoBlue * monoScale));
            }
            let brickAlpha =
                glyphFade > 0
                  ? Math.round(255 * (1 - glyphFade + glyphFade * Math.min(1, cellLuminance * 1.1)))
                  : 255,
              brickLuminance = (0.299 * brickRed + 0.587 * brickGreen + 0.114 * brickBlue) / 255;
            (appendInstance(
              columnIndexAt6410,
              rowIndexAt6390,
              0,
              brickRed,
              brickGreen,
              brickBlue,
              brickAlpha,
            ),
              appendInstance(
                columnIndexAt6410,
                rowIndexAt6390,
                1,
                0,
                0,
                0,
                Math.round(brickAlpha * 0.34),
              ),
              appendInstance(
                columnIndexAt6410,
                rowIndexAt6390,
                2,
                255,
                255,
                255,
                Math.round(brickAlpha * (0.14 + 0.36 * brickLuminance)),
              ),
              (glyphIndicesAt5308[cellIndex] = 0));
            continue;
          }
          let edgeDirection = -1;
          if (
            (edgeStrength > 0.05 &&
              !isBraille &&
              (edgeStrength > 0.3 && useEdgeGlyphs
                ? ((edgeDirection = edgesAt5908 ? edgesAt5908.dir[cellIndex] : -1),
                  (cellLuminance = Math.max(cellLuminance, 0.55 + 0.45 * edgeStrength)))
                : (cellLuminance = Math.max(cellLuminance, edgeStrength * 0.9))),
            !isBraille && edgeDirection < 0 && cellLuminance < cutoff)
          )
            continue;
          if (isTile) {
            let tileNoise =
                (seededNoise(cellIndex * 0.37 + Math.floor(timeAt5938 * 6) * 5.1) - 0.5) * 0.06,
              tileTone = Math.max(
                0,
                Math.min(
                  1,
                  (optionsAt4831.lightBg ? 1 - cellLuminance : cellLuminance) + tileNoise,
                ),
              ),
              glyphJitter = Math.floor(seededNoise(cellIndex * 1.337 + 0.5) * 3) - 1,
              tileGlyphIndex = Math.max(
                0,
                Math.min(rampLength - 1, Math.floor((1 - tileTone) * rampLength) + glyphJitter),
              ),
              tileRed,
              tileGreen,
              tileBlue;
            if (optionsAt4831.colorMode === `source`) {
              let adjustedRedAt8085 =
                  (sourceRed / 255 - 0.5) * contrastFactor + 0.5 + brightnessOffset,
                adjustedGreenAt8105 =
                  (sourceGreen / 255 - 0.5) * contrastFactor + 0.5 + brightnessOffset,
                adjustedBlueAt8125 =
                  (sourceBlue / 255 - 0.5) * contrastFactor + 0.5 + brightnessOffset,
                sourceLuminanceAt8145 =
                  0.299 * adjustedRedAt8085 +
                  0.587 * adjustedGreenAt8105 +
                  0.114 * adjustedBlueAt8125;
              ((adjustedRedAt8085 =
                sourceLuminanceAt8145 +
                (adjustedRedAt8085 - sourceLuminanceAt8145) * saturationFactor),
                (adjustedGreenAt8105 =
                  sourceLuminanceAt8145 +
                  (adjustedGreenAt8105 - sourceLuminanceAt8145) * saturationFactor),
                (adjustedBlueAt8125 =
                  sourceLuminanceAt8145 +
                  (adjustedBlueAt8125 - sourceLuminanceAt8145) * saturationFactor),
                (tileRed = Math.max(0, Math.min(255, adjustedRedAt8085 * 255))),
                (tileGreen = Math.max(0, Math.min(255, adjustedGreenAt8105 * 255))),
                (tileBlue = Math.max(0, Math.min(255, adjustedBlueAt8125 * 255))));
            } else if (optionsAt4831.colorMode === `palette`) {
              let paletteOffsetAt8343 = Math.min(255, Math.round(tileTone * 255)) * 3;
              ((tileRed = paletteLutAt5995[paletteOffsetAt8343]),
                (tileGreen = paletteLutAt5995[paletteOffsetAt8343 + 1]),
                (tileBlue = paletteLutAt5995[paletteOffsetAt8343 + 2]));
            } else {
              let grayValue = optionsAt4831.lightBg ? 78 + 144 * tileTone : 46 + 160 * tileTone;
              ((tileRed = Math.min(255, grayValue * 0.94)),
                (tileGreen = Math.min(255, grayValue * 0.98)),
                (tileBlue = Math.min(255, grayValue * 1.04 + 4)));
            }
            let tileLuminance = (0.299 * tileRed + 0.587 * tileGreen + 0.114 * tileBlue) / 255,
              tileAlpha =
                glyphFade > 0
                  ? Math.round(255 * (1 - glyphFade + glyphFade * Math.min(1, cellLuminance * 1.1)))
                  : 255,
              animationStep = Math.floor(timeAt5938 * 2.4 + (cellIndex % 997) / 97),
              accentNoise = seededNoise(cellIndex * 0.731 + animationStep * 13.17),
              accentColor = tileAccentColors[cellIndex % tileAccentColors.length],
              accentAmount = optionsAt4831.tileAccent / 100,
              flipAmount = optionsAt4831.tileFlip / 100,
              softness = optionsAt4831.tileSoft / 100;
            if (cellLuminance < 0.6 * softness) {
              let usePunctuation = cellLuminance >= 0.4 * softness,
                punctuationNoise = seededNoise(cellIndex * 0.917 + 3.1),
                punctuationGlyph = usePunctuation
                  ? 2 + (punctuationNoise < 0.5 ? colonIndex : semicolonIndex)
                  : 2 + rampLength + Math.floor(punctuationNoise * 4),
                backgroundScale = optionsAt4831.lightBg ? 0.72 : 1,
                punctuationColor =
                  accentNoise < 0.07 * accentAmount
                    ? accentColor
                    : [
                        tileRed * backgroundScale,
                        tileGreen * backgroundScale,
                        tileBlue * backgroundScale,
                      ];
              (appendInstance(
                columnIndexAt6410,
                rowIndexAt6390,
                punctuationGlyph,
                Math.round(punctuationColor[0]),
                Math.round(punctuationColor[1]),
                Math.round(punctuationColor[2]),
                tileAlpha,
              ),
                (glyphIndicesAt5308[cellIndex] = punctuationGlyph));
              continue;
            }
            let useLightInk =
                optionsAt4831.tileInk === `light` ||
                (optionsAt4831.tileInk === `auto` && tileLuminance <= 0.42),
              inkRed = useLightInk ? 238 : 14,
              inkGreen = useLightInk ? 236 : 15,
              inkBlue = useLightInk ? 230 : 19;
            (accentNoise < 0.09 * accentAmount
              ? ((inkRed = accentColor[0]), (inkGreen = accentColor[1]), (inkBlue = accentColor[2]))
              : accentNoise >= 0.09 &&
                accentNoise < 0.09 + 0.04 * flipAmount &&
                (optionsAt4831.tileInk !== `auto` ||
                  Math.abs((useLightInk ? 14 : 255) / 255 - tileLuminance) > 0.3) &&
                (inkRed = inkGreen = inkBlue = useLightInk ? 14 : 255),
              appendInstance(
                columnIndexAt6410,
                rowIndexAt6390,
                0,
                Math.round(tileRed),
                Math.round(tileGreen),
                Math.round(tileBlue),
                tileAlpha,
              ),
              appendInstance(
                columnIndexAt6410,
                rowIndexAt6390,
                2 + tileGlyphIndex,
                inkRed,
                inkGreen,
                inkBlue,
                tileAlpha,
              ),
              (glyphIndicesAt5308[cellIndex] = 2 + tileGlyphIndex));
            continue;
          }
          let glyphIndexAt9222 = 0;
          if (isBraille) glyphIndexAt9222 = brailleBitsAt6488;
          else if (edgeDirection >= 0) glyphIndexAt9222 = rampLength + edgeDirection;
          else if (isDither) {
            let matrixSizeAt9270 = ditherMatrix.length,
              threshold =
                optionsAt4831.ditherPattern === `noise`
                  ? seededNoise(
                      columnIndexAt6410 +
                        rowIndexAt6390 * 4099 +
                        (shimmer > 0 ? Math.floor(timeAt5938 * 8) * 17 : 0),
                    )
                  : (ditherMatrix[rowIndexAt6390 % matrixSizeAt9270][
                      columnIndexAt6410 % matrixSizeAt9270
                    ] +
                      0.5) /
                    (matrixSizeAt9270 * matrixSizeAt9270);
            if (cellLuminance <= threshold) continue;
            glyphIndexAt9222 = 0;
          } else if (isDots) {
            if (
              ((glyphIndexAt9222 = Math.min(15, Math.floor((1 - cellLuminance) * 16))),
              glyphIndexAt9222 >= 15)
            )
              continue;
          } else if (
            ((glyphIndexAt9222 = Math.min(
              rampLength - 1,
              Math.floor((1 - cellLuminance) * rampLength),
            )),
            ramp[glyphIndexAt9222] === ` `)
          )
            continue;
          let outputRed, outputGreen, outputBlue;
          if (optionsAt4831.colorMode === `mono`)
            ((outputRed = monoRed), (outputGreen = monoGreen), (outputBlue = monoBlue));
          else if (optionsAt4831.colorMode === `palette`) {
            let paletteOffsetAt9608 =
              Math.min(
                255,
                Math.round(
                  (optionsAt4831.lightBg ? 0.05 + 0.35 * cellLuminance : cellLuminance) * 255,
                ),
              ) * 3;
            ((outputRed = paletteLutAt5995[paletteOffsetAt9608]),
              (outputGreen = paletteLutAt5995[paletteOffsetAt9608 + 1]),
              (outputBlue = paletteLutAt5995[paletteOffsetAt9608 + 2]));
          } else {
            let adjustedRedAt9700 = sourceRed / 255,
              adjustedGreenAt9708 = sourceGreen / 255,
              adjustedBlueAt9716 = sourceBlue / 255;
            ((adjustedRedAt9700 =
              (adjustedRedAt9700 - 0.5) * contrastFactor + 0.5 + brightnessOffset),
              (adjustedGreenAt9708 =
                (adjustedGreenAt9708 - 0.5) * contrastFactor + 0.5 + brightnessOffset),
              (adjustedBlueAt9716 =
                (adjustedBlueAt9716 - 0.5) * contrastFactor + 0.5 + brightnessOffset));
            let sourceLuminanceAt9776 =
              0.299 * adjustedRedAt9700 + 0.587 * adjustedGreenAt9708 + 0.114 * adjustedBlueAt9716;
            ((adjustedRedAt9700 =
              sourceLuminanceAt9776 +
              (adjustedRedAt9700 - sourceLuminanceAt9776) * saturationFactor),
              (adjustedGreenAt9708 =
                sourceLuminanceAt9776 +
                (adjustedGreenAt9708 - sourceLuminanceAt9776) * saturationFactor),
              (adjustedBlueAt9716 =
                sourceLuminanceAt9776 +
                (adjustedBlueAt9716 - sourceLuminanceAt9776) * saturationFactor),
              (adjustedRedAt9700 = adjustedRedAt9700 < 0 ? 0 : adjustedRedAt9700),
              (adjustedGreenAt9708 = adjustedGreenAt9708 < 0 ? 0 : adjustedGreenAt9708),
              (adjustedBlueAt9716 = adjustedBlueAt9716 < 0 ? 0 : adjustedBlueAt9716));
            let maxChannel = Math.max(adjustedRedAt9700, adjustedGreenAt9708, adjustedBlueAt9716),
              targetValue = optionsAt4831.lightBg ? 0.72 : 0.72 + 0.28 * cellLuminance,
              colorScale = maxChannel > 0.02 ? targetValue / maxChannel : 0;
            ((outputRed = Math.min(255, adjustedRedAt9700 * colorScale * 255)),
              (outputGreen = Math.min(255, adjustedGreenAt9708 * colorScale * 255)),
              (outputBlue = Math.min(255, adjustedBlueAt9716 * colorScale * 255)),
              maxChannel <= 0.02 && (outputRed = outputGreen = outputBlue = targetValue * 255));
          }
          let wordOffsetAt10025 = instanceCount * 6,
            byteOffsetAt10031 = instanceCount * 12;
          ((instanceWords[wordOffsetAt10025] = columnIndexAt6410),
            (instanceWords[wordOffsetAt10025 + 1] = rowIndexAt6390),
            (instanceWords[wordOffsetAt10025 + 2] = glyphIndexAt9222),
            (instanceWords[wordOffsetAt10025 + 3] = 0),
            (instanceBytes[byteOffsetAt10031 + 8] = outputRed),
            (instanceBytes[byteOffsetAt10031 + 9] = outputGreen),
            (instanceBytes[byteOffsetAt10031 + 10] = outputBlue),
            (instanceBytes[byteOffsetAt10031 + 11] =
              glyphFade > 0
                ? Math.round(255 * (1 - glyphFade + glyphFade * Math.min(1, cellLuminance * 1.1)))
                : 255),
            (glyphIndicesAt5308[cellIndex] = glyphIndexAt9222),
            instanceCount++);
        }
      return {
        cols: columnsAt4843,
        rows: rowsAt4856,
        count: instanceCount,
        buf: this.buf,
        glyphs: glyphIndicesAt5308,
        style: styleAt4851,
      };
    }
  };
function cellsToText(cellsAt10242) {
  let {
      cols: columnsAt10254,
      rows: rowsAt10261,
      glyphs: glyphIndicesAt10270,
      style: styleAt10278,
    } = cellsAt10242,
    textLines = [],
    rowStep = resolveCellAspect(styleAt10278.kind) === 1 ? 2 : 1;
  for (let rowIndexAt10316 = 0; rowIndexAt10316 < rowsAt10261; rowIndexAt10316 += rowStep) {
    let textLine = ``;
    for (let columnIndexAt10347 = 0; columnIndexAt10347 < columnsAt10254; columnIndexAt10347++) {
      let glyphIndexAt10364 =
        glyphIndicesAt10270[rowIndexAt10316 * columnsAt10254 + columnIndexAt10347];
      glyphIndexAt10364 === 65535
        ? (textLine += styleAt10278.kind === `braille` ? `⠀` : ` `)
        : styleAt10278.kind === `braille`
          ? (textLine += String.fromCharCode(10240 + glyphIndexAt10364))
          : styleAt10278.kind === `lego`
            ? (textLine += `▣`)
            : styleAt10278.kind === `tiles`
              ? (textLine +=
                  glyphIndexAt10364 >= 2
                    ? ([...styleAt10278.ramp, ...".',`"][glyphIndexAt10364 - 2] ?? ` `)
                    : ` `)
              : styleAt10278.kind === `dither`
                ? (textLine += `█`)
                : styleAt10278.kind === `dots`
                  ? (textLine +=
                      dotTextGlyphs[
                        Math.min(
                          dotTextGlyphs.length - 1,
                          Math.floor((glyphIndexAt10364 / 16) * dotTextGlyphs.length),
                        )
                      ])
                  : glyphIndexAt10364 >= styleAt10278.ramp.length
                    ? (textLine +=
                        edgeDirectionGlyphs[glyphIndexAt10364 - styleAt10278.ramp.length] ?? ` `)
                    : (textLine += styleAt10278.ramp[glyphIndexAt10364]);
    }
    textLines.push(styleAt10278.kind === `braille` ? textLine : textLine.replace(/\s+$/, ``));
  }
  return textLines.join(`
`);
}
var glyphAtlasCache = new Map(),
  fontFamilies = {
    geist: `"Geist Mono Variable", ui-monospace, "Cascadia Mono", Menlo, Consolas, monospace`,
    system: `ui-monospace, "Courier New", Courier, monospace`,
  };
function getGlyphAtlas(
  styleAt10945,
  fontId,
  cellWidthAt10949,
  cellHeightAt10951,
  tileGapAt10953 = 0,
) {
  let selectedFont = styleAt10945.kind === `ramp` ? fontId : `geist`,
    effectiveGap = styleAt10945.kind === `tiles` ? tileGapAt10953 : 0,
    cacheKeyAt11013 = `${styleAt10945.key}|${selectedFont}|${cellWidthAt10949}x${cellHeightAt10951}${effectiveGap ? `|g${effectiveGap}` : ``}`,
    cachedAtlas = glyphAtlasCache.get(cacheKeyAt11013);
  if (cachedAtlas) return cachedAtlas;
  glyphAtlasCache.size > 10 && glyphAtlasCache.clear();
  let atlasAt11107 = createGlyphAtlas(
    cacheKeyAt11013,
    styleAt10945,
    fontFamilies[selectedFont],
    cellWidthAt10949,
    cellHeightAt10951,
    effectiveGap,
  );
  return (glyphAtlasCache.set(cacheKeyAt11013, atlasAt11107), atlasAt11107);
}
function createGlyphAtlas(
  atlasKey,
  styleAt11160,
  fontFamily,
  cellWidthAt11164,
  cellHeightAt11166,
  tileGapAt11168,
) {
  let glyphCount =
      styleAt11160.kind === `braille`
        ? 256
        : styleAt11160.kind === `dots`
          ? 16
          : styleAt11160.kind === `dither`
            ? 1
            : styleAt11160.kind === `lego`
              ? 3
              : styleAt11160.kind === `tiles`
                ? 2 + styleAt11160.ramp.length + 4
                : styleAt11160.ramp.length +
                  (styleAt11160.edgeGlyphs ? edgeDirectionGlyphs.length : 0),
    atlasColumns = Math.max(
      1,
      Math.ceil(Math.sqrt((glyphCount * cellHeightAt11166) / cellWidthAt11164)),
    ),
    atlasRows = Math.ceil(glyphCount / atlasColumns),
    atlasCanvas = document.createElement(`canvas`);
  ((atlasCanvas.width = atlasColumns * cellWidthAt11164),
    (atlasCanvas.height = atlasRows * cellHeightAt11166));
  let atlasContext = atlasCanvas.getContext(`2d`);
  atlasContext.fillStyle = `#fff`;
  let glyphOriginAt11499 = (glyphIndexAt11501) => [
    (glyphIndexAt11501 % atlasColumns) * cellWidthAt11164,
    Math.floor(glyphIndexAt11501 / atlasColumns) * cellHeightAt11166,
  ];
  if (styleAt11160.kind === `braille`) {
    let dotRadius = Math.min(cellWidthAt11164 / 4, cellHeightAt11166 / 8) * 0.78;
    for (let brailleBitsAt11589 = 0; brailleBitsAt11589 < 256; brailleBitsAt11589++) {
      let [originXAt11608, originYAt11610] = glyphOriginAt11499(brailleBitsAt11589);
      for (let dotRowAt11626 = 0; dotRowAt11626 < 4; dotRowAt11626++)
        for (let dotColumnAt11646 = 0; dotColumnAt11646 < 2; dotColumnAt11646++) {
          let dotBit = [
            [1, 8],
            [2, 16],
            [4, 32],
            [64, 128],
          ][dotRowAt11626][dotColumnAt11646];
          brailleBitsAt11589 & dotBit &&
            (atlasContext.beginPath(),
            atlasContext.arc(
              originXAt11608 + cellWidthAt11164 * (0.25 + 0.5 * dotColumnAt11646),
              originYAt11610 + cellHeightAt11166 * (0.125 + 0.25 * dotRowAt11626),
              dotRadius,
              0,
              Math.PI * 2,
            ),
            atlasContext.fill());
        }
    }
  } else if (styleAt11160.kind === `dither`)
    atlasContext.fillRect(0, 0, cellWidthAt11164, cellHeightAt11166);
  else if (styleAt11160.kind === `dots`) {
    let maxRadius = (Math.min(cellWidthAt11164, cellHeightAt11166) / 2) * 0.95;
    for (let glyphIndexAt11892 = 0; glyphIndexAt11892 < 16; glyphIndexAt11892++) {
      let intensity = (15 - glyphIndexAt11892) / 15,
        radiusAt11922 = maxRadius * Math.sqrt(intensity);
      if (radiusAt11922 < 0.4) continue;
      let [originXAt11960, originYAt11962] = glyphOriginAt11499(glyphIndexAt11892);
      (atlasContext.beginPath(),
        atlasContext.arc(
          originXAt11960 + cellWidthAt11164 / 2,
          originYAt11962 + cellHeightAt11166 / 2,
          radiusAt11922,
          0,
          Math.PI * 2,
        ),
        atlasContext.fill());
    }
  } else if (styleAt11160.kind === `lego`)
    drawBrickAtlas(atlasContext, glyphOriginAt11499, cellWidthAt11164, cellHeightAt11166);
  else if (styleAt11160.kind === `tiles`) {
    let tileInset = cellWidthAt11164 * 0.24 * (tileGapAt11168 / 100);
    {
      let [originXAt12113, originYAt12115] = glyphOriginAt11499(0);
      atlasContext.fillRect(
        originXAt12113 + tileInset,
        originYAt12115 + tileInset,
        cellWidthAt11164 - tileInset,
        cellHeightAt11166 - tileInset,
      );
    }
    {
      let [originXAt12156, originYAt12158] = glyphOriginAt11499(1),
        borderThickness = Math.max(1, Math.round(cellWidthAt11164 / 14));
      (atlasContext.fillRect(originXAt12156, originYAt12158, cellWidthAt11164, borderThickness),
        atlasContext.fillRect(originXAt12156, originYAt12158, borderThickness, cellHeightAt11166));
    }
    ((atlasContext.font = `600 ${Math.round(cellHeightAt11166 * 0.74)}px ${fontFamily}`),
      (atlasContext.textAlign = `center`),
      (atlasContext.textBaseline = `middle`),
      [...styleAt11160.ramp, ...".',`"].forEach((glyphCharacterAt12354, glyphIndexAt12356) => {
        let [originXAt12365, originYAt12367] = glyphOriginAt11499(2 + glyphIndexAt12356);
        atlasContext.fillText(
          glyphCharacterAt12354,
          originXAt12365 + cellWidthAt11164 / 2 + tileInset / 2,
          originYAt12367 + cellHeightAt11166 / 2 + tileInset / 2 + 1,
        );
      }));
  } else if (styleAt11160.kind === `blocks`) {
    let blockSize = Math.max(1, Math.round(cellWidthAt11164 / 6)),
      shadeLevels = [1, 0.75, 0.5, 0.25, 0];
    styleAt11160.ramp.forEach((t, glyphIndexAt12513) => {
      let fillFraction = shadeLevels[Math.min(glyphIndexAt12513, shadeLevels.length - 1)];
      if (fillFraction === 0) return;
      let [originXAt12570, originYAt12572] = glyphOriginAt11499(glyphIndexAt12513);
      if (fillFraction === 1)
        atlasContext.fillRect(originXAt12570, originYAt12572, cellWidthAt11164, cellHeightAt11166);
      else
        for (let blockRow = 0; blockRow * blockSize < cellHeightAt11166; blockRow++)
          for (let blockColumn = 0; blockColumn * blockSize < cellWidthAt11164; blockColumn++)
            (fillFraction === 0.5
              ? (blockColumn + blockRow) % 2 == 0
              : fillFraction === 0.75
                ? blockColumn % 2 != 1 || blockRow % 2 != 1
                : blockColumn % 2 == 0 && blockRow % 2 == 0) &&
              atlasContext.fillRect(
                originXAt12570 + blockColumn * blockSize,
                originYAt12572 + blockRow * blockSize,
                Math.min(blockSize, cellWidthAt11164 - blockColumn * blockSize),
                Math.min(blockSize, cellHeightAt11166 - blockRow * blockSize),
              );
    });
  } else {
    let fontSize = Math.round(cellHeightAt11166 * 0.84);
    ((atlasContext.font = `${fontSize}px ${fontFamily}`),
      (atlasContext.textAlign = `center`),
      (atlasContext.textBaseline = `alphabetic`),
      (styleAt11160.edgeGlyphs
        ? [...styleAt11160.ramp, ...edgeDirectionGlyphs]
        : styleAt11160.ramp
      ).forEach((glyphCharacterAt12926, glyphIndexAt12928) => {
        if (glyphCharacterAt12926 === ` `) return;
        let [originXAt12955, originYAt12957] = glyphOriginAt11499(glyphIndexAt12928);
        atlasContext.fillText(
          glyphCharacterAt12926,
          originXAt12955 + cellWidthAt11164 / 2,
          originYAt12957 + cellHeightAt11166 * 0.5 + fontSize * 0.35,
        );
      }));
  }
  return {
    key: atlasKey,
    canvas: atlasCanvas,
    cols: atlasColumns,
    cellW: cellWidthAt11164,
    cellH: cellHeightAt11166,
    count: glyphCount,
  };
}
function drawBrickAtlas(contextAt13065, glyphOriginAt13067, cellWidthAt13069, cellHeightAt13071) {
  let minDimension = Math.min(cellWidthAt13069, cellHeightAt13071),
    inset = minDimension >= 6 ? Math.max(1, Math.round(minDimension * 0.05)) : 0,
    edgeThickness = Math.max(1, Math.round(minDimension * 0.07)),
    cornerRadius = minDimension * 0.09,
    centerXAt13173 = cellWidthAt13069 / 2,
    centerYAt13179 = cellHeightAt13071 / 2,
    studRadius = minDimension * 0.29,
    brickPath = (originXAt13196, originYAt13198) => {
      contextAt13065.beginPath();
      let insetX = originXAt13196 + inset,
        insetY = originYAt13198 + inset,
        innerWidth = cellWidthAt13069 - 2 * inset,
        innerHeight = cellHeightAt13071 - 2 * inset;
      typeof contextAt13065.roundRect == `function`
        ? contextAt13065.roundRect(insetX, insetY, innerWidth, innerHeight, cornerRadius)
        : contextAt13065.rect(insetX, insetY, innerWidth, innerHeight);
    },
    studPath = (originXAt13323, originYAt13325, offsetX = 0, offsetY = 0) => {
      (contextAt13065.beginPath(),
        contextAt13065.arc(
          originXAt13323 + centerXAt13173 + offsetX,
          originYAt13325 + centerYAt13179 + offsetY,
          studRadius,
          0,
          Math.PI * 2,
        ));
    };
  {
    let [originXAt13391, originYAt13393] = glyphOriginAt13067(0);
    ((contextAt13065.fillStyle = `#fff`),
      brickPath(originXAt13391, originYAt13393),
      contextAt13065.fill());
  }
  {
    let [originXAt13441, originYAt13443] = glyphOriginAt13067(1);
    (contextAt13065.save(),
      brickPath(originXAt13441, originYAt13443),
      contextAt13065.clip(),
      (contextAt13065.fillStyle = `rgba(255,255,255,0.95)`),
      contextAt13065.fillRect(
        originXAt13441 + inset,
        originYAt13443 + cellHeightAt13071 - inset - edgeThickness,
        cellWidthAt13069 - 2 * inset,
        edgeThickness,
      ),
      contextAt13065.fillRect(
        originXAt13441 + cellWidthAt13069 - inset - edgeThickness,
        originYAt13443 + inset,
        edgeThickness,
        cellHeightAt13071 - 2 * inset,
      ),
      (contextAt13065.fillStyle = `rgba(255,255,255,0.8)`),
      studPath(originXAt13441, originYAt13443, minDimension * 0.045, minDimension * 0.06),
      contextAt13065.fill(),
      (contextAt13065.globalCompositeOperation = `destination-out`),
      (contextAt13065.fillStyle = `#000`),
      studPath(originXAt13441, originYAt13443),
      contextAt13065.fill(),
      (contextAt13065.globalCompositeOperation = `source-over`),
      contextAt13065.save(),
      studPath(originXAt13441, originYAt13443),
      contextAt13065.clip());
    let studGradient = contextAt13065.createRadialGradient(
      originXAt13441 + centerXAt13173 - minDimension * 0.1,
      originYAt13443 + centerYAt13179 - minDimension * 0.12,
      studRadius * 0.25,
      originXAt13441 + centerXAt13173,
      originYAt13443 + centerYAt13179,
      studRadius * 1.08,
    );
    (studGradient.addColorStop(0, `rgba(255,255,255,0)`),
      studGradient.addColorStop(1, `rgba(255,255,255,0.7)`),
      (contextAt13065.fillStyle = studGradient),
      contextAt13065.fillRect(originXAt13441, originYAt13443, cellWidthAt13069, cellHeightAt13071),
      contextAt13065.restore(),
      contextAt13065.restore());
  }
  {
    let [originXAt14003, originYAt14005] = glyphOriginAt13067(2);
    (contextAt13065.save(),
      brickPath(originXAt14003, originYAt14005),
      contextAt13065.clip(),
      (contextAt13065.fillStyle = `rgba(255,255,255,0.95)`),
      contextAt13065.fillRect(
        originXAt14003 + inset,
        originYAt14005 + inset,
        cellWidthAt13069 - 2 * inset,
        edgeThickness,
      ),
      contextAt13065.fillRect(
        originXAt14003 + inset,
        originYAt14005 + inset,
        edgeThickness,
        cellHeightAt13071 - 2 * inset,
      ),
      contextAt13065.save(),
      studPath(originXAt14003, originYAt14005),
      contextAt13065.clip());
    let highlightGradientAt14160 = contextAt13065.createRadialGradient(
      originXAt14003 + centerXAt13173 - minDimension * 0.09,
      originYAt14005 + centerYAt13179 - minDimension * 0.11,
      0,
      originXAt14003 + centerXAt13173 - minDimension * 0.09,
      originYAt14005 + centerYAt13179 - minDimension * 0.11,
      studRadius * 0.9,
    );
    (highlightGradientAt14160.addColorStop(0, `rgba(255,255,255,0.95)`),
      highlightGradientAt14160.addColorStop(1, `rgba(255,255,255,0)`),
      (contextAt13065.fillStyle = highlightGradientAt14160),
      contextAt13065.fillRect(originXAt14003, originYAt14005, cellWidthAt13069, cellHeightAt13071),
      contextAt13065.restore(),
      contextAt13065.restore());
  }
}
var EdgeWorkerClient = class {
    worker = null;
    pending = new Map();
    nextId = 1;
    get busy() {
      return this.pending.size > 0;
    }
    ensure() {
      return (
        this.worker ||
          ((this.worker = new Worker(
            new URL(`./edge.worker.js`, `` + import.meta.url),
            {
              type: `module`,
            },
          )),
          (this.worker.onmessage = (messageEvent) => {
            let resolveRequestAt14640 = this.pending.get(messageEvent.data.id);
            resolveRequestAt14640 &&
              (this.pending.delete(messageEvent.data.id),
              resolveRequestAt14640({
                cols: messageEvent.data.cols,
                rows: messageEvent.data.rows,
                strength: messageEvent.data.strength,
                dir: messageEvent.data.dir,
              }));
          })),
        this.worker
      );
    }
    compute(pixels, sampleWidthAt14809, sampleHeightAt14811, columnsAt14813, rowsAt14815, smooth) {
      let requestId = this.nextId++,
        pixelBuffer = pixels.buffer,
        requestMessage = {
          id: requestId,
          buf: pixelBuffer,
          w: sampleWidthAt14809,
          h: sampleHeightAt14811,
          cols: columnsAt14813,
          rows: rowsAt14815,
          smooth: smooth,
        };
      return new Promise((resolveRequestAt14916) => {
        (this.pending.set(requestId, resolveRequestAt14916),
          this.ensure().postMessage(requestMessage, [pixelBuffer]));
      });
    }
  },
  filmFragmentShader = `#version 300 es
precision highp float;
uniform sampler2D u_tex;
uniform float u_time, u_grain, u_glow, u_blur, u_fringe, u_warm;
uniform vec4 u_tone;        // contrast factor, brightness offset, 1 / gamma, unused
uniform vec2 u_aspect;      // picture width / height normalised, for round glow
in vec2 v_uv;
out vec4 o;

vec3 samp(vec2 uv) { return texture(u_tex, vec2(clamp(uv.x, 0.0, 1.0), 1.0 - clamp(uv.y, 0.0, 1.0))).rgb; }
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 uv = v_uv;
  vec2 cc = uv - 0.5;
  float r2 = dot(cc, cc);

  // Soft sideways blur, with the red and blue channels pulled apart toward the edges.
  vec2 fr = cc * u_fringe * 0.014 * (0.35 + 2.0 * r2);
  float span = u_blur * 0.011;
  vec3 col = vec3(0.0);
  for (int i = -3; i <= 3; i++) {
    float t = float(i) / 3.0;
    float w = 1.0 - 0.6 * abs(t);
    vec2 d = vec2(t * span, t * span * 0.12);
    col += vec3(samp(uv + d + fr).r, samp(uv + d).g, samp(uv + d - fr).b) * w;
  }
  col /= 4.6;

  // Halation: bright parts bleed a warm red-orange glow into their surroundings.
  vec3 hal = vec3(0.0);
  for (int k = 0; k < 16; k++) {
    float a = float(k) * 2.39996;
    float rad = (0.004 + 0.032 * sqrt(float(k) / 16.0)) * (0.4 + u_glow);
    vec3 s = samp(uv + vec2(cos(a), sin(a)) * rad * u_aspect);
    hal += max(s - 0.6, 0.0);
  }
  hal /= 16.0;
  col += hal * vec3(1.0, 0.5, 0.28) * u_glow * 1.0 + hal * 0.25 * u_glow;

  // Tone from the Tone section, then the film curve: crushed blacks, a gentle shoulder.
  col = (col - 0.5) * u_tone.x + 0.5 + u_tone.y;
  col = pow(clamp(col, 0.0, 1.0), vec3(u_tone.z));
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.22);
  float lum = dot(col, vec3(0.299, 0.587, 0.114));

  // Warm cast: amber in the shadows, a touch of cream in the highlights.
  col += vec3(0.045, 0.018, -0.02) * (1.0 - lum) * u_warm;
  col *= mix(vec3(1.0), vec3(1.05, 1.0, 0.93), u_warm * smoothstep(0.4, 1.0, lum));

  // Grain: strongest in the mid tones, a little colour in it, changes 24 times a second.
  float f = floor(u_time * 24.0);
  float n = hash(gl_FragCoord.xy + f * 17.13) - 0.5;
  float n2 = hash(gl_FragCoord.xy * 1.7 + f * 31.7 + 5.0) - 0.5;
  float amp = u_grain * 0.3 * (0.45 + 0.55 * (1.0 - abs(lum - 0.5) * 2.0));
  col += (vec3(n) + vec3(n2, -n2, n) * 0.35) * amp;

  o = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,
  particleGridSide = 724,
  particleCount = particleGridSide * particleGridSide,
  particleVertexShader = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D u_tex;
uniform vec2 u_fit;
uniform float u_px, u_dens, u_time, u_drift, u_splash, u_gather, u_depth, u_melt, u_amount;
uniform vec4 u_tone;        // contrast factor, brightness offset, 1 / gamma, cutoff 0..1
uniform vec4 u_look;        // colour mode (0 original, 1 mono, 2 palette), boost, invert, unused
uniform vec3 u_mono;
uniform vec3 u_pal[4];
out vec4 v_col;

float h(float n) {
  uint x = uint(n);
  x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16;
  return float(x & 0xffffffu) / 16777216.0;
}

void main() {
  int id = gl_VertexID;
  float fx = float(id % ${particleGridSide}), fy = float(id / ${particleGridSide});
  float r1 = h(float(id) + 1.0), r2 = h(float(id) + 7.0), r3 = h(float(id) + 13.0), r4 = h(float(id) + 29.0);
  vec2 uv = (vec2(fx, fy) + vec2(r1, r2)) / ${particleGridSide}.0;
  vec3 c = texture(u_tex, uv).rgb;
  float lum0 = dot(c, vec3(0.299, 0.587, 0.114));
  // Tone: the same contrast, brightness and gamma as the other styles.
  float lum = clamp((lum0 - 0.5) * u_tone.x + 0.5 + u_tone.y, 0.0, 1.0);
  lum = pow(lum, u_tone.z);
  if (u_look.z > 0.5) lum = 1.0 - lum;
  float mx = lum;
  // Dark pixels carry no point, so the background stays empty.
  // Amount: only this share of the points is drawn; the rest are sent off screen.
  if (h(float(id) + 41.0) > u_amount) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    v_col = vec4(0.0);
    return;
  }
  // Hide shadows: tones darker than the cutoff carry no point.
  float cut = 0.18 + u_tone.w * 0.5;
  float live = smoothstep(cut, cut + 0.25, mx);

  vec2 p = (uv - 0.5) * 2.0;
  p.y = -p.y;
  float z = (lum - 0.35) * u_depth * 1.6;                 // brighter = closer

  // Breathing in place.
  float ph = u_time * (0.25 + r3 * 0.5) + r4 * 6.28;
  p += vec2(sin(ph * 1.3 + r1 * 9.0), cos(ph + r2 * 9.0)) * u_drift * 0.012 * (0.4 + r3);

  // Sparks: a share of the points leave to one side and fade on the way.
  float spark = step(1.0 - u_splash * 0.22, r4);
  float life = fract(u_time * (0.1 + r1 * 0.22) + r2);
  float alpha = 1.0;
  if (spark > 0.5) {
    float ease = life * life;
    float reach = (0.1 + r3 * 0.7) * (0.5 + u_splash);
    if (u_melt > 0.5) {
      p.y -= ease * reach * 0.5;
      p.x += (r1 - 0.5) * ease * 0.1;
    } else {
      p.x += ease * reach;
      p.y += (r1 - 0.5) * ease * 0.16 * (0.3 + u_splash) + sin(life * 5.0 + r2 * 6.0) * 0.01;
    }
    alpha = (1.0 - life) * smoothstep(0.0, 0.06, life);
  }
  // How tightly the swarm holds to the shape.
  p += (vec2(r1, r2) - 0.5) * (1.0 - u_gather) * 0.06;

  gl_Position = vec4((p * u_fit).xy, 0.0, 1.0);
  gl_PointSize = u_px * (1.1 + z * 0.7 + (spark > 0.5 ? 0.0 : r3 * 0.5));
  // Colour: the original, one colour, or a palette read along the brightness.
  vec3 col;
  if (u_look.x < 0.5) {
    col = mix(vec3(lum0), c, 1.0 + u_look.y) * (lum / max(lum0, 0.04));
    if (u_look.z > 0.5) col = vec3(lum) * normalize(c + 0.001) * 1.4;
    col = clamp(col, 0.0, 1.0) * 1.25;
  } else if (u_look.x < 1.5) {
    col = u_mono * (0.45 + 0.8 * lum);
  } else {
    float t = lum * 3.0;
    int i = int(min(2.0, floor(t)));
    col = mix(u_pal[i], u_pal[i + 1], t - float(i)) * 1.15;
  }
  v_col = vec4(col, alpha * live * (0.35 + 0.55 * r3) * u_dens * min(2.0, inversesqrt(max(u_amount, 0.05))));
}`,
  particleFragmentShader = `#version 300 es
precision mediump float;
in vec4 v_col;
out vec4 o;
void main() {
  float a = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5));
  o = vec4(v_col.rgb * v_col.a * a, v_col.a * a);
}`,
  fullscreenVertexShader = `#version 300 es
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,
  glyphVertexShader = `#version 300 es
layout(location = 0) in vec2 a_corner;
layout(location = 1) in uvec3 a_cell;
layout(location = 2) in vec4 a_color;
uniform vec2 u_cellPx;
uniform vec2 u_canvas;
uniform vec2 u_atlasCell;
uniform float u_atlasCols;
out vec2 v_uv;
out vec4 v_color;
void main() {
  vec2 px = (vec2(a_cell.xy) + a_corner) * u_cellPx;
  vec2 clip = px / u_canvas * 2.0 - 1.0;
  clip.y = -clip.y;
  gl_Position = vec4(clip, 0.0, 1.0);
  float g = float(a_cell.z);
  vec2 cell = vec2(mod(g, u_atlasCols), floor(g / u_atlasCols));
  v_uv = (cell + a_corner) * u_atlasCell;
  v_color = a_color;
}`,
  glyphFragmentShader = `#version 300 es
precision mediump float;
uniform sampler2D u_atlas;
in vec2 v_uv;
in vec4 v_color;
out vec4 o;
void main() {
  float a = texture(u_atlas, v_uv).a;
  o = vec4(v_color.rgb * a, a) * v_color.a;
}`,
  brightFragmentShader = `#version 300 es
precision mediump float;
uniform sampler2D u_src;
uniform vec2 u_texel;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = vec3(0.0);
  c += texture(u_src, v_uv + u_texel * vec2(-1.0, -1.0)).rgb;
  c += texture(u_src, v_uv + u_texel * vec2( 1.0, -1.0)).rgb;
  c += texture(u_src, v_uv + u_texel * vec2(-1.0,  1.0)).rgb;
  c += texture(u_src, v_uv + u_texel * vec2( 1.0,  1.0)).rgb;
  c *= 0.25;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  float k = smoothstep(0.12, 0.55, max(l, max(c.r, max(c.g, c.b)) * 0.6));
  o = vec4(c * k, 1.0);
}`,
  blurFragmentShader = `#version 300 es
precision mediump float;
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.2270270270;
  c += texture(u_src, v_uv + u_dir * 1.0).rgb * 0.1945945946;
  c += texture(u_src, v_uv - u_dir * 1.0).rgb * 0.1945945946;
  c += texture(u_src, v_uv + u_dir * 2.0).rgb * 0.1216216216;
  c += texture(u_src, v_uv - u_dir * 2.0).rgb * 0.1216216216;
  c += texture(u_src, v_uv + u_dir * 3.0).rgb * 0.0540540541;
  c += texture(u_src, v_uv - u_dir * 3.0).rgb * 0.0540540541;
  c += texture(u_src, v_uv + u_dir * 4.0).rgb * 0.0162162162;
  c += texture(u_src, v_uv - u_dir * 4.0).rgb * 0.0162162162;
  o = vec4(c, 1.0);
}`,
  compositeFragmentShader = `#version 300 es
precision highp float;
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform bool u_pass;
uniform float u_bloomAmt;
uniform float u_scan;
uniform float u_curve;
uniform float u_chroma;
uniform float u_vig;
uniform float u_grain;
uniform float u_flicker;
uniform float u_time;
uniform float u_rows;
in vec2 v_uv;
out vec4 o;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  if (u_pass) {
    o = texture(u_scene, v_uv);
    return;
  }

  vec2 uv = v_uv;
  vec2 cc = uv - 0.5;
  float r2 = dot(cc, cc);

  // Barrel distortion, normalised so the corners stay on the frame.
  if (u_curve > 0.0) {
    float k = u_curve * 0.5;
    uv = 0.5 + cc * (1.0 + k * r2) / (1.0 + k * 0.5);
  }

  // Chromatic aberration grows toward the edges.
  float off = u_chroma * 0.006 * (0.35 + 2.0 * r2);
  vec2 dir = normalize(cc + 1e-5);
  float r = texture(u_scene, uv + dir * off).r;
  float g = texture(u_scene, uv).g;
  float b = texture(u_scene, uv - dir * off).b;
  vec3 col = vec3(r, g, b);

  vec3 bloom = texture(u_bloom, uv).rgb;
  col += bloom * u_bloomAmt * 1.7;

  // Scanlines: one dark band per text row, slowly rolling when animated.
  if (u_scan > 0.0) {
    float l = sin((uv.y + u_time * 0.01) * u_rows * 6.2831853);
    col *= 1.0 - u_scan * 0.42 * (0.5 - 0.5 * l);
  }

  if (u_vig > 0.0) {
    col *= 1.0 - u_vig * 0.9 * smoothstep(0.28, 0.78, length(cc) * 1.25);
  }

  if (u_flicker > 0.0) {
    col *= 1.0 + (hash(vec2(floor(u_time * 24.0), 1.7)) - 0.5) * u_flicker * 0.16;
  }

  if (u_grain > 0.0) {
    float n = hash(gl_FragCoord.xy + fract(u_time) * 91.7) - 0.5;
    col += n * u_grain * 0.22;
  }

  // Rounded black corners when the screen is curved.
  float mask = 1.0;
  if (u_curve > 0.0) {
    vec2 d = abs(cc) - (0.5 - 0.03);
    float rr = length(max(d, 0.0));
    mask = 1.0 - smoothstep(0.0, 0.02, rr - 0.0);
    mask *= step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  }

  o = vec4(clamp(col, 0.0, 1.0) * mask, 1.0);
}`,
  underlayFragmentShader = `#version 300 es
precision highp float;
uniform sampler2D u_base;
uniform sampler2D u_glyphs;
uniform vec3 u_bg;
uniform float u_amount;
uniform float u_opacity;
uniform int u_mode;
in vec2 v_uv;
out vec4 o;

vec3 blendFn(vec3 b, vec3 s, int mode) {
  if (mode == 1) {                       // overlay
    return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, b));
  }
  if (mode == 2) {                       // soft light
    vec3 d = mix(((16.0 * b - 12.0) * b + 4.0) * b, sqrt(b), step(0.25, b));
    return mix(b - (1.0 - 2.0 * s) * b * (1.0 - b), b + (2.0 * s - 1.0) * (d - b), step(0.5, s));
  }
  if (mode == 3) return 1.0 - (1.0 - b) * (1.0 - s);   // screen
  if (mode == 4) return b * s;                         // multiply
  return s;                                            // normal
}

void main() {
  vec4 img = texture(u_base, vec2(v_uv.x, 1.0 - v_uv.y));
  vec3 onBg = mix(u_bg, img.rgb, img.a);
  vec3 base = mix(u_bg, onBg, u_amount);

  vec4 g = texture(u_glyphs, v_uv);
  vec3 src = g.a > 0.0 ? g.rgb / g.a : vec3(0.0);
  vec3 blended = blendFn(base, src, u_mode);
  o = vec4(mix(base, blended, g.a * u_opacity), 1.0);
}`,
  WebGLRenderer = class {
    canvas;
    gl;
    glyph;
    bright;
    blur;
    comp;
    blend;
    points;
    film;
    emptyVao;
    glyphVao;
    cornerBuf;
    instBuf;
    atlasTex;
    atlasKey = ``;
    scene = null;
    bloomA = null;
    bloomB = null;
    layer = null;
    baseTex;
    baseKey = ``;
    scratch = null;
    transparent;
    constructor(canvasAt26694, optionsAt26696) {
      ((this.canvas = canvasAt26694), (this.transparent = optionsAt26696.alpha));
      let glAt26742 = canvasAt26694.getContext(`webgl2`, {
        alpha: optionsAt26696.alpha,
        premultipliedAlpha: !0,
        antialias: !1,
        preserveDrawingBuffer: optionsAt26696.keepPixels ?? !0,
        powerPreference: `high-performance`,
      });
      if (!glAt26742) throw Error(`WebGL2 is not available in this browser.`);
      ((this.gl = glAt26742),
        (this.glyph = this.program(glyphVertexShader, glyphFragmentShader, [
          `u_cellPx`,
          `u_canvas`,
          `u_atlasCell`,
          `u_atlasCols`,
          `u_atlas`,
        ])),
        (this.bright = this.program(fullscreenVertexShader, brightFragmentShader, [
          `u_src`,
          `u_texel`,
        ])),
        (this.blur = this.program(fullscreenVertexShader, blurFragmentShader, [`u_src`, `u_dir`])),
        (this.comp = this.program(fullscreenVertexShader, compositeFragmentShader, [
          `u_scene`,
          `u_bloom`,
          `u_pass`,
          `u_bloomAmt`,
          `u_scan`,
          `u_curve`,
          `u_chroma`,
          `u_vig`,
          `u_grain`,
          `u_flicker`,
          `u_time`,
          `u_rows`,
        ])),
        (this.blend = this.program(fullscreenVertexShader, underlayFragmentShader, [
          `u_base`,
          `u_glyphs`,
          `u_bg`,
          `u_amount`,
          `u_tone`,
          `u_look`,
          `u_mono`,
          `u_pal`,
          `u_opacity`,
          `u_mode`,
        ])),
        (this.points = this.program(particleVertexShader, particleFragmentShader, [
          `u_tex`,
          `u_fit`,
          `u_px`,
          `u_dens`,
          `u_time`,
          `u_drift`,
          `u_splash`,
          `u_gather`,
          `u_depth`,
          `u_melt`,
          `u_amount`,
          `u_tone`,
          `u_look`,
          `u_mono`,
          `u_pal`,
        ])),
        (this.film = this.program(fullscreenVertexShader, filmFragmentShader, [
          `u_tex`,
          `u_time`,
          `u_grain`,
          `u_glow`,
          `u_blur`,
          `u_fringe`,
          `u_warm`,
          `u_tone`,
          `u_aspect`,
        ])),
        (this.emptyVao = glAt26742.createVertexArray()),
        (this.cornerBuf = glAt26742.createBuffer()),
        glAt26742.bindBuffer(glAt26742.ARRAY_BUFFER, this.cornerBuf),
        glAt26742.bufferData(
          glAt26742.ARRAY_BUFFER,
          new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
          glAt26742.STATIC_DRAW,
        ),
        (this.instBuf = glAt26742.createBuffer()),
        (this.glyphVao = glAt26742.createVertexArray()),
        glAt26742.bindVertexArray(this.glyphVao),
        glAt26742.bindBuffer(glAt26742.ARRAY_BUFFER, this.cornerBuf),
        glAt26742.enableVertexAttribArray(0),
        glAt26742.vertexAttribPointer(0, 2, glAt26742.FLOAT, !1, 0, 0),
        glAt26742.bindBuffer(glAt26742.ARRAY_BUFFER, this.instBuf),
        glAt26742.enableVertexAttribArray(1),
        glAt26742.vertexAttribIPointer(1, 3, glAt26742.UNSIGNED_SHORT, 12, 0),
        glAt26742.vertexAttribDivisor(1, 1),
        glAt26742.enableVertexAttribArray(2),
        glAt26742.vertexAttribPointer(2, 4, glAt26742.UNSIGNED_BYTE, !0, 12, 8),
        glAt26742.vertexAttribDivisor(2, 1),
        glAt26742.bindVertexArray(null),
        (this.atlasTex = glAt26742.createTexture()),
        (this.baseTex = glAt26742.createTexture()));
    }
    program(vertexSource, fragmentSource, uniformNames) {
      let glAt28478 = this.gl,
        compileShader = (shaderType, shaderSource) => {
          let shader = glAt28478.createShader(shaderType);
          if (
            (glAt28478.shaderSource(shader, shaderSource),
            glAt28478.compileShader(shader),
            !glAt28478.getShaderParameter(shader, glAt28478.COMPILE_STATUS))
          )
            throw Error(`Shader compile failed: ${glAt28478.getShaderInfoLog(shader)}`);
          return shader;
        },
        program = glAt28478.createProgram();
      if (
        (glAt28478.attachShader(program, compileShader(glAt28478.VERTEX_SHADER, vertexSource)),
        glAt28478.attachShader(program, compileShader(glAt28478.FRAGMENT_SHADER, fragmentSource)),
        glAt28478.linkProgram(program),
        !glAt28478.getProgramParameter(program, glAt28478.LINK_STATUS))
      )
        throw Error(`Program link failed: ${glAt28478.getProgramInfoLog(program)}`);
      let uniformLocations = {};
      for (let uniformName of uniformNames)
        uniformLocations[uniformName] = glAt28478.getUniformLocation(program, uniformName);
      return {
        prog: program,
        u: uniformLocations,
      };
    }
    target(existingTarget, widthAt28984, heightAt28986, filter) {
      let glAt28995 = this.gl;
      if (existingTarget && existingTarget.w === widthAt28984 && existingTarget.h === heightAt28986)
        return existingTarget;
      existingTarget &&
        (glAt28995.deleteTexture(existingTarget.tex),
        glAt28995.deleteFramebuffer(existingTarget.fbo));
      let texture = glAt28995.createTexture();
      (glAt28995.bindTexture(glAt28995.TEXTURE_2D, texture),
        glAt28995.texImage2D(
          glAt28995.TEXTURE_2D,
          0,
          glAt28995.RGBA8,
          widthAt28984,
          heightAt28986,
          0,
          glAt28995.RGBA,
          glAt28995.UNSIGNED_BYTE,
          null,
        ),
        glAt28995.texParameteri(glAt28995.TEXTURE_2D, glAt28995.TEXTURE_MIN_FILTER, filter),
        glAt28995.texParameteri(glAt28995.TEXTURE_2D, glAt28995.TEXTURE_MAG_FILTER, filter),
        glAt28995.texParameteri(
          glAt28995.TEXTURE_2D,
          glAt28995.TEXTURE_WRAP_S,
          glAt28995.CLAMP_TO_EDGE,
        ),
        glAt28995.texParameteri(
          glAt28995.TEXTURE_2D,
          glAt28995.TEXTURE_WRAP_T,
          glAt28995.CLAMP_TO_EDGE,
        ));
      let framebuffer = glAt28995.createFramebuffer();
      return (
        glAt28995.bindFramebuffer(glAt28995.FRAMEBUFFER, framebuffer),
        glAt28995.framebufferTexture2D(
          glAt28995.FRAMEBUFFER,
          glAt28995.COLOR_ATTACHMENT0,
          glAt28995.TEXTURE_2D,
          texture,
          0,
        ),
        {
          tex: texture,
          fbo: framebuffer,
          w: widthAt28984,
          h: heightAt28986,
        }
      );
    }
    uploadAtlas(atlasAt29628) {
      if (atlasAt29628.key === this.atlasKey) return;
      let glAt29667 = this.gl;
      (glAt29667.bindTexture(glAt29667.TEXTURE_2D, this.atlasTex),
        glAt29667.pixelStorei(glAt29667.UNPACK_FLIP_Y_WEBGL, !1),
        glAt29667.pixelStorei(glAt29667.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
        glAt29667.texImage2D(
          glAt29667.TEXTURE_2D,
          0,
          glAt29667.RGBA,
          glAt29667.RGBA,
          glAt29667.UNSIGNED_BYTE,
          atlasAt29628.canvas,
        ),
        glAt29667.texParameteri(
          glAt29667.TEXTURE_2D,
          glAt29667.TEXTURE_MIN_FILTER,
          glAt29667.NEAREST,
        ),
        glAt29667.texParameteri(
          glAt29667.TEXTURE_2D,
          glAt29667.TEXTURE_MAG_FILTER,
          glAt29667.NEAREST,
        ),
        glAt29667.texParameteri(
          glAt29667.TEXTURE_2D,
          glAt29667.TEXTURE_WRAP_S,
          glAt29667.CLAMP_TO_EDGE,
        ),
        glAt29667.texParameteri(
          glAt29667.TEXTURE_2D,
          glAt29667.TEXTURE_WRAP_T,
          glAt29667.CLAMP_TO_EDGE,
        ),
        (this.atlasKey = atlasAt29628.key));
    }
    uploadBase(sourceAt30157) {
      if (sourceAt30157.key !== null && sourceAt30157.key === this.baseKey) return;
      let glAt30209 = this.gl,
        maxTextureSize = Math.min(8192, glAt30209.getParameter(glAt30209.MAX_TEXTURE_SIZE)),
        uploadImage = sourceAt30157.el;
      if (Math.max(sourceAt30157.w, sourceAt30157.h) > maxTextureSize) {
        let resizeScale = maxTextureSize / Math.max(sourceAt30157.w, sourceAt30157.h),
          scratchCanvas = (this.scratch ??= document.createElement(`canvas`));
        ((scratchCanvas.width = Math.max(1, Math.round(sourceAt30157.w * resizeScale))),
          (scratchCanvas.height = Math.max(1, Math.round(sourceAt30157.h * resizeScale))),
          scratchCanvas
            .getContext(`2d`)
            .drawImage(sourceAt30157.el, 0, 0, scratchCanvas.width, scratchCanvas.height),
          (uploadImage = scratchCanvas));
      }
      (glAt30209.activeTexture(glAt30209.TEXTURE0),
        glAt30209.bindTexture(glAt30209.TEXTURE_2D, this.baseTex),
        glAt30209.pixelStorei(glAt30209.UNPACK_FLIP_Y_WEBGL, !1),
        glAt30209.pixelStorei(glAt30209.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
        glAt30209.texImage2D(
          glAt30209.TEXTURE_2D,
          0,
          glAt30209.RGBA,
          glAt30209.RGBA,
          glAt30209.UNSIGNED_BYTE,
          uploadImage,
        ),
        glAt30209.texParameteri(
          glAt30209.TEXTURE_2D,
          glAt30209.TEXTURE_MIN_FILTER,
          glAt30209.LINEAR,
        ),
        glAt30209.texParameteri(
          glAt30209.TEXTURE_2D,
          glAt30209.TEXTURE_MAG_FILTER,
          glAt30209.LINEAR,
        ),
        glAt30209.texParameteri(
          glAt30209.TEXTURE_2D,
          glAt30209.TEXTURE_WRAP_S,
          glAt30209.CLAMP_TO_EDGE,
        ),
        glAt30209.texParameteri(
          glAt30209.TEXTURE_2D,
          glAt30209.TEXTURE_WRAP_T,
          glAt30209.CLAMP_TO_EDGE,
        ),
        (this.baseKey = sourceAt30157.key));
    }
    fullscreen() {
      let glAt31018 = this.gl;
      (glAt31018.bindVertexArray(this.emptyVao), glAt31018.drawArrays(glAt31018.TRIANGLES, 0, 3));
    }
    draw(frame, effects) {
      let glAt31105 = this.gl,
        canvasWidthAt31115 = Math.round(frame.cols * frame.cellW),
        canvasHeight = Math.round(frame.rows * frame.cellH);
      (this.canvas.width !== canvasWidthAt31115 && (this.canvas.width = canvasWidthAt31115),
        this.canvas.height !== canvasHeight && (this.canvas.height = canvasHeight),
        (this.scene = this.target(this.scene, canvasWidthAt31115, canvasHeight, glAt31105.LINEAR)));
      let sceneTarget = this.scene;
      this.uploadAtlas(frame.atlas);
      let baseSourceAt31336 = frame.base;
      baseSourceAt31336 &&
        (this.layer = this.target(this.layer, canvasWidthAt31115, canvasHeight, glAt31105.LINEAR));
      let drawTarget = baseSourceAt31336 && this.layer ? this.layer : sceneTarget;
      (glAt31105.bindFramebuffer(glAt31105.FRAMEBUFFER, drawTarget.fbo),
        glAt31105.viewport(0, 0, canvasWidthAt31115, canvasHeight));
      let [backgroundRed, backgroundGreen, backgroundBlue, backgroundAlpha] = frame.bg;
      if (
        (baseSourceAt31336
          ? glAt31105.clearColor(0, 0, 0, 0)
          : glAt31105.clearColor(
              backgroundRed * backgroundAlpha,
              backgroundGreen * backgroundAlpha,
              backgroundBlue * backgroundAlpha,
              backgroundAlpha,
            ),
        glAt31105.clear(glAt31105.COLOR_BUFFER_BIT),
        frame.film)
      ) {
        let filmSource = frame.film;
        (this.uploadBase(filmSource),
          glAt31105.useProgram(this.film.prog),
          glAt31105.activeTexture(glAt31105.TEXTURE0),
          glAt31105.bindTexture(glAt31105.TEXTURE_2D, this.baseTex),
          glAt31105.uniform1i(this.film.u.u_tex, 0),
          glAt31105.uniform1f(this.film.u.u_time, filmSource.time),
          glAt31105.uniform1f(this.film.u.u_grain, filmSource.grain),
          glAt31105.uniform1f(this.film.u.u_glow, filmSource.glow),
          glAt31105.uniform1f(this.film.u.u_blur, filmSource.blur),
          glAt31105.uniform1f(this.film.u.u_fringe, filmSource.fringe),
          glAt31105.uniform1f(this.film.u.u_warm, filmSource.warm),
          glAt31105.uniform4f(
            this.film.u.u_tone,
            filmSource.tone.contrast,
            filmSource.tone.brightness,
            filmSource.tone.gamma,
            0,
          ));
        let maxDimension = Math.max(canvasWidthAt31115, canvasHeight);
        (glAt31105.uniform2f(
          this.film.u.u_aspect,
          maxDimension / canvasWidthAt31115,
          maxDimension / canvasHeight,
        ),
          this.fullscreen());
      } else if (frame.particle) {
        let particleSource = frame.particle;
        (this.uploadBase(particleSource),
          glAt31105.enable(glAt31105.BLEND),
          particleSource.additive
            ? glAt31105.blendFunc(glAt31105.ONE, glAt31105.ONE)
            : glAt31105.blendFunc(glAt31105.ONE, glAt31105.ONE_MINUS_SRC_ALPHA),
          glAt31105.useProgram(this.points.prog),
          glAt31105.activeTexture(glAt31105.TEXTURE0),
          glAt31105.bindTexture(glAt31105.TEXTURE_2D, this.baseTex),
          glAt31105.uniform1i(this.points.u.u_tex, 0),
          glAt31105.uniform2f(this.points.u.u_fit, 1, 1),
          glAt31105.uniform1f(
            this.points.u.u_px,
            Math.max(1, Math.min(canvasWidthAt31115, canvasHeight) / 560),
          ),
          glAt31105.uniform1f(
            this.points.u.u_dens,
            Math.min(1, Math.max(0.3, ((canvasWidthAt31115 * canvasHeight) / particleCount) * 0.9)),
          ),
          glAt31105.uniform1f(this.points.u.u_time, particleSource.time),
          glAt31105.uniform1f(this.points.u.u_drift, particleSource.drift),
          glAt31105.uniform1f(this.points.u.u_splash, particleSource.splash),
          glAt31105.uniform1f(this.points.u.u_gather, particleSource.gather),
          glAt31105.uniform1f(this.points.u.u_depth, particleSource.depth),
          glAt31105.uniform1f(this.points.u.u_melt, +!!particleSource.melt),
          glAt31105.uniform1f(this.points.u.u_amount, particleSource.amount),
          glAt31105.uniform4f(
            this.points.u.u_tone,
            particleSource.tone.contrast,
            particleSource.tone.brightness,
            particleSource.tone.gamma,
            particleSource.tone.cutoff,
          ),
          glAt31105.uniform4f(
            this.points.u.u_look,
            particleSource.look.mode,
            particleSource.look.boost,
            +!!particleSource.look.invert,
            0,
          ),
          glAt31105.uniform3f(
            this.points.u.u_mono,
            particleSource.look.mono[0],
            particleSource.look.mono[1],
            particleSource.look.mono[2],
          ),
          glAt31105.uniform3fv(this.points.u.u_pal, particleSource.look.pal),
          glAt31105.bindVertexArray(this.emptyVao),
          glAt31105.drawArrays(glAt31105.POINTS, 0, particleCount),
          glAt31105.disable(glAt31105.BLEND));
      } else
        frame.count > 0 &&
          (glAt31105.enable(glAt31105.BLEND),
          glAt31105.blendFunc(glAt31105.ONE, glAt31105.ONE_MINUS_SRC_ALPHA),
          glAt31105.useProgram(this.glyph.prog),
          glAt31105.uniform2f(this.glyph.u.u_cellPx, frame.cellW, frame.cellH),
          glAt31105.uniform2f(this.glyph.u.u_canvas, canvasWidthAt31115, canvasHeight),
          glAt31105.uniform2f(
            this.glyph.u.u_atlasCell,
            frame.atlas.cellW / frame.atlas.canvas.width,
            frame.atlas.cellH / frame.atlas.canvas.height,
          ),
          glAt31105.uniform1f(this.glyph.u.u_atlasCols, frame.atlas.cols),
          glAt31105.activeTexture(glAt31105.TEXTURE0),
          glAt31105.bindTexture(glAt31105.TEXTURE_2D, this.atlasTex),
          glAt31105.uniform1i(this.glyph.u.u_atlas, 0),
          glAt31105.bindVertexArray(this.glyphVao),
          glAt31105.bindBuffer(glAt31105.ARRAY_BUFFER, this.instBuf),
          glAt31105.bufferData(
            glAt31105.ARRAY_BUFFER,
            new Uint8Array(frame.buf, 0, frame.count * 12),
            glAt31105.DYNAMIC_DRAW,
          ),
          glAt31105.drawArraysInstanced(glAt31105.TRIANGLE_STRIP, 0, 4, frame.count),
          glAt31105.disable(glAt31105.BLEND));
      baseSourceAt31336 &&
        this.layer &&
        (this.uploadBase(baseSourceAt31336),
        glAt31105.bindFramebuffer(glAt31105.FRAMEBUFFER, sceneTarget.fbo),
        glAt31105.viewport(0, 0, canvasWidthAt31115, canvasHeight),
        glAt31105.useProgram(this.blend.prog),
        glAt31105.activeTexture(glAt31105.TEXTURE0),
        glAt31105.bindTexture(glAt31105.TEXTURE_2D, this.baseTex),
        glAt31105.uniform1i(this.blend.u.u_base, 0),
        glAt31105.activeTexture(glAt31105.TEXTURE1),
        glAt31105.bindTexture(glAt31105.TEXTURE_2D, this.layer.tex),
        glAt31105.uniform1i(this.blend.u.u_glyphs, 1),
        glAt31105.uniform3f(this.blend.u.u_bg, backgroundRed, backgroundGreen, backgroundBlue),
        glAt31105.uniform1f(this.blend.u.u_amount, baseSourceAt31336.amount),
        glAt31105.uniform1f(this.blend.u.u_opacity, baseSourceAt31336.opacity),
        glAt31105.uniform1i(this.blend.u.u_mode, baseSourceAt31336.mode),
        this.fullscreen(),
        glAt31105.activeTexture(glAt31105.TEXTURE0));
      let useBloom = effects.bloom > 0 && !this.transparent;
      if (useBloom) {
        let downsampleFactor = Math.max(2, Math.round(frame.cellH / 4)),
          bloomWidth = Math.max(1, Math.ceil(canvasWidthAt31115 / downsampleFactor)),
          bloomHeight = Math.max(1, Math.ceil(canvasHeight / downsampleFactor));
        ((this.bloomA = this.target(this.bloomA, bloomWidth, bloomHeight, glAt31105.LINEAR)),
          (this.bloomB = this.target(this.bloomB, bloomWidth, bloomHeight, glAt31105.LINEAR)));
        let bloomTargetA = this.bloomA,
          bloomTargetB = this.bloomB;
        (glAt31105.bindFramebuffer(glAt31105.FRAMEBUFFER, bloomTargetA.fbo),
          glAt31105.viewport(0, 0, bloomWidth, bloomHeight),
          glAt31105.useProgram(this.bright.prog),
          glAt31105.activeTexture(glAt31105.TEXTURE0),
          glAt31105.bindTexture(glAt31105.TEXTURE_2D, sceneTarget.tex),
          glAt31105.uniform1i(this.bright.u.u_src, 0),
          glAt31105.uniform2f(
            this.bright.u.u_texel,
            (downsampleFactor * 0.25) / canvasWidthAt31115,
            (downsampleFactor * 0.25) / canvasHeight,
          ),
          this.fullscreen(),
          glAt31105.useProgram(this.blur.prog),
          glAt31105.uniform1i(this.blur.u.u_src, 0));
        for (let blurPass = 0; blurPass < 2; blurPass++)
          (glAt31105.bindFramebuffer(glAt31105.FRAMEBUFFER, bloomTargetB.fbo),
            glAt31105.bindTexture(glAt31105.TEXTURE_2D, bloomTargetA.tex),
            glAt31105.uniform2f(this.blur.u.u_dir, 1 / bloomWidth, 0),
            this.fullscreen(),
            glAt31105.bindFramebuffer(glAt31105.FRAMEBUFFER, bloomTargetA.fbo),
            glAt31105.bindTexture(glAt31105.TEXTURE_2D, bloomTargetB.tex),
            glAt31105.uniform2f(this.blur.u.u_dir, 0, 1 / bloomHeight),
            this.fullscreen());
      }
      (glAt31105.bindFramebuffer(glAt31105.FRAMEBUFFER, null),
        glAt31105.viewport(0, 0, canvasWidthAt31115, canvasHeight),
        glAt31105.useProgram(this.comp.prog),
        glAt31105.activeTexture(glAt31105.TEXTURE0),
        glAt31105.bindTexture(glAt31105.TEXTURE_2D, sceneTarget.tex),
        glAt31105.uniform1i(this.comp.u.u_scene, 0),
        glAt31105.activeTexture(glAt31105.TEXTURE1),
        glAt31105.bindTexture(
          glAt31105.TEXTURE_2D,
          useBloom && this.bloomA ? this.bloomA.tex : sceneTarget.tex,
        ),
        glAt31105.uniform1i(this.comp.u.u_bloom, 1));
      let usePostprocess =
        useBloom ||
        effects.scanlines > 0 ||
        effects.curvature > 0 ||
        effects.chroma > 0 ||
        effects.vignette > 0 ||
        effects.grain > 0 ||
        effects.flicker > 0;
      (glAt31105.uniform1i(this.comp.u.u_pass, this.transparent || !usePostprocess ? 1 : 0),
        glAt31105.uniform1f(this.comp.u.u_bloomAmt, useBloom ? effects.bloom / 100 : 0),
        glAt31105.uniform1f(this.comp.u.u_scan, effects.scanlines / 100),
        glAt31105.uniform1f(this.comp.u.u_curve, effects.curvature / 100),
        glAt31105.uniform1f(this.comp.u.u_chroma, effects.chroma / 100),
        glAt31105.uniform1f(this.comp.u.u_vig, effects.vignette / 100),
        glAt31105.uniform1f(this.comp.u.u_grain, effects.grain / 100),
        glAt31105.uniform1f(this.comp.u.u_flicker, effects.flicker / 100),
        glAt31105.uniform1f(this.comp.u.u_time, effects.time),
        glAt31105.uniform1f(this.comp.u.u_rows, frame.rows),
        this.fullscreen(),
        glAt31105.activeTexture(glAt31105.TEXTURE0));
    }
    dispose() {
      this.gl.getExtension(`WEBGL_lose_context`)?.loseContext();
    }
  };
function createOrbSample() {
  let canvasWidthAt36408 = 1280,
    canvasAt36415 = document.createElement(`canvas`);
  ((canvasAt36415.width = canvasWidthAt36408), (canvasAt36415.height = 800));
  let contextAt36477 = canvasAt36415.getContext(`2d`),
    backgroundGradientAt36498 = contextAt36477.createRadialGradient(
      canvasWidthAt36408 * 0.32,
      144,
      40,
      canvasWidthAt36408 * 0.5,
      496,
      canvasWidthAt36408 * 0.85,
    );
  (backgroundGradientAt36498.addColorStop(0, `#2c2288`),
    backgroundGradientAt36498.addColorStop(0.5, `#0e0a30`),
    backgroundGradientAt36498.addColorStop(1, `#04030a`),
    (contextAt36477.fillStyle = backgroundGradientAt36498),
    contextAt36477.fillRect(0, 0, canvasWidthAt36408, 800));
  let drawOrb = (centerXAt36680, centerYAt36682, radiusAt36684, colorStops) => {
      (contextAt36477.save(),
        contextAt36477.translate(
          centerXAt36680 + radiusAt36684 * 0.12,
          centerYAt36682 + radiusAt36684 * 1.02,
        ),
        contextAt36477.scale(1, 0.2));
      let shadowGradient = contextAt36477.createRadialGradient(0, 0, 0, 0, 0, radiusAt36684 * 1.15);
      (shadowGradient.addColorStop(0, `rgba(0,0,0,0.7)`),
        shadowGradient.addColorStop(1, `rgba(0,0,0,0)`),
        (contextAt36477.fillStyle = shadowGradient),
        contextAt36477.beginPath(),
        contextAt36477.arc(0, 0, radiusAt36684 * 1.15, 0, Math.PI * 2),
        contextAt36477.fill(),
        contextAt36477.restore());
      let orbGradient = contextAt36477.createRadialGradient(
        centerXAt36680 - radiusAt36684 * 0.36,
        centerYAt36682 - radiusAt36684 * 0.42,
        radiusAt36684 * 0.04,
        centerXAt36680,
        centerYAt36682,
        radiusAt36684,
      );
      for (let [stopOffset, stopColor] of colorStops)
        orbGradient.addColorStop(stopOffset, stopColor);
      ((contextAt36477.fillStyle = orbGradient),
        contextAt36477.beginPath(),
        contextAt36477.arc(centerXAt36680, centerYAt36682, radiusAt36684, 0, Math.PI * 2),
        contextAt36477.fill());
      let highlightGradientAt37101 = contextAt36477.createRadialGradient(
        centerXAt36680 - radiusAt36684 * 0.4,
        centerYAt36682 - radiusAt36684 * 0.46,
        0,
        centerXAt36680 - radiusAt36684 * 0.4,
        centerYAt36682 - radiusAt36684 * 0.46,
        radiusAt36684 * 0.22,
      );
      (highlightGradientAt37101.addColorStop(0, `rgba(255,255,255,0.95)`),
        highlightGradientAt37101.addColorStop(1, `rgba(255,255,255,0)`),
        (contextAt36477.fillStyle = highlightGradientAt37101),
        contextAt36477.beginPath(),
        contextAt36477.arc(
          centerXAt36680 - radiusAt36684 * 0.4,
          centerYAt36682 - radiusAt36684 * 0.46,
          radiusAt36684 * 0.22,
          0,
          Math.PI * 2,
        ),
        contextAt36477.fill());
    },
    primaryOrbX = canvasWidthAt36408 * 0.47,
    drawRing = (startAngle, endAngle) => {
      (contextAt36477.save(),
        contextAt36477.translate(primaryOrbX, 376),
        contextAt36477.rotate(-0.32));
      let ringGradient = contextAt36477.createLinearGradient(-432, 0, 432, 0);
      (ringGradient.addColorStop(0, `#ffffff`),
        ringGradient.addColorStop(0.5, `#cbbcff`),
        ringGradient.addColorStop(1, `#8a81f2`),
        (contextAt36477.strokeStyle = ringGradient),
        (contextAt36477.lineWidth = 240 * 0.085),
        contextAt36477.beginPath(),
        contextAt36477.ellipse(0, 0, 427.2, 110.4, 0, startAngle, endAngle),
        contextAt36477.stroke(),
        contextAt36477.restore());
    };
  (drawRing(Math.PI, Math.PI * 2),
    drawOrb(primaryOrbX, 376, 240, [
      [0, `#ffffff`],
      [0.3, `#f4f0ff`],
      [0.62, `#d2c9ff`],
      [0.88, `#9d92f7`],
      [1, `#7064dc`],
    ]),
    drawRing(0, Math.PI),
    drawOrb(canvasWidthAt36408 * 0.8, 240, 76, [
      [0, `#fff7e0`],
      [0.4, `#ffd27d`],
      [0.8, `#f0883a`],
      [1, `#c4561c`],
    ]),
    drawOrb(canvasWidthAt36408 * 0.19, 560, 800 * 0.068, [
      [0, `#e8ffff`],
      [0.4, `#7aeaf5`],
      [0.8, `#35b2d2`],
      [1, `#1a7c9c`],
    ]));
  let floorGradient = contextAt36477.createLinearGradient(0, 624, 0, 800);
  return (
    floorGradient.addColorStop(0, `rgba(138,129,242,0)`),
    floorGradient.addColorStop(1, `rgba(138,129,242,0.18)`),
    (contextAt36477.fillStyle = floorGradient),
    contextAt36477.fillRect(0, 624, canvasWidthAt36408, 176),
    canvasAt36415
  );
}
function createGradientSample() {
  let canvasWidthAt38093 = 1280,
    canvasAt38100 = document.createElement(`canvas`);
  ((canvasAt38100.width = canvasWidthAt38093), (canvasAt38100.height = 800));
  let contextAt38162 = canvasAt38100.getContext(`2d`),
    backgroundGradientAt38183 = contextAt38162.createLinearGradient(0, 0, canvasWidthAt38093, 800);
  (backgroundGradientAt38183.addColorStop(0, `#0e1240`),
    backgroundGradientAt38183.addColorStop(1, `#3a1d8f`),
    (contextAt38162.fillStyle = backgroundGradientAt38183),
    contextAt38162.fillRect(0, 0, canvasWidthAt38093, 800));
  let drawColorSpot = (
    centerXAt38318,
    centerYAt38320,
    radiusAt38322,
    [redAt38325, greenAt38327, blueAt38329],
  ) => {
    let spotGradient = contextAt38162.createRadialGradient(
      centerXAt38318,
      centerYAt38320,
      0,
      centerXAt38318,
      centerYAt38320,
      radiusAt38322,
    );
    (spotGradient.addColorStop(0, `rgba(${redAt38325},${greenAt38327},${blueAt38329},0.95)`),
      spotGradient.addColorStop(0.45, `rgba(${redAt38325},${greenAt38327},${blueAt38329},0.5)`),
      spotGradient.addColorStop(1, `rgba(${redAt38325},${greenAt38327},${blueAt38329},0)`),
      (contextAt38162.fillStyle = spotGradient),
      contextAt38162.fillRect(0, 0, canvasWidthAt38093, 800));
  };
  return (
    drawColorSpot(canvasWidthAt38093 * 0.18, 176, canvasWidthAt38093 * 0.55, [255, 72, 140]),
    drawColorSpot(canvasWidthAt38093 * 0.86, 144, canvasWidthAt38093 * 0.5, [48, 200, 255]),
    drawColorSpot(canvasWidthAt38093 * 0.72, 736, canvasWidthAt38093 * 0.5, [255, 172, 64]),
    drawColorSpot(canvasWidthAt38093 * 0.3, 704, canvasWidthAt38093 * 0.42, [128, 84, 255]),
    canvasAt38100
  );
}
function createSpotlightSample() {
  let canvasWidthAt38701 = 1280,
    canvasAt38708 = document.createElement(`canvas`);
  ((canvasAt38708.width = canvasWidthAt38701), (canvasAt38708.height = 800));
  let contextAt38770 = canvasAt38708.getContext(`2d`),
    backgroundGradientAt38791 = contextAt38770.createLinearGradient(0, 0, 0, 800);
  (backgroundGradientAt38791.addColorStop(0, `#16303f`),
    backgroundGradientAt38791.addColorStop(0.45, `#07121c`),
    backgroundGradientAt38791.addColorStop(1, `#02050a`),
    (contextAt38770.fillStyle = backgroundGradientAt38791),
    contextAt38770.fillRect(0, 0, canvasWidthAt38701, 800));
  let spotlightGradient = contextAt38770.createRadialGradient(
    canvasWidthAt38701 * 0.5,
    -48,
    0,
    canvasWidthAt38701 * 0.5,
    -48,
    canvasWidthAt38701 * 0.6,
  );
  return (
    spotlightGradient.addColorStop(0, `rgba(205,225,240,0.95)`),
    spotlightGradient.addColorStop(0.35, `rgba(110,150,180,0.5)`),
    spotlightGradient.addColorStop(1, `rgba(30,60,90,0)`),
    (contextAt38770.fillStyle = spotlightGradient),
    contextAt38770.fillRect(0, 0, canvasWidthAt38701, 800),
    canvasAt38708
  );
}
var sampleDefinitions = [
    {
      name: `Rocket`,
      video: `/ascii-generator/samples/rocket.mp4`,
    },
    {
      name: `Orb`,
      make: createOrbSample,
    },
    {
      name: `Gradient`,
      make: createGradientSample,
    },
    {
      name: `Spotlight`,
      make: createSpotlightSample,
    },
  ],
  MediaSource = class {
    id = 0;
    kind = `none`;
    name = ``;
    width = 0;
    height = 0;
    el = null;
    video = null;
    isSample = !1;
    bytes = null;
    url = null;
    get isVideo() {
      return this.video !== null;
    }
    get isMoving() {
      return !!this.video && !this.video.paused;
    }
    get duration() {
      return this.video && Number.isFinite(this.video.duration) ? this.video.duration : 0;
    }
    borrowed = !1;
    reset() {
      (this.video &&
        !this.borrowed &&
        (this.video.pause(), this.video.removeAttribute(`src`), this.video.load()),
        this.url && URL.revokeObjectURL(this.url),
        (this.video = null),
        (this.url = null),
        (this.el = null),
        (this.bytes = null),
        (this.borrowed = !1));
    }
    borrowVideo(videoAt39849, widthAt39851, heightAt39853) {
      (this.reset(),
        (this.borrowed = !0),
        (this.video = videoAt39849),
        (this.el = videoAt39849),
        (this.kind = `video`),
        (this.width = widthAt39851),
        (this.height = heightAt39853),
        (this.name = `Preview`),
        (this.isSample = !0),
        this.id++);
    }
    sampleIdx = -1;
    loadSample(sampleIndexAt40025) {
      this.sampleIdx = sampleIndexAt40025 ?? (this.sampleIdx + 1) % sampleDefinitions.length;
      let sample = sampleDefinitions[this.sampleIdx];
      if (`video` in sample) return this.loadVideo(sample.video, `Sample · ${sample.name}`, !0);
      this.reset();
      let sampleCanvas = sample.make();
      this.setImage(
        sampleCanvas,
        sampleCanvas.width,
        sampleCanvas.height,
        `Sample · ${sample.name}`,
        !0,
      );
    }
    async loadUrl(imageUrlAt40268, imageName) {
      this.reset();
      let responseAt40290 = await fetch(imageUrlAt40268);
      if (!responseAt40290.ok) throw Error(`The picture ${imageName} could not be loaded.`);
      let imageBitmapAt40373 = await createImageBitmap(await responseAt40290.blob());
      this.setImage(
        imageBitmapAt40373,
        imageBitmapAt40373.width,
        imageBitmapAt40373.height,
        imageName,
        !0,
      );
    }
    loadCanvas(imageAt40465, nameAt40467) {
      (this.reset(),
        this.setImage(imageAt40465, imageAt40465.width, imageAt40465.height, nameAt40467, !0));
    }
    async loadFile(file) {
      if (file.type.startsWith(`video/`)) await this.loadVideo(file);
      else {
        if (!file.type.startsWith(`image/`))
          throw Error(`That file type is not supported. Use an image or a video.`);
        (this.reset(), (this.bytes = file.size));
        try {
          let imageBitmapAt40744 = await createImageBitmap(file);
          this.setImage(
            imageBitmapAt40744,
            imageBitmapAt40744.width,
            imageBitmapAt40744.height,
            file.name,
            !1,
          );
        } catch {
          let imageUrlAt40827 = URL.createObjectURL(file);
          try {
            let imageAt40860 = new Image();
            ((imageAt40860.src = imageUrlAt40827), await imageAt40860.decode());
            let imageWidth = imageAt40860.naturalWidth || 1024,
              imageHeight = imageAt40860.naturalHeight || 1024,
              fallbackCanvas = document.createElement(`canvas`);
            ((fallbackCanvas.width = imageWidth),
              (fallbackCanvas.height = imageHeight),
              fallbackCanvas
                .getContext(`2d`)
                .drawImage(imageAt40860, 0, 0, imageWidth, imageHeight),
              this.setImage(fallbackCanvas, imageWidth, imageHeight, file.name, !1));
          } finally {
            URL.revokeObjectURL(imageUrlAt40827);
          }
        }
      }
    }
    setImage(imageAt41118, widthAt41120, heightAt41122, nameAt41124, isSampleAt41126) {
      ((this.kind = `image`),
        (this.el = imageAt41118),
        (this.width = widthAt41120),
        (this.height = heightAt41122),
        (this.name = nameAt41124),
        (this.isSample = isSampleAt41126),
        this.id++);
    }
    async loadVideo(input, nameAt41240, isSampleAt41242 = !1) {
      (this.reset(), (this.bytes = typeof input == `string` ? null : input.size));
      let videoAt41307 = document.createElement(`video`);
      if (
        ((videoAt41307.muted = !0),
        (videoAt41307.loop = !0),
        (videoAt41307.playsInline = !0),
        (videoAt41307.preload = `auto`),
        (videoAt41307.crossOrigin = `anonymous`),
        typeof input == `string`)
      ) {
        let responseAt41449 = await fetch(input);
        if (!responseAt41449.ok) throw Error(`The sample video could not be loaded.`);
        this.url = URL.createObjectURL(await responseAt41449.blob());
      } else this.url = URL.createObjectURL(input);
      ((videoAt41307.src = this.url),
        await new Promise((resolveLoaded, rejectLoaded) => {
          ((videoAt41307.onloadeddata = () => resolveLoaded()),
            (videoAt41307.onerror = () =>
              rejectLoaded(Error(`This video could not be decoded by your browser.`))));
        }),
        (this.video = videoAt41307),
        (this.kind = `video`),
        (this.el = videoAt41307),
        (this.width = videoAt41307.videoWidth),
        (this.height = videoAt41307.videoHeight),
        (this.name = nameAt41240 ?? (typeof input == `string` ? `Video` : input.name)),
        (this.isSample = isSampleAt41242),
        this.id++,
        await videoAt41307.play().catch(() => void 0));
    }
    async seek(timeAt41961) {
      let videoAt41968 = this.video;
      videoAt41968 &&
        (Math.abs(videoAt41968.currentTime - timeAt41961) < 0.001 ||
          (await new Promise((resolveSeek) => {
            let onSeekComplete = () => {
                (videoAt41968.removeEventListener(`seeked`, onSeekComplete),
                  clearTimeout(seekTimeout),
                  resolveSeek());
              },
              seekTimeout = setTimeout(onSeekComplete, 2500);
            (videoAt41968.addEventListener(`seeked`, onSeekComplete),
              (videoAt41968.currentTime = timeAt41961));
          })));
    }
  },
  blendModes = [`normal`, `overlay`, `soft`, `screen`, `multiply`],
  exportResolutions = [`720p`, `1080p`, `4K`],
  defaultState = {
    style: `classic`,
    customRamp: ` .:-=+*#%@`,
    font: `geist`,
    cols: 130,
    spacing: 0.5,
    tileGap: 30,
    tileSoft: 50,
    tileInk: `auto`,
    tileAccent: 100,
    tileFlip: 100,
    fGrain: 45,
    fGlow: 50,
    fBlur: 30,
    fFringe: 35,
    fWarm: 55,
    pAmount: 100,
    pDrift: 35,
    pSplash: 55,
    pGather: 70,
    pDepth: 50,
    pMelt: !1,
    brightness: 0,
    contrast: 0,
    gamma: 1,
    cutoff: 6,
    scatter: 0,
    autoLevels: !0,
    invert: !1,
    colorMode: `palette`,
    monoColor: `#F4F4F7`,
    palette: `devault`,
    boost: 25,
    bgMode: `dark`,
    bgColor: `#0D0D12`,
    edges: !0,
    edgeStrength: 55,
    edgeSmooth: 40,
    bloom: 22,
    scanlines: 0,
    curvature: 0,
    chroma: 0,
    vignette: 18,
    grain: 0,
    flicker: 0,
    shimmer: 0,
    animate: !1,
    overlay: !1,
    underlay: 100,
    glyphOpacity: 70,
    glyphFade: 0,
    blend: `normal`,
    ditherPattern: `bayer4`,
    exportScale: 2,
    exportSeconds: 5,
  },
  presetBase = {
    style: `classic`,
    font: `geist`,
    spacing: 0.5,
    tileGap: 30,
    tileSoft: 50,
    tileInk: `auto`,
    tileAccent: 100,
    tileFlip: 100,
    fGrain: 45,
    fGlow: 50,
    fBlur: 30,
    fFringe: 35,
    fWarm: 55,
    pAmount: 100,
    pDrift: 35,
    pSplash: 55,
    pGather: 70,
    pDepth: 50,
    pMelt: !1,
    brightness: 0,
    contrast: 0,
    gamma: 1,
    cutoff: 6,
    autoLevels: !0,
    invert: !1,
    scatter: 0,
    colorMode: `mono`,
    monoColor: `#F4F4F7`,
    palette: `devault`,
    boost: 25,
    bgMode: `dark`,
    edges: !1,
    edgeStrength: 55,
    edgeSmooth: 40,
    bloom: 0,
    scanlines: 0,
    curvature: 0,
    chroma: 0,
    vignette: 0,
    grain: 0,
    flicker: 0,
    shimmer: 0,
    animate: !1,
    overlay: !1,
    underlay: 100,
    glyphOpacity: 70,
    glyphFade: 0,
    blend: `normal`,
    ditherPattern: `bayer4`,
  },
  createPreset = (id, label, patchAt43534) => ({
    id: id,
    label: label,
    patch: {
      ...presetBase,
      ...patchAt43534,
    },
  }),
  presets = [
    createPreset(`devault`, `Devault`, {
      colorMode: `palette`,
      palette: `devault`,
      edges: !0,
      bloom: 22,
      vignette: 18,
      cols: 130,
    }),
    createPreset(`mono`, `Mono`, {}),
    createPreset(`terminal`, `Old monitor`, {
      colorMode: `palette`,
      palette: `phosphor`,
      bgMode: `black`,
      bloom: 38,
      scanlines: 35,
      curvature: 20,
      vignette: 35,
      grain: 14,
      flicker: 10,
      animate: !0,
    }),
    createPreset(`amber`, `Amber glow`, {
      style: `detailed`,
      colorMode: `palette`,
      palette: `amber`,
      bgMode: `black`,
      bloom: 45,
      scanlines: 25,
      vignette: 30,
      grain: 10,
      cols: 150,
    }),
    createPreset(`matrix`, `Digital rain`, {
      style: `binary`,
      colorMode: `palette`,
      palette: `phosphor`,
      bgMode: `black`,
      bloom: 50,
      shimmer: 70,
      contrast: 25,
      animate: !0,
    }),
    createPreset(`newsprint`, `Printed page`, {
      style: `detailed`,
      colorMode: `mono`,
      monoColor: `#14141A`,
      bgMode: `paper`,
      contrast: 20,
      grain: 18,
      cols: 150,
    }),
    createPreset(`braille`, `Braille`, {
      style: `braille`,
      colorMode: `palette`,
      palette: `ice`,
      bloom: 15,
      cols: 110,
    }),
    createPreset(`halftone`, `Halftone`, {
      style: `dots`,
      colorMode: `mono`,
      bgMode: `black`,
      contrast: 20,
      cols: 90,
    }),
    createPreset(`colour`, `True colour`, {
      style: `detailed`,
      colorMode: `source`,
      boost: 35,
      edges: !0,
      bloom: 15,
      cols: 150,
    }),
    createPreset(`bricks`, `Brick mosaic`, {
      style: `lego`,
      colorMode: `source`,
      boost: 45,
      contrast: 12,
      cols: 64,
    }),
    createPreset(`tiles`, `Letter tiles`, {
      style: `tiles`,
      colorMode: `source`,
      boost: 30,
      bgMode: `custom`,
      bgColor: `#FAFAF9`,
      cutoff: 10,
      contrast: 14,
      tileInk: `light`,
      cols: 110,
    }),
    createPreset(`film`, `Film`, {
      style: `film`,
      colorMode: `source`,
      bgMode: `black`,
      bloom: 14,
      vignette: 30,
      animate: !0,
      edges: !1,
      contrast: 0,
    }),
    createPreset(`particle`, `Particle`, {
      style: `particle`,
      colorMode: `source`,
      bgMode: `black`,
      bloom: 20,
      vignette: 0,
      animate: !0,
      edges: !1,
    }),
    createPreset(`tiles-grey`, `Grey tiles`, {
      style: `tiles`,
      colorMode: `mono`,
      bgMode: `custom`,
      bgColor: `#FAFAF9`,
      contrast: 12,
      cutoff: 12,
      tileInk: `light`,
      cols: 110,
    }),
    createPreset(`ascii-gradient`, `ASCII Gradient`, {
      overlay: !0,
      style: `custom`,
      customRamp: ` .xXSO0#@`,
      colorMode: `mono`,
      monoColor: `#FFFFFF`,
      glyphOpacity: 55,
      glyphFade: 70,
      scatter: 60,
      cols: 125,
      spacing: 0.62,
      cutoff: 10,
      grain: 6,
    }),
    createPreset(`binary-gradient`, `Binary Gradient`, {
      overlay: !0,
      style: `custom`,
      customRamp: ` .o0018`,
      colorMode: `mono`,
      monoColor: `#FFFFFF`,
      glyphOpacity: 72,
      glyphFade: 65,
      scatter: 30,
      cols: 165,
      spacing: 0.68,
      cutoff: 8,
      grain: 8,
    }),
    createPreset(`dither-gradient`, `Dither Gradient`, {
      overlay: !0,
      style: `dither`,
      colorMode: `mono`,
      monoColor: `#FFFFFF`,
      glyphOpacity: 45,
      glyphFade: 40,
      blend: `soft`,
      cols: 240,
      cutoff: 0,
      contrast: 10,
    }),
    createPreset(`halftone-gradient`, `Halftone Gradient`, {
      overlay: !0,
      style: `dots`,
      colorMode: `mono`,
      monoColor: `#000000`,
      glyphOpacity: 45,
      blend: `multiply`,
      invert: !0,
      cols: 110,
      cutoff: 4,
    }),
  ],
  presetHints = {
    tiles: `Every cell becomes a tile in your picture's own colours, with a letter on it, on a light page.`,
    "tiles-grey": `Grey tiles with a letter on each, on a light page, with a few letters in colour.`,
    bricks: `Rebuilds the picture from toy bricks with studs, in a limited set of brick colours.`,
    "ascii-gradient": `Keeps your gradient and scatters small ASCII characters across it, brightest where the gradient is brightest.`,
    "binary-gradient": `Keeps your gradient and fills it with tiny 0s and 1s that fade out in the shadows.`,
    "dither-gradient": `Keeps your gradient and adds a fine ordered-dither grain on top.`,
    "halftone-gradient": `Keeps your gradient and prints dark halftone dots over it.`,
  };
for (let preset of presets) preset.hint = presetHints[preset.id];
var StateStore = class {
  state;
  listeners = new Set();
  constructor(initialStateAt46709) {
    this.state = {
      ...initialStateAt46709,
    };
  }
  get() {
    return this.state;
  }
  set(patchAt46758) {
    let changedKeys = [],
      nextState = {
        ...this.state,
      };
    for (let propertyKey of Object.keys(patchAt46758))
      nextState[propertyKey] !== patchAt46758[propertyKey] &&
        ((nextState[propertyKey] = patchAt46758[propertyKey]), changedKeys.push(propertyKey));
    changedKeys.length &&
      ((this.state = nextState),
      this.listeners.forEach((listenerAt46898) => listenerAt46898(this.state, changedKeys)));
  }
  subscribe(listenerAt46929) {
    return (this.listeners.add(listenerAt46929), () => this.listeners.delete(listenerAt46929));
  }
};
function backgroundRgba(stateAt47003) {
  let backgroundHex =
      stateAt47003.bgMode === `dark`
        ? `#0D0D12`
        : stateAt47003.bgMode === `black`
          ? `#000000`
          : stateAt47003.bgMode === `paper`
            ? `#F2EFE8`
            : stateAt47003.bgColor,
    hexMatchAt47108 = /^#?([0-9a-f]{6})$/i.exec(backgroundHex.trim()),
    packedRgbAt47146 = hexMatchAt47108 ? parseInt(hexMatchAt47108[1], 16) : 855314;
  return [
    ((packedRgbAt47146 >> 16) & 255) / 255,
    ((packedRgbAt47146 >> 8) & 255) / 255,
    (packedRgbAt47146 & 255) / 255,
    stateAt47003.bgMode === `transparent` ? 0 : 1,
  ];
}
function isLightBackground(stateAt47266) {
  if (stateAt47266.bgMode === `paper`) return !0;
  if (stateAt47266.bgMode !== `custom`) return !1;
  let [redAt47336, greenAt47338, blueAt47340] = backgroundRgba(stateAt47266);
  return 0.299 * redAt47336 + 0.587 * greenAt47338 + 0.114 * blueAt47340 > 0.55;
}
function paletteUniformStops(paletteIdAt47392) {
  let paletteLutAt47399 = getPaletteLut(paletteIdAt47392),
    uniformStops = new Float32Array(12);
  return (
    [0, 85, 170, 255].forEach((lutIndexAt47459, stopIndexAt47461) => {
      for (let channelIndexAt47474 = 0; channelIndexAt47474 < 3; channelIndexAt47474++)
        uniformStops[stopIndexAt47461 * 3 + channelIndexAt47474] =
          paletteLutAt47399[lutIndexAt47459 * 3 + channelIndexAt47474] / 255;
    }),
    uniformStops
  );
}
var maxCellRows = 600,
  AsciiEngine = class {
    store;
    canvas;
    stage;
    pad;
    cover;
    source = new MediaSource();
    renderer;
    analyzer = new CellAnalyzer();
    edgeClient = new EdgeWorkerClient();
    edgeCache = null;
    latestEdges = null;
    running = !1;
    dirty = !1;
    raf = 0;
    t0 = performance.now();
    onFrame = null;
    metrics = null;
    error = null;
    constructor(
      store,
      canvasAt47745,
      stage,
      observeChanges = !0,
      padding = 48,
      cover = !1,
      keepPixels = !0,
    ) {
      ((this.store = store),
        (this.canvas = canvasAt47745),
        (this.stage = stage),
        (this.pad = padding),
        (this.cover = cover),
        (this.renderer = new WebGLRenderer(canvasAt47745, {
          alpha: !1,
          keepPixels: keepPixels,
        })),
        observeChanges &&
          (store.subscribe(() => this.invalidate()),
          new ResizeObserver(() => this.invalidate()).observe(stage)));
    }
    analyzeParams(stateAt47988, columnsAt47990, edgesAt47992, timeAt47994) {
      let lightBackground = !stateAt47988.overlay && isLightBackground(stateAt47988);
      return {
        cols: columnsAt47990,
        aspect: this.aspectOf(stateAt47988),
        style: resolveStyle(stateAt47988.style, stateAt47988.customRamp),
        brightness: stateAt47988.brightness,
        contrast: stateAt47988.contrast,
        gamma: stateAt47988.gamma,
        autoLevels: stateAt47988.autoLevels,
        cutoff: stateAt47988.cutoff,
        invert: stateAt47988.invert !== lightBackground,
        lightBg: lightBackground,
        colorMode: stateAt47988.colorMode,
        mono: parseHexRgb(stateAt47988.monoColor),
        lut: getPaletteLut(stateAt47988.palette),
        boost: stateAt47988.boost,
        edges: edgesAt47992,
        edgeStrength: stateAt47988.edgeStrength,
        time: timeAt47994,
        shimmer: stateAt47988.shimmer,
        ditherPattern: stateAt47988.ditherPattern,
        overlay: stateAt47988.overlay,
        glyphFade: stateAt47988.glyphFade,
        scatter: stateAt47988.scatter,
        tileGap: stateAt47988.tileGap,
        tileSoft: stateAt47988.tileSoft,
        tileInk: stateAt47988.tileInk,
        tileAccent: stateAt47988.tileAccent,
        tileFlip: stateAt47988.tileFlip,
      };
    }
    fx(stateAt48542, timeAt48544) {
      return {
        bloom: stateAt48542.bloom,
        scanlines: stateAt48542.scanlines,
        curvature: stateAt48542.curvature,
        chroma: stateAt48542.chroma,
        vignette: stateAt48542.vignette,
        grain: stateAt48542.grain,
        flicker: stateAt48542.flicker,
        time: timeAt48544,
      };
    }
    now() {
      return (performance.now() - this.t0) / 1e3;
    }
    get animating() {
      return this.store.get().animate || this.source.isMoving;
    }
    aspectOf(stateAt48811) {
      return resolveCellAspect(
        resolveStyle(stateAt48811.style, stateAt48811.customRamp).kind,
        stateAt48811.spacing,
      );
    }
    colsFor(stateAt48871) {
      let sourceAt48878 = this.source;
      if (!sourceAt48878.width) return stateAt48871.cols;
      let rowRatio = (sourceAt48878.height / sourceAt48878.width) * this.aspectOf(stateAt48871);
      return Math.max(4, Math.min(stateAt48871.cols, Math.floor(maxCellRows / rowRatio)));
    }
    async edgesFor(columnsAt49026, rowsAt49028, cellAspectAt49030, edgeSmooth, requestModeAt49034) {
      let sourceAt49041 = this.source;
      if (!sourceAt49041.el) return null;
      let needsFreshVideoEdges =
          sourceAt49041.isVideo && (sourceAt49041.isMoving || requestModeAt49034 === `export`),
        smoothing = edgeSmooth / 100;
      if (!needsFreshVideoEdges) {
        let cacheKeyAt49139 = `${sourceAt49041.id}|${sourceAt49041.isVideo ? sourceAt49041.video?.currentTime : 0}|${columnsAt49026}|${rowsAt49028}|${edgeSmooth}`;
        if (this.edgeCache?.key === cacheKeyAt49139) return this.edgeCache.res;
        let edgeInputAt49259 = this.analyzer.edgeInput(
            sourceAt49041.el,
            sourceAt49041.width,
            sourceAt49041.height,
            columnsAt49026,
            rowsAt49028,
            cellAspectAt49030,
          ),
          computedEdgesAt49314 = await this.edgeClient.compute(
            edgeInputAt49259.pixels,
            edgeInputAt49259.w,
            edgeInputAt49259.h,
            columnsAt49026,
            rowsAt49028,
            smoothing,
          );
        return (
          (this.edgeCache = {
            key: cacheKeyAt49139,
            res: computedEdgesAt49314,
          }),
          computedEdgesAt49314
        );
      }
      if (requestModeAt49034 === `export`) {
        let edgeInputAt49429 = this.analyzer.edgeInput(
          sourceAt49041.el,
          sourceAt49041.width,
          sourceAt49041.height,
          columnsAt49026,
          rowsAt49028,
          cellAspectAt49030,
        );
        return this.edgeClient.compute(
          edgeInputAt49429.pixels,
          edgeInputAt49429.w,
          edgeInputAt49429.h,
          columnsAt49026,
          rowsAt49028,
          smoothing,
        );
      }
      if (!this.edgeClient.busy) {
        let edgeInputAt49569 = this.analyzer.edgeInput(
          sourceAt49041.el,
          sourceAt49041.width,
          sourceAt49041.height,
          columnsAt49026,
          rowsAt49028,
          cellAspectAt49030,
        );
        this.edgeClient
          .compute(
            edgeInputAt49569.pixels,
            edgeInputAt49569.w,
            edgeInputAt49569.h,
            columnsAt49026,
            rowsAt49028,
            smoothing,
          )
          .then((computedEdgesAt49677) => {
            this.latestEdges = {
              cols: columnsAt49026,
              rows: rowsAt49028,
              res: computedEdgesAt49677,
            };
          });
      }
      let latestEdges = this.latestEdges;
      return latestEdges && latestEdges.cols === columnsAt49026 && latestEdges.rows === rowsAt49028
        ? latestEdges.res
        : null;
    }
    async buildCells(timeAt49806, requestModeAt49808) {
      let sourceAt49815 = this.source;
      if (!sourceAt49815.el || !sourceAt49815.width) return null;
      let initialStateAt49864 = this.store.get(),
        initialAspect = this.aspectOf(initialStateAt49864),
        initialColumns = this.colsFor(initialStateAt49864),
        initialRows = computeRowCount(
          sourceAt49815.width,
          sourceAt49815.height,
          initialColumns,
          initialAspect,
        ),
        computedEdgesAt49946 = initialStateAt49864.edges
          ? await this.edgesFor(
              initialColumns,
              initialRows,
              initialAspect,
              initialStateAt49864.edgeSmooth,
              requestModeAt49808,
            )
          : null,
        currentStateAt50003 = this.store.get(),
        currentColumns = this.colsFor(currentStateAt50003),
        matchingEdges =
          computedEdgesAt49946 &&
          computedEdgesAt49946.cols === currentColumns &&
          computedEdgesAt49946.rows ===
            computeRowCount(
              sourceAt49815.width,
              sourceAt49815.height,
              currentColumns,
              this.aspectOf(currentStateAt50003),
            )
            ? computedEdgesAt49946
            : null;
      return this.analyzer.run(
        sourceAt49815.el,
        sourceAt49815.width,
        sourceAt49815.height,
        this.analyzeParams(
          currentStateAt50003,
          currentColumns,
          currentStateAt50003.edges ? matchingEdges : null,
          timeAt49806,
        ),
      );
    }
    async drawFrame(renderer, outputSizeAt50219, timeAt50221, requestModeAt50223) {
      let initialStateAt50230 = this.store.get(),
        sourceAt50249 = this.source;
      if (initialStateAt50230.style === `film` && sourceAt50249.el && sourceAt50249.width)
        return (
          renderer.draw(
            {
              cols: 1,
              rows: 1,
              cellW: outputSizeAt50219.w,
              cellH: outputSizeAt50219.h,
              count: 0,
              buf: new ArrayBuffer(0),
              atlas: getGlyphAtlas(resolveStyle(`classic`, ``), initialStateAt50230.font, 4, 8, 0),
              bg: backgroundRgba(initialStateAt50230),
              film: {
                el: sourceAt50249.el,
                w: sourceAt50249.width,
                h: sourceAt50249.height,
                key: sourceAt50249.isVideo ? null : String(sourceAt50249.id),
                grain: initialStateAt50230.fGrain / 100,
                glow: initialStateAt50230.fGlow / 100,
                blur: initialStateAt50230.fBlur / 100,
                fringe: initialStateAt50230.fFringe / 100,
                warm: initialStateAt50230.fWarm / 100,
                tone: {
                  contrast: 2 ** (initialStateAt50230.contrast / 50),
                  brightness: initialStateAt50230.brightness / 200,
                  gamma: 1 / Math.max(0.05, initialStateAt50230.gamma),
                },
                time: timeAt50221,
              },
            },
            this.fx(initialStateAt50230, timeAt50221),
          ),
          {
            cols: 1,
            rows: 1,
            cellW: outputSizeAt50219.w,
            cellH: outputSizeAt50219.h,
            width: outputSizeAt50219.w,
            height: outputSizeAt50219.h,
          }
        );
      if (initialStateAt50230.style === `particle` && sourceAt50249.el && sourceAt50249.width)
        return (
          renderer.draw(
            {
              cols: 1,
              rows: 1,
              cellW: outputSizeAt50219.w,
              cellH: outputSizeAt50219.h,
              count: 0,
              buf: new ArrayBuffer(0),
              atlas: getGlyphAtlas(resolveStyle(`classic`, ``), initialStateAt50230.font, 4, 8, 0),
              bg: backgroundRgba(initialStateAt50230),
              particle: {
                el: sourceAt50249.el,
                w: sourceAt50249.width,
                h: sourceAt50249.height,
                key: sourceAt50249.isVideo ? null : String(sourceAt50249.id),
                drift: initialStateAt50230.pDrift / 100,
                splash: initialStateAt50230.pSplash / 100,
                gather: initialStateAt50230.pGather / 100,
                depth: initialStateAt50230.pDepth / 100,
                melt: initialStateAt50230.pMelt,
                amount: initialStateAt50230.pAmount / 100,
                tone: {
                  contrast: 2 ** (initialStateAt50230.contrast / 50),
                  brightness: initialStateAt50230.brightness / 200,
                  gamma: 1 / Math.max(0.05, initialStateAt50230.gamma),
                  cutoff: initialStateAt50230.cutoff / 100,
                },
                look: {
                  mode:
                    initialStateAt50230.colorMode === `source`
                      ? 0
                      : initialStateAt50230.colorMode === `mono`
                        ? 1
                        : 2,
                  boost: initialStateAt50230.boost / 100,
                  invert: initialStateAt50230.invert,
                  mono: parseHexRgb(initialStateAt50230.monoColor).map(
                    (channelValue) => channelValue / 255,
                  ),
                  pal: paletteUniformStops(initialStateAt50230.palette),
                },
                time: timeAt50221,
                additive: !isLightBackground(initialStateAt50230),
              },
            },
            this.fx(initialStateAt50230, timeAt50221),
          ),
          {
            cols: 1,
            rows: 1,
            cellW: outputSizeAt50219.w,
            cellH: outputSizeAt50219.h,
            width: outputSizeAt50219.w,
            height: outputSizeAt50219.h,
          }
        );
      let cellsAt51465 = await this.buildCells(timeAt50221, requestModeAt50223);
      if (!cellsAt51465) return null;
      let currentStateAt51516 = this.store.get(),
        cellWidthAt51535 = Math.max(2, Math.round(outputSizeAt50219.w / cellsAt51465.cols)),
        cellHeightAt51572 = Math.max(4, Math.round(outputSizeAt50219.h / cellsAt51465.rows)),
        atlasAt51609 = getGlyphAtlas(
          cellsAt51465.style,
          currentStateAt51516.font,
          cellWidthAt51535,
          cellHeightAt51572,
          currentStateAt51516.tileGap,
        ),
        currentSource = this.source,
        baseSourceAt51657 =
          currentStateAt51516.overlay && currentSource.el
            ? {
                el: currentSource.el,
                w: currentSource.width,
                h: currentSource.height,
                key: currentSource.isVideo ? null : String(currentSource.id),
                amount: currentStateAt51516.underlay / 100,
                opacity: currentStateAt51516.glyphOpacity / 100,
                mode: Math.max(0, blendModes.indexOf(currentStateAt51516.blend)),
              }
            : void 0;
      return (
        renderer.draw(
          {
            cols: cellsAt51465.cols,
            rows: cellsAt51465.rows,
            cellW: cellWidthAt51535,
            cellH: cellHeightAt51572,
            count: cellsAt51465.count,
            buf: cellsAt51465.buf,
            atlas: atlasAt51609,
            bg: backgroundRgba(currentStateAt51516),
            base: baseSourceAt51657,
          },
          this.fx(currentStateAt51516, timeAt50221),
        ),
        {
          cols: cellsAt51465.cols,
          rows: cellsAt51465.rows,
          cellW: cellWidthAt51535,
          cellH: cellHeightAt51572,
          width: cellsAt51465.cols * cellWidthAt51535,
          height: cellsAt51465.rows * cellHeightAt51572,
        }
      );
    }
    async getText() {
      if (this.store.get().style === `particle` || this.store.get().style === `film`) return ``;
      let cellsAt52121 = await this.buildCells(this.animating ? this.now() : 0, `await`);
      return cellsAt52121 ? cellsToText(cellsAt52121) : ``;
    }
    exportBox(minimumSize, maximumSize, evenDimensions = !1) {
      let sourceAt52223 = this.source;
      if (!sourceAt52223.width || !sourceAt52223.height) return null;
      let scale =
          Math.min(
            maximumSize,
            Math.max(minimumSize, Math.max(sourceAt52223.width, sourceAt52223.height)),
          ) / Math.max(sourceAt52223.width, sourceAt52223.height),
        widthAt52356 = Math.max(2, Math.round(sourceAt52223.width * scale)),
        heightAt52392 = Math.max(2, Math.round(sourceAt52223.height * scale));
      return (
        evenDimensions &&
          ((widthAt52356 -= widthAt52356 % 2), (heightAt52392 -= heightAt52392 % 2)),
        {
          w: widthAt52356,
          h: heightAt52392,
        }
      );
    }
    invalidate() {
      ((this.forced = !0), this.schedule());
    }
    schedule() {
      this.raf ||= requestAnimationFrame(() => {
        ((this.raf = 0), this.tick());
      });
    }
    async tick() {
      if (this.running) {
        this.dirty = !0;
        return;
      }
      this.running = !0;
      let frameStart = performance.now(),
        didRender = !1;
      try {
        do ((this.dirty = !1), (await this.renderPreview()) && (didRender = !0));
        while (this.dirty);
      } catch (renderError) {
        ((this.error = renderError instanceof Error ? renderError.message : String(renderError)),
          console.error(renderError));
      } finally {
        this.running = !1;
      }
      if (this.animating) {
        let remainingDelay = didRender ? this.minFrameMs - (performance.now() - frameStart) : 0;
        remainingDelay > 4
          ? window.setTimeout(() => this.schedule(), remainingDelay)
          : this.schedule();
      }
    }
    minFrameMs = 0;
    setMaxFps(framesPerSecondAt53005) {
      this.minFrameMs = framesPerSecondAt53005 > 0 ? 1e3 / framesPerSecondAt53005 : 0;
    }
    newFramesOnly = !1;
    minVideoStep = 0;
    forced = !0;
    drawnAt = -1;
    setNewFramesOnly(enabled, framesPerSecondAt53108 = 0) {
      ((this.newFramesOnly = enabled),
        (this.minVideoStep = framesPerSecondAt53108 > 0 ? 1 / framesPerSecondAt53108 - 0.004 : 0));
    }
    async renderPreview() {
      let sourceAt53193 = this.source;
      if (!sourceAt53193.el || !sourceAt53193.width) return !1;
      let videoTime = sourceAt53193.video ? sourceAt53193.video.currentTime : -1;
      if (this.newFramesOnly && !this.forced && sourceAt53193.video && !this.store.get().animate) {
        let videoTimeDelta = videoTime - this.drawnAt;
        if (videoTimeDelta === 0 || (videoTimeDelta > 0 && videoTimeDelta < this.minVideoStep))
          return !1;
      }
      ((this.forced = !1), (this.drawnAt = videoTime));
      let pixelRatio = Math.min(window.devicePixelRatio || 1, 2),
        availableWidth = Math.max(120, this.stage.clientWidth - this.pad),
        availableHeight = Math.max(120, this.stage.clientHeight - this.pad),
        fitScale = (this.cover ? Math.max : Math.min)(
          availableWidth / sourceAt53193.width,
          availableHeight / sourceAt53193.height,
        ),
        cssWidth = sourceAt53193.width * fitScale,
        cssHeight = sourceAt53193.height * fitScale,
        outputSizeAt53662 = {
          w: Math.min(4096, Math.round(cssWidth * pixelRatio)),
          h: Math.min(4096, Math.round(cssHeight * pixelRatio)),
        },
        timeAt53732 = this.animating ? this.now() : 0,
        requestModeAt53762 = sourceAt53193.isMoving ? `latest` : `await`,
        metrics = await this.drawFrame(
          this.renderer,
          outputSizeAt53662,
          timeAt53732,
          requestModeAt53762,
        );
      return metrics
        ? ((this.canvas.style.width = `${cssWidth}px`),
          (this.canvas.style.height = `${cssHeight}px`),
          (this.metrics = metrics),
          (this.error = null),
          this.onFrame?.(metrics),
          !0)
        : !1;
    }
  };
export {
  StateStore as a,
  paletteDefinitions as c,
  presets as i,
  styleDefinitions as l,
  presetBase as n,
  exportResolutions as o,
  defaultState as r,
  WebGLRenderer as s,
  AsciiEngine as t,
};
