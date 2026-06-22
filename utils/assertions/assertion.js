import { t } from 'gherkin-testcafe';
import logger from '../logger/logger';

export async function assertTrue(actual, message, isSoft = false) {
  logger.info(`Asserting true: ${message}`);
  if (isSoft) {
    try {
      await t.expect(actual).ok(message);
    } catch (error) {
      logger.warn(`Soft assertion failed: ${message}`);
    }
  } else {
    await t.expect(actual).ok(message);
  }
}

export async function assertFalse(actual, message, isSoft = false) {
  logger.info(`Asserting false: ${message}`);
  if (isSoft) {
    try {
      await t.expect(actual).notOk(message);
    } catch (error) {
      logger.warn(`Soft assertion failed: ${message}`);
    }
  } else {
    await t.expect(actual).notOk(message);
  }
}

export async function assertEqual(actual, expected, message, isSoft = false) {
  logger.info(`Asserting equality: ${message}`);
  if (isSoft) {
    try {
      await t.expect(actual).eql(expected, message);
    } catch (error) {
      logger.warn(`Soft assertion failed: ${message}`);
    }
  } else {
    await t.expect(actual).eql(expected, message);
  }
}

export async function assertEmpty(actual, message, isSoft = false) {
  logger.info(`Asserting empty: ${message}`);
  if (isSoft) {
    try {
      await t.expect(actual).eql("", message);
    } catch (error) {
      logger.warn(`Soft assertion failed: ${message}`);
    }
  } else {
    await t.expect(actual).eql("", message);
  }
}
