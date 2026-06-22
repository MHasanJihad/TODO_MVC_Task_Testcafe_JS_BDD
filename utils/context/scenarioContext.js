let currentScenarioArtifacts = {};
let screenshotCounter = 0;

export function setScenarioArtifacts(paths) {
  currentScenarioArtifacts = paths;
  screenshotCounter = 0;
}

export function getScenarioArtifacts() {
  return currentScenarioArtifacts;
}

export function getNextScreenshotIndex() {
  screenshotCounter += 1;
  return String(screenshotCounter).padStart(2, '0');
}
