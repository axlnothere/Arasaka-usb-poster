
// INTERACTION 1: USB SPEED SELECTOR

const speedButtons = document.querySelectorAll(".speed");
const speedResult = document.getElementById("speedResult");

speedButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const speed = button.dataset.speed;

        speedResult.textContent =
            "Selected USB speed: " + speed;

    });

});


// INTERACTION 2: SPECIFICATIONS BUTTON

const specButton = document.getElementById("specButton");
const specifications = document.getElementById("specifications");

specButton.addEventListener("click", function() {

    specifications.classList.toggle("hidden");

    if (specifications.classList.contains("hidden")) {

        specButton.textContent = "Explore Specifications +";

    } else {

        specButton.textContent = "Hide Specifications -";

    }

});


// INTERACTION 3: DARK AND LIGHT THEME

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-theme");

});
