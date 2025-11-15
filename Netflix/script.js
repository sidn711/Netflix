// DARK / LIGHT MODE
document.getElementById("mode-toggle").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

// MOVIE DETAILS PAGE ROUTE
function openMoviePage(title, image, desc, year, genre, trailer) {
  localStorage.setItem(
    "selectedMovie",
    JSON.stringify({ title, image, desc, year, genre, trailer })
  );
  window.location.href = "movie.html";
}

// TRENDING SCROLL ARROWS
function scrollLeft() {
  document.querySelector(".trending-container")
    .scrollBy({ left: -300, behavior: "smooth" });
}
function scrollRight() {
  document.querySelector(".trending-container")
    .scrollBy({ left: 300, behavior: "smooth" });
}

// POPUP HANDLING
const signinBtn = document.querySelector(".signin-btn");
const signinSection = document.getElementById("Signin-section");
const resetSection = document.getElementById("reset-section");
const forgetLink = document.getElementById("forget-link");

signinBtn.addEventListener("click", () => {
  signinSection.classList.remove("hidden");
});

signinSection.addEventListener("click", (e) => {
  if (e.target === signinSection) signinSection.classList.add("hidden");
});

forgetLink.addEventListener("click", (e) => {
  e.preventDefault();
  signinSection.classList.add("hidden");
  resetSection.classList.remove("hidden");
});

resetSection.addEventListener("click", (e) => {
  if (e.target === resetSection) resetSection.classList.add("hidden");
});
