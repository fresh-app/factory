import { defineGenerator } from '../defineGenerator'

export default defineGenerator({
  command: [
    'pnpm add --global @microsoft/rush',
    'mkdir fresh-app',
    'cd fresh-app',
    'rush init',
    // `rush init` only allows the Node.js release line that Rush picks for new
    // repos (Node.js 24 as of Rush 5.182). The factory runs on Node.js 26, which
    // Rush supports since 5.179, so also allow it, using the same range as
    // Rush's own repo. Skip this once `rush init` allows Node.js 26 by itself.
    `grep -q '"nodeSupportedVersionRange": "[^"]*>=26' rush.json || sed -i -E 's/("nodeSupportedVersionRange": "[^"]*)"/\\1 || >=26.12.1 <27.0.0"/' rush.json`,
    'rush update',
  ].join('\n'),
  displayedCommand: 'rush init',
  description: 'Fresh monorepo',
  longDescription: 'Fresh monorepo project, built with Rush',
  frameworkUrl: 'https://rushjs.io/',
  frameworkDocumentationUrl: 'https://rushjs.io/pages/intro/welcome/',
})
