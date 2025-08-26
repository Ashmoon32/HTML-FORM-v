
//for return user input with alert box

const form = document.getElementById("myForm");

form.addEventListener("submit",function (e){
    e.preventDefault();


    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const maskedPassword = "*".repeat(password.length);

    alert(
        "Name: " + name +
        "\nEmail: " + email +
        "\nPassword: " + maskedPassword
    );
});

//for password check

 const passwordInput = document.getElementById("password");
  const togglePassword = document.getElementById("togglePassword");

  togglePassword.addEventListener("click", function () {
    // Toggle input type
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);

    // Change icon (optional)
    this.textContent = type === "password" ? "👁️" : "🙈";
  });
