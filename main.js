

document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");

    
    const correctEmail = "test@example.com";
    const correctPassword = "123456";

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault(); 

        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();

        if (email === "" || password === "") {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Please enter your email and password",
            });
            return;
        }

        if (email === correctEmail && password === correctPassword) {
            
            localStorage.setItem("isLoggedIn", "true");

            Swal.fire({
                icon: "success",
                title: "Login successful",
                text: "Redirecting to home page...",
                timer: 1500,
                showConfirmButton: false
            }).then(() => {
                window.location.href = "home.html";
            });
        } else {
            Swal.fire({
                icon: "error",
                title: "Invalid credentials",
                text: "Please check your email and password",
            });
        }
    });
});



