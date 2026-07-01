// =====================================================
// PULSE — app.js
// All data lives in localStorage under the key "pulse_ideas".
// Each idea object looks like:
//   { id, text, votes, createdAt }
// =====================================================

// --- Storage helpers ---

function loadIdeas() {
  try {
    return JSON.parse(localStorage.getItem('pulse_ideas')) || [];
  } catch {
    return [];
  }
}

function saveIdeas(ideas) {
  localStorage.setItem('pulse_ideas', JSON.stringify(ideas));
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// --- State ---

let ideas = loadIdeas();
let currentSort = 'top'; // 'top' | 'new'

// --- Seed data so the page isn't empty on first open ---

if (ideas.length === 0) {
  ideas = [
    { id: generateId(), text: 'Add a "Trending" section for ideas gaining votes quickly', votes: 12, createdAt: Date.now() - 86400000 * 2 },
    { id: generateId(), text: 'Let users add tags to their ideas so they can be filtered by topic', votes: 8, createdAt: Date.now() - 86400000 },
    { id: generateId(), text: 'Show how many people have viewed each idea, not just voted', votes: 3, createdAt: Date.now() - 3600000 },
  ];
  saveIdeas(ideas);
}

// --- Sort ---

function getSortedIdeas() {
  const copy = [...ideas];
  if (currentSort === 'top') {
    copy.sort((a, b) => b.votes - a.votes);
  } else {
    copy.sort((a, b) => b.createdAt - a.createdAt);
  }
  return copy;
}

// --- Time helper ---

function timeAgo(ts) {
  const seconds = Math.floor((Date.now() - ts) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

// --- Render ---

function render() {
  const list = document.getElementById('ideas-list');
  const empty = document.getElementById('empty-state');

  // TODO: respect the search filter — right now render() ignores the search input.
  // Read the value from #search-input here and filter getSortedIdeas() before rendering.
  const sorted = getSortedIdeas();

  if (sorted.length === 0) {
    list.innerHTML = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';

  list.innerHTML = sorted.map(idea => {
    const voted = hasVoted(idea.id);
    return `
      <li class="idea-card" data-id="${idea.id}">
        <button
          class="vote-btn ${voted ? 'voted' : ''}"
          onclick="toggleVote('${idea.id}')"
          title="${voted ? 'Remove vote' : 'Upvote this idea'}"
        >
          <span class="vote-arrow">▲</span>
          <span class="vote-count">${idea.votes}</span>
        </button>
        <div class="idea-body">
          <p class="idea-text">${escapeHtml(idea.text)}</p>
          <div class="idea-meta">
            <span>${timeAgo(idea.createdAt)}</span>
            <!-- TODO: show the idea's rank/position (e.g. "#1", "#2") in the meta line -->
          </div>
        </div>
        <button class="delete-btn" onclick="deleteIdea('${idea.id}')" title="Delete">✕</button>
      </li>
    `;
  }).join('');
}

// --- Vote tracking (stored in localStorage so votes survive page refresh) ---

function getVotedSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem('pulse_voted')) || []);
  } catch {
    return new Set();
  }
}

function saveVotedSet(set) {
  localStorage.setItem('pulse_voted', JSON.stringify([...set]));
}

function hasVoted(id) {
  return getVotedSet().has(id);
}

function toggleVote(id) {
  const voted = getVotedSet();
  const idea = ideas.find(i => i.id === id);
  if (!idea) return;

  if (voted.has(id)) {
    // Remove vote
    idea.votes = Math.max(0, idea.votes - 1);
    voted.delete(id);
  } else {
    // Add vote
    idea.votes += 1;
    voted.add(id);
  }

  saveVotedSet(voted);
  saveIdeas(ideas);
  render();

  // TODO: After voting, briefly animate the vote count (e.g. a quick scale-up pulse)
  // so the user gets clear visual feedback that their vote registered.
}

// --- Delete ---

function deleteIdea(id) {
  ideas = ideas.filter(i => i.id !== id);
  saveIdeas(ideas);
  render();
}

// --- Submit new idea ---

document.getElementById('idea-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const input = document.getElementById('idea-input');
  const text = input.value.trim();

  if (!text) return;

  // TODO: If the user tries to submit an empty or whitespace-only input,
  // show a gentle inline error message instead of silently doing nothing.

  const newIdea = {
    id: generateId(),
    text,
    votes: 0,
    createdAt: Date.now(),
  };

  ideas.unshift(newIdea);
  saveIdeas(ideas);
  input.value = '';
  render();

  // TODO: Show a success toast ("Idea posted!") that fades out after 2 seconds.
});

// --- Sort buttons ---

document.querySelectorAll('.sort-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentSort = this.dataset.sort;
    render();
  });
});

// --- Search (placeholder — wiring is a student TODO) ---
// The #search-input exists in the HTML. Right now typing in it does nothing.
// TODO: add an 'input' event listener here that calls render() so the list
// filters in real time as the user types.

// --- Security helper ---

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// --- Init ---

render();
