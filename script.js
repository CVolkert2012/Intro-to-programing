var orderCount = 0;
var totalCost = 0;

let cartItems =
    JSON.parse(localStorage.getItem("cartItems")) || [];

let products = [
    {
        name: "Chocolate Chip Cookie",
        price: 2.50,
        stock: 20,
		image: "images/cookie1.jpg"
    },
    {
        name: "Cupcake",
        price: 3.50,
        stock: 15,
		image: "images/cupcake1.jpg"
    },
    {
        name: "Brownie",
        price: 3.00,
        stock: 10,
		image: "images/brownie1.jpg"
    },
    {
        name: "Blueberry Muffin",
        price: 3.25,
        stock: 12,
		image: "images/muffin1.jpg"
    },
    {
        name: "Donut",
        price: 2.00,
        stock: 18,
		image: "images/donut1.jpg"
    },
    {
        name: "Cinnamon Roll",
        price: 4.00,
        stock: 10,
		image: "images/cinnamonroll1.jpg"
    },
    {
        name: "Cheesecake Slice",
        price: 5.00,
        stock: 8,
		image: "images/cheesecakeslice1.jpg"
    },
    {
        name: "Chocolate Croissant",
        price: 3.75,
        stock: 15,
		image: "images/chocolatecroissant1.jpg"
    },
    {
        name: "Apple Turnover",
        price: 3.50,
        stock: 10,
		image: "images/appleturnover1.jpg"
    },
    {
        name: "Hot Chocolate",
        price: 2.75,
        stock: 25,
		image: "images/hotchocolate1.jpg"
    }
];

function showProducts() {

    let output = "";

    for (let i = 0; i < products.length; i++) {

        output +=
        "<div class='product'>" +
			"<img src='" + products[i].image + "' alt='" + products[i].name + "'>" +
        "<h2>" + products[i].name + "</h2>" +
        "<p>Price: $" + products[i].price.toFixed(2) + "</p>" +
        "<p>In Stock: " + products[i].stock + "</p>" +
        "<button onclick='addItem(" + i + ")'>Add To Cart</button>" +
        "</div>";

    }

    document.getElementById("products").innerHTML = output;

}

function addItem(itemNumber) {

    if (products[itemNumber].stock > 0) {

        products[itemNumber].stock--;

        cartItems.push(products[itemNumber].name);

        localStorage.setItem(
            "cartItems",
            JSON.stringify(cartItems)
        );

        orderCount++;

        totalCost =
            totalCost + products[itemNumber].price;

        showProducts();

        alert(
            products[itemNumber].name +
            " added!\n\n" +
            "Items Ordered: " + orderCount +
            "\nTotal: $" + totalCost.toFixed(2)
        );

    } else {

        alert("Sorry, this item is out of stock!");

    }

}

if (document.getElementById("products")) {

    showProducts();

}