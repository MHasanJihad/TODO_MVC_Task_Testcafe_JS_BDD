import { t } from 'gherkin-testcafe';
import BaseComponent from './BaseComponent.js';
import logger from '../utils/logger/logger.js';

class Button extends BaseComponent {
  constructor(selector, name) {
    super(selector, name, 'Button');
  }
}

export default Button;
