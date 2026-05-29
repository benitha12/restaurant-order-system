
<script src="script.js"></script>
let cart = [];
let total = 0;

function addToCart(name, price){

    // Save item in cart
    cart.push({
        item:name,
        price:price
    });

    // Add total
    total += price;

    // Update screen
    displayCart();
}

function displayCart(){

    let cartItems =
        document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach(function(product){

        let li = document.createElement("li");

        li.innerText =
            product.item + " -K" + product.price;

        cartItems.appendChild(li);
    });

    document.getElementById("total")
        .innerText = "Total: $" + total;
}