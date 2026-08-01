import { Octokit } from '@octokit/rest';

export interface MorningDigest {
  date: string;
  repo: string;
  headline: string;
  metrics: {
    activeRepositories: number;
    openIssues: number;
    pendingPRs: number;
    aiFixesCompleted: number;
  };
  summaryText: string;
  recommendations: string[];
}

export async function generateMorningDigest(owner: string, repo: string): Promise<MorningDigest> {
  const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  const token = process.env.GITHUB_TOKEN;

  let openIssuesCount = 0;
  let pendingPRsCount = 0;
  let closedPRsCount = 0;
  const recommendations: string[] = [];

  if (token && !token.includes('your_') && token.trim() !== '') {
    try {
      const octokit = new Octokit({ auth: token });
      const issuesRes = await octokit.issues.listForRepo({ owner, repo, state: 'open', per_page: 100 });
      const openIssues = issuesRes.data.filter(item => !item.pull_request);
      openIssuesCount = openIssues.length;

      const pullsRes = await octokit.pulls.list({ owner, repo, state: 'all', per_page: 100 });
      pendingPRsCount = pullsRes.data.filter(pr => pr.state === 'open').length;
      closedPRsCount = pullsRes.data.filter(pr => pr.state === 'closed').length;

      if (openIssuesCount > 0) {
        recommendations.push(`Target issue #${openIssues[0].number} ("${openIssues[0].title}") for AI auto-fix execution.`);
      } else {
        recommendations.push('No open issues currently pending on GitHub.');
      }

      if (pendingPRsCount > 0) {
        recommendations.push(`${pendingPRsCount} open pull request(s) awaiting review or merging.`);
      } else {
        recommendations.push('Pull request queue is completely clear.');
      }
    } catch (e) {
      recommendations.push('Configure GITHUB_TOKEN in backend/.env to stream live morning metrics.');
    }
  } else {
    recommendations.push('Configure GITHUB_TOKEN in backend/.env to stream live morning metrics.');
  }

  const summaryText = `Live repository activity analysis for ${owner}/${repo}: ${openIssuesCount} open issue(s) pending, ${pendingPRsCount} open pull request(s), and ${closedPRsCount} completed PRs.`;

  return {
    date: dateStr,
    repo: `${owner}/${repo}`,
    headline: `🌅 Morning Digest for ${owner}/${repo} — ${dateStr}`,
    metrics: {
      activeRepositories: 1,
      openIssues: openIssuesCount,
      pendingPRs: pendingPRsCount,
      aiFixesCompleted: closedPRsCount
    },
    summaryText,
    recommendations
  };
}
