// ===============================
// Campus Event Registration System
// JavaScript - Member 3
// ===============================

// Select the form
const form = document.querySelector("form");

// Select form fields
const fullName = document.getElementById("fullname");
const email = document.getElementById("email");
const studentId = document.getElementById("studentid");
const phone = document.getElementById("phone");
const event = document.getElementById("event");
const eventDate = document.getElementById("event-date");
const comments = document.getElementById("comments");
const formMessage = document.getElementById("form-message");

// ===============================
// Array (Project Requirement)
// ===============================
const availableEvents = [
    "Technology Workshop",
    "Career Development Seminar",
    "Sports Day"
];

// ===============================
// Object (Project Requirement)
// ===============================
const organiser = {
    name: "Student Affairs Office",
    email: "events@strathmore.edu",
    location: "Strathmore University"
};

// ===============================
// Character Counter
// ===============================

// Create a character counter below the textarea
const counter = document.createElement("p");
counter.textContent = "0 / 200 characters";
comments.parentNode.insertBefore(counter, comments.nextSibling);

// Update character count while typing
comments.addEventListener("input", function () {
    counter.textContent = comments.value.length + " / 200 characters";
});

// ===============================
// Display selected event
// ===============================

event.addEventListener("change", function () {

    if (event.value !== "") {
        formMessage.textContent = "Selected Event: " + event.options[event.selectedIndex].text;
    } else {
        formMessage.textContent = "";
    }

});

// ===============================
// Form Validation
// ===============================

form.addEventListener("submit", function (e) {

    formMessage.style.color = "red";

    // Remove spaces from beginning and end
    const name = fullName.value.trim();
    const emailValue = email.value.trim();
    const phoneValue = phone.value.trim();
    const studentValue = studentId.value.trim();

    // Full Name
    if (name === "") {
        e.preventDefault();
        formMessage.textContent = "Please enter your full name.";
        fullName.focus();
        return;
    }

    // Student ID
    if (studentValue === "") {
        e.preventDefault();
        formMessage.textContent = "Please enter your student ID.";
        studentId.focus();
        return;
    }

    // Email Validation
    if (!emailValue.includes("@") || !emailValue.includes(".")) {
        e.preventDefault();
        formMessage.textContent = "Please enter a valid email address.";
        email.focus();
        return;
    }

    // Phone Validation
    if (!/^07\d{8}$/.test(phoneValue)) {
        e.preventDefault();
        formMessage.textContent = "Phone number must start with 07 and contain 10 digits.";
        phone.focus();
        return;
    }

    // Event Selection
    if (event.value === "") {
        e.preventDefault();
        formMessage.textContent = "Please select an event.";
        event.focus();
        return;
    }

    // Event Date
    if (eventDate.value === "") {
        e.preventDefault();
        formMessage.textContent = "Please choose an event date.";
        eventDate.focus();
        return;
    }

    // Gender
    const gender = document.querySelector('input[name="gender"]:checked');

    if (!gender) {
        e.preventDefault();
        formMessage.textContent = "Please select your gender.";
        return;
    }

    // Comments Validation
    if (comments.value.trim() === "") {
        e.preventDefault();
        formMessage.textContent = "Please enter additional information.";
        comments.focus();
        return;
    }

    // Success Message
    formMessage.style.color = "green";
    formMessage.textContent = "Form validated successfully. Submitting...";
});