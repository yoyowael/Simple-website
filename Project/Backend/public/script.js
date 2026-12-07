const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const passwordInput = document.getElementById("password-input");

const signupView = document.getElementById("signup-view");
const successView = document.getElementById("success-view");
const signupForm = document.getElementById("signup-tab");

const errorMessage = document.getElementById("error-msg");

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!passwordValidation(passwordInput.value)){
        errorMessage.textContent = "Password should not be less than 8 characters";
        errorMessage.classList.remove("hidden");
    }
    else{
        const response = await fetch("/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({name: nameInput.value, email: emailInput.value, password: passwordInput.value})
        });
        console.log(response.status);
        if (response.ok){
            errorMessage.classList.add("hidden");
            errorMessage.textContent = "";
            signupView.classList.add("hidden");
            successView.classList.remove("hidden");
        }
        else{
            const data = await response.json();
            errorMessage.textContent = data.message;
            errorMessage.classList.remove("hidden");
        }
    }
});

function passwordValidation(pass){
    return pass.length >= 8;
}