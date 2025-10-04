let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if(!currentUser){
  window.location.href = "login.html";
} else {
  document.getElementById("welcome").textContent = "Welcome, " + currentUser.name;
}

document.getElementById("logout").addEventListener("click", function(){
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
});
