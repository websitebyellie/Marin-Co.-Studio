const navbtn = document.querySelector(".nav-btn");
const navScreen = document.querySelector(".nav-screen");
const body = document.body;

navbtn.addEventListener("click", function() {
     navScreen.classList.toggle("show");
     navbtn.classList.toggle("cross");
     body.classList.toggle("off-scroll");
})