import chalk from 'chalk';
import { AuditReport } from './audit.js';

export function printReport(report: AuditReport) {
  const errors = report.findings.filter((finding) => finding.severity === 'error');
  const warnings = report.findings.filter((finding) => finding.severity === 'warning');
  const info = report.findings.filter((finding) => finding.severity === 'info');

  console.log(chalk.bold('\nMaintainer Safety Kit Audit Report'));
  console.log(chalk.gray('-----------------------------------\n'));

  for (const finding of report.findings) {
    const marker = finding.severity === 'error' ? chalk.red('ERROR') : finding.severity === 'warning' ? chalk.yellow('WARN ') : chalk.blue('INFO ');
    console.log(`${marker} [${finding.category}] ${finding.message}`);
  }

  console.log();
  console.log(chalk.bold('Summary:'));
  console.log(chalk.red(`  Errors:   ${errors.length}`));
  console.log(chalk.yellow(`  Warnings: ${warnings.length}`));
  console.log(chalk.blue(`  Info:     ${info.length}`));

  if (errors.length > 0) {
    process.exitCode = 1;
  }
}
