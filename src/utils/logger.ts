type LogContext = Record<string, unknown>;

const format = (level: string, message: string, context?: LogContext): string =>
  JSON.stringify({
    level,
    message,
    context,
    timestamp: new Date().toISOString()
  });

export const logger = {
  info: (message: string, context?: LogContext): void => {
    console.log(format("info", message, context));
  },
  error: (message: string, context?: LogContext): void => {
    console.error(format("error", message, context));
  }
};
