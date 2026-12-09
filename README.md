# gitignore-audit

A dependency-free Node.js CLI that reviews a project's .gitignore for common secret and generated-file omissions.

## Checks

- .env and environment-specific files
- Safe .env.example exception
- Private key patterns (*.pem and *.key)
- node_modules, coverage and .DS_Store
- Missing .gitignore files

## Usage

```sh
npx gitignore-audit .
npx gitignore-audit ./path/to/project --json
npx gitignore-audit . --strict
```

Exit codes: 0 when no errors are found, 1 when errors exist (or warnings with --strict), and 2 for invocation or file errors.

## Important limitations

This is a policy checklist, not a Git index scanner or a full gitignore pattern evaluator. A passing result does not prove that secrets are absent from Git history or already tracked files. Review patterns for your project and rotate any credentials that were committed.

## Development

```sh
npm test
npm run check
```

## License

MIT.
