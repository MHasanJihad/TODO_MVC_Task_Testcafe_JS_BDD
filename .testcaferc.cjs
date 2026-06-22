module.exports = {
  skipJsErrors: true,
  selectorTimeout: 10000,
  assertionTimeout: 10000,
  pageLoadTimeout: 10000,

  screenshots: {
    path: './artifacts/screenshots',
    takeOnFails: true,
    pathPattern: '${DATE}_${TIME}/${TEST}/${FILE_INDEX}_${QUARANTINE_ATTEMPT}.png',
    thumbnails: false
  }
};
