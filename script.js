window.addEventListener("load", function() {
  setTimeout(() => {
    document.getElementById("loader").style.opacity = "0";
    document.getElementById("loader").style.transition = "opacity 0.6s ease";
    
    setTimeout(() => {
      document.getElementById("loader").style.display = "none";
    }, 600);
    
  }, 2500); // total animation duration
});

const words = ["Web Designer", "Web Developer", "UI/UX Designer"];
const textElement = document.getElementById("typewriter-text");

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

  const currentWord = words[wordIndex];

  if(isDeleting){
    charIndex--;
  } else {
    charIndex++;
  }

  textElement.textContent = currentWord.substring(0,charIndex);

  if(!isDeleting && charIndex === currentWord.length){
    setTimeout(()=> isDeleting = true,1000);
  }
  else if(isDeleting && charIndex === 0){
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

const video = document.getElementById("portfolioVideo");
const playBtn = document.getElementById("playBtn");

playBtn.addEventListener("click", () => {

  video.play();
  playBtn.style.display = "none";

});

const faqs = document.querySelectorAll(".faq-item");

faqs.forEach(item=>{
item.querySelector(".faq-question").addEventListener("click",()=>{

faqs.forEach(i=>i.classList.remove("active"));

item.classList.add("active");

});
});

const mobileMenu = document.getElementById('navlinks');
const navList = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
  navList.classList.toggle('active'); // open/close menu
  mobileMenu.classList.toggle('active'); // animate hamburger
});

document.querySelectorAll('#nav-list a').forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('active');
    mobileMenu.classList.remove('active');
  });
});