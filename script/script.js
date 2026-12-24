const navbtn = document.querySelector(".nav-btn");
const navScreen = document.querySelector(".nav-screen");
const body = document.body;

navbtn.addEventListener("click", function() {
     navScreen.classList.toggle("show");
     navbtn.classList.toggle("cross");
     body.classList.toggle("off-scroll");
})

const slideup = document.querySelectorAll(".slide-up");
const slideright = document.querySelectorAll(".slide-right");
const slideleft = document.querySelectorAll(".slide-left");
const slidebottom = document.querySelectorAll(".slide-bottom");
const scaleup = document.querySelectorAll(".scale-up")

const observer = new IntersectionObserver(entries => {
     entries.forEach(entry => {
          
          if (entry.isIntersecting) {
               entry.target.classList.add("active");
          } else {
               entry.target.classList.remove("active");
     }
})
})

slideup.forEach(function(el) {
     observer.observe(el);
})
slideright.forEach(function(el) {
     observer.observe(el);
})
slideleft.forEach(function(el) {
     observer.observe(el);
})
slidebottom.forEach(function(el) {
     observer.observe(el);
})
scaleup.forEach(function(el) {
     observer.observe(el);
})