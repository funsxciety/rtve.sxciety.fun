function blurHorizontal(source, target, width, height) {
  for (let row = 0; row < height; row++) {
    let rowOffset = row * width;
    for (let column = 0; column < width; column++) {
      let leftTwo = column > 1 ? column - 2 : 0,
        leftOne = column > 0 ? column - 1 : 0,
        rightOne = column < width - 1 ? column + 1 : width - 1,
        rightTwo = column < width - 2 ? column + 2 : width - 1;
      target[rowOffset + column] =
        (source[rowOffset + leftTwo] +
          4 * source[rowOffset + leftOne] +
          6 * source[rowOffset + column] +
          4 * source[rowOffset + rightOne] +
          source[rowOffset + rightTwo]) *
        0.0625;
    }
  }
}
function blurVertical(source, target, width, height) {
  for (let row = 0; row < height; row++) {
    let upperTwoOffset = (row > 1 ? row - 2 : 0) * width,
      upperOneOffset = (row > 0 ? row - 1 : 0) * width,
      rowOffset = row * width,
      lowerOneOffset = (row < height - 1 ? row + 1 : height - 1) * width,
      lowerTwoOffset = (row < height - 2 ? row + 2 : height - 1) * width;
    for (let column = 0; column < width; column++)
      target[rowOffset + column] =
        (source[upperTwoOffset + column] +
          4 * source[upperOneOffset + column] +
          6 * source[rowOffset + column] +
          4 * source[lowerOneOffset + column] +
          source[lowerTwoOffset + column]) *
        0.0625;
  }
}
function blurPasses(channel, scratch, width, height, passCount) {
  for (let passIndex = 0; passIndex < passCount; passIndex++)
    (blurHorizontal(channel, scratch, width, height),
      blurVertical(scratch, channel, width, height));
}
function smoothstep(edge0, edge1, value) {
  let amount = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0 + 1e-9)));
  return amount * amount * (3 - 2 * amount);
}
function analyzeEdges(rgba, width, height, columns, rows, smoothing) {
  let pixelCount = width * height,
    cellStrength = new Float32Array(columns * rows),
    cellDirection = new Uint8Array(columns * rows);
  if (width < 5 || height < 5)
    return {
      cols: columns,
      rows: rows,
      strength: cellStrength,
      dir: cellDirection,
    };
  let blurScratch = new Float32Array(pixelCount),
    rgbChannels = [
      new Float32Array(pixelCount),
      new Float32Array(pixelCount),
      new Float32Array(pixelCount),
    ];
  for (let pixelIndex = 0; pixelIndex < pixelCount; pixelIndex++)
    ((rgbChannels[0][pixelIndex] = rgba[pixelIndex * 4] / 255),
      (rgbChannels[1][pixelIndex] = rgba[pixelIndex * 4 + 1] / 255),
      (rgbChannels[2][pixelIndex] = rgba[pixelIndex * 4 + 2] / 255));
  let channelBlurPasses = 1 + Math.round(Math.min(1, Math.max(0, smoothing)) * 2);
  for (let rgbChannel of rgbChannels)
    blurPasses(rgbChannel, blurScratch, width, height, channelBlurPasses);
  let tensorXX = new Float32Array(pixelCount),
    tensorYY = new Float32Array(pixelCount),
    tensorXY = new Float32Array(pixelCount);
  for (let gradientChannel of rgbChannels)
    for (let gradientRow = 1; gradientRow < height - 1; gradientRow++)
      for (let gradientColumn = 1; gradientColumn < width - 1; gradientColumn++) {
        let gradientPixel = gradientRow * width + gradientColumn,
          gradientX =
            gradientChannel[gradientPixel - width + 1] +
            2 * gradientChannel[gradientPixel + 1] +
            gradientChannel[gradientPixel + width + 1] -
            (gradientChannel[gradientPixel - width - 1] +
              2 * gradientChannel[gradientPixel - 1] +
              gradientChannel[gradientPixel + width - 1]),
          gradientY =
            gradientChannel[gradientPixel + width - 1] +
            2 * gradientChannel[gradientPixel + width] +
            gradientChannel[gradientPixel + width + 1] -
            (gradientChannel[gradientPixel - width - 1] +
              2 * gradientChannel[gradientPixel - width] +
              gradientChannel[gradientPixel - width + 1]);
        ((tensorXX[gradientPixel] += gradientX * gradientX),
          (tensorYY[gradientPixel] += gradientY * gradientY),
          (tensorXY[gradientPixel] += gradientX * gradientY));
      }
  (blurPasses(tensorXX, blurScratch, width, height, 2),
    blurPasses(tensorYY, blurScratch, width, height, 2),
    blurPasses(tensorXY, blurScratch, width, height, 2));
  let pixelStrength = new Float32Array(pixelCount),
    orientationCosDouble = new Float32Array(pixelCount),
    orientationSinDouble = new Float32Array(pixelCount),
    maximumStrength = 0;
  for (let tensorPixel = 0; tensorPixel < pixelCount; tensorPixel++) {
    let valueXX = tensorXX[tensorPixel],
      valueYY = tensorYY[tensorPixel],
      valueXY = tensorXY[tensorPixel],
      eigenDifference = Math.sqrt(
        (valueXX - valueYY) * (valueXX - valueYY) + 4 * valueXY * valueXY,
      ),
      majorEigenvalue = (valueXX + valueYY + eigenDifference) * 0.5,
      minorEigenvalue = (valueXX + valueYY - eigenDifference) * 0.5,
      coherence = (majorEigenvalue - minorEigenvalue) / (majorEigenvalue + minorEigenvalue + 1e-9),
      edgeStrength = Math.sqrt(Math.max(0, majorEigenvalue)) * smoothstep(0.15, 0.65, coherence);
    ((pixelStrength[tensorPixel] = edgeStrength),
      edgeStrength > maximumStrength && (maximumStrength = edgeStrength),
      eigenDifference > 1e-9 &&
        ((orientationCosDouble[tensorPixel] = (valueXX - valueYY) / eigenDifference),
        (orientationSinDouble[tensorPixel] = (2 * valueXY) / eigenDifference)));
  }
  if (maximumStrength < 1e-6)
    return {
      cols: columns,
      rows: rows,
      strength: cellStrength,
      dir: cellDirection,
    };
  let strengthHistogram = /* @__PURE__ */ new Uint32Array(512);
  for (let histogramPixel = 0; histogramPixel < pixelCount; histogramPixel++)
    strengthHistogram[
      Math.min(511, Math.floor((pixelStrength[histogramPixel] / maximumStrength) * 512))
    ]++;
  let strengthPercentile = (percentileFraction) => {
      let targetPopulation = percentileFraction * pixelCount,
        cumulativePopulation = 0;
      for (let histogramBin = 0; histogramBin < 512; histogramBin++)
        if (
          ((cumulativePopulation += strengthHistogram[histogramBin]),
          cumulativePopulation >= targetPopulation)
        )
          return ((histogramBin + 1) / 512) * maximumStrength;
      return maximumStrength;
    },
    highThreshold = strengthPercentile(0.992),
    lowThreshold = Math.max(strengthPercentile(0.8), 0.15 * highThreshold);
  if (highThreshold - lowThreshold < 1e-6)
    return {
      cols: columns,
      rows: rows,
      strength: cellStrength,
      dir: cellDirection,
    };
  let normalizationScale = 1 / (highThreshold - lowThreshold);
  for (let normalizedPixel = 0; normalizedPixel < pixelCount; normalizedPixel++) {
    let normalizedStrength = (pixelStrength[normalizedPixel] - lowThreshold) * normalizationScale;
    pixelStrength[normalizedPixel] =
      normalizedStrength < 0 ? 0 : normalizedStrength > 1 ? 1 : normalizedStrength;
  }
  let suppressedStrength = new Float32Array(pixelCount);
  for (let suppressionRow = 1; suppressionRow < height - 1; suppressionRow++)
    for (let suppressionColumn = 1; suppressionColumn < width - 1; suppressionColumn++) {
      let suppressionPixel = suppressionRow * width + suppressionColumn,
        centerStrength = pixelStrength[suppressionPixel];
      if (centerStrength <= 0) continue;
      let normalCosine = Math.sqrt((1 + orientationCosDouble[suppressionPixel]) * 0.5),
        normalSine =
          (orientationSinDouble[suppressionPixel] >= 0 ? 1 : -1) *
          Math.sqrt((1 - orientationCosDouble[suppressionPixel]) * 0.5),
        previousNeighbor,
        nextNeighbor;
      (Math.abs(normalSine) < 0.3827
        ? ((previousNeighbor = suppressionPixel - 1), (nextNeighbor = suppressionPixel + 1))
        : Math.abs(normalSine) > 0.9239
          ? ((previousNeighbor = suppressionPixel - width),
            (nextNeighbor = suppressionPixel + width))
          : normalSine * normalCosine > 0
            ? ((previousNeighbor = suppressionPixel - width - 1),
              (nextNeighbor = suppressionPixel + width + 1))
            : ((previousNeighbor = suppressionPixel - width + 1),
              (nextNeighbor = suppressionPixel + width - 1)),
        centerStrength >= pixelStrength[previousNeighbor] &&
          centerStrength >= pixelStrength[nextNeighbor] &&
          (suppressedStrength[suppressionPixel] = centerStrength));
    }
  let pixelsPerColumn = width / columns,
    pixelsPerRow = height / rows;
  for (let outputRow = 0; outputRow < rows; outputRow++) {
    let firstSourceRow = Math.floor(outputRow * pixelsPerRow),
      lastSourceRow = Math.min(height, Math.floor((outputRow + 1) * pixelsPerRow));
    for (let outputColumn = 0; outputColumn < columns; outputColumn++) {
      let firstSourceColumn = Math.floor(outputColumn * pixelsPerColumn),
        lastSourceColumn = Math.min(width, Math.floor((outputColumn + 1) * pixelsPerColumn)),
        maximumCellStrength = 0,
        weightedCosDouble = 0,
        weightedSinDouble = 0;
      for (let sourceRow = firstSourceRow; sourceRow < lastSourceRow; sourceRow++)
        for (
          let sourceColumn = firstSourceColumn;
          sourceColumn < lastSourceColumn;
          sourceColumn++
        ) {
          let sourcePixel = sourceRow * width + sourceColumn,
            sourceStrength = suppressedStrength[sourcePixel];
          sourceStrength <= 0 ||
            (sourceStrength > maximumCellStrength && (maximumCellStrength = sourceStrength),
            (weightedCosDouble -= sourceStrength * orientationCosDouble[sourcePixel]),
            (weightedSinDouble -= sourceStrength * orientationSinDouble[sourcePixel]));
        }
      let outputCell = outputRow * columns + outputColumn;
      if (((cellStrength[outputCell] = maximumCellStrength), maximumCellStrength > 0)) {
        let edgeAngleDegrees =
            (0.5 * Math.atan2(weightedSinDouble, weightedCosDouble) * 180) / Math.PI,
          absoluteAngle = Math.abs(edgeAngleDegrees);
        cellDirection[outputCell] =
          absoluteAngle < 22.5 ? 0 : absoluteAngle >= 67.5 ? 2 : edgeAngleDegrees > 0 ? 3 : 1;
      }
    }
  }
  return {
    cols: columns,
    rows: rows,
    strength: cellStrength,
    dir: cellDirection,
  };
}
const workerScope = self;
workerScope.onmessage = (messageEvent) => {
  let {
      id: requestId,
      buf: rgbaBuffer,
      w: imageWidth,
      h: imageHeight,
      cols: gridColumns,
      rows: gridRows,
      smooth: smoothing,
    } = messageEvent.data,
    edgeResult = analyzeEdges(
      new Uint8ClampedArray(rgbaBuffer),
      imageWidth,
      imageHeight,
      gridColumns,
      gridRows,
      smoothing,
    );
  workerScope.postMessage(
    {
      id: requestId,
      cols: gridColumns,
      rows: gridRows,
      strength: edgeResult.strength,
      dir: edgeResult.dir,
    },
    [edgeResult.strength.buffer, edgeResult.dir.buffer],
  );
};
