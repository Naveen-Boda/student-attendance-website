function login() {
const role = document.getElementById("role").value;
const user = document.getElementById("username").value;


if (!user) return alert("Enter username");


localStorage.setItem("user", user);
localStorage.setItem("role", role);


window.location = "dashboard.html";
}


function logout() {
localStorage.clear();
window.location = "index.html";
}


// Dashboard Load
if (location.pathname.includes("dashboard")) {
const user = localStorage.getItem("user");
const role = localStorage.getItem("role");


document.getElementById("welcome").innerText = `Welcome ${user} (${role})`;


if (role === "admin" || role === "faculty") {
document.getElementById("generator").classList.remove("hidden");
}


if (role === "student") {
document.getElementById("scanner").classList.remove("hidden");
}
}