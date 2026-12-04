// Site-wide light and dark theme toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("exploreLesothoTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

if (themeToggle) {
  const updateThemeButton = function () {
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-pressed", String(isDark));
  };

  updateThemeButton();
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("exploreLesothoTheme", isDark ? "dark" : "light");
    updateThemeButton();
  });
}

// Search for destinations
const searchBox = document.getElementById("searchBox");

if (searchBox) {
  searchBox.addEventListener("keyup", function () {
    let word = searchBox.value.toLowerCase();
    let places = document.querySelectorAll(".place");
    let found = 0;

    places.forEach(function (place) {
      if (place.textContent.toLowerCase().includes(word)) {
        place.style.display = "block";
        found++;
      } else {
        place.style.display = "none";
      }
    });

    document.getElementById("noMatch").hidden = found !== 0;
  });
}

// Contact form validation and message
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (contactForm.checkValidity()) {
      document.getElementById("formAlert").innerHTML =
        '<div class="alert alert-success">Thank you. Your enquiry has been received.</div>';
      contactForm.reset();
    } else {
      contactForm.reportValidity();
    }
  });
}

// Booking cost calculator
const calculateButton = document.getElementById("calculate");

if (calculateButton) {
  calculateButton.addEventListener("click", function () {
    let price = Number(document.getElementById("activity").value);
    let people = Number(document.getElementById("people").value);

    if (people < 1 || !Number.isInteger(people)) {
      document.getElementById("total").textContent =
        "Please enter a valid number of people.";
    } else {
      let total = price * people;
      document.getElementById("total").textContent =
        "Estimated total: M" + total;
    }
  });
}
