const form = document.getElementById("loginForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function(e){
  e.preventDefault();

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let validUser = users.find(user => user.email === email && user.password === password);

  if(validUser){
    localStorage.setItem("currentUser", JSON.stringify(validUser));
    window.location.href = "home.html";
  } else {
    msg.textContent = "Invalid email or password.";
  }
});
