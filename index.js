window.addEventListener("load", function () {
    const meals = [

        {
            name: "Musakhan",
            description: "Traditional Palestinian dish made with roasted chicken, onions and sumac on taboon bread",
            imgCover: "./images/1.jpg",
            difficulty: "Medium",
            category: "Palestinian",
            rating: 4.9,
            reviews: 250,
            prepTime: "30 min",
            cookTime: "60 min",
            servings: "4 People",
            ingredients: [
                "1 whole chicken cut into pieces",
                "4 large onions sliced",
                "Taboon bread",
                "Sumac",
                "Olive oil",
                "Almonds or pine nuts",
                "Salt and black pepper"
            ],
            instructions: [
                "Cook the chicken with spices until tender.",
                "Cook onions with olive oil and sumac.",
                "Place taboon bread and cover with onion mixture.",
                "Add chicken and bake until golden."
            ],
            nutrition: {
                calories: "650 kcal",
                protein: "40g",
                carbs: "55g",
                fat: "30g",
                fiber: "5g",
                sodium: "720mg"
            },
            tips: [
                "Use high quality Palestinian olive oil.",
                "Sumac gives the authentic Musakhan flavor.",
                "Toast the bread lightly before serving.",
                "Add roasted almonds for extra flavor.",
                "Serve with fresh yogurt or salad."
            ]
        },
        {
            name: "Maqluba",
            description: "Upside-down Palestinian rice dish with vegetables and chicken or meat",
            imgCover: "./images/2.jpg",
            difficulty: "Hard",
            category: "Palestinian",
            rating: 4.8,
            reviews: 320,
            prepTime: "45 min",
            cookTime: "60 min",
            servings: "6 People",
            ingredients: [
                "Rice",
                "Chicken or lamb meat",
                "Eggplant",
                "Cauliflower",
                "Potatoes",
                "Mixed spices",
                "Yogurt"
            ],
            instructions: [
                "Fry vegetables until golden.",
                "Cook chicken with spices.",
                "Arrange vegetables, chicken and rice in a pot.",
                "Cook then flip the pot upside down."
            ],
            nutrition: {
                calories: "700 kcal",
                protein: "35g",
                carbs: "80g",
                fat: "25g",
                fiber: "6g",
                sodium: "680mg"
            },
            tips: [
                "Let maqluba rest before flipping.",
                "Use basmati rice for better texture.",
                "Do not stir rice while cooking.",
                "Fry vegetables for deeper flavor.",
                "Serve with cucumber yogurt."
            ]
        },
        {
            name: "Falafel",
            description: "Crispy Palestinian falafel made with chickpeas and fresh herbs",
            imgCover: "./images/3.jpg",
            difficulty: "Easy",
            category: "Palestinian",
            rating: 4.7,
            reviews: 400,
            prepTime: "20 min",
            cookTime: "15 min",
            servings: "4 People",
            ingredients: [
                "Chickpeas",
                "Parsley",
                "Coriander",
                "Garlic",
                "Onion",
                "Cumin",
                "Flour"
            ],
            instructions: [
                "Soak chickpeas overnight.",
                "Blend ingredients together.",
                "Shape falafel balls.",
                "Fry until crispy."
            ],
            nutrition: {
                calories: "350 kcal",
                protein: "15g",
                carbs: "40g",
                fat: "12g",
                fiber: "8g",
                sodium: "520mg"
            },
            tips: [
                "Do not use canned chickpeas.",
                "Add fresh herbs for better flavor.",
                "Keep oil temperature high.",
                "Make equal size falafel balls.",
                "Serve with tahini sauce."
            ]
        },
        {
            name: "Knafeh Nabulsiyeh",
            description: "Famous Palestinian dessert made with cheese and sweet syrup",
            imgCover: "./images/4.jpg",
            difficulty: "Medium",
            category: "Palestinian",
            rating: 4.9,
            reviews: 500,
            prepTime: "20 min",
            cookTime: "40 min",
            servings: "6 People",
            ingredients: [
                "Nabulsi cheese",
                "Knafeh dough",
                "Butter",
                "Sugar syrup",
                "Pistachios"
            ],
            instructions: [
                "Prepare cheese layer.",
                "Mix dough with butter.",
                "Bake until golden.",
                "Add syrup and pistachios."
            ],
            nutrition: {
                calories: "550 kcal",
                protein: "18g",
                carbs: "70g",
                fat: "22g",
                fiber: "2g",
                sodium: "410mg"
            },
            tips: [
                "Use fresh Nabulsi cheese.",
                "Add warm syrup on hot knafeh.",
                "Do not overbake.",
                "Use fresh pistachios.",
                "Serve while warm."
            ]
        },
        {
            name: "Fatteh",
            description: "Palestinian bread dish with chickpeas, yogurt and tahini",
            imgCover: "./images/5.jpg",
            difficulty: "Easy",
            category: "Palestinian",
            rating: 4.6,
            reviews: 200,
            prepTime: "15 min",
            cookTime: "20 min",
            servings: "4 People",
            ingredients: [
                "Pita bread",
                "Chickpeas",
                "Yogurt",
                "Tahini",
                "Garlic",
                "Pine nuts"
            ],
            instructions: [
                "Toast bread pieces.",
                "Prepare yogurt and tahini sauce.",
                "Add chickpeas.",
                "Top with nuts."
            ],
            nutrition: {
                calories: "450 kcal",
                protein: "20g",
                carbs: "50g",
                fat: "18g",
                fiber: "7g",
                sodium: "600mg"
            },
            tips: [
                "Toast bread until crispy.",
                "Use thick yogurt.",
                "Add garlic slowly.",
                "Serve immediately.",
                "Decorate with pine nuts and parsley."
            ]
        },
        {
            name: "Qidreh",
            description: "Traditional Palestinian rice dish cooked with chickpeas and lamb meat",
            imgCover: "./images/6.jpg",
            difficulty: "Medium",
            category: "Palestinian",
            rating: 4.7,
            reviews: 180,
            prepTime: "30 min",
            cookTime: "50 min",
            servings: "5 People",
            ingredients: [
                "Lamb meat",
                "Rice",
                "Chickpeas",
                "Garlic",
                "Cardamom",
                "Black pepper",
                "Mixed spices"
            ],
            instructions: [
                "Cook lamb meat with spices until tender.",
                "Add chickpeas and rice.",
                "Cook slowly until rice is soft.",
                "Serve hot with salad."
            ],
            nutrition: {
                calories: "680 kcal",
                protein: "38g",
                carbs: "75g",
                fat: "25g",
                fiber: "5g",
                sodium: "690mg"
            },
            tips: [
                "Use lamb for authentic flavor.",
                "Cook on low heat for better taste.",
                "Wash rice before cooking.",
                "Add cardamom for traditional aroma.",
                "Serve with fresh yogurt."
            ]
        },
        {
            name: "Palestinian Hummus",
            description: "Creamy hummus made with chickpeas, tahini and olive oil",
            imgCover: "./images/7.jpg",
            difficulty: "Easy",
            category: "Palestinian",
            rating: 4.8,
            reviews: 350,
            prepTime: "15 min",
            cookTime: "0 min",
            servings: "4 People",
            ingredients: [
                "Chickpeas",
                "Tahini",
                "Lemon juice",
                "Garlic",
                "Olive oil",
                "Salt"
            ],
            instructions: [
                "Blend chickpeas with tahini.",
                "Add lemon juice and garlic.",
                "Mix until creamy.",
                "Serve with olive oil."
            ],
            nutrition: {
                calories: "300 kcal",
                protein: "12g",
                carbs: "35g",
                fat: "14g",
                fiber: "9g",
                sodium: "430mg"
            },
            tips: [
                "Use warm chickpeas for smoother hummus.",
                "Blend for several minutes.",
                "Add ice cubes while blending.",
                "Use fresh lemon juice.",
                "Decorate with olive oil and paprika."
            ]
        },
        {
            name: "Jaj Bil Batata",
            description: "Palestinian chicken with potatoes, onions and traditional spices",
            imgCover: "./images/8.jpg",
            difficulty: "Easy",
            category: "Palestinian",
            rating: 4.6,
            reviews: 160,
            prepTime: "20 min",
            cookTime: "45 min",
            servings: "4 People",
            ingredients: [
                "Chicken pieces",
                "Potatoes",
                "Onions",
                "Garlic",
                "Olive oil",
                "Traditional spices"
            ],
            instructions: [
                "Season chicken with spices.",
                "Add potatoes and onions.",
                "Bake until chicken is cooked.",
                "Serve hot."
            ],
            nutrition: {
                calories: "600 kcal",
                protein: "42g",
                carbs: "45g",
                fat: "28g",
                fiber: "4g",
                sodium: "650mg"
            },
            tips: [
                "Marinate chicken before cooking.",
                "Cut potatoes into equal sizes.",
                "Use olive oil for better flavor.",
                "Turn chicken halfway while baking.",
                "Serve with garlic sauce."
            ]
        },
        {
            name: "Zarb",
            description: "Traditional Bedouin Palestinian meat cooked slowly underground",
            imgCover: "./images/9.jpg",
            difficulty: "Hard",
            category: "Palestinian",
            rating: 4.9,
            reviews: 120,
            prepTime: "60 min",
            cookTime: "180 min",
            servings: "8 People",
            ingredients: [
                "Lamb meat",
                "Rice",
                "Vegetables",
                "Cardamom",
                "Mixed spices",
                "Garlic"
            ],
            instructions: [
                "Season meat with spices.",
                "Prepare rice and vegetables.",
                "Cook meat slowly underground.",
                "Serve with rice."
            ],
            nutrition: {
                calories: "800 kcal",
                protein: "50g",
                carbs: "90g",
                fat: "35g",
                fiber: "3g",
                sodium: "780mg"
            },
            tips: [
                "Marinate meat overnight.",
                "Slow cooking makes meat tender.",
                "Use charcoal for authentic flavor.",
                "Cover tightly during cooking.",
                "Serve with fresh vegetables."
            ]
        }
    ];
    function randomMeal() {

        let random = Math.floor(Math.random() * meals.length);

        return meals[random];

    }
    function showMeal(meal) {
        document.getElementById("recipe-name").innerHTML = meal.name;
        document.getElementById("recipe-description").innerHTML = meal.description;
        document.getElementById("recipe-image").src = meal.imgCover;
        document.getElementById("difficulty-badge").innerHTML = meal.difficulty;
        document.getElementById("category-badge").innerHTML = meal.category;
        document.getElementById("rating-average").innerHTML = meal.rating;
        document.getElementById("rating-quantity").innerHTML = `(${meal.reviews} Reviews)`;
        document.getElementById("prep-time-display").innerHTML = meal.prepTime;
        document.getElementById("cook-time-display").innerHTML = meal.cookTime;
        document.getElementById("servings-display").innerHTML = meal.servings;
        document.getElementById("ingredients-list").innerHTML =
            meal.ingredients.map((item, index) => {
                return `
                <li class="list-group-item bg-transparent">
                <span class="badge bg-warning rounded-circle me-2" style="background:linear-gradient(135deg,#f97316,#ef4444);">
                ${index + 1}
                </span>
                ${item}
                </li>
                `;
            }).join("");
        document.getElementById("instructions-list").innerHTML =
            meal.instructions.map((step, index) => {
                return `
                <div class="d-flex">
                <div class="bg-warning text-white rounded-4 
                d-flex align-items-center justify-content-center me-3"
                style="width:50px;height:50px; background:linear-gradient(135deg,#f97316,#ef4444);" >
                ${index + 1}
                </div>
                <p class="pt-2">
                ${step}
                </p>
                </div>
                `;
            }).join("");
        document.getElementById("calories").innerHTML = meal.nutrition.calories;
        document.getElementById("protein").innerHTML = meal.nutrition.protein;
        document.getElementById("carbs").innerHTML = meal.nutrition.carbs;
        document.getElementById("fat").innerHTML = meal.nutrition.fat;
        document.getElementById("fiber").textContent = meal.nutrition.fiber;
        document.getElementById("sodium").textContent = meal.nutrition.sodium;
        document.getElementById("tips-list").innerHTML =
            meal.tips.map(tip => {
                return `
                <div class="alert alert-warning border-0 rounded-4" >
                <i class="fa-solid fa-circle-check me-2" ></i>
                ${tip}
                </div>
                `;
            }).join("");
        let prep = parseInt(meal.prepTime);
        let cook = parseInt(meal.cookTime);
        let totalTime = prep + cook;
        let warning = document.getElementById("time-warning");
        if (totalTime > 45) {
            warning.classList.remove("d-none");
        } else {
            warning.classList.add("d-none");
        }
    }
    document
        .getElementById("tryAnotherBtn")
        .addEventListener("click", function () {
            showMeal(randomMeal());
        });
    showMeal(randomMeal());
});