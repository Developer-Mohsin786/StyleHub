
// Shopping Cart

let cart = [];
let cartCount = 0;

const cartDisplay = document.getElementById("cart-count");

const buttons = document.querySelectorAll(".add-btn");

buttons.forEach(button => {

    button.addEventListener("click", function() {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        cart.push({
            name: name,
            price: price
        });

        cartCount++;

        cartDisplay.textContent = cartCount;

        alert(name + " added to your cart!");

        console.log("Shopping Cart:", cart);

    });

});


// Product Category Filter

const filterButtons = document.querySelectorAll(".filter-btn");

const products = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Remove active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const category = this.dataset.category;

        products.forEach(product => {

            if (
                category === "all" ||
                product.dataset.category === category
            ) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

    });

});
