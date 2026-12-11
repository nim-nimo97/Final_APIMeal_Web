var allMeals = [];
var resultLimit = 0;

// API Connect
function searchMeal(){
    var searchTerm = document.getElementById("searchBox").value;
    resultLimit = parseInt(document.getElementById("resultLimit").value);

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";
    document.getElementById("showAllButton").style.display = "none";
    allMeals = [];

    if(searchTerm == ""){
        alert("Please enter a valid meal name!");
        return;
    }

    if (isNaN(resultLimit) || resultLimit <= 0){
        alert("Please enter a valid number of results!");
        return;
    }

    // URL
    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    fetch(url)
    .then(res => res.json())
    .then(data => display(data));
}

// Display Part
function display(data){
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    if (data.meals == null){
        oldContent.innerHTML = `<div class="no-meals">No Meals Found!</div>`;
        return;
    }

    document.getElementById("sectionTitle").textContent = "Your Meals are here!";

    allMeals = data.meals;

    if(resultLimit > allMeals.length){
        resultLimit = allMeals.length;
    }

    for (var i = 0; i < resultLimit; i++){
        var newDiv = document.createElement("div");
        newDiv.classList.add("meal-card");

        newDiv.innerHTML = `
        <h3>${allMeals[i].strMeal}</h3>
        <img src="${allMeals[i].strMealThumb}">
        <p>Meal ID: ${allMeals[i].idMeal}</p>
        <p>Meal Name: ${allMeals[i].strMeal}</p>
        <p>${allMeals[i].strInstructions}</p>`;

        oldContent.appendChild(newDiv);
    }

    if(resultLimit < allMeals.length){
        document.getElementById("showAllButton").style.display = "block";
    }
}

// SHOW ALL Function
function showAllMeals(){
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    for (var i = 0; i < allMeals.length; i++){
        var newDiv = document.createElement("div");
        newDiv.classList.add("meal-card");

        newDiv.innerHTML = `
        <h3>${allMeals[i].strMeal}</h3>
        <img src="${allMeals[i].strMealThumb}">
        <p>Meal ID: ${allMeals[i].idMeal}</p>
        <p>Meal Name: ${allMeals[i].strMeal}</p>
        <p><b>Cooking Instructions: </b></p>
        <p>${allMeals[i].strInstructions}</p>`;

        oldContent.appendChild(newDiv);
    }

    document.getElementById("showAllButton").style.display = "none";
}