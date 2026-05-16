import { writeFileSync, appendFileSync, existsSync, mkdirSync } from 'fs';
import path from 'path';

const LOGS_DIR = './logs/agent-traces';

// Ensure logs directory exists
if (!existsSync(LOGS_DIR)) {
  mkdirSync(LOGS_DIR, { recursive: true });
}

export function logAgentTrace(step) {
  const date = new Date().toISOString().split('T')[0];
  const logFile = path.join(LOGS_DIR, `trace_${date}.jsonl`);
  
  const logLine = JSON.stringify(step) + '\n';
  
  try {
    appendFileSync(logFile, logLine);
  } catch (error) {
    console.error('Failed to write agent trace:', error);
  }
}

export function getTracesByWorkflow(workflowId) {
  // Implementation for retrieving traces
  // This would read from the JSONL files
}
