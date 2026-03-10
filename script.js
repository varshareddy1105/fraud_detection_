/* MOBILE MENU */

function toggleMenu(){

const menu = document.getElementById("menu");

if(menu.style.display === "flex"){
menu.style.display = "none";
}
else{
menu.style.display = "flex";
}

}


/* OPEN DASHBOARD */

function openDashboard(){

window.location.href = "dashboard.html";

}


/* SCROLL FLOAT ANIMATION */

const cards = document.querySelectorAll(".card");

function revealCards(){

const triggerBottom = window.innerHeight * 0.85;

cards.forEach(card => {

const cardTop = card.getBoundingClientRect().top;

if(cardTop < triggerBottom){
card.classList.add("show");
}

});

}

window.addEventListener("scroll", revealCards);

revealCards();