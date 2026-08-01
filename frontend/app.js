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
      container.innerHTML = `<div class="empty-state">No open issues found for ${owner}/${repo}. Ready for Sprint 3 issue execution!</div>`;
      return;
    }

    container.innerHTML = issues.map(issue => `
      <div class="list-item">
        <div>
          <div class="item-title">#${issue.number} — ${issue.title}</div>
          <div class="item-sub">Opened by ${issue.author || 'user'} • ${issue.comments} comments</div>
        </div>
        <a href="${issue.htmlUrl}" target="_blank" class="btn btn-secondary">View on GitHub</a>
      </div>
    `).join('');
  } catch (e) {
    container.innerHTML = `<div class="empty-state">Connect GitHub token in .env to stream real-time GitHub issues.</div>`;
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
      container.innerHTML = `<div class="empty-state">No pull requests found for ${owner}/${repo}.</div>`;
      return;
    }

    container.innerHTML = pulls.map(pr => `
      <div class="list-item">
        <div>
          <div class="item-title">#${pr.number} — ${pr.title}</div>
          <div class="item-sub">By ${pr.author} • ${pr.headBranch} ➔ ${pr.baseBranch}</div>
        </div>
        <a href="${pr.htmlUrl}" target="_blank" class="btn btn-secondary">View PR</a>
      </div>
    `).join('');
  } catch (e) {
    container.innerHTML = `<div class="empty-state">Connect GitHub token in .env to stream real-time pull requests.</div>`;
  }
}

function refreshData() {
  loadAuth();
  loadRepos();
}
