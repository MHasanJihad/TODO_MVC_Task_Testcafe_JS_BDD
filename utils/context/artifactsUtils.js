import fs from 'fs-extra';
import path from 'path';

export const artifactRoot = path.resolve('artifacts');

export function formatNameForFilePath(name) {
  return name
    .replace(/[^a-zA-Z0-9-_ ]/g, '')
    .replace(/\s+/g, '-')
    .toLowerCase();
}

export function getTimestamp() {
  return new Date()
    .toISOString()
    .replace(/:/g, '-')
    .replace(/\./g, '-');
}

export function createScenarioArtifactFolders(scenarioName) {
  const folderName = `${formatNameForFilePath(scenarioName)}-${getTimestamp()}`;
  const paths = {
    logs: path.join(artifactRoot, 'logs', folderName),
    screenshots: path.join(artifactRoot, 'screenshots', folderName),
    screenshotsRelative: folderName
  };
  fs.ensureDirSync(paths.logs);
  fs.ensureDirSync(paths.screenshots);
  return paths;
}
