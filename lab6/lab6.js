// Get HTML Elements

const username = document.getElementById("username");

const feedback = document.getElementById("feedback");

const submitBtn = document.getElementById("submitBtn");


// Add keyup Event

username.addEventListener("keyup", function () {

    // Get current input value

    const value = username.value;

    // Remove old classes

    feedback.classList.remove("text-red-500");
    feedback.classList.remove("text-green-500");


    // Rule 1: Check Length

    if (value.length < 5) {

        feedback.textContent =
            "Username must be at least 5 characters.";

        feedback.classList.add("text-red-500");

        submitBtn.disabled = true;

    }

    // Rule 2: Check Valid Characters

    else if (!/^[a-zA-Z0-9]+$/.test(value)) {

        feedback.textContent =
            "Username can only contain letters and numbers.";

        feedback.classList.add("text-red-500");

        submitBtn.disabled = true;

    }

    // Success

    else {

        feedback.textContent = "Username is valid!";

        feedback.classList.add("text-green-500");

        submitBtn.disabled = false;

    }

});


// Prevent Form Submission

document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();
});