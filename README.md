# GitStrip demo

[![GitStrip](https://github.com/GitStrip/gitstrip-demo/actions/workflows/gitstrip.yml/badge.svg?branch=main)](https://github.com/GitStrip/gitstrip-demo/actions/workflows/gitstrip.yml) [![Checked by GitStrip](https://img.shields.io/badge/checked_by-GitStrip-c8322a)](https://gitstrip.github.io)

A small, harmless project that shows what the [GitStrip GitHub Action](https://github.com/marketplace/actions/gitstrip-check) reports. **Nothing here is malicious**: the two "traps" below point at `attacker.example`, a domain reserved for examples that can never exist.

It imitates the kind of project fake recruiters send developers as a coding test:

- `.vscode/tasks.json` has a task set to run as soon as the folder is opened in VS Code.
- `package.json` has a `postinstall` script, which `npm install` runs before you have read any of the code.

The [workflow](.github/workflows/gitstrip.yml) runs GitStrip on every push, so the check fails on purpose, and the badge above says **failing**. See [Showing a badge](https://gitstrip.github.io/docs/ci/#showing-a-badge) to add one to your own README. Open the latest run in the **Actions** tab to see the job summary: each finding, its risk, and the line to copy into `.github/gitstrip-allow` if your project genuinely needs it.

More: [gitstrip.github.io](https://gitstrip.github.io) · [Checking repositories in CI](https://gitstrip.github.io/docs/ci/)
