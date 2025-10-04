const form = document.getElementById("registerForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let exist = users.find(user => user.email === email);
  if(exist){
    msg.textContent = "Email already exists, try another one.";
    return;
  }

  users.push({name, email, password});
  localStorage.setItem("users", JSON.stringify(users));

  window.location.href = "login.html";
});
