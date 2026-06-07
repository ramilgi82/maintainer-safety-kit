import fs from 'fs/promises';
import path from 'path';

export type AuditCategory =
  | 'docs'
  | 'ci'
  | 'templates'
  | 'release'
  | 'risk'
  | 'safe-files';

export interface AuditFinding {
  category: AuditCategory;
  message: string;
  severity: 'info' | 'warning' | 'error';
}

export interface AuditReport {
  findings: AuditFinding[];
}

const projectRoot = process.cwd();

export async function auditProject(categories: AuditCategory[]): Promise<AuditReport> {
  const findings: AuditFinding[] = [];
  const tasks = categories.map((category) => runAuditCategory(category, findings));
  await Promise.all(tasks);
  return { findings };
}

async function runAuditCategory(category: AuditCategory, findings: AuditFinding[]) {
  switch (category) {
    case 'docs':
      await auditDocs(findings);
      break;
    case 'ci':
      await auditCI(findings);
      break;
    case 'templates':
      await auditTemplates(findings);
      break;
    case 'release':
      await auditRelease(findings);
      break;
    case 'risk':
      await auditRisk(findings);
      break;
    case 'safe-files':
      await auditSafeFiles(findings);
      break;
    default:
      findings.push({
        category,
        message: `Unknown audit category: ${category}`,
        severity: 'error',
      });
  }
}

async function fileExists(...segments: string[]) {
  try {
    const filePath = path.join(projectRoot, ...segments);
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function auditDocs(findings: AuditFinding[]) {
  if (!(await fileExists('README.md'))) {
    findings.push({
      category: 'docs',
      message: 'Missing README.md. Project documentation should explain purpose, install, and usage.',
      severity: 'error',
    });
  } else {
    findings.push({
      category: 'docs',
      message: 'README.md detected. Verify it includes contributor guidance and project purpose.',
      severity: 'info',
    });
  }

  if (!(await fileExists('CONTRIBUTING.md'))) {
    findings.push({
      category: 'docs',
      message: 'No CONTRIBUTING.md found. A contribution guide helps new contributors onboard safely.',
      severity: 'warning',
    });
  }
}

async function auditCI(findings: AuditFinding[]) {
  if (!(await fileExists('.github', 'workflows'))) {
    findings.push({
      category: 'ci',
      message: 'No GitHub Actions workflows detected. CI helps protect contributions and release pipelines.',
      severity: 'warning',
    });
  } else {
    findings.push({
      category: 'ci',
      message: 'CI workflow metadata exists. Confirm tests and release steps are covered.',
      severity: 'info',
    });
  }
}

async function auditTemplates(findings: AuditFinding[]) {
  const issueTemplate = await fileExists('.github', 'ISSUE_TEMPLATE', 'bug_report.md');
  const prTemplate = await fileExists('.github', 'PULL_REQUEST_TEMPLATE.md');

  if (!issueTemplate) {
    findings.push({
      category: 'templates',
      message: 'Issue template missing. Templates help maintainers capture useful bug reports.',
      severity: 'warning',
    });
  }

  if (!prTemplate) {
    findings.push({
      category: 'templates',
      message: 'Pull request template missing. A PR template improves review quality and contributor expectations.',
      severity: 'warning',
    });
  }
}

async function auditRelease(findings: AuditFinding[]) {
  if (!(await fileExists('.github', 'workflows'))) {
    findings.push({
      category: 'release',
      message: 'No release workflow found. Automated releases reduce manual risk.',
      severity: 'warning',
    });
  } else {
    findings.push({
      category: 'release',
      message: 'Review release workflow configuration for versioning and publishing safeguards.',
      severity: 'info',
    });
  }
}

async function auditRisk(findings: AuditFinding[]) {
  findings.push({
    category: 'risk',
    message: 'This audit currently checks repository structure and flags missing safety documentation.',
    severity: 'info',
  });
}

async function auditSafeFiles(findings: AuditFinding[]) {
  findings.push({
    category: 'safe-files',
    message: 'Safe file-handling rules are not yet implemented; add file write/read checks for destructive paths.',
    severity: 'info',
  });
}
