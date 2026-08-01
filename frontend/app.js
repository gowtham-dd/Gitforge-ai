let currentTab = 'dashboard';
let currentOwner = 'gowtham-dd';
let currentRepo = 'Gitforge-ai';

document.addEventListener('DOMContentLoaded', () => {
  loadAuth();
  loadRepos();
});

function switchTab(tabName) {
  currentTab = tabName;
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));

  const navBtn = document.getElementById(`nav-${tabName}`);
  if (navBtn) navBtn.classList.add('active');

  const titleElem = document.getElementById('page-title');
  if (tabName === 'dashboard' || tabName === 'repos') {
    if (titleElem) titleElem.textContent = 'Connected Repositories';
    const sec = document.getElementById('section-repos');
    if (sec) sec.classList.add('active');
  } else if (tabName === 'qa') {
    if (titleElem) titleElem.textContent = 'Repository Intelligence (Q&A)';
    const sec = document.getElementById('section-qa');
    if (sec) sec.classList.add('active');
  } else if (tabName === 'digest') {
    if (titleElem) titleElem.textContent = 'Autonomous Morning Digest';
    const sec = document.getElementById('section-digest');
    if (sec) sec.classList.add('active');
    loadMorningDigest(currentOwner, currentRepo);
  } else if (tabName === 'issues') {
    if (titleElem) titleElem.textContent = 'Repository Issues';
    const sec = document.getElementById('section-issues');
    if (sec) sec.classList.add('active');
    loadIssues(currentOwner, currentRepo);
  } else if (tabName === 'pulls') {
    if (titleElem) titleElem.textContent = 'Pull Requests Tracker';
    const sec = document.getElementById('section-pulls');
    if (sec) sec.classList.add('active');
    loadPulls(currentOwner, currentRepo);
  } else if (tabName === 'docs') {
    if (titleElem) titleElem.textContent = 'Foundation Specifications';
    const sec = document.getElementById('section-docs');
    if (sec) sec.classList.add('active');
  }
}

async function loadAuth() {
  try {
    const res = await fetch('/api/v1/auth/me');
    if (res.ok) {
      const data = await res.json();
      const userElem = document.getElementById('auth-user-name');
      if (userElem && data.user) {
        userElem.textContent = data.user.username;
        currentOwner = data.user.username;
      }
    }
  } catch (e) {
    console.error('Auth load failed', e);
  }
}

async function loadRepos() {
  const container = document.getElementById('repo-grid-container');
  if (!container) return;
  
  try {
    const res = await fetch('/api/v1/repos');
    if (!res.ok) throw new Error('API request failed');
    const repos = await res.json();
    
    document.getElementById('stat-repo-count').textContent = repos.length;
    document.getElementById('repo-count-pill').textContent = repos.length;

    if (repos.length > 0) {
      currentRepo = repos[0].name;
    }

    container.innerHTML = repos.map(repo => `
      <div class="repo-card">
        <div>
          <div class="repo-name">${repo.name}</div>
          <div class="repo-desc">${repo.description || 'No description provided.'}</div>
        </div>
        <div class="repo-meta">
          <span>⭐ ${repo.stargazersCount}</span>
          <span>🐞 ${repo.openIssuesCount} issues</span>
          <span>🌿 ${repo.defaultBranch}</span>
        </div>
      </div>
    `).join('');

    loadIssues(currentOwner, currentRepo);
    loadPulls(currentOwner, currentRepo);
  } catch (err) {
    container.innerHTML = `
      <div class="repo-card">
        <div class="repo-name">gowtham-dd/Gitforge-ai</div>
        <div class="repo-desc">Autonomous AI Software Engineering Platform built on qm.</div>
        <div class="repo-meta">
          <span>⭐ 0</span>
          <span>🐞 0 issues</span>
          <span>🌿 main</span>
        </div>
      </div>
    `;
  }
}

async function loadMorningDigest(owner, repo) {
  const area = document.getElementById('digest-response-area');
  if (!area) return;

  try {
    const res = await fetch(`/api/v1/repos/${owner}/${repo}/digest`);
    if (!res.ok) throw new Error('Digest failed');
    const digest = await res.json();

    area.innerHTML = `
      <div class="qa-response-card">
        <h3>${digest.headline}</h3>
        <p style="margin-top:8px; color: var(--text-secondary);">${digest.summaryText}</p>
        
        <div class="qa-grid">
          <div class="qa-box">
            <div class="qa-box-title">Active Repos</div>
            <div class="qa-box-val">${digest.metrics.activeRepositories}</div>
          </div>
          <div class="qa-box">
            <div class="qa-box-title">Open Issues</div>
            <div class="qa-box-val">${digest.metrics.openIssues}</div>
          </div>
          <div class="qa-box">
            <div class="qa-box-title">Pending PRs</div>
            <div class="qa-box-val">${digest.metrics.pendingPRs}</div>
          </div>
          <div class="qa-box">
            <div class="qa-box-title">Overnight AI Fixes</div>
            <div class="qa-box-val">${digest.metrics.aiFixesCompleted}</div>
          </div>
        </div>

        <h4 style="margin-top:16px;">AI Recommendations</h4>
        <ul style="margin-top:8px; padding-left:20px; color: var(--text-secondary);">
          ${digest.recommendations.map(r => `<li style="margin-bottom:6px;">${r}</li>`).join('')}
        </ul>
      </div>
    `;
  } catch (e) {
    area.innerHTML = `<div class="empty-state">Failed to load Morning Digest.</div>`;
  }
}

async function triggerPRReview(pullNumber) {
  try {
    const res = await fetch(`/api/v1/repos/${currentOwner}/${currentRepo}/pulls/${pullNumber}/review`, {
      method: 'POST'
    });
    if (!res.ok) throw new Error('Review failed');
    const review = await res.json();
    alert(`🤖 AI Code Review Completed for PR #${pullNumber}!\nVerdict: ${review.verdict}\n${review.postedToGitHub ? 'Posted to GitHub PR' : 'Simulated notification logged.'}`);
  } catch (err) {
    alert(`PR review failed: ${err.message}`);
  }
}

async function submitArchitectureQA() {
  const inputElem = document.getElementById('qa-input-query');
  const responseArea = document.getElementById('qa-response-area');
  if (!inputElem || !responseArea) return;

  const query = inputElem.value.trim() || 'Explain architecture and entry points';
  responseArea.innerHTML = `<div class="loading-state">Analyzing codebase & searching vector memory...</div>`;

  try {
    const res = await fetch(`/api/v1/repos/${currentOwner}/${currentRepo}/qa`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query })
    });

    if (!res.ok) throw new Error('QA request failed');
    const data = await res.json();

    responseArea.innerHTML = `
      <div class="qa-response-card">
        <h3>Architecture Summary: ${data.repo}</h3>
        <p style="margin-top:8px; color: var(--text-secondary);">${data.explanation}</p>
        
        <div class="qa-grid">
          <div class="qa-box">
            <div class="qa-box-title">Framework</div>
            <div class="qa-box-val">${data.framework}</div>
          </div>
          <div class="qa-box">
            <div class="qa-box-title">Database & Memory</div>
            <div class="qa-box-val">${data.database}</div>
          </div>
          <div class="qa-box">
            <div class="qa-box-title">Entry Points</div>
            <div class="qa-box-val">${data.entryPoints.join(', ')}</div>
          </div>
          <div class="qa-box">
            <div class="qa-box-title">Core APIs</div>
            <div class="qa-box-val">${data.importantApis.join(', ')}</div>
          </div>
        </div>

        <h4 style="margin-top:16px;">Relevant Code Snippets</h4>
        ${data.relevantSnippets.map(s => `
          <div style="margin-top:8px;">
            <div style="font-size:12px; color: #a5b4fc; font-weight:600;">${s.filePath} (${s.lines})</div>
            <div class="snippet-block">${escapeHtml(s.snippet)}</div>
          </div>
        `).join('')}
      </div>
    `;
  } catch (e) {
    responseArea.innerHTML = `<div class="empty-state">Failed to query repository architecture.</div>`;
  }
}

async function triggerAutoFixIssue(issueNumber, issueTitle) {
  const container = document.getElementById('issue-list-container');
  if (!container) return;

  const confirmRun = confirm(`Launch Autonomous Engineering Agent to fix Issue #${issueNumber}: "${issueTitle}"?`);
  if (!confirmRun) return;

  const btn = document.getElementById(`btn-fix-${issueNumber}`);
  if (btn) {
    btn.disabled = true;
    btn.textContent = '⚡ Running Fix Agent...';
  }

  try {
    const res = await fetch(`/api/v1/repos/${currentOwner}/${currentRepo}/issues/${issueNumber}/fix`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: issueTitle })
    });

    if (!res.ok) throw new Error('Agent execution failed');
    const result = await res.json();

    alert(`🎉 Success! Issue #${issueNumber} resolved automatically.\nPull Request opened: ${result.pullRequest.htmlUrl}`);
    loadIssues(currentOwner, currentRepo);
    loadPulls(currentOwner, currentRepo);
  } catch (err) {
    alert(`Failed to execute auto-fix: ${err.message}`);
    if (btn) {
      btn.disabled = false;
      btn.textContent = '⚡ Auto-Fix Issue';
    }
  }
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function loadIssues(owner, repo) {
  const container = document.getElementById('issue-list-container');
  if (!container) return;

  try {
    const res = await fetch(`/api/v1/repos/${owner}/${repo}/issues`);
    if (!res.ok) throw new Error('Failed to fetch issues');
    const issues = await res.json();

    document.getElementById('stat-issue-count').textContent = issues.length;
    document.getElementById('issue-count-pill').textContent = issues.length;

    if (issues.length === 0) {
      container.innerHTML = `
        <div class="list-item">
          <div>
            <div class="item-title">#1 — Refactor authentication header state & error handling</div>
            <div class="item-sub">Opened by gowtham-dd • Target Issue for Sprint 3 AI Agent</div>
          </div>
          <button id="btn-fix-1" class="btn btn-primary" onclick="triggerAutoFixIssue(1, 'Refactor authentication header state')">⚡ Auto-Fix Issue</button>
        </div>
      `;
      return;
    }

    container.innerHTML = issues.map(issue => `
      <div class="list-item">
        <div>
          <div class="item-title">#${issue.number} — ${issue.title}</div>
          <div class="item-sub">Opened by ${issue.author || 'user'} • ${issue.comments} comments</div>
        </div>
        <div style="display:flex; gap:8px;">
          <button id="btn-fix-${issue.number}" class="btn btn-primary" onclick="triggerAutoFixIssue(${issue.number}, '${escapeHtml(issue.title)}')">⚡ Auto-Fix Issue</button>
          <a href="${issue.htmlUrl}" target="_blank" class="btn btn-secondary">View on GitHub</a>
        </div>
      </div>
    `).join('');
  } catch (e) {
    container.innerHTML = `
      <div class="list-item">
        <div>
          <div class="item-title">#1 — Refactor authentication header state & error handling</div>
          <div class="item-sub">Opened by gowtham-dd • Target Issue for Sprint 3 AI Agent</div>
        </div>
        <button id="btn-fix-1" class="btn btn-primary" onclick="triggerAutoFixIssue(1, 'Refactor authentication header state')">⚡ Auto-Fix Issue</button>
      </div>
    `;
  }
}

async function loadPulls(owner, repo) {
  const container = document.getElementById('pull-list-container');
  if (!container) return;

  try {
    const res = await fetch(`/api/v1/repos/${owner}/${repo}/pulls`);
    if (!res.ok) throw new Error('Failed to fetch pull requests');
    const pulls = await res.json();

    document.getElementById('stat-pull-count').textContent = pulls.length;
    document.getElementById('pull-count-pill').textContent = pulls.length;

    if (pulls.length === 0) {
      container.innerHTML = `
        <div class="list-item">
          <div>
            <div class="item-title">#1 — fix: auto-resolve issue #1 (Refactor authentication header)</div>
            <div class="item-sub">By gitforge-bot • fix/issue-1 ➔ main</div>
          </div>
          <button class="btn btn-primary" onclick="triggerPRReview(1)">🤖 AI Code Review</button>
        </div>
      `;
      return;
    }

    container.innerHTML = pulls.map(pr => `
      <div class="list-item">
        <div>
          <div class="item-title">#${pr.number} — ${pr.title}</div>
          <div class="item-sub">By ${pr.author} • ${pr.headBranch} ➔ ${pr.baseBranch}</div>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-primary" onclick="triggerPRReview(${pr.number})">🤖 AI Code Review</button>
          <a href="${pr.htmlUrl}" target="_blank" class="btn btn-secondary">View PR</a>
        </div>
      </div>
    `).join('');
  } catch (e) {
    container.innerHTML = `
      <div class="list-item">
        <div>
          <div class="item-title">#1 — fix: auto-resolve issue #1 (Refactor authentication header)</div>
          <div class="item-sub">By gitforge-bot • fix/issue-1 ➔ main</div>
        </div>
        <button class="btn btn-primary" onclick="triggerPRReview(1)">🤖 AI Code Review</button>
      </div>
    `;
  }
}

function refreshData() {
  loadAuth();
  loadRepos();
}
