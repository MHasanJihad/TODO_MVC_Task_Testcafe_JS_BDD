import { t } from 'gherkin-testcafe';
import BaseComponent from './BaseComponent';
import logger from '../utils/logger/logger';

class Input extends BaseComponent {
  constructor(selector, name) {
    super(selector, name, 'Input');
  }

  async typeText(text) {
    logger.info(`Typing text into ${this.type} '${this.name}': ${text}`);
    await t.typeText(this.selector, text, { paste: true });
  }

  async clear() {
    logger.info(`Clearing text from ${this.type} '${this.name}'`);
    await t.selectText(this.selector).pressKey('delete');
  }

  async getValue() {
    logger.info(`Getting value from ${this.type} '${this.name}'`);
    return this.selector.value;
  }
}

export default Input;
