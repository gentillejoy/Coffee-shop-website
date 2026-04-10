

let products = [
{
name:"coffee1",
price:"rwf5000",
image:"https://coffee_shop_website/coffee1.jpg"
},

{
name:"greencoffee",
price:"rwf 7000",
image:"https://coffee-shop-website/coffee2.jpg"
},

{
name:"rwandan coffee",
price:"rwf 10000",
image:"C:\Users\USER\OneDrive\Desktop\coffee_shop_website\coffee2.jpg"
},

{
name:"Mocktail",
price:"15000",
image:"https://C:\Users/USER\OneDriver\Desktop\coffee_shop_website\coff2.jpg     "
}

];


function displayMenu(){

let container = document.getElementById("menuContainer");

for(let i=0;i<products.length;i++){

let product = products[i];


container.appendChild(menu);

}

}

displayMenu();



function buyCoffee(){
alert("Coffee added to cart ");
}


let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click",function(){

document.body.classList.toggle("dark");

});

let orderBtn = document.getElementById("orderBtn");

orderBtn.addEventListener("click",function(){

alert("Scroll down to see our menu!");

});


let form = document.getElementById("contactForm");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Message Sent Successfully!");

form.reset();

});