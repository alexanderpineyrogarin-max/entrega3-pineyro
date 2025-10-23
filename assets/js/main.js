// Filtros simples para destinos sin frameworks
document.addEventListener('click', (e) => {
  const pill = e.target.closest('.vm-pill');
  if (!pill) return;
  const filter = pill.getAttribute('data-filter');
  const items = document.querySelectorAll('#grid-destinos .vm-card');
  items.forEach(card => {
    const cat = card.getAttribute('data-cat');
    card.style.display = (filter === 'all' || filter === cat) ? '' : 'none';
  });
});
