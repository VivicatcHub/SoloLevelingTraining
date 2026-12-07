# Contributing to Solo Leveling Training

Thanks for your interest! 🎉

## Workflow

> [!IMPORTANT]
> Please **open a pull request** — don't push directly to `main`.

1. Fork the repo and create a branch: `git checkout -b feat/my-feature`
2. Make your changes and check that the app still runs in your browser:
   ```sh
   python3 -m http.server 8000
   # then open http://localhost:8000
   ```
   There is no build step and no dependency to install.
3. Commit following the convention below.
4. Open a pull request describing **what** you changed and **why** (add a screenshot if the UI changed).

## Commit convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<optional scope>): <short description>
```

| Type       | Use for                                   |
| ---------- | ----------------------------------------- |
| `feat`     | a new feature                             |
| `fix`      | a bug fix                                 |
| `docs`     | documentation only                        |
| `style`    | formatting, no code change                |
| `refactor` | code change that is neither fix nor feat  |
| `perf`     | performance improvement                   |
| `test`     | adding or fixing tests                    |
| `chore`    | tooling, dependencies, config             |

Examples:

```
feat(quests): add a weekly quest
fix(theme): keep quest buttons disabled after switching theme
docs(readme): update screenshots
```

## Reporting a bug

Open an issue with steps to reproduce, what you expected and what happened.
