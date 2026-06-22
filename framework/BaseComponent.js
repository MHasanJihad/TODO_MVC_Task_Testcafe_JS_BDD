import { Selector, t } from 'gherkin-testcafe';
import { tc } from '../config/testconfig.constants';
import logger from '../utils/logger/logger';

class BaseComponent {
  constructor(selector, name, type = "Component") {
    this.selector = this.getSelector(selector);
    this.name = name;
    this.type = type;
  }

  getSelector(selector) {
    if (typeof selector === "string") {
      return Selector(selector);
    }
    if (selector instanceof Function) {
      return selector;
    }
    throw new Error(
      `${this.type} '${this.name}' selector must be passed as a selector string or Selector('<selector>')`
    );
  }

  async click() {
    logger.info(`Clicking on ${this.type} '${this.name}'`);
    await t.click(this.selector);
  }

  async doubleClick() {
    logger.info(`Double-clicking on ${this.type} '${this.name}'`);
    await t.doubleClick(this.selector);
  }

  async hover() {
    logger.info(`Hovering over ${this.type} '${this.name}'`);
    await t.hover(this.selector);
  }

  async isVisible(timeout = tc.minimumWaitTimeout) {
    logger.info(`Checking visibility of ${this.type} '${this.name}'`);
    return this.selector.with({ timeout }).visible;
  }

  async isExist() {
    logger.info(`Checking existence of ${this.type} '${this.name}'`);
    return this.selector.exists;
  }

  async waitForVisible(timeout = tc.averageWaitTimeout) {
    logger.info(`Waiting for visibility of ${this.type} '${this.name}'`);
    await t.expect(this.selector.with({ timeout }).visible)
      .ok(`${this.type} '${this.name}' is not visible`);
  }

  async waitForExist(timeout = tc.averageWaitTimeout) {
    logger.info(`Waiting for existence of ${this.type} '${this.name}'`);
    await t.expect(this.selector.with({ timeout }).exists)
      .ok(`${this.type} '${this.name}' does not exist`);
  }

  async getText() {
    logger.info(`Getting text from ${this.type} '${this.name}'`);
    return this.selector.innerText;
  }

  async count() {
    logger.info(`Counting ${this.type} '${this.name}'`);
    return this.selector.count;
  }
}

export default BaseComponent;
