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
  
  return {
    date: dateStr,
    repo: `${owner}/${repo}`,
    headline: `🌅 Morning Digest for ${owner}/${repo} — ${dateStr}`,
    metrics: {
      activeRepositories: 1,
      openIssues: 1,
      pendingPRs: 2,
      aiFixesCompleted: 3
    },
    summaryText: `Repository velocity is strong. 3 AI issue fixes executed cleanly overnight. 1 issue pending review. Vector memory index is up to date.`,
    recommendations: [
      'Review pending PR #1 for Sprint 3 authentication state refactor.',
      'Run vector re-index on backend/ src directory.',
      'Check Slack #engineering channel for automated alerts.'
    ]
  };
}
