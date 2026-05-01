const grid = document.getElementById('grid');
const searchInput = document.getElementById('search');
const filterButtons = document.querySelectorAll('.filter-btn');
const countEl = document.getElementById('count');

let activeCategory = 'All';

function render(list) {
  grid.innerHTML = '';
  countEl.textContent = `${list.length} phrase${list.length !== 1 ? 's' : ''}`;

  if (list.length === 0) {
    grid.innerHTML = '<p class="empty">No phrases found.</p>';
    return;
  }

  list.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <span class="category-tag">${item.category}</span>
      <h2 class="phrase">${item.phrase}</h2>
      <p class="translation">${item.translation}</p>
      <p class="usage">${item.usage}</p>
    `;
    grid.appendChild(card);
  });
}

function applyFilters() {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = phrases.filter(item => {
    const matchesSearch =
      item.phrase.toLowerCase().includes(query) ||
      item.translation.toLowerCase().includes(query) ||
      item.usage.toLowerCase().includes(query);
    const matchesCategory =
      activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });
  render(filtered);
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    applyFilters();
  });
});

searchInput.addEventListener('input', applyFilters);

document.getElementById('download-pdf').addEventListener('click', () => {
  window.print();
});

// Phrase of the Day — deterministic by calendar date, same for all visitors
function renderPotd() {
  const now = new Date();
  const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  const p = phrases[dayOfYear % phrases.length];

  document.querySelector('.potd-phrase').textContent = p.phrase;
  document.querySelector('.potd-translation').textContent = p.translation;
  document.querySelector('.potd-usage').textContent = p.usage;
  document.querySelector('.potd-category').textContent = p.category;
  document.querySelector('.potd-date').textContent = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// Initial render
render(phrases);
renderPotd();
