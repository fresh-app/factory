import { CommandLineAction } from '@rushstack/ts-command-line'
import { existsSync, readFileSync } from 'fs'
import { Octokit } from '@octokit/rest'

export class UploadResultAction extends CommandLineAction {
  public constructor() {
    super({
      actionName: 'upload-result',
      summary: 'Upload result of last run',
      documentation: 'Upload the result of the last run to GitHub',
    })
  }
  protected onDefineParameters(): void {}
  protected async onExecute(): Promise<void> {
    const result = JSON.parse(readFileSync('workspace/tmp/result.json', 'utf8'))
    if (!process.env.GH_PUSH_TOKEN) {
      throw new Error('GH_PUSH_TOKEN is not set')
    }
    const octokit = new Octokit({ auth: process.env.GH_PUSH_TOKEN })
    const updateFile = async (
      path: string,
      contents: Buffer,
      message: string,
    ) => {
      const ptr = {
        owner: 'fresh-app',
        repo: 'results',
        path,
      }
      // Every generator job writes to the same results repo at about the
      // same time, so commits often race and get a 409. Retry with jitter.
      const maxAttempts = 8
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const oldSha = await octokit.rest.repos
            .getContent({ ...ptr })
            .then((res) => ('sha' in res.data ? res.data.sha : undefined))
            .catch((e: any) =>
              e.status === 404 ? undefined : Promise.reject(e),
            )
          await octokit.rest.repos.createOrUpdateFileContents({
            ...ptr,
            ...(oldSha ? { sha: oldSha } : null),
            message,
            content: contents.toString('base64'),
            author: {
              name: 'dtinth-bot',
              email: 'dtinth-bot@users.noreply.github.com',
            },
            committer: {
              name: 'dtinth-bot',
              email: 'dtinth-bot@users.noreply.github.com',
            },
          })
          return
        } catch (e: any) {
          if (attempt < maxAttempts) {
            console.log(
              `=> ${path} upload failed (${
                e.status ?? e.message
              }), retrying (attempt ${attempt})`,
            )
            await new Promise((r) =>
              setTimeout(r, 1000 * attempt + Math.random() * 3000),
            )
            continue
          }
          throw e
        }
      }
    }
    await updateFile(
      result.generator + '.json',
      Buffer.from(JSON.stringify(result, null, 2)),
      `Upload ${result.generator} result`,
    )
    if (existsSync('workspace/tmp/screenshot.png')) {
      await updateFile(
        result.generator + '.png',
        readFileSync('workspace/tmp/screenshot.png'),
        `Upload ${result.generator} screenshot`,
      )
    }
  }
}
