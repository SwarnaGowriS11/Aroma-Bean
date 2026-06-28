/* ========================================= */
/*      GLASS NAVBAR SCROLL EFFECT           */
/* ========================================= */

const navbar = document.querySelector('.glass-navbar');

window.addEventListener('scroll', () => {

    if(window.scrollY > 50){

        navbar.classList.add('scrolled');

    }else{

        navbar.classList.remove('scrolled');
    }

});
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText =
            Math.ceil(current + increment);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});
function openOrder(name, price){

    document.getElementById("coffeeName").innerText = name;

    document.getElementById("coffeePrice").innerText = price;

    document.getElementById("orderPopup").style.display = "flex";
}

function closeOrder(){

    document.getElementById("orderPopup").style.display = "none";
}
let selectedCoffee = "";
let selectedPrice = 0;

function openOrder(name, price){

    selectedCoffee = name;
    selectedPrice = price;

    document.getElementById("coffeeName").innerText = name;

    document.getElementById("coffeePrice").innerText = price;

    document.getElementById("orderPopup").style.display = "flex";
}

function addToCart(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: selectedCoffee,
        price: selectedPrice
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    showToast(selectedCoffee + " added to cart ☕");

    closeOrder();
}
function showToast(message){

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    },100);

    setTimeout(() => {

        toast.remove();

    },3000);
}