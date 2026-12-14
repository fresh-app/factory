import { defineGenerator } from '../defineGenerator'

export default defineGenerator({
  command: [
    'export NG_CLI_ANALYTICS=false',
    'pnpm dlx @angular/cli@latest new fresh-app --defaults --package-manager=pnpm --style=css --routing --ssr=false --ai-config=none --skip-git',
    'cd fresh-app',
    'corepack use pnpm@latest',
    'pnpm build',
  ].join('\n'),
  displayedCommand:
    'pnpm dlx @angular/cli new --style=css --routing --ssr=false',
  description: 'Fresh Angular app',
  frameworkUrl: 'https://angular.dev/',
  frameworkDocumentationUrl: 'https://angular.dev/overview',
  staticOutputDirectory: 'dist/fresh-app/browser',
})
