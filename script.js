// --- DOM Elements ---
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const recipeGrid = document.getElementById('recipe-grid');
const messageArea = document.getElementById('message-area');
const modal = document.getElementById('recipe-modal');
const modalCloseBtn = modal.querySelector('.close-btn');

// --- MOCK RECIPE DATABASE (with CORRECT images) ---
const recipes = [
    {
        id: 1,
        title: 'Classic Chicken Parmesan',
        // --- THIS IS THE FIX ---
        image: 'https://images.pexels.com/photos/12334057/pexels-photo-12334057.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        ingredients: ['2 boneless chicken breasts', '1 cup breadcrumbs', '1/2 cup Parmesan cheese', '1 egg', '1 cup marinara sauce', '1 cup mozzarella cheese'],
        instructions: 'Preheat oven to 400°F (200°C). Pound chicken breasts to an even thickness. Mix breadcrumbs and Parmesan. Dip chicken in beaten egg, then in breadcrumb mixture. Bake for 20 minutes. Top with marinara and mozzarella, then bake for another 10 minutes until cheese is bubbly.',
        tags: ['chicken', 'italian', 'pasta', 'dinner']
    },
    {
        id: 2,
        title: 'Avocado and Tomato Salad',
        // --- CORRECTED IMAGE ---
        image: 'https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        ingredients: ['2 large avocados, diced', '1 pint cherry tomatoes, halved', '1/4 red onion, thinly sliced', '2 tbsp olive oil', '1 tbsp lime juice', 'Salt and pepper to taste'],
        instructions: 'In a medium bowl, gently combine the diced avocados, cherry tomatoes, and red onion. In a small bowl, whisk together olive oil, lime juice, salt, and pepper. Drizzle the dressing over the salad and toss gently to combine. Serve immediately.',
        tags: ['salad', 'vegetarian', 'healthy', 'lunch', 'avocado']
    },
    {
        id: 3,
        title: 'Fudgy Chocolate Brownies',
        // --- CORRECTED IMAGE ---
        image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        ingredients: ['1 cup unsalted butter, melted', '2 cups granulated sugar', '4 large eggs', '1 cup all-purpose flour', '3/4 cup unsweetened cocoa powder', '1 tsp vanilla extract'],
        instructions: 'Preheat oven to 350°F (175°C). Grease a 9x13 inch pan. In a large bowl, mix melted butter and sugar. Add eggs one at a time, then stir in vanilla. Add flour and cocoa powder and mix until just combined. Pour batter into prepared pan. Bake for 25-30 minutes.',
        tags: ['dessert', 'chocolate', 'baking', 'brownie']
    },
    { // --- NEW RECIPE ---
        id: 4,
        title: 'Spaghetti Bolognese',
        image: 'https://images.pexels.com/photos/1487511/pexels-photo-1487511.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        ingredients: ['1 lb ground beef', '1 onion, chopped', '2 cloves garlic, minced', '1 can (28 oz) crushed tomatoes', '1 can (6 oz) tomato paste', '1/2 cup red wine', '1 lb spaghetti'],
        instructions: 'Cook beef, onion, and garlic in a large pot until browned. Drain fat. Stir in crushed tomatoes, tomato paste, and red wine. Simmer for at least 1 hour. Cook spaghetti according to package directions. Serve sauce over spaghetti.',
        tags: ['pasta', 'italian', 'beef', 'dinner']
    },
    { // --- NEW RECIPE ---
        id: 5,
        title: 'Lemon Herb Salmon',
        image: 'https://images.pexels.com/photos/3763613/pexels-photo-3763613.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        ingredients: ['4 salmon fillets', '2 tbsp olive oil', '1 lemon, sliced', '2 sprigs fresh rosemary', '2 sprigs fresh thyme', 'Salt and pepper'],
        instructions: 'Preheat oven to 400°F (200°C). Place salmon on a baking sheet. Drizzle with olive oil and season with salt and pepper. Top each fillet with lemon slices, rosemary, and thyme. Bake for 12-15 minutes, or until cooked through.',
        tags: ['salmon', 'seafood', 'healthy', 'dinner', 'fish']
    }
];

// --- Functions ---

function displayRecipes(recipesToDisplay) {
    recipeGrid.innerHTML = '';
    if (recipesToDisplay.length === 0) {
        messageArea.textContent = 'No recipes found. Try another search!';
        return;
    }
    messageArea.textContent = '';

    recipesToDisplay.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.dataset.id = recipe.id;
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <h3>${recipe.title}</h3>
        `;
        recipeGrid.appendChild(card);
    });
}

function searchRecipes(query) {
    const lowerCaseQuery = query.toLowerCase();
    return recipes.filter(recipe => {
        const inTitle = recipe.title.toLowerCase().includes(lowerCaseQuery);
        const inTags = recipe.tags.some(tag => tag.includes(lowerCaseQuery));
        return inTitle || inTags;
    });
}

function openModal(recipe) {
    modal.querySelector('#modal-title').textContent = recipe.title;
    modal.querySelector('#modal-image').src = recipe.image;
    
    const ingredientsList = modal.querySelector('#modal-ingredients');
    ingredientsList.innerHTML = '';
    recipe.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.textContent = ing;
        ingredientsList.appendChild(li);
    });

    modal.querySelector('#modal-instructions').textContent = recipe.instructions;
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
}

// --- Event Listeners ---

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
        messageArea.textContent = 'Searching...';
        setTimeout(() => {
            const results = searchRecipes(query);
            displayRecipes(results);
        }, 300);
    }
});

recipeGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.recipe-card');
    if (card) {
        const recipeId = parseInt(card.dataset.id);
        const recipe = recipes.find(r => r.id === recipeId);
        if (recipe) {
            openModal(recipe);
        }
    }
});

modalCloseBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});