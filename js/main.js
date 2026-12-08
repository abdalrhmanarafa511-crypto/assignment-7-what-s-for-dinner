var recipes = [
  {
    id: 1,
    title: "Classic Cheeseburger",
    description:
      "Juicy beef patties with melted cheddar, fresh veggies and burger sauce",
    difficulty: "Easy",
    cuisine: "American",
    image: "./img/img10.jpg",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 4,
    ingredients: {
      one: "500g ground beef (80/20)",
      two: "4 burger buns",
      three: "4 slices cheddar cheese",
      four: "Lettuce leaves",
      five: "5 tomato slices",
      six: "Red onion, sliced",
      seven: "Pickles",
      eight: "Burger sauce or condiments",
    },

    instructions: {
      one: "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      two: "Season patties generously with salt and pepper on both sides.",
      three:
        "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side.",
      four: "Add cheese slices in the last minute of cooking and cover to melt.",
      five: "Toast burger buns lightly on the grill or in a pan.",
      six: "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
    },
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbs: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg",
    },

    tips: {
      one: "Don't press down on burgers while cooking - keeps them juicy",
      two: "Make indent in center to prevent burger from puffing up",
      three: "Let patties rest for 2-3 minutes before serving",
      four: "Toast buns for better texture and flavor",
    },
  },
  {
    id: 2,
    title: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    difficulty: "Easy",
    cuisine: "Italian",
    image: "./img/img1.jpg",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
    ingredients: {
      one: "400g spaghetti",
      two: "150g pancetta or guanciale, diced",
      three: "3 large eggs + 1 yolk",
      four: "60g Pecorino Romano, grated",
      five: "40g Parmesan, grated",
      six: "Freshly ground black pepper",
      seven: "Salt for pasta water",
      eight: "Olive oil",
    },

    instructions: {
      one: "Boil spaghetti in well-salted water until al dente. Reserve 1 cup of pasta water.",
      two: "Cook pancetta in a skillet over medium heat until crispy.",
      three: "Whisk eggs, yolk, cheeses and plenty of black pepper in a bowl.",
      four: "Drain pasta and toss it with the pancetta off the heat.",
      five: "Quickly stir in the egg mixture, adding pasta water until creamy.",
      six: "Serve immediately with extra cheese and pepper.",
    },
    nutrition: {
      calories: "720 kcal",
      protein: "30g",
      carbs: "78g",
      fat: "32g",
      fiber: "3g",
      sodium: "850mg",
    },

    tips: {
      one: "Take the pan off the heat before adding eggs to avoid scrambling",
      two: "Pasta water is the secret to a silky sauce",
      three: "Use freshly grated cheese, not pre-grated",
      four: "Serve right away - carbonara doesn't wait",
    },
  },
  {
    id: 3,
    title: "Chicken Tikka Masala",
    description:
      "Grilled marinated chicken in a rich, creamy tomato-spice sauce",
    difficulty: "Medium",
    cuisine: "Indian",
    image: "./img/img2.jpg",
    prepTime: "20 min",
    cookTime: "35 min",
    servings: 4,
    ingredients: {
      one: "600g chicken breast, cubed",
      two: "1 cup plain yogurt",
      three: "2 tbsp tikka masala spice blend",
      four: "1 large onion, diced",
      five: "4 garlic cloves, minced",
      six: "1 tbsp fresh ginger, grated",
      seven: "400g crushed tomatoes",
      eight: "1/2 cup heavy cream, fresh cilantro to garnish",
    },

    instructions: {
      one: "Marinate chicken in yogurt and half the spices for at least 30 minutes.",
      two: "Grill or pan-sear the chicken until charred and cooked through.",
      three: "Sauté onion, garlic and ginger until golden.",
      four: "Add remaining spices and crushed tomatoes; simmer for 15 minutes.",
      five: "Stir in cream and the cooked chicken, simmer 5 more minutes.",
      six: "Garnish with cilantro and serve with rice or naan.",
    },
    nutrition: {
      calories: "480 kcal",
      protein: "42g",
      carbs: "18g",
      fat: "26g",
      fiber: "4g",
      sodium: "780mg",
    },

    tips: {
      one: "Marinate overnight for deeper flavor",
      two: "Char the chicken well for the authentic smoky taste",
      three: "Add a pinch of sugar if the sauce is too acidic",
      four: "Finish with a little butter for richness",
    },
  },
  {
    id: 4,
    title: "Beef Tacos",
    description: "Seasoned ground beef in warm tortillas with fresh toppings",
    difficulty: "Easy",
    cuisine: "Mexican",
    image: "./img/img3.jpg",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
    ingredients: {
      one: "400g ground beef",
      two: "2 tbsp taco seasoning",
      three: "8 small corn or flour tortillas",
      four: "1 cup shredded lettuce",
      five: "1 tomato, diced",
      six: "1/2 cup shredded cheese",
      seven: "Sour cream",
      eight: "Lime wedges",
    },

    instructions: {
      one: "Brown the ground beef in a skillet over medium-high heat.",
      two: "Add taco seasoning and a splash of water; simmer for 5 minutes.",
      three: "Warm the tortillas in a dry pan for 30 seconds per side.",
      four: "Fill tortillas with beef.",
      five: "Top with lettuce, tomato, cheese and sour cream.",
      six: "Serve with lime wedges.",
    },
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "40g",
      fat: "27g",
      fiber: "5g",
      sodium: "810mg",
    },

    tips: {
      one: "Drain excess fat from the beef before seasoning",
      two: "Warm tortillas to keep them from cracking",
      three: "A squeeze of lime brightens every bite",
      four: "Add pickled onions for extra tang",
    },
  },
  {
    id: 5,
    title: "Salmon Teriyaki Bowl",
    description: "Glazed salmon over steamed rice with crisp vegetables",
    difficulty: "Medium",
    cuisine: "Japanese",
    image: "./img/img4.jpg",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 2,
    ingredients: {
      one: "2 salmon fillets",
      two: "1/4 cup soy sauce",
      three: "2 tbsp honey",
      four: "2 tbsp mirin",
      five: "1 tsp grated ginger",
      six: "2 cups cooked rice",
      seven: "1 cup steamed broccoli",
      eight: "Sesame seeds",
    },

    instructions: {
      one: "Mix soy sauce, honey, mirin and ginger to make the teriyaki sauce.",
      two: "Pan-sear salmon skin-side down for 4 minutes.",
      three: "Flip, pour in the sauce and cook 3-4 minutes until glazed.",
      four: "Steam broccoli until tender-crisp.",
      five: "Divide rice into bowls and top with salmon and broccoli.",
      six: "Drizzle with remaining sauce and sprinkle with sesame seeds.",
    },
    nutrition: {
      calories: "560 kcal",
      protein: "36g",
      carbs: "58g",
      fat: "20g",
      fiber: "4g",
      sodium: "1100mg",
    },

    tips: {
      one: "Pat the salmon dry for a better sear",
      two: "Don't overcook - salmon should stay flaky and moist",
      three: "Reduce the sauce slightly for a thicker glaze",
      four: "Use low-sodium soy sauce to control saltiness",
    },
  },
  {
    id: 6,
    title: "Margherita Pizza",
    description: "Thin crust pizza with tomato, fresh mozzarella and basil",
    difficulty: "Medium",
    cuisine: "Italian",
    image: "./img/img5.webp",
    prepTime: "20 min",
    cookTime: "12 min",
    servings: 2,
    ingredients: {
      one: "1 pizza dough ball (250g)",
      two: "1/2 cup tomato sauce",
      three: "150g fresh mozzarella, sliced",
      four: "Fresh basil leaves",
      five: "2 tbsp olive oil",
      six: "Pinch of salt",
      seven: "Fresh oregano",
      eight: "Grated parmesan",
    },

    instructions: {
      one: "Preheat the oven to its highest temperature with a pizza stone or tray inside.",
      two: "Stretch the dough into a thin round on a floured surface.",
      three: "Spread tomato sauce, leaving a small border.",
      four: "Add mozzarella slices and drizzle with olive oil.",
      five: "Bake for 8-12 minutes until the crust is golden and cheese bubbles.",
      six: "Top with fresh basil before serving.",
    },
    nutrition: {
      calories: "610 kcal",
      protein: "26g",
      carbs: "72g",
      fat: "24g",
      fiber: "3g",
      sodium: "900mg",
    },

    tips: {
      one: "Preheating the stone is key for a crisp crust",
      two: "Pat mozzarella dry to avoid a soggy pizza",
      three: "Add basil after baking to keep it fresh",
      four: "Don't overload with toppings",
    },
  },
  {
    id: 7,
    title: "Chicken Caesar Salad",
    description:
      "Crisp romaine with grilled chicken, parmesan and crunchy croutons",
    difficulty: "Easy",
    cuisine: "American",
    image: "./img/img6.jpg",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 2,
    ingredients: {
      one: "2 chicken breasts",
      two: "1 large romaine lettuce, chopped",
      three: "1/2 cup Caesar dressing",
      four: "1/3 cup shaved parmesan",
      five: "1 cup croutons",
      six: "1 tbsp olive oil",
      seven: "Salt and pepper",
      eight: "Lemon wedges",
    },

    instructions: {
      one: "Season chicken with salt and pepper.",
      two: "Grill or pan-sear in olive oil for 5-6 minutes per side until cooked through.",
      three: "Let the chicken rest for 5 minutes, then slice.",
      four: "Toss romaine with Caesar dressing.",
      five: "Top with chicken, parmesan and croutons.",
      six: "Serve immediately.",
    },
    nutrition: {
      calories: "430 kcal",
      protein: "40g",
      carbs: "16g",
      fat: "24g",
      fiber: "3g",
      sodium: "960mg",
    },

    tips: {
      one: "Chill the lettuce for extra crunch",
      two: "Dress the salad right before serving",
      three: "Homemade croutons beat store-bought",
      four: "Add a squeeze of lemon to brighten the dressing",
    },
  },
  {
    id: 8,
    title: "Vegetable Stir-Fry",
    description: "Colorful veggies tossed in a savory garlic-soy sauce",
    difficulty: "Easy",
    cuisine: "Chinese",
    image: "./img/img7.png",
    prepTime: "15 min",
    cookTime: "8 min",
    servings: 3,
    ingredients: {
      one: "1 red bell pepper, sliced",
      two: "1 cup broccoli florets",
      three: "1 carrot, thinly sliced",
      four: "1 cup snap peas",
      five: "3 garlic cloves, minced",
      six: "3 tbsp soy sauce",
      seven: "1 tbsp sesame oil",
      eight: "1 tsp cornstarch",
    },

    instructions: {
      one: "Mix soy sauce, cornstarch and 2 tbsp water in a small bowl.",
      two: "Heat oil in a wok over high heat.",
      three: "Stir-fry carrots and broccoli for 3 minutes.",
      four: "Add pepper, snap peas and garlic; cook 2 more minutes.",
      five: "Pour in the sauce and toss until thickened.",
      six: "Finish with sesame oil and serve over rice or noodles.",
    },
    nutrition: {
      calories: "180 kcal",
      protein: "6g",
      carbs: "24g",
      fat: "8g",
      fiber: "6g",
      sodium: "820mg",
    },

    tips: {
      one: "Keep the heat high for that wok flavor",
      two: "Cut vegetables to a similar size for even cooking",
      three: "Don't overcrowd the pan",
      four: "Add tofu or chicken for extra protein",
    },
  },
  {
    id: 9,
    title: "Shakshuka",
    description: "Eggs poached in a spiced tomato and pepper sauce",
    difficulty: "Easy",
    cuisine: "Middle Eastern",
    image: "./img/img8.jpg",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: 3,
    ingredients: {
      one: "6 eggs",
      two: "1 onion, diced",
      three: "1 red bell pepper, diced",
      four: "3 garlic cloves, minced",
      five: "400g crushed tomatoes",
      six: "1 tsp cumin",
      seven: "1 tsp paprika",
      eight: "Fresh parsley",
    },

    instructions: {
      one: "Sauté onion and pepper in olive oil until soft.",
      two: "Add garlic, cumin and paprika; cook for 1 minute.",
      three: "Pour in crushed tomatoes and simmer for 10 minutes.",
      four: "Make small wells in the sauce and crack in the eggs.",
      five: "Cover and cook 5-7 minutes until the whites are set.",
      six: "Sprinkle with parsley and serve with warm bread.",
    },
    nutrition: {
      calories: "290 kcal",
      protein: "17g",
      carbs: "18g",
      fat: "16g",
      fiber: "5g",
      sodium: "640mg",
    },

    tips: {
      one: "Let the sauce thicken before adding eggs",
      two: "Cover the pan so the egg tops cook through",
      three: "Add feta or chili flakes for extra flavor",
      four: "Serve straight from the pan",
    },
  },
  {
    id: 10,
    title: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a molten center",
    difficulty: "Hard",
    cuisine: "French",
    image: "./img/img9.jpg",
    prepTime: "15 min",
    cookTime: "12 min",
    servings: 4,
    ingredients: {
      one: "150g dark chocolate",
      two: "100g butter",
      three: "2 large eggs + 2 yolks",
      four: "1/4 cup sugar",
      five: "2 tbsp all-purpose flour",
      six: "Butter and cocoa for the ramekins",
      seven: "Powdered sugar for dusting",
      eight: "Vanilla ice cream, to serve",
    },

    instructions: {
      one: "Preheat the oven to 220°C (425°F) and butter 4 ramekins, dusting with cocoa.",
      two: "Melt chocolate and butter together and let cool slightly.",
      three: "Whisk eggs, yolks and sugar until pale and thick.",
      four: "Fold in the chocolate mixture, then the flour.",
      five: "Divide into ramekins and bake for 10-12 minutes until edges are set.",
      six: "Let rest for 1 minute, invert onto plates and dust with powdered sugar.",
    },
    nutrition: {
      calories: "470 kcal",
      protein: "8g",
      carbs: "38g",
      fat: "32g",
      fiber: "3g",
      sodium: "120mg",
    },

    tips: {
      one: "Timing is everything - don't overbake",
      two: "Use good-quality dark chocolate",
      three: "Run a knife around the edge before inverting",
      four: "Serve with vanilla ice cream or berries",
    },
  },
];

var lastindex = -1;
function change() {
  var index = Math.floor(Math.random() * recipes.length);
  while (index === lastindex) {
    index = Math.floor(Math.random() * recipes.length);
  }
  lastindex = index;
  var recipe = recipes[index];
  document.getElementById("head").innerHTML = `
  
 
        <div class="container pt-5">
          <div class="mycard rounded rounded-4 m-4 d-flex flex-wrap bg-body">
            <div class="mycard-img position-relative object-fit-cover">
              <img
                class="w-100 h-100 rounded-start-4"
                src="${recipe.image}"
                alt="basta"
              />
          
            </div>

            <div class="mycard-content p-4">
              <div>
                <div class="spans">
                  <span class="span-1">${recipe.difficulty}</span>
                  <span class="span-2">${recipe.cuisine}</span>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div>
                    <h1>${recipe.title}</h1>
                    <p>
                    ${recipe.description}
                    </p>
                  </div>
                  <div>
                    <i class="fa-solid fs-5 text-secondary fa-bookmark"></i>
                    <i class="fa-solid fa-share-nodes"></i>
                  </div>
                </div>
                <div class="head-ul">
                  <ul
                    class="nav border-bottom border-2 mx-3 pb-4 my-ul nav-underline justify-content-around"
                    role="tablist"
                  >
                    <li class="nav-item">
                      <a
                        class="nav-link active"
                        data-bs-toggle="tab"
                        data-bs-target="#btn-1"
                        >Ingredients</a
                      >
                    </li>
                    <li class="nav-item">
                      <a
                        class="nav-link"
                        data-bs-toggle="tab"
                        data-bs-target="#btn-2"
                        >Instructions</a
                      >
                    </li>
                    <li class="nav-item">
                      <a
                        class="nav-link"
                        data-bs-toggle="tab"
                        data-bs-target="#btn-3"
                        >Nutrition</a
                      >
                    </li>
                    <li class="nav-item">
                      <a
                        class="nav-link"
                        data-bs-toggle="tab"
                        data-bs-target="#btn-4"
                        >Chef's Tips</a
                      >
                    </li>
                  </ul>

                  <div class="tab-content mt-5 p-4 rounded rounded-4">
                    <div
                      id="btn-1"
                      class="card-btn-1 rounded rounded-4 tab-pane active"
                    >
                      <ul>
                        <li class="mt-3 fs-5 d-flex gap-2">
                          <span class="span-st-1 rounded-circle">1 </span>${recipe.ingredients.one} 
                        </li>
                        <li class="mt-3 fs-5 d-flex gap-2">
                          <span class="span-st-1 rounded-circle">2 </span>
                          ${recipe.ingredients.two} 
                        </li>
                        <li class="mt-3 fs-5 d-flex gap-2">
                          <span class="span-st-1 rounded-circle">3 </span>${recipe.ingredients.three} 
                        </li>
                        <li class="mt-3 fs-5 d-flex gap-2">
                          <span class="span-st-1 rounded-circle">4 </span
                          >${recipe.ingredients.four} 
                        </li>
                        <li class="mt-3 fs-5 d-flex gap-2">
                          <span class="span-st-1 rounded-circle">5 </span>${recipe.ingredients.five} 
                        </li>
                        <li class="mt-3 fs-5 d-flex gap-2">
                          <span class="span-st-1 rounded-circle">6 </span>${recipe.ingredients.six} 
                        </li>
                        <li class="mt-3 fs-5 d-flex gap-2">
                          <span class="span-st-1 rounded-circle">7 </span
                          >${recipe.ingredients.seven} 
                        </li>
                        <li class="mt-3 fs-5 d-flex gap-2">
                          <span class="span-st-1 rounded-circle">8 </span>${recipe.ingredients.nain} 
                        </li>
                      </ul>
                    </div>
                    <div id="btn-2" class="card-btn-2 tab-pane">
                      <ul>
                        <li class="mt-3 d-flex gap-3">
                          <span class="span-st-2">1</span> ${recipe.instructions.one} 
                        </li>
                        <li class="mt-3 d-flex gap-3">
                          <span class="span-st-2">2</span>
                         ${recipe.instructions.two} 
                        </li>
                        <li class="mt-3 d-flex gap-3">
                          <span class="span-st-2">3</span>
                         ${recipe.instructions.three} 
                        </li>
                        <li class="mt-3 d-flex gap-3">
                          <span class="span-st-2">4</span>
                        ${recipe.instructions.four} 
                        </li>
                        <li class="mt-3 d-flex gap-3">
                          <span class="span-st-2">5</span>
                        ${recipe.instructions.five} 
                        </li>
                        <li class="mt-3 d-flex gap-3">
                          <span class="span-st-2">6 </span>
                     ${recipe.instructions.six} 
                        </li>
                      </ul>
                    </div>
                    <div id="btn-3" class="card-btn-3 tab-pane">
                      <div class="w-100 d-flex">
                        <div
                          class="w-50 span-st-3 d-flex justify-content-between"
                        >
                       ${recipe.nutrition.calories} 
                        </div>
                        <div
                          class="w-50 span-st-3 d-flex justify-content-between"
                        >
                           ${recipe.nutrition.protein} 
                        </div>
                      </div>
                      <div class="w-100 d-flex">
                        <div
                          class="w-50 span-st-3 d-flex justify-content-between"
                        >
                            ${recipe.nutrition.carbs} 
                        </div>
                        <div
                          class="w-50 span-st-3 d-flex justify-content-between"
                        >
                           ${recipe.nutrition.fat} 
                        </div>
                      </div>
                      <div class="w-100 d-flex">
                        <div
                          class="w-50 span-st-3 d-flex justify-content-between"
                        >
                          ${recipe.nutrition.fiber} 
                        </div>
                        <div
                          class="w-50 span-st-3 d-flex justify-content-between"
                        >
                            ${recipe.nutrition.sodium} 
                        </div>
                      </div>
                    </div>
                    <div id="btn-4" class="card-btn-4 tab-pane">
                      <div class="span-st-4">
                        <p class="m-0">
                          ${recipe.tips.one} 
                        </p>
                      </div>
                      <div class="span-st-4">
                        <p class="m-0">
                          ${recipe.tips.two} 
                        </p>
                      </div>
                      <div class="span-st-4">
                        <p class="m-0">
                          ${recipe.tips.three} 
                        </p>
                      </div>
                      <div class="span-st-4">
                        <p class="m-0">
                          ${recipe.tips.four} 
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div onclick="change()" class="btn-recipe border-top border-2 mt-5 ps-4 pt-5">
                <button>Try Another Recipe</button>
              </div>
            </div>
          </div>
        </div>
      `;
}
