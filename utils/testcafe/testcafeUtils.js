import { t } from 'gherkin-testcafe';
import logger from '../logger/logger';
import path from 'path';
import { getNextScreenshotIndex, getScenarioArtifacts } from '../context/scenarioContext';
import { formatNameForFilePath, getTimestamp } from '../context/artifactsUtils';

export async function navigateTo(url) {
  logger.info(`Navigating to URL: ${url}`);
  await t.navigateTo(url);
}

export async function maximizeWindow() {
  logger.info('Maximizing window');
  await t.maximizeWindow();
}


export async function takeScreenshot(name = 'page', fullPage = false) {
  const artifacts = getScenarioArtifacts();
  const index = getNextScreenshotIndex();
  const fileName = `${index}-${formatNameForFilePath(name)}.png`;
  const screenshotPath = `${artifacts.screenshotsRelative}/${fileName}`;
  logger.info(`Taking screenshot: ${screenshotPath}`);
  await t.takeScreenshot({
    path: screenshotPath,
    fullPage
  });
}

export async function takeElementScreenshot(selector, name = 'element') {
  const artifacts = getScenarioArtifacts();
  const index = getNextScreenshotIndex();
  const fileName = `${index}-${formatNameForFilePath(name)}.png`;
  const screenshotPath = `${artifacts.screenshotsRelative}/${fileName}`;
  logger.info(`Taking element screenshot: ${screenshotPath}`);
  await t.takeElementScreenshot(selector, screenshotPath);
}

export async function pressKey(key) {
  logger.info(`Pressing key: ${key}`);
  await t.pressKey(key);
}
