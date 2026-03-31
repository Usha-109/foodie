
let generatedOTP = "";
let isLoggedIn = false;

const loginBtn = document.getElementById("loginBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.getElementById("closeBtn");

loginBtn.onclick = function() {
  if (isLoggedIn) {
    isLoggedIn = false;
    loginBtn.innerHTML = "Login <span id='arrow'>➤</span>";
    document.getElementById("arrow").style.color = "red";
  } else {
    modal.style.display = "block";
  }
}

closeBtn.onclick = function() {
  modal.style.display = "none";
}

function sendOTP() {
  generatedOTP = Math.floor(1000 + Math.random() * 9000);
  alert("OTP: " + generatedOTP);
}

function verifyOTP() {
  let userOTP = document.getElementById("otp").value;

  if (userOTP == generatedOTP) {
    isLoggedIn = true;
    loginBtn.innerHTML = "Logout <span id='arrow'>➤</span>";

    setTimeout(() => {
      document.getElementById("arrow").style.color = "green";
    }, 100);

    modal.style.display = "none";
  } else {
    alert("Wrong OTP");
  }
}






// 📌 Recipe Data
const recipes = [
  { name: "Veg Biryani", category: "veg", ingredients: "rice vegetables masala" },
  { name: "Chicken Biryani", category: "non veg", ingredients: "chicken rice masala" },
  { name: "Pasta", category: "veg", ingredients: "pasta cheese tomato" },
  { name: "Egg Fried Rice", category: "non veg", ingredients: "egg rice" },
  { name: "Paneer Butter Masala", category: "veg", ingredients: "paneer butter" },
  { name: "Noodles", category: "veg", ingredients: "noodles vegetables" }
];

// 🔍 Show all recipes initially
window.onload = function () {
  displayRecipes(recipes);
};

// 🔍 Display Function
function displayRecipes(list) {
  const resultDiv = document.getElementById("results");
  resultDiv.innerHTML = "";

  list.forEach(recipe => {
    resultDiv.innerHTML += `
      <div class="recipe">
        <img src="https://source.unsplash.com/300x200/?${recipe.name}">
        <h3>${recipe.name}</h3>
        <p>${recipe.category}</p>
      </div>
    `;
  });
}

// 🔍 Search Function
function searchRecipes() {
  const input = document.getElementById("searchBox").value.toLowerCase();

  const filtered = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(input) ||
    recipe.category.toLowerCase().includes(input) ||
    recipe.ingredients.toLowerCase().includes(input)
  );

  displayRecipes(filtered);
}

// 🔍 Navbar search click → focus main search
function focusMainSearch() {
  document.getElementById("searchBox").focus();
}
