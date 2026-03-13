let side = document.querySelector("#side-categories")
let product = document.querySelector("#products")
let side_categories = document.querySelector("#side-categories")
let title = document.querySelector(".title")
let currSlug;
async function products(catSlug = "") {

    let apiUrl;
    if (catSlug == "") {
        apiUrl = `https://dummyjson.com/products`
    } else {
        apiUrl = `https://dummyjson.com/products/category/${catSlug}`
    }
    let req = await fetch(apiUrl);
    let res = await req.json();
    let prod = "";
    res.products.forEach(element => {
        title.innerHTML = element.category.toUpperCase()
        prod += `<div class="card">
                <img class='img' src="${element.thumbnail}" alt="">
                <h3>${element.title}</h3>
                <p>Rs.${element.price}</p>
                <button onclick='addtoCartBtn()'>Add to Cart</button>
            </div>`

    });
    product.innerHTML = prod

}


async function categories() {
    let req = await fetch('https://dummyjson.com/products/categories');
    let res = await req.json();
    let catList = ""
    res.forEach(element => {                
         catList += `<li class="${element.slug == currSlug ? "green" : ""}" data-slug="${element.slug}">${element.name}</li>`
    });
    side_categories.innerHTML = catList

}

side.addEventListener("click", (evt) => {
    if (evt.target.tagName === "LI") {
        currSlug = evt.target.getAttribute("data-slug")        
        products(currSlug)
        categories()
    }
})
products()
categories()

function addtoCartBtn() {
    alert('Add to Cart Sucessfully!')

}