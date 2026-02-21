/**
 * Logger utility - Centralized logging for better debugging and reporting
 */
export class Logger {
  static info(message: string): void {
    const timestamp = new Date().toISOString();
    console.log(`[INFO] [${timestamp}] ${message}`);
  }

  static error(message: string, error?: Error): void {
    const timestamp = new Date().toISOString();
    console.error(`[ERROR] [${timestamp}] ${message}`, error || '');
  }

  static warn(message: string): void {
    const timestamp = new Date().toISOString();
    console.warn(`[WARN] [${timestamp}] ${message}`);
  }

  static debug(message: string): void {
    const timestamp = new Date().toISOString();
    console.debug(`[DEBUG] [${timestamp}] ${message}`);
  }
}
