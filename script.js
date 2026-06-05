const passwordInput = document.getElementById("password");
const result = document.getElementById("result");
const bar = document.getElementById("strength-bar");
const suggestions = document.getElementById("suggestions");

passwordInput.addEventListener("input", analyzePassword);

function analyzePassword() {
    const password = passwordInput.value;
    let score = 0;
    let tips = [];

    // Length Check
    if(password.length >= 8){
        score++;
    } else {
        tips.push("Use at least 8 characters");
    }

    // Uppercase Check
    if(/[A-Z]/.test(password)){
        score++;
    } else {
        tips.push("Add an uppercase letter");
    }

    // Lowercase Check
    if(/[a-z]/.test(password)){
        score++;
    } else {
        tips.push("Add a lowercase letter");
    }

    // Number Check
    if(/[0-9]/.test(password)){
        score++;
    } else {
        tips.push("Add a number");
    }

    // Special Character Check
    if(/[!@#$%^&*(),.?":{}|<>]/.test(password)){
        score++;
    } else {
        tips.push("Add a special character");
    }

    // Display Strength
    if(score <= 2){
        result.textContent = "Strength: Weak";
        bar.style.width = "33%";
        bar.style.background = "red";
    }
    else if(score <= 4){
        result.textContent = "Strength: Medium";
        bar.style.width = "66%";
        bar.style.background = "orange";
    }
    else{
        result.textContent = "Strength: Strong";
        bar.style.width = "100%";
        bar.style.background = "green";
    }

    suggestions.innerHTML = "";
    tips.forEach(tip => {
        const li = document.createElement("li");
        li.textContent = tip;
        suggestions.appendChild(li);
    });
}