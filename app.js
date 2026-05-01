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

// Initial render
render(phrases);
