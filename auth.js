
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            const confirm = document.getElementById("confirm").value;
            const message = document.getElementById("form-message");

            if (password !== confirm) {
                message.textContent = "Passwords do not match!";
                return;
            }

            localStorage.setItem("autopulse-user", JSON.stringify({
                email: email,
                password: password
            }));

            message.textContent = "Registration successful! You can now log in.";
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            const message = document.getElementById("form-message");

            const user = JSON.parse(localStorage.getItem("autopulse-user"));

            if (user && user.email === email && user.password === password) {
                message.textContent = "Login successful!";
            } else {
                message.textContent = "Incorrect email or password.";
            }
        });
    }
});
