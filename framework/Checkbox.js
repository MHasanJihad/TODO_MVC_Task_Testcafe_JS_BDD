import { t } from 'gherkin-testcafe';
import BaseComponent from './BaseComponent.js';
import logger from '../utils/logger/logger.js';

class Checkbox extends BaseComponent {
  constructor(selector, name) {
    super(selector, name, 'Checkbox');
  }
}

export default Checkbox;
