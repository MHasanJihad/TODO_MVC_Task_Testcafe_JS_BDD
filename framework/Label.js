import { t } from 'gherkin-testcafe';
import BaseComponent from './BaseComponent.js';

class Label extends BaseComponent {
  constructor(selector, name) {
    super(selector, name, 'Label');
  }
}

export default Label;
