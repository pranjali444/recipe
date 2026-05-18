// ── DATA ──
const INGREDIENTS = [
  { id: 'rice', label: 'Rice', emoji: '🍚' },
  { id: 'atta', label: 'Atta', emoji: '🌾' },
  { id: 'dal', label: 'Dal', emoji: '🫘' },
  { id: 'paneer', label: 'Paneer', emoji: '🧀' },
  { id: 'egg', label: 'Egg', emoji: '🥚' },
  { id: 'milk', label: 'Milk', emoji: '🥛' },
  { id: 'onion', label: 'Onion', emoji: '🧅' },
  { id: 'tomato', label: 'Tomato', emoji: '🍅' },
  { id: 'potato', label: 'Potato', emoji: '🥔' },
  { id: 'green-chili', label: 'Green Chili', emoji: '🌶️' },
  { id: 'butter', label: 'Butter', emoji: '🧈' },
  { id: 'bread', label: 'Bread', emoji: '🍞' },
  { id: 'curd', label: 'Curd', emoji: '🥣' },
  { id: 'spices', label: 'Spices', emoji: '🫙' },
  { id: 'oil', label: 'Oil', emoji: '🫗' },
  { id: 'poha', label: 'Poha', emoji: '🌿' },
  { id: 'semolina', label: 'Semolina', emoji: '🌾' },
  { id: 'maggi', label: 'Maggi', emoji: '🍜' },
];

const RECIPES = [
  {
    id: 1,
    name: 'Dal Rice',
    emoji: '🍛',
    veg: true,
    time: 30,
    noCook: false,
    required: ['dal', 'rice'],
    optional: ['onion', 'tomato', 'spices', 'oil'],
    description: 'Comforting staple',
    steps: [
      'Rinse 1 cup dal (toor or moong) and 1 cup rice separately under water.',
      'Pressure cook dal with turmeric, salt and 3 cups water for 3–4 whistles until soft.',
      'Cook rice separately with 2 cups water until fluffy.',
      'In a small pan, heat oil and add cumin seeds, sliced onion, tomato, and spices. Sauté for 3 minutes.',
      'Pour the tempering over the cooked dal and stir well.',
      'Serve hot dal over rice. Optionally add a knob of butter on top.'
    ]
  },
  {
    id: 2,
    name: 'Paneer Curry',
    emoji: '🧀',
    veg: true,
    time: 25,
    noCook: false,
    required: ['paneer', 'tomato', 'onion'],
    optional: ['spices', 'oil', 'curd', 'butter'],
    description: 'Rich & creamy',
    steps: [
      'Cut 200g paneer into cubes. Heat oil in a pan and lightly fry paneer until golden. Remove and keep aside.',
      'In the same pan, sauté finely chopped onion until golden brown.',
      'Add tomato purée and cook until oil separates.',
      'Add garam masala, cumin, coriander, and salt. Cook for 2 minutes.',
      'Add fried paneer and ¼ cup water. Simmer for 5 minutes.',
      'Finish with a spoon of butter or cream. Serve with roti or rice.'
    ]
  },
  {
    id: 3,
    name: 'Omelette',
    emoji: '🍳',
    veg: false,
    time: 10,
    noCook: false,
    required: ['egg'],
    optional: ['onion', 'tomato', 'green-chili', 'butter', 'spices'],
    description: 'Quick & protein-rich',
    steps: [
      'Crack 2 eggs into a bowl and whisk well with a pinch of salt and pepper.',
      'Finely chop onion, tomato and green chili. Add to the egg mixture.',
      'Heat butter or oil in a non-stick pan over medium heat.',
      'Pour the egg mixture and spread evenly.',
      'Cook for 2 minutes until edges firm up, then fold in half.',
      'Slide onto a plate and serve hot with bread or as-is.'
    ]
  },
  {
    id: 4,
    name: 'Sandwich',
    emoji: '🥪',
    veg: true,
    time: 10,
    noCook: true,
    required: ['bread'],
    optional: ['butter', 'potato', 'tomato', 'onion', 'spices', 'curd'],
    description: 'Ready in minutes',
    steps: [
      'Toast bread slices lightly or use as-is.',
      'Spread butter on both slices generously.',
      'Layer sliced tomato, thinly cut boiled potato, and onion rings.',
      'Sprinkle chaat masala and a pinch of salt.',
      'Press both slices together firmly.',
      'Cut diagonally and serve with curd or sauce.'
    ]
  },
  {
    id: 5,
    name: 'Poha',
    emoji: '🌿',
    veg: true,
    time: 15,
    noCook: false,
    required: ['poha'],
    optional: ['onion', 'potato', 'green-chili', 'oil', 'spices'],
    description: 'Light breakfast',
    steps: [
      'Rinse 1 cup thick poha in water for 30 seconds. Drain and set aside.',
      'Heat oil in a pan, add mustard seeds and let them splutter.',
      'Add curry leaves, slit green chili, and chopped onion. Sauté until soft.',
      'Add cubed boiled potato and cook for 2 minutes.',
      'Add the drained poha, salt, sugar (optional), and turmeric. Mix gently.',
      'Cook on low heat for 3 minutes. Garnish with fresh coriander and lemon juice.'
    ]
  },
  {
    id: 6,
    name: 'Upma',
    emoji: '🥣',
    veg: true,
    time: 20,
    noCook: false,
    required: ['semolina'],
    optional: ['onion', 'green-chili', 'oil', 'spices', 'butter'],
    description: 'South Indian classic',
    steps: [
      'Dry roast 1 cup semolina (rava) in a pan until lightly golden. Keep aside.',
      'Heat oil in the pan, add mustard seeds, urad dal, curry leaves.',
      'Add finely chopped onion and green chili. Sauté until translucent.',
      'Pour in 2.5 cups water and bring to a boil. Season with salt.',
      'Slowly add roasted semolina, stirring constantly to avoid lumps.',
      'Mix well, cover, and cook on low heat for 3–4 minutes. Serve hot with coconut chutney.'
    ]
  },
  {
    id: 7,
    name: 'Maggi',
    emoji: '🍜',
    veg: true,
    time: 10,
    noCook: false,
    required: ['maggi'],
    optional: ['onion', 'tomato', 'egg', 'green-chili', 'butter'],
    description: 'The classic comfort',
    steps: [
      'Boil 1.5 cups of water in a saucepan.',
      'Add Maggi noodles and the tastemaker sachet.',
      'Optionally, sauté onion and tomato in butter separately and add in.',
      'Cook for 2 minutes, stirring occasionally.',
      'If adding egg, crack and stir into the boiling noodles.',
      'Once water is mostly absorbed, serve hot directly from the pan.'
    ]
  },
  {
    id: 8,
    name: 'Curd Rice',
    emoji: '🍚',
    veg: true,
    time: 10,
    noCook: true,
    required: ['rice', 'curd'],
    optional: ['milk', 'spices', 'oil', 'green-chili'],
    description: 'Cooling & simple',
    steps: [
      'Cook 1 cup rice until soft and slightly sticky. Let it cool a bit.',
      'Mash the rice gently and mix in 1 cup fresh curd and a splash of milk.',
      'Season with salt and mix well until creamy.',
      'For tempering: heat a little oil, add mustard seeds, curry leaves, and green chili.',
      'Pour tempering over the curd rice and mix.',
      'Serve chilled or at room temperature with pickle.'
    ]
  },
  {
    id: 9,
    name: 'Aloo Fry',
    emoji: '🥔',
    veg: true,
    time: 20,
    noCook: false,
    required: ['potato'],
    optional: ['onion', 'spices', 'oil', 'green-chili'],
    description: 'Crispy side dish',
    steps: [
      'Peel and cut 3 potatoes into small cubes or wedges.',
      'Heat oil in a wide pan over medium-high heat.',
      'Add the potato pieces and spread them out. Do not stir for 3–4 minutes.',
      'Flip and cook the other side until golden and crisp.',
      'Add sliced onion, green chili, and all spices. Toss well.',
      'Cook for another 3–4 minutes until potatoes are cooked through. Serve hot.'
    ]
  },
  {
    id: 10,
    name: 'Fried Rice',
    emoji: '🍳',
    veg: false,
    time: 20,
    noCook: false,
    required: ['rice', 'egg'],
    optional: ['onion', 'tomato', 'spices', 'oil', 'green-chili'],
    description: 'Restaurant-style at home',
    steps: [
      'Cook 1 cup rice the previous day or at least 2 hours before (day-old rice works best).',
      'Crack 2 eggs into a hot oiled pan and scramble quickly. Remove and keep aside.',
      'In the same pan, add oil and sauté onion and green chili until golden.',
      'Add the cold rice and toss on high flame for 2–3 minutes.',
      'Add soy sauce (if available), salt, and pepper. Toss well.',
      'Mix in the scrambled egg. Serve hot with curd or pickle.'
    ]
  },
  {
    id: 11,
    name: 'Chapati',
    emoji: '🫓',
    veg: true,
    time: 20,
    noCook: false,
    required: ['atta'],
    optional: ['oil', 'butter'],
    description: 'Everyday Indian flatbread',
    steps: [
      'Take 2 cups of atta in a bowl. Add a pinch of salt.',
      'Gradually add warm water and knead into a smooth, soft dough. Rest for 10 minutes.',
      'Divide dough into equal balls. Roll each ball into a thin, round disc.',
      'Heat a tawa (griddle) over medium-high heat.',
      'Cook the chapati for 30 seconds per side until brown spots appear.',
      'Press edges with a cloth to puff it up. Apply butter and serve hot.'
    ]
  },
  {
    id: 12,
    name: 'Raita',
    emoji: '🥗',
    veg: true,
    time: 5,
    noCook: true,
    required: ['curd'],
    optional: ['onion', 'tomato', 'spices'],
    description: 'Cooling yogurt side',
    steps: [
      'Whisk 1 cup chilled curd until smooth.',
      'Finely chop onion, tomato, and cucumber (if available).',
      'Mix the vegetables into the curd.',
      'Add roasted cumin powder, salt, and a pinch of red chili powder.',
      'Stir well and taste to adjust seasoning.',
      'Chill in the fridge for 10 minutes and serve alongside any main course.'
    ]
  },
];

// ── STATE ──
let selected = new Set();
let dietFilter = 'all';
let activeRecipes = [];

// ── BUILD TAG UI ──
function buildTags() {
  const grid = document.getElementById('tags-grid');
  grid.innerHTML = '';
  INGREDIENTS.forEach(ing => {
    const btn = document.createElement('button');
    btn.className = 'tag';
    btn.dataset.id = ing.id;
    btn.innerHTML = `<span class="tag-emoji">${ing.emoji}</span><span>${ing.label}</span>`;
    btn.addEventListener('click', () => toggleTag(ing.id, btn));
    grid.appendChild(btn);
  });
}

function toggleTag(id, btn) {
  if (selected.has(id)) {
    selected.delete(id);
    btn.classList.remove('selected');
  } else {
    selected.add(id);
    btn.classList.add('selected');
  }
  updateCounter();
}

function updateCounter() {
  const el = document.getElementById('selected-count');
  const n = selected.size;
  if (n === 0) {
    el.classList.add('hidden');
  } else {
    el.classList.remove('hidden');
    document.getElementById('count-text').textContent = `${n} ingredient${n !== 1 ? 's' : ''} selected`;
  }
}

function clearAll() {
  selected.clear();
  document.querySelectorAll('.tag.selected').forEach(t => t.classList.remove('selected'));
  updateCounter();
}

// ── FILTERS ──
function setDiet(val, btn) {
  dietFilter = val;
  document.querySelectorAll('#diet-toggle button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function applyFilters() { if (activeRecipes.length > 0) renderRecipes(activeRecipes); }

// ── FIND RECIPES ──
function findRecipes() {
  const quick = document.getElementById('quick-filter').checked;
  const noCook = document.getElementById('nocook-filter').checked;

  let pool = RECIPES;

  // Diet filter
  if (dietFilter === 'veg') pool = pool.filter(r => r.veg);
  if (dietFilter === 'nonveg') pool = pool.filter(r => !r.veg);

  // Quick filter
  if (quick) pool = pool.filter(r => r.time <= 20);

  // No cook filter
  if (noCook) pool = pool.filter(r => r.noCook);

  // Score by matching
  const scored = pool.map(r => {
    const needed = r.required;
    const have = needed.filter(i => selected.has(i));
    const missing = needed.filter(i => !selected.has(i));
    return { ...r, have, missing, canMake: missing.length === 0 };
  });

  // Sort: canMake first, then by fewest missing
  scored.sort((a, b) => {
    if (a.canMake && !b.canMake) return -1;
    if (!a.canMake && b.canMake) return 1;
    return a.missing.length - b.missing.length;
  });

  activeRecipes = scored;
  renderRecipes(scored);
}

function renderRecipes(list) {
  const section = document.getElementById('results-section');
  const grid = document.getElementById('recipes-grid');
  const hint = document.getElementById('intro-hint');
  const countEl = document.getElementById('results-count');

  section.style.display = 'block';
  hint.style.display = 'none';
  grid.innerHTML = '';

  countEl.textContent = `${list.length} recipe${list.length !== 1 ? 's' : ''} found`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🤔</div>
        <div class="empty-title">No recipes found</div>
        <div class="empty-sub">Try adjusting your filters or adding more ingredients to your selection.</div>
      </div>`;
    return;
  }

  list.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.style.animationDelay = `${i * 60}ms`;

    const missingHtml = r.missing.length > 0
      ? `<div class="missing-list">
          <div class="missing-label">Missing</div>
          <div class="missing-tags">${r.missing.map(m => `<span class="missing-tag">${m}</span>`).join('')}</div>
        </div>`
      : '';

    card.innerHTML = `
      <div class="card-top">
        <span class="card-emoji">${r.emoji}</span>
        <span class="status-badge ${r.canMake ? 'can-make' : 'missing'}">${r.canMake ? '✓ Can Make' : `${r.missing.length} missing`}</span>
      </div>
      <div class="card-name">${r.name}</div>
      <div class="card-meta">
        <span>⏱ ${r.time} min</span>
        <span>${r.veg ? '🌿 Veg' : '🍗 Non-Veg'}</span>
        ${r.noCook ? '<span>🥗 No Cook</span>' : ''}
      </div>
      ${missingHtml}
      <div class="card-cta">View Recipe →</div>
    `;
    card.addEventListener('click', () => openModal(r));
    grid.appendChild(card);
  });
}

// ── MODAL ──
function openModal(recipe) {
  document.getElementById('modal-emoji').textContent = recipe.emoji;
  document.getElementById('modal-name').textContent = recipe.name;
  document.getElementById('modal-meta').innerHTML = `
    <span>⏱ ${recipe.time} min</span>
    <span>${recipe.veg ? '🌿 Vegetarian' : '🍗 Non-Vegetarian'}</span>
    ${recipe.noCook ? '<span>🥗 No Cooking Required</span>' : ''}
  `;

  const allIng = [...new Set([...recipe.required, ...recipe.optional])];
  document.getElementById('modal-ingredients').innerHTML = allIng.map(ing => {
    const cls = recipe.required.includes(ing)
      ? (selected.has(ing) ? 'have' : 'need')
      : '';
    const label = INGREDIENTS.find(i => i.id === ing);
    const name = label ? `${label.emoji} ${label.label}` : ing;
    return `<span class="ing-tag ${cls}">${name}</span>`;
  }).join('');

  document.getElementById('modal-steps').innerHTML = recipe.steps.map((s, i) => `
    <li class="step-item">
      <div class="step-num">${i + 1}</div>
      <div class="step-text">${s}</div>
    </li>
  `).join('');

  document.getElementById('modal').scrollTop = 0;
  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModalDirect();
}

function closeModalDirect() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModalDirect(); });

// ── INIT ──
buildTags();