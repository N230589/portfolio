
// =====================================
// 1. DYNAMIC GREETING
// =====================================

// Get the current hour
let currentHour = new Date().getHours();

let greeting = "";

// Check the current time
if (currentHour < 12) {

    greeting = "Good morning, I am ANU";

}
else if (currentHour < 17) {

    greeting = "Good afternoon, I am ANU";

}
else {

    greeting = "Good evening, I am ANU";

}

// Display the greeting on the website
document.getElementById("greeting").innerText = greeting;


// =====================================
// 2. DARK MODE
// =====================================

// Get the dark mode button
let themeButton = document.getElementById("themeButton");

// Add click event to the button
themeButton.addEventListener("click", function() {

    // Change between light and dark mode
    document.body.classList.toggle("dark-mode");

    // Change button text
    if (document.body.classList.contains("dark-mode")) {

        themeButton.innerText = "Light";

    }
    else {

        themeButton.innerText = "Dark";

    }

});


// =====================================
// 3. CONTACT FORM
// =====================================

// Get the contact form
let contactForm = document.getElementById("contactForm");

// Add submit event
contactForm.addEventListener("submit", function(event) {

    // Stop page refreshing
    event.preventDefault();

    // Display success message
    document.getElementById("formMessage").innerText =
        "Thank you! Your message has been received.";

    // Clear the form
    contactForm.reset();

});


// =====================================
// 4. CURRENT YEAR
// =====================================

// Get the current year
let currentYear = new Date().getFullYear();

// Display the year in footer
document.querySelector("footer p").innerText =
    "© " + currentYear + " ANU ";
