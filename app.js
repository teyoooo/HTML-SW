let iconCart = document.querySelector('.iconCart');
let cart = document.querySelector('.cart');
let container = document.querySelector('.container');
let close = document.querySelector('.close');

iconCart.addEventListener('click', function(){
    if(cart.style.right == '-100%'){
        cart.style.right = '0';
        container.style.transform = 'translateX(-400px)';
    }else{
        cart.style.right = '-100%';
        container.style.transform = 'translateX(0)';
    }
})
close.addEventListener('click', function (){
    cart.style.right = '-100%';
    container.style.transform = 'translateX(0)';
})


let products = null;
// get data from file json
fetch('product.json')
    .then(response => response.json())
    .then(data => {
        products = data;
        addDataToHTML();
})


let products2 = null;
// get data from file json
fetch('bracelets.json')
    .then(response => response.json())
    .then(data => {
        products2 = data;
        addDataToHTML2();
})

let products3 = null;
// get data from file json
fetch('necklaces.json')
    .then(response => response.json())
    .then(data => {
        products3 = data;
        addDataToHTML2();
})

//show datas product in list 
function addDataToHTML(){
    // remove datas default from HTML
    let listProductHTML = document.querySelector('.listProduct');
    listProductHTML.innerHTML = '';

    // add new datas
    if(products != null) // if has data
    {
        products.forEach(product => {
            let newProduct = document.createElement('div');
            newProduct.classList.add('item');
            newProduct.innerHTML = 
            `<img src="${product.image}" alt="">
            <h2>${product.name}</h2>
            <div class="price">$${product.price}</div>
            <button onclick="addCart(${product.id})">Add To Cart</button>`;

            listProductHTML.appendChild(newProduct);

        });
    }
}
//use cookie so the cart doesn't get lost on refresh page



//show datas product in list 
function addDataToHTML2(){
    // remove datas default from HTML
    let listProductHTML2 = document.querySelector('.listProduct2');
    listProductHTML2.innerHTML = '';

    // add new datas
    if(products2 != null) // if has data
    {
        products2.forEach(product2 => {
            let newProduct2 = document.createElement('div');
            newProduct2.classList.add('item');
            newProduct2.innerHTML = 
            `<img src="${product2.image}" alt="">
            <h2>${product2.name}</h2>
            <div class="price">$${product2.price}</div>
            <button onclick="addCart(${product2.id})">Add To Cart</button>`;

            listProductHTML2.appendChild(newProduct2);

        });
    }
}

function addDataToHTML3(){
    // remove datas default from HTML
    let listProductHTML3 = document.querySelector('.listProduct3');
    listProductHTML3.innerHTML = '';

    // add new datas
    if(products3 != null) // if has data
    {
        products3.forEach(product3 => {
            let newProduct3 = document.createElement('div');
            newProduct3.classList.add('item');
            newProduct3.innerHTML = 
            `<img src="${product3.image}" alt="">
            <h2>${product3.name}</h2>
            <div class="price">$${product3.price}</div>
            <button onclick="addCart(${product3.id})">Add To Cart</button>`;

            listProductHTML3.appendChild(newProduct3);

        });
    }
}

let listCart = [];







// Fetch all categories and display them
fetchProducts('product.json', '.listProduct', 'products');
fetchProducts('bracelets.json', '.listProduct2', 'products2');
fetchProducts('necklaces.json', '.listProduct3', 'products3');

// Function to fetch products and add them to HTML
function fetchProducts(url, categoryClass, productVar) {
    fetch(url)
        .then(response => response.json())
        .then(data => {
            window[productVar] = data;
            displayProducts(data, categoryClass);
        });
}

/// Function to display products for a specific category
function displayProducts(products, categoryClass) {
    let listProductHTML = document.querySelector(categoryClass);
    listProductHTML.innerHTML = '';

    products.forEach(product => {
        let newProduct = document.createElement('div');
        newProduct.classList.add('item');
        newProduct.innerHTML = 
        `<img src="${product.image}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="price">₱${product.price}</div>
        <button onclick="addCart(${product.id}, '${categoryClass}')">Add To Cart</button>`;
        
        listProductHTML.appendChild(newProduct);
    });
}

// Load both product categories
fetchProducts('product.json', '.listProduct');
fetchProducts('bracelets.json', '.listProduct2');
fetchProducts('necklaces.json', '.listProduct3');



// Check for existing cart in cookies
function checkCart() {
    let cookieValue = document.cookie
        .split('; ')
        .find(row => row.startsWith('listCart='));
    if (cookieValue) {
        listCart = JSON.parse(cookieValue.split('=')[1]);
    } else {
        listCart = [];
    }
}
checkCart();


/// Add item to cart based on the category
function addCart(id, categoryClass) {
    let selectedProducts;
    if (categoryClass === '.listProduct') {
        selectedProducts = products;
    } else if (categoryClass === '.listProduct2') {
        selectedProducts = products2;
    } else if (categoryClass === '.listProduct3') {
        selectedProducts = products3;
    }

    let productCopy = selectedProducts.find(product => product.id === id);

    if (!listCart[id]) {
        listCart[id] = { ...productCopy, quantity: 1 };
    } else {
        listCart[id].quantity++;
    }

    document.cookie = "listCart=" + JSON.stringify(listCart) + "; expires=Thu, 31 Dec 2025 23:59:59 UTC; path=/;";
    addCartToHTML();
}



addCartToHTML();


function addCartToHTML() {
    // Clear data default
    let listCartHTML = document.querySelector('.listCart');
    listCartHTML.innerHTML = '';

    let totalHTML = document.querySelector('.totalQuantity');
    let totalQuantity = 0;

    let grandTotalHTML = document.querySelector('.grandTotal');
    let grandTotal = 0;

    // If there are products in the cart
    if (listCart) {
        listCart.forEach(product => {
            if (product) {
                // Calculate subtotal for each product
                let subtotal = product.price * product.quantity;

                // Create a new cart item element
                let newCart = document.createElement('div');
                newCart.classList.add('item');
                newCart.innerHTML = 
                    `<img src="${product.image}">
                    <div class="content">
                        <div class="name">${product.name}</div>
                        <div class="price">₱${product.price} / 1 product</div>
                        <div class="subtotal">Subtotal: ₱${subtotal.toFixed(2)}</div>
                    </div>
                    <div class="quantity">
                        <button onclick="changeQuantity(${product.id}, '-')">-</button>
                        <span class="value">${product.quantity}</span>
                        <button onclick="changeQuantity(${product.id}, '+')">+</button>
                    </div>`;
                
                // Append the cart item to the cart list
                listCartHTML.appendChild(newCart);

                // Update total quantity and grand total
                totalQuantity += product.quantity;
                grandTotal += subtotal;
            }
        });
    }

    // Update totals in the UI
    totalHTML.innerText = totalQuantity;
    grandTotalHTML.innerText = `₱${grandTotal.toFixed(2)}`;
}



function changeQuantity($idProduct, $type){
    switch ($type) {
        case '+':
            listCart[$idProduct].quantity++;
            break;
        case '-':
            listCart[$idProduct].quantity--;

            // if quantity <= 0 then remove product in cart
            if(listCart[$idProduct].quantity <= 0){
                delete listCart[$idProduct];
            }
            break;
    
        default:
            break;
    }
    // save new data in cookie
    document.cookie = "listCart=" + JSON.stringify(listCart) + "; expires=Thu, 31 Dec 2025 23:59:59 UTC; path=/;";
    // reload html view cart
    addCartToHTML();
}
