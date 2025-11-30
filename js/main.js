const recipes = [
  {
    title: "French Onion Soup",
    img:"./images/imgi1_photo.webp.jpg",
    rating: 4.7,
    reviews: 267,
    prepTime: "15 min",
    cookTime: "60 min",
    servings: 4,
    level: "Intermediate",
    cuisine: "Mediterranean",
    ingredients: [
      "4 large onions, thinly sliced",
      "1/2 cup white wine",
      "1 liter beef broth",
      "4 tablespoons butter"
    ],
    instruction: [
      "Melt butter in a large pot and caramelize onions for 40 minutes.",
      "Add white wine and deglaze the pot.",
      "Add beef broth, bay leaves, and thyme. Simmer 20 minutes.",
      "Toast baguette slices.",
      "Top soup with bread and cheese, then broil 3-5 minutes."
    ],
    nutrition: {
      calories: 380,
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg"
    }
  },

  {
    title: "Chicken Alfredo Pasta",
    rating: 4.8,
    reviews: 421,
    img:"./images/imgi2_photo.webp.jpg",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: 3,
    level: "Easy",
    cuisine: "Italian",
    ingredients: [
      "250g fettuccine pasta",
      "2 chicken breasts, sliced",
      "1 cup heavy cream",
      "1 cup grated parmesan",
      "2 tablespoons butter"
    ],
    instruction: [
      "Cook pasta until al dente.",
      "Sauté chicken until golden.",
      "Melt butter, add cream and parmesan to form sauce.",
      "Mix pasta with sauce and chicken.",
      "Serve hot with parsley."
    ],
    nutrition: {
      calories: 520,
      protein: "32g",
      carbs: "45g",
      fat: "22g",
      fiber: "3g",
      sodium: "640mg"
    }
  },

  {
    title: "Beef Tacos",
    rating: 4.2,
    reviews: 310,
    img:"./images/imgi3_photo.webp.jpg",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
    level: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning",
      "8 small tortillas",
      "1 cup shredded lettuce",
      "1 cup cheddar cheese"
    ],
    instruction: [
      "Brown beef in a skillet.",
      "Add taco seasoning and water; let simmer.",
      "Warm tortillas.",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Serve immediately."
    ],
    nutrition: {
      calories: 290,
      protein: "20g",
      carbs: "28g",
      fat: "12g",
      fiber: "2g",
      sodium: "760mg"
    }
  },

  {
    title: "Vegetable Stir Fry",
    rating: 4.6,
    reviews: 189,
    img:"./images/imgi4_photo.webp.jpg",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 2,
    level: "Easy",
    cuisine: "Asian",
    ingredients: [
      "1 bell pepper, sliced",
      "1 carrot, sliced",
      "1 broccoli head, chopped",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil"
    ],
    instruction: [
      "Heat oil in a wok.",
      "Add garlic then vegetables; stir fry 5 minutes.",
      "Add soy sauce and sesame oil.",
      "Cook another 2 minutes.",
      "Serve over rice or noodles."
    ],
    nutrition: {
      calories: 210,
      protein: "8g",
      carbs: "32g",
      fat: "6g",
      fiber: "5g",
      sodium: "540mg"
    }
  },

  {
    title: "Margherita Pizza",
    rating: 4.9,
    reviews: 502,
    img:"./images/imgi5_photo.webp.jpg",
    prepTime: "25 min",
    cookTime: "15 min",
    servings: 2,
    level: "Intermediate",
    cuisine: "Italian",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "1 tablespoon olive oil"
    ],
    instruction: [
      "Spread pizza dough on a tray.",
      "Add tomato sauce evenly.",
      "Place mozzarella slices and basil.",
      "Bake at high heat for 12–15 minutes.",
      "Drizzle olive oil before serving."
    ],
    nutrition: {
      calories: 430,
      protein: "19g",
      carbs: "50g",
      fat: "14g",
      fiber: "3g",
      sodium: "720mg"
    }
  },
];


function changerecipe(){
    var i = Math.floor(Math.random() * recipes.length);
    console.log("Hello");
    document.getElementById("main-contant").innerHTML=`
        <div class="container-fluid">
            <div class="inner shadow-sm row mt-4 mx-4 mx-lg-5 border light-orange rounded-4 overflow-y-auto min-vh-100">
                <div class="perant col-12 col-lg-5 p-0">
                    <img class="w-100 h-100 object-fit-cover" src="${recipes[i].img}" alt="${recipes[i].title}">
                    <div class="move-top d-flex align-items-center gap-2 bg-white py-2 px-3 rounded-pill">
                        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                        <span class="fw-bold">${recipes[i].rating}</span>
                        <span class="text-secondary">(${recipes[i].reviews})</span>
                    </div>
                    <div class="move-down d-flex gap-5 bg-white py-2 px-4 py-lg-3 px-lg-5 rounded-4">
                        <div class="text-center">
                            <i class="fa-solid fa-clock fs-4" style="color: #ff6900;"></i>
                            <p class="mb-0 text-secondary">Prep Time</p>
                            <p class="text-black fw-bold">${recipes[i].prepTime}</p>
                        </div>
                        <div class="text-center">
                            <i class="fa-solid fa-fire-burner fs-4" style="color: #fb2c36;"></i>
                            <p class="mb-0 text-secondary">Cook Time</p>
                            <p class="text-black fw-bold">${recipes[i].cookTime}</p>
                        </div>
                        <div class="text-center">
                            <i class="fa-solid fa-people-group fs-4" style="color: #2b7fff;"></i>
                            <p class="mb-0 text-secondary">Servings</p>
                            <p class="text-black fw-bold">${recipes[i].servings}</p>
                        </div>
                    </div>
                </div>

                <div class="col-12 col-lg-7 p-5 bg-white scroll-box">
                    <div class="contact d-flex gap-2">
                        <span class="py-1 px-3 bg-green green rounded-pill">${recipes[i].level}</span>
                        <span class="py-1 px-3 bg-blue blue rounded-pill">${recipes[i].cuisine}</span>
                    </div>
                    <div class="mt-3 d-lg-flex justify-content-between align-items-center">
                        <div class="main-contact">
                            <h3>${recipes[i].title}</h3>
                            <p>Flavorful Mexican tacos with seasoned ground beef</p>
                        </div>
                        <div class="d-flex gap-2">
                            <div class="change p-3 rounded-4 bg-lightOrange">
                                <i class="fa-solid fa-bookmark orange fs-6 "></i>
                            </div>
                            <div class="change p-3 rounded-4 bg-lightOrange">
                                <i class="fa-solid fa-share-nodes orange fs-6"></i>
                            </div>
                        </div>
                    </div>
                    <div class="mt-4">
                        <nav>
                            <div class="nav nav-tabs  d-flex flex-nowrap flex-lg-wrap justify-content-center align-items-center gap-lg-2"
                                id="nav-tab" role="tablist">
                                <button class="nav-link active text-secondary font d-flex gap-1 align-items-center"
                                    id="nav-home-tab" data-bs-toggle="tab" data-bs-target="#nav-home" type="button"
                                    role="tab" aria-controls="nav-home" aria-selected="true"><i
                                        class="fa-solid fa-list-check text-secondary "></i>Ingredients</button>

                                <button class="nav-link text-secondary font d-flex gap-1 align-items-center"
                                    id="nav-profile-tab" data-bs-toggle="tab" data-bs-target="#nav-profile"
                                    type="button" role="tab" aria-controls="nav-profile" aria-selected="false"><i
                                        class="fa-solid fa-book-open text-secondary"></i>Instructions</button>

                                <button class="nav-link text-secondary font d-flex gap-1 align-items-center"
                                    id="nav-contact-tab" data-bs-toggle="tab" data-bs-target="#nav-contact"
                                    type="button" role="tab" aria-controls="nav-contact" aria-selected="false"><i
                                        class="fa-solid fa-chart-pie text-secondary "></i>Nutrition</button>

                                <button class="nav-link text-secondary font d-flex gap-1 align-items-center"
                                    id="nav-disabled-tab" data-bs-toggle="tab" data-bs-target="#nav-disabled"
                                    type="button" role="tab" aria-controls="nav-disabled" aria-selected="false"><i
                                        class="fa-regular fa-lightbulb text-secondary "></i>Chef's Tips</button>
                            </div>
                        </nav>
                        <hr>
                        <div class="tab-content" id="nav-tabContent">
                            <div class="tab-pane fade show active rounded-4 bg-lightOrange " id="nav-home"
                                role="tabpanel" aria-labelledby="nav-home-tab" tabindex="0">
                                <ul>
                                    <li class="d-flex gap-3 pt-3">
                                        <div class="px-2 rounded-circle bg-orange text-white">1</div>
                                        <span class="text-secondary">${recipes[i].ingredients[0]}</span>
                                    </li>
                                    <li class="d-flex gap-3 pt-3">
                                        <div class="px-2 rounded-circle bg-orange text-white">2</div>
                                        <span class="text-secondary">${recipes[i].ingredients[1]}</span>
                                    </li>
                                    <li class="d-flex gap-3 pt-3">
                                        <div class="px-2 rounded-circle bg-orange text-white">3</div>
                                        <span class="text-secondary">${recipes[i].ingredients[2]}</span>
                                    </li>
                                    <li class="d-flex gap-3 pt-3">
                                        <div class="px-2 rounded-circle bg-orange text-white">4</div>
                                        <span class="text-secondary">${recipes[i].ingredients[3]}</span>
                                    </li>
                                    <li class="d-flex gap-3 pt-3">
                                        <div class="px-2 rounded-circle bg-orange text-white">5</div>
                                        <span class="text-secondary">${recipes[i].ingredients[4]}</span>
                                    </li>
                                    <li class="d-flex gap-3 pt-3">
                                        <div class="px-2 rounded-circle bg-orange text-white">6</div>
                                        <span class="text-secondary">${recipes[i].ingredients[5]}</span>
                                    </li>
                                    <li class="d-flex gap-3 pt-3">
                                        <div class="px-2 rounded-circle bg-orange text-white">7</div>
                                        <span class="text-secondary">${recipes[i].ingredients[6]}</span>
                                    </li>
                                    <li class="d-flex gap-3 pt-3">
                                        <div class="px-2 rounded-circle bg-orange text-white">8</div>
                                        <span class="text-secondary">${recipes[i].ingredients[7]}</span>
                                    </li>
                                    <li class="d-flex gap-3 pt-3">
                                        <div class="px-2 rounded-circle bg-orange text-white">9</div>
                                        <span class="text-secondary">${recipes[i].ingredients[8]}</span>
                                    </li>
                                </ul>
                            </div>
                            <div class="tab-pane fade" id="nav-profile" role="tabpanel"
                                aria-labelledby="nav-profile-tab" tabindex="0">
                                <ul>
                                    <li class="d-flex align-items-start gap-3 pt-2">
                                        <div class="py-2 px-3 bg-orange rounded-1 text-white fs-5 fw-bolder">1</div>
                                        <span class="text-secondary">${recipes[i].instruction[0]}</span>
                                    </li>
                                    <li class="d-flex align-items-start gap-3 pt-2">
                                        <div class="py-2 px-3 bg-orange rounded-1 text-white fs-5 fw-bolder">2</div>
                                        <p class="text-secondary">${recipes[i].instruction[1]}</p>
                                    </li>
                                    <li class="d-flex align-items-start gap-3 pt-2">
                                        <div class="py-2 px-3 bg-orange rounded-1 text-white fs-5 fw-bolder">3</div>
                                        <p class="text-secondary">${recipes[i].instruction[2]}</p>
                                    </li>
                                    <li class="d-flex align-items-start gap-3 pt-2">
                                        <div class="py-2 px-3 bg-orange rounded-1 text-white fs-5 fw-bolder">4</div>
                                        <p class="text-secondary">${recipes[i].instruction[3]}</p>
                                    </li>
                                    <li class="d-flex align-items-start gap-3 pt-2">
                                        <div class="py-2 px-3 bg-orange rounded-1 text-white fs-5 fw-bolder">5</div>
                                        <p class="text-secondary">${recipes[i].instruction[4]}</p>
                                    </li>
                                    <li class="d-flex align-items-start gap-3 pt-2">
                                        <div class="py-2 px-3 bg-orange rounded-1 text-white fs-5 fw-bolder">6</div>
                                        <p class="text-secondary">${recipes[i].instruction[5]}</p>
                                    </li>

                                </ul>

                            </div>
                            <div class="tab-pane fade " id="nav-contact" role="tabpanel"
                                aria-labelledby="nav-contact-tab" tabindex="0">
                                <div class="container-fluid">
                                    <div class="row g-2 justify-content-center align-items-center mt-2">
                                        <div class="col-12 col-lg-6 ">
                                            <div
                                                class=" d-flex align-items-center justify-content-between bg-blue rounded-3 px-3 py-2">
                                                <div class="d-flex align-items-center justify-content-start gap-2">
                                                    <div class="p-2 rounded-2 bg-lightOrange"><i
                                                            class="fa-solid fa-fire" style="color: #f51800;"></i></div>
                                                    <span class="fw-semibold black">Calories</span>
                                                </div>
                                                <span class="items-span fw-bolder fs-5">${recipes[i].nutrition.calories}kcal</span>
                                            </div>
                                        </div>

                                        <div class="col-12 col-lg-6">
                                            <div
                                                class="d-flex align-items-center justify-content-between bg-blue rounded-3 px-3 py-2">
                                                <div class="d-flex align-items-center justify-content-start gap-2">
                                                    <div class="p-2 rounded-2 bg-darkblue"><i
                                                            class="fa-solid fa-dumbbell" style="color: #155dfc;"></i>
                                                    </div>
                                                    <span class="fw-semibold black">Protein</span>
                                                </div>
                                                <span class="fw-bolder fs-5">${recipes[i].nutrition.protein}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="row g-2 justify-content-center align-items-center mt-2">
                                        <div class="col-12 col-lg-6 ">
                                            <div
                                                class=" d-flex align-items-center justify-content-between bg-blue rounded-3 px-3 py-2">
                                                <div class="d-flex align-items-center justify-content-start gap-2">
                                                    <div class="p-2 rounded-2 bg-gamaly"><i
                                                            class="fa-solid fa-wheat-awn" style="color: #d38e0b;"></i>
                                                    </div>
                                                    <span class="fw-semibold black">Carbohydrates</span>
                                                </div>
                                                <span class="items-span fw-bolder fs-5">${recipes[i].nutrition.carbs}</span>
                                            </div>
                                        </div>

                                        <div class="col-12 col-lg-6">
                                            <div
                                                class="d-flex align-items-center justify-content-between bg-blue rounded-3 px-3 py-2">
                                                <div class="d-flex align-items-center justify-content-between gap-2">
                                                    <div class="p-2 rounded-2 bg-red"><i class="fa-solid fa-droplet"
                                                            style="color: #ff0000;"></i></div>
                                                    <span class="fw-semibold black">Fat</span>
                                                </div>
                                                <span class="fw-bolder fs-5">${recipes[i].nutrition.fat}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="row g-2 justify-content-center align-items-center mt-2">
                                        <div class="col-12 col-lg-6 ">
                                            <div
                                                class="d-flex align-items-center justify-content-between bg-blue rounded-3 py-2 px-3">
                                                <div class="d-flex align-items-center justify-content-start gap-2">
                                                    <div class="p-2 rounded-2 bg-gamaly"><i class="fa-solid fa-seedling"
                                                            style="color: #00a63e;"></i></div>

                                                    <span class="fw-semibold black">Fiber</span>

                                                </div>
                                                <span class="fw-bolder fs-5">${recipes[i].nutrition.fiber}</span>
                                            </div>
                                        </div>

                                        <div class="col-12 col-lg-6 ">
                                            <div
                                                class="d-flex align-items-center justify-content-between bg-blue rounded-3 px-3 py-2">
                                                <div class="d-flex align-items-center justify-content-star gap-2">
                                                    <div class="p-2 rounded-2 bg-lightpink"><i class="fa-solid fa-cube"
                                                            style="color: #e60076;"></i></div>

                                                    <span class="fw-semibold black">Sodium</span>

                                                </div>
                                                <span class="fw-bolder fs-5">${recipes[i].nutrition.sodium}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="tab-pane fade" id="nav-disabled" role="tabpanel"
                                aria-labelledby="nav-disabled-tab" tabindex="0">
                                <div
                                    class="bg-lightOrange p-2 rounded-4 border-start border-5 border-camal d-flex align-items-center gap-3">
                                    <div class="px-1 rounded-circle bg-darKkamal d-inline-block">
                                        <i class="fa-solid fa-check text-white"></i>
                                    </div>
                                    <p class="minfont mt-3">Drain excess fat from beef for healthier tacos</p>
                                </div>
                                <div
                                    class="bg-lightOrange p-2 rounded-4 border-start border-5 border-camal d-flex align-items-center gap-3 mt-2">
                                    <div class="px-1 rounded-circle bg-darKkamal d-inline-block">
                                        <i class="fa-solid fa-check text-white"></i>
                                    </div>
                                    <p class="minfont mt-3">Warm shells in oven for better texture</p>
                                </div>
                                <div
                                    class="bg-lightOrange p-2 rounded-4 border-start border-5 border-camal d-flex align-items-center gap-3 mt-2">
                                    <div class="px-1 rounded-circle bg-darKkamal d-inline-block">
                                        <i class="fa-solid fa-check text-white"></i>
                                    </div>
                                    <p class="minfont mt-3">Prepare all toppings before cooking beef</p>
                                </div>
                                <div
                                    class="bg-lightOrange p-2 rounded-4 border-start border-5 border-camal d-flex align-items-center gap-3 mt-2">
                                    <div class="px-1 rounded-circle bg-darKkamal d-inline-block">
                                        <i class="fa-solid fa-check text-white"></i>
                                    </div>
                                    <p class="minfont mt-3">Use ground turkey for a lighter option</p>
                                </div>
                            </div>
                        </div>
                        <hr>
                    </div>
                    
                    <button onclick="changerecipe()" class="button-style shadow-lg mt-3 text-white fw-bold"><i class="fa-solid fa-arrows-rotate text-white me-2"></i>Try Another Recipe</button>
                </div>
            </div>
        </div>





    `
}
