# skillcheck

Test, lint and security-scan **Agent Skills**.

Thousands of skills are published and installed across agent platforms, yet almost nothing checks whether a skill actually helps, what it costs in context, or whether it smuggles in harmful instructions. `skillcheck` does all three:

| Command           | What it does                                                                                                                                     | Status           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `skillcheck lint` | Validates `SKILL.md` against the Agent Skills format and reports token budgets per loading stage                                                 | planned for v0.1 |
| `skillcheck scan` | Flags prompt injection, hidden Unicode, credential exfiltration and dangerous commands in skills and agent instruction files such as `AGENTS.md` | planned for v0.2 |
| `skillcheck eval` | Runs the same tasks with and without a skill and reports the difference in success rate, with confidence intervals                               | planned for v0.3 |

A GitHub Action that runs these checks on every pull request is planned for v1.0.

## Development

Requires Node 22.18 or later and pnpm.

```sh
pnpm install
pnpm check      # typecheck, lint, format check, tests, build
node dist/cli.js --help
```

## Roadmap

1. **Foundation**: repo, tooling, CI, CLI skeleton.
2. **Spec linter**: frontmatter, naming, descriptions, broken file references.
3. **Token-budget lint**: metadata, body and reference costs, with configurable thresholds.
4. **Security scanner**: rule families with severities, SARIF output, and a benign/malicious test corpus.
5. **A/B eval runner**: task suites, agent adapters, sandboxed runs, statistics, cost controls.
6. **GitHub Action**: annotations, SARIF upload, PR summary comment.
7. **Release and write-up**: npm and Marketplace release, plus a public study of popular skills.

## License

MIT
