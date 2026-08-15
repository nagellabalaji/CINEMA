// Service layer for DummyJSON Recipes API with fallbacks

const BASE_URL = 'https://dummyjson.com/recipes';

export const FALLBACK_RECIPES = [
  {
    id: 1,
    name: 'Classic Margherita Pizza',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Fresh mozzarella', 'Fresh basil', 'Olive oil'],
    instructions: ['Preheat oven to 475°F', 'Roll out dough', 'Spread tomato sauce', 'Top with mozzarella and basil', 'Bake for 12-15 minutes'],
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Easy',
    cuisine: 'Italian',
    caloriesPerServing: 300,
    tags: ['Pizza', 'Italian'],
    image: 'https://cdn.dummyjson.com/recipe-images/1.webp',
    rating: 4.6,
    reviewCount: 98,
    mealType: ['Dinner']
  },
  {
    id: 2,
    name: 'Vegetarian Stir-Fry',
    ingredients: ['Tofu', 'Broccoli', 'Carrots', 'Bell peppers', 'Soy sauce', 'Garlic', 'Ginger'],
    instructions: ['Saute tofu until golden', 'Stir-fry vegetables', 'Add sauce and simmer'],
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 3,
    difficulty: 'Easy',
    cuisine: 'Asian',
    caloriesPerServing: 250,
    tags: ['Vegetarian', 'Asian'],
    image: 'https://cdn.dummyjson.com/recipe-images/2.webp',
    rating: 4.7,
    reviewCount: 112,
    mealType: ['Lunch', 'Dinner']
  },
  {
    id: 3,
    name: 'Chocolate Chip Cookies',
    ingredients: ['Flour', 'Butter', 'Sugar', 'Chocolate chips', 'Eggs', 'Vanilla'],
    instructions: ['Mix dry and wet ingredients', 'Fold in chocolate chips', 'Bake at 375°F for 10 minutes'],
    prepTimeMinutes: 15,
    cookTimeMinutes: 10,
    servings: 24,
    difficulty: 'Easy',
    cuisine: 'American',
    caloriesPerServing: 180,
    tags: ['Dessert', 'Baking'],
    image: 'https://cdn.dummyjson.com/recipe-images/3.webp',
    rating: 4.9,
    reviewCount: 310,
    mealType: ['Snack', 'Dessert']
  },
  {
    id: 4,
    name: 'Chicken Alfredo Pasta',
    ingredients: ['Fettuccine pasta', 'Chicken breast', 'Heavy cream', 'Parmesan cheese', 'Garlic'],
    instructions: ['Boil pasta', 'Cook chicken', 'Make Alfredo cream sauce', 'Combine and serve hot'],
    prepTimeMinutes: 20,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Medium',
    cuisine: 'Italian',
    caloriesPerServing: 520,
    tags: ['Italian', 'Pasta'],
    image: 'https://cdn.dummyjson.com/recipe-images/4.webp',
    rating: 4.8,
    reviewCount: 205,
    mealType: ['Dinner']
  }
];

export async function fetchAllRecipes(limit = 30) {
  try {
    const res = await fetch(`${BASE_URL}?limit=${limit}`);
    if (!res.ok) throw new Error('Failed to fetch recipes');
    const data = await res.json();
    return (data.recipes && data.recipes.length > 0) ? data.recipes : FALLBACK_RECIPES;
  } catch (error) {
    console.warn('Using fallback recipes:', error);
    return FALLBACK_RECIPES;
  }
}

export async function fetchRecipeById(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error(`Failed to fetch recipe #${id}`);
    return await res.json();
  } catch (error) {
    console.warn('Fallback recipe by id:', error);
    return FALLBACK_RECIPES.find(r => r.id === Number(id)) || FALLBACK_RECIPES[0];
  }
}

export async function searchRecipesApi(query) {
  try {
    const res = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Failed to search recipes');
    const data = await res.json();
    return (data.recipes && data.recipes.length > 0) ? data.recipes : FALLBACK_RECIPES.filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
  } catch (error) {
    console.warn('Fallback search recipes:', error);
    return FALLBACK_RECIPES.filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
  }
}

export async function fetchRecipesByTag(tag) {
  try {
    const res = await fetch(`${BASE_URL}/tag/${encodeURIComponent(tag)}`);
    if (!res.ok) throw new Error(`Failed to fetch recipes for tag ${tag}`);
    const data = await res.json();
    return (data.recipes && data.recipes.length > 0) ? data.recipes : FALLBACK_RECIPES;
  } catch (error) {
    console.warn('Fallback tag recipes:', error);
    return FALLBACK_RECIPES;
  }
}

export async function fetchRecipesByMealType(mealType) {
  try {
    const res = await fetch(`${BASE_URL}/meal-type/${encodeURIComponent(mealType)}`);
    if (!res.ok) throw new Error(`Failed to fetch recipes for meal type ${mealType}`);
    const data = await res.json();
    return (data.recipes && data.recipes.length > 0) ? data.recipes : FALLBACK_RECIPES;
  } catch (error) {
    console.warn('Fallback meal type recipes:', error);
    return FALLBACK_RECIPES;
  }
}
