import winston from 'winston';
import path from 'path';
import { getScenarioArtifacts } from '../context/scenarioContext';
import { formatNameForFilePath } from '../context/artifactsUtils';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
    })
  ),
  transports: []
});

export function addScenarioLogFile(scenarioName) {
  const artifacts = getScenarioArtifacts();
  logger.clear();
  logger.add(
    new winston.transports.File({
      filename: path.join(artifacts.logs, `${formatNameForFilePath(scenarioName)}.log`)
    })
  );
}

export default logger;
