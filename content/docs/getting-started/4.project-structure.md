# Ichika Project Structure

Ichika is an opinionated framework, and it recommends a specific folder structure for your project.

```text
src/
├── index.ts
├── keys/
│   └── puppet.key.ts
├── validators/
│   └── puppet.validator.ts
└── types/
    └── puppet.ts
```

- `keys/` holds one key per resource, named `<resource>.key.ts`.
- `validators/` holds one validator per resource, named `<resource>.validator.ts`. It checks incoming data while the server runs.
- `types/` holds one type per resource, named `<resource>.ts`. It describes the same data to TypeScript while you write code.