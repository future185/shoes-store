let body = document.body;
let opencart = document.querySelector(".cartContainer");
let closeCart = document.querySelector(".closeCart");
let productsection = document.querySelector(".productsection");
let closebtn = document.querySelector(".closebtn");
let cartlistContainer = document.querySelector(".cartlistContainer");
let quantityCount = document.querySelector(".quantity") 
let searchbtn = document.querySelector(".searchbtn")
let inpSearch = document.querySelector(".inpSearch")

opencart.addEventListener("click", () => {
  document.body.classList.add("active");
  let items = document.querySelectorAll(".item");
  items[items.length - 1].style.opacity = 0;
});

closeCart.addEventListener("click", () => {
  body.classList.remove("active");
  let items = document.querySelectorAll(".item");
  items[items.length - 1].style.opacity = 1;
});


// first create the product

let product = [
  {
    image: "image/OIP.jpeg",
    title: "new Nike fresh",
    id: 1,
    des: "this is a modern Nike",
    price: "39876",
  },
  {
    image: "image/greensalad.jpg",
    title: "modern shoes Ai 5v",
    id: 2,
    des: "this is a modern Ai 5v shoes",
    price: "98765",
  },
  {
    image: " image/fuits.jpg",
    title: "modern shoes Ai 6v",
    id: 3,
    des: "this is a modern Ai 6v shoes",
    price: "987",
  },
  {
    image: "image/fast-food.jpg",
    title: "modern shoes Ai 7v",
    id: 4,
    des: "this is a modern Ai 7v shoes",
    price: "79876",
  },
  {
    image: "image/cake.jpeg",
    title: "modern shoes Ai 8v",
    id: 5,
    des: "this is a modern Ai 8v shoes",
    price: "876",
  },
  {
    image: "image/salad.jpeg",
    title: "modern shoes Ai 8v",
    id: 6,
    des: "this is a modern Ai 8v shoes",
    price: "876",
  },
  {
    image: "image/greensalad.jpg",
    title: "modern shoes Ai 5v",
    id: 7,
    des: "this is a modern Ai 5v shoes",
    price: "98765",
  },
  {
    image: "image/OIP.jpeg",
    title: "new Nike fresh",
    id: 8,
    des: "this is a modern Nike",
    price: "39876",
  },
  {
    image: "image/cake.jpeg",
    title: "modern shoes Ai 8v",
    id: 9,
    des: "this is a modern Ai 8v shoes",
    price: "876",
  },
  {
    image: "image/salad.jpeg",
    title: "modern shoes Ai 8v",
    id: 10,
    des: "this is a modern Ai 8v shoes",
    price: "876",
  },
  {
    image: "image/greensalad.jpg",
    title: "modern shoes Ai 5v",
    id: 11,
    des: "this is a modern Ai 5v shoes",
    price: "98765",
  },
  {
    image: "image/salad.jpeg",
    title: "new Nike fresh",
    id: 12,
    des: "this is a modern Nike",
    price: "39876",
  },
];


inpSearch.addEventListener("keyup", () => {
  if(inpSearch.value.trim() !== ""){
    product = product.filter((item) => item.title.toLocaleUpperCase().includes(inpSearch.value.toLocaleUpperCase()))
    console.log(product)
    displayItem()
  }
  else if(inpSearch.value.trim() == ""){
    window.location = "index.html"
  }
})





let cartItems = [];
const displayItem = () => {
  productsection.innerHTML = "";

  product.forEach((value, key) => {
    productsection.innerHTML += `
        <div class="item">
        <img src=${value.image} />
        <div class="info">
        <h3>${value.title}</h3>
        <li>${value.des}</li>
        <li>$${value.price}</li>
        <button onclick='addTocart(${key})'>Add To Cart</button>
        </div>
        </div>
        
        `;
  });
};

displayItem();

closebtn.addEventListener("click", () => {
  body.classList.toggle("closecategory");
});

body.addEventListener("click", () => {
  if (
    body.classList.contains("active") &&
    body.classList.contains("closecategory")
  ) {
    let items = document.querySelectorAll(".item");
    items[0].style.transform = "translateX(300px)";
    items[4].style.transform = "translateX(300px)";
  } else if (body.classList.contains("active")) {
    let items = document.querySelectorAll(".item");
    items[0].style.transform = "translateX(360px)";
    items[4].style.transform = "translateX(360px)";
  } else {
    let items = document.querySelectorAll(".item");
    items[0].style.transform = "none";
    items[4].style.transform = "none";
  }
});

const addTocart = (key) => {
  if (cartItems[key] == null) {
    cartItems[key] = product[key];
    cartItems[key].quantity = 1;
  }
  addToCartBody();
};

const addToCartBody = () => {
  cartlistContainer.innerHTML = "";
  let TotalPrice = 0;
  let count = 0;

  cartItems.forEach((value, key) => {
    TotalPrice += value.quantity * product[key].price;
    count += value.quantity;
    cartlistContainer.innerHTML += `
  
      <div class="cartlistItems">
        <img src=${value.image} />
        <div class="info">
        <h3>${value.title}</h3>
        <li>$${value.price}</li>
        </div>
            <div class="countContainer">
            <button onclick="changeQuantity(${key}, ${ value.quantity - 1})"> - </button>
            <div class="count">${value.quantity}</div>
            <button onclick="changeQuantity(${key}, ${value.quantity + 1})"> + </button>
            </div>
      </div>
 
    `;
  });

  quantityCount.innerHTML = count
};

const changeQuantity = (key, quantity) => {
  if(quantity == 0){
    delete cartItems[key];
  }
  else{
    cartItems[key].quantity = quantity
  }
  addToCartBody()
}