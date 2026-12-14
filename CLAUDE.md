# Fresh App Factory Project Guidelines

## Creating and Updating Generators

1. Look at existing generators in `src/generators/` to see the pattern. Notice how Corepack is used to pin pnpm version, etc. Especially consult similar generator
2. Create/update the generator file
3. Test the generator with `bin/run <name>` and inspect the generated files at `workspace/fresh-app/`
4. In case of adding new generator, update `.github/workflows/factory.yml` to add the new generator to the list

## Build & Run Commands

- `pnpm install`: Install project dependencies
- `bin/build`: Build Docker images required for the generators
- `bin/run <generator-name>`: Run a specific generator (e.g., `bin/run fresh-vite-app`)
- Build system uses TSX for TypeScript execution

## TypeScript Configuration

- Target: ES2016
- Module: CommonJS
- Strict type checking enabled
- Uses noEmit (relies on tsx for direct execution)

## Code Style Patterns

- Import statements: one import per line
- Class naming: PascalCase (e.g., `TerminalSession`, `GeneratorAction`)
- Interface naming: PascalCase with semantic names (e.g., `Generator`, `GeneratorInfo`)
- Error handling: Explicit error objects with detailed messages
- Type annotations: Explicit return types on methods, interface-based types
- File organization: One class/concept per file
- Parameter naming: camelCase with underscores for private members

## Project Structure

- `/src`: Main source code
- `/src/generators`: Generator definitions for various project types
- TypeScript classes follow single responsibility principle
- Command-line interface using @rushstack/ts-command-line

## Node.js Version Management

To upgrade Node.js version, update these files:

1. `package.json`: Update the `engines.node` field
2. `runner/Dockerfile`: Update the Node.js base image
3. GitHub workflow files (`.github/workflows/*.yml`): Update `node-version`
4. `.tool-versions`: Update the Node.js version for asdf users

The runner image installs Corepack from npm, because Node.js 25 and later no longer bundle it. Native addons (such as `node-pty`) must use Node-API so that they keep building on new Node.js versions.

## pnpm

The repository uses pnpm 11 (see `packageManager` in `package.json`). It is pinned to the same pnpm version that `pnpm/action-setup` installs first (11.28.10 at the time of writing). When the two differ, the action switches versions and pnpm prints a "pnpm v10 installation layout" warning in every job. pnpm 11 runs a dependency's install scripts only when the dependency is listed under `allowBuilds` in `pnpm-workspace.yaml`. `node-pty` (native addon) and `esbuild` (used by tsx) are listed there. Add any new dependency that needs its install script to that list.
