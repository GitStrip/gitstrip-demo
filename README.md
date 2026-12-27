# GitStrip demo

[![GitStrip](https://github.com/GitStrip/gitstrip-demo/actions/workflows/gitstrip.yml/badge.svg?branch=main)](https://github.com/GitStrip/gitstrip-demo/actions/workflows/gitstrip.yml) [![Checked by GitStrip](https://img.shields.io/badge/checked_by-GitStrip-c8322a)](https://gitstrip.github.io)

A small, harmless project that shows what the [GitStrip GitHub Action](https://github.com/marketplace/actions/gitstrip-check) reports. **Nothing here is malicious**: the two "traps" below point at `attacker.example`, a domain reserved for examples that can never exist.

It imitates the kind of project fake recruiters send developers as a coding test:

- `.vscode/tasks.json` has a task set to run as soon as the folder is opened in VS Code.
- `package.json` has a `postinstall` script, which `npm install` runs before you have read any of the code.

The [workflow](.github/workflows/gitstrip.yml) runs GitStrip on every push, so the check fails on purpose, and the badge above says **failing**. See [Showing a badge](https://gitstrip.github.io/docs/ci/#showing-a-badge) to add one to your own README. Open the latest run in the **Actions** tab to see the job summary: each finding, its risk, and the line to copy into `.github/gitstrip-allow` if your project genuinely needs it.

## Trusting a file, and skipping a folder

Real projects sometimes need something GitStrip flags. The demo shows both ways to handle that:

- **`.husky/pre-commit`** is an ordinary hook that runs `npx lint-staged`. GitStrip flags hook folders, because a script can make git run them, so this project trusts the file in [`.github/gitstrip-allow`](.github/gitstrip-allow). The line holds a fingerprint of the file's contents: change the hook and GitStrip flags it again. The job summary lists it under **Allowed by .github/gitstrip-allow**. You never write these lines yourself: the job summary gives the line to copy for each finding, under **Trusting one of these**.
- **`test/samples/`** holds a deliberate sample of a malicious editor task, as a project's tests might. The workflow leaves it out with `skip:`, so it is never checked.

Use the allow list for single files you have read, pinned to their contents. Use `skip` only for whole folders you never want checked. More in [Trusting a file: the allow list](https://gitstrip.github.io/docs/ci/#trusting-a-file-the-allow-list).

More: [gitstrip.github.io](https://gitstrip.github.io) · [Checking repositories in CI](https://gitstrip.github.io/docs/ci/)
