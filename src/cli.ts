import { Command } from 'commander';
import { auditProject, AuditCategory } from './audit.js';
import { printReport } from './report.js';

export async function run() {
  const program = new Command();

  program
    .name('maintainer-safety-kit')
    .description('Audit small OSS projects for maintainer safety and contributor readiness.')
    .version('0.1.0');

  program
    .command('check')
    .description('Run a full safety audit for the current project.')
    .action(async () => {
      const report = await auditProject(['docs', 'ci', 'templates', 'release', 'risk', 'safe-files']);
      printReport(report);
    });

  program
    .command('audit <category>')
    .description('Run a specific audit category.')
    .addHelpText('after', '\nCategories: docs, ci, templates, release, risk, safe-files')
    .action(async (category: string) => {
      const requested = category.toLowerCase() as AuditCategory;
      const report = await auditProject([requested]);
      printReport(report);
    });

  await program.parseAsync(process.argv);
}
