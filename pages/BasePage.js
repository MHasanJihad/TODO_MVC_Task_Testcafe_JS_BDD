import { tc } from "../config/testconfig.constants";
import BaseComponent from "../framework/BaseComponent";
import { assertTrue } from "../utils/assertions/assertion";
import logger from "../utils/logger/logger";

class BasePage extends BaseComponent {
  constructor(selector, name) {
    super(selector, name, 'Page');
  }

  async isOpened(timeout = tc.averageWaitTimeout) {
    logger.info(`Checking if ${this.name} page is opened`);
    await this.waitForVisible(timeout);
    return this.isVisible(timeout);
  }

  async waitToBeLoaded(timeout = tc.defaultWaitTimeout) {
    logger.info(`Waiting for ${this.name} page to be loaded`);
    await this.waitForVisible(timeout);
  }
}

export default BasePage;
