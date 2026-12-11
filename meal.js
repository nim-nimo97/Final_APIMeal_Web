var allMeals = [];
var resultLimit = 0;

// API Connect
function searchMeal(){
    var searchTerm = document.getElementById("searchBox").value;
    resultLimit = parseInt(document.getElementById("resultLimit").value);

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    document.getElementById("showAllButton").style.display = "none";
    document.getElementById("sectionTitle").textContent = "Your Meals will be served here";

    allMeals = [];

    if(searchTerm == ""){
        alert("Please enter a valid meal name!");
        return;
    }

    if(isNaN(resultLimit) || resultLimit <= 0){
        alert("Please enter a valid number of results!");
        return;
    }

    // URL
    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`;

    fetch(url)
    .then(res => res.json())
    .then(data => display(data));
}

// Display Part
function display(data){
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    if(data.meals == null){
        oldContent.innerHTML = `<div class="no-meals">No Meals Found!</div>`;
        return;
    }

    document.getElementById("sectionTitle").textContent = "Your Meals are here!";

    allMeals = data.meals;

    if(resultLimit > allMeals.length){
        resultLimit = allMeals.length;
    }

    for(var i = 0; i < resultLimit; i++){
        var newDiv = document.createElement("div");

        newDiv.innerHTML = `
        <div class="card meal-card">
            <img src="${allMeals[i].strMealThumb}" class="card-img-top" alt="${allMeals[i].strMeal}">
            <div class="card-body">
                <h3 class="card-title">${allMeals[i].strMeal}</h3>
                <p class="card-text">Meal ID: ${allMeals[i].idMeal}</p>
                <button class="btn recipe-btn" onclick="showRecipe(${i})">View Recipe</button>
            </div>
        </div>`;

        oldContent.appendChild(newDiv);
    }

    if(resultLimit < allMeals.length){
        document.getElementById("showAllButton").style.display = "block";
    }
}
// View Recipe Function
function showRecipe(index){
    document.getElementById("recipeTitle").textContent = allMeals[index].strMeal;

    document.getElementById("recipeImage").src = allMeals[index].strMealThumb;

    document.getElementById("recipeInstructions").textContent = allMeals[index].strInstructions;

    var modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("recipeModal"));
    modal.show();
}

// SHOW ALL Function
function showAllMeals(){
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    for(var i = 0; i < allMeals.length; i++){
        var newDiv = document.createElement("div");

        newDiv.innerHTML = `
        <div class="card meal-card">
            <img src="${allMeals[i].strMealThumb}" class="card-img-top" alt="${allMeals[i].strMeal}">
            <div class="card-body">
                <h3 class="card-title">${allMeals[i].strMeal}</h3>
                <p class="card-text">Meal ID: ${allMeals[i].idMeal}</p>
                <button class="btn recipe-btn" onclick="showRecipe(${i})">View Recipe</button>
            </div>
        </div>`;

        oldContent.appendChild(newDiv);
    }

    document.getElementById("showAllButton").style.display = "none";
}

// Enter Key Search
document.getElementById("searchBox").addEventListener("keydown", function(event){
    if(event.key == "Enter"){
        searchMeal();
    }
});

document.getElementById("resultLimit").addEventListener("keydown", function(event){
    if(event.key == "Enter"){
        searchMeal();
    }
});