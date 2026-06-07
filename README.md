# Maintainer Safety Kit

Maintainer Safety Kit is an early-stage open-source CLI/toolkit for small OSS maintainers. It helps projects check whether they are safe and ready for contributors by auditing:

- Documentation and contribution guidance
- CI and release workflow coverage
- Issue and pull request templates
- Destructive command risk patterns
- Safe file-handling practices

## Why it exists

Maintainers of small open-source projects often face the burden of keeping standards consistent while also welcoming contributors. This toolkit reduces that burden by providing focused checks and a clear audit experience.

## Features

- `check` runs a full project readiness audit
- `audit docs` validates docs and contribution guidance
- `audit ci` inspects CI workflow files and release automation
- `audit templates` looks for issue/PR templates
- `audit risk` finds destructive command or unsafe file-handling patterns
- `audit safe-files` checks for common safe-handling practices

## Getting started

```bash
cd maintainer-safety-kit
npm install
npm run build
npm run start -- check
```

## Roadmap

1. Add concrete rule definitions for README, CONTRIBUTING, and SECURITY
2. Add YAML parsing for GitHub Actions and release workflows
3. Add more audit rules for issue/PR templates and ownership guidance
4. Add automatic fix suggestions and contributor-ready scorecards

## Contributing

Contributions are welcome. Open an issue or a pull request with a new audit rule or better guidance.

This repository includes a `CONTRIBUTING.md` guide and GitHub issue/PR templates to help new contributors get started.

- `CONTRIBUTING.md` explains how to contribute and how the project is structured.
- `.github/ISSUE_TEMPLATE/bug_report.md` provides a bug report template.
- `.github/PULL_REQUEST_TEMPLATE.md` provides a pull request checklist and summary.
