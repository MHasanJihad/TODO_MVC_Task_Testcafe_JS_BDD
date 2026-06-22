import { maximizeWindow, navigateTo, takeScreenshot } from '../../utils/testcafe/testcafeUtils';
import { BASE_URL } from '../../constants/env.constants';
import { After, Before } from '@cucumber/cucumber';
import todoPage from '../../pages/TodoPage';
import logger, { addScenarioLogFile } from '../../utils/logger/logger';
import { setScenarioArtifacts } from '../../utils/context/scenarioContext';
import { createScenarioArtifactFolders } from '../../utils/context/artifactsUtils';
import { assertTrue } from '../../utils/assertions/assertion';

Before(async (t) => {
  const scenarioName = t.testRun.test.name;
  const artifactPaths = createScenarioArtifactFolders(scenarioName);
  setScenarioArtifacts(artifactPaths);
  addScenarioLogFile(scenarioName);
  logger.info(`Scenario started: ${scenarioName}`);
  await maximizeWindow();
  await navigateTo(BASE_URL);
  await assertTrue(await todoPage.isOpened(), "Todo page is not opened");
  await takeScreenshot('Main page');
});

After(async (t) => {
  const scenarioName = t.testRun.test.name;
  if (t.testRun.errs && t.testRun.errs.length > 0) {
    logger.error(`Scenario failed: ${scenarioName}`);
    await takeScreenshot(`failed-${scenarioName}`);
  } else {
    logger.info(`Scenario passed: ${scenarioName}`);
  }
});
