function register(){

let username = document.getElementById("regUser").value;
let password = document.getElementById("regPass").value;

if(username === "" || password === ""){
alert("Please fill all fields");
return;
}

localStorage.setItem("username", username);
localStorage.setItem("password", password);

alert("Registration Successful");

window.location.href = "login.html";
}


function login(){

let username = document.getElementById("loginUser").value;
let password = document.getElementById("loginPass").value;

let storedUser = localStorage.getItem("username");
let storedPass = localStorage.getItem("password");

if(username === storedUser && password === storedPass){

localStorage.setItem("loggedIn", "true");

window.location.href = "dashboard.html";

}else{

alert("Invalid username or password");

}

}


function checkLogin(){

if(localStorage.getItem("loggedIn") !== "true"){
window.location.href = "login.html";
}

let user = localStorage.getItem("username");

document.getElementById("welcomeUser").innerText =
"Hello " + user + ", you have successfully logged in.";
}


function logout(){

localStorage.removeItem("loggedIn");

window.location.href = "login.html";

}