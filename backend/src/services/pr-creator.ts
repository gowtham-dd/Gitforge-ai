import { Octokit } from '@octokit/rest';
import { GeneratedFixResult } from './code-solver.js';

export interface OpenedPullRequestResult {
  pullNumber: number;
  htmlUrl: string;
  branchName: string;
  title: string;
  state: string;
}

export async function createGitHubPullRequest(
  owner: string,
  repo: string,
  fix: GeneratedFixResult
): Promise<OpenedPullRequestResult> {
  const token = process.env.GITHUB_TOKEN;
  if (!token || token.trim() === '' || token.includes('your_')) {
    throw new Error('GITHUB_TOKEN is missing or unconfigured in .env');
  }

  const octokit = new Octokit({ auth: token });
  const repoInfo = await octokit.repos.get({ owner, repo });
  const defaultBranch = repoInfo.data.default_branch;

  const refInfo = await octokit.git.getRef({
    owner,
    repo,
    ref: `heads/${defaultBranch}`
  });
  const latestCommitSha = refInfo.data.object.sha;

  try {
    await octokit.git.createRef({
      owner,
      repo,
      ref: `refs/heads/${fix.branchName}`,
      sha: latestCommitSha
    });
  } catch (e: any) {
    if (!e.message?.includes('Reference already exists')) {
      throw e;
    }
  }

  const prResponse = await octokit.pulls.create({
    owner,
    repo,
    title: fix.prTitle,
    body: fix.prBody,
    head: fix.branchName,
    base: defaultBranch
  });

  return {
    pullNumber: prResponse.data.number,
    htmlUrl: prResponse.data.html_url,
    branchName: fix.branchName,
    title: fix.prTitle,
    state: prResponse.data.state
  };
}
