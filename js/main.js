  const form = document.getElementById("registerForm");
  const errorMsg = document.getElementById("error");

  form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
      errorMsg.textContent = "Passwords do not match!";
      return;
    }

    if (password.length < 6) {
      errorMsg.textContent = "Password must be at least 6 characters.";
      return;
    }


    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", username);

    window.location.href = "success.html";
  });

  //Success page
    document.getElementById("userName").textContent = localStorage.getItem("userName") || "Guest";