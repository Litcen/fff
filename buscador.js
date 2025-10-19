// --- Lista de productos y secciones dentro de productos.html ---
const products = [
  { name: 'Paletas', anchor: '#paletas' },
  { name: 'Cremas', anchor: '#Cremas' },
  { name: 'Brochas', anchor: '#Brochas' },
  { name: 'Delineadores', anchor: '#Delineadores' },
  { name: 'Labiales', anchor: '#Labiales' },
  { name: 'Perfumes', anchor: '#Perfumes' },
  { name: 'Hidratantes de Labios', anchor: '#Hidratantes de Labios' }
];

// --- Referencias al DOM ---
const searchInput = document.getElementById('searchInput');
const suggestionsContainer = document.getElementById('suggestions');

// --- Normalizar texto (elimina acentos y pasa a minúsculas) ---
function normalizeText(text) {
  return text
    .normalize("NFD") // separa letras y tildes
    .replace(/[\u0300-\u036f]/g, "") // elimina tildes
    .toLowerCase();
}

// --- Escuchar mientras el usuario escribe ---
searchInput.addEventListener('input', showSuggestions);

// --- Mostrar sugerencias debajo del buscador ---
function showSuggestions() {
  const searchTerm = normalizeText(searchInput.value.trim());
  suggestionsContainer.innerHTML = '';

  if (searchTerm.length === 0) return;

  const filtered = products.filter(p => normalizeText(p.name).includes(searchTerm));

  if (filtered.length > 0) {
    filtered.forEach(p => {
      const item = document.createElement('div');
      item.textContent = p.name;
      item.classList.add('suggestion-item');
      item.addEventListener('click', () => goToProduct(p.anchor));
      suggestionsContainer.appendChild(item);
    });
  } else {
    const noResults = document.createElement('div');
    noResults.textContent = 'No se encontraron productos.';
    noResults.classList.add('no-results');
    suggestionsContainer.appendChild(noResults);
  }
}

// --- Redirigir a productos.html con el ancla correspondiente ---
function goToProduct(anchor) {
  window.location.href = `productos.html${anchor}`;
}

// --- Permitir buscar con Enter ---
searchInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    const value = normalizeText(searchInput.value.trim());
    if (value) {
      const match = products.find(p => normalizeText(p.name).includes(value));
      if (match) {
        goToProduct(match.anchor);
      } else {
        // Si no hay coincidencia, ir a productos.html normal
        window.location.href = 'productos.html';
      }
    }
  }
});
