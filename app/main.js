import { deals } from './data.js';

const categories = [...new Set(deals.map(d => d.category))];
const stores = [...new Set(deals.map(d => d.store))];

const categorySelect = document.getElementById('category');
const storeSelect = document.getElementById('store');
const queryInput = document.getElementById('q');
const discountSelect = document.getElementById('discount');
const list = document.getElementById('list');
const status = document.getElementById('status');

categorySelect.innerHTML = '<option value="">All Categories</option>' + categories.map(c => `<option value="${c}">${c}</option>`).join('');
storeSelect.innerHTML = '<option value="">All Stores</option>' + stores.map(s => `<option value="${s}">${s}</option>`).join('');

function renderDeals() {
  const query = queryInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value;
  const selectedStore = storeSelect.value;
  const selectedDiscount = discountSelect.value;

  const filteredDeals = deals.filter(deal => {
    const matchesQuery = 
      deal.title.toLowerCase().includes(query) || 
      deal.store.toLowerCase().includes(query) || 
      deal.category.toLowerCase().includes(query);
    const matchesCategory = selectedCategory ? deal.category === selectedCategory : true;
    const matchesStore = selectedStore ? deal.store === selectedStore : true;
    const minOff = parseInt(selectedDiscount, 10);
    const matchesDiscount = !selectedDiscount || selectedDiscount === "any" || Number.isNaN(minOff) || ((deal.was - deal.price) / deal.was * 100) >= minOff;
    return matchesQuery && matchesCategory && matchesStore && matchesDiscount;
  });

  list.innerHTML = '';
  filteredDeals.forEach(deal => {
    const card = document.createElement('div');
    card.className = 'deal-card';

    const title = document.createElement('h2');
    title.textContent = deal.title;
    card.appendChild(title);

    const store = document.createElement('p');
    store.textContent = `Store: ${deal.store}`;
    card.appendChild(store);

    const category = document.createElement('p');
    category.textContent = `Category: ${deal.category}`;
    card.appendChild(category);

    const sale = document.createElement('p');
    sale.textContent = `Sale Price: $${deal.price}`;
    card.appendChild(sale);

    const usual = document.createElement('p');
    usual.textContent = `Usual Price: $${deal.was}`;
    card.appendChild(usual);

    const discount = document.createElement('p');
    discount.textContent = `Discount: ${Math.round((1 - deal.price / deal.was) * 100)}%`;
    discount.className = 'discount-badge';
    card.appendChild(discount);

    const signal = document.createElement('p');
    signal.textContent = `Signal: ${deal.signal}`;
    signal.className = 'signal-badge';
    card.appendChild(signal);

    card.addEventListener('click', () => {
      window.location.hash = `#/deal/${deal.id}`;
    });

    list.appendChild(card);
  });

  status.textContent = `Total Deals: ${filteredDeals.length}`;
  window.__shotReady = true;
}

function updateFilters() {
  renderDeals();
}
queryInput.addEventListener('input', updateFilters);
categorySelect.addEventListener('change', updateFilters);
storeSelect.addEventListener('change', updateFilters);
discountSelect.addEventListener('change', updateFilters);

window.addEventListener('hashchange', () => {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === '' || hash === '/') {
    renderDeals();
  } else if (hash.startsWith('/deal/')) {
    const dealId = hash.split('/').pop();
    const deal = deals.find(d => d.id === dealId);
    if (deal) {
      list.innerHTML = '';
      const card = document.createElement('div');
      card.className = 'deal-card';

      const title = document.createElement('h2');
      title.textContent = deal.title;
      card.appendChild(title);

      const store = document.createElement('p');
      store.textContent = `Store: ${deal.store}`;
      card.appendChild(store);

      const category = document.createElement('p');
      category.textContent = `Category: ${deal.category}`;
      card.appendChild(category);

      const sale = document.createElement('p');
      sale.textContent = `Sale Price: $${deal.price}`;
      card.appendChild(sale);

      const usual = document.createElement('p');
      usual.textContent = `Usual Price: $${deal.was}`;
      card.appendChild(usual);

      const discount = document.createElement('p');
      discount.textContent = `Discount: ${Math.round((1 - deal.price / deal.was) * 100)}%`;
      discount.className = 'discount-badge';
      card.appendChild(discount);

      const signal = document.createElement('p');
      signal.textContent = `Signal: ${deal.signal}`;
      signal.className = 'signal-badge';
      card.appendChild(signal);

      const link = document.createElement('a');
      link.href = deal.url;
      link.textContent = "See at store";
      card.appendChild(link);
      const checked = document.createElement('p');
      checked.textContent = "Checked: " + deal.checked;
      card.appendChild(checked);
      const source = document.createElement('p');
      source.textContent = "Source: " + deal.source;
      card.appendChild(source);

      const back = document.createElement('button');
      back.textContent = 'Back';
      back.addEventListener('click', () => {
        window.location.hash = '/';
      });
      card.appendChild(back);

      list.appendChild(card);
      status.textContent = `Deal: ${deal.title}`;
      window.__shotReady = true;
    }
  }
});

window.dispatchEvent(new Event("hashchange"));
